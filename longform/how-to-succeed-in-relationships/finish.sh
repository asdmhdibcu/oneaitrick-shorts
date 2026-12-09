#!/bin/bash
# After ./render_all.sh: soundtrack on the rendered lengths, concat + mux, measure, delivery copies, SRTs, coverage.
# Usage: ./finish.sh   -> work/master.mp4, work/how-to-succeed-in-relationships-1080p.mp4, work/...-phone.mp4, work/*.srt
set -e
cd "$(dirname "$0")"
python3 -I dump_sfx.py > /dev/null
HT_MG=${HT_MG:-0.55} HT_SG=${HT_SG:-0.40} python3 -I make_soundtrack.py | tail -3
T=$(python3 -I -c "import json;c=json.load(open('work/chapters_rendered.json'));print(round(c[-1]['start']+c[-1]['dur'],3))")
python3 -I measure_levels.py ${HT_MG:-0.55} ${HT_SG:-0.40} $T
printf "file '%s'\n" "$PWD"/renders/ch0*.mp4 > work/concat.txt
ffmpeg -v error -y -f concat -safe 0 -i work/concat.txt -i work/mix_tp.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest work/master.mp4
# delivery: 1080p master that fits a chat upload, and a 720p phone copy (audio copied: same loudness)
ffmpeg -v error -y -i work/master.mp4 -c:v libx264 -preset veryfast -crf 19 -maxrate 4.8M -bufsize 9.6M -pix_fmt yuv420p -movflags +faststart -c:a copy work/how-to-succeed-in-relationships-1080p.mp4
ffmpeg -v error -y -i work/master.mp4 -vf scale=1280:720:flags=lanczos -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k work/how-to-succeed-in-relationships-phone.mp4
for f in work/master.mp4 work/how-to-succeed-in-relationships-1080p.mp4; do
  echo "== $f"; ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames -show_entries format=duration,size -of compact "$f"
  ffmpeg -hide_banner -i "$f" -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
done
python3 -I make_srt.py work/how-to-succeed-in-relationships.en.srt
for l in es pt hi id; do python3 -I make_srt_tr.py $l work/how-to-succeed-in-relationships.$l.srt; done
python3 -I make_coverage.py && python3 -I make_pictures.py
echo FINISHED
