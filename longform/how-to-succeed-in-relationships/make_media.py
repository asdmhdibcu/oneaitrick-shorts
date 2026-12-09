"""Conform every real asset from Asad's packs into assets/m/ and write assets/media.js.

Usage: python3 -I make_media.py PACKROOT
PACKROOT holds images/, broll1/, broll2/ and stage2/ as unzipped from the four packs.
Videos: 1920x1080, 30 fps, H.264 yuv420p, keyframe every 15 frames (seek-friendly), no audio. Only the windows listed in
CUTS are kept (burned-in subtitles in the NOWNESS clip, a TV showing a real cleric in the family clip, and the episode
clips' own segments are left out). Stills are copied as high-quality JPEG/PNG.
"""
import json
import os
import subprocess
import sys

ROOT = sys.argv[1]
OUT = "assets/m"
os.makedirs(OUT, exist_ok=True)
SHARP = "scale=1920:1080:flags=lanczos,unsharp=5:5:0.45:5:5:0.0"
ENC = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-r", "30", "-g", "15", "-movflags", "+faststart"]

# id: (source, [start, end] or None, filter)
VIDS = {
    "V_CROWD": ("broll1/broll/city-crowds-walking.mp4", None, "scale=1920:1080:flags=lanczos"),
    "V_RIYADH": ("broll1/broll/riyadh-wadi-hanifah.mp4", None, SHARP),
    "V_JEDDAH": ("broll1/broll/jeddah-fountain-portrait.mp4", None,
                 "split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=40:2,eq=brightness=-0.12[bg];"
                 "[b]scale=-2:1080:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0"),
    "V_COFFEE": ("broll1/broll/arabic-coffee-pour.mp4", None,
                 "split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=40:2,eq=brightness=-0.18[bg];"
                 "[b]scale=900:900:flags=lanczos,unsharp=5:5:0.5[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2"),
    "V_FAMILY_KIDS": ("broll2/broll/family-meal-together.mp4", [2.0, 7.9], SHARP),
    "V_FAMILY_COOK": ("broll2/broll/family-meal-together.mp4", [14.0, 19.9], SHARP),
    "V_FAMILY_ARRIVE": ("broll2/broll/family-meal-together.mp4", [33.6, 37.6], SHARP),
    "V_BENCH": ("broll2/broll/alone-among-people.mp4", [6.0, 11.4], SHARP),
    "V_BENCH_FACE": ("broll2/broll/alone-among-people.mp4", [12.0, 16.8], SHARP),
    "V_TALK": ("broll2/broll/people-in-conversation.mp4", None, SHARP),
    "C_0614": ("stage2/stage2/episode-clips/clip-0614-suffering.mp4", None, SHARP),
    "C_3333": ("stage2/stage2/episode-clips/clip-3333.mp4", None, SHARP),
    "C_23229": ("stage2/stage2/episode-clips/clip-23229.mp4", None, SHARP),
}
STILLS = {
    "S_GUEST": "images/images/episode-cover-guest-yasser.jpg",
    "S_HOST": "images/images/host-abdulrahman-abumalih.jpg",
    "S_SHOW": "images/images/fnjan-show-cover.jpg",
    "S_THUMB": "images/images/episode-thumbnail-youtube.jpg",
}
only = sys.argv[2:]
MED = {}
for vid, (src, win, vf) in VIDS.items():
    dst = f"{OUT}/{vid}.mp4"
    if (not only or vid in only) and not os.path.exists(dst):
        cmd = ["ffmpeg", "-v", "error", "-y"]
        if win:
            cmd += ["-ss", str(win[0]), "-to", str(win[1])]
        cmd += ["-i", os.path.join(ROOT, src)]
        cmd += (["-filter_complex", vf] if ";" in vf else ["-vf", vf]) + ENC + [dst]
        subprocess.run(cmd, check=True)
        print("made", dst)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst]).decode())
    MED[vid] = {"src": f"assets/m/{vid}.mp4", "v": 1, "d": round(d, 2)}
for sid, src in STILLS.items():
    dst = f"{OUT}/{sid}.jpg"
    if not os.path.exists(dst):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(ROOT, src), "-q:v", "2", dst], check=True)
    MED[sid] = {"src": f"assets/m/{sid}.jpg"}
for f in sorted(os.listdir(OUT)):
    if f.startswith("PR_") and f.endswith(".png"):
        MED[f[:-4]] = {"src": f"assets/m/{f}"}
open("assets/media.js", "w").write("window.MEDIA=" + json.dumps(MED) + ";")
print(json.dumps({k: v.get("d") for k, v in MED.items()}))
