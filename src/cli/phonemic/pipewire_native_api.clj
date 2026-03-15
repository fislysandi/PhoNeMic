(ns phonemic.pipewire-native-api
  (:import (com.sun.jna Callback Function Memory NativeLibrary Pointer)))

(definterface PwProcessCallback
  (invoke [data]))

(definterface PwStateChangedCallback
  (invoke [data old-state new-state error]))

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

(defn dequeue-buffer-safe! [^NativeLibrary lib handle]
  (when (pointer-handle? handle)
    (pw-stream-dequeue-buffer lib handle)))

(defn queue-buffer-safe! [^NativeLibrary lib handle buffer]
  (when (and (pointer-handle? handle) (pointer-handle? buffer))
    (pw-stream-queue-buffer lib handle buffer)
    true))

(defn make-process-callback [f]
  (reify Callback PwProcessCallback
    (invoke [_ data]
      (f data))))

(defn make-state-changed-callback [f]
  (reify Callback PwStateChangedCallback
    (invoke [_ data old-state new-state error]
      (f data old-state new-state error))))
