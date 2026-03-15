(ns phonemic.pipewire-lowlevel
  (:require [clojure.string :as str]
            [phonemic.pipewire-coffi-api :as coffi]
            [phonemic.pipewire-native-api :as jna]))

(def supported-backends [:jna :coffi])

(defn backend-status []
  {:ok true
   :backends {:jna {:supported? true}
              :coffi (assoc (coffi/coffi-requirement)
                            :supported? (coffi/coffi-supported-runtime?))}})

(defn- invalid-backend [backend]
  {:ok false
   :error {:type :validation
           :message "Unsupported PipeWire low-level backend"
           :hint (str "Use one of: " (str/join ", " (map name supported-backends)))}
   :backend backend})

(defn library-version [backend]
  (case backend
    :jna (let [lib (jna/load-pipewire-lib)]
           {:ok true
            :backend :jna
            :version (jna/pw-get-library-version lib)})
    :coffi (assoc (coffi/pw-get-library-version) :backend :coffi)
    (invalid-backend backend)))

(defn init! [backend]
  (case backend
    :jna (let [lib (jna/load-pipewire-lib)]
           (jna/pw-init lib)
           {:ok true :backend :jna :initialized? true :library lib})
    :coffi (assoc (coffi/pw-init!) :backend :coffi)
    (invalid-backend backend)))

(defn deinit! [backend context]
  (case backend
    :jna (let [lib (:library context)]
           (jna/pw-deinit lib)
           {:ok true :backend :jna :initialized? false})
    :coffi (assoc (coffi/pw-deinit!) :backend :coffi)
    (invalid-backend backend)))

(defn compare-backends []
  (let [jna-version (library-version :jna)
        coffi-version (library-version :coffi)
        jna-init (init! :jna)
        jna-deinit (when (:ok jna-init)
                     (deinit! :jna jna-init))
        coffi-init (init! :coffi)]
    {:ok true
     :comparison {:jna {:version jna-version
                        :init jna-init
                        :deinit jna-deinit}
                  :coffi {:version coffi-version
                          :init coffi-init}}}))

(defn backend-readiness [comparison backend]
  (case backend
    :jna {:backend :jna
          :ready? (and (get-in comparison [:comparison :jna :version :ok])
                       (get-in comparison [:comparison :jna :init :ok]))
          :reason nil}
    :coffi (let [version-result (get-in comparison [:comparison :coffi :version])
                 init-result (get-in comparison [:comparison :coffi :init])]
             {:backend :coffi
              :ready? (and (:ok version-result) (:ok init-result))
              :reason (or (get-in version-result [:error :message])
                          (get-in init-result [:error :message]))})
    (assoc (invalid-backend backend) :ready? false)))

(defn select-ready-backend [comparison]
  (let [jna (backend-readiness comparison :jna)
        coffi (backend-readiness comparison :coffi)]
    {:ok true
     :preferred (cond
                  (:ready? coffi) :coffi
                  (:ready? jna) :jna
                  :else nil)
     :backends {:jna jna
                :coffi coffi}}))
