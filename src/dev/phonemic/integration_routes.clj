(ns phonemic.integration-routes
  (:require [clojure.data.json :as json])
  (:import (java.net URI)
           (java.net.http HttpClient HttpRequest HttpRequest$BodyPublishers HttpResponse$BodyHandlers)
           (java.util Base64)))

(defn- assert! [condition message details]
  (when-not condition
    (throw (ex-info message details))))

(defn- request-json [method port path body]
  (let [client (HttpClient/newHttpClient)
        uri (URI/create (str "http://127.0.0.1:" port path))
        builder (doto (HttpRequest/newBuilder uri)
                  (.header "Content-Type" "application/json"))
        request (if body
                  (.method builder method (HttpRequest$BodyPublishers/ofString (json/write-str body)))
                  (.method builder method (HttpRequest$BodyPublishers/noBody)))
        response (.send client (.build request) (HttpResponse$BodyHandlers/ofString))]
    {:status (.statusCode response)
     :body (json/read-str (.body response) :key-fn keyword)}))

(defn- silence-base64 []
  (.encodeToString (Base64/getEncoder) (byte-array 9600)))

(defn -main []
  (let [port (Long/parseLong (or (System/getenv "PHONEMIC_TEST_DAEMON_PORT") "17910"))
        connect (request-json "POST" port "/connect" {:transport "wifi" :peer "192.168.1.42"})
        precaution (request-json "POST" port "/audio/precaution" {:speaker-mode "headphones" :allow-loop-risk false})
        start (request-json "POST" port "/start-stream" {})
        push (request-json "POST" port "/audio/push" {:pcm16le (silence-base64)})
        stop (request-json "POST" port "/stop-stream" {})
        disconnect (request-json "POST" port "/disconnect" {})
        status (request-json "GET" port "/status" nil)]
    (assert! (= 200 (:status connect)) "Connect route failed" connect)
    (assert! (= 200 (:status precaution)) "Precaution route failed" precaution)
    (assert! (= 200 (:status start)) "Start-stream route failed" start)
    (assert! (= 200 (:status push)) "Audio-push route failed" push)
    (assert! (= 200 (:status stop)) "Stop-stream route failed" stop)
    (assert! (= 200 (:status disconnect)) "Disconnect route failed" disconnect)
    (assert! (= 200 (:status status)) "Status route failed" status)
    (assert! (false? (get-in status [:body :session :streaming?])) "Expected streaming? false after stop" status)
    (println "integration-routes-ok")))
