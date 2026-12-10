/* Recap · T27–T29 (stage 3): the gold cup with every crack and seam named (one list), then two lines one at a time; the
 * three questions again over the rendered room; the score; the SULAH comment typed in; real footage for "aaj raat, das
 * minute"; share over real wedding footage; subscribe; the last line on the mirror of frame one (the cup sealed in gold). */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b27 = blk("T27"), b28 = blk("T28"), b29 = blk("T29");

  // T27 · the cup, whole: one list names each crack, then each seam; then two lines, one at a time
  const tGone = at("T27", "دراڑیں غائب");
  const tQ0 = at("T28", "انا") - 0.4;
  const cupS = E.media(0, tQ0, "CUP_RECAP", { kb: [1, 1], dim: 0, sfx: false });
  gsap.set(cupS.m, { x: 300, scale: 1.3, transformOrigin: "50% 50%" });
  const shade = div(cupS, "", "position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,5,.9) 0%,rgba(8,6,5,.6) 35%,rgba(8,6,5,0) 55%)");
  const L = div(cupS, "rlist", "");
  const hd1 = div(L, "hd en", "opacity:0", "FIVE CRACKS");
  tl.to(hd1, { opacity: 1, duration: 0.4 }, at("T27", "پانچ دراڑیں"));
  [["EGO", "انا"], ["MOBILE", "موبائل"], ["FAMILY PRESSURE", "گھر والوں"], ["MONEY &amp; FATIGUE", "پیسے"], ["SILENCE", "خاموشی"]].forEach(([t, k]) => {
    const r = div(L, "r en", "opacity:0", `${t}<i></i>`); const ti = at("T27", k); tl.fromTo(r, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4 }, ti); sfx(ti, "crack", { g: 0.12 }); });
  const hd2 = div(L, "hd en", "opacity:0;margin-top:10px", "THREE SOLUTIONS"); tl.to(hd2, { opacity: 1, duration: 0.4 }, at("T27", "تین سلوشنز"));
  [["LISTEN, DON'T INTERRUPT", "سننا"], ["“I FELT…”", "مجھے ایسا"], ["THE SULAH MINDSET", "صلح کرنے"]].forEach(([t, k]) => { const r = div(L, "r g en", "opacity:0", `${t}<i></i>`); const ti = at("T27", k);
    tl.fromTo(r, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4 }, ti); sfx(ti, "shimmer", { g: 0.16 }); });
  E.txt(at("T27", "پانچ دراڑیں"), tGone + 0.4, "recap list"); E.appear(at("T27", "پانچ دراڑیں"), "list");
  tl.to(L, { opacity: 0, x: -30, duration: 0.5 }, tGone);
  E.kin(cupS, "دراڑیں نظر آتی ہیں", 400, 440, 66, at("T27", "وہ نظر"), at("T27", "لیکن اب") - 0.3, { color: "#F5F5F2" });
  E.kin(cupS, "کہانی کا حصہ… انجام نہیں", 400, 440, 66, at("T27", "کہانی"), b27.t1 - 0.1, { color: COL.gold, hot: [3, 4], hotColor: COL.lime });
  tl.to(cupS.m, { x: 220, scale: 1.4, duration: tQ0 - tGone, ease: "none" }, tGone);

  // T28 · the same three questions, one at a time over the rendered room; the score; the SULAH comment
  const tAp = at("T28", "اپنے رشتے"), tCom = at("T28", "اور کمنٹ");
  K.head(E, cupS, "THE SAME 3 QUESTIONS, AGAIN", 470, 440, 54, b27.t1 + 0.1, null, { color: "#C9CBD2", stagger: 0.12 });
  const gQ = K.over(E, "RM_HOME", tQ0, tAp - 0.1, { dim: 0.55, sfx: "whoosh" });
  const qs = [["انا، یا رشتہ؟", "انا", "موبائل"], ["موبائل، یا بات چیت؟", "موبائل", "گھر والوں"], ["گھر والوں کی بات… یا ہم دونوں؟", "گھر والوں", null]];
  qs.forEach(([t, k, nx]) => E.kin(gQ, t, 960, 430, 96, at("T28", k), nx ? at("T28", nx) - 0.3 : null, { stagger: 0.14 }));
  E.cover(at("T28", "انا") - 0.1, gQ.t1);
  const gS = K.over(E, "CUP_CM6", tAp - 0.1, tCom - 0.1, { dim: 0.52 });
  const sp = div(gS, "score", "position:absolute;left:960px;top:430px;opacity:0", `<span class="blank">__</span><span class="slash">/</span><span class="ten">10</span>`); gsap.set(sp, { xPercent: -50, yPercent: -50, scale: 1.6 });
  const tN = at("T28", "نمبر دیجیے");
  tl.fromTo(sp, { opacity: 0 }, { opacity: 0.45, duration: 0.5 }, tAp); tl.to(sp, { opacity: 1, scale: 1.75, duration: 0.3, ease: "back.out(2)" }, tN); tl.to(sp, { scale: 1.6, duration: 0.3 }, tN + 0.3); sfx(tN, "pop", { g: 0.2 });
  E.txt(tAp, gS.t1 + 0.5, "score"); E.appear(tAp, "score");
  const gC = K.back(E, "V_HANDS_B", tCom - 0.1, b28.t1, { blur: 10, br: 0.34 });
  const cm = div(gC, "", "position:absolute;left:960px;top:430px;width:980px;padding:30px 40px;border-radius:26px;background:rgba(20,22,29,.94);border:2px solid rgba(233,180,76,.6);box-shadow:0 40px 100px rgba(0,0,0,.6);display:flex;align-items:center;gap:30px;opacity:0",
    `<div style="width:92px;height:92px;border-radius:50%;background:linear-gradient(135deg,#E9B44C,#FF7AC6);flex:none"></div><div style="flex:1"><div style="font-family:Mono;font-size:22px;letter-spacing:.14em;color:#9A9DA6">ADD A COMMENT…</div>
    <div class="pill2" style="position:relative;left:auto;top:auto;margin-top:12px;display:inline-flex"><span class="kw">SULAH</span><span class="n n5" style="opacity:0">5</span><span class="a" style="opacity:0">→</span><span class="n l n7" style="opacity:0">7</span><span class="car" style="width:5px;height:64px;background:#F5F5F2"></span></div></div>`);
  gsap.set(cm, { xPercent: -50, yPercent: -50 });
  tl.fromTo(cm, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, tCom); E.txt(tCom, gC.t1 + 0.5, "comment"); E.appear(tCom, "comment");
  const kw = cm.querySelector(".kw"); tl.fromTo(kw, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "steps(5)" }, at("T28", "صلح")); sfx(at("T28", "صلح"), "type", { g: 0.16 });
  tl.to(cm.querySelector(".car"), { opacity: 0, duration: 0.01, repeat: 15, yoyo: true, repeatDelay: 0.4 }, tCom + 0.3);
  tl.to([cm.querySelector(".n5"), cm.querySelector(".a")], { opacity: 1, duration: 0.25, stagger: 0.2 }, at("T28", "پانچ")); tl.to(cm.querySelector(".n7"), { opacity: 1, duration: 0.25 }, at("T28", "سات")); sfx(at("T28", "پانچ"), "pops", { g: 0.14 });

  // T29 · tonight, ten minutes (real footage); share (real footage); subscribe; the last line on the mirror of frame one
  const tShare = at("T29", "اگر یہ ویڈیو"), tSub = at("T29", "اور ایسی"), tLast = at("T29", "کیونکہ");
  const vF = K.vid(E, "V_FAM_D", b28.t1 - 0.05, tShare - 0.1, { dim: 0.32 });
  E.kin(vF, "آج رات • دس منٹ • صرف سن لیجیے", 960, 300, 88, at("T29", "آج رات"), tShare - 0.5, { stagger: 0.16, hot: [3, 4], hotColor: COL.gold });
  const vW = K.vid(E, "V_WED_C", tShare - 0.1, tSub - 0.1, { dim: 0.34 });
  E.kin(vW, "کسی کے کام آ سکتی ہے؟ بھیج دیجیے", 960, 300, 84, tShare, null, { stagger: 0.12, hot: [6, 7] });
  const ar = E.svg(vW, 1920, 1080, `<g class="sh" opacity="0"><circle cx="960" cy="560" r="80" fill="rgba(200,255,77,.18)" stroke="#C8FF4D" stroke-width="5"/><path d="M925 585 L990 530 M990 530 L960 528 M990 530 L992 560" stroke="#C8FF4D" stroke-width="9" stroke-linecap="round" fill="none"/></g>`, "left:0;top:0");
  const tSend = at("T29", "بھیج"); tl.fromTo(ar.querySelector(".sh"), { opacity: 0, scale: 0.5, svgOrigin: "960 560" }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, tSend); tl.to(ar.querySelector(".sh"), { x: 400, y: -300, opacity: 0, duration: 0.8, ease: "power2.in" }, tSend + 0.7); sfx(tSend + 0.7, "whoosh", { g: 0.18 }); E.appear(tSend, "share");
  const gSb = K.back(E, "CUP_CM6", tSub - 0.1, tLast - 0.1, { blur: 10, br: 0.36 });
  const sb = div(gSb, "", "position:absolute;left:960px;top:440px;padding:22px 60px;border-radius:999px;background:#FF3B3B;font-family:InterV;font-weight:900;font-size:56px;letter-spacing:.04em;color:#fff;box-shadow:0 20px 60px rgba(255,59,59,.35);opacity:0", "SUBSCRIBE · ONE AI TRICK");
  gsap.set(sb, { xPercent: -50, yPercent: -50 });
  const tS = at("T29", "سبسکرائب"); tl.fromTo(sb, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, tSub); tl.to(sb, { scale: 0.92, background: "#3a3d46", duration: 0.15, yoyo: true, repeat: 1 }, tS + 0.3); tl.to(sb, { background: "#3a3d46", duration: 0.2 }, tS + 0.65);
  sfx(tS + 0.3, "pop", { g: 0.22 }); E.txt(tSub, gSb.t1 + 0.5, "subscribe"); E.appear(tSub, "subscribe");
  const fin = E.media(tLast - 0.1, DUR, "CUP_FINAL", { kb: [1, 1], dim: 0, sfx: "swell", fi: 0.8 });
  const lock = div(fin, "lock", "left:96px;top:200px;opacity:0");
  lock.classList.add("en");
  const tt = div(lock, "ur-title en", "", ["WHY", "DO", "RELATIONSHIPS", "BREAK?"].map((w) => `<span class="w">${w}</span>`).join(" "));
  tl.to(lock, { opacity: 1, duration: 0.8 }, tLast); E.txt(tLast, DUR, "final title"); E.appear(tLast, "final title");
  tl.to(tt.querySelectorAll(".w")[3], { color: "#E9B44C", duration: 0.6 }, at("T29", "جڑتے")); sfx(at("T29", "جڑتے"), "shimmer", { g: 0.3 });
  const end = div(document.getElementById("qlayer"), "", "position:absolute;inset:0;background:#000;opacity:0");
  tl.to(end, { opacity: 1, duration: 0.8, ease: "power1.in" }, DUR - 0.85);
}
