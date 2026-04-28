#!/usr/bin/env clojure
;; Phonemic Flutter test runner
;; Run: ./test_runner.clj

(require '[clojure.java.io :as io])

(defn file-exists? [path]
  (.exists (io/file path)))

(defn dir-exists? [path]
  (and (file-exists? path) (.isDirectory (io/file path))))

(def tests
  [["pubspec.yaml" #(file-exists? "flutter-app/phonemic_flutter/pubspec.yaml")]
   ["main.dart" #(file-exists? "flutter-app/phonemic_flutter/lib/main.dart")]
   ["deps.edn" #(file-exists? "flutter-app/phonemic_flutter/deps.edn")]
   ["ClojureDart source" #(file-exists? "flutter-app/phonemic_flutter/src/phonemic_app/main.cljd")]
   ["design.md" #(file-exists? "design.md")]
   ["Android" #(dir-exists? "flutter-app/phonemic_flutter/android")]
   ["iOS" #(dir-exists? "flutter-app/phonemic_flutter/ios")]
   ["Linux" #(dir-exists? "flutter-app/phonemic_flutter/linux")]
   ["Web" #(dir-exists? "flutter-app/phonemic_flutter/web")]])

(defn -main []
  (println "\n🎵 Phonemic Flutter Test Suite")
  (println "=" (apply str (repeat 30 "=")))
  
  (let [results (for [[name test-fn] tests]
                  {:name name :pass (test-fn)})]
    (doseq [r results]
      (println (if (:pass r) "✅" "❌") " " (:name r)))
    
    (let [passed (count (filter :pass results))
          total (count results)]
      (println "")
      (println (format "Results: %d/%d passed" passed total))
      (if (= passed total)
        (println "🎉 All tests passed!")
        (do
          (println "❌ Some tests failed!")
          (System/exit 1))))))

(-main)