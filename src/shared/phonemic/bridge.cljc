(ns phonemic.bridge
  (:require [clojure.string :as str]))

(defn error-result [type message hint]
  {:ok false
   :error {:type type
           :message message
           :hint hint}})

(declare sanitize-hint)

(defn- contains-sensitive-pattern? [text]
  (some #(re-find % text)
        [#"(?i)(?:^|\s)(?:/home|/Users|/tmp|/var/tmp|/private/tmp)/[^\s]+"
         #"(?i)\.(?:config|cache|local)/"
         #"(?i)\b(?:localhost|[a-z0-9-]+\.local)\b"
         #"\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{2,5})?\b"
         #"(?i)\b(?:[0-9A-F]{2}:){5}[0-9A-F]{2}\b"
         #"\bpid=\d+\b"]))

(defn sanitize-hint
  "Removes potentially sensitive information from renderer-facing error hints."
  [hint]
  (when-let [text (some-> hint str str/trim not-empty)]
    (let [sanitized (-> text
                        (str/replace #"(?i)(?:^|\s)(/home|/Users|/tmp|/var/tmp|/private/tmp)/[^\s]+" " <path>")
                        (str/replace #"(?i)\.(?:config|cache|local)/[^\s]*" "<path>")
                        (str/replace #"\b(?:\d{1,3}\.){3}\d{1,3}(?::\d{2,5})?\b" "<host>")
                        (str/replace #"(?i)\b(?:localhost|[a-z0-9-]+\.local)\b" "<host>")
                        (str/replace #"(?i)\b([0-9A-F]{2}:){5}[0-9A-F]{2}\b" "<device>")
                        (str/replace #"\bpid=\d+\b" "pid=<redacted>")
                        (str/replace #"\s+" " ")
                        str/trim)]
      (cond
        (str/blank? sanitized) nil
        (contains-sensitive-pattern? text)
        sanitized
        :else text))))

(defn sanitize-result [result]
  (if (map? result)
    (cond-> result
      (map? (:error result)) (update :error #(update % :hint sanitize-hint)))
    result))

(defn success-result
  ([] {:ok true})
  ([payload] (merge {:ok true} payload)))

(defn normalize-result [result default-message]
  (let [value (sanitize-result (or result {}))]
    (if (= true (:ok value))
      (merge {:ok true} (dissoc value :ok))
      (let [{:keys [type message hint]} (:error value)]
        (error-result (or type :bridge)
                      (or message default-message)
                      hint)))))
