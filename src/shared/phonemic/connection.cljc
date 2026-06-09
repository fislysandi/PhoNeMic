(ns phonemic.connection
  (:require [phonemic.config :as config]
            [phonemic.transport :as transport]))

(defn valid-transport? [transport]
  (contains? (set config/supported-transports) transport))

(defn initial-session []
  {:selected-transport :wifi
   :connected? false
   :streaming? false
   :peer nil
   :error nil})

(defn select-transport [session transport]
  (if (valid-transport? transport)
    (assoc session :selected-transport transport :error nil)
    (assoc session :error {:type :validation
                           :message "Unsupported transport"})))

(defn connect [session peer]
  (let [transport-id (:selected-transport session)
        result (transport/connect-by-transport session transport-id peer)]
    (if (:ok result)
      (:session result)
      (assoc session :error (:error result)))))

(defn disconnect [session]
  (let [transport-id (:selected-transport session)
        disconnected (transport/disconnect-by-transport session transport-id)]
    (-> disconnected
        (assoc :connected? false)
        (assoc :streaming? false))))

(defn start-stream [session]
  (if (:connected? session)
    (let [transport-id (:selected-transport session)
          streamed (transport/stream-by-transport session transport-id)]
      (assoc streamed :streaming? true :error nil))
    (assoc session :error {:type :state
                           :message "Connect first"})))

(defn stop-stream [session]
  (assoc session :streaming? false))
