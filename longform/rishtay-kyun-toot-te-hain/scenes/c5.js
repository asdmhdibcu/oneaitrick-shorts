/* Ch.5 · Bachao Kaise (T22–T26): three habits, each sealing cracks in gold; the law already makes room; the red line in
 * full (the safety card holds 8 s+, no cup, no music). */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  const b22 = blk("T22"), b23 = blk("T23"), b24 = blk("T24"), b25 = blk("T25"), b26 = blk("T26");
  const habit = (p, n, t, x, y, t0, t1) => { const c = div(p, "habit", `left:${x}px;top:${y}px;opacity:0`, `<div class="n">${n}</div><div class="t">${t}</div>`); U(c); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, scale: 0.8, rotationX: 40 }, { opacity: 1, scale: 1, rotationX: 0, duration: 0.8, ease: "back.out(1.5)" }, t0); if (t1 != null) tl.to(c, { opacity: 0, duration: 0.4 }, t1);
    E.txt(t0, t1 == null ? (p.t1 != null ? p.t1 + 0.5 : DUR) : t1 + 0.4, "habit:" + t); E.appear(t0, "habit"); sfx(t0, "shimmer", { g: 0.26 }); return c; };
  // T22 · a crack is not the end
  const g0 = E.gshot(0, at("T22", "پہلی عادت") - 0.1, "not the end", { enter: "zoom" });
  E.kin(g0, "کیا ہر دراڑ کا مطلب: رشتہ ختم؟", 960, 300, 72, at("T22", "تو کیا"), at("T22", "نہیں") - 0.05, {});
  const no = E.kin(g0, "نہیں", 960, 440, 170, at("T22", "نہیں"), null, { color: COL.lime, sfx: false }); sfx(at("T22", "نہیں"), "impact", { g: 0.26 });
  E.ur(g0, "دراڑ کا مطلب: دھیان چاہیے", 960, 705, at("T22", "دراڑ کا"), null, { color: COL.gold, size: 46, cls: "bare" });
  const dots = div(g0, "dots", "left:960px;top:790px"); gsap.set(dots, { xPercent: -50 });
  [0, 1, 2].forEach((i) => { const d = div(dots, "", "", ""); tl.fromTo(d, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, backgroundColor: "#E9B44C", borderColor: "#E9B44C", duration: 0.4, ease: "back.out(2)" }, at("T22", "تین عادتیں") + i * 0.15); });
  tl.to(no, { opacity: 0.35, duration: 0.6 }, at("T22", "دراڑ کا"));
  // habit 1: listen without interrupting, ten minutes
  const g1 = E.gshot(at("T22", "پہلی عادت") - 0.1, at("T22", "ایک بولتا") - 0.1, "habit1", { enter: "rise" });
  habit(g1, "پہلی عادت", "سننا، بنا ٹوکے", 640, 470, at("T22", "پہلی عادت"), null);
  KIT.timer(E, g1, 1440, 470, 170, at("T22", "دس منٹ") - 0.2, g1.t1 + 0.3, "دس منٹ", 600, 540, COL.gold);
  E.media(at("T22", "ایک بولتا") - 0.1, at("T22", "نہ جواب") - 0.1, "V_TALK", { tag: "ILLUSTRATIVE", kb: [1.0, 1.08] });
  const g1b = E.gshot(at("T22", "نہ جواب") - 0.1, at("T22", "پھر باری") - 0.1, "no reply", { enter: "push" });
  [["نہ جواب", 1440, "جواب"], ["نہ صفائی", 960, "صفائی"], ["نہ ”لیکن تم نے بھی تو…“", 400, "لیکن"]].forEach(([w, x, k]) => { const t = at("T22", k); const c = div(g1b, "xchip", `left:${x}px;top:230px;opacity:0;font-size:46px`, `${w}<span class="x"></span>`); U(c); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, t - 0.2); tl.fromTo(c.querySelector(".x"), { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, t + 0.3); E.txt(t - 0.2, g1b.t1, "chip"); E.appear(t - 0.2, "chip"); sfx(t + 0.3, "swipe", { g: 0.08 }); });
  E.kin(g1b, "”تمہیں اکیلا محسوس ہوا۔ میں نے ٹھیک سمجھا؟“", 960, 560, 66, at("T22", "تم کہہ"), null, { color: COL.lime, cls: "q" });
  const tSw = at("T22", "پھر باری") - 0.1, tG1 = Math.max(pause("T22", "land").a, tSw + 2.3);
  const g1c = E.gshot(tSw, tG1, "swap", { enter: "zoom" });
  const A = div(g1c, "who", "left:640px;top:450px;background:#C8FF4D;color:#0B0C10", "بولے"), B = div(g1c, "who", "left:1100px;top:450px;background:#7CC4FF;color:#0B0C10", "سنے"); U(A); U(B);
  tl.fromTo([A, B], { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(2)", stagger: 0.1 }, g1c.t0 + 0.1); E.txt(g1c.t0, g1c.t1, "who"); E.appear(g1c.t0 + 0.1, "who");
  tl.to(A, { x: 460, duration: 0.8, ease: "power2.inOut" }, at("T22", "باری")); tl.to(B, { x: -460, duration: 0.8, ease: "power2.inOut" }, at("T22", "باری")); sfx(at("T22", "باری"), "swipe", { g: 0.16 });
  E.media(tG1 - 0.05, Math.max(b22.t1, tG1 + 2.2), "CUP_G1", { kb: [1, 1], dim: 0, sfx: "shimmer" });
  // T23 · habit 2: "mujhe aisa laga" instead of blame
  const g2 = E.gshot(Math.max(b22.t1, tG1 + 2.2) - 0.05, at("T23", "دوسری عادت") - 0.1, "hard", { enter: "push" });
  E.kin(g2, "سننے میں آسان", 960, 360, 80, b22.t1 + 0.1, null, {});
  const hk = E.kin(g2, "کرنے میں… بہت، بہت مشکل", 960, 560, 92, at("T23", "کرنے"), null, { hot: [4], hotColor: COL.red });
  const g2b = E.gshot(at("T23", "دوسری عادت") - 0.1, at("T23", "”تم کبھی") - 0.1, "habit2", { enter: "rise" });
  habit(g2b, "دوسری عادت", "”مجھے ایسا لگا“", 960, 480, at("T23", "دوسری عادت"), null);
  const g2c = E.gshot(at("T23", "”تم کبھی") - 0.1, pause("T23", "land").a, "blame vs feeling", { enter: "zoom" });
  const R = div(g2c, "qcard red", "left:1440px;top:420px;opacity:0", `<div class="l">الزام</div><div class="q">”تم کبھی وقت نہیں دیتے۔“</div>`); U(R); gsap.set(R, { xPercent: -50, yPercent: -50 });
  const Wm = div(g2c, "qcard warm", "left:480px;top:420px;opacity:0", `<div class="l">احساس</div><div class="q">”کل رات… مجھے اکیلا لگا۔“</div>`); U(Wm); gsap.set(Wm, { xPercent: -50, yPercent: -50 });
  const tR = at("T23", "”تم کبھی"), tW = at("T23", "”کل رات");
  tl.fromTo(R, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.5, ease: E.EZ }, tR); E.txt(tR, g2c.t1, "blame"); E.appear(tR, "blame");
  const sh = E.svg(g2c, 1920, 1080, `<path d="M1440 700 l-60 24 v40 q0 46 60 70 q60 -24 60 -70 v-40 z" fill="none" stroke="#FF6B6B" stroke-width="8"/>`, "left:0;top:0");
  tl.fromTo(sh, { opacity: 0, scale: 0.6, transformOrigin: "1440px 760px" }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, at("T23", "دفاع")); sfx(at("T23", "دفاع"), "clank", { g: 0.14 });
  tl.to([R, sh], { opacity: 0.35, duration: 0.5 }, tW);
  tl.fromTo(Wm, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.5, ease: E.EZ }, tW); E.txt(tW, g2c.t1, "feeling"); E.appear(tW, "feeling");
  E.ur(g2c, "جواب: ”سوری“", 480, 720, at("T23", "”سوری“"), null, { color: COL.lime, size: 52 });
  E.media(pause("T23", "land").a - 0.05, b23.t1, "S_ROOM", { kb: [1.12, 1.16], pos: "70% 55%", dim: 0.1 });
  // T24 · the soft start, then habit 3: the sulah mindset
  const g3 = E.gshot(b23.t1 - 0.05, pause("T24", "land").a, "soft start", { enter: "zoom" });
  KIT.timer(E, g3, 960, 430, 190, b23.t1 + 0.1, pause("T24", "land").a, "تین منٹ والی اسٹڈی", 180, 120, COL.gold);
  E.ur(g3, "نرم شروعات", 960, 760, at("T24", "نرم"), null, { color: COL.gold, size: 52 });
  E.media(pause("T24", "land").a - 0.05, pause("T24", "land").b + 0.1, "CUP_G2", { kb: [1, 1], dim: 0, sfx: "shimmer" });
  const g4 = E.gshot(pause("T24", "land").b, b24.t1, "habit3", { enter: "rise" });
  habit(g4, "تیسری عادت", "صلح کا مائنڈسیٹ", 960, 230, at("T24", "تیسری عادت"), null);
  const nA = div(g4, "who", "left:560px;top:600px;background:rgba(124,196,255,.9);color:#0B0C10", "وہ"), nB = div(g4, "who", "left:1180px;top:600px;background:rgba(255,122,198,.9);color:#0B0C10", "وہ"), nC = div(g4, "who", "left:870px;top:440px;width:180px;background:#E9B44C;color:#0B0C10", "ثالث"); U(nA); U(nB); U(nC);
  tl.fromTo([nA, nB], { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(2)", stagger: 0.1 }, at("T24", "دو لوگوں")); E.txt(at("T24", "دو لوگوں"), g4.t1, "nodes"); E.appear(at("T24", "دو لوگوں"), "nodes");
  tl.fromTo(nC, { scale: 0, y: -40 }, { scale: 1, y: 0, duration: 0.5, ease: "back.out(2)" }, at("T24", "تیسرا راستہ")); sfx(at("T24", "تیسرا راستہ"), "pop", { g: 0.16 });
  E.ur(g4, "سمجھدار انسان • یا ٹرینڈ کاؤنسلر", 960, 860 - 70, at("T24", "دونوں طرف"), null, { color: "#F5F5F2", size: 38, cls: "bare" });
  tl.to(nC, { boxShadow: "0 0 60px rgba(233,180,76,.8)", duration: 0.5, yoyo: true, repeat: 1 }, at("T24", "سننے آئے"));
  // T25 · the law already makes room (statute capture still needed), and Rawalpindi's 55 couples (real page)
  const g5 = E.gshot(b24.t1 - 0.05, at("T25", "اور یہ صرف") - 0.1, "law", { enter: "push" });
  E.capture(g5, at("T25", "طلاق کا نوٹس"), g5.t1, "P10_MFLO", { x: 80, y: 150, w: 640, need: "MFLO 1961 s.7 text (LJCP Report 74): notice, arbitration council, ninety days" });
  const steps = [["نوٹس: یونین کونسل", "نوٹس"], ["صلح کے لیے ثالثی کونسل", "ثالثی"], ["90 days", "نائنٹی"], ["فیملی کورٹ: صلح کی کوشش", "فیملی کورٹ"]];
  const lineV = div(g5, "", "position:absolute;left:1340px;top:180px;width:6px;height:600px;border-radius:3px;background:linear-gradient(#7CC4FF,#C8FF4D);transform-origin:50% 0"); tl.fromTo(lineV, { scaleY: 0 }, { scaleY: 1, duration: 3, ease: "none" }, at("T25", "طلاق کا نوٹس"));
  steps.forEach(([t, k], i) => { const ti = at("T25", k); const c = div(g5, "lawn", `left:1340px;top:${220 + i * 160}px;opacity:0;${i === 2 ? "color:#C8FF4D;border-color:#C8FF4D;font-family:InterV;font-weight:900;font-size:56px;line-height:1.6" : ""}`, t); U(c); if (i === 2) c.setAttribute("dir", "ltr"); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" }, ti); E.txt(ti, g5.t1, "law step"); E.appear(ti, "law step"); sfx(ti, "pin", { g: 0.16 }); });
  E.kin(g5, "قانون خود صلح کا وقت دیتا ہے", 960, 470, 80, g5.t0 + 0.15, at("T25", "طلاق کا نوٹس") - 0.1, {});
  E.ur(g5, "پاکستان کا فیملی قانون", 1340, 110, at("T25", "طلاق کا نوٹس"), null, { color: "#9A9DA6", size: 36, cls: "bare" });
  const g6 = E.gshot(at("T25", "اور یہ صرف") - 0.1, pause("T25", "land").a, "55", { enter: "rise" });
  const t55 = at("T25", "ففٹی فائیو"), l55 = at("T25", "ففٹی فائیو", 1, "e");
  E.capture(g6, at("T25", "اور یہ صرف"), g6.t1, "RWP_SULAH", { x: 120, y: 200, w: 900, src: "REAL PAGE · EXPRESS TRIBUNE · 5 APR 2025 · RAWALPINDI", sweeps: [["s55", l55 - 0.7, 0.7]] });
  const c55 = E.card(g6, `<div class="big" style="font-size:200px;color:#C8FF4D"><span class="cv">0</span></div><div class="u" style="font-size:42px">جوڑوں کی صلح</div><div class="k">RAWALPINDI · JAN–MAR 2025</div>`, 1460, 460, at("T25", "راولپنڈی"), null, { color: COL.lime });
  E.count(c55.querySelector(".cv"), t55, l55, 0, 55); sfx(t55, "ticks", { g: 0.2, d: l55 - t55 }); sfx(l55, "impact", { g: 0.26 });
  E.media(pause("T25", "land").a - 0.05, b25.t1, "CUP_G3", { kb: [1, 1], dim: 0, sfx: "shimmer" });
  // T26 · the red line in full; the safety card holds to the end (no cup, no music)
  sfx(b25.t1, "music_out", { g: 0 });
  const g7 = E.gshot(b25.t1 - 0.05, at("T26", "وہاں پہلے") - 0.1, "conditions", { enter: "zoom" });
  E.kin(g7, "وہ شرط", 960, 120, 56, g7.t0 + 0.15, null, { color: COL.red });
  E.ur(g7, "دونوں محفوظ ہوں • دونوں چاہتے ہوں", 960, 260, at("T26", "محفوظ"), null, { color: COL.lime, size: 48 });
  [["مار پیٹ", 1500, "مار"], ["دھمکی", 1180, "دھمکی"], ["پیسوں، فون یا باہر جانے پر پہرا", 640, "پیسوں"]].forEach(([w, x, k]) => { const t = at("T26", k); const c = div(g7, "xchip", `left:${x}px;top:470px;opacity:0;color:#FF6B6B;font-size:44px`, w); U(c); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35 }, t); E.txt(t, g7.t1, "danger"); E.appear(t, "danger"); });
  const nb = E.kin(g7, "”تھوڑا اور برداشت کر لو“ ✕", 960, 700, 64, at("T26", "تھوڑا"), null, { color: "#9A9DA6" });
  E.ur(g7, "کوئی حل نہیں", 960, 790, at("T26", "کوئی حل"), null, { color: COL.red, size: 44, cls: "bare" });
  const g8 = E.gshot(at("T26", "وہاں پہلے") - 0.1, pause("T26", "reset").a, "safety", { fi: 0.6 });
  const sc = div(g8, "safe", "left:960px;top:450px;opacity:0", `<div class="h">پہلے حفاظت</div><div class="row"><div><div class="num p15">15</div><div class="lab">پولیس</div></div><div><div class="num p1099">1099</div><div class="lab">مفت قانونی مشورہ<br>منسٹری آف ہیومن رائٹس</div></div></div>`); U(sc); gsap.set(sc, { xPercent: -50, yPercent: -50 });
  const tS = at("T26", "وہاں پہلے"); tl.fromTo(sc, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.7, ease: E.EZ }, tS);
  tl.set(sc.querySelector(".p15").parentNode, { opacity: 0 }, 0); tl.set(sc.querySelector(".p1099").parentNode, { opacity: 0 }, 0);
  tl.to(sc.querySelector(".p15").parentNode, { opacity: 1, duration: 0.4 }, at("T26", "پولیس")); tl.to(sc.querySelector(".p1099").parentNode, { opacity: 1, duration: 0.4 }, at("T26", "ہیلپ لائن"));
  E.txt(tS, g8.t1, "safety card"); E.appear(tS, "safety");
  (window.__READ = window.__READ || []).push({ id: "safety", readable: +(g8.t1 - tS).toFixed(2) });
  E.reset(pause("T26", "reset").a, DUR, "CUP_R5", "خلاصہ اور صلح", "RECAP · SULAH");
}
