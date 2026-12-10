#!/bin/bash
# Render pages to renders/PAGE.mp4 (1920x1080, 30 fps, high), one at a time (2 workers use both CPUs).
# About 7-9 s of compute per second of video here: c0-c3 then c4-c6 keeps each batch under 2 hours.
# Usage: ./render_pages.sh c0 c1 c2 c3    (no arguments: all seven)
cd "$(dirname "$0")"
export HYPERFRAMES_NO_TELEMETRY=1
export HYPERFRAMES_BROWSER_PATH=${HYPERFRAMES_BROWSER_PATH:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}
mkdir -p renders work
for P in ${@:-c0 c1 c2 c3 c4 c5 c6}; do
  echo "=== $P start $(date +%T)"; S=$SECONDS
  npx --yes hyperframes@0.8.162 render . -c $P.html -o renders/$P.mp4 -f 30 -q high -w 2 --quiet > work/render_$P.log 2>&1
  echo "=== $P exit $? $((SECONDS-S)) s"
done
