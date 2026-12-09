#!/bin/bash
# snapshot ±0.1 s around every beat cut of every chapter -> work/hfcutK/sheet.png
cd "$(dirname "$0")"
export HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
for K in ${@:-00 01 02 03 04 05 06 07 08 09}; do S=$SECONDS
  CUTS=$($HYPERFRAMES_BROWSER_PATH --headless --no-sandbox --disable-gpu --allow-file-access-from-files --dump-dom --virtual-time-budget=5000 file://$PWD/ch$K.html 2>/dev/null | grep -o 'data-cuts="[^"]*"' | head -1 | sed 's/data-cuts="//;s/"$//;s/&quot;//g')
  T=$(python3 -I -c "
import json,sys
c=[x for x in json.loads('$CUTS' or '[]') if x>0.4]
print(','.join(f'{max(0.05,t-0.1):.2f},{t+0.1:.2f}' for t in c))")
  cp ch$K.html index.html; mkdir -p work/hfcut$K; rm -f work/hfcut$K/*.png
  HYPERFRAMES_NO_TELEMETRY=1 npx --yes hyperframes@0.8.162 snapshot -o work/hfcut$K --at "$T" --no-end --keep --describe false . >/dev/null 2>&1
  python3 -I sheet.py work/hfcut$K 4 >/dev/null 2>&1
  echo "ch$K cuts=$(echo $T | tr ',' '\n' | wc -l) $((SECONDS-S))s"
done; echo CUTSDONE
