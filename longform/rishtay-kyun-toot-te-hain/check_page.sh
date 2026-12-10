#!/bin/bash
# HyperFrames check for one page (the project keeps several pages; check wants one root index.html).
# Usage: ./check_page.sh PAGE "t1,t2,..."   -> work/check_PAGE.txt
cd "$(dirname "$0")"
P=$1; D=work/check_$P; rm -rf $D; mkdir -p $D
for x in assets scenes hyperframes.json package.json; do ln -s ../../$x $D/$x; done
cp $P.html $D/index.html
export HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
timeout 600 npx --yes hyperframes@0.8.162 check $D ${2:+--at $2} --no-contrast --caption-zone "x0=0;y0=.82;x1=1;y1=1" > work/check_$P.txt 2>&1
echo "exit $?"; grep -E "✗|⚠|error\(s\)|issues across|Check (passed|failed)" work/check_$P.txt | head -30
