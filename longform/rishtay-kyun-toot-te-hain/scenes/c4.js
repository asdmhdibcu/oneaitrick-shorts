/* Ch.4 · Paisay, thakan, khamoshi (T18–T21), stage 3: the low cup; the month that empties the pocket; the real page
 * (reportedly) then one counter to 100,000+; what the number holds; lawyers' opinion stamped as opinion; real footage for
 * "tangi"; the rendered room with two drained batteries; a real face for "tum theek ho?"; silence: the cup, the waveform
 * that goes flat, the room that splits into two worlds, the cup again; the reset. */
function buildChapter(E) {
  const { tl, at, pause, blk, div, sfx, COL, DUR } = E;
  const K = KIT, U = K.ur;
  const b18 = blk("T18"), b19 = blk("T19"), b20 = blk("T20"), b21 = blk("T21");

  // T18 · title; the month; Islamabad (real page, reportedly); the counter
  const tMon = at("T18", "جب مہینے"), tIsb = at("T18", "اسلام آباد"), t25 = at("T18", "دو ہزار پچیس");
  const c0 = K.take(E, "CUP_CM3", 0, tMon - 0.1, { sfx: false });
  K.head(E, c0, "PRESSURE 4: MONEY & FATIGUE", 960, 300, 100, at("T18", "چوتھا"), null, { times: ["چوتھا", "دباؤ", "پیسے", "اور", "تھکن"].map((w) => at("T18", w)), hot: [2, 4] });
  sfx(at("T18", "پیسے"), "thud", { g: 0.26 });
  const gM = K.back(E, "RM_HOME", tMon - 0.1, tIsb - 0.1, { blur: 10, br: 0.34 });
  const cal = div(gM, "", "position:absolute;left:560px;top:150px;width:800px;display:grid;grid-template-columns:repeat(6,1fr);gap:12px;opacity:0");
  const cells = Array.from({ length: 30 }, () => div(cal, "", "height:88px;border-radius:14px;background:rgba(245,245,242,.08);border:2px solid rgba(245,245,242,.14)"));
  const wal = div(gM, "", "position:absolute;left:560px;top:760px;width:800px;height:34px;border-radius:17px;background:rgba(245,245,242,.1);overflow:hidden;opacity:0");
  const fill = div(wal, "", "position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(90deg,#FF6B6B,#FFB547);transform-origin:0 50%");
  tl.to([cal, wal], { opacity: 1, duration: 0.4 }, tMon - 0.05); E.appear(tMon - 0.05, "month");
  const tE = at("T18", "خالی");
  cells.forEach((c, i) => tl.to(c, { backgroundColor: i < 24 ? "rgba(200,255,77,.35)" : "rgba(255,107,107,.75)", borderColor: i < 24 ? "rgba(200,255,77,.5)" : "#FF6B6B", duration: 0.12 }, tMon + 0.1 + i * ((tE - tMon) / 30)));
  tl.fromTo(fill, { scaleX: 1 }, { scaleX: 0.03, duration: tE - tMon + 0.2, ease: "power1.in" }, tMon); sfx(tE, "thud", { g: 0.2 });
  const ck = E.svg(gM, 1920, 1080, `<path d="M560 230 L700 300 L760 260 L900 380 L980 330 L1120 460 L1200 410 L1360 520" fill="none" stroke="#F5F5F2" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, "left:0;top:0");
  E.draw(at("T18", "چبھتی"), ck.querySelector("path"), 0.4, "power2.in"); sfx(at("T18", "چبھتی"), "crack", { g: 0.3 });
  K.ev(E, "P9", tIsb - 0.1, t25 - 0.2, { bg: "CUP_HOOK", src: "REAL PAGE · THE NEWS · 16 MAY 2026 · ISLAMABAD · FIGURES “REPORTEDLY”",
    sweeps: [["y23", at("T18", "تئیس")], ["y24", at("T18", "چوبیس")]] });
  const gC = K.back(E, "CUP_CM3", t25 - 0.2, b18.t1, { blur: 14, br: 0.3 });
  const od = E.card(gC, `<div class="k" style="color:#FFB547">REPORTEDLY · ISLAMABAD FAMILY CASES</div><div class="big" style="font-size:170px;color:#F5F5F2;margin-top:10px"><span class="cv">91,000</span><span class="pl" style="color:#C8FF4D;opacity:0">+</span></div><div class="u" style="font-size:56px;color:#C8FF4D">2025</div><div class="u" style="font-size:36px;color:#9A9DA6;margin-top:-20px">خبروں کے مطابق</div>`, 960, 430, t25 - 0.1, null, { color: COL.amber, w: 900 });
  const y5 = at("T18", "ایک لاکھ", 1, "e");
  E.count(od.querySelector(".cv"), at("T18", "ایک لاکھ") - 0.3, y5, 91000, 100000); tl.to(od.querySelector(".pl"), { opacity: 1, duration: 0.2 }, y5); sfx(y5 - 0.6, "ticks", { g: 0.2, d: 0.6 }); sfx(y5, "impact", { g: 0.28 });

  // T19 · what the number holds; the lawyers' opinion, stamped as opinion; real footage for "tangi"
  const tLaw = at("T19", "اور اِن خبروں"), tHome = at("T19", "لیکن ہر گھر");
  const gH = K.over(E, "CUP_CM3", b18.t1 - 0.05, tLaw - 0.1, { dim: 0.55 });
  const hc = E.card(gH, `<div class="u" style="font-size:60px">صرف طلاق کے کیس نہیں</div><div class="u r2" style="font-size:60px;color:#FFB547;margin-top:-24px">خرچے کے کیس بھی</div>`, 960, 430, b18.t1 + 0.1, null, { color: COL.amber });
  tl.fromTo(hc.querySelector(".r2"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, at("T19", "خرچے"));
  const gO = K.back(E, "V_TALK_H2", tLaw - 0.1, tHome - 0.1, { blur: 12, br: 0.32 });
  const oc = E.card(gO, `<div class="u" style="font-size:46px;color:#9A9DA6">وکیلوں کی رائے</div><div class="u" style="font-size:66px;margin-top:-22px"><span class="o1">بے روزگاری</span> • <span class="o2">نشہ</span></div>
    <div style="text-align:center;margin-top:6px"><span class="stp" style="display:inline-block;padding:6px 22px;border:5px solid #FFB547;border-radius:12px;font-family:Mono;font-weight:700;font-size:30px;letter-spacing:.12em;color:#FFB547;transform:rotate(-4deg);opacity:0">OPINION · NOT RESEARCH</span></div>`, 960, 440, at("T19", "وکیل"), null, { color: COL.amber });
  tl.fromTo(oc.querySelector(".o1"), { opacity: 0.15 }, { opacity: 1, duration: 0.3 }, at("T19", "بے روزگاری")); tl.fromTo(oc.querySelector(".o2"), { opacity: 0.15 }, { opacity: 1, duration: 0.3 }, at("T19", "نشے"));
  const tOp = at("T19", "رائے"); tl.fromTo(oc.querySelector(".stp"), { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.in" }, tOp); sfx(tOp + 0.3, "thud", { g: 0.26 });
  const vB = K.vid(E, "V_FAM_B", tHome - 0.1, b19.t1, { dim: 0.32 });
  const tg = E.kin(vB, "تنگی", 960, 330, 170, at("T19", "تنگی"), null, { color: COL.amber });
  tl.to(tg, { scaleX: 0.55, letterSpacing: "-0.05em", duration: 0.5, ease: "power3.in" }, at("T19", "تنگ کر")); sfx(at("T19", "تنگ کر"), "creak", { g: 0.2 });

  // T20 · two drained batteries in the rendered room; a real face for "tum theek ho?"; the fifth pressure
  const tWait = at("T20", "اور دونوں اس"), tFifth = at("T20", "اور پھر آتا");
  const r1 = K.take(E, "RM_HOME", b19.t1 - 0.05, tWait - 0.1, {});
  const bat = (x, t, col) => { const g = div(r1, "", `position:absolute;left:${x}px;top:330px;width:120px;height:220px;opacity:0`);
    E.svg(g, 120, 220, `<rect x="38" y="0" width="44" height="18" rx="5" fill="#F5F5F2" opacity=".6"/><rect x="6" y="16" width="108" height="200" rx="18" fill="rgba(11,12,16,.6)" stroke="#F5F5F2" stroke-width="5" opacity=".9"/>`, "left:0;top:0");
    const lv = div(g, "", `position:absolute;left:16px;bottom:14px;width:88px;height:176px;border-radius:10px;background:${col};transform-origin:50% 100%`);
    tl.to(g, { opacity: 1, duration: 0.4 }, t); tl.fromTo(lv, { scaleY: 1 }, { scaleY: 0.12, duration: 2.2, ease: "power1.in" }, t + 0.3); tl.to(lv, { backgroundColor: "#FF6B6B", duration: 0.6 }, t + 1.8); E.appear(t, "battery"); sfx(t, "pop", { g: 0.12 }); return g; };
  bat(600, at("T20", "ایک دن"), "#7CC4FF"); bat(1200, at("T20", "دوسرا دن"), "#FF7AC6");
  E.kin(r1, "دونوں تھکے ہوئے", 960, 220, 92, at("T20", "دونوں تھکے"), null, { stagger: 0.16, hot: [1, 2], hotColor: COL.amber });
  const vF = K.vid(E, "V_TALK_F3", tWait - 0.1, tFifth - 0.1, { dim: 0.28 });
  E.kin(vF, "”تم ٹھیک ہو؟“", 960, 300, 120, at("T20", "تم ٹھیک"), null, { stagger: 0.18, color: COL.ink });
  const c4 = K.take(E, "CUP_CM4", tFifth - 0.1, b20.t1, {});
  K.head(E, c4, "PRESSURE 5: SILENCE", 960, 300, 110, at("T20", "پانچواں"), null, { times: [at("T20", "پانچواں"), at("T20", "دباؤ"), at("T20", "خاموشی")], hot: [2], hotColor: "#9AA7C7" });

  // T21 · the waveform that goes flat; the room that splits into two worlds; the cup; the reset (R4 carries the land)
  const tHouse = at("T21", "وہ گھر"), tMine = at("T21", "میرا خیال"), la = pause("T21", "land").a;
  const gW = K.back(E, "RM_QUIET", b20.t1 - 0.05, tHouse - 0.1, { blur: 12, br: 0.3 });
  const N = 56, wv = div(gW, "", "position:absolute;left:300px;top:300px;width:1320px;height:320px;display:flex;align-items:center;gap:8px;opacity:0");
  const bars = Array.from({ length: N }, () => div(wv, "", "flex:1;height:300px;border-radius:8px;background:linear-gradient(180deg,#FF6B6B,#FFB547);transform:scaleY(.06)"));
  const tFight = at("T21", "جھگڑے"), tSil = at("T21", "خاموشی کی");
  tl.to(wv, { opacity: 1, duration: 0.3 }, b20.t1); E.appear(b20.t1, "waveform");
  const R = E.rnd(9); for (let k = 0; k < 7; k++) bars.forEach((b, i) => tl.to(b, { scaleY: 0.15 + R() * 0.85 * (0.6 + 0.4 * Math.sin(i / 5 + k)), duration: 0.3, ease: "sine.inOut" }, tFight + k * 0.3));
  tl.to(bars, { scaleY: 0.03, filter: "saturate(0) brightness(.75)", duration: 0.5, ease: "power2.in" }, tSil); sfx(tSil, "thud", { g: 0.12 });
  E.kin(gW, "”فائدہ کیا“", 960, 760, 90, at("T21", "فائدہ"), null, { color: "#9AA7C7" });
  const r2 = K.take(E, "RM_QUIET", tHouse - 0.1, tMine - 0.1, {});
  const tTwo = at("T21", "دو الگ");
  const lft = div(r2, "", "position:absolute;left:0;top:0;width:960px;height:1080px;background:rgba(124,196,255,.16);opacity:0"), rgt = div(r2, "", "position:absolute;left:960px;top:0;width:960px;height:1080px;background:rgba(255,181,71,.14);opacity:0");
  const ln = div(r2, "", "position:absolute;left:957px;top:0;width:6px;height:1080px;background:#F5F5F2;transform-origin:50% 0;box-shadow:0 0 24px rgba(245,245,242,.6)");
  tl.fromTo(ln, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: "power2.inOut" }, tTwo - 0.2); tl.to([lft, rgt], { opacity: 1, duration: 0.6 }, tTwo); sfx(tTwo, "whoosh", { g: 0.16 }); E.appear(tTwo, "split");
  E.kin(r2, "دو الگ دنیائیں", 960, 260, 100, tTwo, null, { stagger: 0.2 });
  const c2 = K.take(E, "CUP_CM2", tMine - 0.1, la, {});
  E.kin(c2, "لڑائی کے بعد کی خاموشی", 960, 300, 96, at("T21", "لڑائی کے بعد"), null, { stagger: 0.14, hot: [4], hotColor: "#9AA7C7" });
  E.reset(la, DUR, "CUP_R4", "HOW TO SAVE IT", null, { crackAt: 3.9, phraseAt: 3.6, titleAt: 4.6 });
}
