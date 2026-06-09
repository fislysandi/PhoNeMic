;; Test suite for ClojureDart compilation
;; Run with: clojure -M:test

(ns phonemic.cljd-test
  (:require [clojure.test :as t]
            [clojure.java.io :as io]
            [clojure.tools.reader :as reader]
            [clojure.tools.reader.tools :as reader-tools]))

(defn read-cljd-file [path]
  "Try to read a .cljd file and return success/failure"
  (try
    (let [content (slurp path)
          ;; ClojureDart uses reader that accepts () without ^
          _ (reader/read-string content)]
      {:success true :file path})
    (catch Exception e
      {:success false :file path :error (.getMessage e)})))

(defn test-cljd-file-compiles []
  (let [path "flutter-app/phonemic_flutter/src/phonemic_app/main.cljd"
        result (read-cljd-file path)]
    (if (:success result)
      (t/is true "ClojureDart file parses correctly")
      (t/is false (str "Failed to parse: " (:error result))))))

(defn test-pubspec-exists []
  (let [path "flutter-app/phonemic_flutter/pubspec.yaml"]
    (t/is (.exists (io/file path)) "pubspec.yaml exists")))

(defn test-main-dart-exists []
  (let [path "flutter-app/phonemic_flutter/lib/main.dart"]
    (t/is (.exists (io/file path)) "main.dart exists")))

(defn test-deps-edn []
  (let [path "flutter-app/phonemic_flutter/deps.edn"]
    (t/is (.exists (io/file path)) "deps.edn exists")))

(t/deftest cljd-file-test
  (test-cljd-file-compiles))

(t/deftest project-structure-test
  (test-pubspec-exists)
  (test-main-dart-exists)
  (test-deps-edn))

;; Run tests when executed directly
(when (= *file* (System/getProperty "clojure.main.script"))
  (t/run-tests))