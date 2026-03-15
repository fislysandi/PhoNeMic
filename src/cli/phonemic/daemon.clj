(ns phonemic.daemon
  (:require [clojure.data.json :as json]
            [clojure.edn :as edn]
            [clojure.java.shell :as sh]
            [clojure.string :as str]
            [phonemic.bridge :as bridge]
            [phonemic.connection :as connection]
            [phonemic.pipewire :as pipewire])
  (:import (com.sun.net.httpserver HttpExchange HttpHandler HttpServer)
            (java.io File)
            (java.net InetAddress InetSocketAddress)
            (java.nio ByteBuffer)
            (java.nio.charset StandardCharsets)))

(defn- config-file-path []
  (str (System/getProperty "user.home") "/.config/phonemic/config.edn"))

(defn- ensure-config-dir! []
  (let [file (File. (config-file-path))
        parent (.getParentFile file)]
    (when parent
      (.mkdirs parent))))

(defn- lock-file-path []
  (str (System/getProperty "user.home") "/.config/phonemic/daemon.lock"))

(defn- release-daemon-lock! [lock-state]
  (when lock-state
    (try
      (.release (:lock lock-state))
      (catch Throwable _))
    (try
      (.close (:channel lock-state))
      (catch Throwable _))
    (try
      (.close (:raf lock-state))
      (catch Throwable _))))

(defn- acquire-daemon-lock! [host port]
  (ensure-config-dir!)
  (let [path (lock-file-path)
        raf (java.io.RandomAccessFile. path "rw")
        channel (.getChannel raf)
        lock (.tryLock channel)]
    (if lock
      (let [payload (str "pid=" (.pid (java.lang.ProcessHandle/current)) " host=" host " port=" port "\n")
            bytes (.getBytes payload StandardCharsets/UTF_8)]
        (.truncate channel 0)
        (.position channel 0)
        (.write channel (ByteBuffer/wrap bytes))
        {:ok true
         :lock-state {:raf raf :channel channel :lock lock :path path}})
      (do
        (.close channel)
        (.close raf)
        {:ok false
         :error {:type :state
                 :message "Daemon already running"
                 :hint (str "Lock file busy at " path ". Stop existing daemon first.")}}))))

(defn- load-config []
  (let [path (config-file-path)
        file (File. path)]
    (if (.exists file)
      (try
        (edn/read-string (slurp path))
        (catch Throwable _
          {}))
      {})))

(defn- save-config! [state runtime]
  (let [config {:session {:selected-transport (:selected-transport @state)
                          :peer (:peer @state)}
                :audio {:gain (:gain @runtime)
                        :target-buffer-ms (:target-buffer-ms @runtime)}
                :precaution {:speaker-mode (:speaker-mode @runtime)
                             :allow-loop-risk (:allow-loop-risk @runtime)}}]
    (ensure-config-dir!)
    (spit (config-file-path) (pr-str config))))

(defn initial-state [config]
  (let [session (connection/initial-session)
        selected-transport (get-in config [:session :selected-transport])
        peer (get-in config [:session :peer])]
    (atom (cond-> session
            selected-transport (assoc :selected-transport selected-transport)
            peer (assoc :peer peer)))))

(declare configured-auth-token)

(defn- initial-runtime [config]
  (let [detected (pipewire/detect-speaker-mode)
        backend-selection (pipewire/select-backend)
        auth-token (configured-auth-token)
        saved-gain (get-in config [:audio :gain])
        saved-target-buffer-ms (get-in config [:audio :target-buffer-ms])
        saved-speaker-mode (get-in config [:precaution :speaker-mode])
        saved-loop-risk (get-in config [:precaution :allow-loop-risk])]
    (atom {:module-id nil
           :writer-process nil
           :writer-backend nil
           :audio-backend (:audio-backend backend-selection)
           :native-info (:native backend-selection)
           :native-init-info (:native-init backend-selection)
           :auth-token auth-token
           :gain (double (or saved-gain 1.0))
           :target-buffer-ms (long (or saved-target-buffer-ms 0))
           :pending-bytes nil
           :speaker-mode (or saved-speaker-mode (:speaker-mode detected) :unknown)
           :speaker-detect-source (if saved-speaker-mode :persisted (:source detected))
           :allow-loop-risk (boolean saved-loop-risk)})))

(defn- to-json-bytes [value]
  (.getBytes (json/write-str value) StandardCharsets/UTF_8))

(defn- parse-body [^HttpExchange exchange]
  (let [raw (slurp (.getRequestBody exchange))]
    (if (str/blank? raw)
      {}
      (try
        (json/read-str raw :key-fn keyword)
        (catch Throwable _
          {:__invalid_json true})))))

(defn configured-auth-token []
  (some-> (System/getenv "PHONEMIC_DAEMON_TOKEN") str/trim not-empty))

(defn loopback-address? [^InetAddress address]
  (and address
       (or (.isAnyLocalAddress address)
           (.isLoopbackAddress address))))

(defn request-token [^HttpExchange exchange]
  (let [headers (.getRequestHeaders exchange)
        auth-header (some-> (.getFirst headers "Authorization") str/trim not-empty)
        direct-token (some-> (.getFirst headers "X-Phonemic-Token") str/trim not-empty)]
    (cond
      (and auth-header (str/starts-with? auth-header "Bearer "))
      (some-> auth-header (subs 7) str/trim not-empty)

      direct-token
      direct-token

      :else nil)))

(defn access-decision [loopback? configured-token provided-token]
  (cond
    loopback?
    {:ok true :mode :loopback}

    (nil? configured-token)
    {:ok false
     :status 403
     :payload (bridge/error-result :auth
                                   "Remote daemon access disabled"
                                   "Set PHONEMIC_DAEMON_TOKEN and send it as Authorization: Bearer <token>")}

    (= configured-token provided-token)
    {:ok true :mode :token}

    :else
    {:ok false
     :status 401
     :payload (bridge/error-result :auth
                                   "Invalid or missing daemon token"
                                   "Send Authorization: Bearer <token> or X-Phonemic-Token")}))

(defn request-access [^HttpExchange exchange configured-token]
  (let [remote-address (some-> exchange .getRemoteAddress .getAddress)
        provided-token (request-token exchange)]
    (access-decision (loopback-address? remote-address) configured-token provided-token)))

(defn- write-json! [^HttpExchange exchange status payload]
  (let [bytes (to-json-bytes payload)]
    (.add (.getResponseHeaders exchange) "Content-Type" "application/json")
    (.sendResponseHeaders exchange status (long (alength bytes)))
    (with-open [os (.getResponseBody exchange)]
      (.write os bytes))))

(defn- precaution-response [runtime]
  {:precaution {:speaker-mode (:speaker-mode @runtime)
                :speaker-detect-source (:speaker-detect-source @runtime)
                :allow-loop-risk (:allow-loop-risk @runtime)}})

(defn- session-response [state runtime]
  (merge {:ok true :session @state}
          (precaution-response runtime)
         {:access {:token-required? (boolean (:auth-token @runtime))
                   :loopback-only? (nil? (:auth-token @runtime))}}
          (pipewire/status runtime)))

(defn- blocked-by-speaker-loop? [runtime]
  (let [{:keys [speaker-mode allow-loop-risk]} @runtime]
    (and (= speaker-mode :speakers)
         (not allow-loop-risk))))

(defn- speaker-loop-error [state runtime]
  (merge {:ok false
          :session @state
          :error {:type :safety
                  :message "Speaker feedback risk detected"
                  :hint "Use headphones or set allow-loop-risk=true explicitly"}}
         (precaution-response runtime)))

(declare ensure-transport-connectable)

(defn- route-connect [state body]
  (let [transport (some-> (:transport body) keyword)
        requested-peer (:peer body)
        connectable (ensure-transport-connectable transport requested-peer)]
    (if-not (:ok connectable)
      [400 {:ok false
            :session @state
            :error (:error connectable)}]
      (let [peer (:peer connectable)]
        (swap! state connection/select-transport transport)
        (swap! state connection/connect peer)
        (if (:connected? @state)
          [200 {:ok true :session @state}]
          [400 {:ok false
                :session @state
                :error (or (:error @state)
                           {:type :validation
                            :message "Connection failed"
                            :hint "Check transport and peer values"})}])))))

(defn- route-disconnect [state runtime]
  (swap! state connection/disconnect)
  (pipewire/stop-audio-writer! runtime)
  (pipewire/teardown-virtual-mic! runtime)
  [200 (session-response state runtime)])

(defn- route-start-stream [state runtime]
  (swap! state connection/start-stream)
  (cond
    (blocked-by-speaker-loop? runtime)
    (let [error-payload (speaker-loop-error state runtime)]
      (swap! state assoc :streaming? false :error (:error error-payload))
      [409 error-payload])

    (not (:streaming? @state))
    [400 {:ok false :session @state :error (:error @state)}]

    :else
    (let [audio-result (pipewire/ensure-virtual-mic! runtime)]
      (if-not (:ok audio-result)
        (do
          (swap! state assoc :streaming? false :error (:error audio-result))
          [500 {:ok false :session @state :error (:error audio-result)}])
        (let [writer-result (pipewire/start-audio-writer! runtime)]
          (if (:ok writer-result)
            [200 (session-response state runtime)]
            (do
              (swap! state assoc :streaming? false :error (:error writer-result))
              [500 {:ok false :session @state :error (:error writer-result)}])))))))

(defn- route-stop-stream [state runtime]
  (swap! state connection/stop-stream)
  (pipewire/stop-audio-writer! runtime)
  (pipewire/teardown-virtual-mic! runtime)
  [200 (session-response state runtime)])

(defn- route-audio-setup [state runtime]
  (let [audio-result (pipewire/ensure-virtual-mic! runtime)]
    (if (:ok audio-result)
      [200 (session-response state runtime)]
      [500 audio-result])))

(defn- route-audio-push [runtime body]
  (let [chunk-base64 (:pcm16le body)]
    (if (str/blank? chunk-base64)
      [400 {:ok false
            :error {:type :validation
                    :message "Missing pcm16le payload"
                    :hint "Send base64 audio chunk in pcm16le field"}}]
      (if (> (count chunk-base64) 1000000)
        [413 {:ok false
              :error {:type :validation
                      :message "Audio payload too large"
                      :hint "Chunk must be <= 1,000,000 base64 chars"}}]
        (try
          (let [bytes (pipewire/decode-base64 chunk-base64)
                byte-count (alength ^bytes bytes)]
            (if (odd? byte-count)
              [400 {:ok false
                    :error {:type :validation
                            :message "Odd-length PCM payload"
                            :hint "PCM16LE is 16-bit; send a base64 chunk whose byte count is even"}}]
              (let [result (pipewire/push-audio-bytes! runtime bytes)]
                (if (:ok result)
                  [200 result]
                  [409 result]))))
          (catch IllegalArgumentException _
            [400 {:ok false
                  :error {:type :validation
                          :message "Invalid base64 audio chunk"
                          :hint "Encode raw PCM16LE mono 48k chunk as base64"}}]))))))

(defn- route-audio-precaution [state runtime body]
  (let [speaker-mode (some-> (:speaker-mode body) keyword)
        allow-loop-risk (boolean (:allow-loop-risk body))]
    (if (contains? #{:headphones :speakers :unknown} speaker-mode)
      (do
        (swap! runtime assoc
               :speaker-mode speaker-mode
               :speaker-detect-source :manual
               :allow-loop-risk allow-loop-risk)
        [200 (session-response state runtime)])
      [400 {:ok false
            :error {:type :validation
                    :message "Invalid speaker-mode"
                    :hint "Use headphones, speakers, or unknown"}}])))

(defn- route-audio-teardown [state runtime]
  (pipewire/stop-audio-writer! runtime)
  (let [audio-result (pipewire/teardown-virtual-mic! runtime)]
    (if (:ok audio-result)
      [200 (session-response state runtime)]
      [500 audio-result])))

(defn- valid-number? [value]
  (number? value))

(defn- route-audio-config [state runtime body]
  (let [gain (:gain body)
        target-buffer-ms (:target-buffer-ms body)]
    (cond
      (and (contains? body :gain) (not (valid-number? gain)))
      [400 {:ok false
            :error {:type :validation
                    :message "Invalid gain"
                    :hint "Use a numeric gain between 0.0 and 4.0"}}]

      (and (contains? body :target-buffer-ms) (not (valid-number? target-buffer-ms)))
      [400 {:ok false
            :error {:type :validation
                    :message "Invalid target-buffer-ms"
                    :hint "Use a numeric latency buffer between 0 and 250 ms"}}]

      :else
      (do
        (when (contains? body :gain)
          (swap! runtime assoc :gain (pipewire/clamp-gain gain)))
        (when (contains? body :target-buffer-ms)
          (swap! runtime assoc
                 :target-buffer-ms (pipewire/clamp-target-buffer-ms target-buffer-ms)
                 :pending-bytes nil))
        [200 (session-response state runtime)]))))

(defn- route-status [state runtime]
  [200 (session-response state runtime)])

(defn- parse-ip-neigh-peers [output]
  (->> (str/split-lines (or output ""))
       (keep (fn [line]
               (let [ip (re-find #"\b(?:\d{1,3}\.){3}\d{1,3}\b" line)
                     failed? (str/includes? line "FAILED")
                     incomplete? (str/includes? line "INCOMPLETE")]
                 (when (and ip (not failed?) (not incomplete?) (not= ip "127.0.0.1"))
                   ip))))
       distinct
       sort
       vec))

(defn- parse-adb-devices [output]
  (->> (str/split-lines (or output ""))
       (drop 1)
       (keep (fn [line]
               (let [trimmed (str/trim line)]
                 (when-not (str/blank? trimmed)
                   (let [[serial state] (str/split trimmed #"\s+" 3)]
                     (when (and serial (= "device" state))
                       serial))))))
       distinct
       sort
       vec))

(defn- discover-adb-devices []
  (let [{:keys [exit out err]} (sh/sh "adb" "devices" "-l")
        peers (if (zero? exit) (parse-adb-devices out) [])]
    (if (zero? exit)
      {:ok true :peers peers :source "adb-devices"}
      {:ok false
       :error {:type :network
               :message "Failed to discover ADB devices"
               :hint (or (some-> err str/trim not-empty)
                         "Install adb and verify USB/ADB access")}})))

(defn- discover-adb-peers []
  (let [result (discover-adb-devices)]
    (if (:ok result)
      [200 {:ok true
            :transport "adb"
            :peers (:peers result)
            :source (:source result)}]
      [500 result])))

(defn- discover-usb-peers []
  (let [result (discover-adb-devices)]
    (if-not (:ok result)
      [500 result]
      (let [usb-peers (->> (:peers result)
                           (remove #(str/includes? % ":"))
                           vec)]
        [200 {:ok true
              :transport "usb"
              :peers usb-peers
              :source "adb-devices"}]))))

(defn- ensure-transport-connectable [transport peer]
  (case transport
    :usb
    (let [result (discover-adb-devices)
          usb-peers (when (:ok result)
                      (->> (:peers result)
                           (remove #(str/includes? % ":"))
                           vec))]
      (cond
        (not (:ok result))
        result

        (seq usb-peers)
        {:ok true :peer (or (some-> peer str/trim not-empty)
                            (first usb-peers))}

        :else
        {:ok false
         :error {:type :network
                 :message "No USB Android device detected"
                 :hint "Connect phone over USB and enable USB debugging"}}))

    :adb
    (let [value (some-> peer str/trim not-empty)
          result (discover-adb-devices)]
      (cond
        (not (:ok result))
        result

        (and (str/blank? value) (seq (:peers result)))
        {:ok true :peer (first (:peers result))}

        (str/blank? value)
        {:ok false
         :error {:type :validation
                 :message "ADB target is required"
                 :hint "Provide a device serial or host:port"}}

        (str/includes? value ":")
        (let [{:keys [exit out err]} (sh/sh "adb" "connect" value)
              text (str/lower-case (str out "\n" err))]
          (if (and (zero? exit)
                   (or (str/includes? text "connected to")
                       (str/includes? text "already connected")))
            {:ok true :peer value}
            {:ok false
             :error {:type :network
                     :message "ADB connect failed"
                     :hint (or (some-> err str/trim not-empty)
                               (some-> out str/trim not-empty)
                               "Verify adb tcp endpoint and pairing")}}))

        (some #{value} (:peers result))
        {:ok true :peer value}

        :else
        {:ok false
         :error {:type :network
                 :message "ADB device not available"
                 :hint "Run adb devices and choose a connected serial"}}))

    {:ok true :peer peer}))

(defn- discover-wifi-peers [state]
  (let [{:keys [exit out err]} (sh/sh "ip" "neigh" "show")
        base-peers (if (zero? exit)
                     (parse-ip-neigh-peers out)
                     [])
        active-peer (when (and (= :wifi (:selected-transport @state))
                               (string? (:peer @state))
                               (not (str/blank? (:peer @state))))
                      (:peer @state))
        peers (cond-> base-peers
                active-peer (conj active-peer))]
    (if (zero? exit)
      [200 {:ok true
            :transport "wifi"
            :peers (->> peers distinct sort vec)
            :source "ip-neigh"}]
      [500 {:ok false
            :error {:type :network
                    :message "Failed to discover Wi-Fi peers"
                    :hint (or (some-> err str/trim not-empty)
                              "ip neigh command unavailable")}}])))

(defn- route-peers-discover [state body]
  (let [transport (some-> (:transport body) keyword)]
    (case transport
      :wifi (discover-wifi-peers state)
      :adb (discover-adb-peers)
      :usb (discover-usb-peers)
      [400 {:ok false
            :error {:type :validation
                    :message "Unsupported discovery transport"
                    :hint "Use transport=wifi|adb|usb"}}])))

(defn- route-not-found []
  [404 {:ok false :error {:type :route :message "Not found"}}])

(defn- route-response [route state runtime body]
  (cond
    (= route ["POST" "/connect"]) (route-connect state body)
    (= route ["POST" "/disconnect"]) (route-disconnect state runtime)
    (= route ["POST" "/start-stream"]) (route-start-stream state runtime)
    (= route ["POST" "/stop-stream"]) (route-stop-stream state runtime)
    (= route ["POST" "/audio/setup"]) (route-audio-setup state runtime)
    (= route ["POST" "/audio/push"]) (route-audio-push runtime body)
    (= route ["POST" "/audio/precaution"]) (route-audio-precaution state runtime body)
    (= route ["POST" "/audio/config"]) (route-audio-config state runtime body)
    (= route ["POST" "/audio/teardown"]) (route-audio-teardown state runtime)
    (= route ["POST" "/peers/discover"]) (route-peers-discover state body)
    (= route ["GET" "/status"]) (route-status state runtime)
    :else (route-not-found)))

(defn- persistable-route? [route]
  (contains? #{["POST" "/connect"]
               ["POST" "/disconnect"]
               ["POST" "/audio/precaution"]
               ["POST" "/audio/config"]}
              route))

(defn- handle! [state runtime ^HttpExchange exchange]
  (let [path (.getPath (.getRequestURI exchange))
        method (.getRequestMethod exchange)
        route [method path]
        body (parse-body exchange)]
    (try
      (if (:__invalid_json body)
        (write-json! exchange 400 {:ok false
                                   :error {:type :validation
                                           :message "Invalid JSON body"
                                           :hint "Send valid JSON payload"}})
        (let [{:keys [ok status payload]} (request-access exchange (:auth-token @runtime))]
          (if-not ok
            (write-json! exchange status payload)
            (let [[status payload] (route-response route state runtime body)]
              (when (and (< status 500) (persistable-route? route))
                (save-config! state runtime))
              (write-json! exchange status payload)))))
      (catch Throwable t
        (write-json! exchange 500
                     {:ok false
                      :error {:type :internal
                              :message "Daemon handler failure"
                              :hint (.getMessage t)}})))))

(defn start-server! [{:keys [host port]}]
  (let [lock-result (acquire-daemon-lock! host port)]
    (when-not (:ok lock-result)
      (throw (ex-info "daemon_lock_failed" (:error lock-result))))
    (let [lock-state (:lock-state lock-result)
          server (HttpServer/create (InetSocketAddress. ^String host (int port)) 0)
          config (load-config)
          state (initial-state config)
          runtime (initial-runtime config)]
    (.addShutdownHook (Runtime/getRuntime)
                      (Thread. (fn []
                                 (pipewire/stop-audio-writer! runtime)
                                 (pipewire/teardown-virtual-mic! runtime)
                                 (pipewire/shutdown-native-runtime!)
                                 (release-daemon-lock! lock-state))))
    (.createContext server "/" (reify HttpHandler (handle [_ exchange] (handle! state runtime exchange))))
    (.setExecutor server nil)
    (.start server)
    server)))
