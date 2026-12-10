"""Conform every picture the pages use into assets/m/ and write assets/media.js + assets/proofs.js.

Usage: python3 -I make_media_rk.py
B-roll (stage-2 pack, all ILLUSTRATIVE): 1920x1080, 30 fps, H.264, keyframe every 15 frames, no audio; only the windows
listed are kept (the NOWNESS clip has burned-in subtitles and the family clip a TV outside these windows).
3D takes (styleframes/render_seq.py via /home/claude/rk3d/takes.py) and plates are copied in. Page captures come from
assets/pages/ (stitched from the pack's real captures; not committed).
"""
import json
import os
import shutil
import subprocess

PACK = "/home/claude/inbox/stage2/stage2-lean/broll/"
TAKES = "/home/claude/rk3d/takes/"
OUT = "assets/m"
os.makedirs(OUT, exist_ok=True)
FIT = "scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,unsharp=5:5:0.4:5:5:0.0"
ENC = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-r", "30", "-g", "15", "-movflags", "+faststart"]
VIDS = {  # id: (file, [start, end] or None, tag shown on screen)
    "V_WEDDING": ("pakistani-marriage-culture.mp4", [2.0, 14.0], "ILLUSTRATIVE"),
    "V_HANDS": ("couple-holding-hands.mp4", [0.0, 12.0], "ILLUSTRATIVE"),
    "V_FAMILY_A": ("family-meal-together.mp4", [2.0, 7.9], "ILLUSTRATIVE", 0.8),
    "V_FAMILY_B": ("family-meal-together.mp4", [14.0, 19.9], "ILLUSTRATIVE", 0.8),
    "V_TALK": ("people-in-conversation.mp4", [4.0, 20.0], "ILLUSTRATIVE"),
    # burned-in subtitles start at about 14.5 s: only the clean opening is used
    "V_ALONE_A": ("alone-among-people.mp4", [0.0, 7.2], "ILLUSTRATIVE", 0.85),
    "V_ALONE_B": ("alone-among-people.mp4", [7.2, 14.2], "ILLUSTRATIVE", 0.85),
}
MED = {}


def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).decode())


for vid, (src, win, tag, *sp) in VIDS.items():
    dst = f"{OUT}/{vid}.mp4"
    if not os.path.exists(dst):
        vf = FIT + (f",setpts=PTS/{sp[0]}" if sp else "")   # a short window plays a little slower (0.8-0.85x) to hold its shot
        cmd = ["ffmpeg", "-v", "error", "-y"] + (["-ss", str(win[0]), "-to", str(win[1])] if win else []) + ["-i", PACK + src, "-vf", vf] + ENC + [dst]
        subprocess.run(cmd, check=True); print("made", dst)
    MED[vid] = {"src": dst, "v": 1, "d": round(dur(dst), 2), "tag": tag, "credit": src}
for t in sorted(os.listdir(TAKES)):
    if t.endswith(".mp4"):
        n = "CUP_" + t[:-4]; dst = f"{OUT}/{n}.mp4"
        shutil.copy(TAKES + t, dst); MED[n] = {"src": dst, "v": 1, "d": round(dur(dst), 2), "kind": "cup3d"}
if os.path.exists("/home/claude/rk3d/mt_hook.mp4"):
    shutil.copy("/home/claude/rk3d/mt_hook.mp4", f"{OUT}/CUP_HOOK.mp4"); MED["CUP_HOOK"] = {"src": f"{OUT}/CUP_HOOK.mp4", "v": 1, "d": 32.5, "kind": "cup3d"}
for f in sorted(os.listdir("assets/plates")) if os.path.isdir("assets/plates") else []:
    MED["S_" + f.split(".")[0].upper()] = {"src": "assets/plates/" + f}
open("assets/media.js", "w").write("window.MEDIA=" + json.dumps(MED, indent=0) + ";\n")
PR = {}
SRC = {"P_LAHORE_KHULA": "LAHORE", "P_RWP_SULAH": "RWP_SULAH", "P_RWP_SOCIAL": "RWP_SOCIAL"}
for f, k in SRC.items():
    j = json.load(open(f"assets/pages/{f}.json")); PR[k] = {"src": f"assets/pages/{f}.png", "w": j["w"], "h": j["h"], "hl": j["hl"]}
open("assets/proofs.js", "w").write("window.PROOFS=" + json.dumps(PR) + ";\n")
print(len(MED), "media,", len(PR), "captures:", ", ".join(sorted(MED)))
