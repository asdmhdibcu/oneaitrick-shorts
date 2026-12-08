"""Short #22: words.json (edl22.py) -> captions.js (tools/make_captions.py) -> index.html.

The clean template: the only thing over the plate is the word-by-word captions. No handle, no labels, no progress bar,
no end card. During the Senate clip the captions show the speakers' own words (Banks in white, Huang in lime), with
the speaker's name over the first line each of them says. The accent colour of the active word follows the voice's
mood (edl22.MOODS).
Usage: python3 make_index22.py
"""
import json
import os
import shutil
import subprocess

import edl22 as E

HERE = os.path.dirname(os.path.abspath(__file__))
SRC21 = os.path.join(HERE, "../21-the-ai-that-screamed/assets")

ACC = {"serious": "#7cc4ff", "curious": "#c8ff4d", "amused": "#ffb547", "tense": "#ff6b6b", "clip": "#ffffff",
       "thoughtful": "#ffb547", "warmly": "#ffd27a"}
EMPH = "16@0.16,IRAN@7.76,HUGE,EVERYTHING,THEN@43.0,TERRIBLE,UNTRUE,STARTS"


def main():
    os.chdir(HERE)
    for sub in ("js", "fonts"):
        if not os.path.isdir(f"assets/{sub}"):
            shutil.copytree(os.path.join(SRC21, sub), f"assets/{sub}")
    shutil.copy(os.path.join(SRC21, "base.css"), "assets/base.css")
    words = E.words_edited()
    json.dump(words, open("words.json", "w"), indent=1)
    subprocess.run(["python3", "../../tools/make_captions.py", "words.json", "captions.js", EMPH], check=True)
    caps = json.loads(open("captions.js").read().split("=", 1)[1].rstrip().rstrip(";"))
    who = {round(w["start"], 3): w["who"] for w in words}
    last = None
    labels = []
    for ch in caps:
        w0 = ch["w"][0]
        ch["who"] = who.get(round(w0["s"], 3), "voice")
        ch["acc"] = ACC[E.mood_at(w0["s"] + 0.01)]
        ch["label"] = ""
        if ch["who"] != last and ch["who"] in ("BANKS", "HUANG"):
            ch["label"] = {"BANKS": "SEN. JIM BANKS", "HUANG": "JENSEN HUANG, NVIDIA CEO"}[ch["who"]]
            labels.append(ch)
        last = ch["who"]
    for a, b in zip(labels, labels[1:] + [None]):
        a["lend"] = round(min(a["w"][0]["s"] + 2.6, (b["t0"] - 0.05) if b else 1e9), 3)
    open("captions.js", "w").write("window.CAPS = " + json.dumps(caps) + ";\n")
    html = TEMPLATE.replace("%DUR%", str(E.DUR))
    open("index.html", "w").write(html)
    print("captions", len(caps), "DUR", E.DUR)


TEMPLATE = r"""<!doctype html>
<html lang="en" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/js/gsap.min.js"></script>
    <script src="captions.js"></script>
    <link rel="stylesheet" href="assets/base.css" />
    <style>
      #plate { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; }
      #caps { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
      .cap { position: absolute; left: 40px; width: 1000px; top: 1262px; text-align: center; opacity: 0; font-family: "InterV", sans-serif;
        font-weight: 900; font-size: 84px; text-transform: uppercase; letter-spacing: -0.02em; line-height: 1.0; color: #fff;
        text-shadow: 0 6px 26px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.55); -webkit-text-stroke: 14px rgba(8,9,14,0.85); paint-order: stroke fill; }
      .cw { display: inline-block; margin: 0 0.12em; }
      .cw.dim { color: #a3a7b3; }
      .who { position: absolute; left: 0; width: 1080px; top: 1196px; text-align: center; opacity: 0; font-family: "Mono", monospace; font-weight: 700;
        font-size: 30px; letter-spacing: 0.08em; color: #c8ff4d; text-shadow: 0 2px 10px rgba(0,0,0,0.8); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="%DUR%" data-width="1080" data-height="1920">
      <video id="plate" class="clip" src="assets/plate.mp4" data-start="0" data-duration="%DUR%" muted playsinline style="z-index: 5"></video>
      <div id="ui" class="clip" data-start="0" data-duration="%DUR%" style="z-index: 100">
        <div id="caps"></div>
      </div>
      <audio id="mix" src="assets/mix.wav" data-start="0" data-duration="%DUR%" data-volume="1"></audio>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      const caps = document.querySelector("#caps");
      const el = (tag, cls, html, parent) => { const e = document.createElement(tag); e.className = cls; if (html !== undefined) e.innerHTML = html; parent.appendChild(e); return e; };
      (window.CAPS || []).forEach((ch) => {
        const c = el("div", "cap", "", caps);
        const huang = ch.who === "HUANG";
        ch.w.forEach((x) => { x.el = el("span", "cw dim", x.d, c); });
        tl.set(c, { opacity: 1 }, ch.t0); tl.set(c, { opacity: 0 }, ch.t1);
        if (ch.label) {
          const L = el("div", "who", ch.label, caps);
          tl.fromTo(L, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, ch.t0);
          tl.to(L, { opacity: 0, duration: 0.2 }, ch.lend - 0.2);
        }
        ch.w.forEach((x) => {
          const on = huang ? "#c8ff4d" : (ch.who === "BANKS" ? "#ffffff" : (x.emph ? ch.acc : "#ffffff"));
          tl.set(x.el, { className: "cw", color: on }, x.s);
          tl.fromTo(x.el, { scale: 1.12 }, { scale: 1.0, duration: 0.16, ease: "power2.out", immediateRender: false }, x.s);
          if (!x.emph && !huang) tl.set(x.el, { color: "#ffffff" }, x.e + 0.02);
          if (x.emph && ch.who === "voice") tl.set(x.el, { color: ch.acc }, x.e + 0.02);
        });
      });
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""

if __name__ == "__main__":
    main()
