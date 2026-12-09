#!/bin/bash
# Usage: ./snapch.sh K [step] [times]  -> work/hfsnapK/sheet.png
K=$1; STEP=${2:-2.8}; TIMES=$3
cd "$(dirname "$0")"
DUR=$(python3 -I -c "import json;print([c['dur'] for c in json.load(open('work/chapters.json')) if c['ch']==int('$K')][0])")
[ -z "$TIMES" ] && TIMES=$(python3 -I -c "
d=$DUR;s=$STEP;t=0.8;o=[]
while t<d-0.2: o.append(round(t,2)); t+=s
print(','.join(map(str,o)))")
export HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
cp ch$K.html index.html
mkdir -p work/hfsnap$K; rm -f work/hfsnap$K/*.png
HYPERFRAMES_NO_TELEMETRY=1 npx --yes hyperframes@0.8.162 snapshot -o work/hfsnap$K --at "$TIMES" --no-end --keep --describe false . >/dev/null 2>&1
python3 -I sheet.py work/hfsnap$K 3
