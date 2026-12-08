"""Short #22: the sound. Voice stem (the kept take, cut open for the Senate clip's own sound), the ElevenLabs score
re-cut by mood, the ElevenLabs sound effects and a few CC0 hits, then tools/mix.py (-14 LUFS, -1.5 dBTP).

Score (95 s, take 1) by mood, so the music turns when the voice turns:
  0 - 52.8   hook to "blocked them in 2023": the score as written (cold pulse, curious motif, playful turn, serious pulse)
  52.8 - ~73 "Then it gets worse": the score's tension section (38-58 s), into its drop to near silence
  ~73 - 78.5 the senator: room tone of a hearing room rises under the voice, no music
  the clip   no music; the hearing's own sound at the voice's loudness
  after it   the score's reflective and warm sections (57.2-95 s) to the end, which comes back to the opening pulse (loop)
Usage: python3 make_audio22.py
"""
import json
import os
import re
import subprocess

import numpy as np

import edl22 as E

HERE = os.path.dirname(os.path.abspath(__file__))
A = os.path.join(HERE, "work/audio")
CC0 = os.path.join(HERE, "../../.claude/skills/sound-effects/sfx")
SR = 48000
N = int(round(E.DUR * SR))


def load(path, sr=SR):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def lufs(x):
    p = os.path.join(A, "_m.wav")
    write(p, x)
    r = subprocess.run(["ffmpeg", "-v", "info", "-i", p, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])


def write(path, x):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", path], stdin=subprocess.PIPE)
    p.stdin.write(np.clip(x, -1, 1).astype(np.float32).tobytes())
    p.stdin.close()
    p.wait()


def place(buf, x, t, gain=1.0, fade_in=0.0, fade_out=0.0):
    i = int(round(t * SR))
    x = x.copy() * gain
    if fade_in:
        k = min(len(x), int(fade_in * SR))
        x[:k] *= np.linspace(0, 1, k)
    if fade_out:
        k = min(len(x), int(fade_out * SR))
        x[-k:] *= np.linspace(1, 0, k)
    if i < 0:
        x, i = x[-i:], 0
    j = min(len(buf), i + len(x))
    buf[i:j] += x[: j - i]


def seg(x, a, b):
    return x[int(a * SR): int(b * SR)]


def main():
    voice = load(os.path.join(A, "voice_take1.mp3"))
    clip = load(os.path.join(HERE, "work/src/senate-banks-satellite-question.mp4"))
    score = load(os.path.join(A, "score1.mp3"))

    # ---------- voice stem: part A, the clip at the voice's loudness, part B
    vstem = np.zeros(N, np.float32)
    cut = E.CUT
    place(vstem, seg(voice, 0, cut), 0.0, fade_out=0.02)
    c = seg(clip, E.CLIP_IN, E.CLIP_OUT)
    g = 10 ** ((lufs(voice) - lufs(c)) / 20)
    print("clip gain", round(20 * np.log10(g), 1), "dB")
    place(vstem, c, E.C0, gain=g, fade_in=0.08, fade_out=0.25)
    place(vstem, seg(voice, cut, len(voice) / SR), E.C1, fade_in=0.02)
    write(os.path.join(A, "voice_edit.wav"), vstem)

    # ---------- score by mood
    music = np.zeros(N, np.float32)
    t_worse = E.s("Then", 1, 52.9) - 0.12
    place(music, seg(score, 0, t_worse + 0.4), 0.0, fade_out=0.4)
    tens = seg(score, 38.0, 58.6)
    place(music, tens, t_worse, fade_in=0.15, fade_out=1.2)
    b_len = E.DUR - E.C1
    place(music, seg(score, 95.0 - b_len - 0.3, 95.0), E.C1 - 0.3, fade_in=1.0, fade_out=0.15)
    write(os.path.join(A, "music.wav"), music)

    # ---------- sound effects (ElevenLabs, made for this short) and a few CC0 hits
    sfx = np.zeros(N, np.float32)
    el = {k: load(os.path.join(A, f"{k}.mp3")) for k in ("subhit1", "satpass1", "shutter1", "page1", "swell1", "room1", "room2")}

    def cc0(cat, i=0):
        fs = sorted(f for f in os.listdir(os.path.join(CC0, cat)) if f.endswith((".ogg", ".wav", ".mp3")))
        return load(os.path.join(CC0, cat, fs[i % len(fs)]))
    events = []
    events.append(("subhit1", E.s("Sixteen") - 0.02, 0.9))
    events.append(("subhit1", t_worse, 0.8))
    events.append(("swell1", t_worse - 3.2, 0.55))
    sh_by_kind = {}
    for sh in E.SHOTS:
        sh_by_kind.setdefault(sh["kind"], []).append(sh)
        if sh["kind"] == "globe" or sh["kind"] == "map":
            events.append(("satpass1", sh["t0"], 0.45))
        if sh["kind"] in ("page", "paper", "paper_zoom") and sh["t0"] < E.C0 or (sh["kind"] == "page" and sh["t0"] >= E.C1):
            events.append(("page1", sh["t0"] + 0.02, 0.55))
        if sh["kind"] == "photo":
            events.append(("shutter1", sh["t0"] + 0.05, 0.5))
        if sh.get("shutter"):
            events.append(("shutter1", sh["shutter"], 0.6))
    for name, t, gain in events:
        place(sfx, el[name], t, gain)
    # whooshes on the zoom and slide cuts (CC0), soft
    for sh in E.SHOTS:
        if sh["into"] in ("zoom", "slide") and sh["t0"] > 0.5:
            place(sfx, cc0("whoosh", int(sh["t0"]) % 3), sh["t0"] - 0.12, 0.3)
    # the calendar fills: soft ticks
    cal = sh_by_kind["calendar"][0]
    tick = cc0("tick", 0)
    for k in range(10):
        place(sfx, tick, cal["t0"] + 0.15 + k * 0.22, 0.18)
    # the hearing room: rises under "That same morning..." and carries into the clip's first second
    room = np.concatenate([el["room1"], el["room2"]])
    t_morning = E.s("That", 1, 73.8)
    place(sfx, room[: int((E.C0 + 1.0 - t_morning + 0.3) * SR)], t_morning - 0.3, 0.5, fade_in=1.5, fade_out=1.0)
    # the chip slides away on "Send this..."
    send = [sh for sh in E.SHOTS if sh.get("send")][0]
    place(sfx, cc0("whoosh", 1), send["t1"] - 0.75, 0.4)
    write(os.path.join(A, "sfx.wav"), sfx)

    out = os.path.join(HERE, "assets/mix.wav")
    subprocess.run(["python3", os.path.join(HERE, "../../tools/mix.py"), os.path.join(A, "voice_edit.wav"),
                    os.path.join(A, "music.wav"), os.path.join(A, "sfx.wav"), out, str(E.DUR), "0.65", "0.8", "deep"], check=True)
    json.dump({"events": [(n, round(t, 2), g) for n, t, g in events]}, open(os.path.join(HERE, "sfx.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
