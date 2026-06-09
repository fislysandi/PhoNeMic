#!/usr/bin/env sh
set -eu

ROOT_DIR="$(pwd)"
SERVICE_SRC="$ROOT_DIR/systemd/phonemic-daemon.service"
SERVICE_DIR="$HOME/.config/systemd/user"
SERVICE_DST="$SERVICE_DIR/phonemic-daemon.service"

mkdir -p "$SERVICE_DIR"
sed "s|__WORKDIR__|$ROOT_DIR|g" "$SERVICE_SRC" > "$SERVICE_DST"

systemctl --user daemon-reload
systemctl --user enable --now phonemic-daemon.service
systemctl --user status phonemic-daemon.service --no-pager
