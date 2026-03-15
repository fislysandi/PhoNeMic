#!/usr/bin/env bash
set -euo pipefail

ANDROID_HOME="${ANDROID_HOME:-/opt/android-sdk}"
CMDLINE_TOOLS_DIR="$ANDROID_HOME/cmdline-tools/latest/bin"
PLATFORM_TOOLS_DIR="$ANDROID_HOME/platform-tools"

if [[ $EUID -eq 0 ]]; then
  echo "Run this script as your normal user, not as root." >&2
  exit 1
fi

if ! command -v sudo >/dev/null 2>&1; then
  echo "sudo is required." >&2
  exit 1
fi

if [[ ! -x "$CMDLINE_TOOLS_DIR/sdkmanager" ]]; then
  echo "Missing sdkmanager at $CMDLINE_TOOLS_DIR/sdkmanager" >&2
  echo "Install android-sdk-cmdline-tools-latest first." >&2
  exit 1
fi

export ANDROID_HOME
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$CMDLINE_TOOLS_DIR:$PLATFORM_TOOLS_DIR:$PATH"

echo "Using ANDROID_HOME=$ANDROID_HOME"
echo "Refreshing writable permissions under $ANDROID_HOME"
sudo install -d -m 775 "$ANDROID_HOME"
sudo chown -R "$USER":"$USER" "$ANDROID_HOME"

echo "Accept Android SDK licenses"
yes | sdkmanager --sdk_root="$ANDROID_HOME" --licenses >/dev/null

echo "Install required Android SDK components"
sdkmanager --sdk_root="$ANDROID_HOME" \
  "platform-tools" \
  "platforms;android-34" \
  "build-tools;34.0.0"

echo
echo "Installed components:"
ls -1 "$ANDROID_HOME/platforms" 2>/dev/null || true
ls -1 "$ANDROID_HOME/build-tools" 2>/dev/null || true
echo
echo "Done. You can now build the debug APK with:"
echo "  pnpm run release && ./android-shell/gradlew assembleDebug"
