/* How to Succeed in Relationships · long-form engine (trial rules v3; forked from The Hidden Third's ht.js).
 * HR.create({dur, lead, words, ch}) -> E. Every motion lives on one paused GSAP timeline that HyperFrames seeks.
 * Chapter time = voice time + lead. E.W("word", k, "e") / E.P("a phrase", k, "e") give chapter times of the k-th match.
 * Trial rules built into the engine (QA, not decoration):
 *   - text cap: every non-caption text element registers [t0, t1]; finalize() records overlaps in <body data-txt>
 *     so the check script can fail any moment with more than captions + ONE other text element;
 *   - shots: every full-frame visual registers [t0, t1]; finalize() records them in <body data-shots> (4 s minimum);
 *   - moods crossfade the grade 0.9 s after the voice turns, over 2.6 s, with no hit and no punch;
 *   - illustrative B-roll carries its tag as its one text element; labels and cards only sit on graphic shots. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  function rnd(seed) { let a = seed | 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  window.HR = { rnd };
  const COL = { lime: "#C8FF4D", blue: "#7CC4FF", amber: "#FFB547", pink: "#FF7AC6", red: "#FF6B6B", ink: "#F5F5F2", grey: "#6B6F7A" };
  HR.COL = COL;

  HR.create = function (o) {
    const DUR = o.dur, LEAD = o.lead || 0, root = document.getElementById("stage");
    const tl = gsap.timeline({ paused: true });
    const EZ = "power3.out";
    const covers = [], SFX = [], TXT = [], SHOTS = [];
    window.__SFX = SFX;
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
    const WL = (o.words || []).map((w) => ({ n: norm(w.text), s: w.start + LEAD, e: w.end + LEAD }));
    function W(word, k, edge) { const n = norm(word); let c = 0; for (const w of WL) if (w.n === n && ++c === (k || 1)) return edge === "e" ? w.e : w.s; throw new Error("W missing: " + word + " #" + (k || 1)); }
    function P(phrase, k, edge) {
      const parts = phrase.split(/\s+/).map(norm); let c = 0;
      for (let i = 0; i + parts.length <= WL.length; i++) {
        let ok = true; for (let j = 0; j < parts.length; j++) if (WL[i + j].n !== parts[j]) { ok = false; break; }
        if (ok && ++c === (k || 1)) return edge === "e" ? WL[i + parts.length - 1].e : WL[i].s;
      }
      throw new Error("P missing: " + phrase + " #" + (k || 1));
    }
    const V0 = LEAD, VEND = WL.length ? WL[WL.length - 1].e : DUR;

    /* ---------- helpers ---------- */
    function div(p, c, css, html) { const d = document.createElement("div"); if (c) d.className = c; if (css) d.style.cssText = css; if (html != null) d.innerHTML = html; (p || root).appendChild(d); return d; }
    function svg(p, w, h, inner, css) { const s = document.createElementNS(NS, "svg"); s.setAttribute("width", w); s.setAttribute("height", h); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.style.cssText = "position:absolute;overflow:visible;" + (css || ""); s.innerHTML = inner; (p || root).appendChild(s); return s; }
    function sfx(t, type, opts) { SFX.push(Object.assign({ t: +t.toFixed(3), type }, opts || {})); }
    function txt(t0, t1, what) { TXT.push([+t0.toFixed(2), +t1.toFixed(2), what]); }
    function fadeIn(t, els, d) { tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d || 0.5, ease: "power1.out" }, t); }
    function fadeOut(t, els, d) { tl.to(els, { opacity: 0, duration: d || 0.45, ease: "power1.in" }, t); }
    // x/y only animate when the caller moves them: SVG groups keep their own translate()
    function popIn(t, els, from) { const to = { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.5)" }; if (from && "x" in from) to.x = 0; if (from && "y" in from) to.y = 0;
      tl.fromTo(els, Object.assign({ opacity: 0, scale: 0.6 }, from || {}), to, t); }
    function draw(t, el, d, ease) { const L = el.getTotalLength ? el.getTotalLength() : 1000; el.style.strokeDasharray = L; tl.set(el, { strokeDashoffset: L }, 0); tl.fromTo(el, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: d || 0.9, ease: ease || "power2.inOut" }, t); }
    function count(el, t0, t1, from, to, fmt) { const ob = { v: from }; const f = fmt || ((x) => Math.round(x).toLocaleString("en-US")); tl.set(el, { textContent: f(from) }, Math.max(0, t0 - 0.01)); tl.fromTo(ob, { v: from }, { v: to, duration: t1 - t0, ease: "power2.out", onUpdate() { el.textContent = f(ob.v); } }, t0); }

    /* ---------- shots: one full-frame layer each ---------- */
    let vidN = 0;
    function shot(t0, t1, name, o) {
      o = o || {};
      if (!(t1 > t0 + 0.3)) throw new Error("shot order " + name + " " + t0 + " -> " + t1);
      const el = div(root, "shot", "opacity:0");
      const fi = o.fi != null ? o.fi : 0.45, fo = o.fo != null ? o.fo : 0.45;
      if (o.enter === "cut") tl.set(el, { opacity: 1 }, t0); else tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: fi, ease: "power1.inOut" }, t0);
      if (o.enter === "rise") tl.fromTo(el, { y: 60 }, { y: 0, duration: 0.8, ease: EZ }, t0);
      if (o.enter === "zoom") tl.fromTo(el, { scale: 1.12 }, { scale: 1, duration: 0.9, ease: EZ }, t0);
      if (t1 < DUR - 0.05) { tl.to(el, { opacity: 0, duration: fo, ease: "power1.inOut" }, t1); tl.set(el, { visibility: "hidden" }, t1 + fo + 0.02); }
      SHOTS.push({ t0: +t0.toFixed(2), t1: +Math.min(t1, DUR).toFixed(2), name, kind: o.kind || "graphic" });
      (window.__CUTS = window.__CUTS || []).push(+t0.toFixed(2));
      if (o.sfx !== false && t0 > 0.2) sfx(t0, o.sfx || "swipe", { g: 0.14 });
      el.t0 = t0; el.t1 = t1;
      return el;
    }
    // real media as a full-frame shot: video plays (4 s+), stills push slowly
    function media(t0, t1, id, o) {
      o = o || {};
      const M = (window.MEDIA || {})[id]; if (!M) throw new Error("no media " + id);
      const el = shot(t0, t1, id, Object.assign({ kind: M.v ? "video" : "still" }, o));
      let m;
      if (M.v) {
        const ms = o.ms || 0; const len = Math.min(t1 - t0 + 0.6, M.d - ms - 0.05);
        if (len < t1 - t0 - 0.05) throw new Error(`clip too short: ${id} needs ${(t1 - t0).toFixed(2)} s from ${ms}, has ${(M.d - ms).toFixed(2)}`);
        // the renderer ignores data-media-start on clips made at run time (9 Dec): a trimmed copy that starts at the
        // offset (assets/m/cut/, from make_cuts.py) plays from 0 instead
        const CUT = ms > 0 ? (window.MEDIA_CUTS || {})[id + "@" + ms] : null;
        if (ms > 0 && !CUT) console.warn("no cut for " + id + "@" + ms + ": run make_cuts.py");
        // a static copy of this tag (written into the page by make_static_media.py) is adopted when present: the
        // renderer only extracts frames for <video> tags it finds in the HTML, not ones made at run time
        const vid = "v" + (++vidN) + "_" + id;
        m = document.getElementById(vid) || document.createElement("video"); m.id = vid; m.className = "clip mfill";
        m.setAttribute("data-start", t0.toFixed(3)); m.setAttribute("data-duration", Math.max(0.3, CUT ? Math.min(len, CUT.d - 0.05) : len).toFixed(3));
        m.setAttribute("data-media-start", CUT ? "0" : String(ms)); m.muted = true; m.setAttribute("muted", ""); m.setAttribute("playsinline", ""); m.src = CUT ? CUT.src : M.src;
      } else { m = document.createElement("img"); m.className = "mfill"; m.src = M.src; }
      m.style.objectFit = o.fit || "cover"; m.style.objectPosition = o.pos || "50% 50%";
      el.appendChild(m);
      const k = o.kb || (M.v ? [1.0, 1.05] : [1.0, 1.08]);
      tl.fromTo(m, { scale: k[0], xPercent: o.pan ? -o.pan : 0 }, { scale: k[1], xPercent: o.pan || 0, duration: Math.max(0.5, t1 - t0 + 0.5), ease: "none" }, t0);
      if (o.grade) m.style.filter = o.grade;
      const sc = div(el, "mscrim", `opacity:${o.dim == null ? 0.25 : o.dim}`);
      if (o.tag) { const ta = o.tagAt != null ? o.tagAt : t0 + 0.2; const c = div(el, "mtag" + (o.tagc ? " " + o.tagc : ""), "opacity:0", o.tag);
        tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.4 }, ta); txt(ta, t1 + 0.45, "tag:" + o.tag); }
      (window.__MUSE = window.__MUSE || []).push({ id, t0: +t0.toFixed(2), t1: +t1.toFixed(2), ms: o.ms || 0 });
      el.m = m; el.scrim = sc;
      return el;
    }
    // a graphic shot over the living background (canvas): returns the layer to draw into
    function gshot(t0, t1, name, o) { const el = shot(t0, t1, name, Object.assign({ kind: "graphic" }, o || {})); div(el, "gdim", ""); return el; }

    /* ---------- the one text element ---------- */
    function label(p, text, x, y, t0, t1, o) {
      o = o || {};
      const c = div(p, "chip", `left:${x}px;top:${y}px;color:${o.color || COL.lime};${o.size ? "font-size:" + o.size + "px;" : ""}opacity:0`, text); gsap.set(c, { xPercent: o.left ? 0 : -50, yPercent: -50 });
      tl.fromTo(c, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: EZ }, t0);
      tl.to(c, { opacity: 0, duration: 0.35 }, t1);
      txt(t0, t1 + 0.35, "label:" + text); sfx(t0, "pop", { g: 0.12 });
      return c;
    }
    function title(p, text, x, y, size, t0, t1, o) {
      o = o || {};
      const c = div(p, "ttl", `left:${x}px;top:${y}px;font-size:${size}px;color:${o.color || COL.ink};opacity:0`, text); gsap.set(c, { xPercent: -50, yPercent: -50 });
      tl.fromTo(c, { opacity: 0, y: 30, letterSpacing: "0.06em" }, { opacity: 1, y: 0, letterSpacing: "-0.02em", duration: 0.8, ease: EZ }, t0);
      tl.to(c, { opacity: 0, duration: 0.4 }, t1);
      txt(t0, t1 + 0.4, "title:" + text); return c;
    }
    function nameCard(p, t0, t1, name, role) {
      const c = div(p, "nc", "opacity:0", `<div class="n">${name}</div><div class="r">${role}</div>`);
      tl.fromTo(c, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.55, ease: EZ }, t0);
      tl.to(c, { opacity: 0, duration: 0.4 }, t1);
      txt(t0, t1 + 0.4, "name:" + name); sfx(t0, "card", { g: 0.22 }); return c;
    }
    // chapter card: full screen, alone, then clear (the voice is silent under it)
    function chapterCard(t0, t1, text) {
      const c = div(document.getElementById("qlayer"), "chap", "opacity:0");
      div(c, "chapbg", "");
      const tt = div(c, "chapt", "", text); gsap.set(tt, { xPercent: -50, yPercent: -50 });
      const ul = div(c, "chapul", "");
      tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.5 }, t0);
      tl.fromTo(tt, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EZ }, t0 + 0.15);
      tl.fromTo(ul, { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "power2.inOut" }, t0 + 0.6);
      tl.to(c, { opacity: 0, duration: 0.55, ease: "power1.in" }, t1);
      txt(t0, t1 + 0.55, "chapter:" + text); cover(t0, t1 + 0.5); sfx(t0, "swell", { g: 0.3 });
      return c;
    }
    // proof: one real sentence on a dark card, a highlight sweeps over the words, readable 3 s after the sweep
    function proof(t0, t1, id, o) {
      o = o || {};
      const PR = (window.PROOFS || {})[id]; if (!PR) throw new Error("no proof " + id);
      const w = Math.min(o.w || 1480, PR.w * (o.maxScale || 1.6)); const h = w * PR.h / PR.w;
      const el = gshot(t0, t1, id, { kind: "proof", fi: 0.4 });
      const card = div(el, "pcard", `left:${960 - w / 2 - 34}px;top:${(o.cy || 450) - h / 2 - 30}px;width:${w + 68}px;opacity:0`);
      const box = div(card, "pimg", `width:${w}px;height:${h}px`);
      const im = document.createElement("img"); im.src = PR.src; box.appendChild(im);
      PR.hl.forEach((r, i) => { const hl = div(box, "phl", `left:${r[0] * 100}%;top:${r[1] * 100 - 6}%;width:${(r[2] - r[0]) * 100}%;height:${(r[3] - r[1]) * 100 + 12}%`); tl.fromTo(hl, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, t0 + 0.9 + i * 0.5); });
      div(card, "psrc", "", PR.src_line);
      tl.fromTo(card, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: EZ }, t0 + 0.1);
      tl.fromTo(card, { scale: 1 }, { scale: 1.035, duration: t1 - t0, ease: "none" }, t0);
      const readable = t1 - (t0 + 0.9 + 0.7 + (PR.hl.length - 1) * 0.5);
      if (readable < 2.95) console.warn("proof readable only", readable.toFixed(2), id);
      (window.__READ = window.__READ || []).push({ id, readable: +readable.toFixed(2) });
      (window.__MUSE = window.__MUSE || []).push({ id, t0: +t0.toFixed(2), t1: +t1.toFixed(2) });
      txt(t0, t1 + 0.45, "proof:" + id); sfx(t0 + 0.1, "card", { g: 0.25 }); sfx(t0 + 0.9, "tick", { g: 0.25 });
      return el;
    }
    // a number card: big value (optionally counting), one scope line, one source line (all one element)
    function numCard(p, t0, t1, oo) {
      const c = div(p, "ncard", `left:${oo.x || 960}px;top:${oo.y || 430}px;opacity:0`); gsap.set(c, { xPercent: -50, yPercent: -50 });
      const big = div(c, "nbig", `color:${oo.color || COL.lime}`, oo.big);
      if (oo.scope) div(c, "nscope", "", oo.scope);
      if (oo.src) div(c, "nsrc", "", oo.src);
      tl.fromTo(c, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: EZ }, t0);
      if (oo.count) { count(big, t0 + 0.1, t0 + (oo.count[3] || 1.1), oo.count[0], oo.count[1], oo.count[2]); sfx(t0 + 0.1, "ticks", { g: 0.22, d: oo.count[3] || 1.1 }); }
      tl.to(c, { opacity: 0, duration: 0.4 }, t1);
      txt(t0, t1 + 0.4, "num:" + oo.big); (window.__READ = window.__READ || []).push({ id: "num:" + oo.big, readable: +(t1 - t0 - (oo.count ? (oo.count[3] || 1.1) : 0.6)).toFixed(2) });
      return c;
    }
    function cover(a, b) { covers.push([a, b]); }

    /* ---------- the anchor diagram: four relationships, colour-coded ---------- */
    const PILLARS = [
      { k: "allah", c: COL.lime, x: 600, y: 440, r: 112, label: "WITH ALLAH", lx: 600, ly: 600 },
      { k: "self", c: COL.blue, x: 1240, y: 210, r: 74, label: "WITH YOURSELF", lx: 1350, ly: 186 },
      { k: "others", c: COL.amber, x: 1290, y: 440, r: 74, label: "WITH OTHER PEOPLE", lx: 1400, ly: 416 },
      { k: "gender", c: COL.pink, x: 1240, y: 670, r: 74, label: "BETWEEN MEN AND WOMEN", lx: 1350, ly: 646 },
    ];
    function anchor(p, o) {
      o = o || {};
      const host = div(p, "anchor", `left:0;top:0;width:1920px;height:1080px;transform-origin:${o.origin || "50% 45%"};${o.scale ? "transform:scale(" + o.scale + ")" : ""}`);
      const edges = PILLARS.slice(1).map((n) => { const a = PILLARS[0]; const mx = (a.x + n.x) / 2 + 40, my = (a.y + n.y) / 2 + (n.y - a.y) * 0.12;
        return `<path class="edge" d="M${a.x + a.r * 0.95} ${a.y + (n.y - a.y) * 0.18} Q${mx} ${my} ${n.x - n.r - 10} ${n.y}" fill="none" stroke="${n.c}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`; }).join("");
      const s = svg(host, 1920, 1080, `<defs>${PILLARS.map((n, i) => `<radialGradient id="g${i}${o.id || ""}"><stop offset="0" stop-color="${n.c}" stop-opacity="0.55"/><stop offset="1" stop-color="${n.c}" stop-opacity="0"/></radialGradient>`).join("")}</defs>
        <g class="edges">${edges}</g>
        ${PILLARS.map((n, i) => `<g class="node" data-i="${i}" transform="translate(${n.x} ${n.y})"><circle class="halo" r="${n.r * 2}" fill="url(#g${i}${o.id || ""})" opacity="0"/><circle class="ring" r="${n.r}" fill="#14161D" stroke="${n.c}" stroke-width="7"/><circle class="core" r="${n.r * 0.34}" fill="${n.c}"/></g>`).join("")}`, "left:0;top:0");
      const nodes = [...s.querySelectorAll(".node")], eds = [...s.querySelectorAll(".edge")];
      nodes.forEach((n) => tl.set(n, { opacity: 0, transformOrigin: "50% 50%" }, 0));
      eds.forEach((e) => { tl.set(e, { opacity: 0 }, 0); });
      const api = { host, s, nodes, eds };
      api.ghost = (t) => { nodes.forEach((n, i) => tl.fromTo(n, { opacity: 0, scale: 0.4 }, { opacity: 0.22, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, t + i * 0.12)); };
      api.on = (i, t) => { tl.to(nodes[i], { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.6)" }, t); tl.fromTo(nodes[i].querySelector(".halo"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, t); sfx(t, "pin", { g: 0.22 }); };
      api.dimOthers = (i, t, v) => nodes.forEach((n, j) => { if (j !== i) tl.to(n, { opacity: v == null ? 0.3 : v, duration: 0.6 }, t); });
      api.all = (t, v) => nodes.forEach((n) => tl.to(n, { opacity: v == null ? 1 : v, duration: 0.6 }, t));
      api.edges = (t) => { eds.forEach((e, i) => { tl.set(e, { opacity: 0.85 }, t + i * 0.25); draw(t + i * 0.25, e, 0.9); }); sfx(t, "rise", { g: 0.2 }); };
      api.label = (i, t0, t1) => { const n = PILLARS[i]; return label(host, n.label, n.lx, n.ly, t0, t1, { color: n.c, left: i > 0 }); };
      api.pulse = (i, t) => tl.fromTo(nodes[i], { scale: 1 }, { scale: 1.12, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, t);
      return api;
    }

    /* ---------- background mood: crossfades after the voice turns ---------- */
    const BG = { r: 124, g: 196, b: 255, a: 0.45, t: 0 };
    const TONE = { "warm and curious": [255, 181, 71], "quietly intrigued": [124, 196, 255], "calm and clear": [150, 190, 230], "calm and grounded": [170, 180, 200],
      "softly, a little slower": [255, 196, 120], "quiet and reflective": [110, 130, 190], "a little more serious": [100, 150, 210], "sober but fair": [140, 150, 170],
      "warming a little": [255, 190, 110], "warm and practical": [255, 181, 71], "a little rueful": [255, 140, 190], "quietly resolved": [180, 175, 200],
      "calm and steady": [160, 180, 200], "steadier, more serious": [100, 170, 220], "sober and caring": [150, 170, 220], "gently, warming": [255, 190, 120], "warm and settled": [255, 200, 110] };
    function mood(t, rgb, d, a) { tl.to(BG, { r: rgb[0], g: rgb[1], b: rgb[2], a: a == null ? BG.a : a, duration: d || 2.6, ease: "sine.inOut" }, t); }
    function moods(list) {
      (list || []).forEach((m, i) => { const c = TONE[m.tag]; if (!c) return; const t = m.t + LEAD;
        if (i === 0 && m.t < 0.3) { tl.set(BG, { r: c[0], g: c[1], b: c[2] }, 0); return; }
        mood(t + 0.9, c, 2.6); const tint = document.getElementById("tint"); if (tint) tl.to(tint, { backgroundColor: `rgba(${c[0]},${c[1]},${c[2]},0.10)`, duration: 2.6, ease: "sine.inOut" }, t + 0.9); });
    }
    const bc = document.getElementById("bgc"), bx = bc.getContext("2d");
    const R0 = rnd(23 + (o.ch || 0)), BLOBS = []; for (let i = 0; i < 5; i++) BLOBS.push({ x: 150 + R0() * 1600, y: 120 + R0() * 760, r: 340 + R0() * 380, ph: R0() * 6.28, sp: 0.04 + R0() * 0.05 });
    function bgDraw() {
      bx.fillStyle = "#0B0C10"; bx.fillRect(0, 0, 1920, 1080);
      const r = Math.round(BG.r), g = Math.round(BG.g), b = Math.round(BG.b);
      for (const ob of BLOBS) {
        const x = ob.x + Math.sin(BG.t * ob.sp + ob.ph) * 140, y = ob.y + Math.cos(BG.t * ob.sp * 0.8 + ob.ph) * 80;
        const gr = bx.createRadialGradient(x, y, 0, x, y, ob.r); gr.addColorStop(0, `rgba(${r},${g},${b},${0.12 * BG.a})`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
        bx.fillStyle = gr; bx.beginPath(); bx.arc(x, y, ob.r, 0, 6.2832); bx.fill();
      }
      // slow concentric rings, the Fnjan cup seen from above: the quiet motif under every graphic
      bx.strokeStyle = `rgba(${r},${g},${b},0.05)`; bx.lineWidth = 1.5;
      for (let k = 0; k < 9; k++) { const rr = ((BG.t * 9 + k * 110) % 990); bx.beginPath(); bx.arc(1580, 860, rr, 0, 6.2832); bx.stroke(); }
    }

    /* ---------- captions (hidden inside cover windows) ---------- */
    function captions(CAPS) {
      const capsRoot = document.getElementById("caps");
      // a chunk too short to read (one small word, under 0.4 s) joins the chunk after it
      const M = [];
      (CAPS || []).forEach((c) => { const prev = M[M.length - 1];
        if (prev && prev.short) { prev.w = prev.w.concat(c.w); prev.t1 = c.t1; prev.short = false; } else M.push({ t0: c.t0, t1: c.t1, w: c.w.slice(), short: c.t1 - c.t0 < 0.4 }); });
      M.forEach((cc0) => {
        const cc = { t0: cc0.t0 + LEAD, t1: cc0.t1 + LEAD, w: cc0.w.map((w) => ({ d: w.d, s: w.s + LEAD, e: w.e + LEAD, emph: w.emph })) };
        const keep = cc.w.filter((w) => !covers.some(([a, b]) => w.s >= a && w.s < b));
        if (!keep.length) return;
        let t1 = cc.t1; for (const [a] of covers) if (a > keep[0].s && a < t1) t1 = a;
        const c = div(capsRoot, "cap");
        const sp = keep.map((w) => { const s = document.createElement("span"); s.className = "cw"; s.textContent = w.d; c.appendChild(s); return { s, w }; });
        const st = Math.max(cc.t0, keep[0].s - 0.06);
        tl.fromTo(c, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: Math.max(0.01, Math.min(0.12, t1 - st - 0.02)) }, st);
        tl.set(c, { opacity: 0 }, t1);
        sp.forEach(({ s, w }, k) => { const end = k + 1 < sp.length ? sp[k + 1].w.s : t1;
          if (w.emph) { tl.set(s, { color: "#0B0C10", backgroundColor: "#C8FF4D", borderRadius: "10px", WebkitTextStrokeWidth: "0px", padding: "0 0.14em" }, w.s); tl.fromTo(s, { scale: 1.2 }, { scale: 1, duration: 0.2, ease: "back.out(2)", immediateRender: false }, w.s); sfx(w.s, "pop", { g: 0.1 }); }
          else { tl.set(s, { color: "#C8FF4D" }, w.s); tl.set(s, { color: "#F5F5F2" }, end); } });
      });
    }

    function finalize() {
      const gp = { f: 0 }, gEl = document.getElementById("grain");
      tl.fromTo(gp, { f: 0 }, { f: DUR * 24, duration: DUR, ease: "none", onUpdate() { const f = Math.floor(gp.f); gEl.style.backgroundPosition = `${(f * 137) % 512}px ${(f * 271) % 512}px`; } }, 0);
      const mp = { t: 0 }; tl.fromTo(mp, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate() { BG.t = mp.t; bgDraw(); } }, 0);
      tl.set({}, {}, DUR);
      window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl; tl.seek(0); bgDraw();
      document.body.setAttribute("data-cuts", JSON.stringify(window.__CUTS || []));
      document.body.setAttribute("data-muse", JSON.stringify(window.__MUSE || []));
      document.body.setAttribute("data-txt", JSON.stringify(TXT));
      document.body.setAttribute("data-shots", JSON.stringify(SHOTS));
      document.body.setAttribute("data-read", JSON.stringify(window.__READ || []));
    }

    return { tl, root, DUR, LEAD, V0, VEND, W, P, rnd, div, svg, sfx, txt, fadeIn, fadeOut, popIn, draw, count, shot, media, gshot, label, title, nameCard,
      chapterCard, proof, numCard, cover, anchor, PILLARS, mood, moods, captions, finalize, BG, COL, EZ };
  };
})();
