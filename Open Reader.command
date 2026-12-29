#!/bin/bash
# Double-click launcher for macOS. Windows uses Open Reader.cmd.
fail() {
  echo "$1"
  read -r -p "Press Return to close. "
  exit 1
}
cd "$(dirname "$0")/reader" || fail "The reader folder was not found."
PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
command -v node >/dev/null || fail "Node.js was not found. Install it from https://nodejs.org and open this file again."
if [ ! -f node_modules/.package-lock.json ]; then
  npm ci --omit=dev --ignore-scripts --no-audit --no-fund || fail "The reader dependencies could not be installed. Check the network connection and try again."
fi
node server.mjs --open || fail "The reader stopped."
