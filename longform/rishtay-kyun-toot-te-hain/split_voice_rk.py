"""Split Asad's one-file voice download back into assets/audio/TNN.wav, exactly by sample.
Usage: python3 -I split_voice_rk.py rishtay-voice-T01-T29-all-blocks.flac   (offsets: build/voice_joined_manifest.json)"""
import json, os, subprocess, sys
M = json.load(open("build/voice_joined_manifest.json")); src = sys.argv[1]; sr = M["sample_rate"]
os.makedirs("assets/audio", exist_ok=True)
n = int(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "a:0", "-count_packets", "-show_entries", "stream=duration_ts", "-of", "csv=p=0", src]).decode().strip() or 0)
if n and abs(n - M["total_samples"]) > 2: sys.exit(f"length {n} != manifest {M['total_samples']}: not the joined file")
for b, o in M["blocks"].items():
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", f"atrim=start_sample={o['start']}:end_sample={o['start'] + o['samples']},asetpts=PTS-STARTPTS", "-ac", "1", "-ar", str(sr), "-c:a", "pcm_s16le", f"assets/audio/{b}.wav"], check=True)
    print(b, round(o["samples"] / sr, 2), "s")
