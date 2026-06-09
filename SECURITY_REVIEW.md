# Security Review - Daemon API and Desktop Bridge

Date: 2026-03-13
Scope: local daemon HTTP API, Electron preload bridge, browser bridge entrypoints

## Surface Reviewed

- `src/cli/phonemic/daemon.clj`
- `electron/preload.js`
- `public/phonemic-bridge.js`

## Findings

### High

1. Local daemon API allows unauthenticated loopback access when no token is configured
   - Risk: Any local process on the same machine can invoke connect/start/stop/push endpoints while daemon auth is unset.
   - Current mitigation: non-loopback access is denied; bind is local host only unless explicitly changed.
   - Current posture: intentionally retained for local-dev and advanced-user beta usage.
   - Required follow-up before broader distribution: add local auth token by default or Unix socket access control.

2. Desktop bridge allows command execution via fixed CLI wrappers
   - Risk: bridge methods trigger privileged actions (`systemctl`, daemon control).
   - Current mitigation: no arbitrary command input from renderer.
   - Required follow-up: add explicit argument allowlists and rate limiting.

### Medium

1. Synchronous XHR in browser bridge (`public/phonemic-bridge.js`)
   - Risk: UI blocking and poor failure isolation.
   - Follow-up: move to async request model with timeout controls.

2. Error details may leak local runtime internals
   - Risk: path/process diagnostics returned to UI can expose host info.
   - Follow-up: normalize user-facing errors and keep detailed logs local.

### Low

1. Service installer script trust boundary
   - Risk: any local user who can run desktop app can install/enable user service.
   - Current mitigation: user-level service only (not system-wide/root).

## Verified Controls

- Electron bridge uses `contextBridge` and does not expose Node globals.
- Daemon is single-instance via lock file.
- Writer failure has single retry path and clear error response.
- Speaker-loop precaution gate blocks risky stream starts by default.

## Decision

- Status: complete review for current milestone.
- Production posture: acceptable only for local-dev and advanced-user beta while loopback-only unauthenticated mode remains available.
- Release gate before broad distribution:
  1. local auth on daemon API,
  2. hardened bridge argument validation,
  3. async API client path,
  4. sanitized error surfaces.

## Implemented Hardening (Post-Review)

- Added Electron preload payload validation and allowlists for:
  - transport (`usb|adb|wifi|bluetooth`)
  - speaker mode (`headphones|speakers|unknown`)
  - peer input safety regex and length cap
- Added daemon JSON-body validation guard (`400` for invalid JSON).
- Added daemon `/audio/push` payload size limit (`413` on oversized chunks).
- Tightened daemon `/connect` to return `400` on invalid connection input instead of always returning success envelopes.
