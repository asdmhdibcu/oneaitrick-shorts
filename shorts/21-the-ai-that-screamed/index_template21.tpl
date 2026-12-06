<!doctype html>
<html lang="en" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/js/gsap.min.js"></script>
    <script src="captions.js"></script>
    <link rel="stylesheet" href="assets/base.css" />
    <style>
      #hand { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; transform-origin: 540px 760px; }
      #plate { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; }
      #fx { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
      .abs { position: absolute; }
      .card { position: absolute; border-radius: 30px; background: rgba(16,17,24,0.92); border: 2px solid rgba(255,255,255,0.14);
        box-shadow: 0 40px 100px rgba(0,0,0,0.6); backdrop-filter: blur(14px); opacity: 0; }
      .chip { position: absolute; display: inline-flex; align-items: center; gap: 12px; padding: 10px 18px; border-radius: 12px;
        background: rgba(6,8,12,0.88); border: 2px solid currentColor; color: var(--lime); font-family: "Mono", monospace; font-weight: 700;
        font-size: 26px; letter-spacing: 0.08em; white-space: nowrap; opacity: 0; }
      .chip img { height: 30px; width: auto; }
      .lbl { position: absolute; font-family: "Mono", monospace; font-weight: 700; font-size: 24px; letter-spacing: 0.08em; color: #c9ccd6; white-space: nowrap; }
      .big { font-weight: 900; letter-spacing: -0.05em; line-height: 1; color: #fff; }
      .stamp { position: absolute; font-weight: 900; letter-spacing: -0.02em; border-radius: 22px; padding: 8px 28px; border: 8px solid currentColor; opacity: 0;
        text-transform: uppercase; background: rgba(8,9,14,0.55); white-space: nowrap; }
      #claim { position: absolute; left: 56px; top: 280px; width: 968px; transform-origin: 50% 0; }
      #claim .k { display: inline-flex; align-items: center; gap: 16px; padding: 10px 20px 10px 14px; border-radius: 16px; background: rgba(8,9,14,0.8);
        font-family: "Mono", monospace; font-weight: 700; font-size: 25px; letter-spacing: 0.1em; color: #e8e9ee; }
      #claim .k img { height: 30px; }
      #claim .t { margin-top: 14px; font-weight: 900; font-size: 104px; line-height: 0.95; letter-spacing: -0.05em; color: #fff;
        text-shadow: 0 8px 40px rgba(0,0,0,0.75); text-transform: uppercase; }
      #claim .t .red { display: inline-block; background: #ff6b6b; color: #0b0c10; padding: 0 18px; border-radius: 18px; text-shadow: none; }
      .bubble { position: absolute; padding: 22px 30px; border-radius: 34px 34px 34px 8px; background: #f4f4f6; color: #0b0c10; font-weight: 850;
        font-size: 50px; letter-spacing: -0.02em; box-shadow: 0 20px 50px rgba(0,0,0,0.5); opacity: 0; }
      .ticker { position: absolute; left: 0; top: 292px; width: 1080px; text-align: center; font-weight: 900; font-size: 96px; letter-spacing: 0.06em;
        color: #fff; text-shadow: 0 6px 30px rgba(0,0,0,0.8); white-space: nowrap; opacity: 0; font-family: "Mono", monospace; }
      .wave { position: absolute; left: 60px; width: 960px; height: 70px; display: flex; align-items: center; gap: 7px; }
      .wave i { display: block; width: 14px; border-radius: 7px; background: var(--lime); }
      .q { position: absolute; left: 70px; top: 520px; width: 940px; font-weight: 900; font-size: 96px; line-height: 1.02; letter-spacing: -0.04em; color: #fff; }
      .q span { opacity: 0; }
      .q .hot { color: #c8ff4d; }
      .quote { position: absolute; left: 44px; width: 870px; font-size: 54px; font-weight: 850; line-height: 1.12; letter-spacing: -0.02em; color: #fff; }
      .mk { border-radius: 10px; padding: 0 6px; }
      .letters { position: absolute; left: 0; width: 1080px; display: flex; justify-content: center; gap: 6px; }
      .letters b { display: inline-block; width: 92px; height: 120px; line-height: 120px; text-align: center; border-radius: 16px; background: rgba(16,17,24,0.9);
        border: 2px solid rgba(255,255,255,0.14); font-weight: 900; font-size: 80px; color: #fff; }
      .rule { position: absolute; left: 110px; display: flex; align-items: center; gap: 22px; opacity: 0; }
      .rule .no { font-family: "Mono", monospace; font-weight: 700; font-size: 30px; letter-spacing: 0.1em; color: #ffc2d6; }
      .rule .w { position: relative; font-weight: 900; font-size: 92px; letter-spacing: -0.03em; color: #fff; text-transform: uppercase; }
      .rule .w .x { position: absolute; left: -10px; right: -10px; top: 52%; height: 10px; border-radius: 5px; background: #ffc2d6; transform-origin: 0 50%; transform: scaleX(0); }
      .toggle { position: absolute; display: flex; align-items: center; gap: 24px; padding: 22px 30px; border-radius: 26px; background: rgba(10,11,16,0.9);
        border: 2px solid rgba(255,255,255,0.16); opacity: 0; }
      .toggle .tx { font-family: "Mono", monospace; font-weight: 700; font-size: 34px; letter-spacing: 0.06em; color: #fff; }
      .sw { position: relative; width: 150px; height: 80px; border-radius: 40px; background: #c8ff4d; }
      .sw .kn { position: absolute; top: 8px; left: 78px; width: 64px; height: 64px; border-radius: 32px; background: #0b0c10; }

      .vig { position: absolute; inset: 0; background: radial-gradient(ellipse 85% 78% at 50% 45%, rgba(4,5,10,0) 58%, rgba(4,5,10,0.55) 100%); }
      .botshade { position: absolute; left: 0; top: 1180px; width: 1080px; height: 740px;
        background: linear-gradient(180deg, rgba(4,5,10,0) 0%, rgba(4,5,10,0.55) 25%, rgba(4,5,10,0.85) 100%); }
      .topshade { position: absolute; left: 0; top: 0; width: 1080px; height: 300px; background: linear-gradient(180deg, rgba(4,5,10,0.75) 0%, rgba(4,5,10,0.4) 70%, rgba(4,5,10,0) 100%); }
      .edge { position: absolute; inset: 0; opacity: 0; }
      .leak { position: absolute; inset: 0; opacity: 0; mix-blend-mode: screen;
        background: radial-gradient(ellipse 70% 45% at 85% 12%, rgba(255,196,140,0.55), rgba(255,196,140,0) 70%),
                    radial-gradient(ellipse 60% 40% at 10% 70%, rgba(255,170,190,0.25), rgba(255,170,190,0) 70%); }
      .grain { position: absolute; inset: 0; background-image: url("assets/grain.png"); opacity: 0.09; mix-blend-mode: overlay; }
      .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
      .tag2 { position: absolute; left: 40px; top: 150px; display: inline-flex; align-items: center; gap: 12px; padding: 12px 22px 12px 18px;
        border: 2px solid rgba(255,255,255,0.16); border-radius: 999px; background: rgba(8,9,14,0.7); font-family: "Mono", monospace; font-weight: 700;
        font-size: 26px; letter-spacing: 0.08em; color: var(--ink); }
      .tag2 .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--pink); box-shadow: 0 0 14px var(--pink); }
      .brand { position: absolute; right: 40px; top: 168px; font-family: "Mono", monospace; font-weight: 700; font-size: 22px; letter-spacing: 0.08em; color: rgba(245,245,242,0.78); }
      .src { position: absolute; right: 40px; top: 214px; padding: 8px 14px; border-radius: 10px; font-family: "Mono", monospace; font-weight: 700; font-size: 26px;
        letter-spacing: 0.08em; background: rgba(6,8,12,0.75); opacity: 0; white-space: nowrap; }

      #caps { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
      .cap { position: absolute; left: 40px; width: 1000px; top: 1262px; text-align: center; opacity: 0; font-weight: 900; font-size: 84px; text-transform: uppercase;
        letter-spacing: -0.02em; line-height: 1.0; color: #fff; text-shadow: 0 6px 26px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.55);
        -webkit-text-stroke: 14px rgba(8,9,14,0.85); paint-order: stroke fill; }
      .cw { display: inline-block; margin: 0 0.12em; border-radius: 14px; }
      .cw.dim { color: #a3a7b3; }
      .cw.pop { padding: 0 0.14em; -webkit-text-stroke: 0; }

      #end { position: absolute; inset: 0; opacity: 0; }
      #end .dim { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(5,6,10,0.45), rgba(5,6,10,0.78)); }
      .mark { position: absolute; left: 430px; top: 470px; width: 220px; height: 220px; border-radius: 52px; background: var(--lime);
        display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding-bottom: 50px; box-shadow: 0 0 80px rgba(200,255,77,0.45); }
      .mark .one { font-weight: 900; font-size: 154px; line-height: 0.73; color: #0b0c10; letter-spacing: -0.06em; }
      .mark .cur { width: 42px; height: 16px; border-radius: 3px; background: #0b0c10; }
      .etitle { position: absolute; left: 0; width: 1080px; text-align: center; font-weight: 900; letter-spacing: -0.05em; line-height: 0.95; white-space: nowrap; }
      .cta { position: static; display: inline-flex; align-items: center; gap: 16px; padding: 22px 36px; border-radius: 999px; background: var(--lime);
        color: #0b0c10; font-weight: 850; font-size: 42px; letter-spacing: -0.01em; white-space: nowrap; }
      .fontwarm { position: absolute; left: -9999px; top: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="%DUR%" data-width="1080" data-height="1920">
      <div id="base" class="clip" data-start="0" data-duration="%DUR%" style="background: #04050a; z-index: 0"></div>
      <div id="hand">
        <video id="plate" class="clip" src="assets/plate.mp4" data-start="0" data-duration="%DUR%" muted playsinline style="z-index: 5"></video>
      </div>
      <div id="fx-clip" class="clip" data-start="0" data-duration="%DUR%" style="z-index: 20; overflow: hidden"><div id="fx"></div></div>
      <div id="ui" class="clip" data-start="0" data-duration="%DUR%" style="z-index: 100">
        <div class="leak" id="leak"></div>
        <div class="vig"></div>
        <div class="edge" id="cold" style="box-shadow: inset 0 0 190px 50px rgba(124,196,255,0.32)"></div>
        <div class="edge" id="redge" style="box-shadow: inset 0 0 170px 46px rgba(255,80,80,0.45)"></div>
        <div class="edge" id="amber" style="box-shadow: inset 0 0 200px 70px rgba(170,24,16,0.62)"></div>
        <div class="topshade"></div>
        <div class="botshade"></div>
        <div class="abs" id="scrim" style="left:0;top:1120px;width:1080px;height:520px;opacity:0;background:linear-gradient(180deg, rgba(4,5,10,0) 0%, rgba(4,5,10,0.78) 30%, rgba(4,5,10,0.82) 70%, rgba(4,5,10,0) 100%)"></div>
        <div class="grain" id="grain"></div>
        <div class="progress" id="prog" style="background:var(--lime)"></div>
        <div class="tag2" id="tag"><span class="dot"></span>AI × STORY</div>
        <div class="brand" id="bm">@ONEAITRICK</div>
        <div class="src" id="src"></div>
        <div id="end">
          <div class="dim"></div>
          <div class="mark" id="mark"><span class="one">1</span><span class="cur"></span></div>
          <div class="etitle" id="ename" style="top:760px;font-size:110px">One <span style="color:var(--lime)">AI</span> Trick</div>
          <div class="etitle" id="ehandle" style="top:890px;font-family:Mono, monospace;font-weight:500;font-size:40px;letter-spacing:0.04em;color:var(--muted)">@oneaitrick</div>
          <div style="position:absolute;left:0;top:990px;width:1080px;display:flex;justify-content:center"><div class="cta" id="fol">+ Follow for AI, explained</div></div>
        </div>
        <div id="caps"></div>
        <div class="flash" id="flash"></div>
        <div class="fontwarm"><span style="font-family:InterV;font-weight:900">Aa</span><span style="font-family:Mono;font-weight:700">Aa</span></div>
      </div>
      <audio id="mix" src="assets/mix.wav" data-start="0" data-duration="%DUR%" data-volume="1"></audio>
    </div>

    <script>
      const DUR = %DUR%;
      const K = %KEYS%, SEG = %SEG%, LOGO = %LOGO%, POPS = %POPS%;
      K.ws = (w, n, after) => { n = n || 1; after = after || 0; let k = 0;
        for (const x of WORDS) if (x[0] === w && x[1] >= after - 1e-6 && ++k === n) return x[1];
        throw new Error("word not found: " + w); };
      K.we = (w, n, after) => { n = n || 1; after = after || 0; let k = 0;
        for (const x of WORDS) if (x[0] === w && x[1] >= after - 1e-6 && ++k === n) return x[2];
        throw new Error("word not found: " + w); };
      const $ = (s) => document.querySelector(s);
      const tl = gsap.timeline({ paused: true });
      const E = "power3.out", IO = "power2.inOut";
      const el = (tag, cls, css, html, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (css) e.style.cssText = css;
        if (html !== undefined) e.innerHTML = html; (parent || $("#fx")).appendChild(e); return e; };
      const at = (sel, vars, t) => tl.to(sel, vars, t);
      const fin = (sel, from, to, t) => tl.fromTo(sel, from, Object.assign({ immediateRender: false }, to), t);
      const show = (sel, t, d, y) => fin(sel, { opacity: 0, y: y === undefined ? 30 : y }, { opacity: 1, y: 0, duration: d || 0.35, ease: E }, t);
      const hide = (sel, t, d) => at(sel, { opacity: 0, duration: d || 0.25, ease: "power2.in" }, t);
      const flash = (t, a, d, c) => { tl.set("#flash", { background: c || "#fff" }, t); fin("#flash", { opacity: a }, { opacity: 0, duration: d || 0.3, ease: "power2.out" }, t); };
      const pop = (sel, t, s) => fin(sel, { scale: 1 }, { scale: s || 1.12, duration: 0.14, ease: "power2.out", yoyo: true, repeat: 1 }, t);
      const logo = (h) => `<img src="${LOGO}" style="height:${h || 30}px;width:auto">`;

      // ---------- the moods: the voice's v4 tag on each line (edl21.py) drives the feel of the overlay too ----------
      // acc: the accent (active caption word, pops, chips); sway/f: handheld amount and speed; edges: glow layers
      const MOOD = {
        serious:   { acc: "#a9d4ff", sway: 0.5,  f: 0.8, edges: { cold: 0.75 } },
        curious:   { acc: "#c8ff4d", sway: 0.85, f: 1.0, edges: {} },
        amused:    { acc: "#ffd166", sway: 1.55, f: 1.4, edges: {} },
        eerie:     { acc: "#ff6b6b", sway: 1.6,  f: 1.9, edges: { redge: 0.95 } },
        softly:    { acc: "#ffc2d6", sway: 0.35, f: 0.55, edges: { leak: 0.8 } },
        surprised: { acc: "#ffffff", sway: 1.0,  f: 1.35, edges: {} },
        threat:    { acc: "#ffb547", sway: 0.45, f: 0.7, edges: { amber: 0.85 } },
        warmly:    { acc: "#ffd27a", sway: 0.6,  f: 0.8, edges: { leak: 0.95 } },
        playful:   { acc: "#c8ff4d", sway: 1.3,  f: 1.45, edges: {} },
      };
      const segAt = (t) => SEG.find((s) => t >= s.t0 && t < s.t1) || SEG[SEG.length - 1];
      const moodOf = (s, t) => { const m = s.mood; if (typeof m === "string") return [m, m, 0];
        if (t <= m[0][0]) return [m[0][1], m[0][1], 0];
        for (let i = 0; i < m.length - 1; i++) if (t <= m[i + 1][0]) return [m[i][1], m[i + 1][1], (t - m[i][0]) / Math.max(1e-6, m[i + 1][0] - m[i][0])];
        return [m[m.length - 1][1], m[m.length - 1][1], 0]; };
      const sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
      // the blended value of a mood property at t: between two moods inside a segment, and over 0.08 s after a cut (a sudden turn)
      const moodVal = (t, f) => { const s = segAt(t), [a, b, u] = moodOf(s, t); let v = f(MOOD[a]) + (f(MOOD[b]) - f(MOOD[a])) * sm(u);
        const i = SEG.indexOf(s); if (i > 0 && t - s.t0 < 0.08) { const p = SEG[i - 1], [pa, pb, pu] = moodOf(p, p.t1 - 1e-3);
          const pv = f(MOOD[pa]) + (f(MOOD[pb]) - f(MOOD[pa])) * sm(pu); v = pv + (v - pv) * sm((t - s.t0) / 0.08); } return v; };
      const moodName = (t) => { const [a, b, u] = moodOf(segAt(t), t); return u < 0.5 ? a : b; };

      // ---------- the seek-safe painter: one clock drives the handheld sway, the mood edges and the live graphics ----------
      const PAINT = [];
      const clock = { t: 0 };
      tl.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate() { const T = clock.t; PAINT.forEach((f) => f(T)); } }, 0);
      const noise = (t, f, s) => Math.sin(t * f * 6.283 + s) * 0.6 + Math.sin(t * f * 2.71 * 6.283 + s * 1.7) * 0.3 + Math.sin(t * f * 5.3 * 6.283 + s * 2.3) * 0.1;
      const ZOOM = { z: 1.045 }, SHAKE = { a: 0 };
      PAINT.push((t) => {
        const s = segAt(t), k = (["phone", "full"].includes(s.kind) ? 1 : 0.6) * moodVal(t, (m) => m.sway), f = moodVal(t, (m) => m.f);
        const sx = SHAKE.a * Math.sin(t * 83), sy = SHAKE.a * Math.cos(t * 71);
        const x = 7 * k * noise(t, 0.45 * f, 1.3) + sx, y = 6 * k * noise(t, 0.38 * f, 4.1) + sy, r = 0.32 * k * noise(t, 0.3 * f, 2.2);
        $("#hand").style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${ZOOM.z.toFixed(4)})`;
        for (const e of ["cold", "redge", "amber", "leak"]) document.getElementById(e).style.opacity = moodVal(t, (m) => m.edges[e] || 0).toFixed(3);
      });
      const zoomTo = (z, t, d, ease) => at(ZOOM, { z, duration: d || 0.2, ease: ease || "power2.out" }, t);
      const punch = (t, z) => { zoomTo(z || 1.11, t, 0.16, "power3.out"); zoomTo(1.045, t + 0.16, 0.5, IO); };
      const shake = (t, a, d) => { fin(SHAKE, { a: a }, { a: 0, duration: d || 0.4, ease: "power2.out" }, t); };

      // ---------- a hit on every change of tone: the picture turns when the voice turns ----------
      const ACCENT = {
        amused: (t) => { flash(t, 0.22, 0.35, "#ffd166"); punch(t + 0.02, 1.07); },
        softly: (t) => { zoomTo(1.0, t, 1.4, "sine.inOut"); },
        surprised: (t) => { flash(t, 0.75, 0.35, "#ffffff"); punch(t, 1.14); },
        threat: (t) => { flash(t, 0.3, 0.3, "#ffb547"); shake(t, 10, 0.35); },
        warmly: (t) => { flash(t, 0.18, 0.6, "#ffd27a"); tl.set(ZOOM, { z: 1.045 }, t); },
        playful: (t) => { flash(t, 0.25, 0.3, "#c8ff4d"); punch(t + 0.02, 1.08); },
        curious: (t) => {}, serious: (t) => {}, eerie: (t) => {},
      };
      SEG.forEach((s, i) => { if (!i) return; const prev = moodOf(SEG[i - 1], SEG[i - 1].t1 - 1e-3)[1], now = moodOf(s, s.t0)[0];
        if (prev !== now) ACCENT[now](s.t0); });

      // ---------- source chips (top right): what is real and what is illustration ----------
      const SRCN = { crop: "REAL PAGE · THE ROOT", viral: "REAL CLIP · X · NOV 2026", nuance: "REAL · NUANCE LABS' FILM", veoa: "AI ILLUSTRATION", veob: "AI ILLUSTRATION",
        "strip:nuance": "REAL PAGE · NUANCELABS.AI", "strip:root": "REAL PAGE · THE ROOT", "strip:complex": "REAL PAGE · COMPLEX" };
      const SRC = SEG.map((s) => { let txt = "", col = "#c8ff4d";
        if (s.kind === "phone") { txt = s.ins === "chat" ? "AI ILLUSTRATION" : "AI ILLUSTRATION · " + (s.ins === "viral" ? "CALL: REAL" : "PAGE: REAL"); col = "#7cc4ff"; }
        else if (s.kind === "crop") txt = SRCN.crop;
        else if (s.src) { txt = SRCN[s.src] || ""; if (txt.startsWith("AI")) col = "#7cc4ff"; }
        return { t0: s.t0, t1: s.t1, txt, col }; });
      PAINT.push((t) => { const s = segAt(t), pg = (s.ins || "").startsWith("strip:") || s.kind === "crop";
        $("#scrim").style.opacity = pg ? (Math.min(1, (t - s.t0) / 0.15, (s.t1 - t) / 0.15)).toFixed(3) : 0; });
      PAINT.push((t) => { const c = SRC.find((s) => t >= s.t0 && t < s.t1); const e = $("#src");
        if (!c || !c.txt) { e.style.opacity = 0; return; } if (e.textContent !== c.txt) e.textContent = c.txt; e.style.color = c.col; e.style.opacity = 0.9; });

      // =====================================================================================================
      // 0-6.6 [serious]: frame one. The phone on Emma's frozen scream; the claim; it unfreezes on SCREAMING
      // =====================================================================================================
      const claim = el("div", "", "", `<div class="k">${logo(28)}AI VIDEO CALL · NOV 2026</div>
        <div class="t">The AI started<br><span class="red">screaming</span></div>`);
      claim.id = "claim";
      pop(claim.querySelector(".red"), K.t_scream, 1.1);
      punch(K.t_scream + 0.42, 1.13); shake(K.t_scream + 0.42, 14, 0.7);
      at(claim, { opacity: 0, y: -40, scale: 0.92, duration: 0.2, ease: "power2.in" }, K.t_her - 0.2);

      // =====================================================================================================
      // 6.6-13.9 [curious]: Emma, Nuance Labs (the page on the phone; NUPLEX sits on it); she listens and talks at once
      // =====================================================================================================
      const cEmma = el("div", "chip", "left:40px;top:300px;font-size:40px;padding:12px 24px", "EMMA · AN AI");
      const cNu = el("div", "chip", "left:40px;top:392px;color:#f5f5f2", `${logo(30)}`);
      show(cEmma, K.ws("Emma,") - 0.05, 0.3, -14); show(cNu, K.ws("Nuance") - 0.05, 0.3, -14);
      hide([cEmma, cNu], K.t_listens - 0.1, 0.12);
      zoomTo(1.12, K.t_her + 0.2, K.t_listens - K.t_her - 0.2, "sine.inOut"); tl.set(ZOOM, { z: 1.045 }, K.t_listens);
      // two live lanes under the film: what she hears and what she says, moving at the same time
      const lanes = el("div", "abs", "left:0;top:1050px;width:1080px;height:200px;opacity:0", "");
      const LN = [["HEARS", 0], ["SPEAKS", 100]].map(([name, y]) => { el("div", "lbl", `left:60px;top:${y + 4}px;color:#c8ff4d;font-size:22px`, name, lanes);
        const w = el("div", "wave", `top:${y + 30}px`, "", lanes); return [...Array(52)].map(() => el("i", "", "height:8px", "", w)); });
      show(lanes, K.t_listens + 0.1, 0.25, 20); hide(lanes, K.t_so1 - 0.12, 0.12);
      PAINT.push((t) => { if (t < K.t_listens || t > K.t_so1) return;
        LN.forEach((bars, j) => bars.forEach((b, i) => { const v = Math.abs(noise(t * 2.2 + i * 0.13, 1.7 + j * 0.6, i * 0.7 + j * 3)) * (0.5 + 0.5 * Math.abs(Math.sin(t * (3 + j) + i * 0.3)));
          b.style.height = (8 + 54 * v).toFixed(1) + "px"; b.style.background = j ? "#c8ff4d" : "#7cc4ff"; })); });

      // =====================================================================================================
      // 13.9-26.6 [amused -> the breakdown]: the request, the A's, the voice falls apart, the real laugh
      // =====================================================================================================
      const req = el("div", "bubble", "left:70px;top:330px", `<div class="lbl" style="position:static;font-size:20px;color:#5b5f6b;margin-bottom:8px">THE REQUEST</div>Say “A”, 100 times.`);
      fin(req, { opacity: 0, scale: 0.6, transformOrigin: "0% 100%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, K.ws('"Say') - 0.05);
      at(req, { y: -40, opacity: 0, duration: 0.25, ease: "power2.in" }, K.t_push - 0.1);
      const tick = el("div", "ticker", "", "");
      const GL = "ÄÅÂĀȺΛΔÃÆ@4^Ǎ∀ÁĄ";
      const A0 = K.t_push + 0.55, BRK = K.ws("apart.") - 0.9;
      PAINT.push((t) => { if (t < A0 || t >= K.t_why) { tick.style.opacity = 0; return; }
        tick.style.opacity = 1; const n = Math.floor((t - A0) / (t < K.t_part ? 0.09 : 0.14)) + 1;
        const p = Math.max(0, Math.min(1, (t - BRK) / (K.t_laugh - BRK)));
        let out = ""; for (let i = Math.max(0, n - 10); i < n; i++) { const h = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;
          out += h < p ? `<span style="color:#ff6b6b">${GL[Math.floor(h * 97) % GL.length]}</span>` : "A"; }
        const go = Math.min(1, Math.max(0, (t - (K.t_gap1 - 0.3)) / 0.5));          // the letters blow apart as the laugh ends
        tick.innerHTML = out; tick.style.opacity = (1 - go).toFixed(3);
        tick.style.transform = `translate(${(noise(t, 7, 1) * 10 * p).toFixed(1)}px,${(noise(t, 6, 2) * 6 * p).toFixed(1)}px) scale(${(1 + 0.6 * go).toFixed(3)})`; });
      zoomTo(1.12, K.t_part, 0.2, "power3.out"); zoomTo(1.08, K.t_part + 0.2, K.t_laugh - K.t_part - 0.2, "sine.inOut");
      punch(K.t_laugh, 1.16); shake(K.t_laugh, 16, 1.0);
      zoomTo(1.22, K.t_gap0, K.t_why - K.t_gap0, "sine.in");
      const ra = el("div", "chip", "left:40px;top:1110px;color:#ff6b6b", "● REAL AUDIO · THE VIRAL CALL");
      show(ra, K.t_gap0 - 0.25, 0.2, 10); hide(ra, K.t_why - 0.05, 0.05);
      tl.set(ZOOM, { z: 1.0 }, K.t_why);

      // =====================================================================================================
      // 26.6-30.6 [curious]: the question types out on black (the captions step aside for it)
      // =====================================================================================================
      const Q = [["Why", "why"], ["would", "would"], ["an", "an"], ["AI", "AI"], ["break", "break"], ["on", "on"], ["the", "the"],
                 ["simplest", "simplest"], ["job", "job"], ["there", "there"], ["is?", "is?"]];
      const q = el("div", "q", "", "");
      let after = K.t_why;
      Q.forEach(([d, w]) => { const s = el("span", d === "simplest" ? "hot" : "", "", d + " ", q); const ts = K.ws(w, 1, after); after = ts + 0.01; fin(s, { opacity: 0 }, { opacity: 1, duration: 0.05 }, ts); });
      hide(q, K.t_weird - 0.1, 0.1);

      // =====================================================================================================
      // 30.6-37.4 [curious]: her makers warned us: their own page, then the line on a card, then SEVENTEEN
      // =====================================================================================================
      const warn = el("div", "chip", "left:40px;top:300px;color:#ffb547;font-size:34px;padding:14px 22px", "WHAT EMMA CAN'T DO YET");
      show(warn, K.ws("warned") - 0.1, 0.3, -12); hide(warn, K.t_their - 0.08, 0.1);
      zoomTo(1.14, K.t_weird + 0.1, K.t_their - K.t_weird - 0.1, "sine.inOut"); tl.set(ZOOM, { z: 1.045 }, K.t_their);
      const pc = el("div", "card", "left:60px;top:330px;width:960px;height:440px");
      el("div", "lbl", "left:44px;top:36px;color:#c8ff4d", "NUANCE LABS' OWN PAGE · 9 NOV 2026", pc);
      el("div", "quote", "top:96px", "“…she can make confident mistakes. She might still <span class='mk' id='mis'>miscount</span> the e’s in ‘seventeen’…”", pc);
      fin(pc, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.35, ease: E }, K.t_their + 0.12);
      fin("#mis", { backgroundColor: "rgba(200,255,77,0)", color: "#fff" }, { backgroundColor: "rgba(200,255,77,1)", color: "#0b0c10", duration: 0.3, ease: E }, K.ws("miscounting"));
      const sev = el("div", "letters", "top:830px;opacity:0", "");
      const SEV = [..."SEVENTEEN"].map((c) => el("b", "", "", c, sev));
      show(sev, K.ws("miscounting") - 0.1, 0.25, 20);
      let ne = 0; SEV.forEach((b, i) => { if (b.textContent === "E") { fin(b, { backgroundColor: "rgba(16,17,24,0.9)", color: "#fff", scale: 1 },
        { backgroundColor: "#c8ff4d", color: "#0b0c10", scale: 1.08, duration: 0.12, ease: "back.out(3)" }, K.ws("miscounting") + 0.15 + 0.17 * ne++); } });
      const four = el("div", "big", "position:absolute;left:0;top:980px;width:1080px;text-align:center;font-size:64px;color:#c8ff4d;opacity:0", "4 E’S");
      show(four, K.ws("miscounting") + 0.85, 0.2, 10);
      hide([pc, sev, four], K.t_face - 0.12, 0.12);

      // =====================================================================================================
      // 37.4-48.2 [softly]: her face is real. The actress, her rules, the sigh, "surreal"
      // =====================================================================================================
      const cAI = el("div", "chip", "left:40px;top:1160px;color:#ffc2d6", "EMMA (AI) · NUANCE LABS' LAUNCH FILM");
      show(cAI, K.t_face + 0.25, 0.5, 10); hide(cAI, K.t_actress - 0.15, 0.2);
      const cG = el("div", "chip", "left:40px;top:300px;color:#ffc2d6;font-size:40px;padding:12px 24px", "COURTNEY GOFFNEY");
      const cG2 = el("div", "chip", "left:40px;top:388px;color:#f5f5f2", "ACTRESS · LICENSED HER FACE");
      show(cG, K.ws("Courtney") - 0.05, 0.45, -10); show(cG2, K.ws("licensed") - 0.05, 0.45, -10);
      hide([cG, cG2], K.t_rules - 0.15, 0.2);
      zoomTo(1.1, K.t_actress, K.t_rules - K.t_actress, "sine.inOut"); tl.set(ZOOM, { z: 1.03 }, K.t_rules);
      const rh = el("div", "lbl", "left:110px;top:330px;color:#ffc2d6;font-size:28px;opacity:0", "OFF-LIMITS FOR EMMA · HER REQUEST");
      show(rh, K.t_rules + 0.1, 0.5, 10);
      const RULES = [["race,", "RACE"], ["religion,", "RELIGION"], ["politics.", "POLITICS"]].map(([w, d], i) => {
        const r = el("div", "rule", `top:${400 + i * 150}px`, `<span class="no" style="font-size:64px;color:#ff8fa8">✕</span><span class="w">${d}</span>`);
        const ts = K.ws(w); fin(r, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: "sine.out" }, ts - 0.35); return r; });
      hide([rh, ...RULES], K.t_sigh - 0.2, 0.25);
      // the sigh: a breath out into her real photo (The Root), who is who under it
      tl.set(ZOOM, { z: 1.045 }, K.t_sigh);
      const pe = el("div", "chip", "left:60px;top:1112px;color:#ffc2d6", "← EMMA (AI)");
      const pg = el("div", "chip", "right:60px;top:1112px;color:#ffffff", "COURTNEY GOFFNEY →");
      show(pe, K.t_sigh + 0.3, 0.5, 10); show(pg, K.t_sigh + 0.5, 0.5, 10); hide([pe, pg], K.t_oh - 0.15, 0.15);

      // =====================================================================================================
      // 48.2-53.3 [surprised]: she can see you. Kai Cenat's hoodie
      // =====================================================================================================
      const cam = el("div", "chip", "left:40px;top:300px;color:#ffffff;font-size:34px;padding:14px 22px",
        `<span style="width:18px;height:18px;border-radius:50%;background:#4dff88;box-shadow:0 0 16px #4dff88"></span>CAMERA ON`);
      fin(cam, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.4)" }, K.t_see - 0.05);
      hide(cam, K.t_kai - 0.1, 0.1);
      const cK = el("div", "chip", "left:40px;top:300px;color:#ffffff;font-size:36px;padding:12px 22px", "KAI CENAT · STREAMER");
      const cH = el("div", "chip", "left:40px;top:386px;color:#c8ff4d;font-size:36px;padding:12px 22px", "HOODIE COLOR ✓");
      fin(cK, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.22, ease: "back.out(2)" }, K.ws("Kai") - 0.05);
      fin(cH, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.6)" }, K.ws("color.") - 0.05);
      fin(cH, { y: 0, scale: 1 }, { y: -26, scale: 1.14, duration: 0.1, ease: "power2.out", yoyo: true, repeat: 5 }, K.t_chuckle);
      zoomTo(1.15, K.t_kai + 0.2, K.t_catch - K.t_kai - 0.2, "sine.inOut"); tl.set(ZOOM, { z: 1.045 }, K.t_catch);
      hide([cK, cH], K.t_catch - 0.08, 0.1);

      // =====================================================================================================
      // 53.3-65.9 [serious, the threat colours]: the catch. Cause not confirmed; never claims to be human; a CHOICE
      // =====================================================================================================
      const cc = el("div", "chip", "left:40px;top:300px;color:#ffb547;font-size:34px;padding:14px 22px", "THE CATCH");
      show(cc, K.t_catch + 0.05, 0.2, -10); hide(cc, K.t_honest - 0.1, 0.1);
      const nc = el("div", "stamp", "left:110px;top:620px;font-size:84px;color:#ffb547;transform:rotate(-6deg);line-height:1.05;text-align:center", "Cause:<br>not confirmed");
      fin(nc, { opacity: 0, scale: 2.2 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power4.out" }, K.ws("said") - 0.05);
      shake(K.ws("said"), 8, 0.3); hide(nc, K.t_honest - 0.12, 0.12);
      zoomTo(1.14, K.t_honest, K.t_never - K.t_honest, "sine.inOut"); tl.set(ZOOM, { z: 1.045 }, K.t_never);
      const hc = el("div", "card", "left:60px;top:400px;width:960px;height:400px");
      el("div", "lbl", "left:44px;top:36px;color:#ffb547", "NUANCE LABS' OWN PAGE", hc);
      el("div", "quote", "top:96px;font-size:72px", "“Emma never claims to be human.”", hc);
      const ck = el("div", "stamp", "left:780px;top:250px;font-size:110px;color:#c8ff4d;transform:rotate(-10deg);padding:0 22px", "✓", hc);
      fin(hc, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.3, ease: E }, K.t_never + 0.08);
      fin(ck, { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)" }, K.ws("claim") - 0.05);
      hide(hc, K.t_choice - 0.1, 0.1);
      const tg = el("div", "toggle", "left:150px;top:560px", `<span class="tx">TELLS YOU IT'S AN AI</span><span class="sw"><span class="kn"></span></span>`);
      fin(tg, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, K.ws("CHOICE,") - 0.1);
      const tNot = K.ws("not", 1, K.t_choice);
      fin(tg.querySelector(".kn"), { left: 78 }, { left: 8, duration: 0.22, ease: "power3.inOut" }, tNot);
      fin(tg.querySelector(".sw"), { backgroundColor: "#c8ff4d" }, { backgroundColor: "#ff6b6b", duration: 0.22 }, tNot);
      shake(tNot, 7, 0.3); hide(tg, K.t_so3 - 0.12, 0.12);

      // =====================================================================================================
      // 65.9-73.8 [warmly]: if a face on a call feels too perfect, ask it (typed in the plate)
      // =====================================================================================================
      const tp = el("div", "chip", "left:40px;top:300px;color:#ffd27a;font-size:36px;padding:12px 22px", "TOO PERFECT?");
      fin(tp, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, ease: "sine.out" }, K.ws("perfect,") - 0.1);
      hide(tp, K.t_ask - 0.1, 0.15);
      zoomTo(1.1, K.t_so3, K.t_ask - K.t_so3, "sine.inOut"); tl.set(ZOOM, { z: 1.045 }, K.t_ask);
      zoomTo(1.12, K.t_ask + 0.1, K.t_word - K.t_ask - 0.1, "sine.inOut"); tl.set(ZOOM, { z: 1.045 }, K.t_word);

      // =====================================================================================================
      // 73.8-end [playful, warmly]: the hidden word, the end card over the first frame, the loop back into frame one
      // =====================================================================================================
      const tw = el("div", "abs", "left:240px;top:300px;padding:14px 30px;border-radius:999px;border:4px dashed #c8ff4d;background:rgba(8,9,14,0.75);font-weight:900;font-size:52px;color:#c8ff4d;opacity:0", "THE WORD? ____");
      fin(tw, { opacity: 0, y: -30, rotation: -6 }, { opacity: 1, y: 0, rotation: 0, duration: 0.3, ease: "back.out(2.2)" }, K.ws("never", 1, 73.9));
      const cbub = el("div", "abs", "left:820px;top:390px;width:120px;height:96px;border-radius:30px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;color:#0b0c10;letter-spacing:0.08em;opacity:0;box-shadow:0 14px 30px rgba(0,0,0,0.5)", "•••");
      fin(cbub, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.2)" }, K.ws("Comment"));
      pop(tw, K.ws("Spotted"), 1.1);
      hide([tw, cbub], K.t_follow - 0.1, 0.2);
      fin("#end", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: E }, K.t_follow);
      fin("#mark", { scale: 0.5, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.8)" }, K.t_follow);
      fin("#fol", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, K.t_follow + 0.8);
      at("#end", { opacity: 0, duration: 0.25, ease: "power2.in" }, K.t_or - 0.05);
      at(["#tag", "#bm"], { opacity: 0, duration: 0.25 }, K.t_follow); at(["#tag", "#bm"], { opacity: 1, duration: 0.3 }, K.t_or);
      tl.set("#src", { visibility: "hidden" }, K.t_follow); tl.set("#src", { visibility: "visible" }, K.t_or);
      zoomTo(1.1, K.t_or, K.t_because - K.t_or, "sine.inOut"); zoomTo(1.045, K.t_because, DUR - K.t_because, "sine.inOut");
      fin(claim, { opacity: 0, y: 30, scale: 1 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: E }, K.t_because + 0.4);

      fin("#prog", { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: "none" }, 0);

      // ---------- captions: karaoke; each word lands in the mood of its line ----------
      const CAPS = window.CAPS || [];
      CAPS.forEach((ch) => {
        if (ch.t0 >= K.t_why - 0.1 && ch.t0 < K.t_weird - 0.1) return;          // the typed question is the caption there
        const c = el("div", "cap", ch.t0 >= K.t_ask - 0.1 && ch.t0 < K.t_word - 0.1 ? "top:300px" : "", "", $("#caps"));   // above the phone while the thumb types
        ch.w.forEach((x) => { const s = el("span", "cw dim", "", x.d, c); x.el = s; });
        tl.set(c, { opacity: 1 }, ch.t0); tl.set(c, { opacity: 0 }, ch.t1);
        ch.w.forEach((x) => {
          const m = moodName(x.s + 0.01), M = MOOD[m];
          const col = x.emph ? M.acc : (m === "curious" || m === "surprised" ? "#fff" : M.acc);
          tl.set(x.el, { className: "cw", color: col }, x.s);
          if (["amused", "playful", "surprised"].includes(m)) fin(x.el, { scale: 1.3, y: -8 }, { scale: 1.04, y: 0, duration: 0.18, ease: "back.out(3)" }, x.s);
          else if (m === "softly" || m === "warmly") fin(x.el, { opacity: 0.4, y: 6 }, { opacity: 1, y: 0, duration: 0.3, ease: "sine.out" }, x.s);
          else if (m === "eerie") fin(x.el, { x: -7, skewX: 12 }, { x: 0, skewX: 0, duration: 0.2, ease: "steps(5)" }, x.s);
          else tl.set(x.el, { scale: 1.04 }, x.s);
          if (!x.emph && m !== "curious" && m !== "surprised") tl.set(x.el, { color: "#fff" }, x.e + 0.02);
          if (!x.emph) tl.set(x.el, { scale: 1 }, x.e + 0.02);
          const P = POPS.find((p) => Math.abs(p.t - x.s) < 0.05);
          if (P) { tl.set(x.el, { className: "cw pop", backgroundColor: P.col, color: "#0b0c10" }, x.s);
            fin(x.el, { scale: 1 }, { scale: 1.15, duration: 0.15, ease: "power2.out", yoyo: true, repeat: 1 }, x.s); }
        });
      });
      gsap.set(claim, { opacity: 1 });
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
