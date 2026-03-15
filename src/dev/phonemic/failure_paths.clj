(ns phonemic.failure-paths
  (:require [clojure.data.json :as json]
            [clojure.java.shell :as sh])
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

(defn- wait-for-daemon! [port]
  (loop [attempt 0]
    (if (>= attempt 20)
      (throw (ex-info "daemon did not become ready" {:port port}))
      (let [result (try
                     (request-json "GET" port "/status" nil)
                     (catch Throwable _ nil))]
        (if (and result (= 200 (:status result)))
          true
          (do
            (Thread/sleep 250)
            (recur (inc attempt))))))))

(defn- silence-base64 []
  (let [bytes (byte-array 9600)]
    (.encodeToString (Base64/getEncoder) bytes)))

(defn- odd-pcm-base64 []
  (.encodeToString (Base64/getEncoder) (byte-array 9599)))

(defn- lock-file-path []
  (str (System/getProperty "user.home") "/.config/phonemic/daemon.lock"))

(defn- parse-lock-info []
  (try
    (let [content (slurp (lock-file-path))
          port-match (re-find #"port=(\d+)" content)
          pid-match (re-find #"pid=(\d+)" content)]
      {:port (when port-match (Long/parseLong (second port-match)))
       :pid (when pid-match (Long/parseLong (second pid-match)))})
    (catch Throwable _ {})))

(defn- try-stop-stale-daemon! [pid]
  (when pid
    (try
      (sh/sh "kill" (str pid))
      (Thread/sleep 500)
      true
      (catch Throwable _ false))))

(defn- start-daemon! [port]
  (letfn [(spawn! [p]
            (-> (ProcessBuilder. ["clojure" "-M:cli" "-m" "phonemic.cli" "daemon" "--host" "127.0.0.1" "--port" (str p)])
                (.redirectErrorStream true)
                (.start)))]
    (let [process (spawn! port)]
      (try
        (wait-for-daemon! port)
        {:process process :port port}
        (catch Throwable _
          (let [{:keys [port pid]} (parse-lock-info)]
            (if port
              (try
                (wait-for-daemon! port)
                {:process nil :port port}
                (catch Throwable _
                  (if (and pid (try-stop-stale-daemon! pid))
                    (let [retry-process (spawn! 17910)]
                      (wait-for-daemon! 17910)
                      {:process retry-process :port 17910})
                    (throw (ex-info "unable to acquire daemon for failure tests" {:port 17910})))) )
              (throw (ex-info "unable to acquire daemon for failure tests" {:port 17910})))))))))

(defn- stop-daemon! [process]
  (when process
    (.destroy process)
    (.waitFor process)))

(defn -main []
  (let [external-port (some-> (System/getenv "PHONEMIC_TEST_DAEMON_PORT") Long/parseLong)
        {:keys [process port]} (if external-port
                                 {:process nil :port external-port}
                                 (start-daemon! 17910))]
    (try
      ;; Route setup
      (request-json "POST" port "/connect" {:transport "wifi" :peer "192.168.1.42"})
      (request-json "POST" port "/audio/precaution" {:speaker-mode "headphones" :allow-loop-risk false})
      (request-json "POST" port "/start-stream" {})

      ;; Failure path 1: invalid payload
      (let [invalid (request-json "POST" port "/audio/push" {:pcm16le "!!!not-base64!!!"})]
        (assert! (= 400 (:status invalid)) "Expected invalid base64 to return 400" invalid))

      ;; Failure path 1b: odd-length PCM payload
      (let [odd-pcm (request-json "POST" port "/audio/push" {:pcm16le (odd-pcm-base64)})]
        (assert! (= 400 (:status odd-pcm)) "Expected odd-length PCM to return 400" odd-pcm))

      ;; Failure path 2: dead writer auto-recovery
      (sh/sh "pkill" "-x" "pw-cat")
      (Thread/sleep 400)
      (let [recovered (request-json "POST" port "/audio/push" {:pcm16le (silence-base64)})
            body (:body recovered)]
        (assert! (= 200 (:status recovered)) "Expected recovery push to succeed" recovered)
        (assert! (true? (get-in body [:audio :recovered])) "Expected recovered=true after retry" recovered)
        (assert! (= 2 (get-in body [:audio :attempts])) "Expected exactly one retry attempt" recovered))

      ;; Failure path 3: missing writer state
      (request-json "POST" port "/stop-stream" {})
      (let [missing (request-json "POST" port "/audio/push" {:pcm16le (silence-base64)})]
        (assert! (= 409 (:status missing)) "Expected missing writer state to return 409" missing))

      (println "failure-paths-ok")
      (finally
        (stop-daemon! process)))))
