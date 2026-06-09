# Android Physical Device Validation

Date: 2026-03-28
Status: blocked by missing Android hardware in this environment

## What was checked

- Confirmed debug APK output exists at `android-shell/app/build/outputs/apk/debug/app-debug.apk`.
- Confirmed APK metadata exists at `android-shell/app/build/outputs/apk/debug/output-metadata.json`.
- Confirmed Android SDK tooling is present on this machine (`/usr/bin/adb` exists).
- Inspected USB devices visible to this environment under `/sys/bus/usb/devices`.

## Result

No Android phone or tablet is visible to this environment.

Visible USB devices were:

- `Wacom Co.,Ltd. / CTL-472`
- `Gaming KB / Gaming KB`
- `Realtek / Bluetooth Radio`

Because no Android device is attached, install and runtime validation on physical hardware could not be executed here.

## Missing setup details identified

The earlier note was enough to describe the block, but it did not spell out the full device-side setup a human needs before running `adb install`.

Add these prerequisites when using a real phone or tablet:

- Enable **Developer options** on the device.
- Enable **USB debugging** in Developer options.
- Connect the device over USB and accept the host computer's **Allow USB debugging** prompt.
- Confirm the device appears as `device`, not `unauthorized` or `offline`, in `adb devices`.
- Keep the screen unlocked during the first attach and first launch so permission prompts are visible.

If `adb devices` shows `unauthorized`, re-accept the device prompt and rerun `adb devices` before continuing.

## Minimal manual validation procedure

Run these steps on a machine with a connected Android device that has USB debugging enabled:

```bash
adb devices
adb install -r android-shell/app/build/outputs/apk/debug/app-debug.apk
adb shell monkey -p io.phonemic.shell.debug -c android.intent.category.LAUNCHER 1
adb logcat -d | rg "io\.phonemic\.shell|AndroidRuntime|chromium"
```

## Manual checklist

- [ ] `adb devices` lists the target serial with status `device`.
- [ ] `adb install -r .../app-debug.apk` succeeds.
- [ ] Launch command returns without immediate failure.
- [ ] App opens and basic WebView shell UI renders.
- [ ] On the first stream attempt, Android shows the microphone permission prompt.
- [ ] After granting permission, the app does not immediately crash.
- [ ] If a Linux daemon is available, attempt one Wi-Fi connect and record the result.
- [ ] Capture any visible bridge, permission, WebView, or network error text.
- [ ] Capture relevant `logcat` lines if launch fails or the app exits unexpectedly.

## Pass / fail interpretation

Physical-device validation is considered unblocked once one attached Android device has completed all of the following:

- appears in `adb devices` as `device`
- installs the debug APK successfully
- launches the app successfully
- renders the shell UI
- reaches the first microphone-permission flow without immediate crash

Streaming success is useful extra evidence, but it is not required to clear the basic hardware-validation block if the Linux daemon is unavailable during the manual pass.

## Exact unblock condition

Attach one real Android device with USB debugging enabled, authorize `adb`, run the four commands above, and capture install result, launch result, permission-flow result, and relevant logcat output.
