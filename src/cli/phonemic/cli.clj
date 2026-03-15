(ns phonemic.cli
  (:require [clojure.data.json :as json]
            [phonemic.daemon :as daemon]
            [phonemic.transport :as transport])
  (:import (java.net URI)
           (java.net.http HttpClient HttpRequest HttpRequest$BodyPublishers HttpResponse$BodyHandlers)
           (java.nio.file Files Paths)
           (java.util Base64)))

(defn- parse-opts [args]
  (loop [pairs args out {}]
    (if (empty? pairs)
      out
      (recur (nnext pairs) (assoc out (keyword (subs (first pairs) 2)) (second pairs))))))

(defn- json-request [method path body host port]
  (try
    (let [client (HttpClient/newHttpClient)
          auth-token (or (some-> (System/getenv "PHONEMIC_DAEMON_TOKEN") not-empty)
                         (some-> (System/getenv "PHONEMIC_TOKEN") not-empty))
          uri (URI/create (str "http://" host ":" port path))
          req (-> (HttpRequest/newBuilder uri)
                  (.header "Content-Type" "application/json")
                  ((fn [builder]
                     (if auth-token
                       (.header builder "Authorization" (str "Bearer " auth-token))
                       builder)))
                  ((fn [b] (if body
                             (.method b method (HttpRequest$BodyPublishers/ofString (json/write-str body)))
                             (.method b method (HttpRequest$BodyPublishers/noBody)))))
                  (.build))
          resp (.send client req (HttpResponse$BodyHandlers/ofString))]
      (json/read-str (.body resp) :key-fn keyword))
    (catch Exception e
      {:ok false
       :error {:type :network
               :message "Daemon request failed"
               :hint (.getMessage e)}})))

(defn- parse-bool [value default]
  (cond
    (nil? value) default
    (= value "true") true
    (= value "false") false
    :else default))

(defn- read-file-base64 [file-path]
  (let [path (Paths/get file-path (make-array String 0))
        bytes (Files/readAllBytes path)]
    (.encodeToString (Base64/getEncoder) bytes)))

(defn- print-json [value] (println (json/write-str value)))

(defn- usage []
  (println "Usage:")
  (println "  clojure -M:cli -m phonemic.cli daemon [--host 127.0.0.1 --port 17880]")
  (println "  clojure -M:cli -m phonemic.cli status [--host ... --port ...]")
  (println "  clojure -M:cli -m phonemic.cli connect --transport wifi [--peer 192.168.1.42]")
  (println "  clojure -M:cli -m phonemic.cli disconnect")
  (println "  clojure -M:cli -m phonemic.cli start-stream")
  (println "  clojure -M:cli -m phonemic.cli stop-stream")
  (println "  clojure -M:cli -m phonemic.cli audio-setup")
  (println "  clojure -M:cli -m phonemic.cli audio-config [--gain 1.0 --target-buffer-ms 0]")
  (println "  clojure -M:cli -m phonemic.cli audio-push --file /tmp/chunk.pcm")
  (println "  clojure -M:cli -m phonemic.cli audio-precaution --speaker-mode headphones|speakers|unknown [--allow-loop-risk false]")
  (println "  clojure -M:cli -m phonemic.cli audio-teardown")
  (println "  clojure -M:cli -m phonemic.cli discover-peers --transport wifi")
  (println "  clojure -M:cli -m phonemic.cli peers --transport wifi"))

(defn -main [& args]
  (let [command (first args)
        opts (parse-opts (rest args))
        host (or (:host opts) "127.0.0.1")
        port (Integer/parseInt (or (:port opts) "17880"))]
    (case command
      "daemon" (do
                 (try
                   (daemon/start-server! {:host host :port port})
                   (println (str "phonemic daemon running on " host ":" port))
                   @(promise)
                   (catch clojure.lang.ExceptionInfo e
                     (print-json {:ok false
                                  :error (ex-data e)}))
                   (catch Throwable e
                     (print-json {:ok false
                                  :error {:type :internal
                                          :message "Failed to start daemon"
                                          :hint (.getMessage e)}}))))
      "status" (print-json (json-request "GET" "/status" nil host port))
      "connect" (print-json (json-request "POST" "/connect" {:transport (:transport opts) :peer (:peer opts)} host port))
      "disconnect" (print-json (json-request "POST" "/disconnect" {} host port))
      "start-stream" (print-json (json-request "POST" "/start-stream" {} host port))
      "stop-stream" (print-json (json-request "POST" "/stop-stream" {} host port))
      "audio-setup" (print-json (json-request "POST" "/audio/setup" {} host port))
      "audio-config" (print-json (json-request "POST"
                                                 "/audio/config"
                                                 (cond-> {}
                                                   (:gain opts) (assoc :gain (Double/parseDouble (:gain opts)))
                                                   (:target-buffer-ms opts) (assoc :target-buffer-ms (Long/parseLong (:target-buffer-ms opts))))
                                                 host
                                                 port))
      "audio-push" (if-let [file-path (:file opts)]
                     (try
                       (print-json (json-request "POST"
                                                 "/audio/push"
                                                 {:pcm16le (read-file-base64 file-path)}
                                                 host
                                                 port))
                       (catch Exception e
                         (print-json {:ok false
                                      :error {:type :validation
                                              :message "Failed to read audio file"
                                              :hint (.getMessage e)}})))
                     (print-json {:ok false
                                  :error {:type :validation
                                          :message "Missing --file"
                                          :hint "Pass a raw PCM16LE chunk file"}}))
      "audio-precaution" (print-json (json-request "POST"
                                                    "/audio/precaution"
                                                    {:speaker-mode (or (:speaker-mode opts) "unknown")
                                                     :allow-loop-risk (parse-bool (:allow-loop-risk opts) false)}
                                                    host
                                                    port))
      "audio-teardown" (print-json (json-request "POST" "/audio/teardown" {} host port))
      "discover-peers" (let [transport-id (keyword (or (:transport opts) "wifi"))]
                          (print-json (json-request "POST" "/peers/discover" {:transport (name transport-id)} host port)))
      "peers" (let [transport-id (keyword (or (:transport opts) "wifi"))
                     discovered (json-request "POST" "/peers/discover" {:transport (name transport-id)} host port)]
                 (if (and discovered (:ok discovered))
                    (print-json discovered)
                    (print-json {:ok true :transport (name transport-id) :peers (transport/available-peers transport-id)})))
      (usage))))
