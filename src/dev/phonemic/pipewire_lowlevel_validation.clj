(ns phonemic.pipewire-lowlevel-validation
  (:require [phonemic.pipewire-lowlevel :as lowlevel]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [status (lowlevel/backend-status)
        invalid (lowlevel/library-version :not-real)
        jna-version (lowlevel/library-version :jna)
        jna-init (lowlevel/init! :jna)
        jna-deinit (lowlevel/deinit! :jna jna-init)
        coffi-version (lowlevel/library-version :coffi)]
    (assert! (:ok status) "Expected backend status result" status)
    (assert! (= true (get-in status [:backends :jna :supported?])) "Expected JNA backend support" status)
    (assert! (= :validation (get-in invalid [:error :type])) "Expected invalid backend validation error" invalid)
    (assert! (:ok jna-version) "Expected JNA version lookup to succeed" jna-version)
    (assert! (:ok jna-init) "Expected JNA init to succeed" jna-init)
    (assert! (:ok jna-deinit) "Expected JNA deinit to succeed" jna-deinit)
    (if (get-in status [:backends :coffi :supported?])
      (assert! (contains? coffi-version :ok) "Expected Coffi version result on supported runtime" coffi-version)
      (do
        (assert! (false? (:ok coffi-version)) "Expected Coffi version to fail closed on unsupported runtime" coffi-version)
        (assert! (= :runtime (get-in coffi-version [:error :type])) "Expected Coffi runtime error on unsupported host" coffi-version)))
    (println "pipewire-lowlevel-validation-ok")))
