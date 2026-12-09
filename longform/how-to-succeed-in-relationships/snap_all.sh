#!/bin/bash
cd "$(dirname "$0")"
for K in 00 01 02 03 04 05 06 07 08 09; do S=$SECONDS; ./snapch.sh $K 3.0 >/dev/null 2>&1; echo "ch$K $(ls work/hfsnap$K/*.png 2>/dev/null | wc -l) frames $((SECONDS-S))s"; done; echo SNAPDONE
