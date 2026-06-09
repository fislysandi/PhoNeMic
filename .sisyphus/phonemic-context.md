# Phonemic Project Context

## Project Overview

**Phonemic** - Android phone microphone for Linux. Streams audio from Android phone to Linux via Wi-Fi, USB, ADB, or Bluetooth.

## Architecture

```
┌─────────────┐    HTTP     ┌─────────────┐    PipeWire    ┌─────────────┐
│   Android   │ ─────────> │   Linux    │ ──────────> │   Linux     │
│   Phone    │  daemon   │   daemon   │   virtual   │   apps      │
│   (APK)   │ :17880    │ (JVM)     │   mic      │ (Zoom etc)  │
└─────────────┘           └─────────────┘             └─────────────┘
       ▲                        ▲
       │                        │
  ┌────────┐           ┌────────────┐
  │ Flutter│           │ Flutter    │
  │ Shell │           │ Desktop/F  │
  └────────┘           └────────────┘
```

## Current State

### ✅ Production-Ready Components

| Component | Location | Status |
|-----------|----------|--------|
| JVM Daemon | `src/cli/phonemic/daemon.clj` | Full HTTP API, auth, config |
| PipeWire Audio | `src/cli/phonemic/pipewire*.clj` | Multiple backends (native, pw-cat) |
| Tests | `test_runner.clj` | 9/9 passing |
| CLI Mode | `clojure -M:cli -m phonemic.cli` | All commands wired |

### 🔄 Flutter App (New UI)

| File | Purpose |
|------|--------|
| `flutter-app/phonemic_flutter/lib/main.dart` | Main UI with transport selector |
| `flutter-app/phonemic_flutter/lib/bridge/phonemic_bridge.dart` | HTTP client to daemon |
| `flutter-app/phonemic_flutter/build/web/` | Web build output |

### 📦 Packaging

| Platform | File | Notes |
|----------|------|-------|
| Android | `android-shell/app/build/outputs/apk/` | APK builds |
| iOS | `flutter-app/phonemic_flutter/ios/` | Podfile ready |
| Linux (Flatpak) | `flatpak/io.phonemic.Phonemic.yml` | Needs Linux to build |
| Linux (CLI) | `systemd/phonemic-daemon.service` | Systemd unit |

## Key Files by Function

### Daemon API (`src/cli/phonemic/daemon.clj`)

```
POST /connect         - connect {transport, peer}
POST /disconnect      - disconnect
POST /start-stream   - start audio streaming
POST /stop-stream    - stop streaming
POST /audio/setup    - set up virtual mic
POST /audio/push     - push PCM {pcm16le: base64}
POST /audio/precaution - speaker mode {speaker-mode, allow-loop-risk}
POST /audio/config   - gain/buffer {gain, target-buffer-ms}
POST /peers/discover - discover {transport}
GET  /status       - daemon status
```

### Bridge (`flutter-app/phonemic_flutter/lib/bridge/phonemic_bridge.dart`)

```dart
class PhonemicBridge {
  connect({transport, peer})
  disconnect()
  startStream() / stopStream()
  audioSetup()
  pushAudio(pcmBase64)
  setPrecaution({speakerMode, allowLoopRisk})
  audioConfig({gain, targetBufferMs})
  discoverPeers({transport})
  daemonStatus()
}
```

### Build Commands

```bash
# Clojure tests
clojure -M test_runner.clj

# Android APK
cd android-shell && ./gradlew assembleDebug

# Flutter web
cd flutter-app/phonemic_flutter && flutter build web --release

# Flutter iOS (Mac only)
cd flutter-app/phonemic_flutter && flutter build ios --release

# Flatpak (Linux only)
./scripts/build-flatpak.sh
```

## What's Been Done (Session: 2026-04-28)

1. **Fixed Flutter bridge** - Corrected API calls to match daemon (POST for discover, `pcm16le` field)
2. **Wired all transports** - UI already passes transport to daemon, daemon handles transport-specific logic
3. **Created iOS Podfile** - `ios/Podfile` created
4. **Fixed Flatpak manifest** - Clean YAML, removed inline comments
5. **Verified tests** - 9/9 passing
6. **Verified Systemd** - Unit file looks correct

## What's Remaining

### High Priority

1. **iOS build** - Needs Mac with Apple Developer account for code signing:
   ```bash
   cd flutter-app/phonemic_flutter
   flutter build ios --release --simulator  # Test
   flutter build ios --release            # Real device (needs signing)
   ```

2. **Flatpak test** - Needs Linux host:
   ```bash
   # Install flatpak-builder (Arch)
   yay -S flatpak-builder
   # Run build
   ./scripts/build-flatpak.sh
   ```

3. **Release** - Operator selects clean release ref and tags

### Lower Priority

- Bluetooth on Android side (daemon code exists, Android shell not wired)
- USB on Android side (daemon code exists, Android shell not wired)

## How to Continue

### If Continuing Flutter UI Work

1. Review `flutter-app/phonemic_flutter/lib/main.dart` for current state
2. Review `flutter-app/phonemic_flutter/lib/bridge/phonemic_bridge.dart` for API client
3. Test with: `cd flutter-app/phonemic_flutter && flutter run`

### If Continuing iOS Build

1. Check `ios/Podfile` exists
2. Run `cd ios && pod install`
3. Build: `flutter build ios --simulator`

### If Continuing Flatpak

1. Check `flatpak/io.phonemic.Phonemic.yml` is valid
2. Install flatpak-builder
3. Run `./scripts/build-flatpak.sh`

### If Continuing Daemon Work

1. Main entry: `src/cli/phonemic/daemon.clj`
2. Tests: `src/dev/phonemic/integration_routes.clj`
3. Run: `clojure -M:cli -m phonemic.cli daemon`

## Important Patterns

### Transport Selection (Flutter)

```dart
// In main.dart - _discoverPeers() calls bridge with selected transport
final result = await _bridge.discoverPeers(transport: _selectedTransport);
// _selectedTransport is one of: 'wifi', 'usb', 'adb', 'bluetooth'
```

### Calling Daemon from Flutter

```dart
// Create bridge (once per app)
var bridge = PhonemicBridge(baseUrl: 'http://localhost:17880');

// Connect
await bridge.connect(transport: 'wifi', peer: '192.168.1.42:17880');

// Discover peers
var result = await bridge.discoverPeers(transport: 'wifi');
// result.peers - List of peer addresses
```

### Daemon Transport Discovery (Clojure)

```clojure
;; In daemon.clj - discover-peers is dispatch based on transport keyword
(transport/discover-peers :wifi)
(transport/discover-peers :usb)
(transport/discover-peers :adb)
(transport/discover-peers :bluetooth)
```

## Environment

- Working dir: `/Users/fislysandi/Desktop/02 work/06 dev/lisp-playground/clojure/phonemic`
- Flutter project: `flutter-app/phonemic_flutter/`
- Daemon port: `17880`
- Date: 2026-04-28