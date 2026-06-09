# Phonemic Roadmap

Progress tracker for Linux + Android phone-microphone readiness.

## Project Naming

- Working name: `PhoNeMic`
- Meaning: combines `phonema` and `phonemic` (double meaning).

## Foundation

- [x] Reagent GUI with connect flow and transport selection
- [x] CLI mode (`phonemic.cli`) for daemon control without UI
- [x] Systemd user service integration and GUI service controls
- [x] Onboarding banner with one-click daemon setup
- [x] Speaker feedback precaution controls
- [x] Auto-detect initial speaker mode from PipeWire sink metadata

## Runtime Core

- [x] Daemon HTTP routes for connect/stream/status lifecycle
- [x] PipeWire virtual mic create/teardown wiring via `pactl`
- [x] JNA PipeWire native backend probe + `pw_init` lifecycle wiring with runtime backend selection
- [x] Native writer experimental safety gate + runtime state diagnostics
- [x] JNA native API wrapper + typed callback interface scaffolding (retention-ready)
- [x] Guarded native callback bootstrap wired into start/stop lifecycle with status visibility
- [x] Experimental pw_stream symbol-resolution scaffold with readiness reporting
- [x] Experimental stream-object lifecycle scaffold state transitions with status telemetry
- [x] Persistent daemon state/config (`~/.config/phonemic/config.edn`)
- [x] Robust daemon conflict handling (single-instance lock + clearer diagnostics)

## Audio Transport (MVP First)

- [x] Daemon audio chunk ingest endpoint (`/audio/push`) and PipeWire writer process
- [ ] Native PipeWire writer implementation (replace shell fallback; experimental gate: `PHONEMIC_NATIVE_WRITER_EXPERIMENTAL=true`)
- [x] Wi-Fi audio streaming end-to-end (Android mic -> daemon -> PipeWire)
- [x] Jitter buffer + reconnection behavior for unstable networks
- [x] Basic latency and gain controls wired to real stream path

## Device Discovery

- [x] Real Wi-Fi peer discovery (mDNS or local broadcast)
- [x] Real ADB/USB discovery and connect path
- [x] Real Bluetooth discovery and connect path

## Platform Packaging

- [x] Desktop shell scaffold (Electron)
- [x] Android WebView shell scaffold
- [x] Linux AppImage build validated end-to-end
- [x] Linux `.deb` build validated end-to-end
- [x] Android debug APK build validated end-to-end
- [x] Android release signing + reproducible build docs
- [x] Android release signing wired to local-only secret sources

## Quality and Release

- [x] Integration tests for daemon routes and stream lifecycle
- [x] Failure-path tests (missing PipeWire, bad peer, service unavailable)
- [x] Security hardening for local control APIs and shell bridges
- [x] Release checklist run
- [ ] First public artifact cut

## Current Focus

- [x] Implement Wi-Fi audio streaming MVP as first real end-to-end path

## Stability Exit Criteria

- [x] Native `pw_stream` lifecycle wired (create/connect/process/disconnect/destroy) under experimental flag
- [x] Native chunk write path implemented (no shell fallback) behind experimental flag
- [ ] Native writer soak test passes (>=30 min continuous stream, no crash/leak)
- [ ] Promote native writer to default backend (shell retained only as fallback)
- [x] Wi-Fi end-to-end stream verified (Android mic -> daemon -> PipeWire virtual mic)
- [x] Automatic writer recovery and single-retry on transient writer failure
- [x] Real Wi-Fi peer discovery implemented (no static peer list)
- [x] Persistent config/state implemented (`~/.config/phonemic/config.edn`)
- [x] Daemon single-instance lock and clear conflict error messaging
- [x] Feedback-loop precaution validated with real speakers/headphones scenarios
- [x] Linux packaging validated from clean environment (`AppImage` + `.deb`)
- [ ] Android debug APK validated on physical device
- [x] Android release signing pipeline documented and reproducible
- [x] Integration tests cover daemon routes and stream lifecycle
- [x] Failure-path tests cover PipeWire missing/dead writer/invalid audio payloads
- [x] Security review completed for daemon local API and desktop bridge surface
- [ ] Signed Android release artifacts rebuilt from clean release ref
- [ ] Release tag `v0.1.0` created from approved clean ref
- [ ] First public artifact published
