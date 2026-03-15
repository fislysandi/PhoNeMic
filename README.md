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

For release signing and reproducible Android release builds, see `android-shell/RELEASE.md`.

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

## Next Steps

- Wire transport adapters to platform-specific implementations.
- Add audio stream pipeline and PipeWire writer process.
- Integrate Android shell bridge and Flatpak shell runtime.
