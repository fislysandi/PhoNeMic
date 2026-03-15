# Android Shell

This directory contains the Android WebView shell that hosts the shared Reagent bundle.

## Intent

- Keep UI code in ClojureScript/Reagent.
- Keep Android native code as a thin bridge for transport and permissions.

## Native Bridge APIs

- `connect(payloadJson)`
- `disconnect()`
- `startStream()` / `stopStream()`

Return shape (stringified JSON):

```json
{"ok": true}
```

or

```json
{"ok": false, "error": {"type": "bridge", "message": "...", "hint": "..."}}
```

The web bundle also supports convenience methods:

- `connectUsb()`
- `connectAdb(peer)`
- `connectWifi(peer)`
- `connectBluetooth(peer)`

## Build APK

1. Build web assets first:

```bash
pnpm run release
```

2. Build APK:

```bash
cd android-shell
./gradlew assembleDebug
```

Debug APK output:

- `android-shell/app/build/outputs/apk/debug/app-debug.apk`

## Release Signing

Release signing and reproducible build steps live in `android-shell/RELEASE.md`.

## Notes

- Enable JavaScript only for bundled local content.
- Expose minimal, explicit `addJavascriptInterface` methods.
- Do not allow arbitrary navigation to remote URLs.
