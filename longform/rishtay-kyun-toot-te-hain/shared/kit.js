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
    const lab = E.div(p, "qlab", "opacity:0", label); ur(lab);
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
