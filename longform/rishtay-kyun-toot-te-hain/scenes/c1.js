/* Ch.1 · Ana vs Mohabbat (T06–T09): the brass balance, two ledgers, the first three minutes, the question. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  const b6 = blk("T06"), b7 = blk("T07"), b8 = blk("T08"), b9 = blk("T09");
  // T06: the name of the pressure, then the scale
  const g0 = E.gshot(0, at("T06", "لڑائی میں") - 0.1, "ana title", { enter: "zoom" });
  E.kin(g0, "پہلا دباؤ", 960, 330, 54, 0.15, null, { color: "#9A9DA6" });
  const big = E.kin(g0, "انا", 960, 560, 260, at("T06", "انا"), null, { color: "#F5F5F2", sfx: false }); sfx(at("T06", "انا"), "thud", { g: 0.3 });
  tl.fromTo(big, { letterSpacing: "0.2em" }, { letterSpacing: "0em", duration: 1.2, ease: E.EZ }, at("T06", "انا"));
  const gS = E.gshot(at("T06", "لڑائی میں") - 0.1, at("T06", "اور یہیں سے") - 0.1, "scale", { enter: "rise" });
  const S = KIT.scale(E, gS, 960, 470);
  tl.fromTo(S.host, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: E.EZ }, at("T06", "لڑائی میں"));
  E.txt(at("T06", "لڑائی میں"), gS.t1, "scale labels"); S.tilt(-3, at("T06", "مسئلہ"), 1.2, "sine.inOut");
  S.tilt(17, at("T06", "جیتے گا کون"), 1.0); sfx(at("T06", "کون"), "impact", { g: 0.22 });
  // a small thing becomes big: "برتن" grows into the accusation
  const gE = E.gshot(at("T06", "اور یہیں سے") - 0.1, b6.t1, "escalate", { enter: "push" });
  const sm = E.kin(gE, "ایک چھوٹی سی بات… بڑی", 960, 560, 70, at("T06", "ایک چھوٹی"), at("T06", "بات برتن") - 0.2, { times: ["ایک", "چھوٹی", "سی", "بات", "بڑی"].map((w) => at("T06", w)) });
  tl.fromTo(sm.ws[4], { scale: 1 }, { scale: 1.9, duration: 0.8, ease: "back.out(1.6)" }, at("T06", "بڑی"));
  const small = E.ur(gE, "برتن دھونے کی بات", 960, 330, at("T06", "برتن"), null, { size: 40, color: "#9A9DA6", cls: "bare" });
  const q = E.kin(gE, "”تم ہمیشہ ایسے ہی کرتے ہو“", 960, 560, 96, at("T06", "تم ہمیشہ"), null, { stagger: 0.12, hot: [1], hotColor: COL.red });
  tl.fromTo(q, { scale: 0.7 }, { scale: 1.08, duration: 2.6, ease: "power2.out" }, at("T06", "تم ہمیشہ")); sfx(at("T06", "تم ہمیشہ"), "rise", { g: 0.12 });
  // T07: two ledgers; the scale tips on every "میں", levels on "ہم دونوں"
  const gL = E.gshot(b6.t1 - 0.05, b7.t1, "ledgers", { enter: "zoom" });
  const A = div(gL, "ledger red", "left:1180px;top:150px;opacity:0", `<div class="h" style="color:#FF6B6B">انا کا حساب</div><div class="ln l1" style="opacity:0">پہلے معافی مانگی = <b>میں ہار گیا</b></div><div class="ln l2" style="opacity:0">مجھے برا لگا = <b>میں کمزور</b></div>`); U(A);
  const Bm = div(gL, "ledger gold", "left:80px;top:150px;opacity:0", `<div class="h" style="color:#E9B44C">محبت کا حساب</div><div class="ln l1" style="opacity:0">تم ہار گئے = <b>ہم دونوں ہار گئے</b></div>`); U(Bm);
  const tA = at("T07", "انا کا"); tl.fromTo(A, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: E.EZ }, tA); E.txt(tA, gL.t1, "ledger ana"); E.appear(tA, "ledger");
  tl.fromTo(A.querySelector(".l1"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, at("T07", "ہار گیا")); tl.fromTo(A.querySelector(".l2"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, at("T07", "کمزور"));
  const tM = at("T07", "اور محبت"); tl.fromTo(Bm, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.6, ease: E.EZ }, tM); E.txt(tM, gL.t1, "ledger love"); E.appear(tM, "ledger");
  tl.fromTo(Bm.querySelector(".l1"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, at("T07", "ہم دونوں")); tl.to(A, { opacity: 0.4, duration: 0.6 }, at("T07", "ہم دونوں"));
  sfx(at("T07", "ہم دونوں"), "shimmer", { g: 0.2 });
  const S2 = KIT.scale(E, gL, 960, 720); gsap.set(S2.host, { scale: 0.42, transformOrigin: "50% 50%" }); gsap.set([S2.la, S2.lb], { display: "none" }); tl.fromTo(S2.host, { opacity: 0 }, { opacity: 1, duration: 0.5 }, tA + 0.2);
  [1, 2, 3, 4].forEach((k) => { try { S2.tilt(6 + k * 3, at("T07", "میں", k), 0.6); } catch (e) {} });
  S2.tilt(0, at("T07", "ہم دونوں"), 1.4, "elastic.out(1,0.4)");
  // T08: 124 couples, three minutes, six years
  const g8 = E.gshot(b7.t1 - 0.05, at("T08", "ریسرچرز نے") - 0.1, "124", { enter: "rise" });
  E.kin(g8, "ایک ریسرچ", 960, 210, 56, b7.t1 + 0.1, at("T08", "امریکہ") - 0.3, { color: "#9A9DA6" });
  const nc = E.card(g8, `<div class="big" style="font-size:190px;color:#C8FF4D"><span class="cv">0</span></div><div class="u" style="font-size:46px">نئے شادی شدہ جوڑے</div><div class="k">USA · CARRÈRE &amp; GOTTMAN 1999</div>`, 960, 470, at("T08", "امریکہ"), null, { color: COL.lime });
  E.count(nc.querySelector(".cv"), at("T08", "ایک سو چوبیس"), at("T08", "ایک سو چوبیس", 1, "e"), 0, 124); sfx(at("T08", "ایک سو چوبیس"), "ticks", { g: 0.2, d: 0.6 });
  const g8b = E.gshot(at("T08", "ریسرچرز نے") - 0.1, b8.t1, "3 min 6 yrs", { enter: "zoom" });
  const tT = at("T08", "تین منٹ"); KIT.timer(E, g8b, 520, 430, 190, g8b.t0 + 0.2, pause("T08", "digest").b, "صرف پہلے تین منٹ", 180, 0, COL.lime);
  const t6 = at("T08", "چھ سال"); const x0 = 880, x1 = 1760;
  const ln = div(g8b, "tline", `left:${x0}px;top:430px;width:${x1 - x0}px`); tl.fromTo(ln, { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, t6 - 0.2);
  for (let y = 0; y <= 6; y++) { const x = x0 + (x1 - x0) * y / 6; const tk = div(g8b, "tick", `left:${x - 2}px;top:417px;opacity:0`); const yr = div(g8b, "tyr", `left:${x - 30}px;top:460px;width:60px;text-align:center;opacity:0`, y === 0 ? "0" : `${y}`);
    tl.to([tk, yr], { opacity: 1, duration: 0.2 }, t6 - 0.2 + 1.6 * y / 6); }
  E.ur(g8b, "چھ سال بعد کا انجام", 1320, 330, t6 + 0.3, null, { color: COL.lime, size: 44, cls: "bare" });
  const dotE = div(g8b, "", `position:absolute;left:${x1 - 22}px;top:411px;width:44px;height:44px;border-radius:50%;background:#C8FF4D;box-shadow:0 0 40px #C8FF4D;opacity:0`);
  tl.fromTo(dotE, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, at("T08", "بتا دیا")); sfx(at("T08", "بتا دیا"), "impact", { g: 0.22 });
  // T09: the limit (one country, one study) on the real abstract; then the question
  const g9 = E.gshot(b8.t1 - 0.05, at("T09", "تو انا کا") - 0.1, "study limit", { enter: "rise" });
  E.capture(g9, b8.t1 + 0.2, g9.t1, "P4_PUBMED", { x: 420, y: 150, w: 1000, need: "PubMed 10526767 abstract: 'first 3 minutes ... 6-year period'" });
  E.ur(g9, "ایک ملک • ایک اسٹڈی • پیشگوئی نہیں", 960, 790, at("T09", "یہ ایک ملک"), null, { color: COL.amber, size: 40, cls: "", bc: "rgba(255,181,71,.6)" });
  E.media(at("T09", "تو انا کا") - 0.1, at("T09", "علاج یہ ہے") - 0.1, "V_TALK", { tag: "ILLUSTRATIVE", kb: [1.04, 1.12] });
  const gQ = E.gshot(at("T09", "علاج یہ ہے") - 0.1, pause("T09", "reset").a, "question", { enter: "zoom" });
  const S3 = KIT.scale(E, gQ, 960, 400); gsap.set(S3.host, { scale: 0.62, transformOrigin: "50% 50%" }); E.txt(gQ.t0, gQ.t1, "scale labels");
  S3.tilt(14, gQ.t0, 0.01); S3.tilt(14, at("T09", "رُک کر") - 0.6, 0.5, "sine.inOut");
  const kq = E.kin(gQ, "میں جیتنا چاہتا ہوں، یا سمجھنا؟", 960, 790, 76, at("T09", "میں جیتنا"), null, { hot: [5], hotColor: COL.lime, sfx: false });
  S3.tilt(0, at("T09", "سمجھنا"), 2.2, "elastic.out(1,0.35)"); sfx(at("T09", "سمجھنا"), "shimmer", { g: 0.22 }); E.cover(at("T09", "میں جیتنا") - 0.1, gQ.t1);
  E.reset(pause("T09", "reset").a, DUR, "CUP_R1", "موبائل اور مقابلہ", "MOBILE AUR MUQABLA");
}
