# Android Release Signing

This guide documents the repeatable release path for `PhoNeMic` Android artifacts.

## Prerequisites

- `jdk17-openjdk`
- Android SDK with `platforms;android-34`
- Android SDK with `build-tools;34.0.0`
- Gradle wrapper works from `android-shell/`

Verify the toolchain:

```bash
export ANDROID_HOME=/opt/android-sdk
export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$PATH"
sdkmanager --version
adb --version
```

## 1. Create a release keystore

Create the keystore outside git-tracked paths, or keep it in `android-shell/` with the existing ignore rules:

```bash
keytool -genkeypair \
  -v \
  -keystore android-shell/phonemic-release.jks \
  -alias phonemic-release \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Record and back up:

- keystore path
- key alias
- store password
- key password

Do not commit the keystore or passwords.

## 2. Provide signing secrets locally

Prefer user-local Gradle properties in `~/.gradle/gradle.properties`:

```properties
PHONEMIC_RELEASE_STORE_FILE=/absolute/path/to/phonemic-release.jks
PHONEMIC_RELEASE_STORE_PASSWORD=replace-me
PHONEMIC_RELEASE_KEY_ALIAS=phonemic-release
PHONEMIC_RELEASE_KEY_PASSWORD=replace-me
```

If needed for a local-only machine setup, you can instead place the same values in `android-shell/local.properties`. That file is ignored by git.

## 3. Add signing config before cutting release artifacts

When ready to produce the first signed release, wire the Gradle `release` build type to these properties:

```groovy
def releaseProp = { key ->
  project.findProperty(key) ?: System.getenv(key)
}

android {
  signingConfigs {
    release {
      storeFile file(releaseProp("PHONEMIC_RELEASE_STORE_FILE"))
      storePassword releaseProp("PHONEMIC_RELEASE_STORE_PASSWORD")
      keyAlias releaseProp("PHONEMIC_RELEASE_KEY_ALIAS")
      keyPassword releaseProp("PHONEMIC_RELEASE_KEY_PASSWORD")
    }
  }

  buildTypes {
    release {
      signingConfig signingConfigs.release
    }
  }
}
```

The repo does not enable release signing by default yet, so unsigned builds remain safe for contributors.

## 4. Produce release artifacts

Build fresh web assets first:

```bash
pnpm run release
```

Then build Android release outputs:

```bash
cd android-shell
./gradlew clean
./gradlew assembleRelease
./gradlew bundleRelease
```

Expected outputs:

- `android-shell/app/build/outputs/apk/release/app-release.apk`
- `android-shell/app/build/outputs/bundle/release/app-release.aab`

## 5. Reproducibility checklist

Use the same toolchain each time:

- keep `jdk17-openjdk`
- keep Android platform `34`
- keep Android build-tools `34.0.0`
- use the checked-in Gradle wrapper from `android-shell/`
- run `pnpm run release` before Gradle packaging
- run `./gradlew clean` before final release builds

Capture hashes after every release build:

```bash
sha256sum android-shell/app/build/outputs/apk/release/app-release.apk
sha256sum android-shell/app/build/outputs/bundle/release/app-release.aab
```

Store those hashes alongside the release notes so future builds can be compared.

## 6. Pre-publish verification

Before publishing:

- confirm the artifact version matches the intended release
- confirm the keystore alias matches the expected upload key
- confirm the build came from a clean tree
- confirm hashes were recorded
- confirm the debug APK still builds for contributor sanity

Reference commands:

```bash
pnpm run release
cd android-shell
./gradlew assembleDebug
./gradlew assembleRelease
./gradlew bundleRelease
```
