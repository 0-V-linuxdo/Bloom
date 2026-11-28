#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
APP="/Applications/ChatGPT.app"
EXPECTED_ID="com.openai.codex"
EXPECTED_TEAM="2DC432GLL2"
LABEL="com.bloom.chatgpt-inject"
PLIST="$HOME/Library/LaunchAgents/${LABEL}.plist"
LOG_DIR="$HOME/Library/Logs/Bloom++"
WATCH="$ROOT/scripts/app-inject/watch-dock.mjs"

fail() {
    printf 'Bloom++: %s\n' "$*" >&2
    exit 1
}

pick_node() {
    local candidate ver major
    local candidates=()
    if [ -n "${BLOOM_NODE:-}" ]; then
        candidates+=("$BLOOM_NODE")
    fi
    if [ -d "${HOME}/.nvm/versions/node" ]; then
        while IFS= read -r candidate; do
            candidates+=("$candidate")
        done < <(/bin/ls -1d "${HOME}/.nvm/versions/node"/v*/bin/node 2>/dev/null | /usr/bin/sort -V -r)
    fi
    for candidate in /opt/homebrew/opt/node@24/bin/node /opt/homebrew/opt/node@22/bin/node /usr/local/opt/node@24/bin/node /usr/local/opt/node@22/bin/node; do
        candidates+=("$candidate")
    done
    if command -v node >/dev/null 2>&1; then
        candidates+=("$(command -v node)")
    fi
    for candidate in "${candidates[@]}"; do
        [ -x "$candidate" ] || continue
        ver="$("$candidate" -p "process.versions.node" 2>/dev/null || true)"
        major="${ver%%.*}"
        case "$major" in
            ''|*[!0-9]*) continue ;;
        esac
        if [ "$major" -ge 22 ]; then
            printf '%s\n' "$candidate"
            return 0
        fi
    done
    return 1
}

escape_xml() {
    /usr/bin/python3 -c 'import sys,xml.sax.saxutils as x; print(x.escape(sys.argv[1]))' "$1"
}

[ "$(/usr/bin/uname -s)" = "Darwin" ] || fail "This hook is for macOS."
[ -d "$APP" ] || fail "Official ChatGPT.app not found at $APP."
[ -f "$ROOT/userscript/Bloom.app.user.js" ] || fail "Build Bloom.app.user.js first (bun run build)."
[ -f "$WATCH" ] || fail "Missing $WATCH."
[ -f "$ROOT/scripts/app-inject/inject.mjs" ] || fail "Missing inject.mjs."

IDENTIFIER="$(/usr/bin/plutil -extract CFBundleIdentifier raw -o - "$APP/Contents/Info.plist" 2>/dev/null || true)"
[ "$IDENTIFIER" = "$EXPECTED_ID" ] || fail "Refusing $APP (id ${IDENTIFIER:-missing}; expected $EXPECTED_ID)."

/usr/bin/codesign --verify --deep --strict "$APP" >/dev/null 2>&1 \
    || fail "ChatGPT.app signature is not valid. Reinstall the official app."

TEAM="$(/usr/bin/codesign -dv --verbose=4 "$APP" 2>&1 | /usr/bin/awk -F= '/^TeamIdentifier=/{print $2; exit}')"
[ "$TEAM" = "$EXPECTED_TEAM" ] || fail "Refusing unsigned or third-party ChatGPT.app (team ${TEAM:-missing})."

NODE="$(pick_node)" || fail "Need Node 22 or newer. Install nvm/node@22+, or set BLOOM_NODE."

SUPPORT="$HOME/Library/Application Support/Bloom++"
/bin/mkdir -p "$HOME/Library/LaunchAgents" "$LOG_DIR" "$SUPPORT/scripts/app-inject" "$SUPPORT/userscript"
/bin/cp "$WATCH" "$SUPPORT/scripts/app-inject/watch-dock.mjs"
/bin/cp "$ROOT/scripts/app-inject/inject.mjs" "$SUPPORT/scripts/app-inject/inject.mjs"
/bin/cp "$ROOT/userscript/Bloom.app.user.js" "$SUPPORT/userscript/Bloom.app.user.js"
WATCH="$SUPPORT/scripts/app-inject/watch-dock.mjs"


UID_NUM="$(/usr/bin/id -u)"
DOMAIN="gui/${UID_NUM}"
/bin/launchctl bootout "${DOMAIN}/${LABEL}" >/dev/null 2>&1 || true

NODE_XML="$(escape_xml "$NODE")"
WATCH_XML="$(escape_xml "$WATCH")"
LOG_XML="$(escape_xml "$LOG_DIR/dock-hook.log")"
HOME_XML="$(escape_xml "$HOME")"

/bin/cat > "$PLIST" << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>Label</key>
	<string>${LABEL}</string>
	<key>ProgramArguments</key>
	<array>
		<string>${NODE_XML}</string>
		<string>${WATCH_XML}</string>
	</array>
	<key>ProcessType</key>
	<string>Interactive</string>
	<key>LegacyTimers</key>
	<true/>
	<key>EnvironmentVariables</key>
	<dict>
		<key>HOME</key>
		<string>${HOME_XML}</string>
		<key>PATH</key>
		<string>/usr/bin:/bin:/usr/sbin:/sbin</string>
	</dict>
	<key>RunAtLoad</key>
	<true/>
	<key>KeepAlive</key>
	<true/>
	<key>StandardOutPath</key>
	<string>${LOG_XML}</string>
	<key>StandardErrorPath</key>
	<string>${LOG_XML}</string>
</dict>
</plist>
EOF

/bin/launchctl bootstrap "$DOMAIN" "$PLIST"
/bin/launchctl enable "${DOMAIN}/${LABEL}" >/dev/null 2>&1 || true
printf 'Bloom++: Dock hook installed (%s). Plain Dock launches will attach Bloom++ after this session quits.\n' "$LABEL"
