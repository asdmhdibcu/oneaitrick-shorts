/* Recap · T27–T29: the gold cup with every crack and seam named; the three questions again; SULAH; the last line on a
 * mirror of frame one (the cup now sealed in gold). */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  const b27 = blk("T27"), b28 = blk("T28"), b29 = blk("T29");
  // T27 · the cup, whole: a long slow orbit; the list names each crack, then each seam
  const cupS = E.media(0, b27.t1, "CUP_RECAP", { kb: [1, 1], dim: 0, sfx: false });
  gsap.set(cupS.m, { x: 300, scale: 1.3, transformOrigin: "50% 50%" });
  const shade = div(cupS, "", "position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,5,.9) 0%,rgba(8,6,5,.6) 35%,rgba(8,6,5,0) 55%)");
  const L = div(cupS, "rlist", "");
  const hd1 = div(L, "hd", "opacity:0", "پانچ دراڑیں"); U(hd1);
  tl.to(hd1, { opacity: 1, duration: 0.4 }, at("T27", "پانچ دراڑیں"));
  const rows = [["انا", "انا"], ["موبائل", "موبائل"], ["گھر والوں کا دباؤ", "گھر والوں"], ["پیسے اور تھکن", "پیسے"], ["خاموشی", "خاموشی"]].map(([t, k]) => {
    const r = div(L, "r", "opacity:0", `${t}<i></i>`); U(r); const ti = at("T27", k); tl.fromTo(r, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4 }, ti); sfx(ti, "crack", { g: 0.12 }); return r; });
  const hd2 = div(L, "hd", "opacity:0;margin-top:10px", "تین سلوشنز"); U(hd2); tl.to(hd2, { opacity: 1, duration: 0.4 }, at("T27", "تین سلوشنز"));
  [["سننا، بنا ٹوکے", "سننا"], ["”مجھے ایسا لگا“", "مجھے ایسا"], ["صلح کا مائنڈسیٹ", "صلح کرنے"]].forEach(([t, k]) => { const r = div(L, "r g", "opacity:0", `${t}<i></i>`); U(r); const ti = at("T27", k);
    tl.fromTo(r, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4 }, ti); sfx(ti, "shimmer", { g: 0.16 }); });
  E.txt(at("T27", "پانچ دراڑیں"), at("T27", "دراڑیں غائب") + 0.4, "recap list"); E.appear(at("T27", "پانچ دراڑیں"), "list");
  tl.to(L, { opacity: 0, x: -30, duration: 0.5 }, at("T27", "دراڑیں غائب"));
  E.kin(cupS, "دراڑیں نظر آتی ہیں", 470, 360, 66, at("T27", "وہ نظر"), null, { color: "#F5F5F2" });
  E.kin(cupS, "کہانی کا حصہ… انجام نہیں", 470, 560, 70, at("T27", "کہانی"), null, { color: COL.gold, hot: [3, 4], hotColor: COL.lime });
  // T28 · the same three questions, one line each; the score; SULAH
  const g8 = E.gshot(b27.t1 - 0.05, at("T28", "اپنے رشتے") - 0.1, "questions again", { enter: "zoom" });
  E.kin(g8, "وہی تین سوال، دوبارہ", 960, 170, 54, b27.t1 + 0.1, null, { color: "#9A9DA6" });
  [["انا، یا رشتہ؟", "انا", 360], ["موبائل، یا بات چیت؟", "موبائل", 540], ["گھر والوں کی بات… یا ہم دونوں؟", "گھر والوں", 720]].forEach(([t, k, y]) => E.kin(g8, t, 960, y, 72, at("T28", k), null, {}));
  E.cover(at("T28", "انا") - 0.1, g8.t1);
  const g9 = E.gshot(at("T28", "اپنے رشتے") - 0.1, b28.t1, "score + sulah", { enter: "rise" });
  const sp = div(g9, "score", "position:absolute;left:960px;top:300px;opacity:0", `<span class="blank">__</span><span class="slash">/</span><span class="ten">10</span>`); gsap.set(sp, { xPercent: -50, yPercent: -50, scale: 1.4 });
  const tN = at("T28", "نمبر دیجیے"); tl.fromTo(sp, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "back.out(2)" }, tN); sfx(tN, "pop", { g: 0.2 }); E.txt(tN, g9.t1, "score"); E.appear(tN, "score");
  const p2 = div(g9, "pill2", "left:960px;top:620px;opacity:0", `<span class="kw">SULAH</span><span class="n">5</span><span class="a">→</span><span class="n l">7</span>`); gsap.set(p2, { xPercent: -50, yPercent: -50 });
  const tK = at("T28", "کمنٹ"); tl.fromTo(p2, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(2)" }, tK); E.txt(tK, g9.t1, "sulah pill"); E.appear(tK, "pill");
  tl.fromTo(p2.querySelectorAll(".n, .a"), { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.25 }, at("T28", "جیسے")); sfx(at("T28", "جیسے"), "pops", { g: 0.14 });
  E.ur(g9, "کمنٹ میں اپنے دونوں نمبر", 960, 790, tK + 0.3, null, { color: COL.gold, size: 40, cls: "bare" });
  // T29 · tonight, ten minutes; share; and the last line on the mirror of frame one
  const tLast = at("T29", "کیونکہ");
  const hv = E.media(b28.t1 - 0.05, at("T29", "اگر یہ ویڈیو") - 0.1, "V_HANDS", { tag: "ILLUSTRATIVE", kb: [1.02, 1.1] });
  E.ur(hv, "آج رات • دس منٹ • صرف سن لیجیے", 960, 780, at("T29", "آج رات"), null, { color: COL.gold, size: 44 });
  const gS = E.gshot(at("T29", "اگر یہ ویڈیو") - 0.1, tLast - 0.1, "share", { enter: "push" });
  E.kin(gS, "کسی کے کام آ سکتی ہے؟ بھیج دیجیے", 960, 400, 76, at("T29", "اگر یہ ویڈیو"), null, {});
  E.chip(gS, "SUBSCRIBE · ONE AI TRICK", 960, 600, at("T29", "سبسکرائب"), null, { color: COL.lime });
  const fin = E.media(tLast - 0.1, DUR, "CUP_FINAL", { kb: [1, 1], dim: 0, sfx: "swell", fi: 0.8 });
  const lock = div(fin, "lock", "left:96px;top:236px;opacity:0");
  const tt = div(lock, "ur-title", "", ["رشتے", "کیوں", "ٹوٹتے", "ہیں؟"].map((w) => `<span class="w">${w}</span>`).join(" ")); U(tt);
  tl.to(lock, { opacity: 1, duration: 0.8 }, tLast); E.txt(tLast, DUR, "final title"); E.appear(tLast, "final title");
  tl.to(tt.querySelectorAll(".w")[2], { color: "#E9B44C", duration: 0.6 }, at("T29", "جڑتے")); sfx(at("T29", "جڑتے"), "shimmer", { g: 0.3 });
  const end = div(document.getElementById("qlayer"), "", "position:absolute;inset:0;background:#000;opacity:0");
  tl.to(end, { opacity: 1, duration: 0.8, ease: "power1.in" }, DUR - 0.85);
}
