(ns phonemic.coffi-scaffold-validation
  (:require [phonemic.pipewire-coffi-api :as coffi]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [status (coffi/scaffold-status)
        requirement (coffi/coffi-requirement)
        load-result (coffi/load-pipewire-library)]
    (assert! (= :scaffolded (get-in status [:coffi :migration-stage])) "Expected Coffi scaffold stage" status)
    (assert! (= (:java-major-version requirement) (get-in status [:coffi :java-major-version])) "Expected matching Java version reporting" {:status status :requirement requirement})
    (if (coffi/coffi-supported-runtime?)
      (assert! (contains? load-result :ok) "Expected Coffi load attempt result on supported runtime" load-result)
      (do
        (assert! (false? (:ok load-result)) "Expected unsupported runtime to reject Coffi load" load-result)
        (assert! (= :runtime (get-in load-result [:error :type])) "Expected runtime error for unsupported Coffi scaffold" load-result)))
    (println "coffi-scaffold-validation-ok")))
