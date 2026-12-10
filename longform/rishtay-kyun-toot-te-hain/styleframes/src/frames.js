import { THREE, makeRenderer, envFor, compose, bgGradient, buildCup, woodTable, bokeh, cupLights, chair, sideTable, phone, placeLabels } from "./world.js";

const W = 1920, H = 1080;
const $ = (sel) => document.querySelector(sel);
function overlay(html) { $("#ov").innerHTML = html; }
function done() { requestAnimationFrame(() => requestAnimationFrame(() => { window.READY = true; })); }

// Urdu caption with one active (lime) word. words: array; active: index
function caption(words, active, digitsIdx = []) {
  return `<div class="cap" dir="rtl">${words.map((w, i) => `<span class="${i === active ? "on" : ""}">${w}</span>`).join(" ")}</div>`;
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
    <div class="lock" style="left:120px;top:250px">
      <div class="ur-title" dir="rtl">رشتے کیوں<br>ٹوٹتے ہیں؟</div>
      <div class="ro">RISHTAY KYUN TOOT-TE HAIN?</div>
      <div class="score"><span class="blank">__</span><span class="slash">/</span><span class="ten">10</span><span class="sc-ur" dir="rtl">آپ کا نمبر</span></div>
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
      <div class="ur-sub" dir="rtl">پانچ دراڑیں · تین سنہری جوڑ</div>
      <div class="pill"><span class="kw">SULAH</span><span class="num">5</span><span class="arr">→</span><span class="num lime">7</span></div>
      <div class="ex" dir="rtl">مثال · کمنٹ میں اپنے دونوں نمبر لکھیے</div>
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
      <div class="ev-ur" dir="rtl">خلع سرٹیفکیٹ · لاہور کی یونین کونسلز · 2024</div>
      <div class="bars">
        ${[["2021", 11], ["2022", 13], ["2023", 14], ["2024", 16]].map(([y, v], i) => `<div class="bar ${i === 3 ? "hot" : ""}"><div class="bv">${v},000+</div><div class="bf" style="height:${v * 11}px"></div><div class="by">${y}</div></div>`).join("")}
      </div>
      <div class="caveat" dir="rtl">ایک شہر کا ریکارڈ · قومی شرح نہیں</div>
    </div>
    ${caption(["اور", "2024", "میں،", "16,000", "سے", "زیادہ"], 3)}
  `);
  done();
}

// ---------- 3 · pressure house ----------
function house() {
  const scene = new THREE.Scene(); bgGradient(scene, "#101218", "#050507");
  const r = makeRenderer(W, H); envFor(r, scene, 0.3); r.toneMappingExposure = 0.85;
  const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 80); cam.position.set(7.6, 5.0, 10.4); cam.lookAt(-0.1, 1.55, 0);
  const clay = new THREE.MeshStandardMaterial({ color: "#d8c6ae", roughness: 0.85 });
  const clayDark = new THREE.MeshStandardMaterial({ color: "#b9a68d", roughness: 0.9 });
  // ground disc and foundation slab with a warm glow under it (support)
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 96), new THREE.MeshStandardMaterial({ color: "#14161d", roughness: 0.95 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.28, 2.8), clayDark); slab.position.y = 0.14; slab.castShadow = slab.receiveShadow = true; scene.add(slab);
  const glow = new THREE.Mesh(new THREE.BoxGeometry(3.64, 0.04, 2.84), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffb860").multiplyScalar(2.2), toneMapped: false })); glow.position.y = 0.02; scene.add(glow);
  // walls: back, left, right (front cut away), with thickness
  const wall = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), clay); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  wall(3.4, 1.9, 0.12, 0, 1.23, -1.24);
  wall(0.12, 1.9, 2.5, -1.64, 1.23, 0);
  wall(0.12, 1.9, 1.0, 1.64, 1.23, -0.75);
  // a window opening hint on the back wall (dark inset)
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ color: "#0b1530" })); win.position.set(0.9, 1.45, -1.175); scene.add(win);
  // floor inside
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshStandardMaterial({ color: "#6b5440", roughness: 0.7 })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.285; fl.receiveShadow = true; scene.add(fl);
  // lifted roof (exploded view), pressed by weights
  const roofMat = new THREE.MeshStandardMaterial({ color: "#c7b298", roughness: 0.85, side: THREE.DoubleSide });
  const roofY = 2.75;
  [[1, 0.55], [-1, -0.55]].forEach(([s, rot]) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.08, 1.62), roofMat); p.position.set(0, roofY, s * 0.68); p.rotation.x = rot; p.castShadow = true; scene.add(p);
  });
  // couple at the centre: two chairs turned toward each other, the chai cup between
  const c1 = chair("#4a3a2c", "#8a6f58"); c1.position.set(-0.55, 0.285, 0.1); c1.rotation.y = 1.05; scene.add(c1);
  const c2 = chair("#4a3a2c", "#6f7a8a"); c2.position.set(0.62, 0.285, 0.1); c2.rotation.y = -1.05; scene.add(c2);
  const t = sideTable(0.46); t.position.set(0.03, 0.285, 0.42); scene.add(t);
  const cup = buildCup(scene, { cracks: 3, gold: 0, steam: false }); cup.scale.setScalar(0.17); cup.position.set(0.03, 0.285 + 0.48, 0.42);
  // inner warm light
  const lamp = new THREE.PointLight("#ffd29a", 5, 5, 2); lamp.position.set(0, 1.9, 0.3); scene.add(lamp);
  // cracks on walls (dark tubes) near where pressure lands
  const crackMat = new THREE.MeshStandardMaterial({ color: "#3b2c20", roughness: 1 });
  const wallCrack = (pts) => { const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.05); scene.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 60, 0.016, 6), crackMat)); };
  wallCrack([[-1.575, 2.17, 0.95], [-1.575, 2.02, 0.86], [-1.575, 1.96, 0.9], [-1.575, 1.8, 0.74], [-1.575, 1.7, 0.78], [-1.575, 1.52, 0.6]]);
  wallCrack([[-1.575, 1.8, 0.74], [-1.575, 1.72, 0.62], [-1.575, 1.6, 0.58]]);
  wallCrack([[-0.4, 2.17, -1.17], [-0.32, 1.9, -1.17], [-0.45, 1.7, -1.17], [-0.36, 1.45, -1.17]]);
  wallCrack([[1.58, 2.17, -0.5], [1.58, 1.92, -0.62], [1.58, 1.78, -0.55], [1.58, 1.5, -0.7]]);
  // orbit ring and weights
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.012, 8, 220), new THREE.MeshBasicMaterial({ color: "#7cc4ff", transparent: true, opacity: 0.45 })); ring.rotation.x = Math.PI / 2; ring.position.y = 2.3; scene.add(ring);
  const metal = (hot) => new THREE.MeshStandardMaterial({ color: hot ? "#3a2410" : "#2a2d35", metalness: 0.85, roughness: 0.32, emissive: hot ? "#ff9a2e" : "#000000", emissiveIntensity: hot ? 0.55 : 0 });
  const weights = [
    { a: 2.62, y: 3.05, s: 0.36, hot: true, label: "امی کی رائے" },
    { a: 4.05, y: 3.75, s: 0.28, hot: false, label: "سسرال کی امیدیں" },
    { a: 5.55, y: 2.95, s: 0.3, hot: false, label: "بہن کا مشورہ" },
    { a: 3.35, y: 2.5, s: 0.2, hot: false, label: "" },
    { a: 4.75, y: 2.6, s: 0.22, hot: false, label: "" },
    { a: 1.75, y: 2.2, s: 0.16, hot: false, label: "" },
  ];
  const labels = [];
  weights.forEach((wt, i) => {
    const pos = new THREE.Vector3(Math.cos(wt.a) * 3.15, wt.y, Math.sin(wt.a) * 3.15);
    const m = new THREE.Mesh(new THREE.SphereGeometry(wt.s, 48, 32), metal(wt.hot)); m.position.copy(pos); m.castShadow = true; scene.add(m);
    // a pressure stroke from the weight toward the roof ridge
    const target = new THREE.Vector3(0, roofY + 0.25, 0); const dir = target.clone().sub(pos);
    const len = dir.length() - wt.s - 0.9; const mid = pos.clone().add(dir.clone().normalize().multiplyScalar(wt.s + len / 2));
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 8), new THREE.MeshBasicMaterial({ color: wt.hot ? "#ffb547" : "#8a8f9c", transparent: true, opacity: wt.hot ? 0.9 : 0.35 }));
    rod.position.copy(mid); rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); scene.add(rod);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 16), new THREE.MeshBasicMaterial({ color: wt.hot ? "#ffb547" : "#8a8f9c", transparent: true, opacity: wt.hot ? 0.95 : 0.4 }));
    tip.position.copy(pos.clone().add(dir.clone().normalize().multiplyScalar(wt.s + len + 0.07))); tip.quaternion.copy(rod.quaternion); scene.add(tip);
    if (wt.label) labels.push({ text: wt.label, hot: wt.hot, pos: pos.clone().add(new THREE.Vector3(0, wt.s + 0.18, 0)) });
  });
  // lights
  scene.add(new THREE.HemisphereLight("#cfe0ff", "#0d0b09", 0.35));
  const key = new THREE.DirectionalLight("#fff1dc", 2.4); key.position.set(4, 8, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.left = -6; key.shadow.camera.right = 6; key.shadow.camera.top = 6; key.shadow.camera.bottom = -6; key.shadow.radius = 5; scene.add(key);
  const rim = new THREE.SpotLight("#7cc4ff", 40, 0, 0.6, 0.7, 1.5); rim.position.set(-5, 5, -5); rim.target.position.set(0, 1, 0); scene.add(rim, rim.target);
  const c = compose(r, scene, cam, W, H, { s: 0.55, r: 0.5, t: 0.8 }); c.render();
  overlay(`
    ${labels.map((l, i) => `<div class="tag ${l.hot ? "hot" : ""}" id="tg${i}" dir="rtl">${l.text}</div>`).join("")}
    <div class="tag sup" id="tgsup" dir="rtl">سہارا</div>
    <div class="tag mid" id="tgmid" dir="rtl">میاں بیوی</div>
    ${caption(["امی", "کی", "رائے،", "بہن", "کا", "مشورہ،", "سسرال", "کی", "امیدیں"], 1)}
  `);
  placeLabels(cam, W, H, [
    ...labels.map((l, i) => ({ el: document.getElementById("tg" + i), pos: l.pos })),
    { el: document.getElementById("tgsup"), pos: new THREE.Vector3(-1.9, 0.05, 1.45) },
    { el: document.getElementById("tgmid"), pos: new THREE.Vector3(0.03, 1.5, 0.3) },
  ]);
  done();
}

// ---------- 4 · reel life vs real room ----------
function split() {
  const scene = new THREE.Scene(); bgGradient(scene, "#0c1016", "#050608");
  const r = makeRenderer(W, H); envFor(r, scene, 0.2); r.toneMappingExposure = 0.95;
  const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 60); cam.position.set(0.15, 1.75, 4.9); cam.lookAt(0.05, 0.62, 0);
  cam.setViewOffset(W * 2, H, W, 0, W, H); // right half of a double-wide frame
  // shift so the room centres in the right half
  cam.setViewOffset(W, H, -W * 0.25, 0, W, H);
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
  const ph = phone(1.2); ph.position.set(0.14, 0.576, 0.42); ph.rotation.y = 0.5; scene.add(ph);
  // a dim warm floor lamp, mostly off-frame
  const lampL = new THREE.PointLight("#ffc98a", 3.5, 5, 2); lampL.position.set(-2.2, 1.6, 0.4); scene.add(lampL);
  scene.add(new THREE.HemisphereLight("#9fb2cc", "#0a0806", 0.22));
  const key = new THREE.SpotLight("#ffe7c9", 14, 0, 0.5, 0.8, 1.6); key.position.set(-1.5, 3.4, 2.6); key.target.position.set(0, 0.5, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); scene.add(key, key.target);
  const c = compose(r, scene, cam, W, H, { s: 0.5, r: 0.45, t: 0.9 }); c.render();
  overlay(`
    <div class="reel-side">
      <div class="reel-amb"></div>
      <div class="phone">
        <div class="ph-scr">
          <img src="broll/tulips.png">
          <div class="ph-grad"></div>
          <div class="ph-top"><span>Reels</span><span class="dot">●</span></div>
          <div class="ph-acts">
            <div><svg width="40" height="40" viewBox="0 0 24 24"><path fill="#ff4f7d" d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2 0 3.4 1.1 4.2 2.4h.4C12 6.1 13.4 5 15.4 5 19 5 21.1 8.6 19.6 11.9 17.5 16.4 12 21 12 21z"/></svg><b>1.2M</b></div>
            <div><svg width="38" height="38" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="2" d="M4 5h16v11H9l-5 4z"/></svg><b>8,431</b></div>
            <div><svg width="38" height="38" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="2" d="M3 11l18-7-7 18-2-8z"/></svg><b>Share</b></div>
          </div>
          <div class="ph-cap">perfect evening · #couplegoals</div>
          <div class="ph-bar"><i></i></div>
        </div>
      </div>
      <div class="lbl pink" dir="rtl">ریل لائف</div>
      <div class="illus">ILLUSTRATIVE B-ROLL</div>
    </div>
    <div class="seam"></div>
    <div class="lbl blue right" dir="rtl">اصل کمرہ</div>
    ${caption(["ہم", "اپنے", "پورے", "دن", "کا", "مقابلہ،", "کسی", "اور", "کے", "کچھ", "سیکنڈ", "سے", "کرتے", "ہیں"], 5)}
  `);
  done();
}

const F = { hook, evidence, house, split, recap };
window.addEventListener("load", () => { const k = (location.hash || "#hook").slice(1); try { F[k](); } catch (e) { document.title = "ERR " + e.message; console.error(e); window.READY = "error:" + e.message; } });
