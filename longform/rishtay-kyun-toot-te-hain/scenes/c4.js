/* Ch.4 · Paisay, Thakan, Khamoshi (T18–T21): the month runs out; Islamabad's reported family cases (an odometer);
 * what the number holds; two tired people; the silence; the crack that comes in silence. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const U = KIT.ur;
  const b18 = blk("T18"), b19 = blk("T19"), b20 = blk("T20"), b21 = blk("T21");
  const g0 = E.gshot(0, at("T18", "جب مہینے") - 0.1, "title", { enter: "zoom" });
  E.kin(g0, "چوتھا دباؤ", 960, 250, 54, 0.15, null, { color: "#9A9DA6" });
  E.kin(g0, "پیسے", 960, 450, 170, at("T18", "پیسے"), null, { sfx: false, color: COL.amber }); sfx(at("T18", "پیسے"), "thud", { g: 0.28 });
  E.kin(g0, "اور تھکن", 960, 680, 70, at("T18", "تھکن"), null, { color: "#9A9DA6" });
  // the month runs out: the pocket drains while the days fill
  const gM = E.gshot(at("T18", "جب مہینے") - 0.1, at("T18", "اسلام آباد") - 0.1, "month", { enter: "push" });
  const tm = at("T18", "جب مہینے"), te = at("T18", "چبھتی", 1, "e");
  const days = div(gM, "", "position:absolute;left:360px;top:330px;width:1200px;display:grid;grid-template-columns:repeat(10,1fr);gap:14px");
  const cells = []; for (let d = 1; d <= 30; d++) cells.push(div(days, "", "height:70px;border-radius:12px;background:rgba(245,245,242,.07);border:1px solid rgba(245,245,242,.12);font:700 22px Mono;color:rgba(245,245,242,.5);display:flex;align-items:center;justify-content:center", String(d)));
  tl.fromTo(days, { opacity: 0 }, { opacity: 1, duration: 0.4 }, tm); E.txt(tm, gM.t1, "month grid"); E.appear(tm, "grid");
  cells.forEach((c, i) => tl.to(c, { backgroundColor: i > 24 ? "rgba(255,107,107,.55)" : "rgba(255,181,71,.35)", duration: 0.15 }, tm + 0.2 + (te - tm - 0.6) * i / 29));
  const pocket = div(gM, "", "position:absolute;left:360px;top:720px;width:1200px;height:26px;border-radius:13px;background:rgba(245,245,242,.1);overflow:hidden");
  const fill = div(pocket, "", "position:absolute;left:0;top:0;height:100%;width:100%;background:linear-gradient(90deg,#FF6B6B,#FFB547,#C8FF4D);transform-origin:0 50%");
  tl.fromTo(fill, { scaleX: 1 }, { scaleX: 0.03, duration: te - tm, ease: "power1.in" }, tm);
  E.ur(gM, "جیب", 1640, 733, tm + 0.2, null, { color: "#9A9DA6", size: 34, cls: "bare", anchor: "l" });
  // Islamabad, as reported: 85,000 -> 91,000 -> 100,000+ landing on each year
  const g18 = E.gshot(at("T18", "اسلام آباد") - 0.1, b18.t1, "islamabad", { enter: "rise" });
  E.capture(g18, at("T18", "اسلام آباد"), g18.t1, "P9_THENEWS", { x: 90, y: 170, w: 700, need: "The News, 16 May 2026: '85,000 in 2023...' (reportedly)" });
  const od = E.card(g18, `<div class="k" style="color:#FFB547">REPORTEDLY · ISLAMABAD FAMILY CASES</div><div class="big" style="font-size:150px;color:#F5F5F2;margin-top:10px"><span class="cv">0</span><span class="pl" style="color:#C8FF4D;opacity:0">+</span></div><div class="u yr" style="font-size:52px;color:#C8FF4D">2023</div><div class="u" style="font-size:32px;color:#9A9DA6">خبروں کے مطابق</div>`, 1350, 470, at("T18", "فیملی کیسز"), null, { color: COL.amber, w: 820 });
  const cv = od.querySelector(".cv"), yr = od.querySelector(".yr");
  const y3 = at("T18", "پچاسی ہزار", 1, "e"), y4 = at("T18", "اکانوے ہزار", 1, "e"), y5 = at("T18", "ایک لاکھ", 1, "e");
  E.count(cv, at("T18", "فیملی کیسز") + 0.3, y3, 0, 85000); E.count(cv, y4 - 0.6, y4, 85000, 91000); E.count(cv, y5 - 0.6, y5, 91000, 100000);
  tl.set(yr, { textContent: "2024" }, at("T18", "دو ہزار چوبیس")); tl.set(yr, { textContent: "2025" }, at("T18", "دو ہزار پچیس"));
  tl.to(od.querySelector(".pl"), { opacity: 1, duration: 0.2 }, y5); [y3, y4, y5].forEach((t) => sfx(t, "tick", { g: 0.22 })); sfx(y5, "impact", { g: 0.28 });
  // T19 · what the number holds; lawyers' opinion, labelled
  const g19 = E.gshot(b18.t1 - 0.05, at("T19", "لیکن ہر گھر") - 0.1, "holds", { enter: "zoom" });
  E.card(g19, `<div class="u" style="font-size:60px">ہر قسم کے فیملی کیسز</div><div class="k">NOT ONLY DIVORCE</div>`, 960, 220, b18.t1 + 0.1, null, { color: COL.blue });
  E.ur(g19, "طلاق", 1240, 430, at("T19", "طلاق"), null, { color: "#F5F5F2", size: 46 });
  E.ur(g19, "خرچے کے کیس", 700, 430, at("T19", "خرچے"), null, { color: COL.amber, size: 46 });
  E.card(g19, `<div class="u" style="font-size:44px">”بے روزگاری اور نشہ بڑی وجہیں“</div><div class="k" style="color:#FFB547">رائے · LAWYERS' VIEW, NOT RESEARCH</div>`, 960, 660, at("T19", "وکیل"), null, { color: COL.amber });
  const gT = E.gshot(at("T19", "لیکن ہر گھر") - 0.1, b19.t1, "tangi", { enter: "push" });
  E.kin(gT, "ہر گھر جانتا ہے", 960, 280, 56, at("T19", "لیکن ہر گھر"), null, { color: "#9A9DA6" });
  const kt = E.kin(gT, "تنگی، مزاج کو بھی تنگ کر دیتی ہے", 960, 500, 92, at("T19", "تنگی"), null, { hot: [0, 4], hotColor: COL.red });
  tl.to(kt, { scaleX: 0.82, duration: 1.6, ease: "power2.inOut" }, at("T19", "تنگ"));
  // T20 · two tired people: the room at night, each chair lit in turn
  const rm = KIT.room(E, b19.t1 - 0.05, at("T20", "اور پھر آتا") - 0.1, { kb: [1.02, 1.12], pos: "70% 55%" });
  const sp = (x) => div(rm, "", `position:absolute;left:${x - 260}px;top:200px;width:520px;height:760px;border-radius:50%;background:radial-gradient(rgba(255,210,150,.42),rgba(255,210,150,0) 65%);mix-blend-mode:screen;opacity:0`);
  const s1 = sp(1060), s2 = sp(1780);
  tl.to(s1, { opacity: 1, duration: 0.6 }, at("T20", "ایک دن")); tl.to(s1, { opacity: 0.35, duration: 0.6 }, at("T20", "دوسرا")); tl.to(s2, { opacity: 1, duration: 0.6 }, at("T20", "دوسرا"));
  tl.to([s1, s2], { opacity: 0.6, duration: 0.6 }, at("T20", "دونوں"));
  E.ur(rm, "کام", 1060, 250, at("T20", "کام"), null, { color: COL.amber, size: 40, cls: "bare" }); E.ur(rm, "گھر", 1780, 250, at("T20", "گھر"), null, { color: COL.blue, size: 40, cls: "bare" });
  const kq = E.kin(rm, "”تم ٹھیک ہو؟“", 520, 470, 110, at("T20", "تم ٹھیک"), null, { color: "#F5F5F2" }); E.cover(at("T20", "تم ٹھیک") - 0.1, at("T20", "اور پھر آتا") - 0.1);
  const g20 = E.gshot(at("T20", "اور پھر آتا") - 0.1, b20.t1, "silence title", { enter: "zoom" });
  E.kin(g20, "پانچواں دباؤ", 960, 280, 54, g20.t0 + 0.2, null, { color: "#9A9DA6" });
  const ks = E.kin(g20, "خاموشی", 960, 520, 150, at("T20", "خاموشی"), null, { sfx: false, color: "#cfd3da" });
  tl.to(ks, { opacity: 0.45, letterSpacing: "0.12em", duration: 2.2, ease: "sine.inOut" }, at("T20", "خاموشی") + 0.4); sfx(at("T20", "سب سے خاموش"), "music_out", { g: 0 });
  // T21 · the fight is heard, the silence is not
  const g21 = E.gshot(b20.t1 - 0.05, at("T21", "وہ گھر") - 0.1, "waveform", { enter: "push" });
  const N = 90, pts = (amp) => Array.from({ length: N }, (_, i) => `${360 + i * 13.3},${500 + Math.sin(i * 0.9) * amp * Math.sin(i * 0.23) * (0.4 + 0.6 * Math.abs(Math.sin(i * 1.7)))}`).join(" ");
  const wv = E.svg(g21, 1920, 1080, `<polyline class="w" points="${pts(150)}" fill="none" stroke="#FF6B6B" stroke-width="5" stroke-linejoin="round"/>`, "left:0;top:0");
  const w = wv.querySelector(".w"); E.draw(at("T21", "جھگڑے") - 0.1, w, 0.9); sfx(at("T21", "جھگڑے"), "clatter", { g: 0.16 });
  tl.to(w, { attr: { points: pts(2) }, stroke: "#9A9DA6", duration: 0.9, ease: "power2.inOut" }, at("T21", "خاموشی"));
  E.ur(g21, "جھگڑا: سنائی دیتا ہے", 960, 230, at("T21", "جھگڑے"), null, { color: COL.red, size: 42, cls: "bare" });
  E.ur(g21, "خاموشی: نہیں", 960, 760, at("T21", "خاموشی") + 0.2, null, { color: "#9A9DA6", size: 42, cls: "bare" });
  E.kin(g21, "”فائدہ کیا“", 960, 640, 70, at("T21", "فائدہ"), null, { color: "#9A9DA6" });
  E.media(at("T21", "وہ گھر") - 0.1, at("T21", "ایک ہی کمرے") - 0.1, "V_ALONE_A", { tag: "ILLUSTRATIVE", kb: [1.02, 1.1], grade: "saturate(0.6) brightness(0.85)" });
  const rm2 = KIT.room(E, at("T21", "ایک ہی کمرے") - 0.1, at("T21", "میرا خیال") - 0.1, { kb: [1.08, 1.12], pos: "70% 55%" });
  const half = div(rm2, "", "position:absolute;left:1420px;top:0;width:500px;height:1080px;background:rgba(60,110,220,.22);mix-blend-mode:screen;opacity:0");
  const seam = div(rm2, "", "position:absolute;left:1418px;top:0;width:4px;height:1080px;background:rgba(245,245,242,.7);transform-origin:50% 0;box-shadow:0 0 20px rgba(245,245,242,.6)");
  tl.fromTo(seam, { scaleY: 0 }, { scaleY: 1, duration: 1.0, ease: "power2.inOut" }, at("T21", "دو الگ")); tl.to(half, { opacity: 1, duration: 0.8 }, at("T21", "دو الگ"));
  E.kin(rm2, "دو الگ دنیائیں", 600, 470, 90, at("T21", "دو الگ"), null, { color: "#F5F5F2" });
  E.media(at("T21", "میرا خیال") - 0.1, pause("T21", "land").a, "V_ALONE_B", { tag: "ILLUSTRATIVE", kb: [1.02, 1.08], grade: "saturate(0.5) brightness(0.8)" });
  // LAND 3.5 in silence (the khamoshi hairline creeps in), then the reset lands the money/tiredness crack with the music
  const la = pause("T21", "land").a;
  E.reset(la, DUR, "CUP_R4", "بچاؤ کیسے", "BACHAO KAISE", { crackAt: 3.9, phraseAt: 3.6, titleAt: 4.6 });
  sfx(la, "music_out", { g: 0 }); sfx(la + 0.4, "creak", { g: 0.12 });
}
