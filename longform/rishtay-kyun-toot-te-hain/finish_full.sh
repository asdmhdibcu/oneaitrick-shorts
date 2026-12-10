#!/bin/bash
# Full video: prep -> cuts + static video tags -> prep -> check -> render each page -> soundtrack -> concat + mux ->
# delivery copies -> SRTs -> levels. Usage: ./finish_full.sh [render]   (without "render": everything but the render)
set -e
cd "$(dirname "$0")"
python3 -I make_media_rk.py > /dev/null
python3 -I prep_full.py > /dev/null && python3 -I static_media_rk.py && python3 -I prep_full.py
export HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
if [ "$1" = "render" ]; then
  for P in c0 c1 c2 c3 c4 c5 c6; do
    echo "=== $P $(date +%T)"; S=$SECONDS
    npx --yes hyperframes@0.8.162 render . -c $P.html -o renders/$P.mp4 -f 30 -q high -w 2 --quiet > work/render_$P.log 2>&1
    echo "=== $P done $((SECONDS-S)) s"
  done
fi
python3 -I soundtrack_full.py
printf "file '%s'\n" "$PWD"/renders/c?.mp4 > work/concat.txt
ffmpeg -v error -y -f concat -safe 0 -i work/concat.txt -i work/full_mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest work/master.mp4
ffmpeg -v error -y -i work/master.mp4 -c:v libx264 -preset veryfast -crf 19 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -movflags +faststart -c:a copy work/rishtay-kyun-toot-te-hain-1080p.mp4
ffmpeg -v error -y -i work/master.mp4 -vf scale=1280:720:flags=lanczos -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k work/rishtay-kyun-toot-te-hain-phone.mp4
for f in work/master.mp4 work/rishtay-kyun-toot-te-hain-1080p.mp4; do
  echo "== $f"; ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames -show_entries format=duration,size -of compact "$f"
  ffmpeg -hide_banner -i "$f" -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
done
python3 -I make_srt_rk.py work/rishtay-kyun-toot-te-hain
echo FINISHED
