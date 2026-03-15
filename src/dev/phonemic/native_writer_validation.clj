(ns phonemic.native-writer-validation
  (:require [phonemic.pipewire-native :as native]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [queued (native/queue-chunk! (byte-array 8))
        _ (native/queue-chunk! (byte-array 4))
        processed (native/process-queued-chunk!)
        write-ready (native/write-ready? {:ready? true :missing []})
        write-blocked (native/write-ready? {:ready? true :missing ["pw_stream_queue_buffer"]})]
    (assert! (= 8 (:bytes queued)) "Expected first queued byte count" queued)
    (assert! (= 8 (:processed-bytes processed)) "Expected processed bytes to match dequeued chunk" processed)
    (assert! (= 1 (:processed-chunks processed)) "Expected exactly one processed chunk" processed)
    (assert! write-ready "Expected empty missing symbols to mark write-ready" {:write-ready write-ready})
    (assert! (false? write-blocked) "Expected missing write symbol to block write-ready" {:write-ready write-blocked})
    (native/stop-writer! nil)
    (println "native-writer-validation-ok")))
