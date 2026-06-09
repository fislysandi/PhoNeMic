#!/bin/bash
set -e

cd "$(dirname "$0")/.."

command -v flatpak-builder >/dev/null 2>&1 || { echo "flatpak-builder not found. Install with: sudo apt install flatpak-builder (Debian) or yay -S flatpak-builder (Arch)"; exit 1; }

echo "=== Building Flutter web ==="
cd flutter-app/phonemic_flutter
flutter build web --release
cd ../..

echo "=== Building Flatpak ==="
flatpak-builder --force-clean --user --install-deps-from=flatpak/io.phonemic.Phonemic.yml flatpak/build io.phonemic.Phonemic.yml

echo "=== Flatpak build complete ==="
echo "To run locally: flatpak run io.phonemic.Phonemic"
echo "To build bundle: flatpak build-export flatpak/repo flatpak/build"