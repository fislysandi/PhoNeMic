#!/usr/bin/env sh
set -eu

APP_HTML="file:///app/share/phonemic/index.html"

if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$APP_HTML" >/dev/null 2>&1 &
  exit 0
fi

if command -v gio >/dev/null 2>&1; then
  gio open "$APP_HTML" >/dev/null 2>&1 &
  exit 0
fi

echo "Unable to open Phonemic UI automatically."
echo "Open this URL manually: $APP_HTML"
exit 1
