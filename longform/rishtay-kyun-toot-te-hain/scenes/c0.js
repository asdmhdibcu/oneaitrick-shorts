/* Cold open · T01–T05. T01 is the motion test, unchanged; then the scope, the test, three questions, the promise and
 * the red line; the reset into Ch.1. Anchors are block-scoped (E.at), so the real take's timing drops straight in. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  // ---------------- T01 (identical to the approved motion test) ----------------
  const T1end = pause("T01", "digest", 2).b;
  const cup = E.media(0, T1end, "CUP_HOOK", { vid: "v_hook", kb: [1, 1], dim: 0, sfx: false, fo: 0.6 });
  sfx(0, "sub", { g: 0.5 }); sfx(0, "room", { g: 0.2, d: T1end });
  const lock = div(cup, "lock", "left:96px;top:236px");
  const tt = div(lock, "ur-title", "", ["رشتے", "کیوں", "ٹوٹتے", "ہیں؟"].map((w) => `<span class="w">${w}</span>`).join(" ")); U(tt);
  div(lock, "ro", "", "RISHTAY KYUN TOOT-TE HAIN?");
  const row = div(lock, "score-row", "", `<div class="score"><span class="blank">__</span><span class="slash">/</span><span class="ten">10</span></div><span class="sc-ur" dir="rtl" lang="ur">آپ کا نمبر</span>`);
  tl.fromTo(tt.querySelectorAll(".w"), { y: 10, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" }, 0);
  tl.fromTo(row, { opacity: 0, scale: 0.7, transformOrigin: "100% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2.2)" }, 1.0); sfx(1.0, "pop", { g: 0.16 });
  const tEnd = at("T01", "وہ روز") - 0.25; tl.to(lock, { opacity: 0, y: -16, duration: 0.6, ease: "power1.in" }, tEnd); E.txt(0, tEnd + 0.6, "hook lockup");
  sfx(at("T01", "ٹوٹتے"), "crack", { g: 0.42 }); sfx(at("T01", "طعنہ"), "crack", { g: 0.3 }); sfx(at("T01", "خاموشی"), "breath", { g: 0 });
  const pl = div(cup, "phonelight", ""); const tf = at("T01", "فون");
  tl.fromTo(pl, { opacity: 0, backgroundPosition: "100% 0%" }, { opacity: 1, backgroundPosition: "40% 0%", duration: 0.7, ease: "power1.out" }, tf - 0.15);
  tl.to(pl, { backgroundPosition: "0% 0%", opacity: 0, duration: 1.3, ease: "power1.in" }, tf + 0.55); sfx(tf, "buzz", { g: 0.2 });
  const tn = at("T01", "نہیں", 2);
  tl.to(cup.m, { filter: "blur(9px) brightness(0.5) saturate(0.85)", duration: 0.9, ease: "power1.inOut" }, tn - 0.2);
  const tLand = at("T01", "سولہ ہزار", 1, "e"), tSol = at("T01", "سولہ");
  const cap = E.capture(E.root, tn, T1end, "LAHORE", { x: 104, y: 112, w: 760, src: "REAL PAGE · EXPRESS TRIBUNE · 18 JUN 2025",
    sweeps: [["y2021", at("T01", "گیارہ"), 0.9], ["y2024", tLand - 0.9, 0.9]] });
  const panel = div(E.root, "ev", "left:1000px;top:0;width:820px;height:900px;opacity:0");
  tl.set(panel, { opacity: 1 }, tn); tl.to(panel, { opacity: 0, duration: 0.5 }, T1end);
  const lab = div(panel, "ev-ur", "position:absolute;left:410px;top:372px;opacity:0", `لاہور کی یونین کونسلز<span class="sep">•</span>خلع سرٹیفکیٹ`); U(lab); gsap.set(lab, { xPercent: -50, yPercent: -50 });
  const tl0 = at("T01", "لاہور"); tl.fromTo(lab, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, tl0); E.txt(tl0, T1end, "ev label"); E.appear(tl0, "ev label");
  const bars = div(panel, "bars", "left:119px;top:430px;height:390px");
  const DATA = [["2021", 11], ["2022", 13], ["2023", 14], ["2024", 16]];
  const Bs = DATA.map(([y, v], i) => { const b = div(bars, "bar" + (i === 3 ? " hot" : ""), "height:390px"); const bv = div(b, "bv", "opacity:0", `${v},000+`); const bf = div(b, "bf", `height:${v * 18.5}px`); div(b, "by", "", y); return { bv, bf }; });
  tl.fromTo(bars, { opacity: 0 }, { opacity: 1, duration: 0.5 }, tl0 + 0.15); Bs.forEach(({ bf }) => tl.set(bf, { scaleY: 0.02 }, 0));
  const grow = (i, t, d) => { tl.fromTo(Bs[i].bf, { scaleY: 0.02 }, { scaleY: 1, duration: d || 0.6, ease: "power3.out" }, t); tl.fromTo(Bs[i].bv, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, t + (d || 0.6) - 0.2); sfx(t, "tick", { g: 0.2 }); E.appear(t, "bar"); };
  grow(0, at("T01", "گیارہ")); const tAur = at("T01", "اور دو ہزار چوبیس"); grow(1, tAur); grow(2, tAur + 0.12);
  const num = div(panel, "ev-num", "position:absolute;left:410px;top:206px;opacity:0", `<span class="cv">0</span><span class="plus">+</span>`); gsap.set(num, { xPercent: -50, yPercent: -50 });
  tl.fromTo(num, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25 }, tSol - 0.1); E.count(num.querySelector(".cv"), tSol, tLand, 0, 16000);
  sfx(tSol, "ticks", { g: 0.22, d: tLand - tSol }); sfx(tLand, "impact", { g: 0.34 }); E.txt(tSol - 0.1, T1end, "num:16,000+"); E.appear(tSol - 0.1, "counter"); grow(3, tSol, tLand - tSol);
  const cv = div(panel, "caveat", "left:410px;top:836px;opacity:0", `ایک شہر کا ریکارڈ<span class="sep">•</span>قومی شرح نہیں`); U(cv); gsap.set(cv, { xPercent: -50, yPercent: -50 });
  tl.fromTo(cv, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.45, ease: E.EZ }, tLand + 0.4); sfx(tLand + 0.4, "pop", { g: 0.14 }); E.txt(tLand + 0.4, T1end, "caveat"); E.appear(tLand + 0.4, "caveat");
  tl.to(bars, { y: -24, duration: 0.45, ease: "power2.inOut" }, tLand + 0.3);
  tl.fromTo(cap.wrap, { scale: 1 }, { scale: 1.18, duration: 0.9, ease: "power2.inOut", transformOrigin: "40% 82%" }, at("T01", "گیارہ") - 0.5);

  // ---------------- T02 · scope: one city's record, no national one ----------------
  const b2 = blk("T02"), b3 = blk("T03");
  const g2 = E.gshot(T1end, at("T02", "اور خلع کا مطلب") - 0.1, "scope", { enter: "zoom" });
  const sc = E.svg(g2, 1920, 1080, `<circle class="big" cx="960" cy="470" r="330" fill="none" stroke="rgba(245,245,242,.45)" stroke-width="4" stroke-dasharray="14 16"/>
    <circle class="dot" cx="1040" cy="380" r="30" fill="#C8FF4D"/><circle class="halo" cx="1040" cy="380" r="30" fill="none" stroke="#C8FF4D" stroke-width="3"/>`, "left:0;top:0");
  const big = sc.querySelector(".big"), dot = sc.querySelector(".dot"), halo = sc.querySelector(".halo");
  tl.fromTo(big, { opacity: 0, rotation: -30, transformOrigin: "960px 470px" }, { opacity: 1, rotation: 0, duration: 1.4, ease: "power2.out" }, at("T02", "پاکستان"));
  const qm = div(g2, "", "position:absolute;left:960px;top:520px;font-family:InterV;font-weight:900;font-size:220px;color:rgba(245,245,242,.18);opacity:0", "?"); gsap.set(qm, { xPercent: -50, yPercent: -50 });
  tl.fromTo(qm, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, at("T02", "نیشنل"));
  E.ur(g2, `کوئی قومی ریکارڈ نہیں`, 960, 800, at("T02", "قومی"), null, { color: COL.amber, size: 46 });
  tl.fromTo([dot], { scale: 0, transformOrigin: "1040px 380px" }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, at("T02", "ایک شہر"));
  tl.fromTo(halo, { attr: { r: 30 }, opacity: 0.9 }, { attr: { r: 110 }, opacity: 0, duration: 1.4, repeat: 2, ease: "power1.out" }, at("T02", "ایک شہر"));
  E.ur(g2, `لاہور • ایک شہر`, 1040, 300, at("T02", "ایک شہر") + 0.2, null, { color: COL.lime, size: 40, cls: "bare" });
  tl.to(sc, { scale: 1.06, duration: 8, ease: "none", transformOrigin: "50% 45%" }, T1end);
  // khula is not blame: the study's finding (P3, still to capture) on "آخری راستہ"
  const t2b = at("T02", "اور خلع کا مطلب");
  const g2b = E.gshot(t2b - 0.1, b2.t1, "khula", { enter: "rise" });
  E.card(g2b, `<div class="u" style="font-size:62px">خلع کا مطلب: غلطی بیوی کی نہیں</div><div class="k">KHULA IS NOT A VERDICT ON THE WIFE</div>`, 960, 260, t2b + 0.2, null, { color: COL.blue });
  E.capture(g2b, at("T02", "لاہور میں"), b2.t1, "P3_PSSR", { x: 520, y: 420, w: 880, need: "Ikram, Usman &amp; Sohail 2025 (PSSR) abstract: 'last resort'" });

  // ---------------- T03 · the test: back to your own home ----------------
  E.media(b2.t1 - 0.2, at("T03", "ایک چھوٹا سا"), "V_FAMILY_A", { tag: "ILLUSTRATIVE", kb: [1.02, 1.1] });
  const g3 = E.gshot(at("T03", "ایک چھوٹا سا") - 0.1, at("T03", "اگر آپ شادی") - 0.1, "three dots", { enter: "zoom" });
  const dots = div(g3, "dots", "left:960px;top:560px"); gsap.set(dots, { xPercent: -50 });
  const ds = [0, 1, 2].map(() => div(dots, "", "", "")).map((d) => { d.outerHTML; return d; });
  const tq = at("T03", "تین سوال");
  ds.forEach((d, i) => tl.fromTo(d, { scale: 0.4, opacity: 0.3 }, { scale: 1, opacity: 1, backgroundColor: "#C8FF4D", borderColor: "#C8FF4D", duration: 0.4, ease: "back.out(2)" }, tq + i * 0.14));
  sfx(tq, "pops", { g: 0.14 });
  E.kin(g3, "ایک چھوٹا سا ٹیسٹ", 960, 380, 86, at("T03", "ایک چھوٹا سا"), null, { stagger: 0.14 });
  E.ur(g3, "جواب صرف آپ کے ذہن میں", 960, 760, at("T03", "جواب صرف"), null, { color: COL.muted || "#9A9DA6", size: 40, cls: "bare" });
  KIT.room(E, at("T03", "اگر آپ شادی") - 0.1, b3.t1 + 0.2, { kb: [1.0, 1.12] });

  // ---------------- T04 · three questions, each alone, held through its digest pause ----------------
  const qa = (k, label, text, first, hot) => { const p0 = pause("T04", "digest", k); const sh = E.gshot(first - 0.35, p0.b, "q" + k, { enter: "rise", fo: 0.35 });
    const words = text.split(/\s+/); const t0 = first; const times = words.map((w, i) => { try { return at("T04", w.replace(/[،؟…:]/g, "")); } catch (e) { return t0 + i * 0.18; } }).map((t, i, a) => Math.max(t, i ? a[i - 1] : 0));
    KIT.question(E, sh, label, text, t0, p0.b - 0.1, times, hot); return sh; };
  qa(1, "پہلا سوال", "لڑائی میں پہلے کون جیتتا ہے… انا، یا رشتہ؟", at("T04", "لڑائی میں"), [5, 7]);
  qa(2, "دوسرا سوال", "کیا موبائل، ہماری بات چیت سے زیادہ وقت لے لیتا ہے؟", at("T04", "کیا موبائل"), [1]);
  qa(3, "تیسرا سوال", "کیا گھر والوں کی بات… ہم دونوں کے درمیان آ جاتی ہے؟", at("T04", "کیا گھر والوں"), [1, 2]);
  const b4 = blk("T04"), tSc = at("T04", "اب اِن تینوں");
  const g4 = E.gshot(pause("T04", "digest", 3).b - 0.05, b4.t1 + 0.1, "score", { enter: "zoom" });
  const pill = div(g4, "score", "position:absolute;left:960px;top:470px;opacity:0;transform-origin:50% 50%", `<span class="blank">__</span><span class="slash">/</span><span class="ten">10</span>`); gsap.set(pill, { xPercent: -50, yPercent: -50, scale: 1.6 });
  const tNum = at("T04", "نمبر دیجیے");
  tl.fromTo(pill, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1.6, duration: 0.6, ease: "back.out(2.4)" }, tNum); sfx(tNum, "pop", { g: 0.2 }); E.txt(tNum, b4.t1, "score pill"); E.appear(tNum, "pill");
  tl.fromTo(pill, { scale: 1.6 }, { scale: 1.75, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, at("T04", "یاد رکھیے"));
  E.ur(g4, "آخر میں یہی سوال دوبارہ", 960, 700, at("T04", "آخر میں"), null, { color: COL.amber, size: 42, cls: "bare" });
  E.kin(g4, "تین سوال • ایک نمبر", 960, 300, 60, tSc, null, { stagger: 0.16, color: "#9A9DA6" });

  // ---------------- T05 · no blame; five pressures, three habits; the red line ----------------
  const b5 = blk("T05"), tShart = at("T05", "بس ایک شرط");
  const g5 = E.gshot(b4.t1 - 0.05, tShart - 0.1, "promise", { enter: "push" });
  [["الزام", 520, "الزام"], ["گوسپ", 960, "گوسپ"], ["مذہبی فیصلہ", 1400, "مذہبی"]].forEach(([w, x, key]) => {
    const t = at("T05", key); const c = div(g5, "xchip", `left:${x}px;top:250px;opacity:0`, `${w}<span class="x"></span>`); U(c); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, t - 0.15); tl.fromTo(c.querySelector(".x"), { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, t + 0.25);
    tl.to(c, { opacity: 0.35, duration: 0.4 }, t + 0.7); sfx(t + 0.25, "swipe", { g: 0.1 }); E.txt(t - 0.15, tShart, "chip:" + w); E.appear(t - 0.15, "chip"); });
  const cr = KIT.cracks(E, g5, 560, 380, 800, 340);
  const tP = at("T05", "پانچ دباؤ"); [0, 1, 2, 3, 4].forEach((i) => cr.crack(i, tP + i * 0.14, 0.45));
  E.ur(g5, "پانچ دباؤ", 760, 800, tP, null, { color: "#e9dcc8", size: 44, cls: "bare" });
  const tA = at("T05", "تین عادتیں"); [1, 2, 3].forEach((i, k) => cr.gold(i, tA + k * 0.18, 0.8));
  E.ur(g5, "تین عادتیں", 1180, 800, tA, null, { color: COL.gold, size: 44, cls: "bare" });
  // the red line: grade cools, the music leaves; the card holds through to the reset
  const g5b = E.gshot(tShart - 0.1, pause("T05", "reset").a, "redline", { fi: 0.6 });
  const rc = div(g5b, "redcard", "left:960px;top:470px;opacity:0", `<div class="u">پہلے حفاظت</div><div class="s">مار پیٹ • دھمکی • قید جیسا کنٹرول</div>`); U(rc); gsap.set(rc, { xPercent: -50, yPercent: -50 });
  const tH = at("T05", "حفاظت");
  tl.fromTo(rc, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6, ease: E.EZ }, at("T05", "جہاں مار"));
  tl.fromTo(rc.querySelector(".u"), { color: "#ffffff" }, { color: "#FF6B6B", duration: 0.4 }, tH); E.txt(at("T05", "جہاں مار"), g5b.t1, "redcard"); E.appear(at("T05", "جہاں مار"), "redcard");
  sfx(tShart, "music_out", { g: 0 }); sfx(tH, "thud", { g: 0.24 });
  // reset into Ch.1
  const rs = pause("T05", "reset");
  E.reset(rs.a, DUR, "CUP_R0", "انا بمقابلہ محبت", "ANA VS MOHABBAT");
}
