(ns phonemic.smoke
  (:require [phonemic.connection :as connection]))

(defn -main []
  (let [session (-> (connection/initial-session)
                    (connection/select-transport :usb)
                    (connection/connect "192.168.1.42")
                    (connection/start-stream))]
    (if (and (:connected? session) (:streaming? session))
      (do
        (println "smoke-ok")
        (System/exit 0))
      (do
        (println "smoke-failed" session)
        (System/exit 1)))))
