/* Rishtay Kyun Toot-te Hain · long-form engine (Urdu, RTL Nastaliq captions). Forked from How to Succeed in
 * Relationships' hr.js (v4 rules: digest pauses, let-it-land beats, chapter resets with music).
 * RK.create({dur, words, ch}) -> E. Every motion sits on one paused GSAP timeline that HyperFrames seeks.
 * words are already in page time (prep inserts the lead and the cadence pauses). E.W("لاہور", k, "e") / E.P("دو ہزار", k)
 * give the start (or end) of the k-th match; Urdu is matched without punctuation or diacritics.
 * QA built in: every text element registers [t0, t1] (body[data-txt]); every full-frame shot registers (body[data-shots]);
 * "hold" windows (digest pauses) register in body[data-holds] so the check can fail anything that appears inside one. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  function rnd(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const COL = { lime: "#C8FF4D", blue: "#7CC4FF", amber: "#FFB547", pink: "#FF7AC6", red: "#FF6B6B", ink: "#F5F5F2", gold: "#E9B44C", grey: "#6B6F7A" };
  window.RK = { rnd, COL };

  RK.create = function (o) {
    const DUR = o.dur, root = document.getElementById("stage");
    const tl = gsap.timeline({ paused: true });
    const EZ = "power3.out";
    const covers = [], SFX = [], TXT = [], SHOTS = [], HOLDS = [], APPEAR = [];
    window.__SFX = SFX;
    const norm = (s) => String(s).normalize("NFC").replace(/[\p{M}]/gu, "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
    const WL = (o.words || []).map((w) => ({ n: norm(w.text), s: w.start, e: w.end }));
    function W(word, k, edge) { const n = norm(word); let c = 0; for (const w of WL) if (w.n === n && ++c === (k || 1)) return edge === "e" ? w.e : w.s; throw new Error("W missing: " + word + " #" + (k || 1)); }
    function P(phrase, k, edge) {
      const parts = phrase.split(/\s+/).map(norm).filter(Boolean); let c = 0;
      for (let i = 0; i + parts.length <= WL.length; i++) {
        let ok = true; for (let j = 0; j < parts.length; j++) if (WL[i + j].n !== parts[j]) { ok = false; break; }
        if (ok && ++c === (k || 1)) return edge === "e" ? WL[i + parts.length - 1].e : WL[i].s;
      }
      throw new Error("P missing: " + phrase + " #" + (k || 1));
    }

    // at("T03", "تین سوال", k, "e"): the k-th match of a phrase inside one block (robust when words repeat across a page)
    const WB = (o.words || []).map((w) => ({ n: norm(w.text), s: w.start, e: w.end, b: w.b }));
    function at(blk, phrase, k, edge) {
      const parts = phrase.split(/\s+/).map(norm).filter(Boolean); let c = 0; const L = WB.filter((w) => w.b === blk);
      for (let i = 0; i + parts.length <= L.length; i++) {
        let ok = true; for (let j = 0; j < parts.length; j++) if (L[i + j].n !== parts[j]) { ok = false; break; }
        if (ok && ++c === (k || 1)) return edge === "e" ? L[i + parts.length - 1].e : L[i].s;
      }
      throw new Error("at missing: " + blk + " " + phrase + " #" + (k || 1));
    }
    const PAUSES = window.PAUSES || [], BLOCKS = window.BLOCKS || [];
    const pause = (blk, kind, k) => { const L = PAUSES.filter((p) => p.blk === blk && (!kind || p.k === kind)); const p = L[(k || 1) - 1]; if (!p) throw new Error("pause missing " + blk + " " + kind); return p; };
    const blk = (id) => { const b = BLOCKS.find((x) => x.id === id); if (!b) throw new Error("block missing " + id); return b; };

    /* ---------- helpers ---------- */
    function div(p, c, css, html) { const d = document.createElement("div"); if (c) d.className = c; if (css) d.style.cssText = css; if (html != null) d.innerHTML = html; (p || root).appendChild(d); return d; }
    function svg(p, w, h, inner, css) { const s = document.createElementNS(NS, "svg"); s.setAttribute("width", w); s.setAttribute("height", h); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.style.cssText = "position:absolute;overflow:visible;" + (css || ""); s.innerHTML = inner; (p || root).appendChild(s); return s; }
    function sfx(t, type, opts) { SFX.push(Object.assign({ t: +t.toFixed(3), type }, opts || {})); }
    function txt(t0, t1, what) { TXT.push([+t0.toFixed(2), +t1.toFixed(2), what]); }
    function appear(t, what) { APPEAR.push([+t.toFixed(2), what]); }
    function hold(a, b, what) { HOLDS.push([+a.toFixed(2), +b.toFixed(2), what || "digest"]); }
    function fadeIn(t, els, d) { tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d || 0.5, ease: "power1.out" }, t); }
    function fadeOut(t, els, d) { tl.to(els, { opacity: 0, duration: d || 0.45, ease: "power1.in" }, t); }
    function popIn(t, els, from) { const to = { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.6)" }; if (from && "x" in from) to.x = 0; if (from && "y" in from) to.y = 0;
      tl.fromTo(els, Object.assign({ opacity: 0, scale: 0.6 }, from || {}), to, t); appear(t, "pop"); }
    function draw(t, el, d, ease) { const L = el.getTotalLength ? el.getTotalLength() : 1000; el.style.strokeDasharray = L; tl.set(el, { strokeDashoffset: L }, 0); tl.fromTo(el, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: d || 0.9, ease: ease || "power2.inOut" }, t); }
    // odometer-style counter: lands exactly at t1 (easeOutExpo), formatted with thousands separators
    function count(el, t0, t1, from, to, fmt, ease) { const ob = { v: from }; const f = fmt || ((x) => Math.round(x).toLocaleString("en-US")); tl.set(el, { textContent: f(from) }, Math.max(0, t0 - 0.01));
      tl.fromTo(ob, { v: from }, { v: to, duration: t1 - t0, ease: ease || "expo.out", immediateRender: false, onUpdate() { el.textContent = f(ob.v); } }, t0); }

    /* ---------- shots: one full-frame layer each ---------- */
    function shot(t0, t1, name, o) {
      o = o || {};
      if (!(t1 > t0 + 0.3)) throw new Error("shot order " + name + " " + t0 + " -> " + t1);
      const el = div(root, "shot", "opacity:0");
      const fi = o.fi != null ? o.fi : 0.5, fo = o.fo != null ? o.fo : 0.5;
      if (o.enter === "cut" || t0 < 0.01) tl.set(el, { opacity: 1 }, t0); else tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: fi, ease: "power1.inOut" }, t0);
      if (o.enter === "rise") tl.fromTo(el, { y: 60 }, { y: 0, duration: 0.9, ease: EZ }, t0);
      if (o.enter === "zoom") tl.fromTo(el, { scale: 1.1 }, { scale: 1, duration: 1.0, ease: EZ }, t0);
      if (o.enter === "push") tl.fromTo(el, { xPercent: o.dir === "l" ? 6 : -6 }, { xPercent: 0, duration: 0.8, ease: EZ }, t0);
      if (t1 < DUR - 0.05) { tl.to(el, { opacity: 0, duration: fo, ease: "power1.inOut" }, t1); tl.set(el, { visibility: "hidden" }, t1 + fo + 0.02); }
      SHOTS.push({ t0: +t0.toFixed(2), t1: +Math.min(t1, DUR).toFixed(2), name, kind: o.kind || "graphic" });
      (window.__CUTS = window.__CUTS || []).push(+t0.toFixed(2));
      if (o.sfx !== false && t0 > 0.2) sfx(t0, o.sfx || "swipe", { g: 0.12 });
      el.t0 = t0; el.t1 = t1;
      return el;
    }
    // real or rendered media as a full-frame shot. A video adopts its static <video id> tag (written into the page by
    // prep), so the renderer extracts its frames; stills push slowly.
    function media(t0, t1, id, o) {
      o = o || {};
      const M = (window.MEDIA || {})[id]; if (!M) throw new Error("no media " + id);
      const el = shot(t0, t1, id, Object.assign({ kind: o.kind || (id.startsWith("V_") ? "video" : id.startsWith("RM_") || id === "S_ROOM" ? "room3d" : id.startsWith("CUP_") ? "cup3d" : (M.v ? "video" : "still")) }, o));
      let m;
      if (M.v) {
        const ms = o.ms || 0, len = Math.min(t1 - t0 + (o.fo != null ? o.fo : 0.5) + 0.1, DUR - t0);
        if (ms + len > M.d + 0.05) console.warn(`clip short: ${id} needs ${len.toFixed(2)} from ${ms}, has ${(M.d - ms).toFixed(2)}`);
        const vid = o.vid || ("v_" + id + "_" + Math.round(t0 * 100));
        // the renderer only honours a clip's start offset reliably from 0: a trimmed copy (make_cuts_rk.py) plays instead
        const CUT = ms > 0 ? (window.MEDIA_CUTS || {})[id + "@" + ms] : null;
        if (ms > 0 && !CUT) console.warn("no cut for " + id + "@" + ms);
        m = document.getElementById(vid);
        if (!m) { m = document.createElement("video"); m.id = vid; m.muted = true; m.setAttribute("muted", ""); m.setAttribute("playsinline", ""); m.src = CUT ? CUT.src : M.src;
          m.setAttribute("data-start", t0.toFixed(3)); m.setAttribute("data-duration", Math.min(len, M.d - ms).toFixed(3)); m.setAttribute("data-media-start", CUT ? "0" : String(ms)); }
        m.className = "clip mfill";
        (window.__VIDS = window.__VIDS || []).push({ id: vid, src: M.src, start: +t0.toFixed(3), dur: +Math.min(len, M.d - ms).toFixed(3), ms });
      } else { m = document.createElement("img"); m.className = "mfill"; m.src = M.src; }
      m.style.objectFit = o.fit || "cover"; m.style.objectPosition = o.pos || "50% 50%";
      el.appendChild(m);
      const k = o.kb || (M.v ? [1.0, 1.04] : [1.0, 1.08]);
      if (k[0] !== 1 || k[1] !== 1 || o.pan) tl.fromTo(m, { scale: k[0], xPercent: o.pan ? -o.pan : 0 }, { scale: k[1], xPercent: o.pan || 0, duration: Math.max(0.5, t1 - t0 + 0.5), ease: "none" }, t0);
      if (o.grade) m.style.filter = o.grade;
      const sc = div(el, "mscrim", `opacity:${o.dim == null ? 0.25 : o.dim}`);
      if (o.tag) { const ta = o.tagAt != null ? o.tagAt : t0 + 0.25; const c = div(el, "mtag", "opacity:0", o.tag);
        tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.4 }, ta); txt(ta, t1 + 0.5, "tag:" + o.tag); }
      (window.__MUSE = window.__MUSE || []).push({ id, t0: +t0.toFixed(2), t1: +t1.toFixed(2), ms: o.ms || 0, tag: o.tag || "" });
      el.m = m; el.scrim = sc;
      return el;
    }
    function gshot(t0, t1, name, o) { const el = shot(t0, t1, name, Object.assign({ kind: "graphic" }, o || {})); div(el, "gdim", ""); return el; }

    /* ---------- text: Urdu labels (Nastaliq), Latin labels, the hook title ---------- */
    function ur(p, text, x, y, t0, t1, o) {
      o = o || {};
      const c = div(p, "ulabel" + (o.cls ? " " + o.cls : ""), `left:${x}px;top:${y}px;color:${o.color || COL.ink};${o.size ? "font-size:" + o.size + "px;" : ""}${o.bc ? "border-color:" + o.bc + ";" : ""}opacity:0`, text);
      c.setAttribute("dir", "rtl"); c.setAttribute("lang", "ur");
      gsap.set(c, { xPercent: o.anchor === "r" ? -100 : o.anchor === "l" ? 0 : -50, yPercent: -50 });
      tl.fromTo(c, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: EZ }, t0);
      if (t1 != null) tl.to(c, { opacity: 0, duration: 0.35 }, t1);
      txt(t0, (t1 == null ? (p && p.t1 != null ? p.t1 + 0.5 : DUR) : t1 + 0.35), "ur:" + text); appear(t0, "ur:" + text); if (o.sfx !== false) sfx(t0, o.sfx || "pop", { g: 0.1 });
      return c;
    }
    function chip(p, text, x, y, t0, t1, o) {
      o = o || {};
      const c = div(p, "chip", `left:${x}px;top:${y}px;color:${o.color || COL.lime};${o.size ? "font-size:" + o.size + "px;" : ""}opacity:0`, text); gsap.set(c, { xPercent: o.anchor === "l" ? 0 : -50, yPercent: -50 });
      tl.fromTo(c, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: EZ }, t0);
      if (t1 != null) tl.to(c, { opacity: 0, duration: 0.35 }, t1);
      txt(t0, (t1 == null ? (p && p.t1 != null ? p.t1 + 0.5 : DUR) : t1 + 0.35), "chip:" + text); appear(t0, "chip:" + text); sfx(t0, "pop", { g: 0.1 });
      return c;
    }
    function cover(a, b) { covers.push([a, b]); }

    /* ---------- the real page: a capture on a dark card, highlight sweeps keyed to the voice ---------- */
    // sweeps: [[hlKey, t, dur]]; the card is one element (the capture + its source line)
    function capture(p, t0, t1, id, o) {
      o = o || {};
      const PR = (window.PROOFS || {})[id];
      if (!PR) { // not in hand: a red slot that names what is missing (QA lists it; the final render is blocked on it)
        const miss = div(p, "missing", `left:${o.x || 120}px;top:${o.y || 120}px;width:${(o.w || 800) + 48}px;opacity:0`, `CAPTURE NEEDED<br><b>${id}</b><br>${o.need || ""}`);
        tl.fromTo(miss, { opacity: 0 }, { opacity: 1, duration: 0.3 }, t0); if (t1 < DUR - 0.05) tl.to(miss, { opacity: 0, duration: 0.3 }, t1);
        (window.__MISSING = window.__MISSING || []).push(id); txt(t0, t1, "missing:" + id); return { wrap: miss, card: miss, box: miss, hls: {} };
      }
      const w = o.w || 800, h = w * PR.h / PR.w;
      const wrap = div(p, "capwrap", `left:${o.x || 120}px;top:${o.y || 120}px;width:${w + 48}px;perspective:1400px;opacity:0`);
      const card = div(wrap, "ccard", "");
      const box = div(card, "cimg", `width:${w}px;height:${h}px`);
      const im = document.createElement("img"); im.src = PR.src; box.appendChild(im);
      const hls = {};
      Object.entries(PR.hl).forEach(([k, r]) => { hls[k] = div(box, "chl", `left:${r[0] * 100}%;top:${r[1] * 100}%;width:${(r[2] - r[0]) * 100}%;height:${(r[3] - r[1]) * 100}%`); tl.set(hls[k], { scaleX: 0 }, 0); });
      (o.sweeps || []).forEach(([k, t, d]) => { tl.fromTo(hls[k], { scaleX: 0 }, { scaleX: 1, duration: d || 0.9, ease: "power2.inOut" }, t); sfx(t, "marker", { g: 0.16 }); appear(t, "sweep:" + k); });
      if (o.src) div(card, "csrc", "", o.src);
      tl.fromTo(wrap, { opacity: 0 }, { opacity: 1, duration: 0.35 }, t0);
      tl.fromTo(card, { rotationX: o.tilt0 == null ? 20 : o.tilt0, rotationZ: o.rz0 || -3, y: 160, z: -120 }, { rotationX: o.tilt1 == null ? 9 : o.tilt1, rotationZ: o.rz1 || -1.5, y: 0, z: 0, duration: 1.1, ease: EZ }, t0);
      tl.to(card, { rotationX: (o.tilt1 == null ? 9 : o.tilt1) - 3, z: 30, duration: Math.max(0.5, Math.min(t1, DUR) - t0 - 1.1), ease: "none" }, t0 + 1.1);
      if (t1 < DUR - 0.05) tl.to(wrap, { opacity: 0, duration: 0.4 }, t1);
      txt(t0, Math.min(DUR, t1 + 0.4), "capture:" + id); appear(t0, "capture:" + id); sfx(t0, "paper", { g: 0.3 });
      (window.__MUSE = window.__MUSE || []).push({ id, t0: +t0.toFixed(2), t1: +t1.toFixed(2) });
      return { wrap, card, box, hls };
    }

    // kinetic Urdu: the words of a line rise in reading order (right to left), each on its own beat or on its spoken word
    function kin(p, text, x, y, size, t0, t1, o) {
      o = o || {};
      const c = div(p, "kin" + (o.cls ? " " + o.cls : ""), `left:${x}px;top:${y}px;font-size:${size}px;color:${o.color || COL.ink}`);
      c.setAttribute("dir", "rtl"); c.setAttribute("lang", "ur"); gsap.set(c, { xPercent: o.anchor === "r" ? -100 : -50, yPercent: -50 });
      const ws = text.split(/\s+/).map((w) => { const s = document.createElement("span"); s.className = "kw"; s.innerHTML = w; c.appendChild(s); c.appendChild(document.createTextNode(" ")); return s; });
      const times = o.times || ws.map((_, i) => t0 + i * (o.stagger || 0.12));
      ws.forEach((s, i) => tl.fromTo(s, { opacity: 0, y: 26, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: EZ }, times[i]));
      (o.hot || []).forEach((i) => tl.to(ws[i], { color: o.hotColor || COL.lime, duration: 0.3 }, times[i] + 0.1));
      if (t1 != null) tl.to(c, { opacity: 0, y: -14, duration: 0.4, ease: "power1.in" }, t1);
      txt(t0, t1 == null ? (p && p.t1 != null ? p.t1 + 0.5 : DUR) : t1 + 0.4, "kin:" + text); appear(t0, "kin"); if (o.sfx !== false) sfx(t0, "whoosh", { g: 0.08 });
      c.ws = ws; return c;
    }
    // a designed card (one element): dark glass, an accent rule, Urdu text; o.icon = inline svg markup
    function card(p, html, x, y, t0, t1, o) {
      o = o || {};
      const c = div(p, "dcard" + (o.cls ? " " + o.cls : ""), `left:${x}px;top:${y}px;${o.w ? "width:" + o.w + "px;" : ""}--ac:${o.color || COL.lime};opacity:0`, html);
      gsap.set(c, { xPercent: -50, yPercent: -50 });
      tl.fromTo(c, { opacity: 0, y: 40, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: EZ }, t0);
      if (t1 != null) tl.to(c, { opacity: 0, y: -20, duration: 0.4 }, t1);
      txt(t0, t1 == null ? (p && p.t1 != null ? p.t1 + 0.5 : DUR) : t1 + 0.4, "card"); appear(t0, "card"); sfx(t0, o.sfx || "card", { g: 0.2 });
      return c;
    }
    // chapter reset: the cup take (its crack lands about 0.6 s in), then the next chapter's name over it, music phrase
    function reset(t0, t1, take, title, ro, o) {
      o = o || {};
      const sh = media(t0, t1, take, { kb: [1, 1], dim: 0, sfx: "swell" });
      sfx(t0 + (o.crackAt || 0.6), "crack", { g: 0.36 }); sfx(t0 + (o.phraseAt || 0), "phrase", { g: 0 });
      if (title) {
        const ta = t0 + (o.titleAt || 1.35);
        tl.to(sh.m, { filter: "blur(6px) brightness(0.55)", duration: 0.7, ease: "power1.inOut" }, ta - 0.2);
        const en = !/[\u0600-\u06FF]/.test(title);   // English chapter cards (Asad, 10 Dec); Urdu still supported
        const c = div(sh, "chapc", "opacity:0", `<div class="cu${en ? " en" : ""}"${en ? "" : ' dir="rtl" lang="ur"'}>${title}</div>${ro ? `<div class="cr">${ro}</div>` : ""}<div class="cl"></div>`);
        tl.fromTo(c, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: EZ }, ta);
        tl.fromTo(c.querySelector(".cl"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, ta + 0.3);
        txt(ta, t1 + 0.5, "chapter:" + title); appear(ta, "chapter");
      }
      cover(t0, t1 + 0.2);
      return sh;
    }

    /* ---------- background: warm drifting light on #0B0C10 (behind graphic shots), mood-tinted ---------- */
    const BG = { r: 255, g: 181, b: 71, a: 0.5, t: 0 };
    const TONE = { softly: [255, 190, 120], warmly: [255, 181, 71], serious: [124, 170, 230], calm: [150, 190, 230], curious: [124, 196, 255], slowly: [190, 170, 220],
      thoughtful: [150, 160, 210], amused: [255, 200, 110], gently: [255, 196, 140], sighs: [140, 150, 180], firm: [255, 120, 110], hopeful: [233, 200, 120], warm: [255, 181, 71] };
    function mood(t, rgb, d, a) { tl.to(BG, { r: rgb[0], g: rgb[1], b: rgb[2], a: a == null ? BG.a : a, duration: d || 1.2, ease: "sine.inOut" }, t); }
    // the picture follows the voice: each tag turns the grade on its first word (a short turn, with a soft hit)
    function moods(list) {
      const tint = document.getElementById("tint");
      (list || []).forEach((m, i) => { const c = TONE[m.tag]; if (!c) return; const t = m.t;
        if (i === 0 && t < 0.4) { tl.set(BG, { r: c[0], g: c[1], b: c[2] }, 0); if (tint) tl.set(tint, { backgroundColor: `rgba(${c[0]},${c[1]},${c[2]},0.10)` }, 0); return; }
        mood(t, c, 0.9); if (tint) tl.to(tint, { backgroundColor: `rgba(${c[0]},${c[1]},${c[2]},0.10)`, duration: 0.9, ease: "sine.inOut" }, t);
        sfx(t, "turn", { g: 0.14 }); });
    }
    const bc = document.getElementById("bgc"), bx = bc.getContext("2d");
    const R0 = rnd(41 + (o.ch || 0)), BLOBS = []; for (let i = 0; i < 5; i++) BLOBS.push({ x: 150 + R0() * 1600, y: 120 + R0() * 760, r: 340 + R0() * 380, ph: R0() * 6.28, sp: 0.04 + R0() * 0.05 });
    function bgDraw() {
      bx.fillStyle = "#0B0C10"; bx.fillRect(0, 0, 1920, 1080);
      const r = Math.round(BG.r), g = Math.round(BG.g), b = Math.round(BG.b);
      for (const ob of BLOBS) {
        const x = ob.x + Math.sin(BG.t * ob.sp + ob.ph) * 140, y = ob.y + Math.cos(BG.t * ob.sp * 0.8 + ob.ph) * 80;
        const gr = bx.createRadialGradient(x, y, 0, x, y, ob.r); gr.addColorStop(0, `rgba(${r},${g},${b},${0.11 * BG.a})`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
        bx.fillStyle = gr; bx.beginPath(); bx.arc(x, y, ob.r, 0, 6.2832); bx.fill();
      }
      // a slow ring of chai seen from above: the quiet motif under every graphic
      bx.strokeStyle = `rgba(${r},${g},${b},0.045)`; bx.lineWidth = 1.5;
      for (let k = 0; k < 8; k++) { const rr = ((BG.t * 8 + k * 120) % 960); bx.beginPath(); bx.arc(1620, 900, rr, 0, 6.2832); bx.stroke(); }
    }

    /* ---------- Urdu karaoke captions (RTL, Nastaliq), hidden inside cover windows ---------- */
    function captions(CAPS) {
      const capsRoot = document.getElementById("caps");
      let prevEnd = -1;   // a caption never fades in before the one before it has gone (no two lines on screen at once)
      (CAPS || []).forEach((cc) => {
        const keep = cc.w.filter((w) => !covers.some(([a, b]) => w.s >= a && w.s < b));
        if (!keep.length) return;
        let t1 = cc.t1; for (const [a] of covers) if (a > keep[0].s && a < t1) t1 = a;
        const c = div(capsRoot, "ucap"); c.setAttribute("dir", "rtl"); c.setAttribute("lang", "ur");
        const sp = keep.map((w) => { const s = document.createElement("span"); s.className = "cw" + (w.lat ? " lat" : ""); s.textContent = w.d; c.appendChild(s); c.appendChild(document.createTextNode(" ")); return { s, w }; });
        const st = Math.max(cc.t0 - 0.08, keep[0].s - 0.1, prevEnd + 0.01); prevEnd = t1;
        tl.fromTo(c, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: Math.max(0.01, Math.min(0.14, t1 - st - 0.02)) }, st);
        tl.set(c, { opacity: 0 }, t1);
        sp.forEach(({ s, w }, k) => { const end = k + 1 < sp.length ? sp[k + 1].w.s : t1;
          if (w.emph) { tl.set(s, { color: "#0B0C10", backgroundColor: COL.lime, borderRadius: "12px", textShadow: "none" }, w.s); tl.fromTo(s, { scale: 1.18 }, { scale: 1, duration: 0.22, ease: "back.out(2)", immediateRender: false }, w.s); }
          else { tl.set(s, { color: COL.lime }, w.s); tl.set(s, { color: COL.ink }, end); } });
      });
    }

    PAUSES.forEach((p) => { if (p.k === "digest" || p.k === "land") hold(p.a + 0.05, p.b, p.k + " " + p.blk); });
    function finalize() {
      const gp = { f: 0 }, gEl = document.getElementById("grain");
      tl.fromTo(gp, { f: 0 }, { f: DUR * 24, duration: DUR, ease: "none", onUpdate() { const f = Math.floor(gp.f); gEl.style.backgroundPosition = `${(f * 137) % 512}px ${(f * 271) % 512}px`; } }, 0);
      const mp = { t: 0 }; tl.fromTo(mp, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate() { BG.t = mp.t; bgDraw(); } }, 0);
      tl.set({}, {}, DUR);
      window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl; tl.seek(0); bgDraw();
      const B = document.body;
      B.setAttribute("data-cuts", JSON.stringify(window.__CUTS || []));
      B.setAttribute("data-muse", JSON.stringify(window.__MUSE || []));
      B.setAttribute("data-vids", JSON.stringify(window.__VIDS || []));
      B.setAttribute("data-txt", JSON.stringify(TXT));
      B.setAttribute("data-shots", JSON.stringify(SHOTS));
      B.setAttribute("data-holds", JSON.stringify(HOLDS));
      B.setAttribute("data-appear", JSON.stringify(APPEAR));
      B.setAttribute("data-missing", JSON.stringify(window.__MISSING || []));
    }

    return { at, pause, blk, PAUSES, BLOCKS, kin, card, reset, tl, root, DUR, W, P, rnd, div, svg, sfx, txt, appear, hold, fadeIn, fadeOut, popIn, draw, count, shot, media, gshot, ur, chip, cover, capture,
      mood, moods, captions, finalize, BG, COL, EZ };
  };
})();
