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
        coffi-version (lowlevel/library-version :coffi)
        comparison (lowlevel/compare-backends)
        jna-readiness (lowlevel/backend-readiness comparison :jna)
        coffi-readiness (lowlevel/backend-readiness comparison :coffi)
        selection (lowlevel/select-ready-backend comparison)]
    (assert! (:ok status) "Expected backend status result" status)
    (assert! (= true (get-in status [:backends :jna :supported?])) "Expected JNA backend support" status)
    (assert! (= :validation (get-in invalid [:error :type])) "Expected invalid backend validation error" invalid)
    (assert! (:ok jna-version) "Expected JNA version lookup to succeed" jna-version)
    (assert! (:ok jna-init) "Expected JNA init to succeed" jna-init)
    (assert! (:ok jna-deinit) "Expected JNA deinit to succeed" jna-deinit)
    (assert! (:ok comparison) "Expected backend comparison result" comparison)
    (assert! (:ok (get-in comparison [:comparison :jna :version])) "Expected JNA version in comparison" comparison)
    (assert! (:ready? jna-readiness) "Expected JNA readiness on current host" jna-readiness)
    (assert! (= :jna (:preferred selection)) "Expected JNA to be selected on current host" selection)
    (if (get-in status [:backends :coffi :supported?])
      (do
        (assert! (contains? coffi-version :ok) "Expected Coffi version result on supported runtime" coffi-version)
        (assert! (contains? (get-in comparison [:comparison :coffi :version]) :ok) "Expected Coffi version result in comparison" comparison)
        (assert! (:ready? coffi-readiness) "Expected Coffi readiness on supported runtime" coffi-readiness))
      (do
        (assert! (false? (:ok coffi-version)) "Expected Coffi version to fail closed on unsupported runtime" coffi-version)
        (assert! (false? (get-in comparison [:comparison :coffi :version :ok])) "Expected Coffi version in comparison to fail closed" comparison)
        (assert! (false? (:ready? coffi-readiness)) "Expected Coffi readiness to be false on unsupported host" coffi-readiness)
        (assert! (= :runtime (get-in coffi-version [:error :type])) "Expected Coffi runtime error on unsupported host" coffi-version)))
    (println "pipewire-lowlevel-validation-ok")))
