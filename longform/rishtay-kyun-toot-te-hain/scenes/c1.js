/* Ch.1 · Ana (T06–T09), stage 3: the low cup, a real face, the plate that cracks into "tum hamesha"; the balance tips on
 * ana's sums; real hands on "hum dono haar gaye"; the 124 couples count up over real footage; the real page; three minutes
 * to six years; the caveat; the loop; real faces for "naraz hona insani hai"; the one question over the cup. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b6 = blk("T06"), b7 = blk("T07"), b8 = blk("T08");

  // T06 · title on the low cup; who wins; the dishes that became "tum hamesha"
  const tWin = at("T06", "جیتے"), tDish = at("T06", "بات برتن");
  const c0 = K.take(E, "CUP_CM1", 0, tWin - 0.1, { sfx: false, fo: 0.2 });
  K.head(E, c0, "PRESSURE 1: EGO", 960, 300, 120, at("T06", "پہلا"), at("T06", "سوال", 2) - 0.3, { times: [at("T06", "پہلا"), at("T06", "دباؤ"), at("T06", "انا")], hot: [2] });
  sfx(at("T06", "انا"), "thud", { g: 0.3 });
  const vF = K.vid(E, "V_TALK_F", tWin - 0.1, tDish - 0.1);
  E.kin(vF, "جیتے گا کون؟", 960, 300, 110, tWin, tDish - 0.5, { stagger: 0.18, hot: [2], hotColor: COL.red });
  const gP = K.back(E, "V_TALK_H2", tDish - 0.1, b6.t1, { blur: 10, br: 0.34 });
  const plate = E.svg(gP, 1920, 1080, `<g class="pl"><ellipse cx="960" cy="420" rx="230" ry="96" fill="#f4efe6" stroke="#cfc4b0" stroke-width="5"/><ellipse cx="960" cy="420" rx="150" ry="58" fill="none" stroke="#e0d6c3" stroke-width="4"/>
    <path class="ck" d="M780 392 L860 430 L905 402 L968 448 L1012 414 L1090 452 L1160 430" fill="none" stroke="#3a2f25" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`, "left:0;top:0");
  tl.fromTo(plate.querySelector(".pl"), { opacity: 0, y: 40, rotation: -6, svgOrigin: "960 420" }, { opacity: 1, y: 0, rotation: 0, duration: 0.7, ease: E.EZ }, tDish);
  const tReach = at("T06", "پہنچ گئی"); E.draw(tReach, plate.querySelector(".ck"), 0.35, "power2.in"); sfx(tReach, "crack", { g: 0.3 });
  tl.to(plate.querySelector(".pl"), { y: 160, opacity: 0.25, scale: 0.7, svgOrigin: "960 420", duration: 0.7, ease: "power2.in" }, tReach + 0.5);
  E.kin(gP, "بات برتن دھونے کی تھی", 960, 640, 64, tDish, tReach + 0.4, { stagger: 0.12, color: "#e9dcc8" });
  const qc = E.card(gP, `<div class="u" style="font-size:74px;color:#FF6B6B">”تم ہمیشہ ایسے ہی کرتے ہو“</div>`, 960, 450, at("T06", "تم ہمیشہ"), null, { color: COL.red, sfx: "thud" });
  tl.fromTo(qc, { scale: 0.75 }, { scale: 1.12, duration: b6.t1 - at("T06", "تم ہمیشہ") + 0.4, ease: "power1.in" }, at("T06", "تم ہمیشہ"));

  // T07 · ana's sums on the balance: each "haar"/"kamzor" weighs it down; love's sum flips it
  const tLove = at("T07", "محبت کہتی");
  const gS = K.back(E, "CUP_RECAP", b6.t1 - 0.05, tLove - 0.1, { blur: 12, br: 0.36 });
  const S = K.scale(E, gS, 960, 430);
  tl.fromTo(S.host, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.7, ease: E.EZ }, b6.t1); E.txt(b6.t1, gS.t1 + 0.5, "balance"); E.appear(b6.t1, "balance");
  tl.to(S.host, { scale: 1.07, duration: tLove - b6.t1, ease: "none", transformOrigin: "50% 60%" }, b6.t1);
  S.tilt(4, at("T07", "حساب") - 0.1); S.tilt(10, at("T07", "معافی")); S.tilt(15, at("T07", "ہار گیا")); S.tilt(21, at("T07", "کمزور"));
  S.tilt(-6, at("T07", "اور محبت"), 1.2, "power2.inOut"); S.tilt(-19, at("T07", "اُلٹا"), 1.1);
  K.vid(E, "V_HANDS_B", tLove - 0.1, b7.t1);

  // T08 · 124 newlywed couples count up over real footage; the real page; three minutes -> six years
  const tRes = at("T08", "ریسرچرز"), tSix = at("T08", "چھ سال");
  const vW = K.vid(E, "V_TALK_W", b7.t1 - 0.05, tRes - 0.1, { dim: 0.5 });
  const t124 = at("T08", "ایک سو"), l124 = at("T08", "سو چوبیس", 1, "e");
  const cc = E.card(vW, `<div class="big" style="font-size:210px;color:#C8FF4D"><span class="cv">0</span></div><div class="u" style="font-size:50px">نئے شادی شدہ جوڑے</div><div class="k">USA · ONE STUDY · 1999</div>`, 960, 430, at("T08", "امریکہ"), null, { color: COL.lime });
  E.count(cc.querySelector(".cv"), t124, l124, 0, 124); sfx(t124, "ticks", { g: 0.2, d: l124 - t124 }); sfx(l124, "impact", { g: 0.26 });
  K.ev(E, "P4", tRes - 0.1, tSix - 0.1, { bg: "CUP_CM3", src: "REAL PAGE · PUBMED · CARRÈRE &amp; GOTTMAN · FAMILY PROCESS 1999",
    sweeps: [["c124", tRes + 0.1], ["m3", at("T08", "تین منٹ")]] });
  const gT = K.back(E, "CUP_CM2", tSix - 0.1, b8.t1, { blur: 14, br: 0.34 });
  const ln = div(gT, "", "position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0");
  const line = div(ln, "tline", "left:560px;top:470px;width:800px");
  const nA = div(ln, "node", "left:560px;top:470px;border-color:#C8FF4D;color:#C8FF4D", "3 منٹ"), nB = div(ln, "node", "left:1360px;top:470px;border-color:#FFB547;color:#FFB547;opacity:0", "6 سال"); U(nA); U(nB);
  gsap.set([nA, nB], { xPercent: -50, yPercent: -50 });
  tl.to(ln, { opacity: 1, duration: 0.4 }, tSix - 0.05); E.txt(tSix - 0.05, gT.t1 + 0.5, "3 min -> 6 years"); E.appear(tSix - 0.05, "timeline");
  tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "power2.inOut" }, tSix); sfx(tSix, "whoosh", { g: 0.14 });
  tl.fromTo(nB, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, at("T08", "انجام")); sfx(at("T08", "انجام"), "pin", { g: 0.18 });
  tl.to(ln, { scale: 1.06, duration: b8.t1 - tSix, ease: "none", transformOrigin: "50% 45%" }, tSix);

  // T09 · the caveat; the loop; real faces; the pause; the one question over the cup
  const tLes = at("T09", "لڑائی جس"), tCure = at("T09", "تو انا"), tCure2 = at("T09", "علاج یہ ہے"), tQ = at("T09", "میں جیتنا");
  const gC = K.over(E, "CUP_CM1", b8.t1 - 0.05, tLes - 0.1, { dim: 0.55 });
  const cv = E.card(gC, `<div class="u" style="font-size:60px"><span class="p1">ایک ملک</span> • <span class="p2">ایک اسٹڈی</span> • <span class="p3" style="color:#FFB547">پیشگوئی نہیں</span></div>`, 960, 440, b8.t1 + 0.1, null, { color: COL.amber });
  [["p1", at("T09", "ایک ملک")], ["p2", at("T09", "ایک اسٹڈی")], ["p3", at("T09", "پیشگوئی")]].forEach(([c, t]) => tl.fromTo(cv.querySelector("." + c), { opacity: 0.2 }, { opacity: 1, duration: 0.35 }, t - 0.1));
  const gL = K.back(E, "CUP_CM3", tLes - 0.1, tCure - 0.1, { blur: 12, br: 0.34 });
  const lp = div(gL, "", "position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0");
  const ring = E.svg(lp, 1920, 1080, `<circle cx="960" cy="440" r="250" fill="none" stroke="rgba(245,245,242,.12)" stroke-width="10"/><path class="arc" d="M960 190 A250 250 0 1 1 959 190" fill="none" stroke="#FF6B6B" stroke-width="12" stroke-linecap="round"/>
    <circle class="d0" cx="960" cy="190" r="22" fill="#FF6B6B"/>`, "left:0;top:0");
  const sA = div(lp, "slab", "left:960px;top:110px;color:#FF6B6B", "شروع"), sB = div(lp, "slab", "left:960px;top:770px;color:#FF6B6B;opacity:0", "ختم"); U(sA); U(sB); gsap.set([sA, sB], { xPercent: -50, yPercent: -50 });
  tl.to(lp, { opacity: 1, duration: 0.4 }, tLes - 0.05); E.txt(tLes - 0.05, gL.t1 + 0.5, "loop"); E.appear(tLes - 0.05, "loop");
  E.draw(at("T09", "شروع"), ring.querySelector(".arc"), at("T09", "ختم") - at("T09", "شروع") + 0.3, "power1.inOut"); sfx(at("T09", "شروع"), "whoosh", { g: 0.12 });
  tl.to(sB, { opacity: 1, duration: 0.35 }, at("T09", "ختم")); sfx(at("T09", "ختم"), "thud", { g: 0.2 });
  const vW2 = K.vid(E, "V_TALK_W2", tCure - 0.1, tCure2 - 0.1);
  E.kin(vW2, "ناراض ہونا انسانی ہے", 960, 300, 92, at("T09", "ناراض ہونا"), null, { stagger: 0.16, hot: [2] });
  const vF2 = K.vid(E, "V_TALK_F2", tCure2 - 0.1, tQ - 0.1);
  const pz = E.svg(vF2, 1920, 1080, `<g class="pz" opacity="0"><circle cx="960" cy="420" r="120" fill="rgba(11,12,16,.55)" stroke="#C8FF4D" stroke-width="6"/><rect x="915" y="365" width="28" height="110" rx="8" fill="#C8FF4D"/><rect x="977" y="365" width="28" height="110" rx="8" fill="#C8FF4D"/></g>`, "left:0;top:0");
  const tStop = at("T09", "رُک"); tl.fromTo(pz.querySelector(".pz"), { opacity: 0, scale: 0.6, svgOrigin: "960 420" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, tStop); E.appear(tStop, "pause");
  tl.to(vF2.m, { filter: "saturate(.4) brightness(.8)", duration: 0.5 }, tStop); sfx(tStop, "thud", { g: 0.2 });
  const rs = pause("T09", "reset");
  const gQ = K.over(E, "CUP_CM0", tQ - 0.1, rs.a, { dim: 0.5 });
  const qw = "میں جیتنا چاہتا ہوں… یا سمجھنا؟".split(/\s+/); const qt = [at("T09", "میں جیتنا"), at("T09", "جیتنا"), at("T09", "چاہتا"), at("T09", "ہوں", 2), at("T09", "یا سمجھنا"), at("T09", "سمجھنا")];
  E.kin(gQ, qw.join(" "), 960, 440, 96, qt[0], null, { times: qt, hot: [5], hotColor: COL.lime }); E.cover(qt[0] - 0.1, rs.a);
  E.reset(rs.a, DUR, "CUP_R1", "MOBILE &amp; COMPARISON", null);
}
