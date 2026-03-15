# Release Checklist 0.1.0

Status: local checklist completed, public publish pending explicit go-ahead.

## Scope

- Product name: `PhoNeMic`
- Version: `0.1.0`
- Artifact set verified locally:
  - Linux AppImage
  - Linux `.deb`
  - Android debug APK

## Checklist

- [x] Version identified from `package.json`
- [x] Validation commands passed on this machine
- [x] Artifact hashes recorded
- [x] Android release signing workflow documented in `android-shell/RELEASE.md`
- [x] Release notes draft captured below
- [ ] Release commit/tag pushed
- [ ] Public release published

## Validation Commands

```bash
pnpm run dist:linux
pnpm run release
./gradlew assembleDebug
./gradlew tasks --all | rg "assembleRelease|bundleRelease|assembleDebug"
```

## Artifact Hashes

```text
545fff08a5798818eb3b8cc9825a6c961f7f479b87e993def5c6e464bccadf92  release/Phonemic-0.1.0.AppImage
50cb8afff0dc6b1ede662de68470673a8b6a847d97e38e038d8da69402240d41  release/phonemic_0.1.0_amd64.deb
d2dc0e00e0a40f1777a4a35a1312eeba2ea6512faa02a86d3454e0a48605553a  android-shell/app/build/outputs/apk/debug/app-debug.apk
```

## Release Notes Draft

### Highlights

- Delivers the first end-to-end desktop packaging outputs for Linux (`AppImage` and `.deb`).
- Delivers a validated Android debug APK build for the WebView shell.
- Documents Android release signing and reproducible build expectations for future signed releases.

### Included Platform Outputs

- `release/Phonemic-0.1.0.AppImage`
- `release/phonemic_0.1.0_amd64.deb`
- `android-shell/app/build/outputs/apk/debug/app-debug.apk`

### Known Gaps Before Public Launch

- Android release APK/AAB is not signed yet.
- Bluetooth transport remains postponed.
- Native PipeWire writer is still experimental.
- Wi-Fi audio streaming MVP is still the main runtime focus.
