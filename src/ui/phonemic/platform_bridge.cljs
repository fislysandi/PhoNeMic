(ns phonemic.platform-bridge
  (:require [phonemic.bridge :as bridge]))

(defn- bridge-object []
  (aget js/window "phonemicBridge"))

(defn- call-method [obj method payload]
  (let [f (aget obj method)]
    (when (fn? f)
      (if (nil? payload)
        (.call f obj)
        (.call f obj payload)))))

(defn- normalize-js-result [value default-message]
  (let [result (cond
                 (nil? value) {:ok true}
                 (boolean? value) {:ok value}
                 :else (js->clj value :keywordize-keys true))]
    (bridge/normalize-result result default-message)))

(defn- invoke [method payload default-message]
  (let [obj (bridge-object)]
    (if obj
      (try
        (let [raw (call-method obj method payload)]
          (if raw
            (normalize-js-result raw default-message)
            (bridge/error-result :bridge
                                 "Platform bridge method unavailable"
                                 (str "Missing method: " method))))
        (catch :default _
          (bridge/error-result :bridge
                               default-message
                               "Check platform bridge logs")))
      (bridge/error-result :bridge
                           "Platform bridge unavailable"
                           "Run in Android/Linux shell for device operations"))))

(defn connect! [transport peer]
  (invoke "connect"
          #js {:transport (name transport)
               :peer (or peer "")}
          "Transport connect failed"))

(defn discover-peers! [transport]
  (invoke "discoverPeers"
          #js {:transport (name transport)}
          "Peer discovery failed"))

(defn disconnect! []
  (invoke "disconnect" nil "Disconnect failed"))

(defn start-stream! []
  (invoke "startStream" nil "Start stream failed"))

(defn stop-stream! []
  (invoke "stopStream" nil "Stop stream failed"))

(defn daemon-status! []
  (invoke "daemonStatus" nil "Daemon status check failed"))

(defn daemon-enable! []
  (invoke "daemonEnable" nil "Daemon enable failed"))

(defn daemon-disable! []
  (invoke "daemonDisable" nil "Daemon disable failed"))

(defn daemon-start! []
  (invoke "daemonStart" nil "Daemon start failed"))

(defn daemon-stop! []
  (invoke "daemonStop" nil "Daemon stop failed"))

(defn daemon-install! []
  (invoke "daemonInstall" nil "Daemon install failed"))

(defn audio-precaution! [speaker-mode allow-loop-risk]
  (invoke "audioPrecaution"
          #js {:speaker-mode (name speaker-mode)
               :allow-loop-risk (boolean allow-loop-risk)}
          "Audio precaution update failed"))
