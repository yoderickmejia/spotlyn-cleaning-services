#!/usr/bin/env bash
# Local helper: serve the production standalone build the same way Docker does.
set -e
cd "$(dirname "$0")"
fuser -k 3000/tcp 2>/dev/null || true
sleep 1
rm -rf .next/standalone/public .next/standalone/.next/static
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
cd .next/standalone
setsid env PORT=3000 HOSTNAME=0.0.0.0 node server.js >/tmp/spotlyn-server.log 2>&1 < /dev/null &
echo "standalone server starting on :3000 (pid group $!)"
