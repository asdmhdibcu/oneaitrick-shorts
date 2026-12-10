/* Motion test · T01 (hook + the Lahore record). Page time = voice + 0.3 s, with D 1.2 after "لگا۔" and D 1.8 at the end.
 * Shot 1 is one rendered 3D take of the cup (crack on "ٹوٹتے", a kink on "طعنہ", exposure dip on "خاموشی", slow push and
 * orbit, pull-back on "اور یہ صرف"); the evidence card lands on "نہیں۔" over the same take, blurred. */
function buildChapter(E) {
  const { tl, W, P, div, ur, sfx, COL } = E;
  const DUR = E.DUR;
  // ---- shot 1: the cup (3D take runs the whole test; it blurs under the evidence)
  const cup = E.media(0, DUR, "CUP_HOOK", { vid: "v_hook", kb: [1, 1], dim: 0, sfx: false });
  sfx(0, "sub", { g: 0.5 }); sfx(0, "room", { g: 0.2, d: DUR });

  // hook lockup: readable in frame one (thumbnail-safe), words settle, the score pill pops at 1.0 s, gone by the crack's echo
  const lock = div(E.root, "lock", "left:96px;top:236px");
  const t = div(lock, "ur-title", "", ["رشتے", "کیوں", "ٹوٹتے", "ہیں؟"].map((w) => `<span class="w">${w}</span>`).join(" "));
  t.setAttribute("dir", "rtl"); t.setAttribute("lang", "ur");
  div(lock, "ro", "", "RISHTAY KYUN TOOT-TE HAIN?");
  const row = div(lock, "score-row", "", `<div class="score"><span class="blank">__</span><span class="slash">/</span><span class="ten">10</span></div><span class="sc-ur" dir="rtl" lang="ur">آپ کا نمبر</span>`);
  tl.fromTo(t.querySelectorAll(".w"), { y: 10, opacity: 0.88 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power2.out" }, 0);
  tl.fromTo(row, { opacity: 0, scale: 0.7, transformOrigin: "100% 50%" }, { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2.2)" }, 1.0);
  sfx(1.0, "pop", { g: 0.16 });
  const tEnd = W("وہ", 1) - 0.25;
  tl.to(lock, { opacity: 0, y: -16, duration: 0.6, ease: "power1.in" }, tEnd);
  E.txt(0, tEnd + 0.6, "hook lockup");

  // the crack draws on "ٹوٹتے" (in the 3D take); a porcelain tick on it, and on the kink at "طعنہ"
  sfx(W("ٹوٹتے", 1), "crack", { g: 0.42 }); sfx(W("طعنہ"), "crack", { g: 0.3 });
  // "خاموشی": the take's exposure dips 10 % (in 3D); the score breathes out under it (soundtrack)
  sfx(W("خاموشی"), "breath", { g: 0 });
  // "فون": a cold phone light sweeps across the cup
  const pl = div(cup, "phonelight", "");
  const tf = W("فون");
  tl.fromTo(pl, { opacity: 0, backgroundPosition: "100% 0%" }, { opacity: 1, backgroundPosition: "40% 0%", duration: 0.7, ease: "power1.out" }, tf - 0.15);
  tl.to(pl, { backgroundPosition: "0% 0%", opacity: 0, duration: 1.3, ease: "power1.in" }, tf + 0.55);
  sfx(tf, "buzz", { g: 0.2 });
  // digest pause 1: nothing new; only the steam and the slow orbit move
  const d1 = W("لگا", 1, "e"); E.hold(d1 + 0.05, d1 + 1.2, "D 1.2");

  // ---- the evidence: "اور یہ صرف اِک احساس نہیں۔" -> the real page lands on "نہیں۔"
  const tn = W("نہیں", 2);
  tl.to(cup.m, { filter: "blur(9px) brightness(0.5) saturate(0.85)", duration: 0.9, ease: "power1.inOut" }, tn - 0.2);
  const cap = E.capture(E.root, tn, DUR, "LAHORE", { x: 104, y: 112, w: 760, src: "REAL PAGE · EXPRESS TRIBUNE · 18 JUN 2025",
    sweeps: [["y2021", W("گیارہ"), 0.9], ["y2024", W("ہزار", 4, "e") - 0.9, 0.9]] });

  // right panel: the bars (Lahore Union Councils, khula certificates) build in the order the voice names them
  const panel = div(E.root, "ev", "left:1000px;top:0;width:820px;height:900px");
  const lab = div(panel, "ev-ur", "position:absolute;left:410px;top:372px;opacity:0", `لاہور کی یونین کونسلز<span class="sep">•</span>خلع سرٹیفکیٹ`);
  lab.setAttribute("dir", "rtl"); lab.setAttribute("lang", "ur"); gsap.set(lab, { xPercent: -50, yPercent: -50 });
  const tl0 = W("لاہور");
  tl.fromTo(lab, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, tl0); E.txt(tl0, DUR, "ev label"); E.appear(tl0, "ev label");
  const bars = div(panel, "bars", "left:119px;top:430px;height:390px");
  const DATA = [["2021", 11], ["2022", 13], ["2023", 14], ["2024", 16]];
  const B = DATA.map(([y, v], i) => { const b = div(bars, "bar" + (i === 3 ? " hot" : ""), "height:390px");
    const bv = div(b, "bv", "opacity:0", `${v},000+`); const bf = div(b, "bf", `height:${v * 18.5}px`); div(b, "by", "", y); return { b, bv, bf }; });
  tl.fromTo(bars, { opacity: 0 }, { opacity: 1, duration: 0.5 }, tl0 + 0.15);
  B.forEach(({ bf }) => tl.set(bf, { scaleY: 0.02 }, 0));
  const grow = (i, t, d) => { tl.fromTo(B[i].bf, { scaleY: 0.02 }, { scaleY: 1, duration: d || 0.6, ease: "power3.out" }, t); tl.fromTo(B[i].bv, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, t + (d || 0.6) - 0.2);
    sfx(t, "tick", { g: 0.2 }); E.appear(t, "bar " + DATA[i][0]); };
  grow(0, W("گیارہ"));
  const tAur = P("اور دو ہزار چوبیس"); grow(1, tAur); grow(2, tAur + 0.12);
  // 16,000+: the counter rolls in under 0.8 s and lands on the end of "سولہ ہزار", with the 2024 bar and the sweep
  const tSol = W("سولہ"), tLand = W("ہزار", 4, "e");
  const num = div(panel, "ev-num", "position:absolute;left:410px;top:206px;opacity:0", `<span class="cv">0</span><span class="plus">+</span>`);
  gsap.set(num, { xPercent: -50, yPercent: -50 });
  tl.fromTo(num, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power2.out" }, tSol - 0.1);
  E.count(num.querySelector(".cv"), tSol, tLand, 0, 16000);
  sfx(tSol, "ticks", { g: 0.22, d: tLand - tSol }); sfx(tLand, "impact", { g: 0.34 }); E.txt(tSol - 0.1, DUR, "num:16,000+"); E.appear(tSol - 0.1, "counter");
  grow(3, tSol, tLand - tSol);
  // the caveat, 0.4 s after the counter lands: one city's record, not a national rate
  const cv = div(panel, "caveat", "left:410px;top:836px;opacity:0", `ایک شہر کا ریکارڈ<span class="sep">•</span>قومی شرح نہیں`);
  cv.setAttribute("dir", "rtl"); cv.setAttribute("lang", "ur"); gsap.set(cv, { xPercent: -50, yPercent: -50 });
  tl.fromTo(cv, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.45, ease: E.EZ }, tLand + 0.4); sfx(tLand + 0.4, "pop", { g: 0.14 });
  E.txt(tLand + 0.4, DUR, "caveat"); E.appear(tLand + 0.4, "caveat");
  // the bars sit lower once the caveat is in (the year labels move up to clear it)
  tl.to(bars, { y: -24, duration: 0.45, ease: "power2.inOut" }, tLand + 0.3);
  // digest pause 2: a slow 3 % push on the whole evidence, nothing new
  const d2 = W("زیادہ", 5, "e"); E.hold(d2 + 0.05, d2 + 1.8, "D 1.8");
  // the page pushes in on its figures sentence as the voice reads it (readable at phone size), then drifts 3 % in the hold
  tl.fromTo(cap.wrap, { scale: 1 }, { scale: 1.18, duration: 0.9, ease: "power2.inOut", transformOrigin: "40% 82%" }, W("گیارہ") - 0.5);
  tl.to(cap.wrap, { scale: 1.21, duration: DUR - d2, ease: "none" }, d2);
  tl.fromTo(panel, { scale: 1 }, { scale: 1.03, duration: DUR - tn, ease: "none", transformOrigin: "50% 50%" }, tn);
  // out
  const fade = div(document.getElementById("qlayer"), "", "position:absolute;inset:0;background:#000;opacity:0");
  tl.to(fade, { opacity: 1, duration: 0.55, ease: "power1.in" }, DUR - 0.6);
}
