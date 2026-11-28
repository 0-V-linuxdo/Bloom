#!/bin/bash
set -euo pipefail

LABEL="com.bloom.chatgpt-inject"
PLIST="$HOME/Library/LaunchAgents/${LABEL}.plist"
UID_NUM="$(/usr/bin/id -u)"
DOMAIN="gui/${UID_NUM}"

/bin/launchctl bootout "${DOMAIN}/${LABEL}" >/dev/null 2>&1 || true
/bin/rm -f "$PLIST"
printf 'Bloom++: Dock hook removed.\n'
