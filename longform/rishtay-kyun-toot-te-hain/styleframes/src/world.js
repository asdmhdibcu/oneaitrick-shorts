// Styleframe world for "Rishtay Kyun Toot-te Hain?" — cup, pressure house, real room.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

// ---------- helpers ----------
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const GOLD = new THREE.Color("#E9B44C");

export function makeRenderer(w, h) {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(window.devicePixelRatio || 1); r.setSize(w, h);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
  r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  document.getElementById("stage").appendChild(r.domElement);
  return r;
}
export function envFor(renderer, scene, intensity = 0.35) {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = intensity;
}
export function compose(renderer, scene, camera, w, h, bloom = { s: 0.55, r: 0.45, t: 0.82 }) {
  const c = new EffectComposer(renderer);
  c.addPass(new RenderPass(scene, camera));
  c.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), bloom.s, bloom.r, bloom.t));
  c.addPass(new OutputPass());
  return c;
}
export function bgGradient(scene, top = "#16110c", bottom = "#050506", glow = null) {
  scene.background = canvasTex(64, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bottom);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
}

// ---------- the chai cup ----------
// Outer-wall radius at height y (cup space, rim at y = 0.62).
const CUP = { foot: 0.215, base: 0.235, rim: 0.43, h: 0.62, wall: 0.022 };
function outerR(y) {
  const t = Math.min(1, Math.max(0, y / CUP.h));
  return CUP.base + (CUP.rim - CUP.base) * (1 - Math.pow(1 - t, 1.9)) + 0.012 * Math.sin(t * Math.PI);
}
function cupProfile() {
  const p = [];
  // inner bottom centre -> inner wall -> lip -> outer wall -> foot -> base centre
  p.push(new THREE.Vector2(0.0001, 0.05));
  for (let i = 0; i <= 24; i++) { const y = 0.05 + (CUP.h - 0.05) * (i / 24); p.push(new THREE.Vector2(outerR(y) - CUP.wall, y)); }
  p.push(new THREE.Vector2(outerR(CUP.h) - CUP.wall * 0.3, CUP.h + 0.008));
  p.push(new THREE.Vector2(outerR(CUP.h) + 0.002, CUP.h + 0.004));
  for (let i = 24; i >= 0; i--) { const y = 0.035 + (CUP.h - 0.035) * (i / 24); p.push(new THREE.Vector2(outerR(y), y)); }
  p.push(new THREE.Vector2(CUP.foot + 0.02, 0.03)); p.push(new THREE.Vector2(CUP.foot + 0.01, 0.0));
  p.push(new THREE.Vector2(CUP.foot - 0.02, 0.0)); p.push(new THREE.Vector2(CUP.foot - 0.03, 0.02)); p.push(new THREE.Vector2(0.0001, 0.02));
  return p;
}
function saucerProfile() {
  const p = []; const R = 0.82;
  p.push(new THREE.Vector2(0.0001, 0.035));
  p.push(new THREE.Vector2(0.24, 0.035)); p.push(new THREE.Vector2(0.27, 0.045));
  p.push(new THREE.Vector2(0.5, 0.07)); p.push(new THREE.Vector2(0.7, 0.11)); p.push(new THREE.Vector2(R, 0.15));
  p.push(new THREE.Vector2(R + 0.012, 0.145)); p.push(new THREE.Vector2(R - 0.01, 0.125));
  p.push(new THREE.Vector2(0.69, 0.088)); p.push(new THREE.Vector2(0.48, 0.05)); p.push(new THREE.Vector2(0.3, 0.02));
  p.push(new THREE.Vector2(0.3, 0.0)); p.push(new THREE.Vector2(0.24, 0.0)); p.push(new THREE.Vector2(0.0001, 0.012));
  return p;
}
// A crack: a jagged path on the outer wall from the rim downward, as (theta, y) points.
function crackPath(seed, theta0, len, startY = CUP.h - 0.004, dir0 = 0) {
  // walk in (arc length, height): mostly downward, drifting sideways, with small kinks
  const r = rng(seed); const pts = []; let s = theta0 * outerR(startY), y = startY, dir = dir0;
  const step = 0.018; const n = Math.round(len / step);
  for (let i = 0; i <= n && y > 0.06; i++) {
    pts.push([s / outerR(y), y]);
    dir += (r() - 0.5) * 0.55 + (r() < 0.14 ? (r() - 0.5) * 1.1 : 0);
    dir = Math.max(-1.15, Math.min(1.15, dir));
    s += Math.sin(dir) * step; y -= Math.cos(dir) * step;
  }
  return pts;
}
function pathTo3D(pts, lift = 0.0025) {
  return pts.map(([th, y]) => { const rr = outerR(y) + lift; return new THREE.Vector3(Math.cos(th) * rr, y, Math.sin(th) * rr); });
}
function tubeAlong(pts3, radius, mat, frac = 1) {
  const n = Math.max(2, Math.round(pts3.length * frac)); const sub = pts3.slice(0, n);
  const curve = new THREE.CatmullRomCurve3(sub, false, "catmullrom", 0.2);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, sub.length * 6, radius, 6, false), mat);
}
// Five cracks, one per pressure, spread round the side the camera sees (front is theta ~ +PI/2 toward camera).
export const CRACKS = [
  { seed: 11, th: 1.66, len: 0.46, dir: 0.35 },            // ana: from the rim, leaning
  { seed: 23, th: 2.05, len: 0.36, dir: -0.6 },            // mobile: from the rim, crossing back
  { seed: 37, th: 1.28, len: 0.48, dir: 0.75 },            // ghar walay: long diagonal
  { seed: 41, th: 1.85, len: 0.24, dir: 1.0, y0: 0.30 },   // paisay, thakan: mid-body, sideways
  { seed: 53, th: 1.45, len: 0.20, dir: -0.9, y0: 0.18 },  // khamoshi: low hairline
];
// state: cracks = how many cracks show; gold = how many are repaired with gold; travel = 0..1 gold light along the first raw crack
export function buildCup(scene, { cracks = 1, gold = 0, travel = 0, steam = true, chai = true, grow = 1, tset = null, deep0 = 1 } = {}) {
  // gold: a count (the first n cracks) or a list of crack indices; tset: cracks the gold light is travelling along (travel 0..1)
  const gset = new Set(Array.isArray(gold) ? gold : [...Array(gold).keys()]);
  const tS = new Set(tset == null ? [Array.isArray(gold) ? -1 : gold] : tset);
  const g = new THREE.Group();
  const porcelain = new THREE.MeshPhysicalMaterial({ color: "#f3eee6", roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.12, sheen: 0.2, sheenColor: new THREE.Color("#fff6ea") });
  const goldMat = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.22, emissive: GOLD, emissiveIntensity: 0.55 });
  const goldDim = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.3, emissive: GOLD, emissiveIntensity: 0.08 });
  const crackMat = new THREE.MeshStandardMaterial({ color: "#2a1d14", roughness: 0.9 });
  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupProfile(), 160), porcelain); cup.castShadow = true; cup.receiveShadow = true; g.add(cup);
  // gold rim band and a thin gold line below it (a classic Pakistani tea set)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(outerR(CUP.h) - 0.008, 0.007, 12, 160), goldDim); rim.rotation.x = Math.PI / 2; rim.position.y = CUP.h + 0.004; g.add(rim);
  const band = new THREE.Mesh(new THREE.TorusGeometry(outerR(CUP.h - 0.07) + 0.001, 0.0022, 8, 160), goldDim); band.rotation.x = Math.PI / 2; band.position.y = CUP.h - 0.07; g.add(band);
  // handle
  const hc = new THREE.CatmullRomCurve3([
    new THREE.Vector3(outerR(0.52) - 0.01, 0.52, 0), new THREE.Vector3(outerR(0.52) + 0.13, 0.55, 0),
    new THREE.Vector3(outerR(0.35) + 0.19, 0.38, 0), new THREE.Vector3(outerR(0.2) + 0.1, 0.2, 0), new THREE.Vector3(outerR(0.17) - 0.01, 0.17, 0)]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(hc, 64, 0.03, 16, false), porcelain); handle.castShadow = true;
  handle.rotation.y = -0.55; g.add(handle);
  // chai surface
  if (chai) {
    const y = CUP.h - 0.06; const rr = outerR(y) - CUP.wall - 0.002;
    const tex = canvasTex(512, 512, (c, w, h) => {
      const gr = c.createRadialGradient(w * 0.42, h * 0.4, 10, w / 2, h / 2, w / 2);
      gr.addColorStop(0, "#c99464"); gr.addColorStop(0.55, "#a86f3e"); gr.addColorStop(1, "#6f4424"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.globalAlpha = 0.18; c.strokeStyle = "#e8c59a"; c.lineWidth = 6;
      for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w * 0.5, h * 0.5, 60 + i * 34, 0.3 * i, 0.3 * i + 2.2); c.stroke(); }
    });
    const tea = new THREE.Mesh(new THREE.CircleGeometry(rr, 96), new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05 }));
    tea.rotation.x = -Math.PI / 2; tea.position.y = y; g.add(tea);
  }
  // cracks and seams
  CRACKS.slice(0, cracks).forEach((c, i) => {
    const raw = crackPath(c.seed, c.th, c.len, c.y0 ?? CUP.h - 0.004, c.dir);
    const p3 = pathTo3D(raw);
    const bi = Math.floor(raw.length * 0.45); const [bth, by] = raw[bi];
    const branch = pathTo3D(crackPath(c.seed + 100, bth, c.len * 0.4, by, (c.dir > 0 ? -0.9 : 0.9)));
    if (gset.has(i)) {
      g.add(tubeAlong(p3, 0.0042, goldMat)); g.add(tubeAlong(branch, 0.003, goldMat));
    } else {
      const last = i === cracks - 1 && grow < 1;
      const dk = i === 0 ? deep0 : 1;
      if (!last) { g.add(tubeAlong(p3, 0.0016 * dk, crackMat)); g.add(tubeAlong(branch, 0.0012 * dk, crackMat)); }
      else {
        if (grow > 0.02) g.add(tubeAlong(p3, 0.0016, crackMat, Math.min(1, grow / 0.75)));
        if (grow > 0.5) g.add(tubeAlong(branch, 0.0012, crackMat, Math.min(1, (grow - 0.5) / 0.5)));
      }
      if (tS.has(i) && travel > 0) {
        g.add(tubeAlong(p3, 0.0036, goldMat, travel));
        const head = p3[Math.max(1, Math.round(p3.length * travel)) - 1];
        const spark = new THREE.Mesh(new THREE.SphereGeometry(0.0075, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffe3a0").multiplyScalar(2.2), toneMapped: false }));
        spark.position.copy(head); g.add(spark);
      }
    }
  });
  // saucer
  const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerProfile(), 180), porcelain); saucer.receiveShadow = true; saucer.castShadow = true;
  saucer.position.y = -0.02; g.add(saucer);
  const srim = new THREE.Mesh(new THREE.TorusGeometry(0.822, 0.006, 10, 200), goldDim); srim.rotation.x = Math.PI / 2; srim.position.y = 0.128; g.add(srim);
  g.children.forEach(m => { if (m !== saucer && m !== srim) m.position.y += 0.035; });
  if (steam) { const sg = makeSteam(CUP.h + 0.1); g.add(sg); g.userData.steam = sg; }
  scene.add(g);
  return g;
}
function makeSteam(y0) {
  const grp = new THREE.Group();
  const tex = canvasTex(256, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    for (let k = 0; k < 3; k++) {
      c.beginPath(); c.moveTo(w * (0.45 + k * 0.05), h);
      for (let y = h; y > 0; y -= 8) { const x = w * (0.5 + 0.18 * Math.sin(y / 70 + k * 1.7) * (1 - y / h)); c.lineTo(x, y); }
      const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(255,248,238,0)"); gr.addColorStop(0.5, "rgba(255,248,238,0.55)"); gr.addColorStop(1, "rgba(255,248,238,0)");
      c.strokeStyle = gr; c.lineWidth = 26 - k * 6; c.filter = "blur(10px)"; c.stroke();
    }
  });
  tex.wrapT = THREE.RepeatWrapping; tex.wrapS = THREE.ClampToEdgeWrapping;
  const ms = [];
  for (let i = 0; i < 3; i++) {
    const mt = tex.clone(); mt.wrapT = THREE.RepeatWrapping; mt.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.62), new THREE.MeshBasicMaterial({ map: mt, transparent: true, opacity: 0.13 - i * 0.03, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    m.position.set(-0.08 + i * 0.08, y0 + 0.28 + i * 0.04, 0.05 - i * 0.04); m.rotation.z = (i - 1) * 0.16; grp.add(m); ms.push([m, mt, m.position.x, 0.13 - i * 0.03]);
  }
  // st (seconds): the wisps scroll upward and sway, so steam moves in every frame of a sequence
  grp.userData.tick = (st, amt = 1) => ms.forEach(([m, mt, x0, o0], i) => { mt.offset.y = -st * (0.10 + i * 0.03); m.position.x = x0 + Math.sin(st * 0.7 + i * 2.1) * 0.03; m.material.opacity = amt * o0 * (0.8 + 0.2 * Math.sin(st * 1.3 + i)); });
  return grp;
}
export function woodTable(scene, size = 40, tone = "#2a1a10") {
  const tex = canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = tone; c.fillRect(0, 0, w, h); const r = rng(7);
    for (let i = 0; i < 260; i++) {
      const y = r() * h; c.strokeStyle = `rgba(${r() < 0.5 ? "70,45,28" : "20,12,8"},${0.15 + r() * 0.3})`; c.lineWidth = 1 + r() * 4;
      c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x / 90 + i) * 5 + (r() - 0.5) * 2); c.stroke();
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(size / 4, size / 4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; scene.add(m); return m;
}
export function bokeh(scene, n, seed, area, colors) {
  const r = rng(seed);
  const tex = canvasTex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.55, "rgba(255,255,255,0.5)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: colors[i % colors.length], transparent: true, opacity: 0.25 + r() * 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
    const sc = area.s[0] + r() * (area.s[1] - area.s[0]); s.scale.set(sc, sc, 1);
    s.position.set(area.x[0] + r() * (area.x[1] - area.x[0]), area.y[0] + r() * (area.y[1] - area.y[0]), area.z[0] + r() * (area.z[1] - area.z[0])); scene.add(s);
  }
}
export function cupLights(scene, warm = 1) {
  scene.add(new THREE.HemisphereLight("#ffe9d0", "#120c08", 0.25));
  const key = new THREE.SpotLight("#ffd9a8", 38 * warm, 0, 0.42, 0.65, 1.6); key.position.set(2.6, 3.6, 2.4); key.target.position.set(0, 0.3, 0);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.bias = -0.0004; scene.add(key, key.target);
  const rim = new THREE.SpotLight("#ffb46b", 16 * warm, 0, 0.5, 0.8, 1.4); rim.position.set(-2.4, 2.2, -2.6); rim.target.position.set(0, 0.35, 0); scene.add(rim, rim.target);
  const fill = new THREE.PointLight("#9fb6ff", 0.6, 0, 2); fill.position.set(-2, 1.2, 3); scene.add(fill);
}

// ---------- chairs, table, phone (room and house) ----------
export function chair(color = "#5b4636", fabric = "#7a6a5a") {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color, roughness: 0.6 }); const cloth = new THREE.MeshStandardMaterial({ color: fabric, roughness: 0.95 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.6), cloth); seat.position.y = 0.46; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.09), cloth); back.position.set(0, 0.8, -0.27); back.rotation.x = -0.12; g.add(back);
  [[-0.27, -0.25], [0.27, -0.25], [-0.27, 0.25], [0.27, 0.25]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.44, 10), wood); l.position.set(x, 0.22, z); g.add(l); });
  [-0.33, 0.33].forEach(x => { const a = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.56), wood); a.position.set(x, 0.66, 0); g.add(a); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), wood); s.position.set(x, 0.56, 0.22); g.add(s); });
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
export function sideTable(h = 0.55) {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: "#3a281b", roughness: 0.45 });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 48), wood); top.position.y = h; g.add(top);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, h, 12), wood); stem.position.y = h / 2; g.add(stem);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.03, 32), wood); foot.position.y = 0.015; g.add(foot);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
export function phone(glow = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.33), new THREE.MeshStandardMaterial({ color: "#111318", roughness: 0.3, metalness: 0.4 })); g.add(body);
  const scr = canvasTex(256, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5c7cff"); gr.addColorStop(1, "#9a5cff"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(255,255,255,0.85)"; for (let i = 0; i < 6; i++) { c.fillRect(24, 60 + i * 64, 150 + (i % 3) * 30, 14); c.fillRect(24, 82 + i * 64, 90, 10); }
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.145, 0.31), new THREE.MeshBasicMaterial({ map: scr, toneMapped: false, color: new THREE.Color(0.9 * glow, 0.9 * glow, 0.9 * glow) }));
  screen.rotation.x = -Math.PI / 2; screen.position.y = 0.0065; g.add(screen);
  const l = new THREE.PointLight("#7f95ff", 0.9 * glow, 1.4, 2); l.position.y = 0.18; g.add(l);
  return g;
}

// ---------- labels projected from 3D ----------
export function placeLabels(camera, w, h, items) {
  items.forEach(({ el, pos }) => {
    const v = pos.clone().project(camera);
    el.style.left = ((v.x + 1) / 2 * w) + "px"; el.style.top = ((1 - v.y) / 2 * h) + "px";
  });
}
export { THREE };
