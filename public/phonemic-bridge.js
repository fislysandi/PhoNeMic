(function () {
  function ok(payload) {
    return Object.assign({ ok: true }, payload || {});
  }

  function error(type, message, hint) {
    return {
      ok: false,
      error: { type: type || "bridge", message: message || "Bridge error", hint: hint || null },
    };
  }

  function parseNativeResult(value) {
    if (value == null) return ok();
    if (typeof value === "boolean") return value ? ok() : error("bridge", "Native bridge returned false");
    if (typeof value === "string") {
      try {
        return JSON.parse(value);
      } catch (_e) {
        return ok({ value: value });
      }
    }
    if (typeof value === "object") return value;
    return ok({ value: value });
  }

  function hasAndroidBridge() {
    return typeof window.AndroidBridge === "object" && window.AndroidBridge !== null;
  }

  function hasDesktopBridge() {
    return typeof window.phonemicNative === "object" && window.phonemicNative !== null;
  }

  function callDesktop(name, arg) {
    if (!hasDesktopBridge() || typeof window.phonemicNative[name] !== "function") {
      return error("bridge", "Desktop bridge method unavailable", "Missing method: " + name);
    }

    try {
      var raw = arg === undefined ? window.phonemicNative[name]() : window.phonemicNative[name](arg);
      var parsed = parseNativeResult(raw);
      return parsed.ok === false ? parsed : ok(parsed);
    } catch (_e) {
      return error("bridge", "Desktop bridge call failed", "Check desktop bridge logs");
    }
  }

  function callAndroid(name, arg) {
    if (!hasAndroidBridge() || typeof window.AndroidBridge[name] !== "function") {
      return error("bridge", "Android bridge method unavailable", "Missing method: " + name);
    }

    try {
      var raw = arg === undefined ? window.AndroidBridge[name]() : window.AndroidBridge[name](arg);
      var parsed = parseNativeResult(raw);
      return parsed.ok === false ? parsed : ok(parsed);
    } catch (_e) {
      return error("bridge", "Android bridge call failed", "Check Android bridge logs");
    }
  }

  function linuxApiBase() {
    if (typeof window.PHONEMIC_API_BASE === "string" && window.PHONEMIC_API_BASE.length > 0) {
      return window.PHONEMIC_API_BASE;
    }
    return "http://127.0.0.1:17880";
  }

  function callLinux(path, payload) {
    var xhr = new XMLHttpRequest();
    try {
      xhr.open("POST", linuxApiBase() + path, false);
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(JSON.stringify(payload || {}));
      if (xhr.status >= 200 && xhr.status < 300) {
        var parsed = xhr.responseText ? JSON.parse(xhr.responseText) : {};
        return parsed.ok === false ? parsed : ok(parsed);
      }
      return error("bridge", "Linux bridge API failed", "HTTP " + xhr.status);
    } catch (_e) {
      return error("bridge", "Linux bridge unavailable", "Start bridge API at " + linuxApiBase());
    }
  }

  function connect(payload) {
    if (hasDesktopBridge()) {
      return callDesktop("connect", JSON.stringify(payload || {}));
    }
    if (hasAndroidBridge()) {
      return callAndroid("connect", JSON.stringify(payload || {}));
    }
    return callLinux("/connect", payload || {});
  }

  function discoverPeers(payload) {
    if (hasDesktopBridge() && typeof window.phonemicNative.discoverPeers === "function") {
      return callDesktop("discoverPeers", JSON.stringify(payload || {}));
    }
    if (hasAndroidBridge() && typeof window.AndroidBridge.discoverPeers === "function") {
      return callAndroid("discoverPeers", JSON.stringify(payload || {}));
    }
    if (!hasAndroidBridge()) {
      return callLinux("/peers/discover", payload || {});
    }
    return ok({ transport: (payload && payload.transport) || "wifi", peers: [] });
  }

  function disconnect() {
    if (hasDesktopBridge()) {
      return callDesktop("disconnect");
    }
    if (hasAndroidBridge()) {
      return callAndroid("disconnect");
    }
    return callLinux("/disconnect", {});
  }

  function startStream() {
    if (hasDesktopBridge()) {
      return callDesktop("startStream");
    }
    if (hasAndroidBridge()) {
      return callAndroid("startStream");
    }
    return callLinux("/start-stream", {});
  }

  function stopStream() {
    if (hasDesktopBridge()) {
      return callDesktop("stopStream");
    }
    if (hasAndroidBridge()) {
      return callAndroid("stopStream");
    }
    return callLinux("/stop-stream", {});
  }

  function connectUsb() {
    return connect({ transport: "usb", peer: "" });
  }

  function connectAdb(peer) {
    return connect({ transport: "adb", peer: peer || "" });
  }

  function connectWifi(peer) {
    return connect({ transport: "wifi", peer: peer || "" });
  }

  function connectBluetooth(peer) {
    return connect({ transport: "bluetooth", peer: peer || "" });
  }

  function daemonStatus() {
    if (hasDesktopBridge()) {
      return callDesktop("daemonStatus");
    }
    return error("daemon", "Daemon controls unavailable", "Use desktop shell to manage daemon service");
  }

  function daemonEnable() {
    if (hasDesktopBridge()) {
      return callDesktop("daemonEnable");
    }
    return error("daemon", "Daemon controls unavailable", "Use desktop shell to manage daemon service");
  }

  function daemonDisable() {
    if (hasDesktopBridge()) {
      return callDesktop("daemonDisable");
    }
    return error("daemon", "Daemon controls unavailable", "Use desktop shell to manage daemon service");
  }

  function daemonStart() {
    if (hasDesktopBridge()) {
      return callDesktop("daemonStart");
    }
    return error("daemon", "Daemon controls unavailable", "Use desktop shell to manage daemon service");
  }

  function daemonStop() {
    if (hasDesktopBridge()) {
      return callDesktop("daemonStop");
    }
    return error("daemon", "Daemon controls unavailable", "Use desktop shell to manage daemon service");
  }

  function daemonInstall() {
    if (hasDesktopBridge()) {
      return callDesktop("daemonInstall");
    }
    return error("daemon", "Daemon install unavailable", "Use desktop shell to install daemon service");
  }

  function audioPrecaution(payload) {
    if (hasDesktopBridge()) {
      return callDesktop("audioPrecaution", JSON.stringify(payload || {}));
    }
    return callLinux("/audio/precaution", payload || {});
  }

  window.phonemicBridge = {
    connect: connect,
    discoverPeers: discoverPeers,
    disconnect: disconnect,
    startStream: startStream,
    stopStream: stopStream,
    connectUsb: connectUsb,
    connectAdb: connectAdb,
    connectWifi: connectWifi,
    connectBluetooth: connectBluetooth,
    daemonStatus: daemonStatus,
    daemonEnable: daemonEnable,
    daemonDisable: daemonDisable,
    daemonStart: daemonStart,
    daemonStop: daemonStop,
    daemonInstall: daemonInstall,
    audioPrecaution: audioPrecaution,
  };
})();
