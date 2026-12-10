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
VIDS = {  # id: (file, [start, end], tag, speed, crop) -- stage-2 pack, all ILLUSTRATIVE; long beats (6-12 s)
    "V_WED_A": ("pakistani-marriage-culture.mp4", [0.0, 12.0], "ILLUSTRATIVE"),
    "V_WED_B": ("pakistani-marriage-culture.mp4", [12.0, 24.0], "ILLUSTRATIVE"),
    "V_WED_C": ("pakistani-marriage-culture.mp4", [24.0, 31.8], "ILLUSTRATIVE"),
    "V_HANDS_A": ("couple-holding-hands.mp4", [0.0, 12.5], "ILLUSTRATIVE"),
    "V_HANDS_B": ("couple-holding-hands.mp4", [12.5, 25.0], "ILLUSTRATIVE"),
    # the family clip shows a TV at about 8.5-12.5 s: never used
    "V_FAM_A": ("family-meal-together.mp4", [0.2, 8.4], "ILLUSTRATIVE"),
    "V_FAM_B": ("family-meal-together.mp4", [12.6, 26.0], "ILLUSTRATIVE"),
    "V_FAM_C": ("family-meal-together.mp4", [26.5, 39.8], "ILLUSTRATIVE"),
    # one speaker for 50 s: three framings (wide, face, hands) so it never reads as the same shot
    "V_TALK_W": ("people-in-conversation.mp4", [0.0, 16.0], "ILLUSTRATIVE"),
    "V_TALK_F": ("people-in-conversation.mp4", [16.0, 32.0], "ILLUSTRATIVE", 1.0, "crop=iw/1.5:ih/1.5:iw*0.1:ih*0.04"),
    "V_TALK_H": ("people-in-conversation.mp4", [32.0, 48.0], "ILLUSTRATIVE", 1.0, "crop=iw/1.7:ih/1.7:iw*0.3:ih*0.38"),
    # burned-in subtitles start at about 14.5 s: only the clean opening is used
    "V_ALONE_A": ("alone-among-people.mp4", [0.0, 7.2], "ILLUSTRATIVE", 0.85),
    "V_ALONE_B": ("alone-among-people.mp4", [7.2, 14.2], "ILLUSTRATIVE", 0.85),
    # second uses get their own moment and framing (mirrored, re-cropped), so no shot repeats on screen
    "V_TALK_W2": ("people-in-conversation.mp4", [32.0, 48.0], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.12:ih/1.12"),
    "V_TALK_F2": ("people-in-conversation.mp4", [0.0, 16.0], "ILLUSTRATIVE", 1.0, "crop=iw/1.5:ih/1.5:iw*0.1:ih*0.04"),
    "V_TALK_F3": ("people-in-conversation.mp4", [32.0, 48.0], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.5:ih/1.5:iw*0.4:ih*0.04"),
    "V_TALK_W3": ("people-in-conversation.mp4", [16.0, 32.0], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.06:ih/1.06"),
    "V_TALK_H2": ("people-in-conversation.mp4", [0.0, 16.0], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.7:ih/1.7:iw*0.11:ih*0.38"),
    "V_HANDS_D": ("couple-holding-hands.mp4", [15.0, 25.0], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.15:ih/1.15"),
    "V_HANDS_E": ("couple-holding-hands.mp4", [0.0, 12.5], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.3:ih/1.3"),
    "V_WED_D": ("pakistani-marriage-culture.mp4", [18.0, 30.0], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.2:ih/1.2"),
    "V_FAM_D": ("family-meal-together.mp4", [26.5, 39.8], "ILLUSTRATIVE", 1.0, "hflip,crop=iw/1.2:ih/1.2"),
    "V_ALONE_C": ("alone-among-people.mp4", [0.0, 7.2], "ILLUSTRATIVE", 0.85, "hflip,crop=iw/1.2:ih/1.2"),
    "V_ALONE_D": ("alone-among-people.mp4", [7.2, 14.2], "ILLUSTRATIVE", 0.85, "hflip,crop=iw/1.2:ih/1.2"),
}
MED = {}


def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).decode())


for vid, (src, win, tag, *sp) in VIDS.items():
    dst = f"{OUT}/{vid}.mp4"
    if not os.path.exists(dst):
        vf = (sp[1] + "," if len(sp) > 1 else "") + FIT + (f",setpts=PTS/{sp[0]}" if sp and sp[0] != 1.0 else "")   # a short window plays a little slower (0.8-0.85x) to hold its shot
        cmd = ["ffmpeg", "-v", "error", "-y"] + (["-ss", str(win[0]), "-to", str(win[1])] if win else []) + ["-i", PACK + src, "-vf", vf] + ENC + [dst]
        subprocess.run(cmd, check=True); print("made", dst)
    MED[vid] = {"src": dst, "v": 1, "d": round(dur(dst), 2), "tag": tag, "credit": src}
for t in sorted(os.listdir(TAKES)):
    if t.endswith(".mp4"):
        room = t.startswith("RM_"); n = t[:-4] if room else "CUP_" + t[:-4]; dst = f"{OUT}/{n}.mp4"
        shutil.copy(TAKES + t, dst); MED[n] = {"src": dst, "v": 1, "d": round(dur(dst), 2), "kind": "room3d" if room else "cup3d"}
if os.path.exists("/home/claude/rk3d/mt_hook.mp4"):
    shutil.copy("/home/claude/rk3d/mt_hook.mp4", f"{OUT}/CUP_HOOK.mp4"); MED["CUP_HOOK"] = {"src": f"{OUT}/CUP_HOOK.mp4", "v": 1, "d": 32.5, "kind": "cup3d"}
for f in sorted(os.listdir("assets/plates")) if os.path.isdir("assets/plates") else []:
    MED["S_" + f.split(".")[0].upper()] = {"src": "assets/plates/" + f}
# blurred copies for the designed beats that sit on a blurred moving picture (K.back): blurring in the browser on every
# frame tripled the render time; a pre-blurred clip costs nothing at render time
BLUR = ["CUP_HOOK", "CUP_RECAP", "CUP_CM0", "CUP_CM1", "CUP_CM2", "CUP_CM3", "CUP_CM5", "CUP_CM6", "RM_PHONE", "RM_QUIET", "RM_HOME",
        "V_TALK_W", "V_TALK_H", "V_TALK_H2", "V_TALK_W3", "V_HANDS_B"]
for k in BLUR:
    if k not in MED: continue
    dst = f"{OUT}/{k}_BL.mp4"
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(MED[k]["src"]):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", MED[k]["src"], "-vf", "scale=640:360,gblur=sigma=5,scale=1920:1080:flags=bicubic,format=yuv420p",
                        "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-r", "30", "-g", "15", "-movflags", "+faststart", dst], check=True)
    MED[k + "_BL"] = dict(MED[k], src=dst, blurred=1)
open("assets/media.js", "w").write("window.MEDIA=" + json.dumps(MED, indent=0) + ";\n")
PR = {}
SRC = {"P_LAHORE_KHULA": "LAHORE", "P_RWP_SULAH": "RWP_SULAH", "P_RWP_SOCIAL": "RWP_SOCIAL", "P3_PSSR": "P3", "P4_PUBMED": "P4", "P5_UMT": "P5",
       "P6_TRIBUNE": "P6", "P7_PU2026": "P7", "P8_PJPR": "P8", "P9_THENEWS": "P9", "P10_MFLO": "P10"}
for f, k in SRC.items():
    j = json.load(open(f"assets/pages/{f}.json")); PR[k] = {"src": f"assets/pages/{f}.png", "w": j["w"], "h": j["h"], "hl": j["hl"]}
open("assets/illus/house_layers.js", "w").write("window.HOUSE_SVG=" + json.dumps(open("assets/illus/house_layers.svg").read()) + ";\n")
open("assets/proofs.js", "w").write("window.PROOFS=" + json.dumps(PR) + ";\n")
print(len(MED), "media,", len(PR), "captures:", ", ".join(sorted(MED)))
