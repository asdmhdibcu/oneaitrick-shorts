/* How to Succeed in Relationships · the motion graphics. Abstract shapes only (no emoji, no cartoon stand-ins);
 * at most one text element each, registered with E.txt through E.label / E.numCard. All drawn in code. */
(function () {
  const C = () => HR.COL;
  const G = (window.GFX = {});

  // "_ / 10" — the viewer's score; o.pair shows before → after
  G.score = function (E, p, t0, t1, o) {
    o = o || {};
    const c = E.div(p, "abs", "position:absolute;left:960px;top:440px;white-space:nowrap;font-weight:900;font-size:230px;letter-spacing:-0.04em;opacity:0"); gsap.set(c, { xPercent: -50, yPercent: -50 });
    c.innerHTML = o.pair ? `<span class="cur">_</span><span style="color:#6B6F7A"> / 10</span><span style="color:#C8FF4D"> → </span><span class="cur">_</span><span style="color:#6B6F7A"> / 10</span>`
      : `<span class="cur" style="color:#C8FF4D">_</span><span style="color:#6B6F7A"> / 10</span>`;
    if (o.pair) c.style.fontSize = "170px";
    E.tl.fromTo(c, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.4)" }, t0);
    c.querySelectorAll(".cur").forEach((cu) => { for (let t = t0 + 0.8; t < t1 - 0.3; t += 0.9) E.tl.to(cu, { opacity: 0.15, duration: 0.12, yoyo: true, repeat: 1 }, t); });
    if (o.drip) { // the score leaking: lime drops fall from the cursor
      for (let i = 0; i < 6; i++) { const d = E.div(p, "abs", `position:absolute;left:${o.pair ? 760 : 812}px;top:520px;width:16px;height:22px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#C8FF4D;opacity:0`);
        E.tl.fromTo(d, { opacity: 0, y: 0 }, { opacity: 0.9, y: 40, duration: 0.3 }, o.drip + i * 0.55); E.tl.to(d, { y: 330, opacity: 0, duration: 0.9, ease: "power2.in" }, o.drip + i * 0.55 + 0.3); E.sfx(o.drip + i * 0.55 + 0.9, "drop", { g: 0.1 }); }
    }
    E.tl.to(c, { opacity: 0, duration: 0.4 }, t1);
    E.txt(t0, t1 + 0.4, "score card"); E.sfx(t0, "pop", { g: 0.2 });
    return c;
  };

  // you and the people you need: two rings, one line; the line turns red on "hurt"
  G.link = function (E, p, t, o) {
    o = o || {};
    const s = E.svg(p, 1920, 1080, `<line class="ln" x1="700" y1="450" x2="1220" y2="450" stroke="#C8FF4D" stroke-width="10" stroke-linecap="round"/>
      <g class="a" transform="translate(600 450)"><circle r="96" fill="#14161D" stroke="#7CC4FF" stroke-width="8"/><circle r="30" fill="#7CC4FF"/></g>
      <g class="b" transform="translate(1320 450)"><circle r="96" fill="#14161D" stroke="#FFB547" stroke-width="8"/><circle r="30" fill="#FFB547"/>
        <circle cx="-150" cy="-150" r="30" fill="#FFB547" opacity="0.5"/><circle cx="150" cy="-130" r="26" fill="#FFB547" opacity="0.4"/><circle cx="130" cy="160" r="30" fill="#FFB547" opacity="0.45"/></g>`, "left:0;top:0");
    const a = s.querySelector(".a"), b = s.querySelector(".b"), ln = s.querySelector(".ln");
    E.popIn(t, a); E.popIn(t + 0.3, b); E.draw(t + 0.6, ln, 0.8); E.sfx(t, "pin", { g: 0.2 });
    const api = { s };
    api.red = (tt) => { E.tl.to(ln, { attr: { stroke: "#FF6B6B" }, duration: 0.8 }, tt); E.tl.to(ln, { attr: { "stroke-dasharray": "18 16" }, duration: 0.01 }, tt + 0.8); E.tl.fromTo(s, { x: 0 }, { keyframes: { x: [8, -8, 6, -4, 0] }, duration: 0.5 }, tt); E.sfx(tt, "thud", { g: 0.2 }); };
    api.need = (tt) => { E.tl.fromTo(ln, { attr: { "stroke-width": 10 } }, { attr: { "stroke-width": 18 }, duration: 0.4, yoyo: true, repeat: 1 }, tt); };
    return api;
  };

  // belief (a ring) and ability (a disk): confidence = both, arrogance = ring only, self-contempt = disk only
  G.rings = function (E, p, o) {
    const xs = [480, 960, 1440], y = 420, R = 140;
    const s = E.svg(p, 1920, 1080, [0, 1, 2].map((i) => `<g class="pr" data-i="${i}" transform="translate(${xs[i]} ${y})">
        ${i !== 2 ? `<circle class="belief" r="${R}" fill="none" stroke="${i === 0 ? "#C8FF4D" : "#FFB547"}" stroke-width="10" ${i === 1 ? 'stroke-dasharray="14 12"' : ""}/>` : `<circle r="${R}" fill="none" stroke="#6B6F7A" stroke-width="4" stroke-dasharray="4 14" opacity="0.6"/>`}
        ${i !== 1 ? `<circle class="ability" r="${R * 0.62}" fill="${i === 0 ? "#7CC4FF" : "#7CC4FF"}" opacity="${i === 2 ? 0.55 : 1}"/>` : `<circle r="${R * 0.62}" fill="none" stroke="#6B6F7A" stroke-width="3" stroke-dasharray="3 10" opacity="0.6"/>`}
      </g>`).join(""), "left:0;top:0");
    const g = [...s.querySelectorAll(".pr")]; g.forEach((x) => E.tl.set(x, { opacity: 0, transformOrigin: "50% 50%" }, 0));
    const names = ["CONFIDENCE", "ARROGANCE", "SELF-CONTEMPT"], cols = ["#C8FF4D", "#FFB547", "#9A9DA6"];
    const api = { s, g };
    api.show = (i, t0, t1lab) => { E.popIn(t0, g[i]); E.sfx(t0, "pin", { g: 0.22 }); return E.label(p, names[i], xs[i], y + R + 92, t0 + 0.1, t1lab, { color: cols[i] }); };
    api.focus = (i, t) => g.forEach((x, j) => E.tl.to(x, { opacity: j === i ? 1 : 0.28, duration: 0.6 }, t));
    api.all = (t) => g.forEach((x) => E.tl.to(x, { opacity: 1, duration: 0.6 }, t));
    return api;
  };

  // a self-view scale: too low (self-contempt, red) ... true size ... too high (amber)
  G.meter = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<line x1="360" y1="470" x2="1560" y2="470" stroke="rgba(245,245,242,0.25)" stroke-width="6" stroke-linecap="round"/>
      <line x1="960" y1="420" x2="960" y2="520" stroke="#7CC4FF" stroke-width="6"/>
      <circle class="mk" cx="960" cy="470" r="34" fill="#C8FF4D"/>`, "left:0;top:0");
    E.fadeIn(t0, s, 0.6); const mk = s.querySelector(".mk");
    return { s, mk, to: (x, col, t) => { E.tl.to(mk, { attr: { cx: x, fill: col }, duration: 1.1, ease: "power3.inOut" }, t); E.sfx(t, "whoosh", { g: 0.15 }); },
      shake: (t) => E.tl.fromTo(mk, { attr: { cy: 470 } }, { keyframes: { attr: [{ cy: 455 }, { cy: 485 }, { cy: 462 }, { cy: 470 }] }, duration: 0.6 }, t) };
  };

  // an empty chart frame: the famous curve is never drawn as data
  G.frame = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<line x1="560" y1="760" x2="1380" y2="760" stroke="rgba(245,245,242,0.45)" stroke-width="5"/><line x1="560" y1="760" x2="560" y2="200" stroke="rgba(245,245,242,0.45)" stroke-width="5"/>`, "left:0;top:0");
    E.fadeIn(t0, s, 0.6);
    return s;
  };

  // Kruger & Dunning 1999, Study 2 (logic test): actual vs perceived test-score percentile by quartile (Figure 2).
  // Ends from the paper's text (12/62, 86/68); middle quartiles read off Figure 2 (≈33/64, ≈56/53), labelled "redrawn".
  G.dk = function (E, p, t0, t1, tm) {
    const card = E.div(p, "abs", "position:absolute;left:330px;top:110px;width:1260px;height:720px;border-radius:24px;background:rgba(20,22,29,0.92);border:1px solid rgba(245,245,242,0.12);box-shadow:0 30px 90px rgba(0,0,0,0.6);opacity:0");
    const X = (i) => 210 + i * 270, Y = (v) => 610 - v * 4.8;
    const act = [12, 33, 56, 86], est = [62, 64, 53, 68];
    const grid = [0, 25, 50, 75, 100].map((v) => `<line x1="160" x2="1110" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(245,245,242,${v === 0 ? 0.35 : 0.08})" stroke-width="2"/>`).join("");
    const ticks = [0, 1, 2, 3].map((i) => `<line x1="${X(i)}" x2="${X(i)}" y1="${Y(0)}" y2="${Y(0) + 16}" stroke="rgba(245,245,242,0.35)" stroke-width="3"/>`).join("");
    const path = (a) => "M" + a.map((v, i) => `${X(i)} ${Y(v)}`).join(" L");
    const s = E.svg(card, 1260, 720, `${grid}${ticks}
      <path class="la" d="${path(act)}" fill="none" stroke="#7CC4FF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      ${act.map((v, i) => `<circle class="da" cx="${X(i)}" cy="${Y(v)}" r="15" fill="#7CC4FF"/>`).join("")}
      <path class="le" d="${path(est)}" fill="none" stroke="#C8FF4D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      ${est.map((v, i) => `<circle class="de" cx="${X(i)}" cy="${Y(v)}" r="15" fill="#C8FF4D"/>`).join("")}`, "left:0;top:0");
    if (!tm.quiet) E.div(card, "abs", "position:absolute;left:0;right:0;bottom:22px;text-align:center;font-family:Mono,monospace;font-weight:700;font-size:19px;letter-spacing:0.14em;color:#9A9DA6", "KRUGER &amp; DUNNING 1999 · STUDY 2, LOGIC TEST · REDRAWN FROM FIGURE 2");
    E.tl.fromTo(card, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, t0);
    E.tl.to(card, { opacity: 0, duration: 0.45 }, t1);
    const la = s.querySelector(".la"), le = s.querySelector(".le"), da = [...s.querySelectorAll(".da")], de = [...s.querySelectorAll(".de")];
    [...da, ...de].forEach((d) => E.tl.set(d, { opacity: 0, transformOrigin: "50% 50%" }, 0));
    E.tl.set(le, { opacity: 0 }, 0);
    E.draw(tm.actual, la, 1.4); da.forEach((d, i) => E.popIn(tm.actual + i * 0.33, d)); E.sfx(tm.actual, "rise", { g: 0.2 });
    E.tl.set(le, { opacity: 1 }, tm.guess); E.draw(tm.guess, le, 1.4); de.forEach((d, i) => E.popIn(tm.guess + i * 0.33, d)); E.sfx(tm.guess, "rise", { g: 0.2 });
    // callouts, one at a time, inside the card
    // callouts sit in one slot above the plot (never over the lines); the dot they name pulses
    const call = (txt, i, v, col, a, b) => { const dot = (col === "#7CC4FF" ? da : de)[i]; E.tl.to(dot, { scale: 1.6, duration: 0.3, yoyo: true, repeat: 1 }, a);
      const c = E.div(card, "abs", `position:absolute;left:630px;top:52px;white-space:nowrap;font-family:Mono,monospace;font-weight:700;font-size:28px;letter-spacing:0.12em;padding:8px 16px;border-radius:10px;background:#0B0C10;border:2px solid ${col};color:${col};opacity:0`, txt);
      gsap.set(c, { xPercent: -50, yPercent: -50 }); E.tl.fromTo(c, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, a); E.tl.to(c, { opacity: 0, duration: 0.3 }, b); E.sfx(a, "tick", { g: 0.2 }); return c; };
    const cs = tm.calls.map((k) => call(...k));
    if (!tm.quiet) E.txt(t0, t1 + 0.45, "chart: Kruger & Dunning");
    // focus pulses on the two ends
    return { card, s, cs, bottom: (t) => { E.tl.to([da[0], de[0]], { scale: 1.5, duration: 0.3, yoyo: true, repeat: 1 }, t); } };
  };

  // sword and sheath: abstract shapes only
  G.sword = function (E, p) {
    const s = E.svg(p, 1920, 1080, `<g transform="translate(1040 430)"><g class="sheath"><rect x="-10" y="-40" width="520" height="80" rx="40" fill="#14161D" stroke="#7CC4FF" stroke-width="8"/><rect x="-10" y="-40" width="60" height="80" rx="20" fill="#7CC4FF" opacity="0.35"/></g></g>
      <g transform="translate(380 430)"><g class="blade"><rect x="-120" y="-16" width="120" height="32" rx="10" fill="#6B6F7A"/><rect x="-14" y="-58" width="28" height="116" rx="8" fill="#9A9DA6"/>
        <path d="M14 -24 L560 -24 L610 0 L560 24 L14 24 Z" fill="#C8FF4D"/></g></g>`, "left:0;top:0");
    const sh = s.querySelector(".sheath"), bl = s.querySelector(".blade");
    E.tl.set([sh, bl], { opacity: 0 }, 0);
    const api = { s, sh, bl };
    api.blade = (t) => { E.tl.fromTo(bl, { opacity: 0, x: -200 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, t); E.sfx(t, "whoosh", { g: 0.22 }); };
    api.sheath = (t) => { E.tl.fromTo(sh, { opacity: 0, x: 200 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, t); E.sfx(t, "whoosh", { g: 0.18 }); };
    api.violent = (t) => { E.tl.to(sh, { opacity: 0.12, duration: 0.5 }, t); E.tl.to(bl.querySelector("path"), { attr: { fill: "#FF6B6B" }, duration: 0.5 }, t); E.tl.to(bl, { rotation: -8, transformOrigin: "0% 50%", duration: 0.5 }, t); E.sfx(t, "thud", { g: 0.2 }); };
    api.weak = (t) => { E.tl.to(bl, { opacity: 0.1, rotation: 0, duration: 0.5 }, t); E.tl.to(sh, { opacity: 0.6, duration: 0.5 }, t); E.tl.to(sh.querySelector("rect"), { attr: { stroke: "#6B6F7A" }, duration: 0.5 }, t); };
    api.both = (t) => { E.tl.to(sh, { opacity: 1, duration: 0.4 }, t); E.tl.to(sh.querySelector("rect"), { attr: { stroke: "#7CC4FF" }, duration: 0.4 }, t);
      E.tl.to(bl, { opacity: 1, duration: 0.3 }, t); E.tl.to(bl.querySelector("path"), { attr: { fill: "#C8FF4D" }, duration: 0.4 }, t);
      E.tl.to(bl, { x: 660, duration: 1.4, ease: "power3.inOut" }, t + 0.3); E.sfx(t + 1.5, "stamp", { g: 0.22 }); };
    return api;
  };

  // proper place: you and them; magnify them and you shrink
  G.place = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<g class="you" transform="translate(700 450)"><circle r="120" fill="#14161D" stroke="#7CC4FF" stroke-width="9"/><circle r="40" fill="#7CC4FF"/></g>
      <g class="them" transform="translate(1220 450)"><circle r="120" fill="#14161D" stroke="#FFB547" stroke-width="9"/><circle r="40" fill="#FFB547"/></g>
      <line class="lvl" x1="480" y1="610" x2="1440" y2="610" stroke="rgba(245,245,242,0.25)" stroke-width="4" stroke-dasharray="10 12"/>`, "left:0;top:0");
    const you = s.querySelector(".you"), them = s.querySelector(".them");
    E.tl.set([you, them], { transformOrigin: "50% 50%" }, 0);
    E.popIn(t0, you); E.popIn(t0 + 0.25, them);
    return { s, magnify: (t) => { E.tl.to(them, { scale: 1.9, duration: 1.6, ease: "power2.inOut" }, t); E.sfx(t, "rise", { g: 0.15 }); },
      shrink: (t) => { E.tl.to(you, { scale: 0.45, duration: 1.4, ease: "power2.inOut" }, t); },
      level: (t) => { E.tl.to([you, them], { scale: 1, duration: 1.0, ease: "power2.inOut" }, t); } };
  };

  // interpretation: the act, a widening gap, the reaction; a clock turns in the gap
  G.gap = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<g class="act" transform="translate(470 450)"><circle r="70" fill="#14161D" stroke="#FFB547" stroke-width="8"/><circle r="22" fill="#FFB547"/></g>
      <g class="rea" transform="translate(1450 450)"><circle r="70" fill="#14161D" stroke="#7CC4FF" stroke-width="8"/><circle r="22" fill="#7CC4FF"/></g>
      <line class="l1" x1="545" y1="450" x2="960" y2="450" stroke="rgba(245,245,242,0.5)" stroke-width="6" stroke-linecap="round"/>
      <line class="l2" x1="960" y1="450" x2="1375" y2="450" stroke="rgba(245,245,242,0.5)" stroke-width="6" stroke-linecap="round"/>
      <g class="clock" transform="translate(960 450)"><circle r="88" fill="#14161D" stroke="#C8FF4D" stroke-width="7"/><line class="hand" x1="0" y1="0" x2="0" y2="-62" stroke="#C8FF4D" stroke-width="8" stroke-linecap="round"/><circle r="9" fill="#C8FF4D"/></g>`, "left:0;top:0");
    const act = s.querySelector(".act"), rea = s.querySelector(".rea"), l1 = s.querySelector(".l1"), l2 = s.querySelector(".l2"), clock = s.querySelector(".clock"), hand = s.querySelector(".hand");
    E.tl.set(clock, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, 0); E.tl.set(hand, { transformOrigin: "0px 0px" }, 0);
    E.popIn(t0, act); E.popIn(t0 + 0.3, rea); E.draw(t0 + 0.5, l1, 0.6); E.draw(t0 + 0.8, l2, 0.6);
    return { s, open: (t) => { E.tl.to(l1, { attr: { x2: 840 }, duration: 1.0, ease: "power2.inOut" }, t); E.tl.to(l2, { attr: { x1: 1080 }, duration: 1.0, ease: "power2.inOut" }, t); E.tl.to(clock, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.6)" }, t + 0.5); E.sfx(t, "whoosh", { g: 0.15 }); },
      spin: (a, b) => { E.tl.fromTo(hand, { rotation: 0 }, { rotation: 720, duration: b - a, ease: "none" }, a); E.sfx(a, "ticks", { g: 0.14, d: Math.min(2.5, b - a) }); } };
  };

  // give → get: a balance; it tips and settles
  G.balance = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<g class="beam" transform="translate(960 380)"><rect x="-430" y="-8" width="860" height="16" rx="8" fill="#9A9DA6"/>
        <g transform="translate(-400 0)"><line x1="0" y1="0" x2="0" y2="140" stroke="#9A9DA6" stroke-width="4"/><rect x="-90" y="140" width="180" height="22" rx="10" fill="#FFB547"/></g>
        <g transform="translate(400 0)"><line x1="0" y1="0" x2="0" y2="140" stroke="#9A9DA6" stroke-width="4"/><rect x="-90" y="140" width="180" height="22" rx="10" fill="#7CC4FF"/></g></g>
      <path d="M960 392 L900 640 L1020 640 Z" fill="#14161D" stroke="#9A9DA6" stroke-width="5"/>`, "left:0;top:0");
    const beam = s.querySelector(".beam"); E.tl.set(beam, { transformOrigin: "50% 50%" }, 0); E.fadeIn(t0, s, 0.6);
    return { s, tip: (t, deg) => { E.tl.to(beam, { rotation: deg, duration: 1.0, ease: "power2.inOut" }, t); E.sfx(t, "thud", { g: 0.12 }); } };
  };

  // replace, don't repair: a cracked ring slides out, a new one slides in
  G.replace = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<g class="you" transform="translate(620 450)"><circle r="110" fill="#14161D" stroke="#7CC4FF" stroke-width="9"/><circle r="36" fill="#7CC4FF"/></g>
      <line class="ln" x1="730" y1="450" x2="1190" y2="450" stroke="#FFB547" stroke-width="8" stroke-linecap="round"/>
      <g transform="translate(1300 450)"><g class="old"><circle r="110" fill="#14161D" stroke="#FFB547" stroke-width="9"/><circle r="36" fill="#FFB547"/><path class="crack" d="M-20 -110 L10 -40 L-14 10 L22 60 L0 110" fill="none" stroke="#FF6B6B" stroke-width="7" stroke-linejoin="round"/></g></g>
      <g transform="translate(1300 450)"><g class="neu"><circle r="110" fill="#14161D" stroke="#FF7AC6" stroke-width="9"/><circle r="36" fill="#FF7AC6"/></g></g>`, "left:0;top:0");
    const old = s.querySelector(".old"), neu = s.querySelector(".neu"), crack = s.querySelector(".crack"), ln = s.querySelector(".ln");
    E.tl.set(neu, { opacity: 0 }, 0); E.tl.set(crack, { opacity: 0 }, 0); E.fadeIn(t0, s, 0.5);
    return { s, crack: (t) => { E.tl.set(crack, { opacity: 1 }, t); E.draw(t, crack, 0.4); E.tl.to(ln, { opacity: 0.2, duration: 0.4 }, t); E.sfx(t, "crack", { g: 0.22 }); },
      swap: (t) => { E.tl.to(old, { x: 700, opacity: 0, duration: 0.9, ease: "power3.in" }, t); E.tl.fromTo(neu, { opacity: 0, y: -500 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, t + 0.6); E.tl.to(ln, { opacity: 1, attr: { stroke: "#FF7AC6" }, duration: 0.5 }, t + 1.3); E.sfx(t, "whoosh", { g: 0.2 }); } };
  };

  // the balloon that runs on outside air, drifting toward the needles
  G.balloon = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<g class="needles">${Array.from({ length: 9 }, (_, i) => `<path d="M${560 + i * 100} 90 L${574 + i * 100} 90 L${567 + i * 100} 200 Z" fill="#9A9DA6"/>`).join("")}</g>
      <g transform="translate(960 640)"><g class="bal"><ellipse class="skin" rx="60" ry="70" fill="#C8FF4D" opacity="0.92"/><g class="tie"><path d="M-8 68 L8 68 L0 84 Z" fill="#C8FF4D"/><path class="str" d="M0 84 Q 20 140 -6 200" fill="none" stroke="#9A9DA6" stroke-width="3"/></g></g></g>
      <g class="air"></g><g class="burst"></g>`, "left:0;top:0");
    const bal = s.querySelector(".bal"), skin = s.querySelector(".skin"), needles = s.querySelector(".needles"), air = s.querySelector(".air"), burst = s.querySelector(".burst");
    E.tl.set(needles, { opacity: 0 }, 0); E.tl.set(bal, { opacity: 0 }, 0);
    const R = HR.rnd(31);
    const api = { s };
    api.show = (t) => { E.tl.to(bal, { opacity: 1, duration: 0.5 }, t); E.sfx(t, "pop", { g: 0.15 }); };
    api.inflate = (a, b) => {
      E.tl.to(skin, { attr: { rx: 150, ry: 175 }, duration: b - a, ease: "power1.inOut" }, a);
      E.tl.to(s.querySelector(".tie"), { y: 105, duration: b - a, ease: "power1.inOut" }, a);
      for (let i = 0; i < 26; i++) { const ang = R() * 6.28, d = 520 + R() * 240; const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("cx", 960 + Math.cos(ang) * d); c.setAttribute("cy", 640 + Math.sin(ang) * d * 0.6); c.setAttribute("r", 7 + R() * 7); c.setAttribute("fill", R() > 0.5 ? "#FF7AC6" : "#7CC4FF"); air.appendChild(c);
        const tt = a + (b - a) * (i / 26); E.tl.set(c, { opacity: 0 }, 0); E.tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.2 }, tt); E.tl.to(c, { attr: { cx: 960, cy: 640 }, opacity: 0, duration: 0.9, ease: "power2.in" }, tt + 0.15); }
      E.sfx(a, "swell", { g: 0.2 });
    };
    api.drift = (a, b) => { E.tl.to(needles, { opacity: 1, duration: 0.6 }, a); E.tl.to(bal, { y: -230, duration: b - a, ease: "sine.inOut" }, a); };
    api.pop = (t) => { E.tl.to(bal, { opacity: 0, duration: 0.08 }, t);
      for (let i = 0; i < 14; i++) { const ang = i / 14 * 6.28; const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
        l.setAttribute("x1", 960 + Math.cos(ang) * 40); l.setAttribute("y1", 410 + Math.sin(ang) * 40); l.setAttribute("x2", 960 + Math.cos(ang) * 120); l.setAttribute("y2", 410 + Math.sin(ang) * 120);
        l.setAttribute("stroke", "#C8FF4D"); l.setAttribute("stroke-width", 8); l.setAttribute("stroke-linecap", "round"); burst.appendChild(l);
        E.tl.set(l, { opacity: 0 }, 0); E.tl.fromTo(l, { opacity: 1, scale: 0.4, transformOrigin: "960px 410px" }, { opacity: 0, scale: 1.6, duration: 0.7, ease: "power2.out" }, t); }
      E.sfx(t, "pop", { g: 0.5 }); };
    return api;
  };

  // separate individuals: dots that drift apart and dim
  G.apart = function (E, p, t0, t1) {
    const R = HR.rnd(77); const s = E.svg(p, 1920, 1080, "", "left:0;top:0");
    for (let i = 0; i < 46; i++) { const x = 960 + (R() - 0.5) * 360, y = 450 + (R() - 0.5) * 260; const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 12 + R() * 8); c.setAttribute("fill", ["#7CC4FF", "#FFB547", "#FF7AC6", "#C8FF4D"][i % 4]); s.appendChild(c);
      const ang = Math.atan2(y - 450, x - 960); E.tl.fromTo(c, { opacity: 0 }, { opacity: 0.9, duration: 0.5 }, t0 + i * 0.02);
      E.tl.to(c, { attr: { cx: 960 + Math.cos(ang) * (420 + R() * 420), cy: 450 + Math.sin(ang) * (220 + R() * 230) }, opacity: 0.35, duration: t1 - t0 - 0.6, ease: "sine.inOut" }, t0 + 0.6); }
    return s;
  };

  // five kinds of relationship along one line, lime (living) to red (his warning)
  G.track = function (E, p, t0) {
    const xs = [380, 670, 960, 1250, 1540], cols = ["#C8FF4D", "#FFB547", "#FF7AC6", "#6B6F7A", "#FF6B6B"], names = ["LIVING", "SICK", "SICKENING", "DEAD · THE TREE", "HIS WARNING"];
    const s = E.svg(p, 1920, 1080, `<line x1="380" y1="440" x2="1540" y2="440" stroke="rgba(245,245,242,0.18)" stroke-width="6" stroke-linecap="round"/>
      ${xs.map((x, i) => `<g class="k" transform="translate(${x} 440)"><circle class="halo" r="120" fill="${cols[i]}" opacity="0"/><circle class="ring" r="${i === 0 ? 80 : 70}" fill="#14161D" stroke="${cols[i]}" stroke-width="8" stroke-dasharray="${i === 1 ? "28 10" : i === 2 ? "10 10" : i === 3 ? "4 14" : "none"}"/><circle class="core" r="26" fill="${cols[i]}" opacity="${i === 3 ? 0.35 : 1}"/></g>`).join("")}`, "left:0;top:0");
    const ks = [...s.querySelectorAll(".k")];
    ks.forEach((k) => E.tl.set(k, { opacity: 0.16, transformOrigin: "50% 50%" }, 0)); E.fadeIn(t0, s, 0.6);
    const api = { s, ks, xs, cols, names };
    api.on = (i, t, t1lab) => { E.tl.to(ks[i], { opacity: 1, duration: 0.5 }, t); E.tl.fromTo(ks[i], { scale: 0.7 }, { scale: 1, duration: 0.6, ease: "back.out(1.8)" }, t); E.tl.fromTo(ks[i].querySelector(".halo"), { opacity: 0 }, { opacity: 0.18, duration: 0.6 }, t); E.sfx(t, "pin", { g: 0.2 });
      ks.forEach((k, j) => { if (j < i) E.tl.to(k, { opacity: 0.45, duration: 0.5 }, t); });
      return t1lab ? E.label(p, names[i], xs[i], 600, t + 0.1, t1lab, { color: cols[i] === "#6B6F7A" ? "#9A9DA6" : cols[i] }) : null; };
    api.allOn = (t) => ks.forEach((k) => E.tl.to(k, { opacity: 1, duration: 0.6 }, t));
    return api;
  };

  // three signs, three rings filling one at a time
  G.signs = function (E, p, t0) {
    const xs = [600, 960, 1320];
    const s = E.svg(p, 1920, 1080, xs.map((x) => `<g class="sg" transform="translate(${x} 440)"><circle r="110" fill="#14161D" stroke="#FF7AC6" stroke-width="8"/><circle class="f" r="70" fill="#FF7AC6"/></g>`).join(""), "left:0;top:0");
    const g = [...s.querySelectorAll(".sg")]; g.forEach((x) => { E.tl.set(x, { opacity: 0.25, transformOrigin: "50% 50%" }, 0); E.tl.set(x.querySelector(".f"), { scale: 0, transformOrigin: "50% 50%" }, 0); });
    E.fadeIn(t0, s, 0.5);
    return { s, fill: (i, t) => { E.tl.to(g[i], { opacity: 1, duration: 0.4 }, t); E.tl.to(g[i].querySelector(".f"), { scale: 1, duration: 0.6, ease: "back.out(1.6)" }, t); E.sfx(t, "pop", { g: 0.18 }); },
      pulse: (t) => E.tl.fromTo(g, { scale: 1 }, { scale: 1.08, duration: 0.35, yoyo: true, repeat: 1, stagger: 0.12 }, t) };
  };

  // loneliness ⇄ depression: arrows both ways
  G.both = function (E, p, t0) {
    const s = E.svg(p, 1920, 1080, `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#FFB547"/></marker></defs>
      <g transform="translate(560 440)"><circle r="120" fill="#14161D" stroke="#7CC4FF" stroke-width="9"/><circle r="40" fill="#7CC4FF"/></g>
      <g transform="translate(1360 440)"><circle r="120" fill="#14161D" stroke="#FF6B6B" stroke-width="9"/><circle r="40" fill="#FF6B6B"/></g>
      <path class="a1" d="M700 380 Q960 270 1220 380" fill="none" stroke="#FFB547" stroke-width="7" marker-end="url(#ah)"/>
      <path class="a2" d="M1220 500 Q960 610 700 500" fill="none" stroke="#FFB547" stroke-width="7" marker-end="url(#ah)"/>`, "left:0;top:0");
    E.fadeIn(t0, s, 0.5);
    return { s, a1: (t) => E.draw(t, s.querySelector(".a1"), 0.9), a2: (t) => E.draw(t, s.querySelector(".a2"), 0.9) };
  };

  // an odds ratio with its 95% CI on a log-ish line, reference at 1 (no difference)
  G.orBar = function (E, p, t0, v, lo, hi, col) {
    const X = (x) => 560 + (Math.log(x) / Math.log(4)) * 800; // 1 → 560, 4 → 1360
    const s = E.svg(p, 1920, 1080, `<line x1="${X(1)}" y1="660" x2="${X(4)}" y2="660" stroke="rgba(245,245,242,0.25)" stroke-width="4"/>
      <line x1="${X(1)}" y1="620" x2="${X(1)}" y2="700" stroke="rgba(245,245,242,0.6)" stroke-width="5"/>
      <line class="ci" x1="${X(lo)}" y1="660" x2="${X(hi)}" y2="660" stroke="${col}" stroke-width="10" stroke-linecap="round"/>
      <circle class="pt" cx="${X(v)}" cy="660" r="20" fill="${col}"/>`, "left:0;top:0");
    const ci = s.querySelector(".ci"), pt = s.querySelector(".pt"); E.tl.set([ci, pt], { opacity: 0, transformOrigin: "50% 50%" }, 0);
    E.tl.to(ci, { opacity: 1, duration: 0.01 }, t0); E.draw(t0, ci, 0.8); E.popIn(t0 + 0.5, pt); E.sfx(t0, "rise", { g: 0.18 });
    return s;
  };
  // a real photo as a portrait disc (the guest, the host) with a slow push; MUSE logs it for the coverage table
  G.portrait = function (E, p, id, t0, t1, o) {
    o = o || {}; const M = window.MEDIA[id]; if (!M) throw new Error("no media " + id);
    const r = o.r || 300, cx = o.cx || 700, cy = o.cy || 450;
    const d = E.div(p, "abs", `position:absolute;left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;overflow:hidden;border:8px solid ${o.ring || "#C8FF4D"};box-shadow:0 30px 90px rgba(0,0,0,0.65);opacity:0`);
    const im = document.createElement("img"); im.src = M.src; im.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos || "50% 30%"};transform-origin:${o.origin || "50% 35%"}`; d.appendChild(im);
    E.tl.fromTo(d, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.4)" }, t0);
    E.tl.fromTo(im, { scale: o.z0 || 1.0 }, { scale: o.z1 || 1.12, duration: t1 - t0 + 0.5, ease: "none" }, t0);
    E.sfx(t0, "pop", { g: 0.18 });
    (window.__MUSE = window.__MUSE || []).push({ id, t0: +t0.toFixed(2), t1: +t1.toFixed(2) });
    return d;
  };
  // a square still (show cover) as an inset card
  G.inset = function (E, p, id, t0, t1, o) {
    o = o || {}; const M = window.MEDIA[id]; const w = o.w || 620, h = o.h || w;
    const d = E.div(p, "abs", `position:absolute;left:${(o.cx || 960) - w / 2}px;top:${(o.cy || 440) - h / 2}px;width:${w}px;height:${h}px;border-radius:22px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,0.65);opacity:0`);
    const im = document.createElement("img"); im.src = M.src; im.style.cssText = `position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:${o.pos || "50% 50%"}`; d.appendChild(im);
    E.tl.fromTo(d, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, t0);
    E.tl.fromTo(im, { scale: 1.0 }, { scale: 1.07, duration: t1 - t0 + 0.5, ease: "none" }, t0);
    (window.__MUSE = window.__MUSE || []).push({ id, t0: +t0.toFixed(2), t1: +t1.toFixed(2) });
    return d;
  };
})();
