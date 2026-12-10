import { THREE, makeRenderer, envFor, compose, bgGradient, buildCup, woodTable, bokeh, cupLights, chair, sideTable, phone, placeLabels } from "./world.js";

const W = 1920, H = 1080;
const $ = (sel) => document.querySelector(sel);
function overlay(html) { $("#ov").innerHTML = html; }
function done() { requestAnimationFrame(() => requestAnimationFrame(() => { window.READY = true; })); }

// Urdu caption with one active (lime) word. words: array; active: index
function caption(words, active, digitsIdx = []) {
  return `<div class="cap" dir="rtl" lang="ur">${words.map((w, i) => `<span class="${i === active ? "on" : ""}">${w}</span>`).join(" ")}</div>`;
}

// ---------- 1 · hook cup ----------
function hook() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#080605");
  const r = makeRenderer(W, H); r.toneMappingExposure = 1.1; envFor(r, scene, 0.34);
  const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 60); cam.position.set(-0.55, 1.22, 3.55); cam.lookAt(-0.62, 0.5, 0); scene.fog = new THREE.Fog("#080605", 5.5, 13);
  woodTable(scene);
  const cup = buildCup(scene, { cracks: 1, gold: 0, travel: 0.38 }); cup.position.set(0.05, 0, 0.1); cup.rotation.y = 0.05;
  bokeh(scene, 26, 3, { x: [-6, 4], y: [0.8, 3.4], z: [-9, -5], s: [0.25, 0.9] }, ["#ffb35c", "#ffcf8a", "#ff9a4a", "#ffe2b5"]);
  cupLights(scene, 1);
  const c = compose(r, scene, cam, W, H, { s: 0.42, r: 0.45, t: 0.9 }); c.render();
  overlay(`
    <div class="lock" style="left:96px;top:236px;width:820px">
      <div class="ur-title" dir="rtl" lang="ur">رشتے کیوں ٹوٹتے ہیں؟</div>
      <div class="ro">RISHTAY KYUN TOOT-TE HAIN?</div>
      <div class="score-row"><div class="score"><span class="blank">__</span><span class="slash">/</span><span class="ten">10</span></div><span class="sc-ur" dir="rtl" lang="ur">آپ کا نمبر</span></div>
    </div>
    ${caption(["زیادہ", "تر", "رشتے", "ایک", "دن", "میں", "نہیں", "ٹوٹتے"], 7)}
  `);
  done();
}

// ---------- 5 · recap gold cup ----------
function recap() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#0a0705");
  const r = makeRenderer(W, H); r.toneMappingExposure = 1.12; envFor(r, scene, 0.38);
  const cam = new THREE.PerspectiveCamera(28, W / H, 0.1, 60); cam.position.set(-0.55, 1.22, 3.55); cam.lookAt(-0.62, 0.5, 0); scene.fog = new THREE.Fog("#080605", 5.5, 13);
  woodTable(scene);
  const cup = buildCup(scene, { cracks: 5, gold: 5 }); cup.position.set(0.05, 0, 0.1); cup.rotation.y = 0.05;
  bokeh(scene, 34, 5, { x: [-6, 4], y: [0.8, 3.6], z: [-9, -5], s: [0.3, 1.0] }, ["#ffb35c", "#ffd48f", "#ffc070", "#fff0cc"]);
  cupLights(scene, 1.15);
  const c = compose(r, scene, cam, W, H, { s: 0.62, r: 0.55, t: 0.86 }); c.render();
  overlay(`
    <div class="lock" style="left:120px;top:270px">
      <div class="ur-sub" dir="rtl" lang="ur">پانچ دراڑیں<span class="sep">•</span>تین سلوشنز</div>
      <div class="pill"><span class="kw">SULAH</span><span class="num">5</span><span class="arr">→</span><span class="num lime">7</span></div>
      <div class="ex" dir="rtl" lang="ur">مثال<span class="sep">•</span>کمنٹ میں اپنے دونوں نمبر لکھیے</div>
    </div>
    ${caption(["لیکن", "اب،", "وہ", "اس", "کپ", "کی", "کہانی", "کا", "حصہ", "ہیں"], 6)}
  `);
  done();
}

// ---------- 2 · evidence court card ----------
function evidence() {
  const scene = new THREE.Scene(); bgGradient(scene, "#0f0d0b", "#040405");
  const r = makeRenderer(W, H); envFor(r, scene, 0.25);
  const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 60); cam.position.set(0, 1.6, 3.6); cam.lookAt(0, 0.35, 0); scene.fog = new THREE.Fog("#050405", 5, 12);
  woodTable(scene, 14, "#22150d");
  const cup = buildCup(scene, { cracks: 1, gold: 0, steam: false }); cup.position.set(2.0, 0, -0.9);
  cupLights(scene, 0.8);
  const c = compose(r, scene, cam, W, H, { s: 0.4, r: 0.4, t: 0.85 }); c.render();
  r.domElement.style.filter = "blur(7px) brightness(0.62)";
  overlay(`
    <div class="doc-wrap">
      <div class="doc">
        <div class="doc-src">EXPRESS TRIBUNE &nbsp;·&nbsp; 18 JUN 2025</div><div class="doc-src2">CITING PUNJAB LOCAL GOVERNMENT DEPARTMENT RECORDS</div>
        <div class="doc-rule"></div>
        <div class="doc-body">
          “Union Councils in Lahore alone issued … <mark class="sweep full">more than</mark> <mark class="sweep part">16,000 in 2024.</mark>”
        </div>
        <div class="doc-foot">TYPESET EXCERPT · REAL PAGE CAPTURE GOES IN THIS CARD</div>
      </div>
    </div>
    <div class="ev">
      <div class="ev-num">16,000<span class="plus">+</span></div>
      <div class="ev-ur" dir="rtl" lang="ur">خلع سرٹیفکیٹ<span class="sep">•</span>لاہور کی یونین کونسلز<span class="sep">•</span>2024</div>
      <div class="bars">
        ${[["2021", 11], ["2022", 13], ["2023", 14], ["2024", 16]].map(([y, v], i) => `<div class="bar ${i === 3 ? "hot" : ""}"><div class="bv">${v},000+</div><div class="bf" style="height:${v * 11}px"></div><div class="by">${y}</div></div>`).join("")}
      </div>
      <div class="caveat" dir="rtl" lang="ur">ایک شہر کا ریکارڈ<span class="sep">•</span>قومی شرح نہیں</div>
    </div>
    ${caption(["اور", "2024", "میں،", "16,000", "سے", "زیادہ"], 3)}
  `);
  done();
}

// ---------- 3 · pressure house (v2: illustrated Mian Biwi, illus/house.svg) ----------
function house() {
  overlay(`
    <img class="illus-full" src="illus/house.svg">
    <div class="tag2" style="left:660px;top:112px" dir="rtl" lang="ur">سسرال کی امیدیں</div>
    <div class="tag2" style="left:228px;top:858px" dir="rtl" lang="ur">بہن کا مشورہ</div>
    <div class="tag2 hot-in" style="left:1720px;top:470px" dir="rtl" lang="ur">امی کی رائے</div>
    <div class="tag2 sup" style="left:1716px;top:860px" dir="rtl" lang="ur">سہارا</div>
    ${caption(["امی", "کی", "رائے،", "بہن", "کا", "مشورہ،", "سسرال", "کی", "امیدیں"], 1)}
  `);
  const img = document.querySelector(".illus-full");
  (img.complete ? Promise.resolve() : new Promise(r => img.onload = r)).then(done);
}

// ---------- 4 · reel life vs real room ----------
function split() {
  const scene = new THREE.Scene(); bgGradient(scene, "#0c1016", "#050608");
  const r = makeRenderer(W, H); envFor(r, scene, 0.28); r.toneMappingExposure = 1.14;
  const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 60); cam.position.set(0.15, 1.75, 4.9); cam.lookAt(0.05, 0.62, 0);
  cam.setViewOffset(W * 2, H, W, 0, W, H); // right half of a double-wide frame
  // shift so the room centres in the right half
  if (!window.__ROOM_ONLY) cam.setViewOffset(W, H, -W * 0.25, 0, W, H); else cam.setViewOffset(W, H, -W * (+(new URLSearchParams(location.search).get("off") || 0.5)), 0, W, H);
  const floor = woodTable(scene, 14, "#2a2420");
  const wallM = new THREE.MeshStandardMaterial({ color: "#2b3138", roughness: 0.95 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), wallM); back.position.set(0, 3, -1.6); back.receiveShadow = true; scene.add(back);
  // window with night outside
  const night = (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#0d1c44"); g.addColorStop(1, "#24417e"); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(255,214,150,.75)"; [[40,300,26,40],[90,280,20,60],[150,320,30,30],[210,290,18,50],[260,310,24,38]].forEach(([x,y,ww,hh]) => c.fillRect(x, y, ww, hh)); c.fillStyle = "rgba(230,236,255,.9)"; c.beginPath(); c.arc(240, 70, 18, 0, 7); c.fill(); };
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.95), new THREE.MeshBasicMaterial({ map: (() => { const cv = document.createElement("canvas"); cv.width = 320; cv.height = 320; night(cv.getContext("2d"), 320, 320); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })(), toneMapped: false })); win.position.set(0.75, 1.5, -1.585); scene.add(win);
  const fm = new THREE.MeshStandardMaterial({ color: "#15171b", roughness: 0.6 });
  [[0.75, 1.985, 1.08, 0.05], [0.75, 1.015, 1.08, 0.05], [0.235, 1.5, 0.05, 1.0], [1.265, 1.5, 0.05, 1.0], [0.75, 1.5, 0.03, 0.95]].forEach(([x, y, w, h]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), fm); b.position.set(x, y, -1.57); scene.add(b); });
  const winL = new THREE.RectAreaLight ? null : null;
  const moon = new THREE.SpotLight("#7f9cff", 10, 0, 0.6, 0.9, 1.5); moon.position.set(0.75, 1.6, -1.3); moon.target.position.set(0.2, 0.2, 1); scene.add(moon, moon.target);
  // two armchairs turned away from each other
  const a = chair("#3a2e26", "#6b5a4d"); a.scale.setScalar(1.15); a.position.set(-0.8, 0, 0.15); a.rotation.y = 1.25; scene.add(a);
  const b = chair("#3a2e26", "#55606d"); b.scale.setScalar(1.15); b.position.set(0.9, 0, 0.1); b.rotation.y = -1.3; scene.add(b);
  const t = sideTable(0.55); t.position.set(0.05, 0, 0.35); scene.add(t);
  const cup = buildCup(scene, { cracks: 2, gold: 0, steam: false }); cup.scale.setScalar(0.24); cup.position.set(-0.08, 0.575, 0.3);
  const ph = phone(0.75); ph.position.set(0.14, 0.576, 0.42); ph.rotation.y = 0.5; scene.add(ph);
  // a dim warm floor lamp, mostly off-frame
  const lampL = new THREE.PointLight("#ffc98a", 5.2, 5.5, 2); lampL.position.set(-2.2, 1.6, 0.4); scene.add(lampL);
  scene.add(new THREE.HemisphereLight("#a9bad2", "#120e0a", 0.42));
  const key = new THREE.SpotLight("#ffe7c9", 14, 0, 0.5, 0.8, 1.6); key.position.set(-1.5, 3.4, 2.6); key.target.position.set(0, 0.5, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); scene.add(key, key.target);
  const c = compose(r, scene, cam, W, H, { s: 0.32, r: 0.4, t: 0.97 }); c.render();
  if (window.__ROOM_ONLY) {
    // room takes: dolly toward the look point, a small pan, the lamp level and the phone's glow, per frame
    const P0 = cam.position.clone(), LA = new THREE.Vector3(0.05, 0.62, 0); let phv = 0.75, phObj = ph;
    window.SETP = (o) => { o = o || {};
      const dz = o.dz == null ? 1 : o.dz, px = o.px || 0, py = o.py || 0;
      cam.position.copy(P0.clone().sub(LA).multiplyScalar(dz).add(LA)).add(new THREE.Vector3(px, py, 0)); cam.lookAt(LA.x + px * 0.7, LA.y + py * 0.7, LA.z);
      lampL.intensity = o.lamp == null ? 5.2 : o.lamp; moon.intensity = o.moon == null ? 10 : o.moon;
      if (o.ph != null && Math.abs(o.ph - phv) > 0.01) { scene.remove(phObj); phObj = phone(o.ph); phObj.position.set(0.14, 0.576, 0.42); phObj.rotation.y = 0.5; scene.add(phObj); phv = o.ph; }
      c.render(); };
    done(); return; }
  overlay(`
    <div class="reel-side">
      <div class="reel-amb"></div>
      <div class="feed-card c1"><img src="illus/card_car.svg"><div class="fc-ui"><i></i><b></b></div></div>
      <div class="feed-card c2"><img src="illus/card_lux.svg"><div class="fc-ui"><i></i><b></b></div></div>
      <div class="phone">
        <div class="ph-scr">
          <img src="illus/reel_main.svg">
          <div class="ph-grad"></div>
          <div class="ph-acts">
            <div><svg width="44" height="44" viewBox="0 0 24 24"><path fill="#ff3d6e" d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2 0 3.4 1.1 4.2 2.4h.4C12 6.1 13.4 5 15.4 5 19 5 21.1 8.6 19.6 11.9 17.5 16.4 12 21 12 21z"/></svg><b>2.4M</b></div>
            <div><svg width="40" height="40" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="2" d="M4 5h16v11H9l-5 4z"/></svg><b>18.2K</b></div>
            <div><svg width="40" height="40" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="2" d="M3 11l18-7-7 18-2-8z"/></svg><b>96K</b></div>
            <div><svg width="36" height="36" viewBox="0 0 24 24"><circle cx="5" cy="12" r="2" fill="#fff"/><circle cx="12" cy="12" r="2" fill="#fff"/><circle cx="19" cy="12" r="2" fill="#fff"/></svg></div>
          </div>
          <div class="ph-user"><span class="av"></span><span class="un"></span><span class="fol"></span></div>
          <div class="ph-cap2"><i style="width:78%"></i><i style="width:52%"></i></div>
          <div class="ph-bar"><i></i></div>
        </div>
      </div>
      <div class="lbl pink" dir="rtl" lang="ur">ریل لائف</div>
      <div class="illus">ILLUSTRATION</div>
    </div>
    <div class="seam"></div>
    <div class="lbl blue right" dir="rtl" lang="ur">اصل کمرہ</div>
    ${caption(["ہم", "اپنے", "پورے", "دن", "کا", "مقابلہ،", "کسی", "اور", "کے", "کچھ", "سیکنڈ", "سے", "کرتے", "ہیں"], 5)}
  `);
  done();
}

const F = { hook, evidence, house, split, recap };

// ---------- plates for the build: 3D stills with no overlay, animated in HyperFrames with camera moves ----------
// #plate?k=cup&c=1&g=0&tr=0&cam=hero|center|close|left|top&warm=1   ·   k=room (the real room)   ·   k=evblur (evidence backdrop)
const CAMS = {
  hero: [[-0.55, 1.22, 3.55], [-0.62, 0.5, 0], 28],
  center: [[0.05, 1.08, 3.05], [0.05, 0.47, 0.1], 28],
  close: [[0.22, 0.86, 1.72], [0.05, 0.44, 0.1], 30],
  left: [[0.72, 1.22, 3.55], [0.8, 0.5, 0], 28],
  low: [[-0.2, 0.62, 2.4], [0.02, 0.5, 0.1], 30],
};
function plate() {
  const q = new URLSearchParams(location.search); const k = q.get("k") || "cup";
  if (k === "room") return plateRoom(k, q);
  const num = (n, d) => (q.get(n) == null ? d : +q.get(n));
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#080605");
  const r = makeRenderer(W, H); r.toneMappingExposure = num("exp", 1.1); envFor(r, scene, 0.34);
  const C = CAMS[q.get("cam") || "hero"];
  const cam = new THREE.PerspectiveCamera(C[2], W / H, 0.1, 60); scene.fog = new THREE.Fog("#080605", 5.5, 13);
  woodTable(scene);
  const warm = num("warm", 1);
  bokeh(scene, 30, 3 + num("seed", 0), { x: [-6, 4], y: [0.8, 3.4], z: [-9, -5], s: [0.25, 0.9] }, warm > 1.05 ? ["#ffb35c", "#ffd48f", "#ffc070", "#fff0cc"] : ["#ffb35c", "#ffcf8a", "#ff9a4a", "#ffe2b5"]);
  cupLights(scene, warm);
  const c = compose(r, scene, cam, W, H, { s: num("bl", 0.42), r: 0.45, t: 0.9 });
  let cup = null, key = "";
  // one frame from explicit params: c cracks, g gold, grow (last raw crack 0..1), tr (gold travel), orb (deg), dz (dolly), st (steam seconds), sa (steam amount), exp
  window.SETP = (o) => {
    const P = Object.assign({ c: num("c", 0), g: q.get("g") || "0", grow: num("grow", 1), tr: num("tr", 0), ts: q.get("ts"), deep: num("deep", 1), orb: num("orb", 0), dz: num("dz", 1), st: 0, sa: num("sa", 1), exp: num("exp", 1.1) }, o || {});
    const gl = String(P.g).includes(",") || String(P.g).startsWith("[") ? String(P.g).replace(/[\[\]]/g, "").split(",").filter(Boolean).map(Number) : +P.g;
    const tsl = P.ts == null ? null : String(P.ts).split(",").filter(Boolean).map(Number);
    const kk = [P.c, P.g, P.ts, (+P.grow).toFixed(3), (+P.tr).toFixed(3), (+P.deep).toFixed(2)].join("/");
    if (kk !== key) { if (cup) scene.remove(cup); cup = buildCup(scene, { cracks: P.c, gold: gl, travel: P.tr, tset: tsl, steam: P.sa > 0, grow: P.grow, deep0: P.deep }); cup.position.set(0.05, 0, 0.1); cup.rotation.y = 0.05; key = kk; }
    if (cup.userData.steam) cup.userData.steam.userData.tick(P.st, P.sa);
    r.toneMappingExposure = P.exp;
    const orb = P.orb * Math.PI / 180, L = new THREE.Vector3(...C[1]), P0 = new THREE.Vector3(...C[0]).sub(L);
    const pos = new THREE.Vector3(P0.x * Math.cos(orb) + P0.z * Math.sin(orb), P0.y, -P0.x * Math.sin(orb) + P0.z * Math.cos(orb)).multiplyScalar(P.dz).add(L);
    cam.position.copy(pos); cam.lookAt(L); c.render();
  };
  window.SETP({ st: num("st", 1.7) });
  done();
}
function plateRoom(k, q) {
  window.__ROOM_ONLY = true; split();
}
F.plate = plate;
window.addEventListener("load", () => { const k = (location.hash || "#hook").slice(1); try { F[k](); } catch (e) { document.title = "ERR " + e.message; console.error(e); window.READY = "error:" + e.message; } });
