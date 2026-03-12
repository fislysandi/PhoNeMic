const { contextBridge } = require("electron");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const ok = (payload = {}) => ({ ok: true, ...payload });

const error = (message, hint = "") => ({
  ok: false,
  error: {
    type: "bridge",
    message,
    hint,
  },
});

const parsePayload = (payloadJson) => {
  try {
    return JSON.parse(payloadJson || "{}");
  } catch (_e) {
    return {};
  }
};

const VALID_TRANSPORTS = new Set(["usb", "adb", "wifi", "bluetooth"]);
const PEER_SAFE_PATTERN = /^[A-Za-z0-9._:-]{0,128}$/;
const VALID_SPEAKER_MODES = new Set(["headphones", "speakers", "unknown"]);

const normalizeTransport = (value) => (typeof value === "string" ? value.trim().toLowerCase() : "");

const normalizePeer = (value) => (typeof value === "string" ? value.trim() : "");

const validateConnectPayload = (payload) => {
  const transport = normalizeTransport(payload.transport);
  const peer = normalizePeer(payload.peer || "");

  if (!VALID_TRANSPORTS.has(transport)) {
    return { ok: false, error: error("Invalid transport", "Use usb|adb|wifi|bluetooth").error };
  }

  if (!PEER_SAFE_PATTERN.test(peer)) {
    return { ok: false, error: error("Invalid peer value", "Use only letters, numbers, dots, colons, dash, underscore").error };
  }

  return { ok: true, transport, peer };
};

const validatePrecautionPayload = (payload) => {
  const speakerMode = String(payload["speaker-mode"] || payload.speakerMode || payload.speaker_mode || "unknown")
    .trim()
    .toLowerCase();

  if (!VALID_SPEAKER_MODES.has(speakerMode)) {
    return { ok: false, error: error("Invalid speaker mode", "Use headphones|speakers|unknown").error };
  }

  const allowLoopRisk = payload["allow-loop-risk"] || payload.allowLoopRisk || payload.allow_loop_risk;
  return { ok: true, speakerMode, allowLoopRisk: Boolean(allowLoopRisk) };
};

const runSystemctl = (args) => {
  const result = spawnSync("systemctl", ["--user", ...args], {
    encoding: "utf8",
  });

  if (result.error) {
    return {
      ok: false,
      error: {
        type: "daemon",
        message: "systemctl unavailable",
        hint: "Install/enable user systemd and run service install once",
      },
    };
  }

  if (result.status !== 0) {
    return {
      ok: false,
      error: {
        type: "daemon",
        message: (result.stderr || "systemctl command failed").trim(),
        hint: "Check: systemctl --user status phonemic-daemon.service",
      },
    };
  }

  return {
    ok: true,
    stdout: (result.stdout || "").trim(),
  };
};

const daemonStatus = () => {
  const active = runSystemctl(["is-active", "phonemic-daemon.service"]);
  const enabled = runSystemctl(["is-enabled", "phonemic-daemon.service"]);
  const daemonActive = active.ok && active.stdout === "active";
  const daemonEnabled = enabled.ok && enabled.stdout === "enabled";
  const runtime = daemonActive ? runCli(["status"]) : { ok: false };

  return {
    ok: true,
    daemon: {
      active: daemonActive,
      enabled: daemonEnabled,
      activeRaw: active.ok ? active.stdout : "unknown",
      enabledRaw: enabled.ok ? enabled.stdout : "unknown",
    },
    precaution: runtime.ok ? runtime.precaution : undefined,
    audio: runtime.ok ? runtime.audio : undefined,
  };
};

const installService = () => {
  const rootDir = path.resolve(__dirname, "..");
  const scriptPath = path.join(rootDir, "scripts", "install-user-service.sh");
  const result = spawnSync("sh", [scriptPath], {
    cwd: rootDir,
    encoding: "utf8",
  });

  if (result.error) {
    return {
      ok: false,
      error: {
        type: "daemon",
        message: "Service install failed",
        hint: "Ensure systemd user service support is available",
      },
    };
  }

  if (result.status !== 0) {
    return {
      ok: false,
      error: {
        type: "daemon",
        message: (result.stderr || "Service install failed").trim(),
        hint: "Run systemctl --user status phonemic-daemon.service for details",
      },
    };
  }

  return {
    ok: true,
    stdout: (result.stdout || "").trim(),
  };
};

const parseJsonFromStdout = (stdout) => {
  const text = (stdout || "").trim();
  if (!text) {
    return {};
  }

  const lastLine = text.split("\n").filter(Boolean).pop();
  try {
    return JSON.parse(lastLine);
  } catch (_e) {
    return {};
  }
};

const runCli = (args) => {
  const rootDir = path.resolve(__dirname, "..");
  const result = spawnSync("clojure", ["-M:cli", "-m", "phonemic.cli", ...args], {
    cwd: rootDir,
    encoding: "utf8",
  });

  if (result.error) {
    return {
      ok: false,
      error: {
        type: "daemon",
        message: "Clojure CLI unavailable",
        hint: "Install clojure command and verify PATH",
      },
    };
  }

  if (result.status !== 0) {
    return {
      ok: false,
      error: {
        type: "daemon",
        message: "Daemon command failed",
        hint: (result.stderr || "Check daemon and CLI logs").trim(),
      },
    };
  }

  const parsed = parseJsonFromStdout(result.stdout);
  return parsed && Object.prototype.hasOwnProperty.call(parsed, "ok")
    ? parsed
    : { ok: true, stdout: (result.stdout || "").trim() };
};

contextBridge.exposeInMainWorld("phonemicNative", {
  connect: (payloadJson) => {
    const payload = parsePayload(payloadJson);
    const validated = validateConnectPayload(payload);
    if (!validated.ok) {
      return { ok: false, error: validated.error };
    }
    return runCli(["connect", "--transport", validated.transport, "--peer", validated.peer]);
  },
  disconnect: () => runCli(["disconnect"]),
  startStream: () => runCli(["start-stream"]),
  stopStream: () => runCli(["stop-stream"]),
  audioPrecaution: (payloadJson) => {
    const payload = parsePayload(payloadJson);
    const validated = validatePrecautionPayload(payload);
    if (!validated.ok) {
      return { ok: false, error: validated.error };
    }
    return runCli([
      "audio-precaution",
      "--speaker-mode",
      validated.speakerMode,
      "--allow-loop-risk",
      String(validated.allowLoopRisk),
    ]);
  },
  daemonStatus: () => daemonStatus(),
  daemonEnable: () => runSystemctl(["enable", "--now", "phonemic-daemon.service"]),
  daemonDisable: () => runSystemctl(["disable", "--now", "phonemic-daemon.service"]),
  daemonStart: () => runSystemctl(["start", "phonemic-daemon.service"]),
  daemonStop: () => runSystemctl(["stop", "phonemic-daemon.service"]),
  daemonInstall: () => installService(),
});
