/* Cold open · T01–T05 (stage 3). Real or rendered pictures carry the time; every designed beat sits on a moving picture;
 * captions plus at most one other text element. T01 keeps the approved hook (cup, lockup, phone light), then the real page
 * alone, then one chart card. Anchors are block-scoped (E.at), so the real take's timing drops straight in. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b2 = blk("T02"), b3 = blk("T03"), b4 = blk("T04");

  // ---------------- T01 · the hook (approved motion test), the real page, one chart ----------------
  const T1end = pause("T01", "digest", 2).b, tn = at("T01", "نہیں", 2);
  const tSol = at("T01", "سولہ"), tLand = at("T01", "سولہ ہزار", 1, "e");
  const cup = E.media(0, tn - 0.1, "CUP_HOOK", { vid: "v_hook", kb: [1, 1], dim: 0, sfx: false, fo: 0.6 });
  sfx(0, "sub", { g: 0.5 }); sfx(0, "room", { g: 0.2, d: T1end });
  // the title is English (Asad, 10 Dec); narration and captions stay Urdu
  const lock = div(cup, "lock en", "left:96px;top:200px");
  const tt = div(lock, "ur-title en", "", ["WHY", "DO", "RELATIONSHIPS", "BREAK?"].map((w) => `<span class="w">${w}</span>`).join(" "));
  const row = div(lock, "score-row", "", `<div class="score"><span class="blank">__</span><span class="slash">/</span><span class="ten">10</span></div><span class="sc-en">YOUR SCORE</span>`);
  tl.fromTo(tt.querySelectorAll(".w"), { y: 10, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" }, 0);
  tl.fromTo(row, { opacity: 0, scale: 0.7, transformOrigin: "0% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2.2)" }, 1.0); sfx(1.0, "pop", { g: 0.16 });
  const tEnd = at("T01", "وہ روز") - 0.25; tl.to(lock, { opacity: 0, y: -16, duration: 0.6, ease: "power1.in" }, tEnd); E.txt(0, tEnd + 0.6, "hook lockup");
  sfx(at("T01", "ٹوٹتے"), "crack", { g: 0.42 }); sfx(at("T01", "طعنہ"), "crack", { g: 0.3 }); sfx(at("T01", "خاموشی"), "breath", { g: 0 });
  const pl = div(cup, "phonelight", ""); const tf = at("T01", "فون");
  tl.fromTo(pl, { opacity: 0, backgroundPosition: "100% 0%" }, { opacity: 1, backgroundPosition: "40% 0%", duration: 0.7, ease: "power1.out" }, tf - 0.15);
  tl.to(pl, { backgroundPosition: "0% 0%", opacity: 0, duration: 1.3, ease: "power1.in" }, tf + 0.55); sfx(tf, "buzz", { g: 0.2 });
  // the real page alone, large: 2021 swept on "gyarah hazar", 2024 on "aur 2024"
  K.ev(E, "LAHORE", tn - 0.1, tSol - 0.2, { bg: "CUP_HOOK", src: "REAL PAGE · EXPRESS TRIBUNE · 18 JUN 2025 · LAHORE",
    sweeps: [["y2021", at("T01", "گیارہ")], ["y2024", at("T01", "اور دو ہزار چوبیس") + 0.2]] });
  // one chart card: four years, the counter lands on 16,000+ with the word; the caveat is part of the card
  const gC = K.back(E, "CUP_CM0", tSol - 0.2, T1end, { blur: 18, br: 0.3, sfx: "swipe" });
  const panel = div(gC, "ev", "left:550px;top:-40px;width:820px;height:900px;opacity:0");
  const bars = div(panel, "bars", "left:119px;top:430px;height:390px");
  const DATA = [["2021", 11], ["2022", 13], ["2023", 14], ["2024", 16]];
  const Bs = DATA.map(([y, v], i) => { const b = div(bars, "bar" + (i === 3 ? " hot" : ""), "height:390px"); const bv = div(b, "bv", "opacity:0", `${v},000+`); const bf = div(b, "bf", `height:${v * 18.5}px`); div(b, "by", "", y); return { bv, bf }; });
  Bs.forEach(({ bf }) => tl.set(bf, { scaleY: 0.02 }, 0));
  tl.fromTo(panel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: E.EZ }, tSol - 0.15); E.txt(tSol - 0.15, T1end + 0.5, "chart card"); E.appear(tSol - 0.15, "chart");
  [0, 1, 2].forEach((i) => { const t = tSol - 0.05 + i * 0.12; tl.fromTo(Bs[i].bf, { scaleY: 0.02 }, { scaleY: 1, duration: 0.5, ease: "power3.out" }, t); tl.fromTo(Bs[i].bv, { opacity: 0 }, { opacity: 1, duration: 0.3 }, t + 0.35); sfx(t, "tick", { g: 0.16 }); });
  tl.fromTo(Bs[3].bf, { scaleY: 0.02 }, { scaleY: 1, duration: tLand - tSol, ease: "expo.out" }, tSol); tl.fromTo(Bs[3].bv, { opacity: 0 }, { opacity: 1, duration: 0.3 }, tLand - 0.2);
  const num = div(panel, "ev-num", "position:absolute;left:410px;top:206px", `<span class="cv">0</span><span class="plus">+</span>`); gsap.set(num, { xPercent: -50, yPercent: -50 });
  E.count(num.querySelector(".cv"), tSol, tLand, 0, 16000); sfx(tSol, "ticks", { g: 0.22, d: tLand - tSol }); sfx(tLand, "impact", { g: 0.34 });
  const cv = div(panel, "caveat", "left:410px;top:850px", `ایک شہر کا ریکارڈ<span class="sep">•</span>قومی شرح نہیں`); U(cv); gsap.set(cv, { xPercent: -50, yPercent: -50 });
  tl.to(panel, { scale: 1.04, duration: T1end - tLand, ease: "none", transformOrigin: "50% 50%" }, tLand);

  // ---------------- T02 · no national record: the register opens on blank pages; one city lights ----------------
  const t2b = at("T02", "اور خلع کا مطلب");
  const gB = K.back(E, "CUP_HOOK", T1end - 0.05, t2b - 0.1, { blur: 14, br: 0.34 });
  const book = E.svg(gB, 1920, 1080, `<g class="bk">
      <path d="M560 250 Q760 222 958 262 L958 660 Q760 624 560 650 Z" fill="#efe6d4" stroke="#b8a888" stroke-width="3"/>
      <path d="M1360 250 Q1160 222 962 262 L962 660 Q1160 624 1360 650 Z" fill="#f4ecdd" stroke="#b8a888" stroke-width="3"/>
      <g class="lnL" stroke="#b9ad97" stroke-width="5" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M610 ${312 + i * 46} L${900 - (i % 3) * 40} ${318 + i * 46}"/>`).join("")}</g>
      <g class="lnR" stroke="#b9ad97" stroke-width="5" stroke-linecap="round">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M1020 ${318 + i * 46} L${1310 - (i % 2) * 50} ${312 + i * 46}"/>`).join("")}</g>
      <g class="flip"><path d="M1360 250 Q1160 222 962 262 L962 660 Q1160 624 1360 650 Z" fill="#fbf6ec" stroke="#b8a888" stroke-width="3"/></g>
      <text class="qm" x="1160" y="560" text-anchor="middle" font-family="InterV" font-weight="900" font-size="260" fill="#FFB547" opacity="0">?</text>
      <rect x="954" y="250" width="12" height="414" rx="6" fill="#8a6a3e"/></g>
    <g class="pin" opacity="0"><circle class="halo" cx="1500" cy="430" r="26" fill="none" stroke="#C8FF4D" stroke-width="4"/>
      <path d="M1500 470 C1470 430 1460 410 1460 392 A40 40 0 1 1 1540 392 C1540 410 1530 430 1500 470 Z" fill="#C8FF4D"/><circle cx="1500" cy="392" r="15" fill="#0B0C10"/></g>`, "left:0;top:0");
  const bk = book.querySelector(".bk"), flip = book.querySelector(".flip"), qm = book.querySelector(".qm"), pin = book.querySelector(".pin"), halo = book.querySelector(".halo");
  tl.fromTo(bk, { opacity: 0, y: 60, scale: 0.9, svgOrigin: "960 450" }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: E.EZ }, T1end);
  ["پاکستان", "طلاق", "خلع"].forEach((w, i) => { const t = at("T02", w); tl.fromTo(flip, { scaleX: 1, svgOrigin: "960 450" }, { scaleX: -1, duration: 0.55, ease: "power2.inOut", immediateRender: false }, t); sfx(t, "paper", { g: 0.16 }); });
  const tNat = at("T02", "نیشنل"); tl.to(book.querySelector(".lnR"), { opacity: 0, duration: 0.5 }, tNat - 0.3); tl.to(book.querySelector(".lnL"), { opacity: 0.25, duration: 0.5 }, tNat - 0.3);
  tl.fromTo(qm, { opacity: 0, scale: 0.6, svgOrigin: "1160 480" }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.8)" }, tNat); E.appear(tNat, "qm");
  E.ur(gB, "کوئی قومی ریکارڈ نہیں", 960, 160, at("T02", "قومی"), at("T02", "ایک شہر") - 0.4, { color: COL.amber, size: 52 });
  const tCity = at("T02", "ایک شہر");
  tl.to(bk, { x: -220, scale: 0.78, svgOrigin: "960 450", opacity: 0.6, duration: 0.8, ease: "power2.inOut" }, tCity - 0.3);
  tl.fromTo(pin, { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.6, ease: "bounce.out" }, tCity); sfx(tCity, "pin", { g: 0.22 });
  tl.fromTo(halo, { attr: { r: 26 }, opacity: 0.9 }, { attr: { r: 120 }, opacity: 0, duration: 1.3, repeat: 1, ease: "power1.out" }, tCity + 0.4);
  E.ur(gB, "لاہور • ایک شہر", 1500, 250, tCity + 0.2, null, { color: COL.lime, size: 48 });
  tl.to(book, { scale: 1.05, duration: t2b - T1end, ease: "none", transformOrigin: "50% 45%" }, T1end);
  // khula is not blame: one card, then the study (real page) swept on "aakhri rasta" and "nakaam"
  const tL = at("T02", "لاہور میں");
  const gK = K.over(E, "V_WED_C", t2b - 0.1, tL - 0.1, { dim: 0.52 });
  E.card(gK, `<div class="u" style="font-size:66px">خلع کا مطلب: غلطی بیوی کی نہیں</div><div class="k">KHULA IS NOT A VERDICT ON THE WIFE</div>`, 960, 440, t2b + 0.1, null, { color: COL.blue });
  K.ev(E, "P3", tL - 0.1, b2.t1, { bg: "CUP_RECAP", src: "REAL PAGE · PAKISTAN SOCIAL SCIENCES REVIEW · IKRAM, USMAN &amp; SOHAIL 2025",
    sweeps: [["resort", at("T02", "آخری راستہ")], ["untenable", at("T02", "ناکام")]] });

  // ---------------- T03 · back home: real family, the test, the room, the closest relationship ----------------
  const tTest = at("T03", "ایک چھوٹا سا"), tMar = at("T03", "اگر آپ شادی"), tNo = at("T03", "اگر نہیں");
  K.vid(E, "V_FAM_A", b2.t1 - 0.1, tTest - 0.1);
  const g3 = K.over(E, "CUP_CM0", tTest - 0.1, tMar - 0.1, { dim: 0.55 });
  const dots = div(g3, "dots", "left:960px;top:640px"); gsap.set(dots, { xPercent: -50 });
  const ds = [0, 1, 2].map(() => div(dots, "", "", ""));
  const tq = at("T03", "تین سوال");
  ds.forEach((d, i) => tl.fromTo(d, { scale: 0.4, opacity: 0.3 }, { scale: 1, opacity: 1, backgroundColor: "#C8FF4D", borderColor: "#C8FF4D", duration: 0.4, ease: "back.out(2)" }, tq + i * 0.14));
  sfx(tq, "pops", { g: 0.14 }); E.appear(tq, "dots");
  K.head(E, g3, "A SMALL TEST", 960, 420, 104, tTest, at("T03", "جواب صرف") - 0.45, { times: [at("T03", "ایک چھوٹا"), at("T03", "چھوٹا"), at("T03", "ٹیسٹ")], hot: [2] });
  E.ur(g3, "جواب صرف آپ کے ذہن میں", 960, 420, at("T03", "جواب صرف"), null, { color: "#F5F5F2", size: 56 });
  K.take(E, "RM_HOME", tMar - 0.1, tNo - 0.1, { kb: [1, 1.03] });
  const tQ1 = at("T04", "لڑائی میں");
  K.vid(E, "V_HANDS_A", tNo - 0.1, tQ1 - 0.35);

  // ---------------- T04 · three questions, each alone over a moving picture, held through its digest pause ----------------
  const BGQ = ["CUP_CM1", "RM_PHONE", "V_FAM_B"];
  let qStart = tQ1 - 0.35;
  const qa = (k, label, text, first, hot) => { const p0 = pause("T04", "digest", k); const sh = K.over(E, BGQ[k - 1], qStart, p0.b, { dim: 0.58, fo: 0.35, sfx: "rise" });
    const words = text.split(/\s+/); const times = words.map((w, i) => { try { return at("T04", w.replace(/[،؟…:]/g, "")); } catch (e) { return first + i * 0.18; } }).map((t, i, a) => Math.max(t, i ? a[i - 1] : 0));
    K.question(E, sh, label, text, first, p0.b - 0.1, times, hot); qStart = p0.b; return sh; };
  qa(1, "QUESTION 1", "لڑائی میں پہلے کون جیتتا ہے… انا، یا رشتہ؟", tQ1, [5, 7]);
  qa(2, "QUESTION 2", "کیا موبائل، ہماری بات چیت سے زیادہ وقت لے لیتا ہے؟", at("T04", "کیا موبائل"), [1]);
  qa(3, "QUESTION 3", "کیا گھر والوں کی بات… ہم دونوں کے درمیان آ جاتی ہے؟", at("T04", "کیا گھر والوں"), [1, 2]);
  const tSc = at("T04", "اب اِن تینوں"), tNum = at("T04", "نمبر دیجیے");
  const g4a = K.over(E, "RM_WARM", qStart, tNum - 0.1, { dim: 0.55 });
  K.head(E, g4a, "3 QUESTIONS · 1 SCORE", 960, 470, 92, tSc, null, { stagger: 0.16, hot: [3, 4] });
  const g4 = K.over(E, "CUP_CM6", tNum - 0.1, b4.t1 + 0.1, { dim: 0.55 });
  const pill = div(g4, "score", "position:absolute;left:960px;top:470px;opacity:0;transform-origin:50% 50%", `<span class="blank">__</span><span class="slash">/</span><span class="ten">10</span>`); gsap.set(pill, { xPercent: -50, yPercent: -50, scale: 1.6 });
  tl.fromTo(pill, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1.6, duration: 0.6, ease: "back.out(2.4)" }, tNum); sfx(tNum, "pop", { g: 0.2 }); E.txt(tNum, g4.t1 + 0.5, "score pill"); E.appear(tNum, "pill");
  tl.fromTo(pill, { scale: 1.6 }, { scale: 1.75, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut" }, at("T04", "یاد رکھیے"));
  const loop = E.svg(g4, 1920, 1080, `<path class="lp" d="M1230 470 A270 150 0 1 1 1180 380" fill="none" stroke="#FFB547" stroke-width="7" stroke-linecap="round"/><path class="ah" d="M1162 352 L1196 380 L1160 404" fill="none" stroke="#FFB547" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`, "left:0;top:0");
  const tAg = at("T04", "دوبارہ"); E.draw(tAg - 0.6, loop.querySelector(".lp"), 1.1, "power2.inOut"); tl.to(loop.querySelector(".ah"), { opacity: 1, duration: 0.2 }, tAg + 0.45); sfx(tAg, "whoosh", { g: 0.14 });

  // ---------------- T05 · no blame; five pressures, three habits; the red line over real footage ----------------
  const b5 = blk("T05"), tShart = at("T05", "بس ایک شرط"), tP = at("T05", "پانچ دباؤ"), tA = at("T05", "تین عادتیں");
  const g5 = K.back(E, "CUP_CM1", b4.t1 + 0.1, tP - 0.25, { blur: 12, br: 0.36 });
  const chips = div(g5, "", "position:absolute;left:960px;top:440px;display:flex;gap:40px;opacity:0"); gsap.set(chips, { xPercent: -50, yPercent: -50 });
  [["مذہبی فیصلہ", "مذہبی"], ["گوسپ", "گوسپ"], ["الزام", "الزام"]].forEach(([w, key]) => { const c = div(chips, "xchip", "position:relative;left:auto;top:auto", `${w}<span class="x"></span>`); U(c);
    const t = at("T05", key); tl.fromTo(c, { opacity: 0.25, y: 14 }, { opacity: 1, y: 0, duration: 0.3 }, t - 0.2); tl.fromTo(c.querySelector(".x"), { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, t + 0.25); tl.to(c, { opacity: 0.4, duration: 0.4 }, t + 0.7); sfx(t + 0.25, "swipe", { g: 0.1 }); });
  tl.to(chips, { opacity: 1, duration: 0.4 }, at("T05", "الزام") - 0.5); E.txt(at("T05", "الزام") - 0.5, g5.t1 + 0.5, "no-blame row"); E.appear(at("T05", "الزام") - 0.5, "chips");
  const g5b = K.back(E, "CUP_RECAP", tP - 0.25, tShart - 0.1, { blur: 12, br: 0.32 });
  const cr = K.cracks(E, g5b, 560, 300, 800, 380);
  [0, 1, 2, 3, 4].forEach((i) => cr.crack(i, tP + i * 0.14, 0.45));
  K.head(E, g5b, "FIVE PRESSURES", 960, 790, 60, tP, tA - 0.4, { color: "#e9dcc8" });
  [1, 2, 3].forEach((i, k) => cr.gold(i, tA + k * 0.18, 0.8));
  K.head(E, g5b, "THREE HABITS", 960, 790, 60, tA, null, { color: COL.gold });
  // the red line: cold real footage (alone among people), the card on top; the music leaves
  const rs = pause("T05", "reset"), tMar5 = at("T05", "جہاں مار"), tH = at("T05", "حفاظت");
  const cold = "saturate(.55) brightness(.78) contrast(1.05)";
  K.vid(E, "V_ALONE_A", tShart - 0.1, tShart - 0.1 + 7.9, { dim: 0.5, grade: cold, kb: [1.04, 1.1] });
  K.vid(E, "V_ALONE_B", tShart - 0.1 + 7.9, rs.a, { dim: 0.5, grade: cold, kb: [1.06, 1.12] });
  const rc = div(E.root, "redcard", "left:960px;top:440px;opacity:0", `<div class="u en">SAFETY FIRST</div><div class="s">مار پیٹ • دھمکی • قید جیسا کنٹرول</div>`); U(rc); gsap.set(rc, { xPercent: -50, yPercent: -50 });
  tl.fromTo(rc, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6, ease: E.EZ }, tMar5); tl.to(rc, { opacity: 0, duration: 0.4 }, rs.a);
  tl.fromTo(rc.querySelector(".u"), { color: "#ffffff" }, { color: "#FF6B6B", duration: 0.4 }, tH); E.txt(tMar5, rs.a + 0.4, "redcard"); E.appear(tMar5, "redcard");
  sfx(tShart, "music_out", { g: 0 }); sfx(tH, "thud", { g: 0.24 });
  E.reset(rs.a, DUR, "CUP_R0", "EGO VS LOVE", null);
}
