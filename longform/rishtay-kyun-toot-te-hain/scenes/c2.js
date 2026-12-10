/* Ch.2 · Mobile aur Muqabla (T10–T13): not the phone but the moment; phubbing; a study and its limit; what courts hear;
 * reel life vs the real room. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  const b10 = blk("T10"), b11 = blk("T11"), b12 = blk("T12"), b13 = blk("T13");
  // T10 · title, then the joke: nobody will throw the phone away
  const g0 = E.gshot(0, at("T10", "مسئلہ فون") - 0.1, "mobile title", { enter: "zoom" });
  E.kin(g0, "دوسرا دباؤ", 960, 250, 54, 0.15, null, { color: "#9A9DA6" });
  E.kin(g0, "موبائل", 960, 430, 170, at("T10", "موبائل"), at("T10", "اور نہیں") - 0.1, { sfx: false }); sfx(at("T10", "موبائل"), "thud", { g: 0.28 });
  const ph = div(g0, "cphone", "left:835px;top:300px;opacity:0", `<div class="scr"></div>`);
  const tPh = at("T10", "پھینک");
  tl.fromTo(ph, { opacity: 0, y: 80, rotation: -8 }, { opacity: 1, y: 0, rotation: 0, duration: 0.6, ease: E.EZ }, at("T10", "اور نہیں"));
  tl.to(ph, { y: 360, rotation: 28, duration: 0.5, ease: "power2.in" }, tPh); sfx(tPh, "whoosh", { g: 0.14 });
  tl.to(ph, { y: 0, rotation: -4, duration: 0.9, ease: "elastic.out(1,0.45)" }, at("T10", "مشورہ")); sfx(at("T10", "مشورہ"), "boing", { g: 0.16 });
  E.txt(at("T10", "اور نہیں"), g0.t1, "phone"); E.appear(at("T10", "اور نہیں"), "phone");
  // the moment: someone talks, the other scrolls (the room; illustrative footage of a man talking)
  const tM = at("T10", "مسئلہ فون");
  E.media(tM - 0.1, at("T10", "اور ہم") - 0.1, "V_TALK", { ms: 6, tag: "ILLUSTRATIVE", kb: [1.02, 1.1] });
  const room = KIT.room(E, at("T10", "اور ہم") - 0.1, at("T10", "اس عادت") - 0.1, { kb: [1.06, 1.16], pos: "60% 55%" });
  const glow = div(room, "", "position:absolute;left:1440px;top:560px;width:220px;height:140px;border-radius:50%;background:radial-gradient(rgba(110,150,255,.75),rgba(110,150,255,0) 70%);mix-blend-mode:screen;opacity:0");
  tl.fromTo(glow, { opacity: 0.2 }, { opacity: 1, duration: 0.25, repeat: 5, yoyo: true, ease: "sine.inOut" }, at("T10", "اسکرول")); sfx(at("T10", "اسکرول"), "flick", { g: 0.14 });
  // "phubbing", named
  const gP = E.gshot(at("T10", "اس عادت") - 0.1, b10.t1, "phubbing", { enter: "zoom" });
  E.kin(gP, "اس عادت کا ایک نام", 960, 220, 52, at("T10", "اس عادت"), null, { color: "#9A9DA6" });
  E.kin(gP, "فَبنگ", 960, 420, 190, at("T10", "فبنگ"), null, { color: COL.lime, sfx: false }); sfx(at("T10", "فبنگ"), "pop", { g: 0.22 });
  E.chip(gP, "PHONE + SNUBBING", 960, 610, at("T10", "فبنگ") + 0.4, null, { color: COL.blue });
  E.ur(gP, "فون کی خاطر، سامنے والے کو نظرانداز کرنا", 960, 760, at("T10", "یعنی"), null, { size: 42, cls: "bare", color: "#F5F5F2" });
  // T11 · 300 people, three cities; a correlation drawn as a concept, then the arrow that might run the other way
  const g11 = E.gshot(b10.t1 - 0.05, at("T11", "جن کو") - 0.1, "300", { enter: "rise" });
  const c3 = E.card(g11, `<div class="big" style="font-size:180px;color:#C8FF4D"><span class="cv">0</span></div><div class="u" style="font-size:44px">شادی شدہ لوگ<span class="sep">•</span>کراچی، لاہور، اسلام آباد</div><div class="k">ARSHAD &amp; IMRAN 2022</div>`, 960, 470, at("T11", "کراچی"), null, { color: COL.lime });
  E.count(c3.querySelector(".cv"), at("T11", "تین سو"), at("T11", "تین سو", 1, "e"), 0, 300); sfx(at("T11", "تین سو"), "ticks", { g: 0.2, d: 0.5 });
  const g11b = E.gshot(at("T11", "جن کو") - 0.1, at("T11", "لیکن دھیان") - 0.1, "correlation", { enter: "zoom" });
  E.capture(g11b, at("T11", "جن کو"), g11b.t1, "P5_UMT", { x: 90, y: 160, w: 760, need: "Arshad &amp; Imran 2022, PDF p.1: phubbing negatively correlated with marital satisfaction" });
  const ox = 1080, oy = 760;
  const ax = div(g11b, "axis", `left:${ox}px;top:${oy}px;width:700px;height:4px`), ay = div(g11b, "axis", `left:${ox}px;top:${oy - 520}px;width:4px;height:520px`);
  tl.fromTo([ax, ay], { opacity: 0 }, { opacity: 1, duration: 0.5 }, at("T11", "جن کو"));
  const lx = div(g11b, "axl", `left:${ox + 350}px;top:${oy + 40}px;opacity:0`, "ہمسفر فون میں گم"), ly = div(g11b, "axl", `left:${ox - 30}px;top:${oy - 560}px;opacity:0`, "شادی سے اطمینان"); U(lx); U(ly); gsap.set(lx, { xPercent: -50 }); gsap.set(ly, { xPercent: -15 });
  tl.to([lx, ly], { opacity: 1, duration: 0.4 }, at("T11", "جن کو") + 0.3); E.txt(at("T11", "جن کو"), g11b.t1, "axes");
  const tr = E.svg(g11b, 1920, 1080, `<path d="M${ox + 40} ${oy - 440} L${ox + 660} ${oy - 90}" stroke="#FFB547" stroke-width="10" stroke-linecap="round" fill="none"/><path class="hd" d="M${ox + 660} ${oy - 90} l-46 -6 l22 -40 z" fill="#FFB547" opacity="0"/>`, "left:0;top:0");
  tl.to(tr.querySelector(".hd"), { opacity: 1, duration: 0.2 }, at("T11", "کم تھا") + 0.35);
  E.draw(at("T11", "کم تھا") - 0.6, tr.querySelector("path"), 1.0); sfx(at("T11", "کم تھا"), "drop", { g: 0.2 });
  E.chip(g11b, "CONCEPT · NO DATA POINTS", ox + 350, oy - 600, at("T11", "کم تھا") + 0.2, null, { color: "#9A9DA6", size: 18 });
  const g11c = E.gshot(at("T11", "لیکن دھیان") - 0.1, b11.t1, "which first", { enter: "push" });
  E.ur(g11c, "تعلق، ثبوت نہیں", 960, 250, at("T11", "لیکن دھیان"), null, { color: COL.amber, size: 54, bc: "rgba(255,181,71,.6)" });
  const nA = div(g11c, "node", "left:560px;top:560px;opacity:0", "فون"), nB = div(g11c, "node", "left:1360px;top:560px;opacity:0", "دوریاں"); U(nA); U(nB); gsap.set([nA, nB], { xPercent: -50, yPercent: -50 });
  tl.to([nA, nB], { opacity: 1, duration: 0.5, stagger: 0.15 }, at("T11", "ہو سکتا")); E.txt(at("T11", "ہو سکتا"), g11c.t1, "nodes"); E.appear(at("T11", "ہو سکتا"), "nodes");
  const arr = E.svg(g11c, 1920, 1080, `<g class="ar"><path d="M700 560 L1200 560" stroke="#7CC4FF" stroke-width="8"/><path d="M1200 560 l-34 -20 l0 40 z" fill="#7CC4FF"/></g>`, "left:0;top:0");
  const ar = arr.querySelector(".ar"); tl.fromTo(ar, { opacity: 0 }, { opacity: 1, duration: 0.4 }, at("T11", "ہو سکتا") + 0.3);
  tl.to(ar, { rotation: 180, svgOrigin: "950 560", duration: 0.8, ease: "back.inOut(1.4)" }, at("T11", "پہلے سے")); sfx(at("T11", "پہلے سے"), "swipe", { g: 0.14 });
  E.ur(g11c, "چھپنے کی جگہ؟", 1360, 760, at("T11", "چھپنے"), null, { color: "#9A9DA6", size: 40, cls: "bare" });
  // T12 · what the courts hear (the real Rawalpindi page), then "muqabla"
  const g12 = E.gshot(b11.t1 - 0.05, at("T12", "اور پھر") - 0.1, "courts", { enter: "rise" });
  E.capture(g12, b11.t1 + 0.1, g12.t1, "RWP_SOCIAL", { x: 140, y: 120, w: 900, src: "REAL PAGE · EXPRESS TRIBUNE · 5 APR 2025 · RAWALPINDI",
    sweeps: [["fb", at("T12", "فیس بک"), 0.7], ["tt", at("T12", "ٹک ٹاک"), 0.5]] });
  E.ur(g12, "عدالتوں میں بتائی گئی وجہیں", 1500, 380, at("T12", "یہ عدالتوں"), null, { color: "#F5F5F2", size: 40 });
  E.ur(g12, "ثابت شدہ اکیلی وجہ نہیں", 1500, 560, at("T12", "اکیلی"), null, { color: COL.amber, size: 44, bc: "rgba(255,181,71,.6)" });
  const gM = E.gshot(at("T12", "اور پھر") - 0.1, b12.t1, "muqabla", { enter: "zoom" });
  const km = E.kin(gM, "مقابلہ", 960, 480, 200, at("T12", "مقابلہ"), null, { color: COL.pink, sfx: false }); sfx(at("T12", "مقابلہ"), "impact", { g: 0.24 });
  tl.fromTo(km, { scale: 1.2 }, { scale: 1, duration: 1.2, ease: E.EZ }, at("T12", "مقابلہ"));
  // T13 · reel life vs real life, then hold on the real room
  const tK = at("T13", "اور پھر سوچتے");
  const sp = KIT.split(E, b12.t1 - 0.05, tK - 0.1);
  E.ur(sp.sh, "کچھ سیکنڈ", 480, 790, at("T13", "کچھ سیکنڈ"), null, { color: COL.pink, size: 40, cls: "bare" });
  const tH = at("T13", "چوبیس گھنٹے"); E.ur(sp.sh, "24 گھنٹے: بل • بیماری • تھکن", 1440, 790, tH, null, { color: COL.blue, size: 40 });
  const rm = KIT.room(E, tK - 0.1, pause("T13", "reset").a, { kb: [1.0, 1.1], pos: "70% 55%" });
  E.kin(rm, "ہم میں کیا کمی ہے؟", 560, 470, 96, at("T13", "ہم میں"), null, { hot: [2, 3], hotColor: COL.pink });
  E.cover(at("T13", "ہم میں") - 0.1, pause("T13", "reset").a);
  E.reset(pause("T13", "reset").a, DUR, "CUP_R2", "گھر والوں کا دباؤ", "GHAR WALON KA PRESSURE");
}
