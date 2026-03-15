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
        version-result (coffi/pw-get-library-version)]
    (assert! (= :scaffolded (get-in status [:coffi :migration-stage])) "Expected Coffi scaffold stage" status)
    (assert! (= :scaffolded (get-in status [:coffi :simple-wrapper-stage])) "Expected Coffi simple wrapper stage" status)
    (assert! (= (:java-major-version requirement) (get-in status [:coffi :java-major-version])) "Expected matching Java version reporting" {:status status :requirement requirement})
    (if (coffi/coffi-supported-runtime?)
      (do
        (assert! (contains? load-result :ok) "Expected Coffi load attempt result on supported runtime" load-result)
        (assert! (contains? wrapper-result :ok) "Expected Coffi wrapper status on supported runtime" wrapper-result)
        (assert! (contains? version-result :ok) "Expected Coffi version wrapper result on supported runtime" version-result))
      (do
        (assert! (false? (:ok load-result)) "Expected unsupported runtime to reject Coffi load" load-result)
        (assert! (false? (:ok wrapper-result)) "Expected unsupported runtime to reject Coffi wrapper loading" wrapper-result)
        (assert! (false? (:ok version-result)) "Expected unsupported runtime to reject Coffi version call" version-result)
        (assert! (= :runtime (get-in load-result [:error :type])) "Expected runtime error for unsupported Coffi scaffold" load-result)))
    (println "coffi-scaffold-validation-ok")))
