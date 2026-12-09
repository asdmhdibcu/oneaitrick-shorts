"""The Hidden Third: check the v2 sound levels on the stems as they sit in the mix.
Renders the processed voice, the ducked score and the SFX bus with the same graph as tools/mix.py, reads each one's
momentary loudness (EBU R128, 400 ms, every 100 ms) and reports:
  score under speech  = median(voice M - score M) where the voice is talking  (target 18-20 dB)
  score in pauses     = median score M rise in pauses vs. under speech         (the flare)
  SFX under voice     = median(voice M - SFX M) at SFX hits while the voice talks (target 12-14 dB)
Usage: python3 -I measure_levels.py MUSIC_GAIN SFX_GAIN LENGTH
"""
import re
import subprocess
import sys

import numpy as np

mg, sg, L = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3])
SC = "threshold=0.03:ratio=2.5:attack=20:release=800"
VOICE = ("[0:a]aresample=48000,aformat=channel_layouts=mono,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,"
         "equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=2.5,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,"
         f"aformat=channel_layouts=stereo,apad=whole_dur={L},asplit=2[v][vsc];")
GRAPHS = {
    "voice": VOICE + "[vsc]anullsink;[v]anull[o]",
    "score": VOICE + "[v]anullsink;" + f"[1:a]aresample=48000,aformat=channel_layouts=stereo,volume={mg}[m];[m][vsc]sidechaincompress={SC}[o]",
    "sfx": f"[2:a]aresample=48000,aformat=channel_layouts=stereo,volume={sg},apad=whole_dur={L}[o]",
}


def momentary(name):
    g = GRAPHS[name] + ";[o]atrim=0:%s,ebur128=metadata=1,ametadata=print:key=lavfi.r128.M:file=-" % L
    r = subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-i", "work/voice.wav", "-i", "work/music.wav", "-i", "work/sfx.wav",
                        "-filter_complex", g, "-f", "null", "-"], capture_output=True, text=True)
    return np.array([float(x) for x in re.findall(r"lavfi\.r128\.M=(-?[\d.]+)", (r.stdout + r.stderr).replace("-inf", "-120"))])


v, m, s = momentary("voice"), momentary("score"), momentary("sfx")
n = min(len(v), len(m), len(s)); v, m, s = v[:n], m[:n], s[:n]
talk = v > -26
pause = v < -45
d_score = np.median(v[talk] - m[talk])
flare = np.median(m[pause]) - np.median(m[talk])
hits = talk & (s > np.percentile(s[s > -70], 70))
d_sfx = np.median(v[hits] - s[hits])
print(f"score under speech: {d_score:.1f} dB   score flare in pauses: +{flare:.1f} dB   SFX under voice at hits: {d_sfx:.1f} dB")
