(ns phonemic.app
  (:require [clojure.string :as str]
            [reagent.core :as r]
            [phonemic.connection :as connection]
            [phonemic.config :as config]
            [phonemic.transport :as transport]
            [phonemic.platform-bridge :as platform-bridge]))

(defonce app-state (r/atom (assoc (connection/initial-session)
                                  :peer-input ""
                                  :available-peers []
                                  :daemon {:enabled false
                                           :active false
                                           :known false}
                                  :peer-discovery {:loading false
                                                   :supported true
                                                   :last-error nil}
                                  :precaution {:speaker-mode :unknown
                                               :allow-loop-risk false}
                                  :show-onboarding true)))

(def ^:private android-wifi-discovery-message
  "Wi-Fi peer discovery is unavailable on Android. Enter the daemon endpoint manually.")

(def ^:private android-wifi-discovery-hint
  "Use host[:port]?token=<token>, then tap Connect.")

(defn- android-shell? []
  (some? (aget js/window "AndroidBridge")))

(defn- wifi-discovery-supported? [transport-id]
  (not (and (android-shell?) (= transport-id :wifi))))

(defn- apply-bridge-result! [result-promise success-fn]
  (.then result-promise
         (fn [result]
           (if (:ok result)
             (swap! app-state (fn [state]
                                (-> state
                                    success-fn
                                    (assoc :error nil))))
             (swap! app-state assoc :error (:error result))))))

(defn- refresh-daemon-status! []
  (.then (platform-bridge/daemon-status!)
         (fn [result]
           (if (:ok result)
             (let [{:keys [active enabled]} (:daemon result)
                   precaution (:precaution result)]
               (swap! app-state assoc
                      :daemon {:active (true? active)
                               :enabled (true? enabled)
                               :known true}
                      :precaution {:speaker-mode (or (some-> precaution :speaker-mode keyword) :unknown)
                                   :allow-loop-risk (boolean (:allow-loop-risk precaution))}
                      :error nil))
             (swap! app-state assoc :daemon {:active false :enabled false :known false})))))

(defn- discovered-peers [result]
  (or (:peers result) []))

(defn- refresh-peers! [transport-id]
  (if-not (wifi-discovery-supported? transport-id)
    (swap! app-state assoc
           :available-peers []
           :peer-discovery {:loading false
                            :supported false
                            :last-error {:message android-wifi-discovery-message
                                         :hint android-wifi-discovery-hint}})
    (do
      (swap! app-state assoc :peer-discovery {:loading true :supported true :last-error nil})
      (.then (platform-bridge/discover-peers! transport-id)
             (fn [result]
               (let [peers (vec (discovered-peers result))]
                 (if (:ok result)
                   (swap! app-state
                          (fn [state]
                            (let [current-peer (:peer-input state)
                                  next-peer (if (or (str/blank? current-peer)
                                                    (some #{current-peer} peers))
                                              (or current-peer (first peers) "")
                                              current-peer)]
                              (assoc state
                                     :available-peers peers
                                     :peer-input next-peer
                                     :peer-discovery {:loading false :supported true :last-error nil}))))
                   (swap! app-state assoc
                          :available-peers []
                          :peer-discovery {:loading false
                                           :supported true
                                           :last-error (:error result)}))))))))

(defn- daemon-action! [action-fn]
  (.then (action-fn)
         (fn [result]
           (if (:ok result)
             (refresh-daemon-status!)
             (swap! app-state assoc :error (:error result))))))

(defn- first-run? []
  (not= "true" (.getItem js/localStorage "phonemic.onboarding.dismissed")))

(defn- dismiss-onboarding! []
  (.setItem js/localStorage "phonemic.onboarding.dismissed" "true")
  (swap! app-state assoc :show-onboarding false))

(defn- run-actions-sequentially! [actions on-complete]
  (if-let [action (first actions)]
    (.then (action)
           (fn [result]
             (if (:ok result)
               (run-actions-sequentially! (rest actions) on-complete)
               (swap! app-state assoc :error (:error result)))))
    (on-complete)))

(defn- quick-daemon-setup! []
  (run-actions-sequentially! [platform-bridge/daemon-install!
                              platform-bridge/daemon-enable!
                              platform-bridge/daemon-start!]
                             refresh-daemon-status!))

(defn- set-speaker-mode! [speaker-mode]
  (let [allow-loop-risk (get-in @app-state [:precaution :allow-loop-risk])]
    (.then (platform-bridge/audio-precaution! speaker-mode allow-loop-risk)
           (fn [result]
             (if (:ok result)
               (swap! app-state assoc-in [:precaution :speaker-mode] speaker-mode)
               (swap! app-state assoc :error (:error result)))))))

(defn- set-loop-risk! [allow-loop-risk]
  (let [speaker-mode (get-in @app-state [:precaution :speaker-mode])]
    (.then (platform-bridge/audio-precaution! speaker-mode allow-loop-risk)
           (fn [result]
             (if (:ok result)
               (swap! app-state assoc-in [:precaution :allow-loop-risk] allow-loop-risk)
               (swap! app-state assoc :error (:error result)))))))

(defn- select-transport! [transport-id]
  (swap! app-state (fn [state]
                     (-> state
                         (connection/select-transport transport-id)
                         (assoc :peer-input ""
                                :available-peers []))))
  (refresh-peers! transport-id))

(defn transport-button [transport]
  (let [selected (:selected-transport @app-state)]
    [:button {:class (when (= selected transport) "active")
              :on-click #(select-transport! transport)}
     (config/transport-label transport)]))

(defn peer-button [peer]
  (let [selected-peer (:peer-input @app-state)]
    [:button {:class (when (= selected-peer peer) "active")
              :on-click #(swap! app-state assoc :peer-input peer :error nil)}
     peer]))

(defn status-badge []
  (let [{:keys [connected? streaming?]} @app-state]
    [:p
     (cond
       streaming? "Status: streaming"
       connected? "Status: connected"
       :else "Status: idle")]))

(defn daemon-status-badge []
  (let [{:keys [known active enabled]} (:daemon @app-state)]
    [:p
     (if known
       (str "Daemon: "
            (if active "running" "stopped")
            " / "
            (if enabled "enabled" "disabled"))
       "Daemon: unavailable")]))

(defn precaution-controls []
  (let [{:keys [speaker-mode allow-loop-risk]} (:precaution @app-state)]
    [:div.section
     [:h3 "Audio precaution"]
     [:p.muted "Prevent speaker feedback loops by default."]
     [:div.row
      [:button {:class (when (= speaker-mode :headphones) "active")
                :on-click #(set-speaker-mode! :headphones)}
       "Using headphones"]
      [:button {:class (when (= speaker-mode :speakers) "active")
                :on-click #(set-speaker-mode! :speakers)}
       "Using speakers"]
      [:button {:class (when (= speaker-mode :unknown) "active")
                :on-click #(set-speaker-mode! :unknown)}
       "Unknown"]]
     [:div.row
      [:button {:class (when allow-loop-risk "active")
                :on-click #(set-loop-risk! (not allow-loop-risk))}
       (if allow-loop-risk "Allow speaker streaming: ON" "Allow speaker streaming: OFF")]]]))

(defn error-view []
  (let [{:keys [message hint]} (:error @app-state)]
    (when message
      [:div
       [:p {:style {:color "#fca5a5"}} message]
       (when hint [:p.muted hint])])))

(defn controls []
  (let [{:keys [available-peers connected? streaming? peer-input selected-transport]} @app-state
        {:keys [loading supported last-error]} (:peer-discovery @app-state)]
    [:div.layout
     [:div.center-action
      (if connected?
        [:button.primary.connect-button
         {:on-click #(apply-bridge-result! (platform-bridge/disconnect!) connection/disconnect)}
         "Disconnect"]
        [:button.primary.connect-button
         {:on-click #(apply-bridge-result!
                      (platform-bridge/connect! selected-transport peer-input)
                      (fn [state] (connection/connect state peer-input)))}
         "Connect"])]

     [:div.section
      [:h3 "Method of connection"]
      [:div.row
       (for [transport-id config/supported-transports]
         ^{:key transport-id} [transport-button transport-id])]]

     [:div.section
      [:h3 "Available peers"]
      (when supported
        [:div.row
         [:button {:on-click #(refresh-peers! selected-transport)
                   :disabled loading}
          (if loading "Refreshing..." "Refresh peers")]])
      [:div.row
       (for [peer available-peers]
         ^{:key peer} [peer-button peer])]
      (when-let [message (:message last-error)]
        [:div
         [:p.muted message]
         (when-let [hint (:hint last-error)]
           [:p.muted hint])])
      [:input {:id "peer"
               :value peer-input
               :placeholder (transport/peer-placeholder selected-transport)
               :on-change #(swap! app-state assoc :peer-input (.. % -target -value))}]]

     [:div.row
      (if streaming?
        [:button {:on-click #(apply-bridge-result! (platform-bridge/stop-stream!) connection/stop-stream)}
         "Stop stream"]
        [:button {:on-click #(apply-bridge-result! (platform-bridge/start-stream!) connection/start-stream)}
         "Start stream"])]]))

(defn daemon-controls []
  [:div.section
   [:h3 "Daemon"]
   [daemon-status-badge]
   [:div.row
    [:button {:on-click #(daemon-action! platform-bridge/daemon-install!)} "Install service"]
    [:button {:on-click #(daemon-action! platform-bridge/daemon-enable!)} "Enable daemon"]
    [:button {:on-click #(daemon-action! platform-bridge/daemon-disable!)} "Disable daemon"]
    [:button {:on-click #(daemon-action! platform-bridge/daemon-start!)} "Start daemon"]
    [:button {:on-click #(daemon-action! platform-bridge/daemon-stop!)} "Stop daemon"]
    [:button {:on-click refresh-daemon-status!} "Refresh status"]]])

(defn onboarding-banner []
  (when (:show-onboarding @app-state)
    [:div.banner
     [:h3 "Quick setup"]
     [:p.muted "1) Install service  2) Enable daemon  3) Start daemon"]
     [:div.row
      [:button.primary {:on-click quick-daemon-setup!} "Run quick setup"]
      [:button {:on-click dismiss-onboarding!} "Got it"]]]))

(defn app-shell []
  [:div.card
   [:h1 config/app-name]
   [:p.muted "Use your Android phone as a Linux microphone."]
   [onboarding-banner]
   [status-badge]
   [precaution-controls]
   [daemon-controls]
   [controls]
   [error-view]])

(defn app-root []
  (r/create-class
   {:component-did-mount #(do (refresh-daemon-status!)
                              (swap! app-state assoc :show-onboarding (first-run?))
                              (refresh-peers! (:selected-transport @app-state)))
    :reagent-render app-shell}))
