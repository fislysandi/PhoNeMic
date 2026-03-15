(ns phonemic.pipewire-coffi-api
  (:require [clojure.string :as str]))

(def coffi-min-java-version 22)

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

(defn load-pipewire-library []
  (let [{:keys [supported-runtime? native-access-enabled?] :as requirement} (coffi-requirement)]
    (cond
      (not supported-runtime?)
      {:ok false
       :error {:type :runtime
               :message "Coffi requires a newer Java runtime"
               :hint (str "Use Java " coffi-min-java-version "+ for Coffi-based PipeWire bindings")}
       :requirement requirement}

      (not native-access-enabled?)
      {:ok false
       :error {:type :runtime
               :message "Coffi native access is not enabled"
               :hint "Run with alias :coffi or pass --enable-native-access=ALL-UNNAMED"}
       :requirement requirement}

      :else
      (try
        ((require-var 'coffi.ffi/load-system-library) "pipewire-0.3")
        {:ok true :library "pipewire-0.3" :requirement requirement}
        (catch Throwable t
          {:ok false
           :error {:type :runtime
                   :message "Failed to load PipeWire through Coffi"
                   :hint (.getMessage t)}
           :requirement requirement})))))

(defn scaffold-status []
  (let [requirement (coffi-requirement)]
    {:ok true
     :coffi {:java-major-version (:java-major-version requirement)
             :supported-runtime? (:supported-runtime? requirement)
             :native-access-enabled? (:native-access-enabled? requirement)
             :min-java-version coffi-min-java-version
             :migration-stage :scaffolded}}))
