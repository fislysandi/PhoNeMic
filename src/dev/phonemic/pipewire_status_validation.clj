(ns phonemic.pipewire-status-validation
  (:require [phonemic.pipewire :as pipewire]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [runtime (atom {:audio-backend :native
                       :writer-backend nil
                       :gain 1.0
                       :target-buffer-ms 0
                       :pending-bytes nil})
        selection (pipewire/select-backend)
        status (pipewire/status runtime)]
    (assert! (contains? selection :lowlevel-selection) "Expected low-level selection nested in select-backend" selection)
    (assert! (= :jna (get-in selection [:lowlevel-selection :preferred])) "Expected select-backend diagnostics to prefer JNA on current host" selection)
    (assert! (= :pipewire-lowlevel (get-in selection [:native :backend :source])) "Expected native probe to flow through pipewire_lowlevel" selection)
    (assert! (= :jna (get-in selection [:native-init :native :backend-id])) "Expected native init to report low-level JNA backend" selection)
    (assert! (:ok status) "Expected pipewire status to succeed" status)
    (assert! (contains? (get-in status [:audio :native-lowlevel-comparison]) :ok) "Expected low-level comparison nested in pipewire status" status)
    (assert! (= :jna (get-in status [:audio :native-lowlevel-comparison :comparison :jna :version :backend])) "Expected JNA comparison details in pipewire status" status)
    (println "pipewire-status-validation-ok")))
