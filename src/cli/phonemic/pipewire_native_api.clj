(ns phonemic.pipewire-native-api
  (:import (com.sun.jna Callback CallbackReference Function Memory Native NativeLibrary Pointer)))

(definterface PwProcessCallback
  (^void callback [^com.sun.jna.Pointer data]))

(definterface PwStateChangedCallback
  (^void callback [^com.sun.jna.Pointer data ^Integer old-state ^Integer new-state ^String error]))

(def chunk-empty-flag 1)

(def ^:private native-pointer-size Native/POINTER_SIZE)

(def ^:private pw-buffer-buffer-offset 0)
(def ^:private pw-buffer-user-data-offset native-pointer-size)
(def ^:private pw-buffer-size-offset (* 2 native-pointer-size))
(def ^:private pw-buffer-requested-offset (+ pw-buffer-size-offset 8))

(def ^:private spa-buffer-n-datas-offset 4)
(def ^:private spa-buffer-datas-offset (+ 8 native-pointer-size))

(def ^:private spa-data-maxsize-offset 24)
(def ^:private spa-data-data-offset 32)
(def ^:private spa-data-chunk-offset (+ spa-data-data-offset native-pointer-size))

(def ^:private spa-chunk-offset-offset 0)
(def ^:private spa-chunk-size-offset 4)
(def ^:private spa-chunk-stride-offset 8)
(def ^:private spa-chunk-flags-offset 12)

(def pw-version-stream-events 2)
(def spa-hook-size-64bit 64)

(defn- pointer-null? [pointer]
  (or (nil? pointer)
      (zero? (Pointer/nativeValue ^Pointer pointer))))

(defn allocate-struct-buffer [size]
  (Memory. (long size)))

(defn pointer-size [] native-pointer-size)

(defn pw-buffer-size [] (+ pw-buffer-requested-offset 16))
(defn spa-buffer-size [] (+ spa-buffer-datas-offset native-pointer-size))
(defn spa-data-size [] (+ spa-data-chunk-offset native-pointer-size))
(defn spa-chunk-size [] 16)

(defn load-pipewire-lib []
  (NativeLibrary/getInstance "pipewire-0.3"))

(defn- get-fn [^NativeLibrary lib name]
  (.getFunction lib name))

(defn resolve-symbols [^NativeLibrary lib symbols]
  (reduce (fn [acc symbol-name]
            (try
              (do
                (get-fn lib symbol-name)
                (update acc :found conj symbol-name))
              (catch Throwable _
                (update acc :missing conj symbol-name))))
          {:found [] :missing []}
          symbols))

(defn pw-get-library-version [^NativeLibrary lib]
  (.invokeString (get-fn lib "pw_get_library_version") (object-array 0) false))

(defn pw-init [^NativeLibrary lib]
  (.invokeVoid (get-fn lib "pw_init") (object-array [nil nil])))

(defn pw-deinit [^NativeLibrary lib]
  (.invokeVoid (get-fn lib "pw_deinit") (object-array 0)))

(defn allocate-native-buffer [size]
  (Memory. (long size)))

(defn write-buffer! [^Memory buffer ^bytes bytes byte-count]
  (.write buffer 0 bytes 0 (int byte-count))
  buffer)

(defn read-buffer-bytes [^Memory buffer byte-count]
  (.getByteArray buffer 0 (int byte-count)))

(defn pointer-handle? [handle]
  (instance? Pointer handle))

(defn pw-stream-trigger-process [^NativeLibrary lib ^Pointer stream]
  (.invokeVoid (get-fn lib "pw_stream_trigger_process") (object-array [stream])))

(defn trigger-process-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (pw-stream-trigger-process lib handle)
    true))

(defn pw-stream-dequeue-buffer [^NativeLibrary lib ^Pointer stream]
  (.invoke (get-fn lib "pw_stream_dequeue_buffer") Pointer (object-array [stream])))

(defn pw-stream-queue-buffer [^NativeLibrary lib ^Pointer stream ^Pointer buffer]
  (.invokeVoid (get-fn lib "pw_stream_queue_buffer") (object-array [stream buffer])))

(defn pw-main-loop-new [^NativeLibrary lib]
  (.invoke (get-fn lib "pw_main_loop_new") Pointer (object-array [nil])))

(defn pw-main-loop-get-loop [^NativeLibrary lib ^Pointer main-loop]
  (.invoke (get-fn lib "pw_main_loop_get_loop") Pointer (object-array [main-loop])))

(defn pw-main-loop-destroy [^NativeLibrary lib ^Pointer main-loop]
  (.invokeVoid (get-fn lib "pw_main_loop_destroy") (object-array [main-loop])))

(defn pw-properties-new-basic [^NativeLibrary lib]
  (.invoke (get-fn lib "pw_properties_new")
           Pointer
           (object-array ["media.type" "Audio"
                          "media.category" "Playback"
                          "media.role" "Music"
                          nil])))

(defn pw-stream-new-simple [^NativeLibrary lib ^Pointer loop ^Pointer props]
  (.invoke (get-fn lib "pw_stream_new_simple")
           Pointer
           (object-array [loop
                          "phonemic-native-experimental"
                          props
                          nil
                          nil])))

;; pw_stream flags
(def ^:private PW_STREAM_FLAG_MASK -1)
(def ^:private PW_STREAM_FLAG_INACTIVE 1)
(def ^:private PW_STREAM_FLAG_AUTOCONNECT 2)
(def ^:private PW_STREAM_FLAG_DONT_RECONNECT 4)
(def ^:private PW_STREAM_FLAG_RT_PROCESS 8)
(def ^:private PW_STREAM_FLAG_NO_CONVERT 16)
(def ^:private PW_STREAM_FLAG_EXCLUSIVE 32)
(def ^:private PW_STREAM_FLAG_DONT_START 64)

;; pw_stream_state enum
(def ^:private PW_STREAM_STATE_UNCONNECTED 0)
(def ^:private PW_STREAM_STATE_CONNECTING 1)
(def ^:private PW_STREAM_STATE_PAUSED 2)
(def ^:private PW_STREAM_STATE_RUNNING 3)
(def ^:private PW_STREAM_STATE_ERROR 4)

;; pw_stream_direction
(def ^:private PW_DIRECTION_OUTPUT 0)
(def ^:private PW_DIRECTION_INPUT 1)

;; pw_stream_connect arguments
(def ^:private default-flags 0)
(def ^:private PW_STREAM_CONNECT_FLAG_MASK -1)

(defn pw-stream-destroy [^NativeLibrary lib ^Pointer stream]
  (.invokeVoid (get-fn lib "pw_stream_destroy") (object-array [stream])))

(defn pw-stream-connect [^NativeLibrary lib ^Pointer stream ^Integer direction ^Integer target-node-id ^Integer flags]
  (.invokeInt (get-fn lib "pw_stream_connect")
              (int 0)
              (object-array [stream (int direction) (int target-node-id) (int flags) nil nil])))

(defn pw-stream-disconnect [^NativeLibrary lib ^Pointer stream]
  (.invokeInt (get-fn lib "pw_stream_disconnect") (int 0) (object-array [stream])))

(defn pw-stream-get-state [^NativeLibrary lib ^Pointer stream]
  (.invokeInt (get-fn lib "pw_stream_get_state") (int 0) (object-array [stream nil])))

(defn pw-stream-get-time [^NativeLibrary lib ^Pointer stream]
  (.invoke (get-fn lib "pw_stream_get_time") Pointer (object-array [stream])))

;; pw_time struct offsets
(def ^:private pw-time-ticks-offset 0)
(def ^:private pw-time-nsec-offset 8)
(def ^:private pw-time-queued-bytes-offset 16)
(def ^:private pw-time-played-diff-offset 20)
(def ^:private pw-time-queued-diff-offset 24)

(defn get-stream-time-ticks [^Pointer time-ptr]
  (when (pointer-handle? time-ptr)
    (.getLong ^Pointer time-ptr pw-time-ticks-offset)))

(defn get-stream-time-nsec [^Pointer time-ptr]
  (when (pointer-handle? time-ptr)
    (.getLong ^Pointer time-ptr pw-time-nsec-offset)))

(defn get-stream-time-queued-bytes [^Pointer time-ptr]
  (when (pointer-handle? time-ptr)
    (.getInt ^Pointer time-ptr pw-time-queued-bytes-offset)))

(defn connect-stream-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (try
      (let [result (pw-stream-connect lib handle PW_DIRECTION_OUTPUT -1 default-flags)]
        (if (zero? result)
          {:ok true :connected? true}
          {:ok false :error (str "pw_stream_connect failed with code: result")}))
      (catch Throwable t
        {:ok false :error (.getMessage t)}))))

(defn disconnect-stream-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (try
      (let [result (pw-stream-disconnect lib handle)]
        (if (zero? result)
          {:ok true :disconnected? true}
          {:ok false :error (str "pw_stream_disconnect failed with code: " result)}))
      (catch Throwable t
        {:ok false :error (.getMessage t)}))))

(defn get-stream-state-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (try
      {:ok true :state (pw-stream-get-state lib handle)}
      (catch Throwable t
        {:ok false :error (.getMessage t)}))))

(defn get-stream-time-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (try
      (let [time-ptr (pw-stream-get-time lib handle)]
        (if (pointer-handle? time-ptr)
          {:ok true
           :time-ptr time-ptr
           :ticks (get-stream-time-ticks time-ptr)
           :nsec (get-stream-time-nsec time-ptr)
           :queued-bytes (get-stream-time-queued-bytes time-ptr)}
          {:ok false :error "pw_stream_get_time returned nil"}))
      (catch Throwable t
        {:ok false :error (.getMessage t)}))))

(defn pw-stream-add-listener [^NativeLibrary lib ^Pointer stream ^Pointer listener ^Pointer events ^Pointer data]
  (.invokeVoid (get-fn lib "pw_stream_add_listener") (object-array [stream listener events data])))

(defn callback-pointer [callback]
  (CallbackReference/getFunctionPointer ^Callback callback))

(defn safe-callback-pointer [callback]
  (try
    {:ok true :pointer (callback-pointer callback)}
    (catch Throwable t
      {:ok false :pointer nil :error (.getMessage t)})))

(defn dequeue-buffer-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (pw-stream-dequeue-buffer lib handle)))

(defn queue-buffer-safe! [^NativeLibrary lib handle buffer]
  (when (and (pointer-handle? handle) (pointer-handle? buffer))
    (pw-stream-queue-buffer lib handle buffer)
    true))

(defn fill-pw-buffer! [pw-buffer-pointer ^bytes bytes byte-count stride]
  (let [spa-buffer-pointer (when-not (pointer-null? pw-buffer-pointer)
                             (.getPointer ^Pointer pw-buffer-pointer pw-buffer-buffer-offset))
        n-datas (if spa-buffer-pointer (.getInt ^Pointer spa-buffer-pointer spa-buffer-n-datas-offset) 0)
        datas-pointer (when spa-buffer-pointer (.getPointer ^Pointer spa-buffer-pointer spa-buffer-datas-offset))
        spa-data-pointer (when (and datas-pointer (pos? n-datas)) datas-pointer)
        chunk-pointer (when spa-data-pointer (.getPointer ^Pointer spa-data-pointer spa-data-chunk-offset))
        data-pointer (when spa-data-pointer (.getPointer ^Pointer spa-data-pointer spa-data-data-offset))]
    (cond
      (pointer-null? pw-buffer-pointer)
      {:ok false :error "pw_buffer pointer unavailable"}

      (pointer-null? spa-buffer-pointer)
      {:ok false :error "spa_buffer pointer unavailable"}

      (or (pointer-null? spa-data-pointer) (pointer-null? chunk-pointer) (pointer-null? data-pointer))
      {:ok false :error "spa_data pointers unavailable"}

      :else
      (let [maxsize (.getInt ^Pointer spa-data-pointer spa-data-maxsize-offset)
            requested (.getLong ^Pointer pw-buffer-pointer pw-buffer-requested-offset)
            bounded-request (if (pos? requested) (min requested maxsize) maxsize)
            write-size (int (max 0 (min byte-count bounded-request maxsize)))]
        (.write ^Pointer data-pointer 0 bytes 0 write-size)
        (.setInt ^Pointer chunk-pointer spa-chunk-offset-offset 0)
        (.setInt ^Pointer chunk-pointer spa-chunk-size-offset write-size)
        (.setInt ^Pointer chunk-pointer spa-chunk-stride-offset stride)
        (.setInt ^Pointer chunk-pointer spa-chunk-flags-offset (if (zero? write-size) chunk-empty-flag 0))
        (.setLong ^Pointer pw-buffer-pointer pw-buffer-size-offset (long write-size))
        {:ok true :written-bytes write-size :requested-bytes requested :maxsize maxsize}))))

(defn make-test-pw-buffer [maxsize]
  (let [chunk (allocate-struct-buffer (spa-chunk-size))
        data (allocate-struct-buffer (spa-data-size))
        buffer (allocate-struct-buffer (spa-buffer-size))
        pw-buffer (allocate-struct-buffer (pw-buffer-size))
        payload (allocate-native-buffer maxsize)]
    (.setInt ^Pointer chunk spa-chunk-offset-offset 0)
    (.setInt ^Pointer chunk spa-chunk-size-offset 0)
    (.setInt ^Pointer chunk spa-chunk-stride-offset 0)
    (.setInt ^Pointer chunk spa-chunk-flags-offset chunk-empty-flag)
    (.setInt ^Pointer data spa-data-maxsize-offset maxsize)
    (.setPointer ^Pointer data spa-data-data-offset payload)
    (.setPointer ^Pointer data spa-data-chunk-offset chunk)
    (.setInt ^Pointer buffer spa-buffer-n-datas-offset 1)
    (.setPointer ^Pointer buffer spa-buffer-datas-offset data)
    (.setPointer ^Pointer pw-buffer pw-buffer-buffer-offset buffer)
    (.setLong ^Pointer pw-buffer pw-buffer-size-offset 0)
    (.setLong ^Pointer pw-buffer pw-buffer-requested-offset (long maxsize))
    {:pw-buffer pw-buffer
     :payload payload
     :chunk chunk
     :data data
     :buffer buffer}))

(defn stream-events-layout []
  (let [ptr (pointer-size)]
    {:version-offset 0
     :state-changed-offset (* 1 ptr)
     :process-offset (* 2 ptr)
     :destroy-offset (* 3 ptr)
     :size (* 4 ptr)}))

(defn spa-hook-layout []
  {:size spa-hook-size-64bit
   :alignment (pointer-size)
   :opaque? true})

(defn prepare-spa-hook-memory! []
  (let [{:keys [size alignment] :as layout} (spa-hook-layout)
        memory (allocate-struct-buffer size)]
    {:memory memory
     :size size
     :alignment alignment
     :opaque? (:opaque? layout)}))

(defn prepare-stream-events-memory! [{:keys [state-changed process destroy]}]
  (let [{:keys [version-offset state-changed-offset process-offset destroy-offset size]} (stream-events-layout)
        memory (allocate-struct-buffer size)
        state-result (safe-callback-pointer state-changed)
        process-result (safe-callback-pointer process)
        destroy-result (safe-callback-pointer destroy)
        state-ptr (:pointer state-result)
        process-ptr (:pointer process-result)
        destroy-ptr (:pointer destroy-result)
        errors (vec (keep :error [state-result process-result destroy-result]))]
    (.setInt ^Pointer memory version-offset pw-version-stream-events)
    (.setPointer ^Pointer memory state-changed-offset state-ptr)
    (.setPointer ^Pointer memory process-offset process-ptr)
    (.setPointer ^Pointer memory destroy-offset destroy-ptr)
    {:memory memory
     :size size
     :trampolines-ready? (empty? errors)
     :errors errors
     :callback-pointers {:state-changed state-ptr
                         :process process-ptr
                         :destroy destroy-ptr}}))

(defn make-process-callback [f]
  (reify Callback
    PwProcessCallback
    (callback [_ data]
      (f data))))

(defn make-state-changed-callback [f]
  (reify Callback
    PwStateChangedCallback
    (callback [_ data old-state new-state error]
      (f data old-state new-state error))))
