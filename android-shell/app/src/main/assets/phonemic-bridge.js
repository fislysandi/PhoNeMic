(function () {
  // Default timeout for async requests (10 seconds)
  var DEFAULT_TIMEOUT_MS = 10000;

  function ok(payload) {
    return Object.assign({ ok: true }, payload || {});
  }

  function error(type, message, hint) {
    return {
      ok: false,
      error: { type: type || "bridge", message: message || "Bridge error", hint: hint || null },
    };
  }

  function normalizeFailure(reason, fallbackMessage, fallbackHint) {
    if (reason && typeof reason === "object") {
      if (reason.ok === false && reason.error) return reason;
      if (reason.error && typeof reason.error === "object") {
        return error(reason.error.type || "bridge",
                     reason.error.message || fallbackMessage,
                     reason.error.hint || fallbackHint || null);
      }
      if (typeof reason.message === "string" && reason.message.length > 0) {
        return error(reason.type || "bridge", reason.message, fallbackHint || null);
      }
    }

    if (typeof reason === "string" && reason.length > 0) {
      return error("bridge", reason, fallbackHint || null);
    }

    return error("bridge", fallbackMessage, fallbackHint || null);
  }

  function parseJsonResponse(text) {
    if (typeof text !== "string" || text.length === 0) return null;
    try {
      return JSON.parse(text);
    } catch (_e) {
      return null;
    }
  }

  function normalizeDaemonHttpError(status, responseText, fallbackMessage, fallbackHint) {
    var parsed = parseJsonResponse(responseText);

    if (parsed && parsed.ok === false && parsed.error && typeof parsed.error === "object") {
      return parsed;
    }

    if (status === 401 || status === 403) {
      return error("auth", fallbackMessage || "Authentication failed", fallbackHint || "Check your authentication token");
    }

    return error("bridge",
                 fallbackMessage || "Linux bridge API failed",
                 fallbackHint || ("HTTP " + status + " - The server returned an error"));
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

  // Sync calls for native bridges (they don't have async issues)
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

  function parseDaemonUrl(url) {
    try {
      return new URL(url);
    } catch (_e) {
      return null;
    }
  }

  function linuxDaemonConfig() {
    var rawBase = typeof window.PHONEMIC_API_BASE === "string" && window.PHONEMIC_API_BASE.length > 0
      ? window.PHONEMIC_API_BASE
      : "http://127.0.0.1:17880";
    var parsed = parseDaemonUrl(rawBase);
    var authToken = window.PHONEMIC_DAEMON_TOKEN || window.PHONEMIC_TOKEN || null;

    if (parsed) {
      if (!authToken) {
        authToken = parsed.searchParams.get("token") || parsed.searchParams.get("daemon_token") || null;
      }
      parsed.search = "";
      parsed.hash = "";
      return { baseUrl: parsed.toString().replace(/\/$/, ""), authToken: authToken };
    }

    return { baseUrl: rawBase.replace(/[?#].*$/, "").replace(/\/$/, ""), authToken: authToken };
  }

  // Async XHR with timeout support
  function callLinuxAsync(path, payload, timeoutMs) {
    var timeout = timeoutMs || DEFAULT_TIMEOUT_MS;

    return new Promise(function (resolve) {
      var xhr = new XMLHttpRequest();
      var hasTimedOut = false;
      var daemonConfig = linuxDaemonConfig();
      var authToken = daemonConfig.authToken;

      // Timeout handler
      var timeoutId = setTimeout(function () {
        hasTimedOut = true;
        xhr.abort();
        resolve(error("timeout", "Request timed out", "Server took too long to respond. Try again."));
      }, timeout);

      xhr.onreadystatechange = function () {
        if (hasTimedOut) return;

        if (xhr.readyState === 4) {
          clearTimeout(timeoutId);

          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              var parsed = xhr.responseText ? JSON.parse(xhr.responseText) : {};
              resolve(parsed.ok === false ? parsed : ok(parsed));
            } catch (parseErr) {
              resolve(ok({ value: xhr.responseText }));
            }
          } else if (xhr.status === 401 || xhr.status === 403) {
            resolve(normalizeDaemonHttpError(xhr.status,
                                             xhr.responseText,
                                             "Authentication failed",
                                             "Set PHONEMIC_DAEMON_TOKEN environment variable"));
          } else if (xhr.status === 0) {
            // Network error or abort (could be timeout)
            if (hasTimedOut) {
              // Already handled by timeout
            } else {
              resolve(error("network", "Network error", "Could not reach the bridge API. Make sure the daemon is running."));
            }
          } else {
            resolve(normalizeDaemonHttpError(xhr.status,
                                             xhr.responseText,
                                             "Linux bridge API failed",
                                             "HTTP " + xhr.status + " - The server returned an error"));
          }
        }
      };

      xhr.onerror = function () {
        if (hasTimedOut) return;
        clearTimeout(timeoutId);
        resolve(error("network", "Network connection failed", "Could not connect to " + daemonConfig.baseUrl + ". Is the daemon running?"));
      };

      xhr.ontimeout = function () {
        if (hasTimedOut) return;
        hasTimedOut = true;
        clearTimeout(timeoutId);
        resolve(error("timeout", "Request timed out", "Server took too long to respond. Try again."));
      };

      try {
        xhr.open("POST", daemonConfig.baseUrl + path, true); // true = async
        xhr.setRequestHeader("Content-Type", "application/json");
        if (authToken) {
          xhr.setRequestHeader("Authorization", "Bearer " + authToken);
        }
        xhr.timeout = timeout;
        xhr.send(JSON.stringify(payload || {}));
      } catch (err) {
        clearTimeout(timeoutId);
        resolve(normalizeFailure(err, "Failed to send request", "Check browser bridge logs"));
      }
    }).catch(function (reason) {
      return normalizeFailure(reason,
                              "Bridge request failed",
                              "Check daemon connectivity and browser bridge logs");
    });
  }

  // Legacy sync wrapper for backward compatibility (deprecated)
  function callLinux(path, payload) {
    var xhr = new XMLHttpRequest();
    var daemonConfig = linuxDaemonConfig();
    var authToken = daemonConfig.authToken;
    try {
      xhr.open("POST", daemonConfig.baseUrl + path, false);
      xhr.setRequestHeader("Content-Type", "application/json");
      if (authToken) {
        xhr.setRequestHeader("Authorization", "Bearer " + authToken);
      }
      xhr.send(JSON.stringify(payload || {}));
      if (xhr.status >= 200 && xhr.status < 300) {
        var parsed = xhr.responseText ? JSON.parse(xhr.responseText) : {};
        return parsed.ok === false ? parsed : ok(parsed);
      }
      if (xhr.status === 401 || xhr.status === 403) {
        return normalizeDaemonHttpError(xhr.status,
                                        xhr.responseText,
                                        "Authentication failed",
                                        "Set PHONEMIC_DAEMON_TOKEN environment variable");
      }
      return normalizeDaemonHttpError(xhr.status,
                                      xhr.responseText,
                                      "Linux bridge API failed",
                                      "HTTP " + xhr.status);
    } catch (_e) {
      return error("bridge", "Linux bridge unavailable", "Start bridge API at " + daemonConfig.baseUrl);
    }
  }

  // Async transport functions
  function connectAsync(payload) {
    if (hasDesktopBridge()) {
      return Promise.resolve(callDesktop("connect", JSON.stringify(payload || {})));
    }
    if (hasAndroidBridge()) {
      return Promise.resolve(callAndroid("connect", JSON.stringify(payload || {})));
    }
    return callLinuxAsync("/connect", payload || {});
  }

  function discoverPeersAsync(payload) {
    if (hasDesktopBridge() && typeof window.phonemicNative.discoverPeers === "function") {
      return Promise.resolve(callDesktop("discoverPeers", JSON.stringify(payload || {})));
    }
    if (hasAndroidBridge()) {
      return Promise.resolve(callAndroid("discoverPeers", JSON.stringify(payload || {})));
    }
    return callLinuxAsync("/peers/discover", payload || {});
  }

  function disconnectAsync() {
    if (hasDesktopBridge()) {
      return Promise.resolve(callDesktop("disconnect"));
    }
    if (hasAndroidBridge()) {
      return Promise.resolve(callAndroid("disconnect"));
    }
    return callLinuxAsync("/disconnect", {});
  }

  function startStreamAsync() {
    if (hasDesktopBridge()) {
      return Promise.resolve(callDesktop("startStream"));
    }
    if (hasAndroidBridge()) {
      return Promise.resolve(callAndroid("startStream"));
    }
    return callLinuxAsync("/start-stream", {});
  }

  function stopStreamAsync() {
    if (hasDesktopBridge()) {
      return Promise.resolve(callDesktop("stopStream"));
    }
    if (hasAndroidBridge()) {
      return Promise.resolve(callAndroid("stopStream"));
    }
    return callLinuxAsync("/stop-stream", {});
  }

  function audioPrecautionAsync(payload) {
    if (hasDesktopBridge()) {
      return Promise.resolve(callDesktop("audioPrecaution", JSON.stringify(payload || {})));
    }
    if (hasAndroidBridge()) {
      return Promise.resolve(callAndroid("audioPrecaution", JSON.stringify(payload || {})));
    }
    return callLinuxAsync("/audio/precaution", payload || {});
  }

  // Sync wrappers for backward compatibility (deprecated)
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
    if (hasAndroidBridge()) {
      return callAndroid("discoverPeers", JSON.stringify(payload || {}));
    }
    return callLinux("/peers/discover", payload || {});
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
    if (hasAndroidBridge()) {
      return callAndroid("audioPrecaution", JSON.stringify(payload || {}));
    }
    return callLinux("/audio/precaution", payload || {});
  }

  // Expose both sync (deprecated) and async APIs
  window.phonemicBridge = {
    // Async API (recommended)
    connect: connectAsync,
    discoverPeers: discoverPeersAsync,
    disconnect: disconnectAsync,
    startStream: startStreamAsync,
    stopStream: stopStreamAsync,
    connectUsb: function () { return connectAsync({ transport: "usb", peer: "" }); },
    connectAdb: function (peer) { return connectAsync({ transport: "adb", peer: peer || "" }); },
    connectWifi: function (peer) { return connectAsync({ transport: "wifi", peer: peer || "" }); },
    connectBluetooth: function (peer) { return connectAsync({ transport: "bluetooth", peer: peer || "" }); },
    audioPrecaution: audioPrecautionAsync,

    // Sync API (deprecated, for backward compatibility only)
    connectSync: connect,
    discoverPeersSync: discoverPeers,
    disconnectSync: disconnect,
    startStreamSync: startStream,
    stopStreamSync: stopStream,
    connectUsbSync: connectUsb,
    connectAdbSync: connectAdb,
    connectWifiSync: connectWifi,
    connectBluetoothSync: connectBluetooth,
    daemonStatus: daemonStatus,
    daemonEnable: daemonEnable,
    daemonDisable: daemonDisable,
    daemonStart: daemonStart,
    daemonStop: daemonStop,
    daemonInstall: daemonInstall,
    audioPrecautionSync: audioPrecaution,

    // Configuration
    setTimeout: function (ms) {
      if (typeof ms === "number" && ms > 0) {
        DEFAULT_TIMEOUT_MS = ms;
      }
    },
    getTimeout: function () {
      return DEFAULT_TIMEOUT_MS;
    },
  };
})();
