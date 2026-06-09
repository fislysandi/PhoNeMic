(ns phonemic.pipewire
  (:require [clojure.java.shell :as sh]
            [clojure.string :as str]
            [phonemic.bridge :as bridge]
            [phonemic.pipewire-lowlevel :as lowlevel]
            [phonemic.pipewire-native :as native])
  (:import (java.io ByteArrayOutputStream OutputStream)
           (java.util Base64)))

(def ^:private bytes-per-ms 96)

(defn clamp-gain [value]
  (-> (double value)
      (max 0.0)
      (min 4.0)))

(defn clamp-target-buffer-ms [value]
  (-> (long value)
      (max 0)
      (min 250)))

(defn- byte-pair->sample [lo hi]
  (short (bit-or (bit-and lo 0xff)
                 (bit-shift-left (bit-and hi 0xff) 8))))

(defn apply-gain [bytes gain]
  (let [factor (clamp-gain gain)
        source ^bytes bytes
        out (byte-array (alength source))]
    (loop [index 0]
      (if (>= index (alength source))
        out
        (let [sample (byte-pair->sample (aget source index) (aget source (inc index)))
              scaled (int (Math/round (* sample factor)))
              clamped (max Short/MIN_VALUE (min Short/MAX_VALUE scaled))]
          (aset-byte out index (byte (bit-and clamped 0xff)))
          (aset-byte out (inc index) (byte (bit-and (unsigned-bit-shift-right clamped 8) 0xff)))
          (recur (+ index 2)))))))

(defn- concat-bytes [left right]
  (let [output (ByteArrayOutputStream.)]
    (.write output ^bytes left 0 (alength ^bytes left))
    (.write output ^bytes right 0 (alength ^bytes right))
    (.toByteArray output)))

(defn process-audio-bytes
  "Applies gain and a small latency/jitter buffer before handing bytes to the active writer.

  The current transport pushes short PCM chunks over HTTP. When `target-buffer-ms` is non-zero,
  chunks are accumulated in `:pending-bytes` until enough audio has arrived to flush a contiguous
  write downstream. This smooths brief network jitter without changing chunk order."
  [runtime bytes]
  (let [{:keys [gain target-buffer-ms pending-bytes]} @runtime
        processed (apply-gain bytes (or gain 1.0))
        queued (if (and pending-bytes (pos? (alength ^bytes pending-bytes)))
                 (concat-bytes pending-bytes processed)
                 processed)
        target-bytes (* bytes-per-ms (clamp-target-buffer-ms (or target-buffer-ms 0)))]
    (if (and (pos? target-bytes) (< (alength ^bytes queued) target-bytes))
      {:mode :deferred
       :pending queued
       :buffered-bytes (alength ^bytes queued)}
      {:mode :flush
       :pending nil
       :bytes queued
       :buffered-bytes (alength ^bytes queued)})))

(defn- error-result [message hint]
  {:ok false
   :error {:type :audio
           :message message
           :hint (bridge/sanitize-hint hint)}})

(defn- ok-result [payload]
  (merge {:ok true} payload))

(defn- run-command [& args]
  (apply sh/sh args))

(defn- command-exists? [command]
  (zero? (:exit (run-command "sh" "-c" (str "command -v " command " >/dev/null 2>&1")))))

(defn select-backend []
  (let [native-probe (native/probe)
        lowlevel-comparison (try
                              (lowlevel/compare-backends)
                              (catch Throwable t
                                {:ok false
                                 :error {:type :audio
                                         :message "Low-level backend comparison failed"
                                         :hint "Audio backend initialization issue"}}))
        lowlevel-selection (try
                             (if (:ok lowlevel-comparison)
                               (lowlevel/select-ready-backend lowlevel-comparison)
                               {:ok false
                                :error {:type :audio
                                        :message "Low-level backend selection unavailable"
                                        :hint "Check PipeWire configuration"}})
                             (catch Throwable t
                               {:ok false
                                :error {:type :audio
                                        :message "Low-level backend selection failed"
                                        :hint "Audio backend unavailable"}}))]
    (if (:ok native-probe)
      (let [native-init (native/initialize!)]
        (if (:ok native-init)
          {:audio-backend :native
           :native native-probe
           :native-init native-init
           :lowlevel-comparison lowlevel-comparison
           :lowlevel-selection lowlevel-selection}
          {:audio-backend :shell
           :native native-probe
           :native-init native-init
           :lowlevel-comparison lowlevel-comparison
           :lowlevel-selection lowlevel-selection}))
      {:audio-backend :shell
       :native native-probe
       :lowlevel-comparison lowlevel-comparison
       :lowlevel-selection lowlevel-selection
       :native-init {:ok false
                     :error {:type :audio
                             :message "Native PipeWire probe failed"
                             :hint "Using shell backend"}}})))

(defn- tools-ready? []
  (cond
    (not (command-exists? "pw-cli"))
    (error-result "PipeWire tools not found" "Install PipeWire (pw-cli)")

    (not (command-exists? "pactl"))
    (error-result "pactl not found" "Install pipewire-pulse or pulseaudio-utils")

    :else
    (ok-result {:backend "pipewire-pulse"})))

(defn- parse-module-id [output]
  (some-> output str/trim not-empty))

(defn- parse-default-sink [info-output]
  (->> (str/split-lines (or info-output ""))
       (some (fn [line]
               (when (str/starts-with? line "Default Sink:")
                 (some-> line (str/replace "Default Sink:" "") str/trim not-empty))))))

(defn- sink-block [sinks-output sink-name]
  (when sink-name
    (let [lines (str/split-lines (or sinks-output ""))]
      (loop [remaining lines current [] blocks []]
        (if (empty? remaining)
          (->> (conj blocks current)
               (some (fn [block]
                       (when (some #(str/includes? % (str "Name: " sink-name)) block)
                         block))))
          (let [line (first remaining)
                next-lines (rest remaining)]
            (if (str/starts-with? line "Sink #")
              (recur next-lines [line] (if (empty? current) blocks (conj blocks current)))
              (recur next-lines (conj current line) blocks))))))))

(defn- detect-mode-from-block [block]
  (let [text (str/lower-case (str/join "\n" (or block [])))]
    (cond
      (or (str/includes? text "headphone")
          (str/includes? text "headset")
          (str/includes? text "earbud"))
      :headphones

      (or (str/includes? text "speaker")
          (str/includes? text "line out"))
      :speakers

      :else
      :unknown)))

(defn detect-speaker-mode []
  (let [tools (tools-ready?)]
    (if-not (:ok tools)
      (ok-result {:speaker-mode :unknown
                  :source :unavailable})
      (let [{:keys [exit out]} (run-command "pactl" "info")
            sink-name (when (zero? exit) (parse-default-sink out))
            sinks (run-command "pactl" "list" "sinks")
            block (when (zero? (:exit sinks)) (sink-block (:out sinks) sink-name))
            mode (detect-mode-from-block block)]
        (ok-result {:speaker-mode mode
                    :source :pipewire
                    :sink sink-name})))))

(defn status [runtime]
  (let [{:keys [module-id writer-process writer-backend audio-backend native-info native-init-info gain target-buffer-ms pending-bytes]} @runtime]
    (ok-result {:audio {:backend "pipewire-pulse"
                        :audio-backend audio-backend
                        :writer-backend writer-backend
                        :native-no-shell-fallback (native-no-shell-fallback-enabled?)
                        :native-info native-info
                        :native-init-info native-init-info
                        :native-runtime-initialized? (native/initialized?)
                        :native-runtime-state (native/state-snapshot)
                        :native-lowlevel-comparison (try
                                                      (lowlevel/compare-backends)
                                                      (catch Throwable t
                                                        {:ok false
                                                         :error {:type :audio
                                                                 :message "Low-level backend comparison failed"
                                                                 :hint "Audio backend check unavailable"}}))
                        :gain (or gain 1.0)
                        :target-buffer-ms (or target-buffer-ms 0)
                        :buffered-bytes (if pending-bytes (alength ^bytes pending-bytes) 0)
                        :virtual-mic-ready? (boolean module-id)
                        :module-id module-id
                        :writer-active? (and writer-process (.isAlive ^Process writer-process))}})))

(defn decode-base64 [value]
  (.decode (Base64/getDecoder) ^String value))

(defn- start-shell-writer! [runtime]
  (let [{:keys [writer-process]} @runtime]
    (if (and writer-process (.isAlive ^Process writer-process))
      (ok-result {:audio {:writer-active? true}})
      (if-not (command-exists? "pw-cat")
        (error-result "pw-cat not found" "Install PipeWire audio tools")
        (try
          (let [process (-> (ProcessBuilder. ["pw-cat"
                                              "--playback"
                                              "--target" "PhoneMic"
                                              "--rate" "48000"
                                              "--channels" "1"
                                              "--format" "s16"])
                            (.redirectErrorStream true)
                            (.start))]
            (swap! runtime assoc :writer-process process :writer-backend :shell)
            (ok-result {:audio {:writer-active? true :writer-backend :shell}}))
          (catch Exception e
            (error-result "Failed to start shell audio writer" (.getMessage e))))))))

(defn native-no-shell-fallback-enabled? []
  (= "true" (System/getenv "PHONEMIC_NATIVE_NO_SHELL_FALLBACK")))

(defn start-audio-writer! [runtime]
  (let [{:keys [audio-backend]} @runtime]
    (if (= audio-backend :native)
      (let [native-result (native/start-writer! runtime)]
        (if (:ok native-result)
          (do
            (swap! runtime assoc :writer-backend :native)
            (ok-result {:audio {:writer-active? true
                                :writer-backend :native
                                :native-scaffold-active true
                                :native-write-ready (get-in native-result [:audio :native-write-ready])
                                :hint (get-in native-result [:audio :hint]
                                              "Native writer started successfully")}}))
          (if (native-no-shell-fallback-enabled?)
            (error-result "Native writer failed and shell fallback disabled"
                          (or (get-in native-result [:error :hint])
                              (get-in native-result [:error :message])
                              "Native PipeWire writer initialization failed"))
            (let [shell-result (start-shell-writer! runtime)]
              (if (:ok shell-result)
                (do
                  (swap! runtime assoc :writer-backend :shell)
                  (ok-result {:audio {:writer-active? true
                                      :writer-backend :shell
                                      :native-scaffold-active false
                                      :native-scaffold-fallback true
                                      :hint (str "Native writer failed: "
                                                 (or (get-in native-result [:error :message])
                                                     (get-in native-result [:error :hint])
                                                     "unknown"))
                                      :fallback-reason (or (get-in native-result [:error :message])
                                                           (get-in native-result [:error :hint]))}}))
                shell-result)))))
      (start-shell-writer! runtime))))

(defn- stop-shell-writer! [runtime]
  (if-let [process (:writer-process @runtime)]
    (do
      (try
        (when (.isAlive ^Process process)
          (.close ^OutputStream (.getOutputStream ^Process process))
          (.destroy ^Process process))
        (catch Exception _))
      (swap! runtime assoc :writer-process nil)
      (ok-result {:audio {:writer-active? false :writer-backend :shell}}))
    (ok-result {:audio {:writer-active? false}})))

(defn stop-audio-writer! [runtime]
  (let [{:keys [writer-backend]} @runtime]
    (cond
      (= writer-backend :native)
      (let [result (native/stop-writer! runtime)]
        (swap! runtime assoc :writer-backend nil)
        result)

      (= writer-backend :shell)
      (let [result (stop-shell-writer! runtime)]
        (when (= (:audio-backend @runtime) :native)
          (native/stop-writer! runtime))
        (swap! runtime assoc :writer-backend nil)
        result)

      :else
      (ok-result {:audio {:writer-active? false}}))))

(defn- push-shell-bytes! [runtime bytes]
  (if-let [process (:writer-process @runtime)]
    (if (.isAlive ^Process process)
      (try
        (let [out ^OutputStream (.getOutputStream ^Process process)]
          (.write out ^bytes bytes)
          (.flush out)
          (ok-result {:audio {:bytes-written (alength ^bytes bytes)
                              :writer-backend :shell}}))
        (catch Exception e
          (error-result "Failed to write audio bytes" (.getMessage e))))
      (error-result "Audio writer is not running" "Restart stream to reinitialize writer"))
    (error-result "Audio writer not initialized" "Start stream before pushing audio")))

(defn- push-shell-bytes-with-retry! [runtime bytes]
  ;; Shell writer recovery is intentionally conservative: one restart + one replay.
  ;; That covers the transient `pw-cat` exit case without duplicating chunks endlessly.
  (let [first-attempt (push-shell-bytes! runtime bytes)]
    (if (:ok first-attempt)
      (update first-attempt :audio assoc :recovered false :attempts 1)
      (if (= "Audio writer is not running" (get-in first-attempt [:error :message]))
        (let [_ (stop-shell-writer! runtime)
              restart-result (start-shell-writer! runtime)]
          (if (:ok restart-result)
            (let [second-attempt (push-shell-bytes! runtime bytes)]
              (if (:ok second-attempt)
                (update second-attempt :audio assoc :recovered true :attempts 2)
                second-attempt))
            restart-result))
        first-attempt))))

(defn push-audio-bytes! [runtime bytes]
  (let [{:keys [writer-backend]} @runtime
        {:keys [mode bytes pending buffered-bytes]} (process-audio-bytes runtime bytes)
        no-shell? (native-no-shell-fallback-enabled?)]
    (swap! runtime assoc :pending-bytes pending)
    (if (= mode :deferred)
      (ok-result {:audio {:deferred true
                          :buffered-bytes buffered-bytes
                          :writer-backend writer-backend}})
      (cond
        (= writer-backend :native)
        (let [native-result (native/push-bytes! runtime bytes)]
          (if (:ok native-result)
            (update native-result :audio assoc :deferred false :buffered-bytes buffered-bytes)
            (if (and (:fallback native-result) (not no-shell?))
              ;; Fall back to shell only if fallback is allowed
              (let [shell-start (start-shell-writer! runtime)]
                (if (:ok shell-start)
                  (do
                    (swap! runtime assoc :writer-backend :shell)
                    (update (push-shell-bytes-with-retry! runtime bytes) :audio assoc :deferred false :buffered-bytes buffered-bytes))
                  shell-start))
              ;; No shell fallback - return native error
              (update native-result :audio assoc :deferred false :buffered-bytes buffered-bytes))))

        (= writer-backend :shell)
        (update (push-shell-bytes-with-retry! runtime bytes) :audio assoc :deferred false :buffered-bytes buffered-bytes)

        :else
        (error-result "Audio writer not initialized" "Start stream before pushing audio")))))

(defn ensure-virtual-mic! [runtime]
  (let [{:keys [module-id]} @runtime]
    (if module-id
      (ok-result {:audio {:virtual-mic-ready? true
                          :module-id module-id}})
      (let [tools (tools-ready?)]
        (if-not (:ok tools)
          tools
          (let [{:keys [exit out err]}
                (run-command "pactl"
                             "load-module"
                             "module-null-sink"
                             "sink_name=PhoneMic"
                             "sink_properties=device.description=PhoneMic-Virtual-Microphone"
                             "rate=48000"
                             "channels=1")
                loaded-id (parse-module-id out)]
            (if (and (zero? exit) loaded-id)
              (do
                (swap! runtime assoc :module-id loaded-id)
                (ok-result {:audio {:virtual-mic-ready? true
                                    :module-id loaded-id}}))
              (error-result "Failed to create PipeWire virtual microphone"
                            (or (some-> err str/trim not-empty)
                                "Check PipeWire and pactl availability")))))))))

(defn teardown-virtual-mic! [runtime]
  (if-let [module-id (:module-id @runtime)]
    (let [{:keys [exit err]} (run-command "pactl" "unload-module" module-id)]
      (if (zero? exit)
        (do
          (swap! runtime assoc :module-id nil)
          (ok-result {:audio {:virtual-mic-ready? false}}))
        (error-result "Failed to remove virtual microphone"
                      (or (some-> err str/trim not-empty)
                          "Try stopping daemon and restarting PipeWire"))))
    (ok-result {:audio {:virtual-mic-ready? false}})))

(defn shutdown-native-runtime! []
  (native/shutdown!))
