(ns phonemic.pipewire-coffi-api
  (:require [clojure.string :as str]))

(def coffi-min-java-version 22)
(def pw-version-stream-events 2)
(def spa-hook-size-64bit 64)

(def opaque-handle-kinds [:pipewire/main-loop
                          :pipewire/loop
                          :pipewire/properties
                          :pipewire/stream
                          :pipewire/hook
                          :pipewire/events])

(def callback-kinds [:pipewire/process
                     :pipewire/state-changed
                     :pipewire/destroy])

(defn java-major-version []
  (let [raw (System/getProperty "java.specification.version" "0")
        normalized (if (str/starts-with? raw "1.")
                     (subs raw 2)
                     raw)]
    (Long/parseLong normalized)))

(defn coffi-supported-runtime? []
  (>= (java-major-version) coffi-min-java-version))

(defn native-access-enabled? []
  (let [arguments (.getInputArguments (java.lang.management.ManagementFactory/getRuntimeMXBean))]
    (boolean (some #(= "--enable-native-access=ALL-UNNAMED" %) arguments))))

(defn coffi-requirement []
  {:supported-runtime? (coffi-supported-runtime?)
   :java-major-version (java-major-version)
   :native-access-enabled? (native-access-enabled?)
   :min-java-version coffi-min-java-version})

(defn- require-var [symbol]
  (requiring-resolve symbol))

(defn- coffi-cfn [symbol arg-types return-type]
  ((require-var 'coffi.ffi/cfn) symbol arg-types return-type))

(defn- coffi-confined-arena []
  ((require-var 'coffi.mem/confined-arena)))

(defn- coffi-alloc [arena type]
  ((require-var 'coffi.mem/alloc) arena type))

(defn- unsupported-result [message hint requirement]
  {:ok false
   :error {:type :runtime
           :message message
           :hint hint}
   :requirement requirement})

(defn- with-coffi-runtime [f]
  (let [{:keys [supported-runtime? native-access-enabled?] :as requirement} (coffi-requirement)]
    (cond
      (not supported-runtime?)
      (unsupported-result "Coffi requires a newer Java runtime"
                          (str "Use Java " coffi-min-java-version "+ for Coffi-based PipeWire bindings")
                          requirement)

      (not native-access-enabled?)
      (unsupported-result "Coffi native access is not enabled"
                          "Run with alias :coffi or pass --enable-native-access=ALL-UNNAMED"
                          requirement)

      :else
      (try
        (f requirement)
        (catch Throwable t
          {:ok false
           :error {:type :runtime
                   :message "Coffi runtime call failed"
                   :hint (.getMessage t)}
           :requirement requirement})))))

(defn load-pipewire-library []
  (with-coffi-runtime
    (fn [requirement]
      ((require-var 'coffi.ffi/load-system-library) "pipewire-0.3")
      {:ok true :library "pipewire-0.3" :requirement requirement})))

(defn wrapper-status []
  (let [version-wrapper (coffi-cfn "pw_get_library_version" [] :coffi.mem/c-string)
        init-wrapper (coffi-cfn "pw_init" [:coffi.mem/pointer :coffi.mem/pointer] :coffi.mem/void)
        deinit-wrapper (coffi-cfn "pw_deinit" [] :coffi.mem/void)]
    {:version-wrapper? (fn? version-wrapper)
     :init-wrapper? (fn? init-wrapper)
     :deinit-wrapper? (fn? deinit-wrapper)}))

(defn stream-events-layout []
  {:version pw-version-stream-events
   :pointer-size 8
   :callback-count 3
   :size 32
   :opaque-tail? true})

(defn callback-signature [kind]
  (case kind
    :pipewire/process {:kind kind
                       :args [:pointer]
                       :return :void
                       :raw-fn? true
                       :supported? true}
    :pipewire/state-changed {:kind kind
                             :args [:pointer :int :int :pointer]
                             :return :void
                             :raw-fn? true
                             :supported? true}
    :pipewire/destroy {:kind kind
                       :args [:pointer]
                       :return :void
                       :raw-fn? true
                       :supported? true}
    {:kind kind
     :supported? false}))

(defn callback-status []
  {:ok true
   :callbacks (into {}
                    (map (fn [kind] [kind (callback-signature kind)]))
                    callback-kinds)})

(defn spa-hook-layout []
  {:size spa-hook-size-64bit
   :alignment 8
   :opaque? true})

(defn layout-status []
  {:ok true
   :layouts {:pw-stream-events (stream-events-layout)
             :spa-hook (spa-hook-layout)}})

(defn allocate-events-table-memory! []
  (with-coffi-runtime
    (fn [requirement]
      (with-open [arena (coffi-confined-arena)]
        (let [segment (coffi-alloc arena [:coffi.mem/array :coffi.mem/byte (:size (stream-events-layout))])]
          {:ok true
           :requirement requirement
           :events (stream-events-layout)
           :callbacks (callback-status)
           :segment? (some? segment)})))))

(defn listener-prep-status []
  {:ok true
   :listener {:hook (spa-hook-layout)
              :events (stream-events-layout)
              :callbacks (:callbacks (callback-status))
              :attach-stage :non-attaching-scaffold}})

(defn prepare-listener-memory! []
  (with-coffi-runtime
    (fn [requirement]
      (with-open [arena (coffi-confined-arena)]
        (let [hook-segment (coffi-alloc arena [:coffi.mem/array :coffi.mem/byte spa-hook-size-64bit])
              events-segment (coffi-alloc arena [:coffi.mem/array :coffi.mem/byte (:size (stream-events-layout))])]
          {:ok true
           :requirement requirement
           :listener {:hook (spa-hook-layout)
                      :events (stream-events-layout)
                      :callbacks (:callbacks (callback-status))
                      :attach-stage :non-attaching-scaffold
                      :hook-segment? (some? hook-segment)
                      :events-segment? (some? events-segment)}})))))

(defn opaque-handle-layout [kind]
  {:kind kind
   :pointer-size 8
   :opaque? true
   :supported? (contains? (set opaque-handle-kinds) kind)})

(defn opaque-handle-status []
  {:ok true
   :handles (into {}
                  (map (fn [kind] [kind (opaque-handle-layout kind)]))
                  opaque-handle-kinds)})

(defn allocate-opaque-handle-memory! [kind]
  (let [layout (opaque-handle-layout kind)]
    (if-not (:supported? layout)
      {:ok false
       :error {:type :validation
               :message "Unsupported Coffi opaque handle kind"
               :hint (str "Use one of: " (str/join ", " (map name opaque-handle-kinds)))}}
      (with-coffi-runtime
        (fn [requirement]
          (with-open [arena (coffi-confined-arena)]
            (let [segment (coffi-alloc arena [:coffi.mem/array :coffi.mem/byte (:pointer-size layout)])]
               {:ok true
                :requirement requirement
                :handle layout
                :segment? (some? segment)})))))))

(defn allocate-layout-memory! []
  (with-coffi-runtime
    (fn [requirement]
      (with-open [arena (coffi-confined-arena)]
        (let [hook-segment (coffi-alloc arena [:coffi.mem/array :coffi.mem/byte spa-hook-size-64bit])
              events-segment (coffi-alloc arena [:coffi.mem/array :coffi.mem/byte (:size (stream-events-layout))])]
          {:ok true
           :requirement requirement
           :memory {:hook-bytes spa-hook-size-64bit
                    :events-bytes (:size (stream-events-layout))
                    :hook-segment? (some? hook-segment)
                    :events-segment? (some? events-segment)}})))))

(defn load-wrapper-status []
  (with-coffi-runtime
    (fn [requirement]
      (let [load-result (load-pipewire-library)]
        (if-not (:ok load-result)
          load-result
          {:ok true
           :library "pipewire-0.3"
           :wrapper-status (wrapper-status)
           :requirement requirement})))))

(defn pw-get-library-version []
  (with-coffi-runtime
    (fn [requirement]
      (let [load-result (load-pipewire-library)]
        (if-not (:ok load-result)
          load-result
          {:ok true
           :version ((coffi-cfn "pw_get_library_version" [] :coffi.mem/c-string))
           :requirement requirement})))))

(defn pw-init! []
  (with-coffi-runtime
    (fn [requirement]
      (let [load-result (load-pipewire-library)]
        (if-not (:ok load-result)
          load-result
          (do
            ((coffi-cfn "pw_init" [:coffi.mem/pointer :coffi.mem/pointer] :coffi.mem/void) nil nil)
            {:ok true :initialized? true :requirement requirement}))))))

(defn pw-deinit! []
  (with-coffi-runtime
    (fn [requirement]
      (let [load-result (load-pipewire-library)]
        (if-not (:ok load-result)
          load-result
          (do
            ((coffi-cfn "pw_deinit" [] :coffi.mem/void))
            {:ok true :initialized? false :requirement requirement}))))))

(defn runtime-summary []
  (let [requirement (coffi-requirement)
        load-result (load-pipewire-library)
        wrapper-result (load-wrapper-status)
        version-result (pw-get-library-version)
        layout-result (layout-status)
        callback-result (callback-status)
        handle-result (opaque-handle-status)
        listener-result (listener-prep-status)]
    {:ok true
     :coffi {:requirement requirement
             :load load-result
             :wrappers wrapper-result
             :version version-result
             :layouts (:layouts layout-result)
             :callbacks (:callbacks callback-result)
             :handles (:handles handle-result)
             :listener (:listener listener-result)
             :migration-stage :comparison-ready}}))

(defn scaffold-status []
  (let [requirement (coffi-requirement)]
    {:ok true
     :coffi {:java-major-version (:java-major-version requirement)
              :supported-runtime? (:supported-runtime? requirement)
              :native-access-enabled? (:native-access-enabled? requirement)
              :min-java-version coffi-min-java-version
              :summary-stage :scaffolded
              :layout-stage :scaffolded
              :simple-wrapper-stage :scaffolded
              :migration-stage :scaffolded}}))
