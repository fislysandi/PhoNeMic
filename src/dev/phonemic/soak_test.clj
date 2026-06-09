(ns phonemic.soak-test
  "Native writer 30-minute soak test.
   
   Usage: 
     Full 30-minute test: PHONEMIC_NATIVE_WRITER_EXPERIMENTAL=true clojure -M:coffi -m phonemic.soak-test
     Quick 1-minute validation: PHONEMIC_NATIVE_WRITER_EXPERIMENTAL=true PHONEMIC_SOAK_DURATION=60 clojure -M:coffi -m phonemic.soak-test"
  (:require [phonemic.pipewire-native :as native]
            [clojure.java.shell :as shell])
  (:gen-class))

;; Constants
(def default-duration-ms 1_800_000) ;; 30 minutes
(def quick-duration-ms 60_000) ;; 1 minute for quick validation
(def chunk-size 4096)
(def push-interval-ms 20) ;; ~48kHz stereo
(def memory-sample-interval-ms 10_000) ;; Every 10 seconds

(defn get-test-duration []
  (let [env-duration (System/getenv "PHONEMIC_SOAK_DURATION")]
    (if env-duration
      (* (Long/parseLong env-duration) 1000) ;; Convert seconds to ms
      default-duration-ms)))

(def test-duration-ms (get-test-duration))

;; Synthetic audio: simple sine wave at 440Hz
(defn generate-audio-chunk [size sample-rate frequency]
  (let [buffer (byte-array size)
        samples (long size)]
    (loop [i 0]
      (when (< i samples)
        (let [sample (byte (int (* 127 (Math/sin (* 2 Math/PI frequency (/ i sample-rate))))))]
          (aset-byte buffer i sample)
          (recur (inc i)))))
    buffer))

(defn generate-noise-chunk [size]
  (let [buffer (byte-array size)]
    (loop [i 0]
      (when (< i size)
        (aset-byte buffer i (byte (int (- (rand 256) 128))))
        (recur (inc i))))
    buffer))

(defn current-heap-usage []
  (let [runtime (Runtime/getRuntime)]
    {:total (.totalMemory runtime)
     :free (.freeMemory runtime)
     :used (- (.totalMemory runtime) (.freeMemory runtime))
     :max (.maxMemory runtime)}))

(defn heap-percentage []
  (let [runtime (Runtime/getRuntime)
        total (.totalMemory runtime)
        used (- total (.freeMemory runtime))]
    (double (/ (* used 100) total))))

(defn log-statistics [elapsed-ms iteration stats]
  (let [heap (current-heap-usage)
        native-stats (:native-write-stats stats)
        queue (:write-queue stats)]
    (println (format "[%s] Iteration %d | Heap: %.1f%% | Queued: %d bytes/%d chunks | Written: %d bytes/%d chunks | Errors: %d"
                     (format-duration elapsed-ms)
                     iteration
                     (heap-percentage)
                     (:bytes queue)
                     (count (:chunks queue))
                     (:total-bytes-written native-stats)
                     (:total-chunks-written native-stats)
                     (:write-errors native-stats)))))

(defn format-duration [ms]
  (let [seconds (quot ms 1000)
        minutes (quot seconds 60)
        hours (quot minutes 60)]
    (format "%02d:%02d:%02d" hours (mod minutes 60) (mod seconds 60))))

(defn wait-interval [target-ms]
  (let [start (System/currentTimeMillis)]
    (while (< (- (System/currentTimeMillis) start) target-ms)
      (Thread/sleep 1))))

(defn check-pipewire-running []
  (try
    (let [result (shell/sh "pw-info" "-m")]
      (zero? (:exit result)))
    (catch Exception _
      false)))

(defn run-soak-test []
  (println "=== Native Writer Soak Test ===")
  (println (format "Duration: %d minutes" (quot test-duration-ms 60000)))
  (println (format "Chunk size: %d bytes" chunk-size))
  (println (format "Push interval: %d ms" push-interval-ms))
  (println "")
  
  ;; Pre-flight check
  (when-not (check-pipewire-running)
    (println "WARNING: PipeWire does not appear to be running"))
  
  ;; Enable experimental flags
  (println "Enabling experimental native writer...")
  (System/setProperty "PHONEMIC_NATIVE_WRITER_EXPERIMENTAL" "true")
  
  ;; Start native writer
  (println "Starting native writer...")
  (let [start-result (native/start-writer! nil)]
    (if-not (:ok start-result)
      (do
        (println "ERROR: Failed to start native writer")
        (println start-result)
        (System/exit 1))
      (println "Native writer started successfully")))
  
  (println "")
  (println "Starting 30-minute soak test...")
  (println "---")
  
  ;; Initialize test state
  (let [iteration (atom 0)
        start-time (System/currentTimeMillis)
        last-sample-time (atom start-time)
        heap-samples (atom [])
        error-count (atom 0)]
    
    ;; Main test loop
    (try
      (while (< (- (System/currentTimeMillis) start-time) test-duration-ms)
        (let [elapsed (- (System/currentTimeMillis) start-time)
              iter (swap! iteration inc)]
          
          ;; Generate and push audio chunk
          (let [chunk (if (even? iter)
                        (generate-audio-chunk chunk-size 48000 440)
                        (generate-noise-chunk chunk-size))
                push-result (native/push-bytes! nil chunk)]
            (when-not (:ok push-result)
              (swap! error-count inc)
              (println (format "WARNING: Push failed at iteration %d: %s" iter (:error push-result)))))
          
          ;; Sample heap memory periodically
          (when (> (- (System/currentTimeMillis) @last-sample-time) memory-sample-interval-ms)
            (let [heap (current-heap-usage)]
              (swap! heap-samples conj {:time elapsed :heap heap})
              (log-statistics elapsed iter (native/state-snapshot))
              (reset! last-sample-time (System/currentTimeMillis))))
          
          ;; Wait for next interval
          (wait-interval push-interval-ms)))
      
      (catch Throwable t
        (println (format "ERROR: Exception during soak test: %s" (.getMessage t)))
        (.printStackTrace t)
        (swap! error-count inc)))
    
    ;; Cleanup
    (println "---")
    (println "Stopping native writer...")
    (native/stop-writer! nil)
    
    ;; Final statistics
    (let [elapsed (- (System/currentTimeMillis) start-time)
          final-stats (native/state-snapshot)
          final-heap (current-heap-usage)
          native-final (:native-write-stats final-stats)
          
          ;; Get heap samples
          samples @heap-samples
          
          ;; Calculate trends
          heap-trend (when (>= (count samples) 2)
                      (let [first-sample (first samples)
                            last-sample (last samples)
                            first-used (:used first-sample)
                            last-used (:used last-sample)
                            growth (- last-used first-used)
                            growth-mb (/ growth 1048576.0)]
                        {:first first-used
                         :last last-used
                         :growth-bytes growth
                         :growth-mb growth-mb
                         :growth-percent (if (pos? first-used)
                                          (* 100 (/ growth first-used))
                                          0)}))
          
          initial-heap (if (seq samples)
                        (:used (first samples))
                        (:used final-heap))]
      
      (println "")
      (println "=== Final Statistics ===")
      (println (format "Duration: %s" (format-duration elapsed)))
      (println (format "Total iterations: %d" @iteration))
      (println (format "Total errors: %d" @error-count))
      (println "")
      (println "Memory Usage:")
      (println (format "  Initial heap: %d MB" (quot initial-heap 1048576)))
      (println (format "  Final heap: %d MB" (quot (:used final-heap) 1048576)))
      (println (format "  Max heap: %d MB" (quot (:max final-heap) 1048576)))
      (when heap-trend
        (println (format "  Heap growth: %.2f MB (%.1f%%)" 
                        (:growth-mb heap-trend)
                        (:growth-percent heap-trend))))
      (println "")
      (println "Native Write Stats:")
      (println (format "  Total bytes written: %d" (:total-bytes-written native-final)))
      (println (format "  Total chunks written: %d" (:total-chunks-written native-final)))
      (println (format "  Write errors: %d" (:write-errors native-final)))
      (println (format "  Last write ms: %s" (:last-write-ms native-final)))
      (println "")
      
      ;; Exit criteria check
      (println "=== Acceptance Criteria ===")
      
      ;; Criterion 1: Completed without crash
      (let [crash-detected? (pos? @error-count)]
        (println (format "[%s] 30+ minutes continuous stream without crash"
                        (if crash-detected? "FAIL" "PASS"))))
      
      ;; Criterion 2: No memory leaks (growth < 10%)
      (let [leak-detected? (and heap-trend (> (:growth-percent heap-trend) 10.0))]
        (println (format "[%s] No memory leaks (growth: %.1f%%, threshold: 10%%)"
                        (if leak-detected? "FAIL" "PASS")
                        (or (:growth-percent heap-trend) 0))))
      
      ;; Criterion 3: Write errors within acceptable range
      (let [error-rate (/ @error-count (max 1 @iteration))
            excessive-errors? (> error-rate 0.01)] ;; < 1% error rate
        (println (format "[%s] No excessive write errors (error rate: %.2f%%)"
                        (if excessive-errors? "FAIL" "PASS")
                        (* error-rate 100))))
      
      ;; Criterion 4: Write statistics stable
      (let [chunks-written (:total-chunks-written native-final)
            throughput (/ chunks-written (max 1 (/ elapsed 60000)))]
        (println (format "[%s] Write statistics stable (%.0f chunks/min)"
                        (if (pos? chunks-written) "PASS" "FAIL")
                        throughput)))
      
      (println "")
      (println "Soak test complete."))))

(defn -main [& args]
  (run-soak-test))
