# Phonemic

Phonemic is a Linux + Android phone microphone app built from a shared Clojure/ClojureScript codebase.

## Goals

- Keep the app easy to use: open both apps, pick transport, connect, start streaming.
- Use Reagent for the UI.
- Use PipeWire on Linux for virtual microphone routing.
- Support multiple connection transports: USB, ADB, Wi-Fi, and Bluetooth.
- Package targets: Android APK and Linux Flatpak.

## Architecture

- Shared domain logic: `src/shared/phonemic/*.cljc`
- Reagent UI: `src/ui/phonemic/*.cljs`
- Web bundle output: `public/js/main.js` (via shadow-cljs)
- Android shell: `android-shell/` (WebView container)
- Linux shell packaging: `flatpak/`

## Quick Start

1) Install dependencies:

```bash
pnpm install
```

2) Start UI development:

```bash
pnpm run dev
```

3) Build production bundle:

```bash
pnpm run release
```

4) Run a quick domain smoke check:

```bash
clojure -M:dev -m phonemic.smoke
```

## Run as Desktop App (No Browser)

```bash
pnpm run desktop
```

In desktop mode, the GUI can manage daemon lifecycle:

- Install user service (first-time setup)
- Enable/disable daemon service
- Start/stop daemon
- Refresh daemon status

After enabling and starting daemon, you can close the GUI and the daemon keeps running in background.

## Build Linux Binary Packages

```bash
pnpm run dist:linux
```

Outputs are written to `release/`.

## Build Android APK

```bash
pnpm run release
pnpm run android:debug
```

APK output:

- `android-shell/app/build/outputs/apk/debug/app-debug.apk`

For release signing and reproducible Android release builds, see `android-shell/RELEASE.md`. Release signing now reads local-only values from `~/.gradle/gradle.properties`, `android-shell/local.properties`, or environment variables; no secrets belong in git.

## Release Status

- Local Linux packaging (`AppImage`, `.deb`) and Android debug APK have been verified.
- Android release signing is wired, but signed release artifacts still require operator-supplied signing credentials.
- Public `0.1.0` release publication is still blocked until an operator selects a clean release ref and tags it safely.

## CLI Mode (No React UI)

Run daemon in foreground:

```bash
clojure -M:cli -m phonemic.cli daemon
```

In another shell:

```bash
clojure -M:cli -m phonemic.cli status
clojure -M:cli -m phonemic.cli connect --transport wifi --peer 192.168.1.42
clojure -M:cli -m phonemic.cli audio-setup
clojure -M:cli -m phonemic.cli start-stream
# Push a PCM16LE chunk file into running stream writer
clojure -M:cli -m phonemic.cli audio-push --file /tmp/chunk.pcm
```

Peer listing:

```bash
clojure -M:cli -m phonemic.cli peers --transport wifi
```

## Run as User Service (Systemd)

Install and start user service:

```bash
./scripts/install-user-service.sh
```

Useful commands:

```bash
systemctl --user status phonemic-daemon.service
systemctl --user restart phonemic-daemon.service
journalctl --user -u phonemic-daemon.service -f
```

### Daemon auth posture

- Default local-dev/beta posture: if `PHONEMIC_DAEMON_TOKEN` is unset, the daemon accepts unauthenticated requests from loopback only (`127.0.0.1` / local host).
- Non-loopback requests are rejected in that mode.
- If `PHONEMIC_DAEMON_TOKEN` is set, all requests, including loopback requests, must send `Authorization: Bearer <token>` or `X-Phonemic-Token`.
- This loopback-without-token mode is retained intentionally for current local-dev beta usage and is not the intended posture for broader distribution.

## Current Status

- Wi-Fi audio streaming is wired end-to-end from Android mic capture to daemon `/audio/push` and into the PipeWire virtual microphone.
- The shared UI now calls the Android shell bridge through the async `window.phonemicBridge` runtime surface used by the packaged shells.
- Daemon-side gain control, latency/jitter buffering, and single-retry shell writer recovery are active in the current transport flow.
- Native PipeWire writing exists behind the experimental backend gate; shell `pw-cat` remains the default fallback.

## Next Steps

- Finish soak testing for the native PipeWire writer before promoting it to the default backend.
- Expand Android-side transport wiring beyond Wi-Fi to USB, ADB, and Bluetooth.
- Validate the Android shell bridge on physical devices alongside continued packaging/runtime polish.
- Cut the first public release only after rebuilding from a clean approved ref and signing the Android release artifacts.
