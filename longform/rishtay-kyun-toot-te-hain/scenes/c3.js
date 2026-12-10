/* Ch.3 · Ghar Walay (T14–T17), stage 3: real wedding footage for the strength; the pressure house builds on the words
 * (sahara and its three medallions, the wall crack, Ammi at the door, the sister's call, the in-laws' list, then the push into
 * the couple); the two lists over a real family meal; two studies on real pages; the team over real footage; the house
 * again with the couple ringed and Ammi respected at the door; real hands for "izzat bhi, hadd bhi". */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b14 = blk("T14"), b15 = blk("T15"), b16 = blk("T16"), b17 = blk("T17");

  // T14 · the strength (real footage), then the house
  const tKids = at("T14", "بچوں");
  const w0 = K.vid(E, "V_WED_A", 0, tKids - 0.35, { sfx: false, dim: 0.3 });
  E.kin(w0, "تیسرا دباؤ: گھر والے", 960, 290, 116, at("T14", "تیسرا"), at("T14", "ہمارے گھر") - 0.4, { times: [at("T14", "تیسرا"), at("T14", "دباؤ"), at("T14", "گھر والے"), at("T14", "والے")], hot: [2, 3] });
  sfx(at("T14", "گھر والے"), "thud", { g: 0.28 });
  E.kin(w0, "ہماری طاقت بھی", 960, 290, 96, at("T14", "طاقت"), null, { stagger: 0.14, color: COL.gold });
  const H = K.house2(E, tKids - 0.35, b14.t1 + 0.05, {
    sahara: tKids, med: [tKids, at("T14", "بیماری"), at("T14", "مشکل وقت")],
    crack: at("T14", "درمیان"), ammi: at("T14", "امی"), behen: at("T14", "بہن"), susraal: at("T14", "سسرال"), push: at("T14", "میاں بیوی") });
  H.lab("سہارا", 960, 770, tKids + 0.15, at("T14", "لیکن وہی") - 0.2, "sup");
  tl.to(H.g("L_sahara"), { opacity: 0.4, duration: 0.8 }, at("T14", "لیکن وہی"));
  H.lab("امی کی رائے", 1720, 470, at("T14", "امی") + 0.35, at("T14", "بہن") - 0.15, "hot-in");
  H.lab("بہن کا مشورہ", 228, 858, at("T14", "بہن"), at("T14", "سسرال") - 0.15);
  H.lab("سسرال کی امیدیں", 660, 112, at("T14", "سسرال"), at("T14", "میاں بیوی") - 0.2);
  const last = H.lab("میاں بیوی کی بات", 960, 790, at("T14", "میاں بیوی") + 0.1, null);
  tl.to(last, { scale: 0.72, opacity: 0.55, duration: 0.8, ease: "power2.inOut" }, at("T14", "سب سے آخر"));

  // T15 · two lists over a real family meal; everyone's own list; what research says
  const tBoth = at("T15", "اور دونوں"), tRes = at("T15", "تو ریسرچ");
  const vF = K.vid(E, "V_FAM_C", b14.t1 - 0.05, tBoth - 0.1, { dim: 0.48 });
  const list = (h, hc, lines, keys, t0, t1) => { const c = div(vF, "ledger gold", `left:960px;top:430px;opacity:0`, `<div class="h" style="color:${hc}">${h}</div>` + lines.map((l, i) => `<div class="ln l${i}" style="opacity:0">${l}</div>`).join("")); U(c); gsap.set(c, { xPercent: -50, yPercent: -50 });
    tl.fromTo(c, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.55, ease: E.EZ }, t0); tl.to(c, { opacity: 0, y: -20, duration: 0.35 }, t1); E.txt(t0, t1 + 0.35, "list:" + h); E.appear(t0, "list"); sfx(t0, "card", { g: 0.18 });
    keys.forEach((k, i) => { const t = at("T15", k); tl.to(c.querySelector(".l" + i), { opacity: 1, duration: 0.35 }, t); sfx(t, "tick", { g: 0.12 }); }); };
  list("شوہر سے امید", "#7CC4FF", ["ماں کو بھی خوش رکھو", "بیوی کو بھی"], ["ماں کو", "بیوی کو"], at("T15", "شوہر سے"), at("T15", "بیوی سے") - 0.2);
  list("بیوی سے امید", "#FF7AC6", ["سب کو اپنا لو", "اپنی پسند کم بتاؤ"], ["سب کو", "اپنی پسند"], at("T15", "بیوی سے"), tBoth - 0.4);
  const gL = K.back(E, "CUP_CM3", tBoth - 0.1, tRes - 0.1, { blur: 12, br: 0.34 });
  for (let i = 0; i < 7; i++) { const sl = div(gL, "", `position:absolute;left:${420 + i * 160}px;top:430px;width:130px;height:170px;border-radius:10px;background:#efe7da;opacity:0;box-shadow:0 10px 30px rgba(0,0,0,.5)`);
    E.svg(sl, 130, 170, [0, 1, 2, 3].map((k) => `<path d="M18 ${40 + k * 30} L${110 - (k % 2) * 24} ${40 + k * 30}" stroke="#b9ad97" stroke-width="5" stroke-linecap="round"/>`).join(""), "left:0;top:0");
    tl.fromTo(sl, { opacity: 0, y: -420, rotation: (i % 2 ? 1 : -1) * (10 + i * 3) }, { opacity: 0.95, y: 0, rotation: (i % 2 ? -1 : 1) * (4 + i), duration: 0.6, ease: "bounce.out" }, tBoth + i * 0.13); }
  sfx(tBoth, "paper", { g: 0.24 }); E.appear(tBoth, "slips");
  E.ur(gL, "اپنی اپنی لسٹ", 960, 250, at("T15", "اپنی اپنی"), null, { color: COL.gold, size: 60 });
  const gQ = K.back(E, "CUP_CM2", tRes - 0.1, b15.t1, { blur: 10, br: 0.36 });
  E.kin(gQ, "ریسرچ کیا کہتی ہے؟", 960, 360, 100, tRes, at("T15", "دو اسٹڈیز") - 0.5, { stagger: 0.14 });
  const ud = E.svg(gQ, 1920, 1080, `<path d="M760 700 L760 470" stroke="#C8FF4D" stroke-width="18" stroke-linecap="round"/><path d="M760 430 l-46 56 l92 0 z" fill="#C8FF4D"/>
    <path d="M1160 470 L1160 700" stroke="#FF7AC6" stroke-width="18" stroke-linecap="round"/><path d="M1160 740 l-46 -56 l92 0 z" fill="#FF7AC6"/>`, "left:0;top:0");
  const tTwo = at("T15", "دو اسٹڈیز"); tl.fromTo(ud.querySelectorAll("path"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, tTwo); E.appear(tTwo, "arrows");
  E.ur(gQ, "اُلٹا جواب", 960, 300, at("T15", "اُلٹا"), null, { color: "#F5F5F2", size: 64 });
  sfx(at("T15", "اُلٹا"), "swipe", { g: 0.16 });

  // T16 · two studies, two answers (both real pages)
  const tLhr = at("T16", "اور لاہور");
  K.ev(E, "P7", b15.t1 - 0.05, tLhr - 0.1, { bg: "CUP_RECAP", src: "REAL PAGE · UNIVERSITY OF THE PUNJAB · UMM-E-HABIBA &amp; KAMAL 2026 · N = 486",
    sweeps: [["n486", at("T16", "چار سو")], ["joint", at("T16", "جوائنٹ")], ["sat", at("T16", "مطمئن")]] });
  K.ev(E, "P8", tLhr - 0.1, b16.t1, { bg: "CUP_HOOK", src: "REAL PAGE · PJPR · ASHFAQ 2024 · LAHORE · 12 BRIDES, INTERVIEWS",
    sweeps: [["n12", at("T16", "انٹرویو")], ["hap1", at("T16", "الگ گھر")], ["hap2", at("T16", "زیادہ خوش")]] });

  // T17 · the team (real footage); the house with the couple ringed and Ammi respected; real hands for the last line
  const tHadd = at("T17", "حد بنانا"), tIzz = at("T17", "یہ عزت"), rs = pause("T17", "reset");
  const vW = K.vid(E, "V_WED_B", b16.t1 - 0.05, tHadd - 0.1, { dim: 0.3 });
  E.kin(vW, "میاں بیوی: ایک ٹیم", 960, 300, 110, at("T17", "میاں بیوی"), null, { stagger: 0.16, hot: [2, 3] });
  const H2 = K.house2(E, tHadd - 0.1, tIzz - 0.1, {});
  H2.on(["L_sahara"], tHadd - 0.05); H2.on(["L_ammi"], tHadd + 0.2, { x: 40 });
  const rg = E.svg(H2.sh, 1920, 1080, `<ellipse class="rg" cx="930" cy="560" rx="330" ry="250" fill="none" stroke="#C8FF4D" stroke-width="7" stroke-dasharray="1 0"/>
    <path class="bd" d="M1185 330 L1185 780" stroke="#E9B44C" stroke-width="6" stroke-dasharray="16 14" stroke-linecap="round"/>`, "left:0;top:0");
  E.draw(tHadd + 0.1, rg.querySelector(".rg"), 1.1, "power2.inOut"); sfx(tHadd + 0.1, "whoosh", { g: 0.14 });
  E.draw(at("T17", "بدتمیزی"), rg.querySelector(".bd"), 0.8); sfx(at("T17", "بدتمیزی"), "marker", { g: 0.16 });
  tl.fromTo(H2.host, { scale: 1.0 }, { scale: 1.05, duration: tIzz - tHadd - 1.6, ease: "none", transformOrigin: "50% 50%", immediateRender: false }, tHadd + 1.6);
  const qc = div(H2.sh, "qcard warm", "left:960px;top:150px;width:980px;opacity:0", `<div class="q">”امی، آپ کی بات سر آنکھوں پر۔ فیصلہ ہم دونوں مل کر کریں گے۔“</div>`); U(qc); gsap.set(qc, { xPercent: -50, yPercent: -50 });
  const tAm = at("T17", "امی"); tl.fromTo(qc, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5, ease: E.EZ }, tAm); E.txt(tAm, H2.sh.t1 + 0.5, "quote"); E.appear(tAm, "quote"); sfx(tAm, "card", { g: 0.2 });
  const vH = K.vid(E, "V_HANDS_D", tIzz - 0.1, rs.a, { dim: 0.3 });
  E.kin(vH, "عزت بھی… اور حد بھی", 960, 300, 104, tIzz, null, { times: [at("T17", "عزت"), at("T17", "بھی"), at("T17", "اور حد"), at("T17", "حد", 2), at("T17", "بھی", 2)], hot: [0, 3], hotColor: COL.gold });
  E.reset(rs.a, DUR, "CUP_R3", "پیسے، تھکن، خاموشی", "PAISAY, THAKAN, KHAMOSHI");
}
