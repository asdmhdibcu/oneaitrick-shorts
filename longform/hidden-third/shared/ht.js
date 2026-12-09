/* The Hidden Third · long-form engine (classic script, needs gsap core).
 * HT.create({dur, lead, words}) -> E. Every motion lives on one paused GSAP timeline that HyperFrames seeks frame by frame.
 * Chapter time = voice time + lead (the voice starts `lead` seconds into the chapter).
 * E.W("word", k, "e") / E.P("a phrase", k, "e") give chapter times of the k-th occurrence (start, or end with "e").
 * Big text (statement, quote) registers a cover window and the captions hide underneath, so text never doubles.
 * E.sfx(t, type, opts) records sound cues into window.__SFX for the soundtrack builder. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  function rnd(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  window.HT = { rnd };

  HT.create = function (o) {
    const DUR = o.dur, LEAD = o.lead || 0, root = document.getElementById("stage");
    const tl = gsap.timeline({ paused: true });
    const EZ = "power3.out", A = "assets/3d/";
    const covers = [], SFX = [];
    window.__SFX = SFX;
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
    const WL = (o.words || []).map((w) => ({ n: norm(w.text), s: w.start + LEAD, e: w.end + LEAD }));
    function W(word, k, edge) { const n = norm(word); let c = 0; for (const w of WL) if (w.n === n && ++c === (k || 1)) return edge === "e" ? w.e : w.s; console.warn("W missing", word, k); throw new Error("W missing: " + word + " #" + (k || 1)); }
    function P(phrase, k, edge) {
      const parts = phrase.split(/\s+/).map(norm); let c = 0;
      for (let i = 0; i + parts.length <= WL.length; i++) {
        let ok = true; for (let j = 0; j < parts.length; j++) if (WL[i + j].n !== parts[j]) { ok = false; break; }
        if (ok && ++c === (k || 1)) return edge === "e" ? WL[i + parts.length - 1].e : WL[i].s;
      }
      throw new Error("P missing: " + phrase + " #" + (k || 1));
    }
    const END = WL.length ? WL[WL.length - 1].e : DUR;

    /* ---------- building blocks ---------- */
    const CEN = { lbl: [-50, -50], hl: [-50, -50], tag: [-50, -50], big: [-50, -50], sub: [-50, 0], stampx: [-50, -50, -8], node: [-50, -50], stmt: [-50, -50], qt: [-50, -50], qmark: [-50, -50] };
    function div(p, c, css, html) { const d = document.createElement("div"); if (c) d.className = c; if (css) d.style.cssText = css; if (html != null) d.innerHTML = html; if (c && CEN[c.split(" ")[0]] && !(css && /transform:\s*none/.test(css))) { const k = CEN[c.split(" ")[0]]; d.style.transform = "none"; gsap.set(d, { xPercent: k[0], yPercent: k[1], rotation: k[2] || 0 }); } (p || root).appendChild(d); return d; }
    function svg(p, w, h, inner, css) { const s = document.createElementNS(NS, "svg"); s.setAttribute("width", w); s.setAttribute("height", h); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.style.cssText = "position:absolute;overflow:visible;" + (css || ""); s.innerHTML = inner; (p || root).appendChild(s); return s; }
    function ic(p, name, cx, cy, size, css) { const d = div(p, "ic", `left:${cx - size / 2}px;top:${cy - size / 2}px;width:${size}px;height:${size}px;${css || ""}`); const i = document.createElement("img"); i.src = A + name + ".png"; d.appendChild(i); d.i = i; return d; }
    function shadow(p, cx, cy, w, op) { return div(p, "shadow", `left:${cx - w / 2}px;top:${cy - w * 0.08}px;width:${w}px;height:${w * 0.16}px;opacity:${op == null ? 1 : op}`); }
    function lbl(p, text, x, y, css) { return div(p, "lbl", `left:${x}px;top:${y}px;${css || ""}`, text); }
    function hl(p, html, x, y, size, css) { return div(p, "hl", `left:${x}px;top:${y}px;font-size:${size || 80}px;${css || ""}`, html); }
    function tag(p, text, x, y, color, css) { return div(p, "tag", `left:${x}px;top:${y}px;color:${color || "var(--amber)"};${css || ""}`, text); }
    function big(p, text, x, y, size, color, css) { return div(p, "big", `left:${x}px;top:${y}px;font-size:${size || 200}px;color:${color || "var(--amber)"};${css || ""}`, text); }
    function sub(p, html, x, y, css) { return div(p, "sub", `left:${x}px;top:${y}px;${css || ""}`, html); }

    /* ---------- motion ---------- */
    function popIn(t, els, st, from) { tl.fromTo(els, Object.assign({ opacity: 0, scale: 0.3 }, from || {}), { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)", stagger: st || 0 }, t); }
    function popOut(t, els, st) { tl.to(els, { opacity: 0, scale: 0.5, duration: 0.3, ease: "power2.in", stagger: st || 0 }, t); }
    function slideIn(t, els, from, st, d) { tl.fromTo(els, Object.assign({ opacity: 0 }, from), { opacity: 1, x: 0, y: 0, rotation: 0, duration: d || 0.55, ease: EZ, stagger: st || 0 }, t); }
    function fadeIn(t, els, d, st) { tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d || 0.4, stagger: st || 0 }, t); }
    function fadeOut(t, els, d, st) { tl.to(els, { opacity: 0, duration: d || 0.35, stagger: st || 0 }, t); }
    function bob(el, t0, t1, amp, per) { const n = Math.max(1, Math.floor((t1 - t0) / per) * 2 - 1); tl.fromTo(el, { y: 0 }, { y: -amp, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: n }, t0); }
    function sway(el, t0, t1, deg, per) { const n = Math.max(1, Math.floor((t1 - t0) / per) * 2 - 1); tl.fromTo(el, { rotation: -deg }, { rotation: deg, duration: per / 2, ease: "sine.inOut", yoyo: true, repeat: n }, t0); }
    function drift(el, t0, t1, props) { tl.fromTo(el, props[0], Object.assign({ duration: t1 - t0, ease: "none" }, props[1]), t0); }
    function shake(el, t, d, amp) { const k = []; for (let i = 0; i < 8; i++) k.push(((i % 2) ? -1 : 1) * amp * (1 - i / 8)); k.push(0); tl.to(el, { keyframes: { x: k }, duration: d, ease: "none" }, t); }
    function pulse(el, t, s, d) { tl.to(el, { scale: s || 1.15, duration: (d || 0.36) / 2, yoyo: true, repeat: 1, ease: "sine.inOut" }, t); }
    function glow(el, t, col, d) { tl.to(el, { filter: `drop-shadow(0 0 20px ${col}) drop-shadow(0 0 50px ${col})`, duration: d || 0.35 }, t); }
    function dim(el, t, d) { tl.to(el, { filter: "grayscale(1) brightness(0.4)", opacity: 0.55, duration: d || 0.4 }, t); }
    function draw(t, els, d, ease) {
      const list = typeof els === "string" ? root.querySelectorAll(els) : (els.length != null ? els : [els]);
      list.forEach((p) => { const L = p.getTotalLength ? p.getTotalLength() : 1000; p.style.strokeDasharray = L; tl.set(p, { opacity: 1, strokeDashoffset: L }, 0); tl.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: d || 0.8, ease: ease || "power2.inOut" }, t); });
    }
    // a hit inside the stage (brightness punch), never a full-frame flash over the captions
    function flash(t, op, col) { tl.fromTo(root, { filter: "brightness(1.45) saturate(1.15)" }, { filter: "brightness(1) saturate(1)", duration: 0.35, ease: "power2.out", immediateRender: false }, t); }
    function typeOn(el, str, t0, t1) { const n = str.length; tl.set(el, { textContent: "" }, Math.max(0, t0 - 0.01)); for (let i = 1; i <= n; i++) tl.set(el, { textContent: str.slice(0, i) }, t0 + (t1 - t0) * (i / n)); }
    function count(el, t0, t1, from, to, fmt) { const ob = { v: from }; const f = fmt || ((x) => Math.round(x).toLocaleString("en-US")); tl.set(el, { textContent: f(from) }, Math.max(0, t0 - 0.01)); tl.fromTo(ob, { v: from }, { v: to, duration: t1 - t0, ease: "power2.out", onUpdate() { el.textContent = f(ob.v); } }, t0); }
    function sfx(t, type, opts) { SFX.push(Object.assign({ t: +t.toFixed(3), type }, opts || {})); }

    /* ---------- beats: a full-frame layer with an entrance and an exit ---------- */
    function enter(el, type, t, d) {
      d = d || 0.5;
      tl.set(el, { opacity: 0 }, 0);
      if (type === "whipL") tl.fromTo(el, { opacity: 1, x: 1700, filter: "blur(24px)" }, { x: 0, filter: "blur(0px)", duration: d, ease: "power3.out" }, t);
      else if (type === "whipR") tl.fromTo(el, { opacity: 1, x: -1700, filter: "blur(24px)" }, { x: 0, filter: "blur(0px)", duration: d, ease: "power3.out" }, t);
      else if (type === "up") tl.fromTo(el, { opacity: 1, y: 1000, filter: "blur(20px)" }, { y: 0, filter: "blur(0px)", duration: d, ease: "power3.out" }, t);
      else if (type === "zoom") tl.fromTo(el, { opacity: 0, scale: 1.8, filter: "blur(16px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: d + 0.1, ease: "power3.out" }, t);
      else if (type === "pull") tl.fromTo(el, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: d + 0.1, ease: "power3.out" }, t);
      else if (type === "iris") tl.fromTo(el, { opacity: 1, clipPath: "circle(0px at 50% 46%)" }, { clipPath: "circle(1300px at 50% 46%)", duration: d + 0.25, ease: "power2.in" }, t);
      else if (type === "wipe") tl.fromTo(el, { opacity: 1, clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: d + 0.1, ease: "power3.inOut" }, t);
      else if (type === "cut") tl.set(el, { opacity: 1 }, t);
      else tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: d }, t);
    }
    function exit(el, type, t, d) {
      d = d || 0.4;
      if (type === "whipL") tl.to(el, { x: -1700, filter: "blur(24px)", duration: d, ease: "power3.in" }, t);
      else if (type === "whipR") tl.to(el, { x: 1700, filter: "blur(24px)", duration: d, ease: "power3.in" }, t);
      else if (type === "up") tl.to(el, { y: -1000, filter: "blur(20px)", duration: d, ease: "power3.in" }, t);
      else if (type === "zoom") tl.to(el, { scale: 2.2, opacity: 0, filter: "blur(16px)", duration: d, ease: "power3.in" }, t);
      else if (type === "push") tl.to(el, { scale: 0.75, opacity: 0, duration: d, ease: "power3.in" }, t);
      else if (type === "cut") { tl.set(el, { opacity: 0 }, t); return; }
      else tl.to(el, { opacity: 0, duration: d }, t);
      tl.set(el, { opacity: 0, visibility: "hidden" }, t + d + 0.01);
    }
    function beat(t0, t1, inT, outT, css) { if (!(t0 >= 0) || (t1 != null && !(t1 > t0 + 0.5))) throw new Error("beat order " + t0 + " -> " + t1); const el = div(root, "beat", css || ""); enter(el, inT || "fade", t0); if (t1 != null) exit(el, outT || "fade", t1); const sfxIn = { whipL: "whoosh", whipR: "whoosh", up: "whoosh", zoom: "whoosh", wipe: "whoosh", iris: "swell" }[inT]; if (sfxIn) sfx(t0, sfxIn, { g: 0.35 }); el.t0 = t0; el.t1 = t1; (window.__CUTS = window.__CUTS || []).push(+t0.toFixed(2)); return el; }
    function camPush(el, t0, t1, s0, s1) { tl.fromTo(el, { scale: s0 || 1 }, { scale: s1 || 1.06, duration: Math.max(0.1, t1 - t0), ease: "none" }, t0); }

    /* ---------- background mood ---------- */
    const BG = { r: 255, g: 176, b: 58, a: 0.5, t: 0, haze: 1 };
    function mood(t, rgb, d, a) { tl.to(BG, { r: rgb[0], g: rgb[1], b: rgb[2], a: a == null ? BG.a : a, duration: d || 0.8, ease: "sine.inOut" }, t); }
    const bc = document.getElementById("bgc"), bx = bc.getContext("2d");
    const R0 = rnd(17), BLOBS = []; for (let i = 0; i < 4; i++) BLOBS.push({ x: 200 + R0() * 1500, y: 150 + R0() * 700, r: 380 + R0() * 360, ph: R0() * 6.28, sp: 0.05 + R0() * 0.06 });
    function bgDraw() {
      bx.fillStyle = "#0d0c0b"; bx.fillRect(0, 0, 1920, 1080);
      const r = Math.round(BG.r), g = Math.round(BG.g), b = Math.round(BG.b);
      for (const o of BLOBS) {
        const x = o.x + Math.sin(BG.t * o.sp + o.ph) * 160, y = o.y + Math.cos(BG.t * o.sp * 0.8 + o.ph) * 90;
        const gr = bx.createRadialGradient(x, y, 0, x, y, o.r); gr.addColorStop(0, `rgba(${r},${g},${b},${0.13 * BG.a * BG.haze})`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
        bx.fillStyle = gr; bx.beginPath(); bx.arc(x, y, o.r, 0, 6.2832); bx.fill();
      }
      // faint graticule (a map grid drifting slowly): the hidden world under everything
      bx.strokeStyle = "rgba(243,238,230,0.045)"; bx.lineWidth = 1.5;
      const off = (BG.t * 6) % 120;
      for (let x = -120 + off; x < 2040; x += 120) { bx.beginPath(); for (let y = 0; y <= 1080; y += 40) { const xx = x + Math.sin(y / 300 + x / 400) * 18; if (y === 0) bx.moveTo(xx, y); else bx.lineTo(xx, y); } bx.stroke(); }
      for (let y = 60; y < 1080; y += 120) { bx.beginPath(); for (let x = 0; x <= 1920; x += 40) { const yy = y + Math.sin(x / 350 + y / 200) * 10; if (x === 0) bx.moveTo(x, yy); else bx.lineTo(x, yy); } bx.stroke(); }
    }

    /* ---------- components ---------- */
    // a source, as a cream evidence card; hers=true marks the guest's own reporting
    function evidence(p, x, y, oo, t, d) {
      const c = div(p, "ev" + (oo.hers ? " hers" : ""), `left:${x}px;top:${y}px;width:${oo.w || 620}px;opacity:0;transform:rotate(${oo.rot == null ? -2 : oo.rot}deg)`);
      div(c, "stamp", "", oo.hers ? "HER REPORTING" : (oo.stamp || "SOURCE"));
      div(c, "org", "", oo.org); div(c, "ln", oo.size ? `font-size:${oo.size}px` : "", oo.line); if (oo.date) div(c, "dt", "", oo.date);
      tl.fromTo(c, { opacity: 0, y: 140, rotation: (oo.rot == null ? -2 : oo.rot) - 6 }, { opacity: 1, y: 0, rotation: oo.rot == null ? -2 : oo.rot, duration: 0.6, ease: "back.out(1.4)" }, t);
      tl.fromTo(c.querySelector(".stamp"), { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power4.in" }, t + 0.45);
      sfx(t, "card", { g: 0.3 }); sfx(t + 0.68, "stamp", { g: 0.45 });
      if (d) tl.to(c, { opacity: 0, y: -40, duration: 0.35 }, t + d);
      return c;
    }
    function stamp(p, text, x, y, t, color, size) { const s = div(p, "stampx", `left:${x}px;top:${y}px;color:${color || "var(--red)"};font-size:${size || 64}px;opacity:0`, text); tl.fromTo(s, { opacity: 0, scale: 2.6 }, { opacity: 1, scale: 1, duration: 0.22, ease: "power4.in" }, t); sfx(t + 0.2, "stamp", { g: 0.55 }); return s; }
    function phone(p, cx, cy, sc, oo) {
      oo = oo || {};
      const ph = div(p, "phone", `left:${cx - 220}px;top:${cy - 450}px;transform:scale(${sc || 1})`);
      const scr = div(ph, "scr"); div(ph, "notch");
      if (oo.lock) { div(scr, "date", "", oo.date || "Tuesday, 9 December"); div(scr, "clock", "", oo.clock || "9:41"); }
      if (oo.chat) { const h = div(scr, "chathead", "", `${oo.chat}<small>${oo.chatSub || ""}</small>`); }
      ph.scr = scr; return ph;
    }
    function notif(scr, y, oo, t) { const n = div(scr, "notif", `top:${y}px;opacity:0`, `<div class="ap"><span>${oo.app || "MESSAGES"}</span><span>${oo.when || "now"}</span></div><div class="ti">${oo.title}</div><div class="tx">${oo.text}</div>`); tl.fromTo(n, { opacity: 0, y: -60, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, t); sfx(t, "buzz", { g: 0.5 }); return n; }
    function bubble(scr, text, side, y, t, cls) { const b = div(scr, "bub " + (side || "l") + (cls ? " " + cls : ""), `top:${y}px;opacity:0`, text); if (side === "r") b.style.right = "22px"; else b.style.left = "22px"; tl.fromTo(b, { opacity: 0, y: 24, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" }, t); sfx(t, "blip", { g: 0.3 }); return b; }
    // horizontal bars: items [{label, value, max, color, val}]
    function bars(p, x, y, w, items, t, st, oo) {
      oo = oo || {}; const out = []; const gap = oo.gap || 120; const max = oo.max || Math.max(...items.map((i) => i.value));
      items.forEach((it, k) => {
        const yy = y + k * gap; const L = lbl(p, it.label, x, yy - 34, "transform:none;text-align:left;color:var(--ink);font-size:26px");
        const b = div(p, "bar", `left:${x}px;top:${yy}px;width:${Math.max(8, (w * it.value) / max)}px;background:${it.color || "var(--amber)"}`);
        const v = div(p, "barv", `left:${x + Math.max(8, (w * it.value) / max) + 24}px;top:${yy + 6}px;color:${it.color || "var(--amber)"}`, it.val || "");
        const tt = t + k * (st == null ? 0.5 : st);
        tl.fromTo(L, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.35 }, tt);
        tl.fromTo(b, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.8, ease: "power3.out" }, tt + 0.05);
        tl.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.3 }, tt + 0.6);
        sfx(tt + 0.05, "rise", { g: 0.25 });
        out.push({ L, b, v });
      });
      return out;
    }
    function donut(p, cx, cy, r, sw, pct, t, d, color, track) {
      const C = 2 * Math.PI * r;
      const s = svg(p, r * 2 + sw * 2, r * 2 + sw * 2, `<circle cx="${r + sw}" cy="${r + sw}" r="${r}" fill="none" stroke="${track || "rgba(243,238,230,0.12)"}" stroke-width="${sw}"/>
        <circle class="arc" cx="${r + sw}" cy="${r + sw}" r="${r}" fill="none" stroke="${color || "var(--amber)"}" stroke-width="${sw}" stroke-linecap="butt" transform="rotate(-90 ${r + sw} ${r + sw})" stroke-dasharray="${C}" stroke-dashoffset="${C}"/>`, `left:${cx - r - sw}px;top:${cy - r - sw}px`);
      tl.fromTo(s.querySelector(".arc"), { attr: { "stroke-dashoffset": C } }, { attr: { "stroke-dashoffset": C * (1 - pct) }, duration: d || 1.2, ease: "power2.inOut" }, t);
      sfx(t, "rise", { g: 0.3 });
      return s;
    }
    function dots(p, x, y, cols, rows, gap, size, color) { const out = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push(div(p, "dot", `left:${x + c * gap}px;top:${y + r * gap}px;width:${size}px;height:${size}px;background:${color || "rgba(243,238,230,0.25)"}`)); return out; }
    // a map from assets/maps.js; returns {s, pin(key,label,t,color,side), arc(a,b,t,color,d), hi(name,color,t)}
    function map(p, name, x, y, sc, oo) {
      oo = oo || {}; const M = window.MAPS[name]; const hi = oo.hi || {};
      const paths = M.countries.map((c) => `<path data-n="${c.n}" d="${c.d}" fill="${hi[c.n] || oo.fill || "rgba(243,238,230,0.07)"}" stroke="${oo.stroke || "rgba(243,238,230,0.28)"}" stroke-width="${(oo.sw || 1.2) / (sc || 1)}"/>`).join("");
      const s = svg(p, M.w, M.h, `<g class="cty">${paths}</g><g class="ov"></g>`, `left:${x}px;top:${y}px;transform:scale(${sc || 1});transform-origin:0 0`); s.style.overflow = "hidden"; if (name !== "world") { const mk = "radial-gradient(ellipse 50% 50% at 50% 50%, #000 58%, transparent 100%)"; s.style.webkitMaskImage = mk; s.style.maskImage = mk; }
      const ov = s.querySelector(".ov"); const api = { s, M };
      api.pt = (key) => M.pins[key];
      api.hi = (n, color, t, d) => { const el = s.querySelector(`path[data-n="${n}"]`); if (!el) throw new Error("no country " + n); tl.to(el, { attr: { fill: color }, duration: d || 0.5 }, t); return el; };
      api.pin = (key, label, t, color, side) => {
        const [px, py] = M.pins[key]; const col = color || "#ff4f45"; const k = 1 / (sc || 1);
        const g = document.createElementNS(NS, "g"); g.setAttribute("transform", `translate(${px} ${py})`);
        g.innerHTML = `<circle class="rg" r="${26 * k}" fill="none" stroke="${col}" stroke-width="${3 * k}" opacity="0"/><circle class="pd" r="${11 * k}" fill="${col}"/>` +
          (label ? `<text x="${(side === "l" ? -22 : 22) * k}" y="${9 * k}" text-anchor="${side === "l" ? "end" : "start"}" font-family="Mono,monospace" font-weight="700" font-size="${26 * k}" letter-spacing="${2 * k}" fill="#f3eee6" stroke="#0d0c0b" stroke-width="${6 * k}" paint-order="stroke">${label}</text>` : "");
        ov.appendChild(g);
        tl.fromTo(g, { opacity: 0, scale: 0.2, transformOrigin: "center center" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2.4)" }, t);
        tl.fromTo(g.querySelector(".rg"), { opacity: 0.9, scale: 0.4, transformOrigin: "center center" }, { opacity: 0, scale: 2.2, duration: 1.1, ease: "power2.out", repeat: 2 }, t + 0.1);
        sfx(t, "pin", { g: 0.35 }); return g;
      };
      api.arc = (a, b, t, color, d, bend) => {
        const [x1, y1] = M.pins[a], [x2, y2] = M.pins[b]; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - (bend == null ? 0.28 : bend) * Math.hypot(x2 - x1, y2 - y1);
        const pth = document.createElementNS(NS, "path"); pth.setAttribute("d", `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`); pth.setAttribute("fill", "none"); pth.setAttribute("stroke", color || "#ffb03a");
        pth.setAttribute("stroke-width", 5 / (sc || 1)); pth.setAttribute("stroke-linecap", "round"); pth.setAttribute("stroke-dasharray", "1"); ov.appendChild(pth);
        const L = pth.getTotalLength(); pth.setAttribute("stroke-dasharray", L); pth.setAttribute("stroke-dashoffset", L);
        tl.fromTo(pth, { attr: { "stroke-dashoffset": L } }, { attr: { "stroke-dashoffset": 0 }, duration: d || 1.0, ease: "power2.inOut" }, t);
        sfx(t, "whoosh", { g: 0.22 }); return pth;
      };
      return api;
    }
    // chain of nodes [{icon,label}] laid out left to right
    function chain(p, items, x0, y, dx) { return items.map((it, k) => { const n = div(p, "node", `left:${x0 + k * dx}px;top:${y}px;opacity:0`); const im = document.createElement("img"); im.src = A + it.icon + ".png"; n.appendChild(im); div(n, "nl", "", it.label); return n; }); }

    /* ---------- big text: statement / quote / name card ---------- */
    function cover(a, b) { covers.push([a, b]); }
    function scrimOn(t0, t1, op) { tl.to("#scrim", { opacity: op == null ? 0.78 : op, duration: 0.3 }, t0); tl.to("#scrim", { opacity: 0, duration: 0.4 }, t1); }
    function statement(t0, t1, html, oo) { if (!(t1 > t0 + 0.4)) throw new Error("statement order " + t0 + " -> " + t1 + " " + html);
      oo = oo || {}; const el = div(document.getElementById("qlayer"), "stmt", `top:${oo.y || 46}%;font-size:${oo.size || 120}px;opacity:0`, html);
      // wrap words for a rise-in
      const words = []; el.querySelectorAll("*").forEach(() => {});
      const walk = (node) => { [...node.childNodes].forEach((c) => { if (c.nodeType === 3) { const frag = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach((w) => { if (!w.trim()) { frag.appendChild(document.createTextNode(w)); return; } const s = document.createElement("span"); s.className = "w"; s.textContent = w; frag.appendChild(s); words.push(s); }); node.replaceChild(frag, c); } else walk(c); }); };
      walk(el);
      tl.set(el, { opacity: 1 }, t0);
      if (oo.times) words.forEach((w, i) => tl.fromTo(w, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.7)" }, oo.times[Math.min(i, oo.times.length - 1)]));
      else tl.fromTo(words, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)", stagger: oo.st || 0.06 }, t0);
      tl.to(el, { opacity: 0, scale: 1.03, duration: 0.35 }, t1);
      if (oo.scrim !== false) scrimOn(t0 - 0.1, t1, oo.scrim);
      if (oo.mute !== false) cover(t0 - 0.05, t1 + 0.1);
      sfx(t0, oo.sfx || "hit", { g: oo.g || 0.4 });
      return el;
    }
    function quote(t0, t1, text, who, oo) { if (!(t1 > t0 + 0.4)) throw new Error("quote order " + t0 + " -> " + t1 + " " + text);
      oo = oo || {}; const q = div(document.getElementById("qlayer"), "qt", `opacity:0;top:${oo.y || 44}%`); div(q, "qmark", "", "“");
      const qq = div(q, "q", oo.size ? `font-size:${oo.size}px` : ""); if (who) div(q, "who", "", who);
      tl.fromTo(q, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: EZ }, t0);
      typeOn(qq, text, t0 + 0.1, Math.min(t1 - 0.3, t0 + 0.1 + text.length * (oo.cps || 0.045)));
      tl.to(q, { opacity: 0, duration: 0.4 }, t1);
      scrimOn(t0 - 0.1, t1, oo.scrim); cover(t0 - 0.05, t1 + 0.1); sfx(t0, "type", { g: 0.25, d: Math.min(t1 - t0, text.length * 0.045) });
      return q;
    }
    function nameCard(t0, t1, name, role) { const c = div(document.getElementById("qlayer"), "nc", "opacity:0", `<div class="n">${name}</div><div class="r">${role}</div>`); tl.fromTo(c, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.5, ease: EZ }, t0); tl.to(c, { opacity: 0, x: -30, duration: 0.4 }, t1); sfx(t0, "card", { g: 0.3 }); return c; }

    /* ---------- captions (hidden inside cover windows) ---------- */
    // ---------- v2: real media ----------
    let vidN = 0;
    function media(p, id, t0, t1, o) {
      o = o || {};
      const M = (window.MEDIA || {})[id]; if (!M) throw new Error("no media " + id);
      const x = o.x != null ? o.x : 0, y = o.y != null ? o.y : 0, w = o.w || 1920, h = o.h || 1080;
      const box = div(p, "mbox" + (o.inset ? " inset" : "") + (o.full ? " full" : ""), `left:${x}px;top:${y}px;width:${w}px;height:${h}px;opacity:0;${o.css || ""}`);
      let el;
      if (M.v) {
        el = document.createElement("video"); el.id = "v" + (++vidN) + "_" + id; el.className = "clip mfill";
        el.setAttribute("data-start", t0.toFixed(3)); el.setAttribute("data-duration", Math.max(0.2, Math.min(t1 - t0, M.d - (o.ms || 0) - 0.05)).toFixed(3));
        el.setAttribute("data-media-start", String(o.ms || 0)); el.muted = true; el.setAttribute("muted", ""); el.setAttribute("playsinline", ""); el.src = M.src;
      } else { el = document.createElement("img"); el.className = "mfill"; el.src = M.src; }
      el.style.objectFit = o.fit || "cover"; el.style.objectPosition = o.pos || "50% 50%"; if (o.fit === "contain") el.style.background = "#0B0C10";
      box.appendChild(el);
      if (o.dim != null) { const sc = document.createElement("div"); sc.className = "scrim"; sc.style.background = `linear-gradient(180deg, rgba(11,12,16,${o.dim * 0.75}) 0%, rgba(11,12,16,${o.dim * 0.55}) 45%, rgba(11,12,16,${Math.min(0.96, o.dim + 0.25)}) 100%)`; box.appendChild(sc); }
      if (o.tag) { const c = document.createElement("div"); c.className = "mchip " + (o.tagc || "loc"); c.textContent = o.tag; box.appendChild(c); }
      const fi = o.fi != null ? o.fi : 0.35, fo = o.fo != null ? o.fo : 0.35;
      tl.fromTo(box, { opacity: 0 }, { opacity: 1, duration: fi, ease: "power1.out" }, t0);
      if (t1 < DUR - 0.05) tl.to(box, { opacity: 0, duration: fo, ease: "power1.in" }, Math.max(t0 + fi, t1 - fo));
      const k0 = o.kb ? o.kb[0] : 1.0, k1 = o.kb ? o.kb[1] : 1.08;
      tl.fromTo(el, { scale: k0, xPercent: o.pan ? -o.pan : 0 }, { scale: k1, xPercent: o.pan ? o.pan : 0, duration: Math.max(0.5, t1 - t0), ease: "none" }, t0);
      if (o.pop) { tl.fromTo(box, { scale: 0.86, y: 40 }, { scale: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, t0); sfx(t0, "pop", { g: 0.3 }); }
      (window.__MUSE = window.__MUSE || []).push({ id: id.replace(/_c$/, ""), t0: +t0.toFixed(2), t1: +Math.min(t1, DUR).toFixed(2) });
      return box;
    }
    // full-bleed media behind a beat's graphics: items = [id, ...] or [[id, t0, t1, opts], ...]
    function bg(p, items, t0, t1, o) {
      o = o || {}; const n = items.length; const out = [];
      items.forEach((it, i) => {
        let id = it, a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n, oo = {};
        if (Array.isArray(it)) { id = it[0]; a = it[1]; b = it[2]; oo = it[3] || {}; }
        const kbs = [[1.02, 1.12], [1.12, 1.02], [1.06, 1.06]];
        const m = media(p, id, a, Math.min(b + 0.35, t1), Object.assign({ full: true, dim: o.dim != null ? o.dim : 0.55, kb: kbs[i % 2], pan: (i % 3 === 2) ? 3 : 0, fi: i ? 0.45 : 0.3 }, o, oo));
        p.insertBefore(m, p.firstChild); out.push(m);
        if (i) sfx(a, "swipe", { g: 0.12 });
      });
      return out;
    }
    function inset(p, id, x, y, w, h, t0, t1, o) { return media(p, id, t0, t1, Object.assign({ x, y, w, h, inset: true, pop: true, kb: [1.0, 1.06] }, o || {})); }
    function card(p, id, t0, t1, o) { o = o || {}; const w = o.w || 1500, h = Math.round(w * 900 / 1920); return media(p, id + "_c", t0, t1, Object.assign({ x: o.x != null ? o.x : 960 - w / 2, y: o.y != null ? o.y : 470 - h / 2, w, h, inset: true, pop: true, kb: [1.0, 1.04], fit: "cover", pos: "50% 0%" }, o)); }

    // ---------- v2.1: backdrop track, photo thumbs, timed hides ----------
    // a dim photo track behind every beat, so no frame is ever empty: items [[id, t0, t1, opts], ...]
    function backdrop(items, o) {
      o = o || {}; const host = div(root, "bdrop", ""); root.insertBefore(host, root.firstChild);
      items.forEach((it, i) => { const [id, a, b, oo] = it;
        media(host, id, a, Math.min(DUR, b + 0.5), Object.assign({ full: true, dim: o.dim != null ? o.dim : 0.72, kb: i % 2 ? [1.1, 1.02] : [1.02, 1.1], pan: i % 3 === 2 ? 2 : 0, fi: i ? 0.6 : 0.4, fo: 0.6 }, oo || {})); });
      return host;
    }
    function thumb(p, id, x, y, w, h, o) {
      o = o || {}; const M = (window.MEDIA || {})[id]; if (!M || M.v) throw new Error("thumb needs a still: " + id);
      const d = div(p, "thumb", `left:${x}px;top:${y}px;width:${w}px;height:${h}px;${o.css || ""}`);
      const i = document.createElement("img"); i.src = M.src; i.style.objectPosition = o.pos || "50% 50%"; d.appendChild(i);
      if (o.t0 != null) tl.fromTo(i, { scale: 1.0 }, { scale: 1.08, duration: Math.max(0.5, (o.t1 || DUR) - o.t0), ease: "none" }, o.t0);
      { const bt = d.closest ? d.closest(".beat") : null; (window.__MUSE = window.__MUSE || []).push({ id: id.replace(/_c$/, ""), t0: +((o.t0 != null ? o.t0 : (bt && bt.t0) || 0)).toFixed(2), t1: +((bt && bt.t1) || DUR).toFixed(2), k: "thumb" }); }
      return d;
    }
    // swap a 3D-art icon for a real photo in the same spot
    function photoIc(icEl, id, o) {
      o = o || {}; const M = (window.MEDIA || {})[id]; if (!M || M.v) throw new Error("photoIc needs a still: " + id);
      icEl.i.src = M.src; icEl.i.style.objectFit = "cover"; icEl.i.style.objectPosition = o.pos || "50% 50%"; if (o.box) icEl.i.style.objectViewBox = o.box;
      icEl.i.style.borderRadius = o.round ? "50%" : "18px"; icEl.i.style.border = "3px solid " + (o.col || "rgba(245,245,242,0.85)"); icEl.i.style.boxShadow = "0 16px 40px rgba(0,0,0,0.6)"; icEl.i.style.filter = "none";
      { const bt = icEl.closest ? icEl.closest(".beat") : null; (window.__MUSE = window.__MUSE || []).push({ id: id.replace(/_c$/, ""), t0: +((o.t0 != null ? o.t0 : (bt && bt.t0) || 0)).toFixed(2), t1: +((bt && bt.t1) || DUR).toFixed(2), k: "thumb" }); }
      return icEl;
    }
    function hideAt(t, els, d) { const L = [els].flat(4).filter(Boolean); if (L.length) tl.to(L, { opacity: 0, duration: d || 0.25, ease: "power1.in" }, t); }
    // mood changes from the voice tags: grade/accent + a hit on the change
    function moods(list) {
      const M = { serious: [124, 196, 255], softly: [90, 110, 160], curious: [200, 255, 77], warmly: [255, 181, 71], amused: [255, 122, 198], concerned: [255, 107, 107], whispers: [150, 30, 30] };
      (list || []).forEach((m) => { const t = m.t + LEAD; const c = M[m.tag]; if (!c || t < 0.3) return; mood(t, c, 0.6, 0.45);
        tl.fromTo(root, { scale: 1.025 }, { scale: 1, duration: 0.35, ease: "power2.out" }, t); sfx(t, "hit", { g: 0.16 }); });
    }
    function captions(CAPS) {
      const capsRoot = document.getElementById("caps");
      (CAPS || []).forEach((cc0) => {
        const cc = { t0: cc0.t0 + LEAD, t1: cc0.t1 + LEAD, w: cc0.w.map((w) => ({ d: w.d, s: w.s + LEAD, e: w.e + LEAD, emph: w.emph })) };
        const keep = cc.w.filter((w) => !covers.some(([a, b]) => w.s >= a && w.s < b));
        if (!keep.length) return;
        let t1 = cc.t1; for (const [a] of covers) if (a > keep[0].s && a < t1) t1 = a;
        const c = div(capsRoot, "cap");
        const sp = keep.map((w) => { const s = document.createElement("span"); s.className = "cw"; s.textContent = w.d; c.appendChild(s); return { s, w }; });
        tl.fromTo(c, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.12 }, Math.max(cc.t0, keep[0].s - 0.06));
        tl.set(c, { opacity: 0 }, t1);
        sp.forEach(({ s, w }, k) => { const end = k + 1 < sp.length ? sp[k + 1].w.s : t1;
          if (w.emph) { tl.set(s, { color: "#0B0C10", backgroundColor: "#C8FF4D", borderRadius: "10px", WebkitTextStrokeWidth: "0px", padding: "0 0.14em" }, w.s); tl.fromTo(s, { scale: 1.25 }, { scale: 1, duration: 0.18, ease: "back.out(2)" }, w.s); sfx(w.s, "pop", { g: 0.12 }); }
          else { tl.set(s, { color: "#C8FF4D" }, w.s); tl.set(s, { color: "#F5F5F2" }, end); } });
      });
    }

    function finalize() {
      const gp = { f: 0 }, gEl = document.getElementById("grain");
      tl.fromTo(gp, { f: 0 }, { f: DUR * 24, duration: DUR, ease: "none", onUpdate() { const f = Math.floor(gp.f); gEl.style.backgroundPosition = `${(f * 137) % 512}px ${(f * 271) % 512}px`; } }, 0);
      const mp = { t: 0 }; tl.fromTo(mp, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate() { BG.t = mp.t; bgDraw(); } }, 0);
      tl.set({}, {}, DUR);
      window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl; tl.seek(0); bgDraw(); document.body.setAttribute("data-cuts", JSON.stringify(window.__CUTS || [])); document.body.setAttribute("data-muse", JSON.stringify(window.__MUSE || []));
    }

    return { media, bg, inset, card, moods, backdrop, thumb, photoIc, hideAt, tl, root, A, DUR, LEAD, END, W, P, rnd, div, svg, ic, shadow, lbl, hl, tag, big, sub, popIn, popOut, slideIn, fadeIn, fadeOut, bob, sway, drift, shake, pulse, glow, dim, draw, flash,
      typeOn, count, sfx, beat, enter, exit, camPush, mood, evidence, stamp, phone, notif, bubble, bars, donut, dots, map, chain, cover, scrimOn, statement, quote, nameCard, captions, finalize, BG };
  };
})();
