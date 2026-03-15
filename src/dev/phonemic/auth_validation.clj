(ns phonemic.auth-validation
  (:require [phonemic.daemon :as daemon]))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn -main []
  (let [loopback (daemon/access-decision true nil nil)
        remote-disabled (daemon/access-decision false nil nil)
        remote-authorized (daemon/access-decision false "secret-token" "secret-token")
        remote-rejected (daemon/access-decision false "secret-token" "wrong-token")]
    (assert! (:ok loopback) "Expected loopback access to pass" loopback)
    (assert! (= 403 (:status remote-disabled)) "Expected remote access without token to be disabled" remote-disabled)
    (assert! (:ok remote-authorized) "Expected matching token to authorize remote access" remote-authorized)
    (assert! (= 401 (:status remote-rejected)) "Expected mismatched token to be rejected" remote-rejected)
    (println "auth-validation-ok")))
