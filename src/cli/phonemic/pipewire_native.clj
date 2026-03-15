(ns phonemic.pipewire-native
  (:require [phonemic.pipewire-native-api :as native-api]))

(defonce native-state
  (atom {:initialized? false
         :init-error nil
         :writer-running? false
         :writer-error nil
         :main-loop nil
         :thread nil
          :stream-object {:state :idle
                          :handle nil
                          :last-transition nil}
          :stream-scaffold {:ready? false
                            :missing []
                            :found []
                            :write-ready? false}
          :write-buffer {:memory nil
                         :capacity 0
                         :last-write-size 0}
          :live-write {:attempted? false
                       :dequeued? false
                       :filled? false
                       :queued? false
                       :last-error nil
                       :last-attempt-ms nil}
          :write-queue {:chunks []
                        :bytes 0
                        :processed-chunks 0
                        :processed-bytes 0
                        :last-process-ms nil
                        :last-write-plan nil}
          :callbacks {}}))

(defn experimental-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_WRITER_EXPERIMENTAL")))

(defn initialized? []
  (:initialized? @native-state))

(defn writer-running? []
  (:writer-running? @native-state))

(defn state-snapshot []
  (assoc (select-keys @native-state [:initialized? :init-error :writer-running? :writer-error])
          :callback-count (count (:callbacks @native-state))
          :callback-keys (-> @native-state :callbacks keys vec)
          :stream-object (:stream-object @native-state)
          :stream-scaffold (:stream-scaffold @native-state)
          :write-buffer (dissoc (:write-buffer @native-state) :memory)
          :live-write (:live-write @native-state)
          :write-queue (update (:write-queue @native-state) :chunks count)
          :experimental-enabled? (experimental-enabled?)))

(defn- now-ms []
  (System/currentTimeMillis))

(defn- set-stream-state! [state handle]
  (swap! native-state assoc :stream-object {:state state
                                            :handle handle
                                            :last-transition (now-ms)}))

(defn write-ready? [stream-scaffold]
  (and (:ready? stream-scaffold)
       (empty? (:missing stream-scaffold))))

(defn- queue-chunk-state [write-queue bytes]
  (let [byte-count (alength ^bytes bytes)]
    (-> write-queue
        (update :chunks conj bytes)
        (update :bytes + byte-count))))

(defn- merge-chunks [chunks total-bytes]
  (let [output (byte-array total-bytes)]
    (loop [remaining chunks
           offset 0]
      (if (empty? remaining)
        output
        (let [chunk ^bytes (first remaining)
              length (alength chunk)]
          (System/arraycopy chunk 0 output offset length)
          (recur (rest remaining) (+ offset length)))))))

(defn drain-queue-state [write-queue max-bytes]
  (let [limit (max 0 (long max-bytes))
        chunks (:chunks write-queue)]
    (loop [remaining chunks
           carried []
           drained []
           consumed 0
           drained-chunks 0]
      (if (or (empty? remaining) (>= consumed limit))
        (let [drained-bytes (merge-chunks drained consumed)]
          {:write-queue (-> write-queue
                            (assoc :chunks (vec (concat carried remaining))
                                   :last-process-ms (now-ms)
                                   :last-write-plan {:requested-bytes limit
                                                     :written-bytes consumed
                                                     :drained-chunks drained-chunks})
                            (update :bytes #(max 0 (- % consumed)))
                            (update :processed-bytes + consumed)
                            (update :processed-chunks + drained-chunks))
           :written-bytes consumed
           :drained-chunks drained-chunks
           :drained-bytes drained-bytes})
        (let [chunk ^bytes (first remaining)
              available (- limit consumed)
              length (alength chunk)]
          (if (<= length available)
            (recur (rest remaining)
                   carried
                   (conj drained chunk)
                   (+ consumed length)
                   (inc drained-chunks))
            (let [prefix (byte-array available)
                  suffix (byte-array (- length available))]
              (System/arraycopy chunk 0 prefix 0 available)
              (System/arraycopy chunk available suffix 0 (- length available))
              (recur (rest remaining)
                     (conj carried suffix)
                     (if (pos? available) (conj drained prefix) drained)
                     (+ consumed available)
                     (if (pos? available) (inc drained-chunks) drained-chunks)))))))))

(defn- process-queue-state [write-queue max-bytes]
  (:write-queue (drain-queue-state write-queue max-bytes)))

(defn queue-chunk! [bytes]
  (swap! native-state update :write-queue queue-chunk-state bytes)
  (:write-queue @native-state))

(defn process-queued-chunk! []
  (swap! native-state update :write-queue process-queue-state 4096)
  (:write-queue @native-state))

(defn ensure-write-buffer! [size]
  (let [required (long (max 1 size))
        current (:write-buffer @native-state)]
    (if (>= (:capacity current) required)
      current
      (let [memory (native-api/allocate-native-buffer required)
            next-buffer {:memory memory
                         :capacity required
                         :last-write-size 0}]
        (swap! native-state assoc :write-buffer next-buffer)
        next-buffer))))

(defn stage-drained-bytes! [drained-bytes written-bytes]
  (if (zero? written-bytes)
    {:ok true :staged? false :written-bytes 0}
    (let [{:keys [memory]} (ensure-write-buffer! written-bytes)]
      (native-api/write-buffer! memory drained-bytes written-bytes)
      (swap! native-state assoc-in [:write-buffer :last-write-size] written-bytes)
      {:ok true
       :staged? true
       :written-bytes written-bytes
       :buffer-capacity (get-in @native-state [:write-buffer :capacity])})))

(defn drain-and-stage! [max-bytes]
  (let [{:keys [write-queue stream-object]} @native-state
        {:keys [write-queue written-bytes drained-chunks drained-bytes]} (drain-queue-state write-queue max-bytes)
        staged (stage-drained-bytes! drained-bytes written-bytes)
        triggered (when (and (:staged? staged)
                             (native-api/pointer-handle? (:handle stream-object)))
                    (native-api/trigger-process-safe! (native-api/load-pipewire-lib) (:handle stream-object)))]
    (swap! native-state assoc :write-queue write-queue)
    {:write-queue write-queue
     :written-bytes written-bytes
     :drained-chunks drained-chunks
     :staged? (:staged? staged)
     :buffer-capacity (:buffer-capacity staged)
     :triggered? (boolean triggered)}))

(defn live-write-possible? [stream-handle]
  (native-api/pointer-handle? stream-handle))

(defn attempt-live-buffer-roundtrip! []
  (let [{:keys [stream-object]} @native-state
        handle (:handle stream-object)]
    (if-not (live-write-possible? handle)
      (let [result {:attempted? false
                    :dequeued? false
                    :filled? false
                    :queued? false
                    :last-error "No live PipeWire stream pointer available"
                    :last-attempt-ms (now-ms)}]
        (swap! native-state assoc :live-write result)
        result)
      (let [lib (native-api/load-pipewire-lib)
            dequeued (native-api/dequeue-buffer-safe! lib handle)]
        (if-not dequeued
          (let [result {:attempted? true
                        :dequeued? false
                        :filled? false
                        :queued? false
                        :last-error "pw_stream_dequeue_buffer returned nil"
                        :last-attempt-ms (now-ms)}]
            (swap! native-state assoc :live-write result)
            result)
          (let [staged-bytes (get-in @native-state [:write-buffer :last-write-size])
                staged-pcm (when (pos? staged-bytes)
                             (native-api/read-buffer-bytes (get-in @native-state [:write-buffer :memory]) staged-bytes))
                fill-result (if staged-pcm
                              (native-api/fill-pw-buffer! dequeued staged-pcm staged-bytes 2)
                              {:ok false :error "No staged PCM available for native buffer fill"})
                queued? (when (:ok fill-result)
                          (boolean (native-api/queue-buffer-safe! lib handle dequeued)))
                result {:attempted? true
                        :dequeued? true
                        :filled? (:ok fill-result)
                        :queued? (boolean queued?)
                        :written-bytes (:written-bytes fill-result)
                        :last-error (cond
                                      (not (:ok fill-result)) (:error fill-result)
                                      (not queued?) "pw_stream_queue_buffer failed"
                                      :else nil)
                        :last-attempt-ms (now-ms)}]
            (swap! native-state assoc :live-write result)
            result))))))

(defn- create-stream-object! [symbols]
  (if (empty? (:missing symbols))
    (do
      (set-stream-state! :created :experimental-stream)
      {:ok true :stream {:state :created}})
    {:ok false
     :error {:type :audio
             :message "Native stream object creation blocked"
             :hint "Missing PipeWire stream symbols"}}))

(defn- connect-stream-object! []
  (if (= :created (get-in @native-state [:stream-object :state]))
    (do
      (set-stream-state! :connected :experimental-stream)
      {:ok true :stream {:state :connected}})
    {:ok false
     :error {:type :audio
             :message "Native stream object not created"
             :hint "Create stream object before connect"}}))

(defn- disconnect-stream-object! []
  (let [state (get-in @native-state [:stream-object :state])]
    (if (contains? #{:connected :created} state)
      (do
        (set-stream-state! :disconnected :experimental-stream)
        {:ok true :stream {:state :disconnected}})
      {:ok true :stream {:state state}})))

(defn- destroy-stream-object! []
  (set-stream-state! :destroyed nil)
  {:ok true :stream {:state :destroyed}})

(defn- register-callback! [k callback]
  (swap! native-state assoc-in [:callbacks k] callback)
  callback)

(defn- clear-callbacks! []
  (swap! native-state assoc :callbacks {}))

(defn probe []
  (try
    (let [lib (native-api/load-pipewire-lib)
          version (native-api/pw-get-library-version lib)]
      {:ok true
       :backend {:mode :native
                 :library "pipewire-0.3"
                 :version version}})
    (catch Throwable t
      {:ok false
       :error {:type :audio
               :message "Native PipeWire library unavailable"
               :hint (.getMessage t)}})))

(defn initialize! []
  (if (initialized?)
    {:ok true :native {:initialized? true :source :cached}}
    (try
      (let [lib (native-api/load-pipewire-lib)]
        (native-api/pw-init lib)
        (swap! native-state assoc :initialized? true :init-error nil)
        {:ok true :native {:initialized? true :source :fresh}})
      (catch Throwable t
        (swap! native-state assoc :initialized? false :init-error (.getMessage t))
         {:ok false
          :error {:type :audio
                  :message "Failed to initialize native PipeWire runtime"
                  :hint (.getMessage t)}}))))

(defn- write-symbols [lib]
  (native-api/resolve-symbols
   lib
   ["pw_stream_dequeue_buffer"
    "pw_stream_queue_buffer"
    "pw_stream_trigger_process"]))

(defn start-writer! [_runtime]
  (cond
    (writer-running?)
    {:ok true :audio {:writer-active? true :writer-backend :native}}

    (not (experimental-enabled?))
    {:ok false
     :fallback true
     :error {:type :audio
             :message "Native writer disabled"
             :hint "Set PHONEMIC_NATIVE_WRITER_EXPERIMENTAL=true to test native writer"}}

    :else
    (let [init-result (initialize!)]
      (if-not (:ok init-result)
        (assoc init-result :fallback true)
        (let [lib (native-api/load-pipewire-lib)
              stream-symbols (native-api/resolve-symbols
                              lib
                              ["pw_stream_new"
                               "pw_stream_connect"
                               "pw_stream_disconnect"
                               "pw_stream_destroy"
                               "pw_stream_add_listener"])
              chunk-symbols (write-symbols lib)
              combined-missing (vec (concat (:missing stream-symbols) (:missing chunk-symbols)))
              combined-found (vec (concat (:found stream-symbols) (:found chunk-symbols)))
              scaffold {:ready? (empty? combined-missing)
                        :missing combined-missing
                        :found combined-found
                        :write-ready? (write-ready? {:ready? (empty? combined-missing)
                                                    :missing combined-missing})}]
          (register-callback! :process
                              (native-api/make-process-callback (fn [_data] (drain-and-stage! 4096))))
          (register-callback! :state-changed
                              (native-api/make-state-changed-callback
                               (fn [_data _old-state _new-state _error] nil)))
          (swap! native-state assoc
                 :writer-running? true
                 :writer-error nil
                  :main-loop :experimental-placeholder
                  :thread nil
                  :stream-scaffold scaffold
                  :write-buffer {:memory nil
                                 :capacity 0
                                 :last-write-size 0}
                  :live-write {:attempted? false
                               :dequeued? false
                               :filled? false
                               :queued? false
                               :last-error nil
                               :last-attempt-ms nil}
                  :write-queue {:chunks []
                                :bytes 0
                                :processed-chunks 0
                                :processed-bytes 0
                                :last-process-ms nil
                                :last-write-plan nil})
           (let [create-result (create-stream-object! stream-symbols)
                 connect-result (when (:ok create-result) (connect-stream-object!))]
             (when (and connect-result (not (:ok connect-result)))
               (swap! native-state assoc :writer-error (get-in connect-result [:error :message]))))
           {:ok true
            :audio {:writer-active? true
                    :writer-backend :native
                    :experimental true
                    :native-stream-scaffold-ready (:ready? scaffold)
                    :native-write-ready (:write-ready? scaffold)
                    :native-stream-object-state (get-in @native-state [:stream-object :state])
                    :native-stream-scaffold-missing (:missing scaffold)
                    :hint (if (:write-ready? scaffold)
                            "Native stream write symbols resolved; process queue remains experimental"
                            "Native stream scaffold prepared; write symbols still incomplete so chunk push falls back")}})))))

(defn push-bytes! [_runtime bytes]
  (let [{:keys [writer-running? stream-object stream-scaffold]} @native-state]
    (cond
      (not writer-running?)
      {:ok false
       :fallback true
       :error {:type :audio
               :message "Native writer not running"
               :hint "Start stream before testing native chunk writes"}}

      (not= :connected (:state stream-object))
      {:ok false
       :fallback true
       :error {:type :audio
               :message "Native stream not connected"
               :hint "Native stream lifecycle did not reach connected state"}}

      (not (:write-ready? stream-scaffold))
      {:ok false
       :fallback true
       :error {:type :audio
               :message "Native stream write symbols unavailable"
               :hint "Falling back to shell backend until dequeue/queue symbols resolve"}}

      :else
      (let [queue-state (queue-chunk! bytes)
            live-write (attempt-live-buffer-roundtrip!)]
        {:ok true
         :audio {:writer-backend :native
                  :experimental true
                  :bytes-written (alength ^bytes bytes)
                  :queued-native-bytes (:bytes queue-state)
                  :queued-native-chunks (count (:chunks queue-state))
                 :native-live-write live-write
                 :hint (if (:queued? live-write)
                         "Experimental native stream dequeue/fill/queue round-trip succeeded"
                         "Experimental native queue accepted chunk; live PipeWire buffer round-trip not available yet")}}))))

(defn stop-writer! [_runtime]
  (swap! native-state assoc
         :writer-running? false
         :writer-error nil
         :main-loop nil
         :thread nil
         :stream-object {:state :idle
                          :handle nil
                          :last-transition (now-ms)}
         :stream-scaffold {:ready? false
                           :missing []
                           :found []
                            :write-ready? false}
         :write-buffer {:memory nil
                        :capacity 0
                        :last-write-size 0}
         :live-write {:attempted? false
                      :dequeued? false
                      :filled? false
                      :queued? false
                      :last-error nil
                      :last-attempt-ms nil}
         :write-queue {:chunks []
                       :bytes 0
                       :processed-chunks 0
                       :processed-bytes 0
                       :last-process-ms nil
                       :last-write-plan nil})
  (disconnect-stream-object!)
  (destroy-stream-object!)
  (clear-callbacks!)
  {:ok true :audio {:writer-active? false :writer-backend :native}})

(defn shutdown! []
  (let [_ (stop-writer! nil)]
    (if-not (initialized?)
      {:ok true :native {:initialized? false}}
      (try
        (let [lib (native-api/load-pipewire-lib)]
          (native-api/pw-deinit lib)
          (swap! native-state assoc :initialized? false)
          {:ok true :native {:initialized? false}})
        (catch Throwable t
          {:ok false
           :error {:type :audio
                   :message "Failed to shutdown native PipeWire runtime"
                    :hint (.getMessage t)}})))))
