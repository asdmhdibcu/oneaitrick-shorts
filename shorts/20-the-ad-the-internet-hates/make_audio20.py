"""Short #20 audio: the original festive score (make_score20.py), our synth hits (tools/make_sfx.py), a sound pass from
the sound-effects skill's CC0 library, one silence before "They weren't real either", and the mix with the creator's
voice at -14 LUFS with the deep duck (tools/mix.py ... deep) -> assets/mix.wav. Every effect in the picture has its sound
on the same frame (MATERIAL.md, Sound column). Writes sfx.json and cc0.json (committed) and work/*.wav.
Usage: python3 make_audio20.py
"""
import json
import os
import subprocess

import numpy as np
from scipy.io import wavfile

import edl20 as K

T = "../../tools/"
LIB = "../../.claude/skills/sound-effects/sfx/"
SR = 48000
DUR = K.DUR
ws = K.ws


def run(cmd):
    print(" ".join(cmd), flush=True)
    subprocess.run(cmd, check=True)


os.makedirs("work", exist_ok=True)
run(["python3", "make_score20.py", "work/music.wav"])

ev = []
E = lambda kind, t, **kw: ev.append(dict({"type": kind, "t": round(t, 3)}, **kw))  # noqa: E731


def odo(t0, t1, n, g=0.55):
    """odometer ticks slowing to a stop"""
    for k in range(n):
        E("tick", t0 + (t1 - t0) * (1 - (1 - k / n) ** 1.8), g=g)


# 0-5.8: frame one, the headlines, the slow-motion ramp, the test card
E("sub", 0.0, g=1.0)
for i, tt in enumerate((0.4, 0.9, 1.4)):
    E("pop", tt, pitch=1.15 + 0.1 * i, g=0.7)
E("whoosh", K.t_but - 0.05, rise=0.12, fall=0.35, g=0.45)                      # zoom punch into the slow motion
E("pop", 3.68, pitch=0.9, g=0.6)                                                # the test card rises
odo(3.75, 4.55, 9)
E("ding", ws("LIKED"), base=1568, g=0.45)
# 5.8-12.4: 1995, the match cut into AI
E("whoosh", K.t_its - 0.12, rise=0.1, fall=0.3, g=0.6)
E("shimmer", K.t_its + 0.4, g=0.35)
E("glitch", K.t_since - 0.06, dur=0.3, g=0.7)
for tt in (10.5, 11.0, 11.5):
    E("tick", tt, g=1.1)
# 12.4-15.4: people plan it, AI makes the shots
E("whoosh", K.t_plan - 0.1, rise=0.15, fall=0.25, g=0.35)
# 15.4-21.7: SOULLESS, the boss's quote
E("whoosh", K.t_online - 0.12, rise=0.1, fall=0.3, g=0.5)
E("boom", ws("SOULLESS."), g=0.45)
E("whoosh", K.t_boss - 0.1, rise=0.2, fall=0.25, g=0.3)
E("boom", ws("EVER."), g=0.35); E("pop", ws("EVER."), pitch=0.85, g=0.7)
# 21.7-36.2: the weird part, the test: 300 dots, 5.7 stars, the bars
E("tick", K.t_weird + 0.85, g=1.0)
E("whoosh", K.t_an - 0.1, rise=0.12, fall=0.3, g=0.45)
for k in range(24):                                                             # dots fill: pips speeding up
    E("pop", 23.5 + 3.1 * (k / 24) ** 0.75, pitch=1.4 + 0.02 * k, g=0.22)
E("whoosh", ws("It", 1, 27.0) - 0.1, rise=0.1, fall=0.25, g=0.3)
odo(27.6, 28.45, 12)
E("ding", 28.5, base=1760, g=0.4)
E("pop", ws("possible") + 0.1, pitch=1.2, g=0.6)                                # the 5.9 tick
E("swell", ws("About") - 0.1, dur=0.9, g=0.35)                                  # HAPPY grows
E("pop", ws("HAPPY."), pitch=1.1, g=0.7)
E("pop", ws("That's") + 0.1, pitch=0.8, g=0.5); E("pop", ws("double") - 0.05, pitch=1.0, g=0.6)
# 36.2-42.8: Tindall
E("whoosh", K.t_andrew - 0.1, rise=0.12, fall=0.3, g=0.35)
E("glitch", ws("WEEK...") - 0.02, dur=0.22, g=0.5); E("boom", ws("WEEK..."), g=0.5)
E("pop", ws("wrong."), pitch=1.3, g=0.8); E("ding", ws("wrong.") + 0.05, base=1320, g=0.45)
# 42.8-46.4: the 1995 trucks, the freeze, the one silence
E("whoosh", K.t_real - 0.12, rise=0.1, fall=0.3, g=0.55)
# 46.4-51.9: the fairy lights, 3 props, 30,000 bulbs
for k in range(9):
    E("pop", K.t_1995 + 0.02 + 0.13 * k, pitch=1.6 + 0.05 * k, g=0.35)
E("shimmer", K.t_1995 + 0.6, g=0.45)
E("boom", ws("PROPS..."), g=0.4)
odo(ws("plus") + 0.1, ws("plus") + 1.4, 14, g=0.45)
E("shimmer", 50.7, g=0.5)
# 51.9-55.9: the snowy street, Enjoy Joy
E("boom", K.t_xmas, g=0.5); E("rumble", K.t_xmas, dur=1.2, g=0.25)
E("whoosh", K.t_us - 0.12, rise=0.1, fall=0.3, g=0.55)
E("pop", ws("REAL", 1, 54), pitch=1.25, g=0.8)
# 55.9-59.4: the TV in the UK
E("whoosh", K.t_aitr - 0.1, rise=0.2, fall=0.25, g=0.3)
# 59.4-66.0: the catch, WHY
E("boom", K.t_catch, g=0.6); E("whoosh", K.t_catch - 0.08, rise=0.08, fall=0.2, g=0.4)
for i, p in enumerate((1.0, 0.85, 0.7)):
    E("pop", 60.6 + 0.35 * i, pitch=p, g=0.5)                                   # the bars fall short
E("pop", ws("LESS"), pitch=0.75, g=0.75)
E("whoosh", K.t_why - 0.12, rise=0.1, fall=0.3, g=0.45)
E("boom", ws("WHY"), g=0.5)
# 66.0-73.3: the question, real or AI
E("whoosh", K.t_so - 0.15, rise=0.25, fall=0.3, g=0.25)
E("glitch", K.t_realtr - 0.05, dur=0.2, g=0.45)
# 73.3-end: the hidden word, the end card, the loop
E("whoosh", K.t_word - 0.12, rise=0.1, fall=0.3, g=0.45)
E("pop", ws("Spotted") + 0.1, pitch=1.3, g=1.0); E("tick", ws("Comment"), g=1.3)
E("swell", K.t_follow - 0.5, dur=0.55, g=0.3); E("shimmer", K.t_follow, g=0.35); E("boom", K.t_follow, g=0.2)
E("pop", K.t_follow + 0.85, pitch=1.2)
E("whoosh", ws("Because") - 0.15, rise=0.15, fall=0.2, g=0.3)
E("swell", DUR - 0.9, dur=0.9, g=0.35)                                          # into frame one's sub hit
ev.sort(key=lambda e: e["t"])
json.dump({"length": DUR, "events": ev}, open("sfx.json", "w"), indent=0)
run(["python3", T + "make_sfx.py", "sfx.json", "work/sfx.wav"])

# ---------------------------------------------------------------- the CC0 sound pass (sound-effects skill library)
CC0 = [  # (file in the library, time, gain, longest seconds)
    ("impact/kenney-sci-lowfrequency-explosion-000.ogg", 0.0, 0.35, 1.2),                     # the braam under the open
    ("ding/fs-571513-soft-notifications-bell-ding-d.ogg", 0.4, 0.3, 0.6),                     # headline 1
    ("ui-blip/kenney-digital-twotone1.ogg", 0.9, 0.3, 0.5),                                   # headline 2
    ("ding/fs-634690-lil-pip.ogg", 1.4, 0.35, 0.5),                                           # headline 3
    ("glitch/fs-339521-vhs-rewind-forward-and-eject.ogg", K.t_but - 0.03, 0.25, 0.55),        # tape slows: the speed ramp
    ("click/kenney-interface-click-001.ogg", 3.68, 0.5, 0.4),                                 # the test card
    ("ding/kenney-interface-confirmation-001.ogg", ws("LIKED"), 0.35, 1.0),                   # LIKED
    ("transition/fs-683096-woosh.ogg", K.t_its - 0.15, 0.45, 0.8),                            # whip to 1995
    ("typing/fs-416777-digital-typing-wav.ogg", ws('"Holidays') - 0.02, 0.45, 1.1),          # HOLIDAYS ARE COMING types on
    ("glitch/kenney-interface-glitch-002.ogg", K.t_since - 0.05, 0.5, 0.5),                   # the glitch match cut
    ("transition/fs-702773-swipe-wav.ogg", K.t_plan - 0.05, 0.35, 0.8),                       # the split wipes up
] + [("click/kenney-interface-select-00%d.ogg" % (1 + k % 3), 13.8 + 0.14 * k, 0.4, 0.3) for k in range(6)] + [   # six shutters
    ("transition/kenney-interface-scroll-001.ogg", K.t_online + 0.25, 0.5, 0.5),              # scrolling headlines
    ("transition/kenney-interface-scroll-002.ogg", K.t_online + 1.0, 0.45, 0.5),
    ("impact/kenney-impact-impactsoft-heavy-000.ogg", ws("SOULLESS."), 0.45, 1.0),            # SOULLESS
    ("transition/fs-702773-swipe-wav.ogg", K.t_boss + 0.05, 0.35, 0.8),                       # the quote card turns in
    ("impact/kenney-impact-impactpunch-heavy-000.ogg", ws("EVER."), 0.4, 0.9),                # stamp: EVER
    ("riser/fs-174363-rewind.ogg", K.t_weird - 0.05, 0.5, 0.9),                               # record scratch: the weird part
    ("transition/fs-786514-swoosh-v2.ogg", K.t_an - 0.15, 0.3, 0.9),                          # zoom-through to the test
    ("ding/kenney-interface-glass-001.ogg", 28.5, 0.3, 0.9),                                  # 5.7 settles
    ("riser/kenney-digital-powerup1.ogg", ws("About") - 0.05, 0.25, 0.8),                     # HAPPY grows
    ("click/kenney-interface-toggle-001.ogg", ws("double") - 0.05, 0.45, 0.4),                # x2 snaps on
    ("transition/fs-850347-swipe-various.ogg", K.t_andrew - 0.05, 0.35, 0.7),                 # page turn: Tindall
    ("impact/kenney-impact-impactpunch-heavy-001.ogg", ws("WEEK..."), 0.4, 0.9),              # the red X
    ("pop/kenney-interface-pluck-001.ogg", ws("wrong."), 0.5, 0.6),                           # the check
    ("transition/fs-683101-quick-woosh.ogg" if os.path.exists(LIB + "transition/fs-683101-quick-woosh.ogg") else "whoosh/fs-683101-quick-woosh.ogg",
     K.t_real - 0.12, 0.45, 0.6),                                                             # whip back to 1995
    ("impact/kenney-impact-impactsoft-heavy-001.ogg", K.t_1995, 0.4, 1.0),                    # out of the silence
    ("impact/kenney-impact-impactsoft-heavy-000.ogg", ws("PROPS..."), 0.35, 1.0),             # 3 PROPS
    ("ambience/fs-329533-room-tone-in-an-apartment-livi.ogg", K.t_xmas, 0.5, K.t_us - K.t_xmas + 0.2),   # the quiet street
    ("transition/fs-683096-woosh.ogg", K.t_us - 0.15, 0.45, 0.8),                             # whip to Enjoy Joy
    ("click/kenney-interface-toggle-002.ogg", K.t_aitr + 0.05, 0.5, 0.4),                     # the TV clicks on
    ("ding/fs-634690-lil-pip.ogg", ws("Still"), 0.3, 0.5),                                    # UK chip
    ("impact/fs-222517-dramatic-hit.ogg", K.t_catch, 0.3, 1.6),                               # THE CATCH
    ("transition/kenney-interface-scroll-001.ogg", K.t_why + 0.2, 0.45, 0.5),                 # scrolling the news
    ("impact/kenney-impact-impactpunch-heavy-000.ogg", ws("WHY"), 0.4, 0.9),                  # stamp: WHY?
    ("ambience/fs-329569-roomtone-bedroom-yew.ogg", K.t_so, 0.45, K.t_realtr - K.t_so),       # the room, quiet
    ("click/kenney-interface-select-001.ogg", ws("trucks...", 1, 70.9), 0.55, 0.4),     # poll: REAL
    ("click/kenney-interface-select-002.ogg", ws("trucks?", 1, 72.0) - 0.0, 0.55, 0.4),       # poll: AI
    ("transition/kenney-interface-maximize-005.ogg", ws("never", 1, 74.0), 0.35, 0.6),        # THE WORD? slides in
    ("pop/fs-824189-pop-in-sfx.ogg", ws("Comment"), 0.45, 0.6),                               # comment bubble
    ("ding/kenney-interface-confirmation-002.ogg", K.t_follow + 0.85, 0.3, 1.0),              # FOLLOW
]
manifest = json.load(open(LIB + "manifest.json"))
credits = {e["file"]: e.get("attribution") or e.get("credit") for e in manifest["bundled"] + manifest["default_kit"] if "file" in e}
n = int((DUR + 1) * SR)
layer = np.zeros((n, 2))
for f, t, g, mx in CC0:
    if not os.path.exists(LIB + f):
        raise FileNotFoundError(f)
    tmp = "work/cc0_tmp.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", LIB + f, "-t", str(mx), "-ar", str(SR), "-ac", "2", tmp], check=True)
    sr, x = wavfile.read(tmp)
    x = x.astype(np.float64) / 32768.0
    fade = min(len(x), int(0.05 * SR)); x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    fi = min(len(x), int(0.01 * SR)); x[:fi] *= np.linspace(0, 1, fi)[:, None]
    i = int(max(t, 0) * SR); j = min(n, i + len(x)); layer[i:j] += g * x[: j - i]
os.remove("work/cc0_tmp.wav")
json.dump({"length": DUR, "sounds": [{"file": f, "t": round(t, 2), "gain": g, "credit": credits.get(f, "")} for f, t, g, _ in CC0]},
          open("cc0.json", "w"), indent=1)
sr, s = wavfile.read("work/sfx.wav")
s = s.astype(np.float64) / 32768.0
if s.ndim == 1:
    s = np.stack([s, s], axis=1)
m = min(len(s), n)
both = layer[:m] + s[:m]
sil0, sil1 = ws("They") - 0.35, K.t_1995 - 0.02          # the one silence: the SFX are muted through it too
both[int(sil0 * SR):int(sil1 * SR)] = 0.0
both /= max(1.0, np.max(np.abs(both)) / 0.9)
wavfile.write("work/sfx_all.wav", SR, (both * 32767).astype(np.int16))

MG = os.environ.get("MG", "0.6")    # score gain before the duck: it flares to this in the pauses
SG = os.environ.get("SG", "0.4")    # SFX stem gain: about 12-14 dB under the voice
run(["python3", T + "mix.py", "assets/voice_clean.wav", "work/music.wav", "work/sfx_all.wav", "assets/mix.wav", str(DUR), MG, SG, "deep"])
run(["ffmpeg", "-v", "error", "-y", "-i", "assets/mix.wav", "-af", f"apad=whole_dur={DUR + 0.1}", "-c:a", "pcm_s16le", "work/mix_pad.wav"])
os.replace("work/mix_pad.wav", "assets/mix.wav")
