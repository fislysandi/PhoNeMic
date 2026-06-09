(ns phonemic.config)

(def app-name "Phonemic")
(def default-sample-rate 48000)

(def supported-transports
  [:usb :adb :wifi :bluetooth])

(defn transport-label [transport]
  (case transport
    :usb "USB"
    :adb "ADB"
    :wifi "Wi-Fi"
    :bluetooth "Bluetooth"
    "Unknown"))
