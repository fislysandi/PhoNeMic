(ns phonemic.audio-controls-validation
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

(defn- silence-base64 [size]
  (.encodeToString (Base64/getEncoder) (byte-array size)))

(defn -main []
  (let [port (Long/parseLong (or (System/getenv "PHONEMIC_TEST_DAEMON_PORT") "17910"))
        _ (request-json "POST" port "/connect" {:transport "wifi" :peer "192.168.1.42"})
        _ (request-json "POST" port "/audio/precaution" {:speaker-mode "headphones" :allow-loop-risk false})
        _ (request-json "POST" port "/audio/setup" {})
        _ (request-json "POST" port "/start-stream" {})
        config (request-json "POST" port "/audio/config" {:gain 1.5 :target-buffer-ms 30})
        first-push (request-json "POST" port "/audio/push" {:pcm16le (silence-base64 960)})
        second-push (request-json "POST" port "/audio/push" {:pcm16le (silence-base64 960)})
        third-push (request-json "POST" port "/audio/push" {:pcm16le (silence-base64 960)})
        status (request-json "GET" port "/status" nil)
        invalid-gain (request-json "POST" port "/audio/config" {:gain "loud"})
        _ (request-json "POST" port "/stop-stream" {})]
    (assert! (= 200 (:status config)) "Audio config route failed" config)
    (assert! (= 1.5 (get-in config [:body :audio :gain])) "Expected gain to persist" config)
    (assert! (= 30 (get-in config [:body :audio :target-buffer-ms])) "Expected target buffer to persist" config)
    (assert! (true? (get-in first-push [:body :audio :deferred])) "Expected first chunk to defer" first-push)
    (assert! (true? (get-in second-push [:body :audio :deferred])) "Expected second chunk to defer" second-push)
    (assert! (false? (get-in third-push [:body :audio :deferred])) "Expected third chunk to flush" third-push)
    (assert! (= 0 (get-in status [:body :audio :buffered-bytes])) "Expected flushed buffer in status" status)
    (assert! (= 400 (:status invalid-gain)) "Expected invalid gain validation failure" invalid-gain)
    (println "audio-controls-validation-ok")))
