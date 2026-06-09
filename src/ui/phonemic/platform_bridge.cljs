(ns phonemic.platform-bridge
  (:require [phonemic.bridge :as bridge]))

(defn- bridge-object []
  (aget js/window "phonemicBridge"))

(defn- promise-like? [value]
  (and (some? value)
       (fn? (aget value "then"))))

(defn- call-method [obj method payload]
  (let [f (aget obj method)]
    (when (fn? f)
      (if (nil? payload)
        (.call f obj)
        (.call f obj payload)))))

(defn- parse-json-string [value]
  (try
    (js->clj (.parse js/JSON value) :keywordize-keys true)
    (catch :default _
      {:ok true :value value})))

(defn- normalize-js-result [value default-message]
  (let [result (cond
                 (nil? value) {:ok true}
                 (boolean? value) {:ok value}
                 (string? value) (parse-json-string value)
                 :else (js->clj value :keywordize-keys true))]
    (-> result
        bridge/sanitize-result
        (bridge/normalize-result default-message))))

(defn- normalize-js-failure [reason default-message]
  (cond
    (instance? js/Error reason)
    (bridge/error-result :bridge
                         (or (.-message reason) default-message)
                         "Check platform bridge logs")

    (string? reason)
    (bridge/error-result :bridge reason "Check platform bridge logs")

    :else
    (normalize-js-result reason default-message)))

(defn- resolve-result [value default-message]
  (if (promise-like? value)
    (-> value
        (.then #(normalize-js-result % default-message))
        (.catch #(normalize-js-failure % default-message)))
    (js/Promise.resolve (normalize-js-result value default-message))))

(defn- invoke [method payload default-message]
  (let [obj (bridge-object)]
    (if obj
      (try
        (let [raw (call-method obj method payload)]
          (if (nil? raw)
            (js/Promise.resolve
             (bridge/error-result :bridge
                                  "Platform bridge method unavailable"
                                  (str "Missing method: " method)))
            (resolve-result raw default-message)))
        (catch :default _
          (js/Promise.resolve
           (bridge/error-result :bridge
                                default-message
                                "Check platform bridge logs"))))
      (js/Promise.resolve
       (bridge/error-result :bridge
                            "Platform bridge unavailable"
                            "Run in Android/Linux shell for device operations")))))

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
