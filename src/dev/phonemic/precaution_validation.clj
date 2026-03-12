(ns phonemic.precaution-validation
  (:require [clojure.data.json :as json])
  (:import (java.net URI)
           (java.net.http HttpClient HttpRequest HttpRequest$BodyPublishers HttpResponse$BodyHandlers)))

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

(defn -main []
  (let [port (Long/parseLong (or (System/getenv "PHONEMIC_TEST_DAEMON_PORT") "17910"))
        _ (request-json "POST" port "/connect" {:transport "wifi" :peer "192.168.1.42"})

        speakers-block (do
                         (request-json "POST" port "/audio/precaution" {:speaker-mode "speakers" :allow-loop-risk false})
                         (request-json "POST" port "/start-stream" {}))

        speakers-allowed (do
                           (request-json "POST" port "/audio/precaution" {:speaker-mode "speakers" :allow-loop-risk true})
                           (request-json "POST" port "/start-stream" {}))

        _ (request-json "POST" port "/stop-stream" {})

        headphones-allowed (do
                             (request-json "POST" port "/audio/precaution" {:speaker-mode "headphones" :allow-loop-risk false})
                             (request-json "POST" port "/start-stream" {}))

        _ (request-json "POST" port "/stop-stream" {})]

    (assert! (= 409 (:status speakers-block))
             "Expected speakers mode to block stream when allow-loop-risk=false"
             speakers-block)

    (assert! (= 200 (:status speakers-allowed))
             "Expected speakers mode to allow stream when allow-loop-risk=true"
             speakers-allowed)

    (assert! (= 200 (:status headphones-allowed))
             "Expected headphones mode to allow stream"
             headphones-allowed)

    (println "precaution-validation-ok")))
