(ns phonemic.pipewire-native
  (:require [clojure.string :as str]
            [phonemic.pipewire-lowlevel :as lowlevel]
            [phonemic.pipewire-native-api :as native-api]))

(defonce native-state
  (atom {:initialized? false
         :init-error nil
         :writer-running? false
         :writer-error nil
         :main-loop nil
         :thread nil
         :stream-object {:state :idle
                         :handle nil
                         :real-handle? false
                         :last-transition nil}
         :stream-scaffold {:ready? false
                           :missing []
                           :found []
                           :write-ready? false}
         :stream-connectivity {:connected? false
                               :connection-error nil
                               :last-connect-attempt-ms nil
                               :last-disconnect-ms nil
                               :current-state 0
                               :current-state-name :unconnected}
         :native-write-stats {:total-bytes-written 0
                              :total-chunks-written 0
                              :last-write-ms nil
                              :write-errors 0
                              :last-error nil}
         :listener-layout {:enabled? false
                           :prepared? false
                           :attached? false
                           :trampolines-ready? false
                           :size 0
                           :callback-pointer-count 0
                           :hook-prepared? false
                           :hook-size 0
                           :hook-alignment 0
                           :attach-enabled? false
                           :attach-eligible? false
                           :attach-execution-enabled? false
                           :attach-attempted? false
                           :last-error nil}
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

;; pw_stream_state mapping
(def ^:private stream-state-map
  {0 :unconnected
   1 :connecting
   2 :paused
   3 :running
   4 :error})

(defn stream-state-name [state-id]
  (get stream-state-map state-id :unknown))

(defn experimental-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_WRITER_EXPERIMENTAL")))

(defn no-shell-fallback-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_NO_SHELL_FALLBACK")))

(defn real-stream-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_REAL_STREAM_EXPERIMENTAL")))

(defn listener-layout-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_LISTENER_LAYOUT_EXPERIMENTAL")))

(defn listener-attach-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_LISTENER_ATTACH_EXPERIMENTAL")))

(defn listener-attach-execution-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_LISTENER_ATTACH_EXECUTE_EXPERIMENTAL")))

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
          :real-stream-enabled? (real-stream-enabled?)
          :listener-layout (dissoc (:listener-layout @native-state) :memory :hook-memory)
          :write-buffer (dissoc (:write-buffer @native-state) :memory)
          :live-write (:live-write @native-state)
          :write-queue (update (:write-queue @native-state) :chunks count)
          :experimental-enabled? (experimental-enabled?)
          :no-shell-fallback-enabled? (no-shell-fallback-enabled?)
          :stream-connectivity (:stream-connectivity @native-state)
          :native-write-stats (:native-write-stats @native-state)))

(defn- now-ms []
  (System/currentTimeMillis))

(defn stream-state-transition [stream-object state handle]
  {:state state
   :handle handle
   :real-handle? (native-api/pointer-handle? handle)
   :last-transition (now-ms)})

(defn- set-stream-state! [state handle]
  (swap! native-state assoc :stream-object (stream-state-transition (:stream-object @native-state) state handle)))

(defn- preserve-stream-handle! [state]
  (swap! native-state update :stream-object
         (fn [stream-object]
           (stream-state-transition stream-object state (:handle stream-object)))))

(defn prepare-listener-layout! []
  (if-not (listener-layout-enabled?)
    (let [result {:enabled? false
                  :prepared? false
                  :attached? false
                  :trampolines-ready? false
                  :size 0
                  :callback-pointer-count 0
                  :hook-prepared? false
                  :hook-size 0
                  :hook-alignment 0
                  :attach-enabled? (listener-attach-enabled?)
                  :attach-eligible? false
                  :attach-execution-enabled? (listener-attach-execution-enabled?)
                  :attach-attempted? false
                  :last-error "Listener layout gate disabled"}]
      (swap! native-state assoc :listener-layout result)
      result)
    (let [callbacks (:callbacks @native-state)
          memory-result (native-api/prepare-stream-events-memory!
                         {:state-changed (:state-changed callbacks)
                          :process (:process callbacks)
                          :destroy (or (:destroy callbacks) (:state-changed callbacks))})
          result {:enabled? true
                  :prepared? true
                  :attached? false
                  :trampolines-ready? (:trampolines-ready? memory-result)
                  :size (:size memory-result)
                  :callback-pointer-count (count (remove nil? (vals (:callback-pointers memory-result))))
                  :hook-prepared? false
                  :hook-size 0
                  :hook-alignment 0
                  :attach-enabled? (listener-attach-enabled?)
                  :attach-eligible? false
                  :attach-execution-enabled? (listener-attach-execution-enabled?)
                  :attach-attempted? false
                  :last-error (first (:errors memory-result))
                  :memory (:memory memory-result)}]
      (swap! native-state assoc :listener-layout result)
      result)))

(defn prepare-listener-hook! []
  (let [hook-result (native-api/prepare-spa-hook-memory!)]
    (swap! native-state update :listener-layout assoc
           :hook-prepared? true
           :hook-size (:size hook-result)
           :hook-alignment (:alignment hook-result)
           :hook-memory (:memory hook-result))
    (:listener-layout @native-state)))

(defn listener-attach-eligible? [{:keys [stream-object listener-layout]}]
  (and (listener-attach-enabled?)
       (real-stream-enabled?)
       (:real-handle? stream-object)
       (:prepared? listener-layout)
       (:trampolines-ready? listener-layout)
       (not (:attached? listener-layout))))

(defn prepare-listener-attach! []
  (let [state @native-state
        eligible? (listener-attach-eligible? state)
        last-error (cond
                     (not (listener-attach-enabled?)) "Listener attach gate disabled"
                     (not (real-stream-enabled?)) "Real stream gate disabled"
                     (not (get-in state [:stream-object :real-handle?])) "No real stream handle available"
                     (not (get-in state [:listener-layout :prepared?])) "Listener layout not prepared"
                     (not (get-in state [:listener-layout :trampolines-ready?])) "Listener trampolines not ready"
                     :else nil)]
    (swap! native-state update :listener-layout assoc
           :attach-enabled? (listener-attach-enabled?)
           :attach-eligible? eligible?
           :attach-execution-enabled? (listener-attach-execution-enabled?)
           :last-error last-error)
    (:listener-layout @native-state)))

(defn attempt-listener-attach! []
  (let [state @native-state
        {:keys [stream-object listener-layout]} state
        executable? (and (:attach-eligible? listener-layout)
                         (listener-attach-execution-enabled?))
        result (cond
                 (not (:attach-enabled? listener-layout))
                 {:attached? false :attempted? false :error "Listener attach gate disabled"}

                 (not (:attach-eligible? listener-layout))
                 {:attached? false :attempted? false :error (or (:last-error listener-layout) "Listener attach preconditions not met")}

                 (nil? (:hook-memory listener-layout))
                 {:attached? false :attempted? false :error "spa_hook memory not prepared"}

                 (not (listener-attach-execution-enabled?))
                 {:attached? false :attempted? false :error "Listener attach execution gate disabled"}

                 :else
                 (try
                   (native-api/pw-stream-add-listener (native-api/load-pipewire-lib)
                                                      (:handle stream-object)
                                                      (:hook-memory listener-layout)
                                                      (:memory listener-layout)
                                                      nil)
                   {:attached? true :attempted? true :error nil}
                   (catch Throwable t
                     {:attached? false :attempted? true :error (.getMessage t)})))]
    (swap! native-state update :listener-layout assoc
           :attach-attempted? (or (:attach-attempted? listener-layout) (:attempted? result))
           :attached? (:attached? result)
           :last-error (:error result))
    (:listener-layout @native-state)))

(defn- create-real-stream-resources! [lib]
  (let [main-loop (native-api/pw-main-loop-new lib)
        loop-handle (when (native-api/pointer-handle? main-loop)
                      (native-api/pw-main-loop-get-loop lib main-loop))
        props (when (native-api/pointer-handle? loop-handle)
                (native-api/pw-properties-new-basic lib))
        stream (when (native-api/pointer-handle? props)
                 (native-api/pw-stream-new-simple lib loop-handle props))]
    {:main-loop main-loop
     :loop-handle loop-handle
     :props props
     :stream stream}))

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
    (if-not (real-stream-enabled?)
      (do
        (set-stream-state! :created :experimental-stream)
        {:ok true
         :stream {:state :created
                  :real-handle? false
                  :hint "Real pw_stream creation disabled until JNA listener layout is verified; using placeholder stream handle"}})
      (let [lib (native-api/load-pipewire-lib)
            {:keys [main-loop loop-handle props stream]} (create-real-stream-resources! lib)]
        (swap! native-state assoc :main-loop main-loop)
        (if (native-api/pointer-handle? stream)
          (do
            (set-stream-state! :created stream)
            ;; Initialize connectivity state
            (swap! native-state update :stream-connectivity assoc
                   :connected? false
                   :connection-error nil
                   :last-connect-attempt-ms nil)
            {:ok true
             :stream {:state :created
                      :real-handle? true
                      :main-loop? (native-api/pointer-handle? main-loop)
                      :loop-handle? (native-api/pointer-handle? loop-handle)
                      :props? (native-api/pointer-handle? props)}})
          (do
            (set-stream-state! :created :experimental-stream)
            {:ok true
             :stream {:state :created
                      :real-handle? false
                      :main-loop? (native-api/pointer-handle? main-loop)
                      :loop-handle? (native-api/pointer-handle? loop-handle)
                      :props? (native-api/pointer-handle? props)
                      :hint "Real pw_stream_new_simple handle not yet available; using placeholder stream handle"}}))))
    {:ok false
     :error {:type :audio
             :message "Native stream object creation blocked"
             :hint "Missing PipeWire stream symbols"}}))

(defn- connect-stream-object! []
  (if (= :created (get-in @native-state [:stream-object :state]))
    (let [stream-handle (get-in @native-state [:stream-object :handle])
          lib (native-api/load-pipewire-lib)
          now (now-ms)]
      (if (native-api/pointer-handle? stream-handle)
        ;; Actually connect the stream
        (let [connect-result (native-api/connect-stream-safe! lib stream-handle)]
          (if (:ok connect-result)
            (do
              (preserve-stream-handle! :connected)
              (swap! native-state update :stream-connectivity assoc
                     :connected? true
                     :connection-error nil
                     :last-connect-attempt-ms now)
              {:ok true
               :stream {:state :connected
                        :real-handle? (get-in @native-state [:stream-object :real-handle?])
                        :connected-natively? true}})
            (do
              (swap! native-state update :stream-connectivity assoc
                     :connection-error (:error connect-result)
                     :last-connect-attempt-ms now)
              {:ok false
               :error {:type :audio
                       :message "Native stream connect failed"
                       :hint (:error connect-result)}})))
        ;; Fallback for experimental stream
        (do
          (preserve-stream-handle! :connected)
          {:ok true
           :stream {:state :connected
                    :real-handle? (get-in @native-state [:stream-object :real-handle?])
                    :connected-natively? false}})))
    {:ok false
     :error {:type :audio
             :message "Native stream object not created"
             :hint "Create stream object before connect"}}))

(defn- disconnect-stream-object! []
  (let [state (get-in @native-state [:stream-object :state])
        stream-handle (get-in @native-state [:stream-object :handle])
        lib (native-api/load-pipewire-lib)
        now (now-ms)]
    (if (contains? #{:connected :created} state)
      (do
        ;; Actually disconnect if we have a real handle
        (when (native-api/pointer-handle? stream-handle)
          (native-api/disconnect-stream-safe! lib stream-handle))
        (preserve-stream-handle! :disconnected)
        (swap! native-state update :stream-connectivity assoc
               :connected? false
               :last-disconnect-ms now)
        {:ok true
         :stream {:state :disconnected
                  :real-handle? (get-in @native-state [:stream-object :real-handle?])}})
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
  (let [version-result (lowlevel/library-version :jna)]
    (if (:ok version-result)
      {:ok true
       :backend {:mode :native
                 :library "pipewire-0.3"
                 :version (:version version-result)
                 :source :pipewire-lowlevel
                 :backend-id (:backend version-result)}}
      {:ok false
       :error {:type :audio
               :message "Native PipeWire library unavailable"
               :hint (or (get-in version-result [:error :hint])
                         (get-in version-result [:error :message])
                         "Low-level PipeWire version probe failed")}})))

(defn initialize! []
  (if (initialized?)
    {:ok true :native {:initialized? true :source :cached}}
    (let [init-result (lowlevel/init! :jna)]
      (if (:ok init-result)
        (do
          (swap! native-state assoc :initialized? true :init-error nil)
          {:ok true :native {:initialized? true :source :fresh :backend-id (:backend init-result)}})
        (do
          (swap! native-state assoc :initialized? false :init-error (or (get-in init-result [:error :hint])
                                                                        (get-in init-result [:error :message])))
          {:ok false
           :error {:type :audio
                   :message "Failed to initialize native PipeWire runtime"
                   :hint (or (get-in init-result [:error :hint])
                             (get-in init-result [:error :message])
                             "Low-level PipeWire init failed")}})))))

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
          (register-callback! :destroy
                              (native-api/make-process-callback (fn [_data] nil)))
          (swap! native-state assoc
                 :writer-running? true
                 :writer-error nil
                 :main-loop :experimental-placeholder
                 :thread nil
                 :stream-scaffold scaffold
                 :stream-connectivity {:connected? false
                                       :connection-error nil
                                       :last-connect-attempt-ms nil
                                       :last-disconnect-ms nil
                                       :current-state 0
                                       :current-state-name :unconnected}
                 :native-write-stats {:total-bytes-written 0
                                      :total-chunks-written 0
                                      :last-write-ms nil
                                      :write-errors 0
                                      :last-error nil}
                 :listener-layout {:enabled? (listener-layout-enabled?)
                                   :prepared? false
                                   :attached? false
                                   :trampolines-ready? false
                                   :size 0
                                   :callback-pointer-count 0
                                   :hook-prepared? false
                                   :hook-size 0
                                   :hook-alignment 0
                                   :attach-enabled? (listener-attach-enabled?)
                                   :attach-eligible? false
                                   :attach-execution-enabled? (listener-attach-execution-enabled?)
                                   :attach-attempted? false
                                   :last-error nil}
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
          (prepare-listener-layout!)
          (prepare-listener-hook!)
          (prepare-listener-attach!)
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
                   :native-stream-real-handle? (get-in @native-state [:stream-object :real-handle?])
                   :native-real-stream-enabled? (real-stream-enabled?)
                   :native-stream-scaffold-missing (:missing scaffold)
                   :no-shell-fallback (no-shell-fallback-enabled?)
                   :hint (if (:write-ready? scaffold)
                          (if (real-stream-enabled?)
                            "Native stream write symbols resolved; process queue remains experimental"
                            "Native stream write symbols resolved; real stream creation remains disabled pending verified listener layout")
                          "Native stream scaffold prepared; write symbols still incomplete so chunk push falls back")}})))))

(defn push-bytes! [_runtime bytes]
  (let [{:keys [writer-running? stream-object stream-scaffold native-write-stats]} @native-state
        no-shell? (no-shell-fallback-enabled?)
        byte-count (alength ^bytes bytes)
        now (now-ms)]
    (cond
      (not writer-running?)
      {:ok false
       :fallback (not no-shell?)
       :error {:type :audio
               :message "Native writer not running"
               :hint "Start stream before testing native chunk writes"}}

      (not= :connected (:state stream-object))
      {:ok false
       :fallback (not no-shell?)
       :error {:type :audio
               :message "Native stream not connected"
               :hint "Native stream lifecycle did not reach connected state"}}

      (not (:write-ready? stream-scaffold))
      (if no-shell?
        {:ok false
         :fallback false
         :error {:type :audio
                 :message "Native stream write symbols unavailable"
                 :hint "PHONEMIC_NATIVE_NO_SHELL_FALLBACK is set but native write symbols not available"}}
        {:ok false
         :fallback true
         :error {:type :audio
                 :message "Native stream write symbols unavailable"
                 :hint "Falling back to shell backend until dequeue/queue symbols resolve"}})

      :else
      (let [queue-state (queue-chunk! bytes)
            live-write (attempt-live-buffer-roundtrip!)
            success? (:queued? live-write)
            updated-stats (if success?
                           (update native-write-stats
                                   :total-bytes-written + byte-count)
                           native-write-stats)]
        ;; Update stats
        (swap! native-state assoc :native-write-stats
               (cond-> (assoc updated-stats
                             :last-write-ms now
                             :total-chunks-written (if success?
                                                    (inc (:total-chunks-written native-write-stats))
                                                    (:total-chunks-written native-write-stats)))
                       (not success?) (update :write-errors inc)
                       (not success?) (assoc :last-error (get-in live-write [:last-error]))))
        {:ok true
         :audio {:writer-backend :native
                 :experimental true
                 :bytes-written byte-count
                 :queued-native-bytes (:bytes queue-state)
                 :queued-native-chunks (count (:chunks queue-state))
                 :native-live-write live-write
                 :hint (if success?
                        "Native stream dequeue/fill/queue round-trip succeeded"
                        "Native queue accepted chunk; live PipeWire buffer round-trip not available yet")}}))))

(defn stop-writer! [_runtime]
  (let [stream-handle (get-in @native-state [:stream-object :handle])
        main-loop-handle (:main-loop @native-state)]
    ;; Disconnect and destroy stream if handle exists
    (when (native-api/pointer-handle? stream-handle)
      (let [lib (native-api/load-pipewire-lib)]
        (native-api/disconnect-stream-safe! lib stream-handle)
        (native-api/pw-stream-destroy lib stream-handle)))
    (when (native-api/pointer-handle? main-loop-handle)
      (native-api/pw-main-loop-destroy (native-api/load-pipewire-lib) main-loop-handle))
    (swap! native-state assoc
           :writer-running? false
           :writer-error nil
           :main-loop nil
           :thread nil
           :stream-object {:state :idle
                           :handle nil
                           :real-handle? false
                           :last-transition (now-ms)}
           :stream-scaffold {:ready? false
                             :missing []
                             :found []
                             :write-ready? false}
           :stream-connectivity {:connected? false
                                 :connection-error nil
                                 :last-connect-attempt-ms nil
                                 :last-disconnect-ms nil
                                 :current-state 0
                                 :current-state-name :unconnected}
           :native-write-stats {:total-bytes-written 0
                                :total-chunks-written 0
                                :last-write-ms nil
                                :write-errors 0
                                :last-error nil}
           :listener-layout {:enabled? false
                             :prepared? false
                             :attached? false
                             :trampolines-ready? false
                             :size 0
                             :callback-pointer-count 0
                             :hook-prepared? false
                             :hook-size 0
                             :hook-alignment 0
                             :attach-enabled? false
                             :attach-eligible? false
                             :attach-execution-enabled? false
                             :attach-attempted? false
                             :last-error nil}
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
    (clear-callbacks!)
    {:ok true :audio {:writer-active? false :writer-backend :native}}))

(defn shutdown! []
  (let [_ (stop-writer! nil)]
    (if-not (initialized?)
      {:ok true :native {:initialized? false}}
      (let [deinit-result (lowlevel/deinit! :jna {:library (native-api/load-pipewire-lib)})]
        (if (:ok deinit-result)
          (do
            (swap! native-state assoc :initialized? false)
            {:ok true :native {:initialized? false :backend-id (:backend deinit-result)}})
          {:ok false
           :error {:type :audio
                   :message "Failed to shutdown native PipeWire runtime"
                   :hint (or (get-in deinit-result [:error :hint])
                             (get-in deinit-result [:error :message])
                             "Low-level PipeWire deinit failed")}})))))
