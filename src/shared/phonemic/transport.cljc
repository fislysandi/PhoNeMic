(ns phonemic.transport
  (:require [clojure.string :as str]
            [phonemic.bridge :as bridge]
            #?(:clj [phonemic.transport.runtime :as runtime])))

(defn normalize-peer [peer]
  (some-> peer str/trim))

(defn- error-result [type message hint]
  (bridge/error-result type message hint))

(defn- success-result [session peer]
  {:ok true
   :session (-> session
                (assoc :connected? true)
                (assoc :peer peer)
                (assoc :error nil))})

(defn- connect-by-transport-cljs [session transport peer]
  (let [value (normalize-peer peer)]
    (case transport
      :usb (success-result session (or (not-empty value) "usb:direct"))
      :adb (if (str/blank? value)
             (error-result :validation
                           "Peer is required"
                           "Enter a device ID or endpoint")
             (success-result session value))
      :wifi (if (str/blank? value)
              (error-result :validation
                            "Peer is required"
                            "Enter a device ID or endpoint")
              (success-result session value))
      :bluetooth (if (str/blank? value)
                   (error-result :validation
                                 "Peer is required"
                                 "Enter a device ID or endpoint")
                   (success-result session value))
      (error-result :validation
                    "Unsupported transport"
                    "Choose USB, ADB, Wi-Fi, or Bluetooth"))))

(defn connect-by-transport [session transport peer]
  #?(:clj (runtime/connect-by-transport session transport peer)
     :cljs (connect-by-transport-cljs session transport peer)))

(defn disconnect-by-transport [session transport]
  #?(:clj (runtime/disconnect-by-transport session transport)
     :cljs session))

(defn stream-by-transport [session transport]
  #?(:clj (runtime/stream-by-transport session transport)
     :cljs session))

(defn peer-placeholder [transport]
  (case transport
    :usb "No endpoint required"
    :adb "device-id or host:port"
    :wifi "IP or host"
    :bluetooth "device name or AA:BB:CC:DD:EE:FF"
    "endpoint"))

(def ^:private known-peers
  {:usb ["usb:direct"]
   :adb ["emulator-5554" "192.168.1.42:5555"]
   :wifi ["192.168.1.42" "phonemic.local"]
   :bluetooth ["PhoneMic-BT" "AA:BB:CC:DD:EE:FF"]})

(defn available-peers [transport]
  (get known-peers transport []))

(defn discover-peers [transport]
  #?(:clj (runtime/discover-peers transport)
     :cljs {:ok true
            :peers (available-peers transport)
            :source "static"}))
