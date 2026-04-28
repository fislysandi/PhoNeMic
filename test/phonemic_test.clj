;; Simple test suite for Phonemic Flutter project
;; Run with: clojure -M:test

(ns phonemic.test
  (:require [clojure.test :as t]
            [clojure.java.io :as io])
  (:import [java.io File]))

(defn file-exists? [path]
  (.exists (io/file path)))

(defn dir-exists? [path]
  (and (file-exists? path) (.isDirectory (io/file path))))

;; Test Flutter project structure
(t/deftest pubspec-exists
  (t/is (file-exists? "flutter-app/phonemic_flutter/pubspec.yaml")))

(t/deftest main-dart-exists
  (t/is (file-exists? "flutter-app/phonemic_flutter/lib/main.dart")))

(t/deftest deps-edn-exists
  (t/is (file-exists? "flutter-app/phonemic_flutter/deps.edn")))

(t/deftest cljd-source-exists
  (t/is (file-exists? "flutter-app/phonemic_flutter/src/phonemic_app/main.cljd")))

(t/deftest android-dir-exists
  (t/is (dir-exists? "flutter-app/phonemic_flutter/android")))

(t/deftest ios-dir-exists
  (t/is (dir-exists? "flutter-app/phonemic_flutter/ios")))

(t/deftest linux-dir-exists
  (t/is (dir-exists? "flutter-app/phonemic_flutter/linux")))

(t/deftest web-dir-exists
  (t/is (dir-exists? "flutter-app/phonemic_flutter/web")))

;; Test design.md exists
(t/deftest design-exists
  (t/is (file-exists? "design.md")))

;; Main test - just verify project structure is complete
(t/deftest project-structure-complete
  (t/is (file-exists? "flutter-app/phonemic_flutter/pubspec.yaml"))
  (t/is (file-exists? "flutter-app/phonemic_flutter/lib/main.dart")))

;; Run all tests
(defn -main [& args]
  (println "Running Phonemic Flutter tests...")
  (t/run-tests 'phonemic.test))

(when (= *file* (System/getProperty "clojure.main.script"))
  (-main))