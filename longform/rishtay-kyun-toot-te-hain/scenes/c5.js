/* Ch.5 · Bachao Kaise (T22–T26), stage 3: every habit opens on its gold seam joining (G1, G2, G3); real footage and
 * rendered rooms under the habits; the law on its real page; 55 couples count up over real footage, then the real page;
 * the red line over a dark room, then the safety card (no cup, no music) building row by row. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b22 = blk("T22"), b23 = blk("T23"), b24 = blk("T24"), b25 = blk("T25");
  // a habit card on top of its gold-seam take and the beat after it (one element)
  const habit = (n, t, t0, t1, extra) => { const c = div(E.root, "habit", `left:960px;top:420px;opacity:0`, `<div class="n en">${n}</div><div class="t en">${t}</div>${extra || ""}`); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, t0); tl.to(c, { opacity: 0, y: -20, duration: 0.35 }, t1);
    E.txt(t0, t1 + 0.35, "habit:" + t); E.appear(t0, "habit"); sfx(t0, "shimmer", { g: 0.26 }); return c; };

  // T22 · a crack means attention; three habits; habit 1 (G1), ten minutes; no reply; the mirror line; swap turns
  const tThree = at("T22", "تین عادتیں"), tH1 = at("T22", "پہلی عادت"), tNo = at("T22", "نہ جواب"), tEnd = at("T22", "بس آخر"), tSwap = at("T22", "پھر باری");
  const c0 = K.take(E, "CUP_CM4", 0, tThree - 0.1, { sfx: false });
  const k1 = E.kin(c0, "رشتہ ختم؟", 960, 300, 120, at("T22", "رشتہ ختم"), at("T22", "دراڑ", 2) - 0.3, { stagger: 0.16 });
  const st = div(k1, "", "position:absolute;left:-4%;top:52%;width:108%;height:8px;border-radius:4px;background:#FF6B6B;transform-origin:100% 50%");
  tl.fromTo(st, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, at("T22", "نہیں")); sfx(at("T22", "نہیں"), "swipe", { g: 0.14 });
  E.kin(c0, "دھیان چاہیے", 960, 300, 120, at("T22", "دھیان"), null, { stagger: 0.16, color: COL.gold });
  const g3 = K.back(E, "CUP_CM5", tThree - 0.1, tH1 - 0.1, { blur: 10, br: 0.36 });
  const cr = K.cracks(E, g3, 560, 300, 800, 380); [0, 1, 2, 3, 4].forEach((i) => tl.set(cr.ck[i], { strokeDashoffset: 0, opacity: 0.35 }, 0));
  [1, 2, 3].forEach((i, k) => cr.gold(i, tThree + k * 0.2, 0.8));
  K.head(E, g3, "THREE HABITS · SMALL, DAILY", 960, 790, 64, tThree, null, { stagger: 0.12, color: COL.gold });
  K.take(E, "CUP_G1", tH1 - 0.1, tH1 + 1.9, { sfx: "shimmer" });
  const gT = K.back(E, "V_TALK_W", tH1 + 1.9, tNo - 0.1, { blur: 10, br: 0.34 });
  const h1 = habit("HABIT 1", "LISTEN, DON'T INTERRUPT", tH1, tNo - 0.3, `<div class="clk" style="font-family:InterV;font-weight:900;font-size:96px;color:#C8FF4D;margin-top:-10px;opacity:0">10:00</div>`);
  const tTen = at("T22", "دس منٹ"); tl.to(h1.querySelector(".clk"), { opacity: 1, duration: 0.3 }, tTen);
  E.count(h1.querySelector(".clk"), tTen + 0.3, tNo - 0.5, 600, 0, (v) => `${Math.floor(v / 60)}:${String(Math.floor(v % 60)).padStart(2, "0")}`, "none"); sfx(tTen, "tickloop", { g: 0.08, d: tNo - tTen - 0.5 });
  const vH = K.vid(E, "V_TALK_H2", tNo - 0.1, tEnd - 0.1, { dim: 0.32 });
  const nw = ["نہ", "جواب", "•", "نہ", "صفائی", "•", "نہ", "”لیکن…“"]; const nt = [at("T22", "نہ جواب"), at("T22", "جواب"), at("T22", "نہ صفائی") - 0.1, at("T22", "نہ صفائی"), at("T22", "صفائی"), at("T22", "نہ لیکن") - 0.1, at("T22", "نہ لیکن"), at("T22", "لیکن", 2)];
  E.kin(vH, nw.join(" "), 960, 320, 92, nt[0], null, { times: nt, hot: [1, 4, 7], hotColor: COL.red });
  const vHE = K.vid(E, "V_HANDS_E", tEnd - 0.1, tSwap - 0.1, { dim: 0.34 });
  const tSay = at("T22", "تم کہہ");
  const qm = div(vHE, "qcard warm", "left:960px;top:380px;width:1000px;opacity:0", `<div class="l">بس آخر میں</div><div class="q">”تم کہہ رہے ہو کہ تمہیں اکیلا محسوس ہوا۔ میں نے ٹھیک سمجھا؟“</div>`); U(qm); gsap.set(qm, { xPercent: -50, yPercent: -50 });
  tl.fromTo(qm, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, tEnd); E.txt(tEnd, vHE.t1 + 0.5, "mirror line"); E.appear(tEnd, "quote"); sfx(tEnd, "card", { g: 0.2 });
  const gW = K.back(E, "CUP_CM5", tSwap - 0.1, b22.t1, { blur: 10, br: 0.36 });
  const sw = E.svg(gW, 1920, 1080, `<g class="sA"><circle cx="0" cy="0" r="110" fill="#7CC4FF"/><path d="M-40 -10 Q0 40 40 -10" fill="none" stroke="#0B0C10" stroke-width="12" stroke-linecap="round"/></g>
    <g class="sB"><circle cx="0" cy="0" r="110" fill="#FF7AC6"/><path d="M-20 -50 C40 -60 50 20 0 30 C-10 32 -14 46 -26 50" fill="none" stroke="#0B0C10" stroke-width="12" stroke-linecap="round"/></g>`, "left:0;top:0");
  const sA = sw.querySelector(".sA"), sB = sw.querySelector(".sB");
  tl.set(sA, { x: 660, y: 440 }, 0); tl.set(sB, { x: 1260, y: 440 }, 0); tl.fromTo([sA, sB], { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, tSwap - 0.05); E.appear(tSwap, "swap");
  const tBadal = at("T22", "بدل"); tl.to(sA, { x: 1260, y: 440, duration: 0.9, ease: "power2.inOut" }, tBadal); tl.to(sB, { x: 660, duration: 0.9, ease: "power2.inOut" }, tBadal);
  tl.to(sA, { y: 330, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, tBadal); tl.to(sB, { y: 550, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, tBadal); sfx(tBadal, "whoosh", { g: 0.16 });

  // T23 · hard to do; habit 2 (G2); blame -> defence; feeling; "sorry"
  const tH2 = at("T23", "دوسری عادت"), tLast = at("T23", "کل رات"), tAns = at("T23", "اس کا جواب");
  const vW3 = K.vid(E, "V_TALK_W3", b22.t1 - 0.05, tH2 - 0.1, { dim: 0.3 });
  E.kin(vW3, "سننے میں آسان… کرنے میں مشکل", 960, 300, 92, at("T23", "سننے"), null, { stagger: 0.16, hot: [4], hotColor: COL.amber });
  K.take(E, "CUP_G2", tH2 - 0.1, tH2 + 1.9, { sfx: "shimmer" });
  const tBl = at("T23", "تم کبھی");
  const gB = K.back(E, "RM_PHONE", tH2 + 1.9, tLast - 0.1, { blur: 10, br: 0.34 });
  habit("HABIT 2", "“I FELT…”, NOT BLAME", tH2, tBl - 0.35);
  const R = div(gB, "qcard red", "left:960px;top:400px;width:900px;opacity:0", `<div class="l">الزام</div><div class="q">”تم کبھی وقت نہیں دیتے۔“</div>`); U(R); gsap.set(R, { xPercent: -50, yPercent: -50 });
  tl.fromTo(R, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: E.EZ }, tBl); E.txt(tBl, gB.t1 + 0.5, "blame"); E.appear(tBl, "blame"); sfx(tBl, "thud", { g: 0.22 });
  const sh = E.svg(gB, 1920, 1080, `<path class="shd" d="M1400 560 L1480 530 L1560 560 L1560 640 Q1560 720 1480 760 Q1400 720 1400 640 Z" fill="rgba(124,196,255,.85)" stroke="#F5F5F2" stroke-width="6" opacity="0"/>`, "left:0;top:0");
  const tDef = at("T23", "دفاع"); tl.fromTo(sh.querySelector(".shd"), { opacity: 0, scale: 0.4, svgOrigin: "1480 640" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2.2)" }, tDef); tl.to(R, { x: -160, duration: 0.4, ease: "power2.out" }, tDef); sfx(tDef, "clank", { g: 0.18 }); E.appear(tDef, "shield");
  const rP = K.take(E, "RM_PHONE", tLast - 0.1, tAns - 0.1, {});
  const Wm = div(rP, "qcard warm", "left:960px;top:330px;width:980px;opacity:0", `<div class="l">احساس</div><div class="q">”کل رات جب تم فون پر تھے، مجھے اکیلا لگا۔“</div>`); U(Wm); gsap.set(Wm, { xPercent: -50, yPercent: -50 });
  tl.fromTo(Wm, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: E.EZ }, tLast); E.txt(tLast, rP.t1 + 0.5, "feeling"); E.appear(tLast, "feeling"); sfx(tLast, "card", { g: 0.2 });
  const rW = K.take(E, "RM_WARM", tAns - 0.1, b23.t1, {});
  E.kin(rW, "لیم ایکسکیوزز ✕", 960, 300, 84, at("T23", "لیم"), at("T23", "اس کا جواب", 2) - 0.3, { color: "#9A9DA6" });
  E.kin(rW, "”سوری“", 960, 300, 170, at("T23", "سوری"), null, { color: COL.gold }); sfx(at("T23", "سوری"), "shimmer", { g: 0.28 });

  // T24 · the three minutes again on the warm cup; habit 3 (G3); the third way (mediator)
  const tH3 = at("T24", "تیسری عادت"), tTwoP = at("T24", "دو لوگوں"), tThird = at("T24", "تیسرا راستہ"), tSides = at("T24", "دونوں طرف"), tDec = at("T24", "فیصلہ");
  const tSoft = at("T24", "اور مجھے");
  const c5 = K.take(E, "CUP_CM5", b23.t1 - 0.05, tSoft + 1.6, {});
  K.timer(E, c5, 960, 400, 150, at("T24", "تین منٹ"), at("T24", "اور مجھے") - 0.3, "پہلے 3 منٹ", 180, 0, COL.lime);
  const c6 = K.take(E, "CUP_CM6", tSoft + 1.6, tH3 - 0.1, {});
  E.kin(c6, "نرم شروعات", 960, 330, 130, at("T24", "نرم"), null, { stagger: 0.2, color: COL.gold });
  K.take(E, "CUP_G3", tH3 - 0.1, tH3 + 1.9, { sfx: "shimmer" });
  const gMd = K.back(E, "V_TALK_W", tH3 + 1.9, b24.t1, { blur: 12, br: 0.32 });
  habit("HABIT 3", "THE SULAH MINDSET", tH3, tThird - 0.3);
  const md = E.svg(gMd, 1920, 1080, `<path class="l1" d="M620 520 L960 420" stroke="rgba(245,245,242,.5)" stroke-width="6"/><path class="l2" d="M1300 520 L960 420" stroke="rgba(245,245,242,.5)" stroke-width="6"/>
    <circle class="a" cx="620" cy="560" r="90" fill="#7CC4FF"/><circle class="b" cx="1300" cy="560" r="90" fill="#FF7AC6"/>
    <g class="c"><circle cx="960" cy="400" r="110" fill="#E9B44C"/><path d="M930 360 C990 350 1000 420 955 430 C945 432 942 448 930 452" fill="none" stroke="#0B0C10" stroke-width="12" stroke-linecap="round"/></g>`, "left:0;top:0");
  tl.fromTo([md.querySelector(".a"), md.querySelector(".b")], { opacity: 0, scale: 0, svgOrigin: "960 560" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.12 }, Math.max(tTwoP, gMd.t0 + 0.2)); E.appear(Math.max(tTwoP, gMd.t0 + 0.2), "nodes");
  tl.fromTo(md.querySelector(".c"), { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.55, ease: "back.out(1.8)" }, tThird); sfx(tThird, "pop", { g: 0.18 });
  E.draw(tThird + 0.3, md.querySelector(".l1"), 0.5); E.draw(tThird + 0.4, md.querySelector(".l2"), 0.5);
  E.ur(gMd, "سمجھدار انسان • یا ٹرینڈ کاؤنسلر", 960, 770, tSides, tDec - 0.35, { color: "#F5F5F2", size: 48 });
  E.ur(gMd, "فیصلہ سنانے نہیں… سننے", 960, 770, tDec, null, { color: COL.gold, size: 52 });
  tl.to(md.querySelector(".c circle"), { attr: { r: 130 }, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, at("T24", "سننے آئے"));

  // T25 · the law makes room (real statute page); family court; 55 couples over real footage, then the real page
  const tNotice = at("T25", "طلاق کا نوٹس"), tFC = at("T25", "فیملی کورٹ"), tPaper = at("T25", "اور یہ صرف");
  const t55 = at("T25", "ففٹی فائیو"), l55 = at("T25", "ففٹی فائیو", 1, "e");
  const gLw = K.over(E, "CUP_CM6", b24.t1 - 0.05, tNotice - 0.1, { dim: 0.55 });
  E.kin(gLw, "قانون خود صلح کا وقت دیتا ہے", 960, 420, 92, at("T25", "فیملی قانون"), null, { stagger: 0.14, hot: [2, 3], hotColor: COL.gold });
  K.ev(E, "P10", tNotice - 0.1, tFC - 0.1, { bg: "CUP_HOOK", src: "REAL PAGE · LAW &amp; JUSTICE COMMISSION OF PAKISTAN · REPORT 74 · MFLO 1961 s.7",
    sweeps: [["arb", at("T25", "ثالثی")], ["ninety", at("T25", "نائنٹی")]] });
  const gFC = K.back(E, "V_TALK_H", tFC - 0.1, tPaper - 0.1, { blur: 12, br: 0.32 });
  E.card(gFC, `<div class="u" style="font-size:52px;color:#9A9DA6">فیملی کورٹ میں بھی</div><div class="u" style="font-size:64px;margin-top:-22px">فیصلے سے پہلے: صلح کی کوشش</div>`, 960, 430, tFC, null, { color: COL.lime });
  const vWd = K.vid(E, "V_WED_D", tPaper - 0.1, l55 + 0.6, { dim: 0.45 });
  const c55 = E.card(vWd, `<div class="big" style="font-size:220px;color:#C8FF4D"><span class="cv">0</span></div><div class="u" style="font-size:50px">جوڑوں کی صلح</div><div class="k">RAWALPINDI COURTS · JAN–MAR 2025</div>`, 960, 420, at("T25", "راولپنڈی"), null, { color: COL.lime });
  E.count(c55.querySelector(".cv"), t55, l55, 0, 55); sfx(t55, "ticks", { g: 0.2, d: l55 - t55 }); sfx(l55, "impact", { g: 0.26 });
  K.ev(E, "RWP_SULAH", l55 + 0.6, b25.t1, { bg: "CUP_CM6", src: "REAL PAGE · EXPRESS TRIBUNE · 5 APR 2025 · RAWALPINDI", sweeps: [["s55", l55 + 0.7, 0.7]] });

  // T26 · the red line in full over a dark room; then the safety card (no cup, no music), built row by row
  sfx(b25.t1, "music_out", { g: 0 });
  const tSafe = at("T26", "دونوں محفوظ"), tMar = at("T26", "جہاں مار"), tBar = at("T26", "وہاں"), tFirst = at("T26", "وہاں پہلے"), rs = pause("T26", "reset");
  const cold = "saturate(.5) brightness(.75) contrast(1.05)";
  const vC = K.vid(E, "V_TALK_W3", b25.t1 - 0.05, tMar - 0.1, { dim: 0.45, grade: cold, sfx: "swipe" });
  K.head(E, vC, "THE CONDITION", 960, 300, 110, at("T26", "وہ شرط"), tSafe - 0.4, { color: COL.red });
  E.kin(vC, "دونوں محفوظ ہوں • دونوں چاہتے ہوں", 960, 300, 84, tSafe, null, { stagger: 0.12, hot: [1, 5], hotColor: COL.lime });
  const gD = K.back(E, "RM_QUIET", tMar - 0.1, tFirst - 0.1, { blur: 16, br: 0.24, fo: 0.4 });
  const dl = div(gD, "dcard", "left:960px;top:420px;opacity:0;--ac:#FF6B6B", [["مار پیٹ", "مار"], ["دھمکی", "دھمکی"], ["پیسوں، فون یا باہر جانے پر پہرا", "پیسوں"]].map(([w], i) => `<div class="u d${i}" style="font-size:62px;color:#6B6F7A;text-align:center">${w}</div>`).join(""));
  U(dl); gsap.set(dl, { xPercent: -50, yPercent: -50 });
  tl.fromTo(dl, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: E.EZ }, tMar - 0.05); tl.to(dl, { opacity: 0, duration: 0.35 }, tBar - 0.3); E.txt(tMar - 0.05, tBar + 0.05, "danger list"); E.appear(tMar - 0.05, "danger");
  [["مار", 0], ["دھمکی", 1], ["پیسوں", 2]].forEach(([k, i]) => { const t = at("T26", k); tl.to(dl.querySelector(".d" + i), { color: "#FF6B6B", duration: 0.3 }, t); sfx(t, "thud", { g: 0.14 }); });
  const nb = div(gD, "dcard", "left:960px;top:420px;opacity:0;--ac:#FF6B6B;text-align:center", `<div class="u" style="font-size:66px;color:#9A9DA6;position:relative">”تھوڑا اور برداشت کر لو“<span class="sk" style="position:absolute;left:-2%;top:52%;width:104%;height:8px;border-radius:4px;background:#FF6B6B;transform-origin:100% 50%;transform:scaleX(0)"></span></div><div class="u nh" style="font-size:66px;color:#FF6B6B;margin-top:-20px;opacity:0">کوئی حل نہیں</div>`);
  U(nb); gsap.set(nb, { xPercent: -50, yPercent: -50 });
  const tTh = at("T26", "تھوڑا"), tHal = at("T26", "کوئی حل");
  tl.fromTo(nb, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: E.EZ }, tTh); E.txt(tTh, gD.t1 + 0.5, "not a solution"); E.appear(tTh, "not a solution");
  tl.to(nb.querySelector(".sk"), { scaleX: 1, duration: 0.35, ease: "power2.out" }, tHal); tl.to(nb.querySelector(".nh"), { opacity: 1, duration: 0.35 }, tHal); sfx(tHal, "swipe", { g: 0.16 });
  const g8 = E.gshot(tFirst - 0.1, rs.a, "safety", { fi: 0.6 });
  const sc = div(g8, "safe", "left:960px;top:430px;opacity:0", `<div class="h en">SAFETY FIRST</div><div class="row"><div class="r15"><div class="num">15</div><div class="lab">پولیس</div></div><div class="r1099"><div class="num"><span>1</span><span>0</span><span>9</span><span>9</span></div><div class="lab">مفت قانونی مشورہ<br>منسٹری آف ہیومن رائٹس</div></div></div><div class="ft" style="font-family:Nastaliq;font-weight:700;font-size:34px;line-height:2.4;color:#9A9DA6;text-align:center;opacity:0">یہ ویڈیو کسی کو غیر محفوظ جگہ پر رُکنے کو نہیں کہتی</div>`); U(sc); gsap.set(sc, { xPercent: -50, yPercent: -50 });
  tl.fromTo(sc, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.7, ease: E.EZ }, tFirst);
  tl.to(sc, { scale: 1.04, duration: rs.a - tFirst - 0.7, ease: "none" }, tFirst + 0.7);
  tl.set([sc.querySelector(".r15"), sc.querySelector(".r1099")], { opacity: 0 }, 0);
  tl.to(sc.querySelector(".r15"), { opacity: 1, duration: 0.4 }, at("T26", "پولیس")); sfx(at("T26", "پولیس"), "pop", { g: 0.14 });
  tl.to(sc.querySelector(".r1099"), { opacity: 1, duration: 0.4 }, at("T26", "منسٹری"));
  const dg = sc.querySelectorAll(".r1099 .num span"); tl.set(dg, { opacity: 0.18 }, 0);
  [at("T26", "ایک"), at("T26", "صفر"), at("T26", "نو"), at("T26", "نو", 2)].forEach((t, i) => { tl.to(dg[i], { opacity: 1, duration: 0.25 }, t); sfx(t, "tick", { g: 0.14 }); });
  tl.to(sc.querySelector(".ft"), { opacity: 1, duration: 0.5 }, at("T26", "یہ ویڈیو"));
  E.txt(tFirst, rs.a + 0.5, "safety card"); E.appear(tFirst, "safety");
  (window.__READ = window.__READ || []).push({ id: "safety", readable: +(rs.a - tFirst).toFixed(2) });
  E.reset(rs.a, DUR, "CUP_R5", "RECAP &amp; SULAH", null);
}
