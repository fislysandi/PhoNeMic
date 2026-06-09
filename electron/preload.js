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

const parsePayload = (payload) => {
  if (payload && typeof payload === "object") {
    return payload;
  }

  if (typeof payload !== "string") {
    return {};
  }

  try {
    return JSON.parse(payload || "{}");
  } catch (_e) {
    return {};
  }
};

const VALID_TRANSPORTS = new Set(["usb", "adb", "wifi", "bluetooth"]);
const PEER_SAFE_PATTERN = /^[A-Za-z0-9._:-]{0,128}$/;
const VALID_SPEAKER_MODES = new Set(["headphones", "speakers", "unknown"]);

// Systemctl command allowlists (security hardening)
const VALID_SYSTEMCTL_COMMANDS = new Set(["status", "start", "stop", "restart", "enable", "disable"]);
const VALID_SYSTEMCTL_OPTS = new Set(["--now", "--user", "--no-block", "--no-pager", "--quiet"]);

// Rate limiting for privileged operations
const RATE_LIMIT_WINDOW_MS = 2000;
const RATE_LIMIT_BURST = 3; // Allow burst of 3 operations
let privilegedOpCount = 0;
let rateLimitWindowStart = Date.now();

const SENSITIVE_ERROR_PATTERNS = [
  /\/home\/[^/\s]+/i,
  /\/Users\/[^/\s]+/i,
  /pid=\d+/i,
  /:\d{4,}/,
  /\.config/i,
  /stderr/i,
];

const normalizeTransport = (value) => (typeof value === "string" ? value.trim().toLowerCase() : "");

const normalizePeer = (value) => (typeof value === "string" ? value.trim() : "");

const containsSensitiveDetail = (value) =>
  typeof value === "string" && SENSITIVE_ERROR_PATTERNS.some((pattern) => pattern.test(value));

const sanitizeText = (value) => {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/(\/home\/[^/\s]+[^\s]*|\/Users\/[^/\s]+[^\s]*)/gi, "<redacted>")
    .replace(/pid=\d+/gi, "pid=<redacted>")
    .replace(/:\d{4,}/g, ":<redacted>")
    .replace(/\.config/gi, "<redacted>")
    .trim();
};

const sanitizedError = (type, message, hint, fallbackMessage, fallbackHint) => ({
  ok: false,
  error: {
    type,
    message:
      typeof message === "string" && message.trim() && !containsSensitiveDetail(message)
        ? sanitizeText(message)
        : fallbackMessage,
    hint:
      typeof hint === "string" && hint.trim()
        ? containsSensitiveDetail(hint)
          ? fallbackHint
          : sanitizeText(hint)
        : fallbackHint,
  },
});

const sanitizeBridgeResult = (
  result,
  fallbackType = "daemon",
  fallbackMessage = "Daemon command failed",
  fallbackHint = "Check daemon and CLI logs"
) => {
  if (!result || result.ok !== false) {
    return result;
  }

  const bridgeError = result.error || {};
  return sanitizedError(
    bridgeError.type || fallbackType,
    bridgeError.message,
    bridgeError.hint,
    fallbackMessage,
    fallbackHint
  );
};

const validateTransportPayload = (payload) => {
  const transport = normalizeTransport(payload.transport);

  if (!VALID_TRANSPORTS.has(transport)) {
    return { ok: false, error: error("Invalid transport", "Use usb|adb|wifi|bluetooth").error };
  }

  return { ok: true, transport };
};

const validateConnectPayload = (payload) => {
  const transportValidation = validateTransportPayload(payload);
  if (!transportValidation.ok) {
    return transportValidation;
  }

  const transport = transportValidation.transport;
  const peer = normalizePeer(payload.peer || "");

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

// Rate limiting for privileged operations (systemctl, daemon control)
const checkRateLimit = () => {
  const now = Date.now();

  // Reset window if enough time has passed
  if (now - rateLimitWindowStart >= RATE_LIMIT_WINDOW_MS) {
    rateLimitWindowStart = now;
    privilegedOpCount = 0;
  }

  // Check if we're in the burst limit
  if (privilegedOpCount >= RATE_LIMIT_BURST) {
    const waitTime = RATE_LIMIT_WINDOW_MS - (now - rateLimitWindowStart);
    return {
      ok: false,
      error: error(
        "Rate limit exceeded",
        `Too many privileged operations. Wait ${Math.ceil(waitTime / 1000)}s before next operation`
      ).error,
    };
  }

  // Allow the operation
  privilegedOpCount++;
  return { ok: true };
};

// Validate systemctl command and arguments against allowlists
const validateSystemctlArgs = (command, extraArgs = []) => {
  // Validate main command
  if (!VALID_SYSTEMCTL_COMMANDS.has(command)) {
    return {
      ok: false,
      error: error(
        "Invalid systemctl command",
        `Allowed commands: ${[...VALID_SYSTEMCTL_COMMANDS].join(", ")}`
      ).error,
    };
  }

  // Validate extra arguments (options)
  for (const arg of extraArgs) {
    if (!VALID_SYSTEMCTL_OPTS.has(arg)) {
      return {
        ok: false,
        error: error(
          "Invalid systemctl option",
          `Allowed options: ${[...VALID_SYSTEMCTL_OPTS].join(", ")}`
        ).error,
      };
    }
  }

  return { ok: true };
};

// Validate daemon control operation
const validateDaemonOperation = (operation) => {
  const validOperations = new Set([
    "daemonStatus",
    "daemonEnable",
    "daemonDisable",
    "daemonStart",
    "daemonStop",
    "daemonInstall",
  ]);

  if (!validOperations.has(operation)) {
    return {
      ok: false,
      error: error(
        "Invalid daemon operation",
        `Allowed operations: ${[...validOperations].join(", ")}`
      ).error,
    };
  }

  return { ok: true };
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
    return sanitizedError(
      "daemon",
      null,
      result.stderr,
      "Daemon command failed",
      "Check: systemctl --user status phonemic-daemon.service"
    );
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
    return sanitizedError(
      "daemon",
      null,
      result.stderr,
      "Service install failed",
      "Run systemctl --user status phonemic-daemon.service for details"
    );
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
    return sanitizedError(
      "daemon",
      null,
      result.stderr,
      "Daemon command failed",
      "Check daemon and CLI logs"
    );
  }

  const parsed = parseJsonFromStdout(result.stdout);
  return parsed && Object.prototype.hasOwnProperty.call(parsed, "ok")
    ? sanitizeBridgeResult(parsed)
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
  discoverPeers: (payloadJson) => {
    const payload = parsePayload(payloadJson);
    const validated = validateTransportPayload(payload);
    if (!validated.ok) {
      return { ok: false, error: validated.error };
    }
    return runCli(["discover-peers", "--transport", validated.transport]);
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
  daemonStatus: () => {
    return daemonStatus();
  },
  daemonEnable: () => {
    // Validate operation first
    const opValidation = validateDaemonOperation("daemonEnable");
    if (!opValidation.ok) {
      return opValidation;
    }
    // Apply rate limiting
    const rateCheck = checkRateLimit();
    if (!rateCheck.ok) {
      return rateCheck;
    }
    // Validate systemctl arguments against allowlist
    const systemctlValidation = validateSystemctlArgs("enable", ["--now"]);
    if (!systemctlValidation.ok) {
      return systemctlValidation;
    }
    return runSystemctl(["enable", "--now", "phonemic-daemon.service"]);
  },
  daemonDisable: () => {
    const opValidation = validateDaemonOperation("daemonDisable");
    if (!opValidation.ok) {
      return opValidation;
    }
    const rateCheck = checkRateLimit();
    if (!rateCheck.ok) {
      return rateCheck;
    }
    const systemctlValidation = validateSystemctlArgs("disable", ["--now"]);
    if (!systemctlValidation.ok) {
      return systemctlValidation;
    }
    return runSystemctl(["disable", "--now", "phonemic-daemon.service"]);
  },
  daemonStart: () => {
    const opValidation = validateDaemonOperation("daemonStart");
    if (!opValidation.ok) {
      return opValidation;
    }
    const rateCheck = checkRateLimit();
    if (!rateCheck.ok) {
      return rateCheck;
    }
    const systemctlValidation = validateSystemctlArgs("start");
    if (!systemctlValidation.ok) {
      return systemctlValidation;
    }
    return runSystemctl(["start", "phonemic-daemon.service"]);
  },
  daemonStop: () => {
    const opValidation = validateDaemonOperation("daemonStop");
    if (!opValidation.ok) {
      return opValidation;
    }
    const rateCheck = checkRateLimit();
    if (!rateCheck.ok) {
      return rateCheck;
    }
    const systemctlValidation = validateSystemctlArgs("stop");
    if (!systemctlValidation.ok) {
      return systemctlValidation;
    }
    return runSystemctl(["stop", "phonemic-daemon.service"]);
  },
  daemonInstall: () => {
    const opValidation = validateDaemonOperation("daemonInstall");
    if (!opValidation.ok) {
      return opValidation;
    }
    const rateCheck = checkRateLimit();
    if (!rateCheck.ok) {
      return rateCheck;
    }
    return installService();
  },
});
