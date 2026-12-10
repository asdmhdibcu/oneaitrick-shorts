/* Ch.3 · Ghar Walon Ka Pressure (T14–T17): family as strength, then the squeeze (the pressure house); two lists; two
 * studies with opposite answers; the team ring and the boundary. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  const b14 = blk("T14"), b15 = blk("T15"), b16 = blk("T16"), b17 = blk("T17");
  const g0 = E.gshot(0, at("T14", "اور یہاں") - 0.1, "title", { enter: "zoom" });
  E.kin(g0, "تیسرا دباؤ", 960, 280, 54, 0.15, null, { color: "#9A9DA6" });
  E.kin(g0, "گھر والے", 960, 500, 170, at("T14", "گھر والے"), null, { sfx: false }); sfx(at("T14", "گھر والے"), "thud", { g: 0.28 });
  // the strength: real family warmth (illustrative footage)
  E.media(at("T14", "اور یہاں") - 0.1, at("T14", "بچوں کو") - 0.1, "V_WEDDING", { tag: "ILLUSTRATIVE", kb: [1.02, 1.1] });
  const gS = E.media(at("T14", "بچوں کو") - 0.1, at("T14", "لیکن وہی") - 0.1, "V_FAMILY_B", { tag: "ILLUSTRATIVE", kb: [1.0, 1.08] });
  E.ur(gS, "بچے • بیماری • مشکل وقت میں ایک چھت", 960, 780, at("T14", "بچوں کو") + 0.2, null, { color: COL.gold, size: 42 });
  // the squeeze: the pressure house; sahara first, then each pressure as it is named
  const H = KIT.house(E, at("T14", "لیکن وہی") - 0.1, b14.t1 + 0.1);
  H.tag("سہارا", 1716, 860, at("T14", "پیار"), "sup");
  H.tag("امی کی رائے", 1720, 470, at("T14", "امی کی"), "hot-in");
  H.tag("بہن کا مشورہ", 228, 858, at("T14", "بہن کا"));
  H.tag("سسرال کی امیدیں", 660, 112, at("T14", "سسرال کی"));
  const last = H.tag("میاں بیوی کی بات", 960, 760, at("T14", "میاں بیوی"));
  tl.to(last, { scale: 0.7, opacity: 0.55, duration: 0.8, ease: "power2.inOut" }, at("T14", "سب سے آخر"));
  // T15 · two lists of expectations
  const gL = E.gshot(b14.t1 - 0.05, at("T15", "تو ریسرچ") - 0.1, "two lists", { enter: "push" });
  const A = div(gL, "ledger gold", "left:1120px;top:150px;opacity:0", `<div class="h" style="color:#7CC4FF">شوہر سے امید</div><div class="ln l1" style="opacity:0">ماں کو بھی خوش رکھو</div><div class="ln l2" style="opacity:0">بیوی کو بھی</div>`); U(A);
  const B = div(gL, "ledger gold", "left:140px;top:150px;opacity:0", `<div class="h" style="color:#FF7AC6">بیوی سے امید</div><div class="ln l1" style="opacity:0">سب کو اپنا لو</div><div class="ln l2" style="opacity:0">اپنی پسند کم بتاؤ</div>`); U(B);
  const tA = at("T15", "شوہر سے"), tB = at("T15", "بیوی سے");
  tl.fromTo(A, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: E.EZ }, tA); E.txt(tA, gL.t1, "list A"); E.appear(tA, "list");
  tl.to(A.querySelector(".l1"), { opacity: 1, duration: 0.4 }, at("T15", "ماں کو")); tl.to(A.querySelector(".l2"), { opacity: 1, duration: 0.4 }, at("T15", "بیوی کو"));
  tl.fromTo(B, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: E.EZ }, tB); E.txt(tB, gL.t1, "list B"); E.appear(tB, "list");
  tl.to(B.querySelector(".l1"), { opacity: 1, duration: 0.4 }, at("T15", "سب کو")); tl.to(B.querySelector(".l2"), { opacity: 1, duration: 0.4 }, at("T15", "اپنی پسند"));
  const tD = at("T15", "اور دونوں طرف");
  for (let i = 0; i < 6; i++) { const sl = div(gL, "", `position:absolute;left:${560 + i * 140}px;top:740px;width:120px;height:150px;border-radius:10px;background:#efe7da;opacity:0;box-shadow:0 10px 30px rgba(0,0,0,.5)`);
    tl.fromTo(sl, { opacity: 0, y: -260, rotation: (i % 2 ? 1 : -1) * (8 + i * 3) }, { opacity: 0.92, y: 0, rotation: (i % 2 ? -1 : 1) * (4 + i), duration: 0.55, ease: "bounce.out" }, tD + i * 0.12); }
  sfx(tD, "paper", { g: 0.22 }); E.ur(gL, "اپنی اپنی لسٹ", 960, 690, tD + 0.4, null, { color: "#F5F5F2", size: 40, cls: "bare" });
  const gQ = E.gshot(at("T15", "تو ریسرچ") - 0.1, b15.t1, "two answers", { enter: "zoom" });
  E.kin(gQ, "ریسرچ کیا کہتی ہے؟", 960, 330, 90, at("T15", "تو ریسرچ"), null, {});
  const up = E.svg(gQ, 1920, 1080, `<path class="u1" d="M760 760 L760 560" stroke="#C8FF4D" stroke-width="16" stroke-linecap="round"/><path class="u2" d="M760 530 l-40 50 l80 0 z" fill="#C8FF4D"/>
    <path class="d1" d="M1160 560 L1160 760" stroke="#FF7AC6" stroke-width="16" stroke-linecap="round"/><path class="d2" d="M1160 790 l-40 -50 l80 0 z" fill="#FF7AC6"/>`, "left:0;top:0");
  tl.fromTo(up.querySelectorAll("path"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, at("T15", "دو اسٹڈیز")); sfx(at("T15", "اُلٹا"), "swipe", { g: 0.14 });
  // T16 · two studies, two answers: left lit, then right
  const g16 = E.gshot(b15.t1 - 0.05, b16.t1, "studies", { enter: "rise" });
  const L = E.capture(g16, b15.t1 + 0.1, g16.t1, "P7_PU2026", { x: 990, y: 150, w: 780, need: "Umm-e-Habiba &amp; Kamal 2026, PDF p.1: joint family, greater satisfaction" });
  const R = E.capture(g16, at("T16", "اور لاہور") - 0.2, g16.t1, "P8_PJPR", { x: 110, y: 150, w: 780, need: "Ashfaq 2024, PJPR abstract: new brides in separate homes happier" });
  const n486 = E.card(g16, `<div class="big" style="font-size:120px;color:#C8FF4D"><span class="cv">0</span></div><div class="u" style="font-size:36px">شادی شدہ عورتیں • پنجاب کے چھ شہر</div>`, 1430, 640, at("T16", "پنجاب"), at("T16", "اور لاہور") - 0.2, { color: COL.lime });
  E.count(n486.querySelector(".cv"), at("T16", "چار سو چھیاسی"), at("T16", "چار سو چھیاسی", 1, "e"), 0, 486);
  E.ur(g16, "جوائنٹ فیملی: تھوڑی زیادہ مطمئن • فرق چھوٹا", 1430, 800, at("T16", "فرق"), at("T16", "اور لاہور") - 0.2, { color: COL.amber, size: 34 });
  tl.to(L.wrap, { opacity: 0.35, duration: 0.6 }, at("T16", "اور لاہور"));
  E.ur(g16, "الگ گھر: نئی دلہنیں زیادہ خوش • چھوٹی انٹرویو اسٹڈی", 500, 800, at("T16", "الگ گھر"), null, { color: COL.pink, size: 34 });
  // T17 · the answer is the team: a lime ring closes round the couple; the pressures stay outside it
  const H2 = KIT.house(E, b16.t1 - 0.05, at("T17", "امی، آپ") - 0.1);
  const tags = [H2.tag("امی کی رائے", 1720, 470, b16.t1 + 0.2, "hot-in"), H2.tag("بہن کا مشورہ", 228, 858, b16.t1 + 0.3), H2.tag("سسرال کی امیدیں", 660, 112, b16.t1 + 0.4)];
  const ring = E.svg(H2.sh, 1920, 1080, `<ellipse cx="980" cy="560" rx="380" ry="300" fill="none" stroke="#C8FF4D" stroke-width="10" style="filter:drop-shadow(0 0 18px rgba(200,255,77,.7))"/>`, "left:0;top:0");
  const tT = at("T17", "ٹیم"); E.draw(tT - 0.2, ring.querySelector("ellipse"), 1.1); sfx(tT, "shimmer", { g: 0.24 });
  E.ur(H2.sh, "ٹیم", 980, 230, tT + 0.4, null, { color: COL.lime, size: 52 });
  const tHd = at("T17", "حد بنانا"); tl.to(tags, { x: (i) => [80, -60, 0][i], y: (i) => [0, 40, -30][i], opacity: 0.6, duration: 0.9, ease: "power2.out" }, tHd); sfx(tHd, "whoosh", { g: 0.12 });
  const gQ2 = E.gshot(at("T17", "امی، آپ") - 0.1, pause("T17", "reset").a, "boundary", { enter: "zoom" });
  E.kin(gQ2, "”امی، آپ کی بات سر آنکھوں پر۔“", 960, 330, 76, at("T17", "امی، آپ"), null, { color: "#F5F5F2" });
  E.kin(gQ2, "”فیصلہ ہم دونوں مل کر کریں گے۔“", 960, 520, 76, at("T17", "فیصلہ"), null, { color: COL.lime });
  const t1c = at("T17", "عزت"), t2c = at("T17", "حد", 2);
  E.ur(gQ2, "عزت", 760, 740, t1c, null, { color: COL.gold, size: 56 }); E.ur(gQ2, "حد", 1160, 740, t2c, null, { color: COL.lime, size: 56 });
  E.cover(at("T17", "امی، آپ") - 0.1, at("T17", "یہ عزت") - 0.05);
  E.reset(pause("T17", "reset").a, DUR, "CUP_R3", "پیسے، تھکن، خاموشی", "PAISAY, THAKAN, KHAMOSHI");
}
