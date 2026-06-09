# Release Checklist 0.1.0

Status: local artifacts remain verified. Android release signing is now wired to local secret sources, but signed release/push/publish remain blocked by repo state and missing signing credentials.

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
- [x] Android Gradle release signing wired to local-only secret sources
- [x] Release notes draft captured below
- [ ] Release commit/tag pushed
- [ ] Public release published
- [ ] Android release APK/AAB signed

## Verification Pass (2026-03-28)

- Verified GitHub remote `origin` points to `https://github.com/fislysandi/PhoNeMic.git`.
- Verified GitHub CLI authentication is available for account `fislysandi`.
- Verified GitHub repository `fislysandi/PhoNeMic` exists and uses `main` as the default branch.
- Verified no local tag exists under `.git/refs/tags` for `0.1.0` and `gh release view v0.1.0` reports `release not found`.
- Verified the current working branch is `clojure-implementation` with no upstream and a heavily dirty working tree.
- Verified `main` remains at the initial commit while the current branch contains many later feature commits, so there is no safely confirmed release ref to tag/push without guessing.
- Verified Android release signing is wired in `android-shell/app/build.gradle` to read local-only properties from Gradle properties, `android-shell/local.properties`, or environment variables.
- Verified no repo-local keystore or `android-shell/local.properties` file is present in this checkout.

## Current Blockers

- **Release tag push blocked**: no pre-existing `v0.1.0` tag was found, and the repo is not in a safe release state for creating one because the active branch is dirty and ahead of `main` by many unrelated commits.
- **Public GitHub release blocked**: no safe release tag/ref is available to publish from, so creating a public release would risk attaching `0.1.0` to the wrong commit.
- **Android signed release blocked**: the Gradle release signing path is wired, but the required signing inputs are still absent in this checkout: `PHONEMIC_RELEASE_STORE_FILE`, `PHONEMIC_RELEASE_STORE_PASSWORD`, `PHONEMIC_RELEASE_KEY_ALIAS`, and `PHONEMIC_RELEASE_KEY_PASSWORD`.
- **Local build re-run not performed in this pass**: this environment's command policy only allowed git/GitHub inspection commands during the pass, so Android signing/build commands were not executed here.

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

## Operator Finish Checklist

- [ ] Confirm the exact release commit/ref to use for `v0.1.0`
- [ ] Ensure the working tree is clean before tagging
- [ ] Provide all four Android signing values through `~/.gradle/gradle.properties`, `android-shell/local.properties`, or environment variables
- [ ] Rebuild Linux and Android release artifacts from that clean ref
- [ ] Record final SHA-256 hashes for AppImage, `.deb`, APK, and AAB
- [ ] Create and push tag `v0.1.0` from the approved ref
- [ ] Publish the GitHub release from that exact tag

## Exact Remaining Blockers

- **Git/ref blocker**: `clojure-implementation` is still the active branch, has no upstream, and the working tree is dirty while `main` remains at the initial commit. An operator must choose and clean the exact release ref before any tag is created.
- **Signing blocker**: signing is wired, but this checkout still lacks all required signing inputs and no keystore path has been supplied.
- **Publish blocker**: GitHub release publication is unsafe until a clean, approved release ref exists and the signed Android artifacts are rebuilt from it.
