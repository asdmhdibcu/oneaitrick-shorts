#!/bin/bash
# Render every chapter silent to renders/chKK.mp4 (1920x1080, 30 fps, high). Usage: ./render_all.sh [K ...]
cd "$(dirname "$0")"
export HYPERFRAMES_NO_TELEMETRY=1
export HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
KS=${@:-00 01 02 03 04 05 06 07 08 09}
for K in $KS; do
  echo "=== ch$K start $(date +%T)"
  S=$SECONDS; npx --yes hyperframes@0.8.162 render . -c ch$K.html -o renders/ch$K.mp4 -f 30 -q high -w 2 --quiet > work/render_ch$K.log 2>&1
  echo "=== ch$K exit $? $(date +%T) took $((SECONDS-S)) s"
done
echo ALLDONE
