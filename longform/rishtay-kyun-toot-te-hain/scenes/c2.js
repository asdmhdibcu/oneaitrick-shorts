/* Ch.2 · Mobile (T10–T13), stage 3: the rendered room with the phone's glow; a real speaker; a thumb that keeps
 * scrolling; the eye-line that a phone cuts (phubbing); three cities and 300 people; the real study page; the arrow that
 * may point the other way; real footage for "a place to hide"; the Tribune page; the reel split against the real room. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b10 = blk("T10"), b11 = blk("T11"), b12 = blk("T12");

  // T10 · title in the room; the phone you won't throw; the moment; the scroll; phubbing
  const tProb = at("T10", "مسئلہ فون"), tUs = at("T10", "اور ہم"), tHab = at("T10", "اس عادت");
  const r0 = K.take(E, "RM_PHONE", 0, tProb - 0.1, { sfx: false, fo: 0.3 });
  E.kin(r0, "دوسرا دباؤ: موبائل", 960, 300, 120, at("T10", "دوسرا"), at("T10", "پھینک") - 0.6, { times: [at("T10", "دوسرا"), at("T10", "دباؤ"), at("T10", "موبائل")], hot: [2] });
  sfx(at("T10", "موبائل"), "buzz", { g: 0.24 });
  const ph = E.svg(r0, 1920, 1080, `<g class="ph"><rect x="900" y="430" width="120" height="230" rx="22" fill="#0c0c0f" stroke="#3a3d46" stroke-width="5"/><rect x="910" y="444" width="100" height="196" rx="14" fill="#5b7bff"/></g>`, "left:0;top:0");
  const tTh = at("T10", "پھینک"), tBack = at("T10", "مانے");
  tl.fromTo(ph.querySelector(".ph"), { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.4 }, tTh - 0.5);
  tl.to(ph.querySelector(".ph"), { x: 760, y: -420, rotation: 540, svgOrigin: "960 545", duration: 0.8, ease: "power2.in" }, tTh); sfx(tTh, "whoosh", { g: 0.2 });
  tl.to(ph.querySelector(".ph"), { x: 0, y: 0, rotation: 720, duration: 0.9, ease: "back.out(1.2)" }, tBack); sfx(tBack, "boing", { g: 0.16 }); E.appear(tTh, "phone toss");
  tl.to(ph.querySelector(".ph"), { opacity: 0, duration: 0.4 }, tProb - 0.6);
  const vH = K.vid(E, "V_TALK_H", tProb - 0.1, tUs - 0.1);
  E.kin(vH, "مسئلہ: وہ لمحہ", 960, 300, 100, at("T10", "مسئلہ وہ"), tUs - 0.5, { stagger: 0.16, hot: [1, 2] });
  // the thumb that keeps scrolling (phone at night, drawn; no stock clip available)
  const gS = K.back(E, "RM_PHONE", tUs - 0.1, tHab - 0.1, { blur: 14, br: 0.3 });
  const pw = div(gS, "", "position:absolute;left:0;top:-60px;width:1920px;height:1080px;transform:scale(.86);transform-origin:50% 40%");
  const phone = div(pw, "phone", "", `<div class="ph-scr"><div class="strip"><img src="assets/illus/reel_main.svg"><img src="assets/illus/card_lux.svg"><img src="assets/illus/card_car.svg"></div><div class="ph-grad"></div></div>`);
  const strip = phone.querySelector(".strip");
  const thumb = div(pw, "", "position:absolute;left:1010px;top:700px;width:120px;height:170px;border-radius:60px 60px 40px 40px;background:linear-gradient(180deg,#c99b78,#9c6f52);box-shadow:0 20px 50px rgba(0,0,0,.5);z-index:3");
  tl.fromTo(pw, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, tUs - 0.1); E.appear(tUs - 0.1, "scroll");
  for (let t = tUs + 0.2, i = 1; t < tHab - 0.6; t += 0.75, i++) { tl.to(strip, { yPercent: -33.33 * (i % 3), duration: 0.35, ease: "power3.out" }, t); tl.fromTo(thumb, { y: 0 }, { y: -120, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, t - 0.1); sfx(t, "flick", { g: 0.08 }); }
  const gB = K.back(E, "V_TALK_W3", tHab - 0.1, b10.t1, { blur: 10, br: 0.36 });
  const eye = E.svg(gB, 1920, 1080, `<circle cx="560" cy="620" r="80" fill="#FF7AC6"/><path d="M450 800 Q560 690 670 800 Z" fill="#FF7AC6"/>
    <circle cx="1360" cy="620" r="80" fill="#7CC4FF"/><path d="M1250 800 Q1360 690 1470 800 Z" fill="#7CC4FF"/>
    <path class="ey" d="M650 610 L1270 610" stroke="#F5F5F2" stroke-width="6" stroke-dasharray="18 14" stroke-linecap="round"/>
    <g class="pp" opacity="0"><rect x="1120" y="540" width="80" height="150" rx="14" fill="#0c0c0f" stroke="#5b7bff" stroke-width="5"/><rect x="1128" y="552" width="64" height="126" rx="8" fill="#5b7bff"/></g>`, "left:0;top:0");
  tl.fromTo(eye, { opacity: 0 }, { opacity: 1, duration: 0.5 }, tHab); E.draw(tHab + 0.2, eye.querySelector(".ey"), 0.8); E.appear(tHab, "eye line");
  const tIg = at("T10", "نظرانداز");
  tl.fromTo(eye.querySelector(".pp"), { opacity: 0, y: -200 }, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, tIg - 0.5);
  tl.to(eye.querySelector(".ey"), { attr: { d: "M650 610 L1110 610" }, opacity: 0.35, duration: 0.4 }, tIg); sfx(tIg, "thud", { g: 0.2 });
  E.card(gB, `<div class="u" style="font-size:96px;color:#C8FF4D">فَبنگ</div><div class="k">PHUBBING · PHONE + SNUBBING</div>`, 960, 270, at("T10", "فَبنگ"), null, { color: COL.lime });

  // T11 · three cities, 300 people; the real study page; correlation, not proof; real footage for "a place to hide"
  const tWho = at("T11", "جن کو"), tBut = at("T11", "لیکن دھیان"), tHide = at("T11", "فون صرف");
  const gM = K.back(E, "CUP_CM2", b10.t1 - 0.05, tWho - 0.1, { blur: 14, br: 0.32 });
  const map = div(gM, "", "position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0");
  const pins = [["کراچی", 1180, 700, "کراچی"], ["لاہور", 1420, 400, "لاہور"], ["اسلام آباد", 1290, 240, "اسلام آباد"]].map(([n, x, y, k]) => {
    const g = div(map, "", `position:absolute;left:${x}px;top:${y}px;opacity:0`);
    E.svg(g, 80, 100, `<path d="M40 96 C14 60 6 44 6 32 A34 34 0 1 1 74 32 C74 44 66 60 40 96 Z" fill="#C8FF4D"/><circle cx="40" cy="32" r="13" fill="#0B0C10"/>`, "left:-40px;top:-100px");
    const l = div(g, "slab", "left:0;top:46px;font-size:40px", n); U(l); gsap.set(l, { xPercent: -50, yPercent: -50 });
    const t = at("T11", k); tl.fromTo(g, { opacity: 0, y: -80 }, { opacity: 1, y: 0, duration: 0.5, ease: "bounce.out" }, t); sfx(t, "pin", { g: 0.16 }); return g; });
  const n300 = div(map, "", "position:absolute;left:600px;top:470px;text-align:center", `<div class="cv" style="font-family:InterV;font-weight:900;font-size:220px;color:#F5F5F2;line-height:1">0</div><div class="slab" style="position:relative;font-size:46px">شادی شدہ لوگ</div>`); gsap.set(n300, { xPercent: -50, yPercent: -50 });
  tl.to(map, { opacity: 1, duration: 0.3 }, b10.t1); E.txt(b10.t1, gM.t1 + 0.5, "cities + 300"); E.appear(b10.t1, "map");
  const t3 = at("T11", "تین سو"), l3 = at("T11", "تین سو", 1, "e"); E.count(n300.querySelector(".cv"), t3, l3 + 0.15, 0, 300); sfx(l3, "impact", { g: 0.22 });
  K.ev(E, "P5", tWho - 0.1, tBut - 0.1, { bg: "CUP_RECAP", src: "REAL PAGE · UMT · ARSHAD &amp; IMRAN 2022 · N = 300",
    sweeps: [["n300", tWho + 0.1], ["neg", at("T11", "فون میں گم")], ["sat", at("T11", "اطمینان")]] });
  const gD = K.back(E, "V_TALK_W", tBut - 0.1, tHide - 0.1, { blur: 12, br: 0.32 });
  const dg = div(gD, "", "position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0");
  const nP = div(dg, "node", "left:620px;top:440px", "فون"), nD = div(dg, "node", "left:1300px;top:440px;border-color:#FFB547;color:#FFB547", "دوری"); U(nP); U(nD); gsap.set([nP, nD], { xPercent: -50, yPercent: -50 });
  const ar = E.svg(dg, 1920, 1080, `<path class="a1" d="M760 440 L1150 440" stroke="#F5F5F2" stroke-width="8" stroke-linecap="round"/><path class="h1" d="M1120 412 L1156 440 L1120 468" fill="none" stroke="#F5F5F2" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="h2" d="M800 412 L764 440 L800 468" fill="none" stroke="#FFB547" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    <text class="qm" x="955" y="400" text-anchor="middle" font-family="InterV" font-weight="900" font-size="120" fill="#FFB547" opacity="0">?</text>`, "left:0;top:0");
  tl.to(dg, { opacity: 1, duration: 0.4 }, tBut); E.txt(tBut, gD.t1 + 0.5, "cause diagram"); E.appear(tBut, "diagram");
  const tPr = at("T11", "ثبوت"); tl.fromTo(ar.querySelector(".qm"), { opacity: 0, scale: 0.5, svgOrigin: "955 360" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, tPr); sfx(tPr, "pop", { g: 0.16 });
  const tRev = at("T11", "دوریاں پہلے");
  tl.to(ar.querySelector(".h1"), { opacity: 0, duration: 0.3 }, tRev); tl.to(ar.querySelector(".h2"), { opacity: 1, duration: 0.3 }, tRev); tl.to(ar.querySelector(".a1"), { stroke: "#FFB547", duration: 0.3 }, tRev); tl.to(ar.querySelector(".qm"), { opacity: 0, duration: 0.3 }, tRev); sfx(tRev, "swipe", { g: 0.16 });
  tl.to(nD, { scale: 1.15, duration: 0.4, yoyo: true, repeat: 1 }, tRev);
  K.vid(E, "V_ALONE_C", tHide - 0.1, b11.t1, { dim: 0.32 });

  // T12 · the Rawalpindi courts (real page); reasons told in court, not proven alone; the comparison
  const tCourt = at("T12", "یہ عدالتوں"), tMuq = at("T12", "اور پھر");
  K.ev(E, "P6", b11.t1 - 0.05, tCourt - 0.1, { bg: "CUP_HOOK", src: "REAL PAGE · EXPRESS TRIBUNE · 1 OCT 2026 · RAWALPINDI",
    sweeps: [["apps", at("T12", "فیس بک")], ["night", at("T12", "رات بھر")]] });
  const gR = K.back(E, "V_TALK_H", tCourt - 0.1, tMuq - 0.1, { blur: 12, br: 0.34 });
  const rc = E.card(gR, `<div class="u" style="font-size:56px">عدالت میں بتائی گئی وجہیں</div><div class="u r2" style="font-size:56px;color:#FFB547;margin-top:-24px">اکیلی ثابت شدہ وجہ نہیں</div>`, 960, 430, tCourt + 0.05, null, { color: COL.amber });
  tl.fromTo(rc.querySelector(".r2"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, at("T12", "اکیلی"));
  const c2 = K.take(E, "CUP_CM2", tMuq - 0.1, b12.t1, {});
  E.kin(c2, "مقابلہ", 960, 380, 170, at("T12", "مقابلہ"), null, { color: COL.amber }); sfx(at("T12", "مقابلہ"), "thud", { g: 0.28 });

  // T13 · reel life against the real room (the rendered room take plays from "asal zindagi"); the question over real footage
  const tThink = at("T13", "اور پھر سوچتے"), rs = pause("T13", "reset");
  K.split2(E, b12.t1 - 0.05, tThink - 0.1, "RM_QUIET", { reel: at("T13", "ریل") + 0.1, real: at("T13", "اصل زندگی") });
  const vA = K.vid(E, "V_ALONE_D", tThink - 0.1, rs.a, { dim: 0.3 });
  E.kin(vA, "ہم میں کیا کمی ہے؟", 960, 330, 100, at("T13", "ہم میں"), null, { stagger: 0.16, hot: [3] });
  E.reset(rs.a, DUR, "CUP_R2", "گھر والوں کا دباؤ", "GHAR WALON KA PRESSURE");
}
