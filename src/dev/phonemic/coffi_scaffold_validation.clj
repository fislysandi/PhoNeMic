(ns phonemic.coffi-scaffold-validation
  (:require [phonemic.pipewire-coffi-api :as coffi]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [status (coffi/scaffold-status)
        requirement (coffi/coffi-requirement)
        load-result (coffi/load-pipewire-library)
        wrapper-result (coffi/load-wrapper-status)
        version-result (coffi/pw-get-library-version)
        layout-status (coffi/layout-status)
        layout-memory (coffi/allocate-layout-memory!)
        callback-status (coffi/callback-status)
        events-memory (coffi/allocate-events-table-memory!)
        handle-status (coffi/opaque-handle-status)
        unsupported-handle (coffi/allocate-opaque-handle-memory! :pipewire/not-real)
        stream-handle-memory (coffi/allocate-opaque-handle-memory! :pipewire/stream)]
    (assert! (= :scaffolded (get-in status [:coffi :migration-stage])) "Expected Coffi scaffold stage" status)
    (assert! (= :scaffolded (get-in status [:coffi :simple-wrapper-stage])) "Expected Coffi simple wrapper stage" status)
    (assert! (= :scaffolded (get-in status [:coffi :layout-stage])) "Expected Coffi layout scaffold stage" status)
    (assert! (= (:java-major-version requirement) (get-in status [:coffi :java-major-version])) "Expected matching Java version reporting" {:status status :requirement requirement})
    (assert! (= 64 (get-in layout-status [:layouts :spa-hook :size])) "Expected Coffi spa_hook layout size" layout-status)
    (assert! (= 32 (get-in layout-status [:layouts :pw-stream-events :size])) "Expected Coffi pw_stream_events layout size" layout-status)
    (assert! (= [:pointer] (get-in callback-status [:callbacks :pipewire/process :args])) "Expected Coffi process callback signature" callback-status)
    (assert! (= :void (get-in callback-status [:callbacks :pipewire/state-changed :return])) "Expected Coffi state-changed callback return type" callback-status)
    (assert! (= 8 (get-in handle-status [:handles :pipewire/stream :pointer-size])) "Expected Coffi opaque stream handle pointer size" handle-status)
    (assert! (= :validation (get-in unsupported-handle [:error :type])) "Expected unsupported Coffi handle kind validation error" unsupported-handle)
    (if (coffi/coffi-supported-runtime?)
      (do
        (assert! (contains? load-result :ok) "Expected Coffi load attempt result on supported runtime" load-result)
        (assert! (contains? wrapper-result :ok) "Expected Coffi wrapper status on supported runtime" wrapper-result)
        (assert! (contains? version-result :ok) "Expected Coffi version wrapper result on supported runtime" version-result)
        (assert! (contains? layout-memory :ok) "Expected Coffi layout memory allocation result on supported runtime" layout-memory)
        (assert! (contains? events-memory :ok) "Expected Coffi events table allocation result on supported runtime" events-memory)
        (assert! (contains? stream-handle-memory :ok) "Expected Coffi opaque handle allocation result on supported runtime" stream-handle-memory))
      (do
        (assert! (false? (:ok load-result)) "Expected unsupported runtime to reject Coffi load" load-result)
        (assert! (false? (:ok wrapper-result)) "Expected unsupported runtime to reject Coffi wrapper loading" wrapper-result)
        (assert! (false? (:ok version-result)) "Expected unsupported runtime to reject Coffi version call" version-result)
        (assert! (false? (:ok layout-memory)) "Expected unsupported runtime to reject Coffi layout allocation" layout-memory)
        (assert! (false? (:ok events-memory)) "Expected unsupported runtime to reject Coffi events table allocation" events-memory)
        (assert! (false? (:ok stream-handle-memory)) "Expected unsupported runtime to reject Coffi opaque handle allocation" stream-handle-memory)
        (assert! (= :runtime (get-in load-result [:error :type])) "Expected runtime error for unsupported Coffi scaffold" load-result)))
    (println "coffi-scaffold-validation-ok")))
