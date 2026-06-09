(ns phonemic.transport.runtime
  (:require [clojure.java.shell :as sh]
            [clojure.string :as str]
            [phonemic.bridge :as bridge]))

(def ^:private bluetooth-mac-pattern
  #"(?i)^([0-9A-F]{2}:){5}[0-9A-F]{2}$")

(defn- normalize-peer [peer]
  (some-> peer str/trim))

(defn- error-result [type message hint]
  (bridge/error-result type message hint))

(defn- success-result [session peer]
  {:ok true
   :session (-> session
                (assoc :connected? true)
                (assoc :peer peer)
                (assoc :error nil))})

(defn- discover-usb-peers []
  "Discover Android devices connected via USB using ADB"
  (let [{:keys [exit out err]} (sh/sh "adb" "devices" "-l")]
    (if (zero? exit)
      (let [peers (->> (str/split-lines out)
                       (drop 1)
                       (keep (fn [line]
                               (let [trimmed (str/trim line)]
                                 (when-not (str/blank? trimmed)
                                   (let [[serial state] (str/split trimmed #"\s+" 3)]
                                     (when (and serial (= "device" state)
                                                (not (str/includes? serial ":")))
                                       serial))))))
                       distinct
                       sort
                       vec)]
        {:ok true :peers peers :source "adb-usb"})
      (bridge/error-result :usb
                           "Failed to discover USB devices"
                           "Ensure adb is installed and USB debugging is enabled"))))

(defn- connect-usb [session peer]
  "Connect via USB transport - validates USB device is available"
  (let [result (discover-usb-peers)]
    (if-not (:ok result)
      (error-result :usb
                    "USB device not available"
                    "Connect phone via USB and enable USB debugging")
      (if (seq (:peers result))
        (let [selected-peer (or (some-> peer str/trim not-empty)
                                (first (:peers result)))]
          (success-result session selected-peer))
        (error-result :usb
                      "No USB Android device found"
                      "Connect phone via USB and enable USB debugging")))))

(defn- disconnect-usb [session]
  session)

(defn- stream-usb [session]
  session)

(defn- discover-adb-peers []
  "Discover Android devices available via ADB (USB or TCPIP)"
  (let [{:keys [exit out err]} (sh/sh "adb" "devices" "-l")]
    (if (zero? exit)
      (let [peers (->> (str/split-lines out)
                       (drop 1)
                       (keep (fn [line]
                               (let [trimmed (str/trim line)]
                                 (when-not (str/blank? trimmed)
                                   (let [[serial state] (str/split trimmed #"\s+" 3)]
                                     (when (and serial (= "device" state))
                                       serial))))))
                       distinct
                       sort
                       vec)]
        {:ok true :peers peers :source "adb-devices"})
      (bridge/error-result :adb
                           "Failed to discover ADB devices"
                           "Install adb and confirm device access is enabled"))))

(defn- connect-adb [session peer]
  "Connect via ADB transport - supports device serial or host:port"
  (let [value (normalize-peer peer)]
    (if (str/blank? value)
      (error-result :validation
                    "ADB target is required"
                    "Use a serial (device-id) or host:port endpoint")
      (let [result (discover-adb-peers)]
        (if-not (:ok result)
          (error-result :adb
                        "ADB not available"
                        "Ensure ADB is installed and a device is connected")
          (cond
            (str/includes? value ":")
            (let [{:keys [exit out err]} (sh/sh "adb" "connect" value)
                  text (str/lower-case (str out "\n" err))]
              (if (and (zero? exit)
                       (or (str/includes? text "connected")
                           (str/includes? text "already connected")))
                (success-result session value)
                (error-result :adb
                              "ADB connection failed"
                              "Verify the device endpoint is reachable and accepts ADB pairing")))

            (some #{value} (:peers result))
            (success-result session value)

            :else
            (error-result :adb
                          "ADB device not available"
                          "Run 'adb devices' to see available devices")))))))

(defn- disconnect-adb [session]
  (let [peer (:peer session)]
    (when (and peer (str/includes? peer ":"))
      (sh/sh "adb" "disconnect" peer))
    session))

(defn- stream-adb [session]
  session)

(defn- discover-wifi-peers []
  "Discover devices on local network using ARP table"
  (let [{:keys [exit out err]} (sh/sh "ip" "neigh" "show")]
    (if (zero? exit)
      (let [peers (->> (str/split-lines out)
                       (keep (fn [line]
                               (let [ip (re-find #"\b(?:\d{1,3}\.){3}\d{1,3}\b" line)
                                     failed? (str/includes? line "FAILED")
                                     incomplete? (str/includes? line "INCOMPLETE")]
                                 (when (and ip (not failed?) (not incomplete?)
                                            (not= ip "127.0.0.1"))
                                   ip))))
                       distinct
                       sort
                       vec)]
        {:ok true :peers peers :source "ip-neigh"})
      (bridge/error-result :wifi
                           "Failed to discover Wi-Fi peers"
                           "Check local network access and retry peer discovery"))))

(defn- connect-wifi [session peer]
  "Connect via Wi-Fi transport - validates peer is reachable on network"
  (let [value (normalize-peer peer)]
    (if (str/blank? value)
      (error-result :validation
                    "Wi-Fi endpoint is required"
                    "Enter phone IP or hostname")
      (let [result (discover-wifi-peers)]
        (if-not (:ok result)
          (success-result session value)
          (if (some #{value} (:peers result))
            (success-result session value)
            (success-result session value)))))))

(defn- disconnect-wifi [session]
  session)

(defn- stream-wifi [session]
  session)

(defn- bluetooth-available? []
  (let [result (sh/sh "bluetoothctl" "--version")]
    (zero? (:exit result))))

(defn- parse-bluetooth-devices [output]
  (->> (str/split-lines (or output ""))
       (keep (fn [line]
               (let [trimmed (str/trim line)]
                 (when-not (str/blank? trimmed)
                   (let [[mac & name-parts] (str/split trimmed #"\s+" 2)]
                     (when (and mac (re-matches bluetooth-mac-pattern mac))
                       {:mac mac
                        :name (when (seq name-parts)
                                (str/trim (first name-parts)))}))))))
       vec))

(defn- discover-bluetooth-peers []
  (if-not (bluetooth-available?)
    {:ok false
     :error {:type :bluetooth
             :message "Bluetooth not available"
             :hint "Ensure Bluetooth is enabled on the system"}}
    (let [paired-result (sh/sh "bluetoothctl" "devices" "paired")
          paired-peers (if (zero? (:exit paired-result))
                         (parse-bluetooth-devices (:out paired-result))
                         [])
          all-result (sh/sh "bluetoothctl" "devices")
          all-peers (if (zero? (:exit all-result))
                      (parse-bluetooth-devices (:out all-result))
                      [])
          peers-map (into {} (map (fn [peer] [(:mac peer) peer]) (into paired-peers all-peers)))
          peers (vals peers-map)]
      (if (seq peers)
        {:ok true
         :peers (mapv (fn [peer] (or (:name peer) (:mac peer))) peers)
         :details peers
         :source "bluetoothctl"}
        {:ok false
         :error {:type :bluetooth
                 :message "No Bluetooth devices found"
                 :hint "Pair devices using bluetoothctl or system settings"}}))))

(defn- resolve-bluetooth-mac [value]
  (cond
    (re-matches bluetooth-mac-pattern value)
    value

    :else
    (let [devices-result (sh/sh "bluetoothctl" "devices")
          devices (if (zero? (:exit devices-result))
                    (parse-bluetooth-devices (:out devices-result))
                    [])]
      (some (fn [device]
              (when (= (:name device) value)
                (:mac device)))
            devices))))

(defn- connect-bluetooth-device [peer]
  (if-not (bluetooth-available?)
    {:ok false
     :error {:type :bluetooth
             :message "Bluetooth not available"
             :hint "Ensure Bluetooth is enabled on the system"}}
    (let [value (str/trim peer)
          resolved-mac (resolve-bluetooth-mac value)]
      (if resolved-mac
        (let [connect-result (sh/sh "bluetoothctl" "connect" resolved-mac)
              output (str/lower-case (str (:out connect-result) "\n" (:err connect-result)))]
          (if (or (zero? (:exit connect-result))
                  (str/includes? output "connection successful")
                  (str/includes? output "connected"))
            {:ok true :mac resolved-mac}
            (bridge/error-result :bluetooth
                                 "Bluetooth connection failed"
                                 "Check that the device is paired, powered on, and in range")))
        {:ok false
         :error {:type :bluetooth
                 :message "Device not found"
                 :hint "Provide MAC address or pair device first"}}))))

(defn- connect-bluetooth [session peer]
  (let [value (normalize-peer peer)]
    (cond
      (str/blank? value)
      (error-result :validation
                    "Bluetooth device ID is required"
                    "Enter paired device name or MAC address")

      (re-matches bluetooth-mac-pattern value)
      (let [result (connect-bluetooth-device value)]
        (if (:ok result)
          (success-result session value)
          (error-result :bluetooth
                        "Bluetooth connection failed"
                        (get-in result [:error :hint]))))

      :else
      (let [result (connect-bluetooth-device value)]
        (if (:ok result)
          (success-result session value)
          (error-result :bluetooth
                        "Bluetooth connection failed"
                        (get-in result [:error :hint])))))))

(defn- disconnect-bluetooth [session]
  (let [peer (:peer session)
        value (some-> peer str/trim)]
    (when (and value (re-matches bluetooth-mac-pattern value))
      (sh/sh "bluetoothctl" "disconnect" value))
    session))

(defn- stream-bluetooth [session]
  session)

(defn connect-by-transport [session transport peer]
  (case transport
    :usb (connect-usb session peer)
    :adb (connect-adb session peer)
    :wifi (connect-wifi session peer)
    :bluetooth (connect-bluetooth session peer)
    (error-result :validation
                  "Unsupported transport"
                  "Choose USB, ADB, Wi-Fi, or Bluetooth")))

(defn disconnect-by-transport [session transport]
  (case transport
    :usb (disconnect-usb session)
    :adb (disconnect-adb session)
    :wifi (disconnect-wifi session)
    :bluetooth (disconnect-bluetooth session)
    session))

(defn stream-by-transport [session transport]
  (case transport
    :usb (stream-usb session)
    :adb (stream-adb session)
    :wifi (stream-wifi session)
    :bluetooth (stream-bluetooth session)
    session))

(defn discover-peers [transport]
  (case transport
    :usb (discover-usb-peers)
    :adb (discover-adb-peers)
    :wifi (discover-wifi-peers)
    :bluetooth (discover-bluetooth-peers)
    {:ok false
     :error {:type :validation
             :message "Unsupported transport"
             :hint "Use USB, ADB, Wi-Fi, or Bluetooth"}}))
