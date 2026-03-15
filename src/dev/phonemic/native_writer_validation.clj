(ns phonemic.native-writer-validation
  (:require [phonemic.pipewire-native :as native]
            [phonemic.pipewire-native-api :as api]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [queued (native/queue-chunk! (byte-array 8))
        _ (native/queue-chunk! (byte-array 4))
        processed (native/process-queued-chunk!)
        partial (native/drain-queue-state {:chunks [(byte-array 8) (byte-array 4)]
                                           :bytes 12
                                           :processed-chunks 0
                                           :processed-bytes 0
                                           :last-process-ms nil
                                           :last-write-plan nil}
                                          10)
        staged (native/stage-drained-bytes! (byte-array [1 2 3 4]) 4)
        drained-staged (do
                         (native/queue-chunk! (byte-array [9 8 7 6 5 4]))
                         (native/drain-and-stage! 4))
        fake-buffer (api/make-test-pw-buffer 8)
        listener-memory (api/prepare-stream-events-memory!
                         {:state-changed (api/make-state-changed-callback (fn [_ _ _ _] nil))
                          :process (api/make-process-callback (fn [_] nil))
                          :destroy (api/make-process-callback (fn [_] nil))})
        hook-memory (api/prepare-spa-hook-memory!)
        fill-result (api/fill-pw-buffer! (:pw-buffer fake-buffer) (byte-array [1 2 3 4 5 6]) 6 2)
        transition (native/stream-state-transition {:state :created :handle (:payload fake-buffer)} :connected (:payload fake-buffer))
        real-stream-default (native/real-stream-enabled?)
        listener-layout-default (native/listener-layout-enabled?)
        attach-default (native/listener-attach-enabled?)
        attach-execution-default (native/listener-attach-execution-enabled?)
        attach-eligible (native/listener-attach-eligible? {:stream-object {:real-handle? true}
                                                           :listener-layout {:prepared? true :trampolines-ready? true :attached? false}})
        attach-attempt (native/attempt-listener-attach!)
        impossible-live (native/live-write-possible? :experimental-stream)
        live-roundtrip (native/attempt-live-buffer-roundtrip!)
        write-ready (native/write-ready? {:ready? true :missing []})
        write-blocked (native/write-ready? {:ready? true :missing ["pw_stream_queue_buffer"]})]
    (assert! (= 8 (:bytes queued)) "Expected first queued byte count" queued)
    (assert! (= 12 (:processed-bytes processed)) "Expected processed bytes to match all queued bytes under default drain" processed)
    (assert! (= 2 (:processed-chunks processed)) "Expected both queued chunks to drain under default process budget" processed)
    (assert! (= 10 (:written-bytes partial)) "Expected bounded partial drain bytes" partial)
    (assert! (= 1 (count (get-in partial [:write-queue :chunks]))) "Expected partial drain to keep only the remainder chunk" partial)
    (assert! (= 2 (get-in partial [:write-queue :bytes])) "Expected remainder bytes after partial drain" partial)
    (assert! (:staged? staged) "Expected staged write result" staged)
    (assert! (= 4 (get-in (native/state-snapshot) [:write-buffer :last-write-size])) "Expected native buffer last-write-size update" (native/state-snapshot))
    (assert! (= 4 (:written-bytes drained-staged)) "Expected bounded drain-and-stage bytes" drained-staged)
    (assert! (:staged? drained-staged) "Expected drain-and-stage to stage bytes" drained-staged)
    (assert! (= 6 (:written-bytes fill-result)) "Expected fake pw_buffer fill to copy requested bytes" fill-result)
    (assert! (= [1 2 3 4 5 6] (seq (api/read-buffer-bytes (:payload fake-buffer) 6))) "Expected fake payload memory to contain written PCM bytes" fill-result)
    (assert! (pos? (:size listener-memory)) "Expected listener layout memory allocation" listener-memory)
    (assert! (contains? listener-memory :trampolines-ready?) "Expected trampoline readiness field" listener-memory)
    (assert! (vector? (:errors listener-memory)) "Expected trampoline preparation errors vector" listener-memory)
    (assert! (= 64 (:size hook-memory)) "Expected opaque spa_hook buffer size" hook-memory)
    (assert! (= (api/pointer-size) (:alignment hook-memory)) "Expected spa_hook alignment to match pointer size" hook-memory)
    (assert! (:opaque? hook-memory) "Expected spa_hook modeling to stay opaque" hook-memory)
    (assert! (:real-handle? transition) "Expected pointer-backed transition to preserve real handle state" transition)
    (assert! (false? real-stream-default) "Expected real stream path to stay disabled by default" {:real-stream-enabled real-stream-default})
    (assert! (false? listener-layout-default) "Expected listener layout gate to stay disabled by default" {:listener-layout-enabled listener-layout-default})
    (assert! (false? attach-default) "Expected listener attach gate to stay disabled by default" {:listener-attach-enabled attach-default})
    (assert! (false? attach-execution-default) "Expected listener attach execution gate to stay disabled by default" {:listener-attach-execution-enabled attach-execution-default})
    (assert! (false? attach-eligible) "Expected attach eligibility to remain false without env gate" {:attach-eligible attach-eligible})
    (assert! (false? (:attach-attempted? attach-attempt)) "Expected attach attempt helper to stay non-executing by default" attach-attempt)
    (assert! (false? impossible-live) "Expected placeholder handle to be non-live" {:possible impossible-live})
    (assert! (false? (:attempted? live-roundtrip)) "Expected live roundtrip to skip without pointer handle" live-roundtrip)
    (assert! write-ready "Expected empty missing symbols to mark write-ready" {:write-ready write-ready})
    (assert! (false? write-blocked) "Expected missing write symbol to block write-ready" {:write-ready write-blocked})
    (let [saved-state @native/native-state
          attach-missing-hook (binding [*unchecked-math* false]
                                (with-redefs [native/listener-attach-enabled? (constantly true)
                                              native/real-stream-enabled? (constantly true)
                                              native/listener-attach-execution-enabled? (constantly false)]
                                  (reset! native/native-state {:stream-object {:real-handle? true :handle (:payload fake-buffer)}
                                                               :listener-layout {:prepared? true
                                                                                 :trampolines-ready? true
                                                                                 :attached? false
                                                                                 :attach-enabled? true
                                                                                 :attach-eligible? true
                                                                                 :attach-execution-enabled? false
                                                                                 :hook-memory nil
                                                                                 :last-error nil}})
                                  (let [result (native/attempt-listener-attach!)]
                                    (reset! native/native-state saved-state)
                                    result)))]
      (assert! (= "spa_hook memory not prepared" (:last-error attach-missing-hook)) "Expected attach helper to require prepared hook memory" attach-missing-hook))
    (native/stop-writer! nil)
    (println "native-writer-validation-ok")))
