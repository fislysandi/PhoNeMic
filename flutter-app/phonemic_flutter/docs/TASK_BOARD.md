# Phonemic — Task Board

> Project status: **Active rewrite** — migrating Clojure daemon → Dart/Flutter

---

## 🎯 Active Sprint

### Must-have (MVP)
- [ ] **Dart daemon** — HTTP server on Linux replacing Clojure `daemon.clj`
  - [x] HTTP routes (connect, disconnect, start/stop-stream, audio/*, peers/*)
  - [ ] PipeWire virtual mic create/teardown
  - [ ] PCM audio chunk ingest → PipeWire writer
  - [ ] Daemon single-instance lock
  - [ ] Auth token support
- [ ] **Peer discovery** — Dart port of Wi-Fi (ip neigh), ADB, Bluetooth
- [ ] **Audio streaming** — Phone mic → network → daemon → PipeWire virtual mic
- [ ] **Camera support** — Phone camera → network → daemon → v4l2loopback virtual cam
  - [ ] Camera preview in Flutter UI
  - [ ] v4l2loopback device creation
  - [ ] Video frame forwarding
- [ ] **CLI** — `phonemic_daemon` CLI entry point (daemon, status, connect, etc.)

### Nice-to-have
- [ ] Native PipeWire FFI writer (replace `pw-cat` shell fallback)
- [ ] Latency/jitter buffer config UI
- [ ] Auto-connect on startup
- [ ] System tray / background service

---

## ✅ Done (Dart Flutter)
- [x] Flutter app scaffold (Material 3, dark theme)
- [x] Home screen with transport selector, peer input, connect/disconnect
- [x] Settings screen (sample rate, buffer size, daemon URL)
- [x] HTTP bridge (`PhonemicBridge`) — all daemon API methods
- [x] ClojureDart purged — project is pure Dart/Flutter

---

## 🐛 Known Issues
- Daemon currently still runs on JVM (Clojure) — pending Dart rewrite
- No camera support yet
- No v4l2loopback virtual webcam support
- Test file needs real widget tests

---

## 📋 Release Checklist
- [ ] Dart daemon replaces Clojure daemon
- [ ] Audio streaming end-to-end verified (Android → Linux)
- [ ] Camera streaming verified
- [ ] Linux packaging (AppImage, deb) tested with new daemon
- [ ] Android debug APK tested on physical device
- [ ] Clean release ref tagged (`v0.2.0`)
- [ ] Signed release artifacts published
