<!doctype html>
<html lang="en" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/js/gsap.min.js"></script>
    <script src="captions.js"></script>
    <link rel="stylesheet" href="assets/base.css" />
    <style>
      /* ---------- the footage plate (make_plate.py), held by hand ---------- */
      #hand { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; transform-origin: 540px 760px; }
      #plate { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; object-fit: cover; }
      #fx { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
      .abs { position: absolute; }
      .mono { font-family: "Mono", monospace; font-weight: 700; letter-spacing: 0.08em; }
      .card { position: absolute; border-radius: 30px; background: rgba(18,20,27,0.9); border: 2px solid rgba(255,255,255,0.14);
        box-shadow: 0 40px 100px rgba(0,0,0,0.6); backdrop-filter: blur(14px); opacity: 0; }
      .chip { position: absolute; display: inline-flex; align-items: center; gap: 12px; padding: 10px 18px; border-radius: 12px;
        background: rgba(6,8,12,0.88); border: 2px solid currentColor; color: var(--lime); font-family: "Mono", monospace; font-weight: 700;
        font-size: 24px; letter-spacing: 0.08em; white-space: nowrap; opacity: 0; }
      .chip svg { height: 30px; width: auto; }
      .logo { display: inline-flex; align-items: center; justify-content: center; border-radius: 14px; background: #f40009; padding: 8px 14px; }
      .logo svg { height: 34px; width: auto; color: #fff; }
      .logo path { stroke: #fff; stroke-width: 0.25; }
      .hl { position: absolute; left: 40px; width: 640px; padding: 20px 24px 22px; border-radius: 24px; background: rgba(22,10,12,0.92);
        border: 2px solid rgba(255,107,107,0.75); box-shadow: 0 24px 60px rgba(0,0,0,0.55); opacity: 0; transform-origin: 0 50%; }
      .hl .o { font-family: "Mono", monospace; font-weight: 700; font-size: 21px; letter-spacing: 0.1em; color: #ff8f8f; }
      .hl .h { margin-top: 8px; font-weight: 850; font-size: 36px; line-height: 1.12; letter-spacing: -0.015em; color: #fff; }
      .hl .h b { color: #ff6b6b; }
      #claim { position: absolute; left: 56px; top: 286px; width: 968px; transform-origin: 50% 0; }
      #claim .k { display: inline-flex; align-items: center; gap: 16px; padding: 8px 18px 8px 8px; border-radius: 16px; background: rgba(8,9,14,0.78);
        font-family: "Mono", monospace; font-weight: 700; font-size: 25px; letter-spacing: 0.1em; color: #e8e9ee; }
      #claim .t { margin-top: 14px; font-weight: 900; font-size: 112px; line-height: 0.95; letter-spacing: -0.05em; color: #fff;
        text-shadow: 0 8px 40px rgba(0,0,0,0.7); text-transform: uppercase; }
      #claim .t .red { display: inline-block; background: #ff6b6b; color: #0b0c10; padding: 0 18px; border-radius: 18px; }
      .big { font-weight: 900; letter-spacing: -0.05em; line-height: 1; color: #fff; }
      .odo { display: inline-flex; }
      .odo .dg { display: inline-block; overflow: hidden; }
      .odo .dg .col { display: flex; flex-direction: column; }
      .odo .dg .col span { display: block; text-align: center; }
      .bar { position: absolute; height: 74px; border-radius: 16px; transform-origin: 0 50%; }
      .lbl { position: absolute; font-family: "Mono", monospace; font-weight: 700; font-size: 26px; letter-spacing: 0.08em; color: #c9ccd6; white-space: nowrap; }
      .stamp { position: absolute; font-weight: 900; letter-spacing: -0.03em; border-radius: 22px; padding: 6px 26px; border: 8px solid currentColor; opacity: 0; }
      .tile { position: absolute; width: 300px; height: 300px; border-radius: 18px; overflow: hidden; border: 3px solid rgba(124,196,255,0.8);
        box-shadow: 0 18px 40px rgba(0,0,0,0.6); opacity: 0; background-size: cover; background-position: center; }
      .dots { position: absolute; display: grid; grid-template-columns: repeat(20, 30px); gap: 8px; }
      .dots i { display: block; width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,0.12); }
      .capbg { position: absolute; left: 30px; top: 1238px; width: 1020px; height: 230px; border-radius: 34px; background: rgba(6,7,11,0.72);
        backdrop-filter: blur(10px); opacity: 0; }
      .poll { position: absolute; display: inline-flex; align-items: center; gap: 14px; padding: 18px 30px; border-radius: 999px; font-weight: 900; font-size: 44px;
        letter-spacing: -0.01em; color: #0b0c10; box-shadow: 0 16px 40px rgba(0,0,0,0.5); opacity: 0; }

      /* UI over everything */
      .vig { position: absolute; inset: 0; background: radial-gradient(ellipse 85% 78% at 50% 45%, rgba(4,5,10,0) 58%, rgba(4,5,10,0.55) 100%); }
      .botshade { position: absolute; left: 0; top: 1180px; width: 1080px; height: 740px;
        background: linear-gradient(180deg, rgba(4,5,10,0) 0%, rgba(4,5,10,0.55) 25%, rgba(4,5,10,0.85) 100%); }
      .topshade { position: absolute; left: 0; top: 0; width: 1080px; height: 300px; background: linear-gradient(180deg, rgba(4,5,10,0.75) 0%, rgba(4,5,10,0.4) 70%, rgba(4,5,10,0) 100%); }
      .edge { position: absolute; inset: 0; opacity: 0; }
      .grain { position: absolute; inset: 0; background-image: url("assets/grain.png"); opacity: 0.09; mix-blend-mode: overlay; }
      .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
      .tag2 { position: absolute; left: 40px; top: 150px; display: inline-flex; align-items: center; gap: 12px; padding: 12px 22px 12px 18px;
        border: 2px solid rgba(255,255,255,0.16); border-radius: 999px; background: rgba(8,9,14,0.7); font-family: "Mono", monospace; font-weight: 700;
        font-size: 26px; letter-spacing: 0.08em; color: var(--ink); }
      .tag2 .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--pink); box-shadow: 0 0 14px var(--pink); }
      .brand { position: absolute; right: 40px; top: 168px; font-family: "Mono", monospace; font-weight: 700; font-size: 22px; letter-spacing: 0.08em; color: rgba(245,245,242,0.78); }
      .src { position: absolute; right: 40px; top: 214px; padding: 6px 12px; border-radius: 8px; font-family: "Mono", monospace; font-weight: 700; font-size: 18px;
        letter-spacing: 0.08em; background: rgba(6,8,12,0.75); opacity: 0; white-space: nowrap; }
      .rec { position: absolute; left: 40px; top: 224px; display: inline-flex; align-items: center; gap: 10px; font-family: "Mono", monospace; font-weight: 700;
        font-size: 20px; letter-spacing: 0.1em; color: #fff; opacity: 0.0; }
      .rec .d { width: 14px; height: 14px; border-radius: 50%; background: #ff4b4b; }

      /* captions: karaoke, with keyword pops (the word bounces 100-115-100 % on a coloured box) */
      #caps { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }
      .cap { position: absolute; left: 40px; width: 1000px; top: 1262px; text-align: center; opacity: 0; font-weight: 900; font-size: 84px; text-transform: uppercase;
        letter-spacing: -0.02em; line-height: 1.0; color: #fff; text-shadow: 0 6px 26px rgba(0,0,0,0.6), 0 2px 4px rgba(0,0,0,0.55);
        -webkit-text-stroke: 14px rgba(8,9,14,0.85); paint-order: stroke fill; }
      .cw { display: inline-block; margin: 0 0.12em; border-radius: 14px; }
      .cw.dim { opacity: 0.55; }
      .cw.pop { padding: 0 0.14em; -webkit-text-stroke: 0; }

      /* end card */
      #end { position: absolute; inset: 0; opacity: 0; }
      #end .dim { position: absolute; inset: 0; background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(5,6,10,0.45), rgba(5,6,10,0.78)); }
      .mark { position: absolute; left: 430px; top: 470px; width: 220px; height: 220px; border-radius: 52px; background: var(--lime);
        display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding-bottom: 50px; box-shadow: 0 0 80px rgba(200,255,77,0.45); }
      .mark .one { font-weight: 900; font-size: 154px; line-height: 0.73; color: #0b0c10; letter-spacing: -0.06em; }
      .mark .cur { width: 42px; height: 16px; border-radius: 3px; background: #0b0c10; }
      .etitle { position: absolute; left: 0; width: 1080px; text-align: center; font-weight: 900; letter-spacing: -0.05em; line-height: 0.95; white-space: nowrap; }
      .cta { display: inline-flex; align-items: center; gap: 16px; padding: 22px 36px; border-radius: 999px; background: var(--lime);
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
        <div class="vig"></div>
        <div class="edge" id="amber" style="box-shadow: inset 0 0 170px 46px rgba(255,181,71,0.45)"></div>
        <div class="edge" id="redge" style="box-shadow: inset 0 0 170px 46px rgba(255,107,107,0.38)"></div>
        <div class="topshade"></div>
        <div class="botshade"></div>
        <div class="grain" id="grain"></div>
        <div class="progress" id="prog" style="background:var(--lime)"></div>
        <div class="tag2" id="tag"><span class="dot"></span>BRAND × AI · STORY</div>
        <div class="brand" id="bm">@ONEAITRICK</div>
        <div class="src" id="src"></div>
        <div id="end">
          <div class="dim"></div>
          <div class="mark" id="mark"><span class="one">1</span><span class="cur"></span></div>
          <div class="etitle" id="ename" style="top:760px;font-size:110px">One <span style="color:var(--lime)">AI</span> Trick</div>
          <div class="etitle" id="ehandle" style="top:890px;font-family:Mono, monospace;font-weight:500;font-size:40px;letter-spacing:0.04em;color:var(--muted)">@oneaitrick</div>
          <div style="position:absolute;left:0;top:990px;width:1080px;display:flex;justify-content:center"><div class="cta" id="fol">+ Follow for AI, explained</div></div>
        </div>
        <div class="capbg" id="capbg"></div>
        <div id="caps"></div>
        <div class="flash" id="flash"></div>
        <div class="fontwarm"><span style="font-family:InterV;font-weight:900">Aa</span><span style="font-family:Mono;font-weight:700">Aa</span><span style="font-family:'EB Garamond';font-style:italic">Aa</span></div>
      </div>
      <audio id="mix" src="assets/mix.wav" data-start="0" data-duration="%DUR%" data-volume="1"></audio>
    </div>

    <script>
      const DUR = %DUR%;
      const K = %KEYS%, SEG = %SEG%, LOGO = %LOGO%, POPS = %POPS%;
      K.ws = (w, n, after) => { n = n || 1; after = after || 0; let k = 0;
        for (const x of WORDS) if (x[0] === w && x[1] >= after - 1e-6 && ++k === n) return x[1];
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

      // ---------- the seek-safe painter: one clock drives the handheld sway ----------
      const PAINT = [];
      const clock = { t: 0 };
      tl.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate() { const T = clock.t; PAINT.forEach((f) => f(T)); } }, 0);
      const noise = (t, f, s) => Math.sin(t * f * 6.283 + s) * 0.6 + Math.sin(t * f * 2.71 * 6.283 + s * 1.7) * 0.3 + Math.sin(t * f * 5.3 * 6.283 + s * 2.3) * 0.1;
      // handheld: a few px and a fraction of a degree, a touch stronger on the phone shots; ZOOM is the push/punch on top
      const ZOOM = { z: 1.045 };
      const segAt = (t) => SEG.find((s) => t >= s.t0 && t < s.t1) || SEG[SEG.length - 1];
      PAINT.push((t) => {
        const s = segAt(t), k = ["phone", "tv", "full"].includes(s.kind) ? 1 : 0.55;
        const x = 7 * k * noise(t, 0.45, 1.3), y = 6 * k * noise(t, 0.38, 4.1), r = 0.32 * k * noise(t, 0.3, 2.2);
        $("#hand").style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${ZOOM.z.toFixed(4)})`;
      });
      const zoomTo = (z, t, d, ease) => at(ZOOM, { z, duration: d || 0.2, ease: ease || "power2.out" }, t);
      const punch = (t, z) => { zoomTo(z || 1.11, t, 0.16, "power3.out"); zoomTo(1.045, t + 0.16, 0.5, IO); };

      // ---------- source chips (top right): REAL footage or the AI-made b-roll ----------
      const SRC = [];
      SEG.forEach((s) => {
        const ai = s.src && s.src.startsWith("flow") ? (s.kind === "phone" || s.kind === "tv" ? "AI ILLUSTRATION · AD: REAL" : "AI ILLUSTRATION") : null;
        const real = { rec1: "REAL · COCA-COLA 1995", rec2: "REAL · COCA-COLA AI AD 2024", rec3: "REAL · COCA-COLA AI AD 2025",
          rec4: "REAL · COCA-COLA US 2026", rec5v: "REAL · COCA-COLA AI AD 2026", rec5w: "REAL · COCA-COLA AI AD 2026" }[s.src];
        SRC.push({ t0: s.t0, t1: s.t1, txt: ai || real || "", col: ai ? "#7cc4ff" : "#c8ff4d" });
      });
      PAINT.push((t) => { const c = SRC.find((s) => t >= s.t0 && t < s.t1); const e = $("#src");
        if (!c || !c.txt) { e.style.opacity = 0; return; } if (e.textContent !== c.txt) e.textContent = c.txt; e.style.color = c.col; e.style.opacity = 0.9; });

      // ---------- odometer numbers ----------
      const odo = (parent, text, fs, col, css) => {   // a column of digits per digit; non-digits stay put
        const w = el("div", "odo big", (css || "") + `;font-size:${fs}px;color:${col || "#fff"}`, "", parent);
        const cols = [];
        for (const ch of text) {
          if (/[0-9]/.test(ch)) { const d = el("span", "dg", `height:${fs}px;line-height:${fs}px`, "", w);
            const c = el("div", "col", "", Array.from({ length: 30 }, (_, i) => `<span style="height:${fs}px;line-height:${fs}px">${i % 10}</span>`).join(""), d);
            cols.push({ c, v: +ch }); }
          else el("span", "", `height:${fs}px;line-height:${fs}px`, ch, w);
        }
        w.roll = (t0, d, from) => cols.forEach((o, i) => { const start = from === undefined ? 10 + ((o.v + 3 + i * 2) % 10) : from;
          fin(o.c, { y: -start * fs }, { y: -(20 + o.v) * fs, duration: d + 0.08 * i, ease: "power3.out" }, t0); });
        w.set = (v) => cols.forEach((o) => gsap.set(o.c, { y: -(20 + v) * fs }));
        cols.forEach((o) => gsap.set(o.c, { y: -(20 + o.v) * fs }));
        return w;
      };

      // =====================================================================================================
      // 0-5.8: frame one. The phone, the AI ad, the headlines; the claim; the slow-motion ramp; the test card
      // =====================================================================================================
      const claim = el("div", "", "", `<div class="k"><span class="logo">${LOGO}</span>AI CHRISTMAS AD · 3RD YEAR</div>
        <div class="t">The internet<br><span class="red">hates</span> it</div>`);
      claim.id = "claim";
      const HL = [["TECHRADAR", "Coca-Cola's ad is now a <b>soulless</b> and creepy dystopian nightmare"],
                  ["VNEXPRESS", "Coca-Cola slammed again for '<b>soulless</b>' AI-generated Christmas ad"],
                  ["CREATIVE BLOQ", "Coca-Cola's AI ad just ruined Christmas... again"]];
      const hls = HL.map(([o, h], i) => el("div", "hl", `top:${630 + i * 192}px;transform:rotate(${[-2.5, 1.5, -1][i]}deg)`, `<div class="o">${o}</div><div class="h">${h}</div>`));
      hls.forEach((h, i) => fin(h, { opacity: 0, x: -120, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 0.3, ease: "back.out(1.6)" }, [0.4, 0.9, 1.4][i]));
      hls.forEach((h, i) => at(h, { x: -900, opacity: 0, duration: 0.3, ease: "power2.in" }, K.t_but + 0.04 * i));
      at("#redge", { opacity: 0.7, duration: 0.3 }, 0.4); at("#redge", { opacity: 0, duration: 0.3 }, K.t_but);
      at(claim, { opacity: 0, y: -40, scale: 0.92, duration: 0.3, ease: "power2.in" }, K.t_but);
      punch(K.t_but, 1.12);
      // the test card: 5.7 stars out of a possible 5.9
      const tc = el("div", "card", "left:110px;top:560px;width:860px;height:420px");
      el("div", "lbl", "left:44px;top:40px;color:#c8ff4d", "REAL TEST · 300 VIEWERS · 2026", tc);
      const o57 = odo(tc, "5.7", 230, "#fff", "position:absolute;left:44px;top:108px");
      el("div", "big", "position:absolute;left:400px;top:150px;font-size:150px;color:#c8ff4d", "★", tc);
      el("div", "lbl", "left:44px;top:350px", "OUT OF A POSSIBLE 5.9", tc);
      fin(tc, { opacity: 0, y: 220 }, { opacity: 1, y: 0, duration: 0.4, ease: E }, 3.66);
      o57.roll(3.72, 0.75);
      hide(tc, K.t_its - 0.12, 0.15);

      // =====================================================================================================
      // 5.8-12.4: 1995, then the glitch match cut into the AI remake
      // =====================================================================================================
      const c95 = el("div", "chip", "left:40px;top:372px;color:#f5f5f2", `<span class="logo" style="padding:4px 10px">${LOGO}</span>1995 · THE ORIGINAL`);
      show(c95, K.t_its + 0.12, 0.3, -16); hide(c95, K.t_since - 0.05, 0.1);
      const hac = el("div", "abs", "left:0;top:1080px;width:1080px;text-align:center;font-family:'EB Garamond',serif;font-style:italic;font-weight:700;font-size:86px;color:#fff;text-shadow:0 6px 30px rgba(0,0,0,0.8);opacity:0;letter-spacing:0.01em", "");
      const HAC = "Holidays are coming";
      [...HAC].forEach((ch, i) => { const s = el("span", "", "opacity:0", ch === " " ? "&nbsp;" : ch, hac); fin(s, { opacity: 0 }, { opacity: 1, duration: 0.01 }, K.ws('"Holidays') + i * 0.045); });
      tl.set(hac, { opacity: 1 }, K.ws('"Holidays') - 0.01); hide(hac, K.t_since - 0.05, 0.1);
      const cai = el("div", "chip", "left:40px;top:372px;color:#7cc4ff", `<span class="logo" style="padding:4px 10px">${LOGO}</span>REMADE WITH AI`);
      show(cai, K.t_since + 0.08, 0.2, 0);
      const yr = el("div", "chip", "left:40px;top:1072px;color:#7cc4ff;font-size:44px;padding:10px 22px", "");
      const yrN = odo(yr, "2024", 54, "#7cc4ff", "font-family:Mono,monospace;letter-spacing:0.04em");
      show(yr, 10.35, 0.2, 10);
      const yrCols = yrN.querySelectorAll(".dg .col"); const lastCol = yrCols[3];
      gsap.set(lastCol, { y: -(20 + 4) * 54 });
      fin(lastCol, { y: -(20 + 4) * 54 }, { y: -(20 + 5) * 54, duration: 0.25, ease: "power3.out" }, 11.0);
      fin(lastCol, { y: -(20 + 5) * 54 }, { y: -(20 + 6) * 54, duration: 0.25, ease: "power3.out", immediateRender: false }, 11.5);
      hide([cai, yr], K.t_plan - 0.05, 0.15);

      // =====================================================================================================
      // 12.4-15.4: people plan it (Coke's own line), AI makes the shots (frames from the AI ads)
      // =====================================================================================================
      const pp = el("div", "card", "left:60px;top:300px;width:960px;height:430px");
      el("div", "big", "position:absolute;left:44px;top:46px;font-size:100px;text-transform:uppercase", "People<br>plan it", pp);
      el("div", "abs", "left:44px;top:276px;width:870px;font-size:40px;font-weight:700;line-height:1.2;color:#e9eaf0;font-style:italic", "“…has and always will be <span style='color:#c8ff4d'>human-led.</span>”", pp);
      el("div", "lbl", "left:44px;top:380px;font-size:21px;color:#9a9ca6", "COCA-COLA · NEWS RELEASE · 3 NOV 2025", pp);
      fin(pp, { opacity: 0, y: 140 }, { opacity: 1, y: 0, duration: 0.4, ease: E }, K.t_plan);
      const TILES = %TILES%;
      const tiles = TILES.map((f, i) => el("div", "tile", `left:${48 + (i % 3) * 330}px;top:${770 + Math.floor(i / 3) * 0}px;width:${300}px;height:${200}px;background-image:url(${f});` +
        `top:${760 + Math.floor(i / 3) * 216}px`));
      tiles.forEach((tt, i) => fin(tt, { opacity: 0, rotationY: -80, scale: 0.85 }, { opacity: 1, rotationY: 0, scale: 1, duration: 0.25, ease: E }, 13.8 + 0.14 * i));
      const ams = el("div", "chip", "left:330px;top:1196px;color:#7cc4ff;font-size:26px", "AI MAKES THE SHOTS");
      show(ams, K.ws("AI", 1, 13.7), 0.25, 10);
      hide([pp, ...tiles, ams], K.t_online - 0.08, 0.15);

      // =====================================================================================================
      // 15.4-21.7: SOULLESS (the scrolling feed is in the plate); the boss's quote
      // =====================================================================================================
      at("#redge", { opacity: 1, duration: 0.25 }, K.ws("SOULLESS.")); at("#redge", { opacity: 0, duration: 0.4 }, K.t_boss);
      const q = el("div", "card", "left:60px;top:430px;width:960px;height:560px");
      el("div", "big", "position:absolute;left:44px;top:24px;font-size:170px;color:#c8ff4d;font-family:'EB Garamond',serif", "“", q);
      el("div", "abs", "left:44px;top:150px;width:880px;font-size:62px;font-weight:850;line-height:1.1;letter-spacing:-0.025em;color:#fff",
        "one of our top-tested ads in history, <span style='color:#c8ff4d'>period.</span>", q);
      el("div", "abs", "left:44px;top:390px;font-size:34px;font-weight:800;color:#fff", "Islam ElDessouky", q);
      el("div", "lbl", "left:44px;top:440px;font-size:21px", "GLOBAL VP, CREATIVE · COCA-COLA", q);
      el("div", "lbl", "left:44px;top:480px;font-size:21px;color:#9a9ca6", "MARKETING DIVE · 5 NOV 2025", q);
      fin(q, { opacity: 0, y: 60, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: E }, K.t_boss + 0.05);
      zoomTo(1.1, K.t_boss, 3.5, "sine.inOut");
      hide(q, K.t_weird - 0.08, 0.15); tl.set(ZOOM, { z: 1.045 }, K.t_weird);

      // =====================================================================================================
      // 21.7-36.2: the weird part. The test: 300 dots, 5.7 stars, the bars
      // =====================================================================================================
      const dc = el("div", "card", "left:110px;top:300px;width:860px;height:830px");
      el("div", "lbl", "left:46px;top:36px;color:#c8ff4d", "UK TEST · NOV 2026 · SYSTEM1", dc);
      const cnt = el("div", "big", "position:absolute;left:46px;top:78px;font-size:96px", "0", dc);
      el("div", "lbl", "left:250px;top:116px", "PEOPLE", dc);
      const dots = el("div", "dots", "left:52px;top:210px", "", dc);   // 20 x 15 = 300
      const DOT = []; for (let i = 0; i < 300; i++) DOT.push(el("i", "", "", "", dots));
      fin(dc, { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 0.35, ease: E }, K.t_an);
      const D0 = K.t_an + 0.25, D1 = D0 + 3.1;
      PAINT.push((t) => { const u = Math.max(0, Math.min(1, (t - D0) / (D1 - D0))); const n = Math.round(300 * Math.pow(u, 0.9));
        if (DOT._n !== n) { DOT.forEach((d, i) => (d.style.background = i < n ? "#c8ff4d" : "rgba(255,255,255,0.12)")); DOT._n = n; cnt.textContent = n; } });
      // the dots fold into the star meter
      const sm = el("div", "card", "left:110px;top:330px;width:860px;height:600px");
      el("div", "lbl", "left:46px;top:40px;color:#c8ff4d", "STAR RATING · 1 TO 5.9", sm);
      const o57b = odo(sm, "5.7", 240, "#fff", "position:absolute;left:46px;top:100px");
      el("div", "big", "position:absolute;left:420px;top:150px;font-size:150px;color:#c8ff4d", "★", sm);
      const track = el("div", "abs", "left:46px;top:400px;width:768px;height:30px;border-radius:15px;background:rgba(255,255,255,0.12)", "", sm);
      const fill = el("div", "abs", "left:0;top:0;width:768px;height:30px;border-radius:15px;background:#c8ff4d;transform-origin:0 50%", "", track);
      const maxT = el("div", "abs", "left:766px;top:-16px;width:6px;height:62px;border-radius:3px;background:#fff;opacity:0", "", track);
      const maxL = el("div", "lbl", "left:640px;top:450px;color:#fff;opacity:0", "MAX 5.9", sm);
      const prev = el("div", "lbl", "left:46px;top:520px;color:#9a9ca6;opacity:0", "2024: 5.9 · 2025: 5.9", sm);
      at(dc, { opacity: 0, scale: 0.8, duration: 0.25, ease: "power2.in" }, K.ws("It", 1, 27.0) - 0.1);
      fin(sm, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.35, ease: E }, K.ws("It", 1, 27.0) + 0.1);
      o57b.roll(27.55, 0.85);
      fin(fill, { scaleX: 0 }, { scaleX: (5.7 - 1) / (5.9 - 1), duration: 1.0, ease: E }, 27.5);
      show(maxT, K.ws("possible") + 0.05, 0.2, 0); show(maxL, K.ws("possible") + 0.1, 0.25, 10); show(prev, 30.3, 0.3, 10);
      // the bars: felt happy, against the average UK TV ad (no number: the source gives none)
      const bc = el("div", "card", "left:70px;top:360px;width:940px;height:620px");
      el("div", "lbl", "left:44px;top:40px;color:#c8ff4d", "FELT HAPPY WATCHING", bc);
      el("div", "lbl", "left:44px;top:120px;color:#fff;font-size:28px", "COKE'S AI AD 2026", bc);
      const b1 = el("div", "bar", "left:44px;top:170px;width:820px;background:#c8ff4d", "", bc);
      const b1n = el("div", "big", "position:absolute;left:600px;top:260px;font-size:110px;color:#c8ff4d;opacity:0", "68%", bc);
      el("div", "lbl", "left:44px;top:330px;color:#fff;font-size:28px", "AVERAGE UK TV AD", bc);
      const b2 = el("div", "bar", "left:44px;top:380px;width:430px;background:#5b5f6b", "", bc);
      const br = el("div", "abs", "left:480px;top:378px;width:340px;height:80px;border:6px solid #fff;border-left:0;border-radius:0 18px 18px 0;opacity:0", "", bc);
      const x2 = el("div", "big", "position:absolute;left:560px;top:470px;font-size:84px;color:#fff;opacity:0", "~×2", bc);
      el("div", "lbl", "left:44px;top:560px;font-size:20px;color:#9a9ca6", "SYSTEM1, VIA THE DRUM · 9 NOV 2026", bc);
      at(sm, { opacity: 0, x: -300, duration: 0.25, ease: "power2.in" }, K.ws("About") - 0.15);
      fin(bc, { opacity: 0, x: 300 }, { opacity: 1, x: 0, duration: 0.3, ease: E }, K.ws("About") - 0.05);
      fin(b1, { scaleX: 0 }, { scaleX: 0.68 / 0.68, duration: 0.9, ease: E }, K.ws("About") + 0.15);
      show(b1n, K.ws("HAPPY."), 0.25, 10);
      fin(b2, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: E }, K.ws("That's"));
      show(br, K.ws("double") - 0.05, 0.15, 0); show(x2, K.ws("double"), 0.2, 10);
      hide(bc, K.t_andrew - 0.1, 0.15);

      // =====================================================================================================
      // 36.2-42.8: Andrew Tindall (no photo): ruined his week, then his own company's test proved him wrong
      // =====================================================================================================
      const tn = el("div", "card", "left:70px;top:420px;width:940px;height:600px");
      el("div", "lbl", "left:44px;top:40px;color:#c8ff4d", "THE AD TESTER", tn);
      el("div", "big", "position:absolute;left:44px;top:90px;font-size:104px", "Andrew<br>Tindall", tn);
      el("div", "lbl", "left:44px;top:330px;font-size:23px", "SVP · SYSTEM1 · WRITING IN THE DRUM", tn);
      const tq = el("div", "abs", "left:44px;top:400px;width:620px;font-size:52px;font-weight:850;line-height:1.1;color:#fff;font-style:italic;opacity:0",
        "“I had to write I was <span style='color:#c8ff4d'>wrong.</span>”", tn);
      const sx = el("div", "stamp", "left:690px;top:150px;font-size:150px;color:#ff6b6b;transform:rotate(-10deg)", "✕", tn);
      const sv = el("div", "stamp", "left:690px;top:150px;font-size:150px;color:#c8ff4d;transform:rotate(-10deg)", "✓", tn);
      fin(tn, { opacity: 0, rotationY: 70, transformPerspective: 1600 }, { opacity: 1, rotationY: 0, duration: 0.4, ease: E }, K.t_andrew);
      fin(sx, { opacity: 0, scale: 2.2 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power4.out" }, K.ws("WEEK..."));
      punch(K.ws("WEEK..."), 1.08);
      show(tq, K.ws("until") + 0.1, 0.35, 16);
      at(sx, { opacity: 0, rotation: 80, scale: 0.4, duration: 0.18, ease: "power2.in" }, K.ws("wrong."));
      fin(sv, { opacity: 0, scale: 2, rotation: -40 }, { opacity: 1, scale: 1, rotation: -10, duration: 0.22, ease: "back.out(2)" }, K.ws("wrong.") + 0.08);
      hide(tn, K.t_real - 0.1, 0.12);

      // =====================================================================================================
      // 42.8-51.9: the "real" trucks; the freeze; Coke's own page; 3 props; 30,000 bulbs each; the Star Wars effects company
      // =====================================================================================================
      const rq = el("div", "chip", "left:40px;top:372px;color:#f5f5f2;font-size:34px", `<span class="logo" style="padding:4px 10px">${LOGO}</span><span id="rqt">REAL?</span>`);
      show(rq, K.t_real + 0.12, 0.25, -12);
      for (let i = 0; i < 4; i++) fin("#rqt", { opacity: 1 }, { opacity: 0.25, duration: 0.18, yoyo: true, repeat: 1 }, K.ws("miss?") - 0.6 + i * 0.36);
      fin(rq, { color: "#f5f5f2", rotationX: 0 }, { color: "#ffb547", rotationX: 360, duration: 0.4, ease: E }, K.t_they + 0.35);
      PAINT.push((t) => { const e = document.getElementById("rqt"); const v = t >= K.t_they + 0.55 ? "PROPS" : "REAL?"; if (e.textContent !== v) e.textContent = v; });
      hide(rq, K.t_1995 - 0.06, 0.1);
      const pg = el("div", "card", "left:60px;top:380px;width:960px;height:420px");
      el("div", "lbl", "left:44px;top:38px;color:#ffb547", "COCA-COLA'S OWN HISTORY PAGE", pg);
      el("div", "abs", "left:44px;top:100px;width:880px;font-size:60px;font-weight:850;line-height:1.12;letter-spacing:-0.02em;color:#fff",
        "“The first trucks in the Coca-Cola Caravan <span id='wer' style='border-radius:10px;padding:0 6px'>weren't even real.</span>”", pg);
      fin(pg, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.35, ease: E }, K.t_1995 + 0.05);
      fin("#wer", { backgroundColor: "rgba(255,181,71,0)", color: "#fff" }, { backgroundColor: "rgba(255,181,71,1)", color: "#0b0c10", duration: 0.35, ease: E }, K.t_1995 + 0.6);
      at(pg, { y: -60, scale: 0.86, duration: 0.4, ease: IO }, K.ws("PROPS...") - 0.1);
      const cp = el("div", "abs", "left:60px;top:860px;width:960px;display:flex;align-items:baseline;gap:22px;opacity:0", "");
      const o3 = odo(cp, "3", 200, "#ffb547"); el("div", "big", "font-size:110px;color:#ffb547;text-transform:uppercase", "props", cp);
      show(cp, K.ws("PROPS...") - 0.05, 0.3, 20); o3.roll(K.ws("PROPS...") - 0.05, 0.5);
      const cb = el("div", "abs", "left:60px;top:1060px;width:960px;display:flex;align-items:baseline;gap:18px;opacity:0", "");
      const o30 = odo(cb, "30,000+", 110, "#fff"); el("div", "big", "font-size:56px;color:#fff;text-transform:uppercase", "bulbs each", cb);
      show(cb, K.ws("plus") + 0.05, 0.3, 20); o30.roll(K.ws("plus") + 0.05, 1.2);
      const ilm = el("div", "chip", "left:60px;top:300px;color:#f5f5f2", "EFFECTS: INDUSTRIAL LIGHT &amp; MAGIC");
      at(pg, { opacity: 0, duration: 0.2 }, K.ws("Star") - 0.25);
      show(ilm, K.ws("Star") - 0.1, 0.3, -10);
      hide([cp, cb, ilm], K.t_xmas - 0.04, 0.06);

      // =====================================================================================================
      // 51.9-59.4: this Christmas: the snowy street, Enjoy Joy (US), the TV (UK)
      // =====================================================================================================
      const cx = el("div", "chip", "left:40px;top:372px;color:#f5f5f2;font-size:30px", "CHRISTMAS 2026");
      show(cx, K.t_xmas + 0.1, 0.25, -10); hide(cx, K.t_us - 0.05, 0.1);
      const cu = el("div", "chip", "left:40px;top:372px;color:#c8ff4d;font-size:30px", `<span class="logo" style="padding:4px 10px">${LOGO}</span>US · LIVE ACTION`);
      show(cu, K.t_us + 0.12, 0.25, -10);
      const og = el("div", "lbl", "left:40px;top:1070px;color:#e8e9ee;opacity:0", "“ENJOY JOY” · OGILVY FOR COCA-COLA · NOV 2026");
      show(og, K.t_us + 0.4, 0.3, 10);
      hide([cu, og], K.t_aitr - 0.05, 0.1);
      const ck = el("div", "chip", "left:40px;top:372px;color:#7cc4ff;font-size:30px", `<span class="logo" style="padding:4px 10px">${LOGO}</span>UK · AI TRUCKS · ON TV`);
      show(ck, K.ws("Still") - 0.05, 0.25, -10);
      zoomTo(1.1, K.t_aitr, K.t_catch - K.t_aitr, "sine.inOut");
      hide(ck, K.t_catch - 0.05, 0.1); tl.set(ZOOM, { z: 1.045 }, K.t_catch);

      // =====================================================================================================
      // 59.4-66.0: the catch: another tester (DAIVID) found less warmth; WHY? (the US news scrolls in the plate)
      // =====================================================================================================
      at("#amber", { opacity: 1, duration: 0.25 }, K.t_catch); at("#amber", { opacity: 0, duration: 0.4 }, K.t_so);
      punch(K.t_catch, 1.1);
      const wc = el("div", "card", "left:70px;top:380px;width:940px;height:640px");
      el("div", "lbl", "left:44px;top:40px;color:#ffb547", "INTENSE WARMTH · ANOTHER TESTER", wc);
      el("div", "lbl", "left:44px;top:120px;color:#fff;font-size:28px", "THE ORIGINAL", wc);
      const w1 = el("div", "bar", "left:44px;top:170px;width:560px;background:#7cc4ff", "", wc);
      const w1n = el("div", "big", "position:absolute;left:630px;top:166px;font-size:84px;color:#7cc4ff;opacity:0", "33%", wc);
      el("div", "lbl", "left:44px;top:300px;color:#fff;font-size:28px", "THE FIRST AI VERSIONS", wc);
      const w2 = el("div", "bar", "left:44px;top:350px;width:560px;border:5px dashed #ffb547;background:transparent", "", wc);
      const w2n = el("div", "big", "position:absolute;left:630px;top:350px;font-size:70px;color:#ffb547;opacity:0", "LOWER", wc);
      el("div", "lbl", "left:44px;top:480px;width:860px;white-space:normal;font-size:21px;line-height:1.35;color:#9a9ca6", "DAIVID · 3 DEC 2024 · NO EXACT NUMBER GIVEN FOR THE AI VERSIONS", wc);
      fin(wc, { opacity: 0, x: 300 }, { opacity: 1, x: 0, duration: 0.3, ease: E }, K.ws("Another") - 0.1);
      fin(w1, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: E }, K.ws("Another") + 0.2); show(w1n, K.ws("Another") + 0.5, 0.2, 0);
      fin(w2, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.6, ease: E }, K.ws("first", 1, 60.5)); show(w2n, K.ws("LESS"), 0.2, 0);
      hide(wc, K.t_why - 0.08, 0.15);
      const why = el("div", "stamp", "left:300px;top:640px;font-size:180px;color:#ff6b6b;transform:rotate(-8deg);background:rgba(8,9,14,0.6)", "WHY?");
      fin(why, { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power4.out" }, K.ws("WHY"));
      punch(K.ws("WHY"), 1.08);
      hide(why, K.t_so - 0.3, 0.15);

      // =====================================================================================================
      // 66.0-73.3: the question: the slow push into the phone; real or AI?
      // =====================================================================================================
      zoomTo(1.12, K.t_so, K.t_realtr - K.t_so, "sine.inOut");
      tl.set(ZOOM, { z: 1.03 }, K.t_realtr);
      const pr = el("div", "poll", "left:640px;top:660px;background:#c8ff4d", "REAL");
      const pa = el("div", "poll", "left:640px;top:1130px;background:#7cc4ff", "AI");
      const lr = el("div", "chip", "left:160px;top:316px;color:#c8ff4d", "1995 · REAL TRUCKS");
      const la = el("div", "chip", "left:160px;top:786px;color:#7cc4ff", "2026 · AI TRUCKS");
      show([lr, la], K.t_realtr + 0.1, 0.25, -10);
      fin(pr, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" }, K.t_realtr + 0.12);
      pop(pr, K.ws("trucks...", 1, 70.9), 0.9);
      fin(pa, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, K.ws("trucks?", 1, 72.0) - 0.05);
      pop(pa, K.ws("trucks?", 1, 72.0), 0.9);
      hide([pr, pa, lr, la], K.t_word - 0.08, 0.12);

      // =====================================================================================================
      // 73.3-end: the hidden word, the end card over the first frame, and the loop back into frame one
      // =====================================================================================================
      const tw = el("div", "abs", "left:290px;top:300px;padding:14px 30px;border-radius:999px;border:4px dashed #c8ff4d;background:rgba(8,9,14,0.75);font-weight:900;font-size:52px;color:#c8ff4d;opacity:0", "THE WORD? ____");
      fin(tw, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.3, ease: E }, K.ws("never", 1, 74.0));
      const cbub = el("div", "abs", "left:820px;top:380px;width:120px;height:96px;border-radius:30px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;color:#0b0c10;letter-spacing:0.08em;opacity:0;box-shadow:0 14px 30px rgba(0,0,0,0.5)", "•••");
      fin(cbub, { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.2)" }, K.ws("Comment"));
      hide([tw, cbub], K.t_follow - 0.1, 0.2);
      // end card over the mirrored first frame
      fin("#end", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: E }, K.t_follow);
      fin("#mark", { scale: 0.5, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.8)" }, K.t_follow);
      fin("#fol", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" }, K.t_follow + 0.8);
      at("#end", { opacity: 0, duration: 0.3, ease: "power2.in" }, K.ws("Because") - 0.1);
      // the tag, handle and source chip step aside while the end card is up
      at(["#tag", "#bm"], { opacity: 0, duration: 0.25 }, K.t_follow); at(["#tag", "#bm"], { opacity: 1, duration: 0.3 }, K.ws("Because") - 0.1);
      tl.set("#src", { visibility: "hidden" }, K.t_follow); tl.set("#src", { visibility: "visible" }, K.ws("Because"));
      // the claim builds back so the last frame is frame one
      fin(claim, { opacity: 0, y: 30, scale: 1 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: E }, K.ws("Because") + 0.6);

      // ---------- a dark band behind the captions while the headline feed scrolls under them ----------
      SEG.filter((s) => s.ins && s.ins.startsWith("feed")).forEach((s) => {
        fin("#capbg", { opacity: 0 }, { opacity: 1, duration: 0.2 }, s.t0 + 0.05); at("#capbg", { opacity: 0, duration: 0.15 }, s.t1 - 0.12); });

      // ---------- progress bar, tag ----------
      fin("#prog", { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: "none" }, 0);

      // ---------- captions ----------
      const CAPS = window.CAPS || [];
      CAPS.forEach((ch) => {
        const c = el("div", "cap", "", "", $("#caps"));
        ch.w.forEach((x) => { const s = el("span", "cw dim", "", x.d, c); x.el = s; });
        tl.set(c, { opacity: 1 }, ch.t0); tl.set(c, { opacity: 0 }, ch.t1);
        ch.w.forEach((x) => {
          tl.set(x.el, { className: "cw", color: x.emph ? "#c8ff4d" : "#fff", scale: x.emph ? 1.08 : 1.04 }, x.s);
          if (!x.emph) tl.set(x.el, { scale: 1, color: "#fff" }, x.e + 0.02);
          const P = POPS.find((p) => Math.abs(p.t - x.s) < 0.05);
          if (P) { tl.set(x.el, { className: "cw pop", backgroundColor: P.col, color: "#0b0c10" }, x.s);
            fin(x.el, { scale: 1 }, { scale: 1.15, duration: 0.15, ease: "power2.out", yoyo: true, repeat: 1 }, x.s); }
        });
      });
      // frame-one state on the DOM (a tl.set at 0 reverts when the renderer seeks back to frame 0)
      gsap.set(claim, { opacity: 1 });
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
