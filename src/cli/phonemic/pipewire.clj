(ns phonemic.pipewire
  (:require [clojure.java.shell :as sh]
            [clojure.string :as str]
            [phonemic.pipewire-native :as native])
  (:import (java.io OutputStream)
           (java.util Base64)))

(defn- error-result [message hint]
  {:ok false
   :error {:type :audio
           :message message
           :hint hint}})

(defn- ok-result [payload]
  (merge {:ok true} payload))

(defn- run-command [& args]
  (apply sh/sh args))

(defn- command-exists? [command]
  (zero? (:exit (run-command "sh" "-c" (str "command -v " command " >/dev/null 2>&1")))))

(defn select-backend []
  (let [native-probe (native/probe)]
    (if (:ok native-probe)
      (let [native-init (native/initialize!)]
        (if (:ok native-init)
          {:audio-backend :native
           :native native-probe
           :native-init native-init}
          {:audio-backend :shell
           :native native-probe
           :native-init native-init}))
      {:audio-backend :shell
       :native native-probe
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
  (let [{:keys [module-id writer-process writer-backend audio-backend native-info native-init-info]} @runtime]
    (ok-result {:audio {:backend "pipewire-pulse"
                        :audio-backend audio-backend
                        :writer-backend writer-backend
                        :native-info native-info
                        :native-init-info native-init-info
                        :native-runtime-initialized? (native/initialized?)
                        :native-runtime-state (native/state-snapshot)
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

(defn start-audio-writer! [runtime]
  (let [{:keys [audio-backend]} @runtime]
    (if (= audio-backend :native)
      (let [native-result (native/start-writer! runtime)
            shell-result (start-shell-writer! runtime)]
        (if (:ok shell-result)
          (do
            (swap! runtime assoc :writer-backend :shell)
            (ok-result {:audio {:writer-active? true
                                :writer-backend :shell
                                :native-scaffold-active (:ok native-result)
                                :native-scaffold-fallback (not (:ok native-result))
                                :hint (if (:ok native-result)
                                        "Native callback scaffold active; audio chunk writing uses shell fallback"
                                        "Native writer unavailable; using stable shell fallback")}}))
          shell-result))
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
  (let [{:keys [writer-backend]} @runtime]
    (cond
      (= writer-backend :native)
      (let [native-result (native/push-bytes! runtime bytes)]
        (if (:ok native-result)
          native-result
          (if (:fallback native-result)
            (let [shell-start (start-shell-writer! runtime)]
              (if (:ok shell-start)
                (push-shell-bytes-with-retry! runtime bytes)
                shell-start))
            native-result)))

      (= writer-backend :shell)
      (push-shell-bytes-with-retry! runtime bytes)

      :else
      (error-result "Audio writer not initialized" "Start stream before pushing audio"))))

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
