/* Rishtay · scene kit: the recurring designed pictures (all drawn in code, no stock icons).
 * Each maker takes the engine E and returns handles for the scene to animate on the voice. */
(function () {
  const K = (window.KIT = {});
  const NS = "http://www.w3.org/2000/svg";
  const ur = (el) => { el.setAttribute("dir", "rtl"); el.setAttribute("lang", "ur"); return el; };
  K.ur = ur;

  // the five pressures as crack paths (same seeds feel as the 3D cup) and the three habits as gold lines
  K.cracks = function (E, p, x, y, w, h) {
    const paths = [], R = E.rnd(77);
    for (let i = 0; i < 5; i++) {
      let px = x + w * (0.1 + i * 0.2), py = y, d = `M${px} ${py}`;
      for (let k = 0; k < 9; k++) { px += (R() - 0.5) * w * 0.07; py += h / 9; d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; }
      paths.push(d);
    }
    const s = E.svg(p, 1920, 1080, paths.map((d, i) => `<path class="ck" data-i="${i}" d="${d}" fill="none" stroke="#e9dcc8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>` +
      `<path class="gd" data-i="${i}" d="${d}" fill="none" stroke="#E9B44C" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0" style="filter:drop-shadow(0 0 10px rgba(233,180,76,.8))"/>`).join(""), "left:0;top:0");
    const ck = [...s.querySelectorAll(".ck")], gd = [...s.querySelectorAll(".gd")];
    return { s, ck, gd,
      crack: (i, t, d) => { E.draw(t, ck[i], d || 0.5, "power2.in"); E.sfx(t, "crack", { g: 0.18 }); },
      gold: (i, t, d) => { E.tl.set(gd[i], { opacity: 1 }, t); E.draw(t, gd[i], d || 0.9); E.sfx(t, "shimmer", { g: 0.2 }); } };
  };

  // a question alone on screen: small label above, the line rising word by word on the voice
  K.question = function (E, p, label, text, t0, t1, times, hot) {
    const enL = !/[\u0600-\u06FF]/.test(label); const lab = E.div(p, "qlab" + (enL ? " en" : ""), "opacity:0", label); if (!enL) ur(lab);
    E.tl.fromTo(lab, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, t0 - 0.15); E.tl.to(lab, { opacity: 0, duration: 0.35 }, t1);
    const k = E.kin(p, text, 960, 540, 84, t0, t1, { times, hot: hot || [], hotColor: E.COL.lime, cls: "q" });
    E.cover(t0 - 0.1, t1 + 0.3);
    return k;
  };

  // a round timer: the ring empties over `secs` (scaled into the shot), the digits count down
  K.timer = function (E, p, x, y, r, t0, t1, label, from, to, color) {
    const g = E.div(p, "tmr", `left:${x}px;top:${y}px;opacity:0`);
    gsap.set(g, { xPercent: -50, yPercent: -50 });
    const C = 2 * Math.PI * r;
    E.svg(g, r * 2 + 40, r * 2 + 40, `<circle cx="${r + 20}" cy="${r + 20}" r="${r}" fill="rgba(20,22,29,.9)" stroke="rgba(245,245,242,.12)" stroke-width="14"/>
      <circle class="ring" cx="${r + 20}" cy="${r + 20}" r="${r}" fill="none" stroke="${color || E.COL.lime}" stroke-width="14" stroke-linecap="round" transform="rotate(-90 ${r + 20} ${r + 20})" stroke-dasharray="${C}" stroke-dashoffset="0"/>`, "left:0;top:0;position:relative");
    const dg = E.div(g, "tdig", `width:${r * 2 + 40}px;top:${r - 40}px`, "");
    if (label) { const l = E.div(g, "tlab", `width:${r * 2 + 40}px;top:${r + 44}px`, label); ur(l); }
    const ring = g.querySelector(".ring");
    E.tl.fromTo(g, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.6)" }, t0);
    const fmt = (v) => `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}`;
    E.count(dg, t0 + 0.3, t1 - 0.2, from, to, fmt, "none");
    E.tl.fromTo(ring, { strokeDashoffset: 0 }, { strokeDashoffset: C * (1 - to / from), duration: t1 - t0 - 0.5, ease: "none" }, t0 + 0.3);
    E.tl.to(g, { opacity: 0, duration: 0.4 }, t1);
    E.txt(t0, t1 + 0.4, "timer"); E.appear(t0, "timer"); E.sfx(t0, "tickloop", { g: 0.08, d: t1 - t0 });
    return { g, ring, dg };
  };

  // the brass balance: the ana pan holds a dark stone, the mohabbat pan holds the chai cup (drawn flat, warm light)
  K.scale = function (E, p, cx, cy) {
    const host = E.div(p, "", `position:absolute;left:${cx - 520}px;top:${cy - 330}px;width:1040px;height:700px`);
    E.svg(host, 1040, 700, `<defs><linearGradient id="br" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f3cf7a"/><stop offset="1" stop-color="#9a6a22"/></linearGradient>
      <radialGradient id="stn" cx=".4" cy=".35"><stop offset="0" stop-color="#5b5f6b"/><stop offset="1" stop-color="#1b1d23"/></radialGradient></defs>
      <rect x="500" y="120" width="40" height="470" rx="12" fill="url(#br)"/><path d="M380 640 Q520 560 660 640 Z" fill="url(#br)"/><circle cx="520" cy="120" r="30" fill="url(#br)"/>`, "left:0;top:0");
    const beam = E.div(host, "", "position:absolute;left:120px;top:100px;width:800px;height:40px;transform-origin:400px 20px");
    E.svg(beam, 800, 40, `<rect x="0" y="10" width="800" height="20" rx="10" fill="url(#br)"/>`, "left:0;top:0");
    const pan = (x, cls) => { const pp = E.div(host, cls, `position:absolute;left:${x - 140}px;top:120px;width:280px;height:330px;transform-origin:140px 0`);
      E.svg(pp, 280, 330, `<path d="M140 0 L30 250 M140 0 L250 250" stroke="#c9a14a" stroke-width="4"/><path d="M10 250 Q140 330 270 250 Z" fill="url(#br)"/>`, "left:0;top:0"); return pp; };
    const L = pan(120 + 40, "panA"), R = pan(120 + 760, "panB");
    E.svg(L, 280, 330, `<ellipse cx="140" cy="215" rx="88" ry="52" fill="url(#stn)"/><ellipse cx="118" cy="196" rx="26" ry="10" fill="rgba(255,255,255,.12)"/>`, "left:0;top:0");
    E.svg(R, 280, 330, `<path d="M84 160 L196 160 L186 238 Q140 252 94 238 Z" fill="#f4efe6"/><ellipse cx="140" cy="160" rx="56" ry="13" fill="#b5713a"/><ellipse cx="140" cy="160" rx="56" ry="13" fill="none" stroke="#E9B44C" stroke-width="3"/>
      <path d="M196 175 Q232 182 214 214 Q204 226 190 222" fill="none" stroke="#f4efe6" stroke-width="10"/><ellipse cx="140" cy="248" rx="80" ry="12" fill="#efe7da" stroke="#E9B44C" stroke-width="2"/>`, "left:0;top:0");
    const la = E.div(host, "slab", "left:160px;top:470px", "انا"), lb = E.div(host, "slab", "left:880px;top:470px", "محبت"); ur(la); ur(lb);
    gsap.set([la, lb], { xPercent: -50 });
    // tilt: positive = the ana side goes down. Pans counter-rotate so they hang straight; they ride the beam ends.
    const tilt = (deg, t, d, ease) => {
      const rad = deg * Math.PI / 180, dy = Math.sin(rad) * 360;
      E.tl.to(beam, { rotation: -deg, duration: d || 0.9, ease: ease || "elastic.out(1,0.55)" }, t);
      E.tl.to([L, la], { y: dy, duration: d || 0.9, ease: ease || "elastic.out(1,0.55)" }, t);
      E.tl.to([R, lb], { y: -dy, duration: d || 0.9, ease: ease || "elastic.out(1,0.55)" }, t);
      E.sfx(t, "clank", { g: 0.14 });
    };
    return { host, beam, L, R, la, lb, tilt };
  };

  // the real room (3D plate) with a slow push; optional phone glow pulse at a point
  K.room = function (E, t0, t1, o) {
    o = o || {};
    const sh = E.media(t0, t1, "S_ROOM", Object.assign({ kb: o.kb || [1.04, 1.14], pos: o.pos || "50% 55%", dim: 0.1 }, o));
    return sh;
  };

  // reel life vs the real room (styleframe 4 v2): the reel side scrolls through rich-lifestyle cards, the room is still
  K.split = function (E, t0, t1) {
    const sh = E.shot(t0, t1, "split", { kind: "graphic" });
    const room = E.div(sh, "", "position:absolute;left:960px;top:0;width:960px;height:1080px;overflow:hidden");
    const ri = document.createElement("img"); ri.src = window.MEDIA.S_ROOM.src; ri.style.cssText = "position:absolute;left:-900px;top:0;width:1920px;height:1080px;object-fit:cover"; room.appendChild(ri);
    E.tl.fromTo(ri, { scale: 1.02 }, { scale: 1.1, duration: t1 - t0 + 0.5, ease: "none", transformOrigin: "50% 60%" }, t0);
    const rs = E.div(sh, "reel-side", "");
    E.div(rs, "reel-amb", "");
    const c1 = E.div(rs, "feed-card c1", "", `<img src="assets/illus/card_car.svg">`), c2 = E.div(rs, "feed-card c2", "", `<img src="assets/illus/card_lux.svg">`);
    const ph = E.div(rs, "phone", "", `<div class="ph-scr"><div class="strip"><img src="assets/illus/reel_main.svg"><img src="assets/illus/card_lux.svg"><img src="assets/illus/card_car.svg"></div><div class="ph-grad"></div></div>`);
    const strip = ph.querySelector(".strip");
    E.tl.fromTo(strip, { yPercent: 0 }, { yPercent: -66.6, duration: t1 - t0, ease: "steps(1)" }, t0);
    // a thumb-flick every 2.4 s: the reel snaps to the next post
    const n = Math.max(1, Math.floor((t1 - t0) / 2.4));
    for (let i = 1; i <= Math.min(n, 2); i++) { E.tl.to(strip, { yPercent: -33.3 * i, duration: 0.45, ease: "power3.inOut" }, t0 + i * 2.4); E.sfx(t0 + i * 2.4, "flick", { g: 0.12 }); }
    E.tl.fromTo([c1, c2], { y: 30, opacity: 0.6 }, { y: -20, opacity: 1, duration: t1 - t0, ease: "none" }, t0);
    const ill = E.div(rs, "illus", "", "ILLUSTRATION");
    E.div(sh, "seam", "");
    const lr = E.div(rs, "lbl pink", "", "ریل لائف"), lr2 = E.div(sh, "lbl blue", "", "اصل زندگی"); ur(lr); ur(lr2);
    E.txt(t0, t1, "split labels");
    return { sh, rs, room, ph };
  };

  // the pressure house (styleframe 3 v2): illustrated Mian Biwi at the table; labels enter as named
  K.house = function (E, t0, t1) {
    const sh = E.shot(t0, t1, "house", { kind: "graphic" });
    const im = document.createElement("img"); im.src = "assets/illus/house.svg"; im.className = "illus-full"; sh.appendChild(im);
    E.tl.fromTo(im, { scale: 1.0 }, { scale: 1.06, duration: t1 - t0 + 0.5, ease: "none", transformOrigin: "50% 60%" }, t0);
    const tag = (txt, x, y, t, cls) => { const c = E.div(sh, "tag2" + (cls ? " " + cls : ""), `left:${x}px;top:${y}px;opacity:0`, txt); ur(c); gsap.set(c, { xPercent: -50, yPercent: -100 });
      E.tl.fromTo(c, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, t); E.txt(t, t1 + 0.5, "tag:" + txt); E.appear(t, "tag"); E.sfx(t, "weight", { g: 0.16 }); return c; };
    return { sh, im, tag };
  };
})();

/* ---------- stage 3: cinematic beats (one text element at a time over real or rendered pictures) ---------- */
(function () {
  const K = window.KIT, ur = K.ur;
  // real B-roll beat (always tagged ILLUSTRATIVE; a warm, slightly filmic grade; slow push)
  K.vid = (E, id, t0, t1, o) => E.media(t0, t1, id, Object.assign({ tag: "ILLUSTRATIVE", kb: [1.03, 1.11], dim: 0.18, grade: "saturate(.9) contrast(1.06) sepia(.1) brightness(.97)" }, o || {}));
  // a rendered 3D take (cup or room) as the picture
  K.take = (E, id, t0, t1, o) => E.media(t0, t1, id, Object.assign({ kb: [1, 1.025], dim: 0.05 }, id.startsWith("CUP_") ? { dim: 0.22, grade: "brightness(.74)" } : {}, o || {}));
  // a designed beat over a blurred, darkened moving picture (never a flat background)
  K.back = (E, id, t0, t1, o) => {
    o = o || {};
    const bl = (window.MEDIA || {})[id + "_BL"], use = bl ? id + "_BL" : id, br = o.br == null ? 0.42 : o.br;
    const sh = E.media(t0, t1, use, Object.assign({ kb: [1.08, 1.16], dim: 0.15, kind: o.kind || "graphic", sfx: o.sfx }, id.startsWith("V_") ? { tag: "ILLUSTRATIVE" } : {}, o));
    if (bl) sh.scrim.style.opacity = (1 - br).toFixed(2);   // pre-blurred clip: darken with the scrim (cheap), not a filter
    else sh.m.style.filter = `blur(${o.blur == null ? 16 : o.blur}px) brightness(${br}) saturate(.85)`;
    return sh;
  };
  // evidence scene: the real page, large and centred over a blurred take, pushing in on each highlight as it is said
  K.ev = (E, capId, t0, t1, o) => {
    o = o || {};
    const sh = K.back(E, o.bg || "CUP_CM0", t0, t1, { kind: "evidence", blur: 22, br: 0.3, sfx: "paper" });
    const PR = (window.PROOFS || {})[capId];
    const w = PR ? Math.min(o.w || 1060, (o.hmax || 620) * PR.w / PR.h) : (o.w || 900), h = PR ? w * PR.h / PR.w : 500;
    const cap = E.capture(sh, t0 + 0.05, t1, capId, { x: 960 - (w + 48) / 2, y: Math.max(60, 440 - (h + 90) / 2), w, src: o.src, sweeps: (o.sweeps || []).map(([k, t, d]) => [k, t, d || 0.9]), tilt0: 14, tilt1: 4, need: o.need });
    // push in on each highlight as it is said (the origin glides from one line to the next)
    (o.sweeps || []).forEach(([k, t], i) => { const r = PR && PR.hl[k]; if (!r) return;
      const ox = (24 + (r[0] + r[2]) / 2 * w) / (w + 48) * 100, oy = (24 + (r[1] + r[3]) / 2 * h) / (h + 90) * 100;
      E.tl.to(cap.wrap, { scale: o.zoom || 1.2, transformOrigin: `${ox.toFixed(1)}% ${oy.toFixed(1)}%`, duration: i ? 1.1 : 1.3, ease: "power2.inOut" }, t - 0.5); });
    if (o.out) E.tl.to(cap.wrap, { scale: 1, duration: 1.0, ease: "power2.inOut" }, o.out);
    return { sh, cap };
  };
  // one centred line of kinetic Urdu over a shot (the beat's only text element)
  K.line = (E, sh, text, t0, t1, o) => E.kin(sh, text, (o && o.x) || 960, (o && o.y) || 500, (o && o.size) || 88, t0, t1, Object.assign({ cls: "q" }, o || {}));
  // a counter card (number + unit in one element), easing to the exact value at t1
  K.counter = (E, sh, to, unit, t0, t1, o) => {
    o = o || {};
    const c = E.card(sh, `<div class="big" style="font-size:${o.size || 190}px;color:${o.color || "#C8FF4D"}"><span class="cv">0</span>${o.plus ? '<span style="font-size:.55em;vertical-align:.5em">+</span>' : ""}</div><div class="u" style="font-size:44px">${unit}</div>${o.k ? `<div class="k">${o.k}</div>` : ""}`, o.x || 960, o.y || 470, t0, o.t1, { color: o.color || E.COL.lime });
    E.count(c.querySelector(".cv"), o.from == null ? t0 + 0.2 : o.from, t1, 0, to);
    E.sfx(t1 - 0.6, "ticks", { g: 0.2, d: 0.6 }); E.sfx(t1, "impact", { g: 0.24 });
    return c;
  };
  // the pressure house, layered: the couple at the table; sahara, the wall crack, Ammi at the door, the sister's phone and
  // the in-laws' scroll build on their words; push in on the couple at the end
  K.house2 = (E, t0, t1, cues) => {
    // the layered house as pre-rasterized images (styleframes/illus/house_raster.py): same layers, cheap to animate
    const sh = E.shot(t0, t1, "house", { kind: "illus" });
    const host = E.div(sh, "", "position:absolute;inset:0");
    const img = (n) => { const im = document.createElement("img"); im.src = `assets/illus/house/${n}.png`; im.style.cssText = "position:absolute;left:0;top:0;width:1920px;height:1080px"; host.appendChild(im); return im; };
    img("base");
    const IDS = ["L_sahara", "M_kid", "M_care", "M_roof", "L_crack", "L_susraal", "L_behen", "A_susraal", "A_behen", "L_ammi", "A_ammi", "L_bubble"], G = {};
    IDS.forEach((n) => { G[n] = img(n); E.tl.set(G[n], { opacity: 0 }, 0); });
    const g = (id) => G[id];
    const MO = { M_kid: "760px 811px", M_care: "960px 811px", M_roof: "1160px 811px", L_bubble: "1720px 425px", A_ammi: "1480px 480px", L_behen: "240px 510px", A_behen: "420px 520px" };
    E.tl.fromTo(host, { scale: 1.08 }, { scale: 1.0, duration: 1.6, ease: "power2.out", transformOrigin: "50% 55%" }, t0);
    const medAuto = !cues.med;
    const on = (ids, t, from) => { if (medAuto && ids.includes("L_sahara")) ids = ids.concat(["M_kid", "M_care", "M_roof"]);
      ids.forEach((id, k) => E.tl.fromTo(g(id), Object.assign({ opacity: 0 }, from || {}), { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.4)", transformOrigin: MO[id] || "960px 540px" }, t + k * 0.12));
      E.appear(t, ids[0]); E.sfx(t, "weight", { g: 0.16 }); };
    const lab = (txt, x, y, t, tEnd, cls) => { const c = E.div(sh, "tag2" + (cls ? " " + cls : ""), `left:${x}px;top:${y}px;opacity:0`, txt); ur(c); gsap.set(c, { xPercent: -50, yPercent: -100 });
      E.tl.fromTo(c, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45 }, t); if (tEnd != null) E.tl.to(c, { opacity: 0, duration: 0.3 }, tEnd); E.txt(t, (tEnd != null ? tEnd : t1) + 0.3, "house label"); E.appear(t, "house label"); return c; };
    const api = { sh, g, on, lab, host };
    if (cues.sahara != null) { E.tl.fromTo(g("L_sahara"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.4)" }, cues.sahara); E.appear(cues.sahara, "sahara"); E.sfx(cues.sahara, "weight", { g: 0.16 });
      ["M_kid", "M_care", "M_roof"].forEach((m, i) => { const tm = cues.med && cues.med[i] != null ? cues.med[i] : cues.sahara + 0.2 * i;
        E.tl.fromTo(g(m), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2.4)", transformOrigin: MO[m] }, tm); E.sfx(tm, "pop", { g: 0.14 }); }); }
    if (cues.crack != null) { E.tl.set(g("L_crack"), { opacity: 1 }, cues.crack); E.tl.fromTo(g("L_crack"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power2.in" }, cues.crack); E.sfx(cues.crack, "crack", { g: 0.3 }); E.appear(cues.crack, "crack"); }
    if (cues.ammi != null) { on(["L_ammi"], cues.ammi, { x: 60 }); on(["A_ammi", "L_bubble"], cues.ammi + 0.3, { scale: 0.6 }); }
    if (cues.behen != null) on(["L_behen", "A_behen"], cues.behen, { scale: 0.6 });
    if (cues.susraal != null) on(["L_susraal", "A_susraal"], cues.susraal, { y: -40 });
    if (cues.push != null) { E.tl.to(host, { scale: 1.32, transformOrigin: "50% 58%", duration: 2.2, ease: "power2.inOut" }, cues.push); }
    return api;
  };
  // reel life vs the real room, glossy: the reel side scrolls continuously through the rich-lifestyle posts with hearts
  // rising and a gold shimmer; the real room is a rendered take. One label at a time (reel, then real life).
  K.split2 = (E, t0, t1, room, cues) => {
    const sh = E.shot(t0, t1, "split", { kind: "illus" });
    const M = window.MEDIA[room]; const rAt = cues && cues.real != null ? cues.real - 0.6 : t0; const rLen = Math.min(t1 - rAt + 0.6, M.d);
    const rw = E.div(sh, "", "position:absolute;left:960px;top:0;width:960px;height:1080px;overflow:hidden");
    const ri = document.createElement("img"); ri.src = window.MEDIA.S_ROOM.src; ri.style.cssText = "position:absolute;left:-560px;top:0;width:1920px;height:1080px;object-fit:cover;filter:brightness(.55) saturate(.7)"; rw.appendChild(ri);
    E.tl.fromTo(ri, { scale: 1.02 }, { scale: 1.08, duration: rAt - t0 + 0.6, ease: "none" }, t0);
    const vid = "v_" + room + "_split_" + Math.round(rAt * 100); let vv = document.getElementById(vid);
    if (!vv) { vv = document.createElement("video"); vv.id = vid; vv.muted = true; vv.setAttribute("muted", ""); vv.src = M.src; vv.setAttribute("data-start", rAt.toFixed(3)); vv.setAttribute("data-duration", rLen.toFixed(3)); vv.setAttribute("data-media-start", "0"); }
    vv.className = "clip"; vv.style.cssText = "position:absolute;left:-560px;top:0;width:1920px;height:1080px;object-fit:cover"; rw.appendChild(vv);
    E.tl.fromTo(vv, { opacity: 0 }, { opacity: 1, duration: 0.6 }, rAt);
    (window.__VIDS = window.__VIDS || []).push({ id: vid, src: M.src, start: +rAt.toFixed(3), dur: +rLen.toFixed(3), ms: 0 });
    (window.__MUSE = window.__MUSE || []).push({ id: room, t0: +rAt.toFixed(2), t1: +t1.toFixed(2), ms: 0 });
    const rs = E.div(sh, "reel-side", ""); const amb = E.div(rs, "", "position:absolute;inset:-40px;background:url(assets/illus/reel_main.svg) center/cover;filter:blur(26px) brightness(.55) saturate(1.3)");
    E.tl.fromTo(amb, { scale: 1.1 }, { scale: 1.25, duration: t1 - t0, ease: "none" }, t0);
    const c1 = E.div(rs, "feed-card c1", "", `<img src="assets/illus/card_car.svg">`), c2 = E.div(rs, "feed-card c2", "", `<img src="assets/illus/card_lux.svg">`);
    E.tl.fromTo(c1, { y: 80, rotation: -8 }, { y: -60, rotation: -4, duration: t1 - t0, ease: "none" }, t0); E.tl.fromTo(c2, { y: -40, rotation: 7 }, { y: 70, rotation: 4, duration: t1 - t0, ease: "none" }, t0);
    const ph = E.div(rs, "phone", "", `<div class="ph-scr"><div class="strip"><img src="assets/illus/reel_main.svg"><img src="assets/illus/card_lux.svg"><img src="assets/illus/card_car.svg"></div><div class="ph-grad"></div></div>`);
    const strip = ph.querySelector(".strip"); const steps = Math.max(1, Math.floor((t1 - t0) / 2.6));
    for (let i = 1; i <= steps; i++) { E.tl.to(strip, { yPercent: -33.33 * (i % 3), duration: 0.5, ease: "power3.inOut" }, t0 + i * 2.6); E.sfx(t0 + i * 2.6, "flick", { g: 0.1 }); }
    E.tl.fromTo(ph, { rotation: -3, y: 10 }, { rotation: 2, y: -14, duration: t1 - t0, ease: "sine.inOut" }, t0);
    const hs = E.svg(rs, 960, 1080, Array.from({ length: 14 }, (_, i) => `<path class="ht" d="M0 6 C0 -2 12 -2 12 6 C12 -2 24 -2 24 6 C24 14 12 20 12 24 C12 20 0 14 0 6 Z" fill="${i % 3 ? "#FF7AC6" : "#ffd36e"}" transform="translate(${560 + (i * 37) % 160} 900)"/>`).join(""), "left:0;top:0");
    [...hs.querySelectorAll(".ht")].forEach((h, i) => { const d = 2.4 + (i % 4) * 0.4, st = t0 + 0.3 + i * ((t1 - t0 - 2.5) / 14); E.tl.set(h, { opacity: 0 }, 0); E.tl.fromTo(h, { y: 0, x: 0, scale: 0.8 }, { y: -520 - (i % 5) * 40, x: ((i % 2) ? 1 : -1) * (30 + i * 3), scale: 1.5, duration: d, ease: "power1.out" }, st);
      E.tl.to(h, { opacity: 0.9, duration: 0.3 }, st); E.tl.to(h, { opacity: 0, duration: 0.45 }, st + d - 0.7); });
    E.div(rs, "illus", "", "ILLUSTRATION"); E.txt(t0, t1, "tag:illustration");
    const seam = E.div(sh, "seam", ""); E.tl.fromTo(seam, { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "power2.out", transformOrigin: "50% 0" }, t0);
    if (cues && cues.reel != null) { const l = E.div(rs, "lbl pink", "opacity:0", "ریل لائف"); ur(l); E.tl.to(l, { opacity: 1, duration: 0.4 }, cues.reel); E.tl.to(l, { opacity: 0, duration: 0.3 }, cues.real); E.txt(cues.reel, cues.real + 0.3, "reel label"); }
    if (cues && cues.real != null) { const l = E.div(sh, "lbl blue", "opacity:0", "اصل زندگی"); ur(l); E.tl.to(l, { opacity: 1, duration: 0.4 }, cues.real + 0.2); E.tl.to(rs, { opacity: 0.45, filter: "saturate(.5)", duration: 0.8 }, cues.real); E.txt(cues.real + 0.2, t1 + 0.4, "real label"); }
    return { sh, rs, ph };
  };
  // beat list: [[t, fn(t0, t1)], ...] laid end to end; the last runs to `end`
  K.seq = (beats, end) => beats.forEach(([t, fn], i) => fn(t, i + 1 < beats.length ? beats[i + 1][0] : end));
})();
// a designed beat over the picture itself (dimmed, not blurred): the picture still carries the frame
(function () { const K = window.KIT; K.over = (E, id, t0, t1, o) => { o = Object.assign({ dim: 0.5 }, o || {}); delete o.blur; delete o.br; if (id.startsWith("CUP_")) { o.dim = Math.max(o.dim, 0.36); o.grade = o.grade || "brightness(.66) saturate(.92)"; }
  return id.startsWith("V_") ? K.vid(E, id, t0, t1, o) : K.take(E, id, t0, t1, Object.assign({ kb: [1.02, 1.07] }, o)); }; })();

// an English heading (titles, chapter and section headings are English from 10 Dec; narration and captions stay Urdu):
// the words rise on their own beats (or on the spoken Urdu words they translate), one element
(function () { const K = window.KIT; K.head = (E, p, text, x, y, size, t0, t1, o) => {
  o = o || {};
  const c = E.div(p, "en ehead", `left:${x}px;top:${y}px;font-size:${size}px;color:${o.color || "#F5F5F2"}`);
  gsap.set(c, { xPercent: -50, yPercent: -50 });
  const ws = text.split(/\s+/).map((w) => { const s = document.createElement("span"); s.className = "ew"; s.textContent = w; c.appendChild(s); c.appendChild(document.createTextNode(" ")); return s; });
  const times = (o.times || ws.map((_, i) => t0 + i * (o.stagger || 0.1))).map((t, i, a) => Math.max(t, i ? a[i - 1] : t));
  ws.forEach((s, i) => E.tl.fromTo(s, { opacity: 0, y: 30, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: E.EZ }, times[i]));
  (o.hot || []).forEach((i) => E.tl.to(ws[i], { color: o.hotColor || E.COL.lime, duration: 0.3 }, times[i] + 0.1));
  if (t1 != null) E.tl.to(c, { opacity: 0, y: -14, duration: 0.4, ease: "power1.in" }, t1);
  E.txt(t0, t1 == null ? (p && p.t1 != null ? p.t1 + 0.5 : E.DUR) : t1 + 0.4, "head:" + text); E.appear(t0, "head"); E.sfx(t0, "whoosh", { g: 0.08 });
  return c; }; })();
