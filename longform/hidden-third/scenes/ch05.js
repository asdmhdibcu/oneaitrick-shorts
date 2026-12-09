/* Chapter 5 · The pill (fake and laced medicine). */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [124, 196, 255], 0.1, 0.35);

  // ===== A · "Medicine." (0 – 6.7) =====
  const tB = W("In") - 0.15;
  const a = E.beat(0.05, tB, "iris", "whipL");
  const eyes = E.ic(a, "eyes", 960, 420, 220, "opacity:0");
  E.popIn(0.3, eyes); E.sfx(0.3, "pop", { g: 0.3 });
  const nv = E.lbl(a, "MOST PEOPLE NEVER SEE THIS COMING", 960, 600, "opacity:0;font-size:30px;color:var(--ink)");
  E.fadeIn(W("never") - 0.1, nv);
  tl.to([eyes, nv], { opacity: 0, y: -40, duration: 0.35 }, W("Medicine.") - 0.35);
  const pill = E.ic(a, "pill", 960, 430, 300, "opacity:0");
  E.popIn(W("Medicine.") - 0.1, pill, 0, { rotation: -40 });
  const mt = E.hl(a, "MEDICINE", 960, 690, 120, "opacity:0;color:var(--teal)");
  E.popIn(W("Medicine.") - 0.05, mt); E.sfx(W("Medicine.") - 0.1, "hit", { g: 0.4 });
  E.bob(pill, W("Medicine."), tB, 12, 2.2);

  // ===== B · it's expensive, so people look for a cheaper box (6.8 – 19.2) =====
  const tC = W("Mariana's") - 0.15;
  const b = E.beat(tB, tC, "whipL", "whipL");
  // a medicine box with a price tag
  const box = E.div(b, "abs", "left:300px;top:250px;width:420px;height:300px;border-radius:20px;background:linear-gradient(160deg,#E9E7E0,#d9cfbf);box-shadow:0 30px 80px rgba(0,0,0,0.55);opacity:0");
  E.div(box, "abs", "left:0;right:0;top:0;height:70px;border-radius:20px 20px 0 0;background:var(--teal)");
  E.div(box, "abs", "left:30px;top:100px;font-size:44px;font-weight:900;color:#1b1815", "MEDICINE");
  E.div(box, "abs", "left:32px;top:160px;font-family:Mono,monospace;font-size:22px;font-weight:700;color:#6b6155;letter-spacing:0.1em", "30 TABLETS");
  E.ic(box, "pill", 340, 220, 110);
  E.slideIn(W("medicine", 2) - 0.2, box, { y: 60 });
  const price = E.big(b, "$12", 510, 690, 150, "var(--amber)", "opacity:0");
  E.popIn(W("expensive.") - 0.25, price);
  E.count(price, W("expensive.") - 0.2, W("expensive.") + 0.6, 12, 140, (v) => "$" + Math.round(v));
  E.count(price, W("expensive.", 2) - 0.2, W("expensive.", 2) + 0.6, 140, 480, (v) => "$" + Math.round(v));
  E.sfx(W("expensive.") - 0.2, "ticks", { g: 0.25, d: 0.8 }); E.sfx(W("expensive.", 2) - 0.2, "ticks", { g: 0.3, d: 0.8 });
  E.shake(price, W("expensive.", 2) + 0.4, 0.4, 8);
  tl.to(price, { color: "#FF6B6B", duration: 0.2 }, W("expensive.", 2) + 0.2);
  const cheap = E.tag(b, "LOOKING FOR A CHEAPER BOX", 510, 840, "var(--teal)", "opacity:0;font-size:28px");
  E.popIn(W("cheaper") - 0.1, cheap);
  // three places people go
  [["store", "A MARKET STALL", "market"], ["hospital", "A PHARMACY ACROSS THE BORDER", "pharmacy"], ["desktop", "A WEBSITE", "website."]].forEach(([icn, t, w], i) => {
    const row = E.div(b, "abs", `left:900px;top:${250 + i * 200}px;width:880px;height:170px;border-radius:26px;background:rgba(245,245,242,0.06);border:2px solid rgba(245,245,242,0.12);opacity:0`);
    E.photoIc(E.ic(row, icn, 90, 85, 130), { store: "P085", hospital: "P086", desktop: "P054" }[icn]); E.div(row, "abs", "left:180px;top:62px;font-size:38px;font-weight:900;white-space:nowrap", t);
    E.slideIn(W(w) - 0.15, row, { x: 80 }); E.sfx(W(w) - 0.15, "pop", { g: 0.3 });
  });

  // ===== C · the amoxicillin lab in India (19.3 – 31.2) =====
  const tD = W("And") - 0.15;
  const c = E.beat(tC, tD, "whipL", "zoom");
  E.mood(tC, [255, 181, 71], 1.0, 0.4);
  const lab = E.ic(c, "labcoat", 330, 400, 230, "opacity:0"), tt = E.ic(c, "testtube", 470, 470, 130, "opacity:0");
  E.popIn(W("lab") - 0.15, [lab, tt], 0.12);
  const ind = E.tag(c, "INDIA", 380, 610, "var(--amber)", "opacity:0;font-size:30px"); E.popIn(W("India") - 0.1, ind); E.sfx(W("India") - 0.1, "pin", { g: 0.3 });
  // the capsule
  const cap = E.div(c, "abs", "left:760px;top:300px;width:560px;height:200px;opacity:0");
  const capL = E.div(cap, "abs", "left:0;top:0;width:280px;height:200px;border-radius:100px 0 0 100px;background:linear-gradient(180deg,#ff8a7a,#d4463c)");
  const capR = E.div(cap, "abs", "left:280px;top:0;width:280px;height:200px;border-radius:0 100px 100px 0;background:linear-gradient(180deg,#fff5e6,#d9cbb4)");
  E.div(cap, "abs", "left:0;right:0;top:30px;height:36px;border-radius:30px;margin:0 50px;background:rgba(255,255,255,0.35)");
  E.slideIn(W("making") - 0.2, cap, { y: 60 });
  const capN = E.hl(c, "“AMOXICILLIN”", 1040, 600, 72, "opacity:0");
  const capS = E.lbl(c, "A VERY COMMON ANTIBIOTIC", 1040, 680, "opacity:0;font-size:28px");
  E.popIn(W("amoxicillin,") - 0.1, capN); E.fadeIn(W("common") - 0.2, capS);
  // it opens: nothing inside
  tl.to(capL, { x: -120, rotation: -14, duration: 0.5, ease: "power3.out" }, W("no") - 0.1);
  tl.to(capR, { x: 120, rotation: 14, duration: 0.5, ease: "power3.out" }, W("no") - 0.1);
  E.sfx(W("no") - 0.1, "crack", { g: 0.35 });
  tl.to([capN, capS], { opacity: 0, duration: 0.3 }, W("no") - 0.1);
  const nom = E.stamp(c, "NO MEDICINE", 1040, 640, W("medicine", 3) - 0.05, "var(--red)", 80);
  tl.to(nom, { opacity: 0, duration: 0.25 }, W("powder,") - 0.35);
  // just powder + food coloring
  const pile = E.svg(c, 560, 200, `<path d="M20 190 Q140 60 280 40 Q420 60 540 190 Z" fill="#efe5d3"/>`, "left:760px;top:330px;opacity:0");
  tl.to(cap, { opacity: 0, y: -60, duration: 0.4 }, W("powder,") - 0.4);
  tl.fromTo(pile, { opacity: 0, scaleY: 0.2, transformOrigin: "50% 100%" }, { opacity: 1, scaleY: 1, duration: 0.5, ease: "back.out(1.6)" }, W("powder,") - 0.15);
  const pw = E.tag(c, "POWDER", 1040, 580, "var(--cream)", "opacity:0;font-size:28px"); E.popIn(W("powder,") - 0.05, pw);
  const drop = E.ic(c, "drop", 1040, 220, 110, "opacity:0");
  tl.fromTo(drop, { opacity: 0, y: -120 }, { opacity: 1, y: 60, duration: 0.5, ease: "power2.in" }, W("food") - 0.35);
  tl.to(drop, { opacity: 0, duration: 0.2 }, W("food") + 0.15);
  tl.to(pile.querySelector("path"), { attr: { fill: "#ff8a7a" }, duration: 0.6 }, W("coloring,") - 0.1);
  E.sfx(W("food") + 0.1, "drop", { g: 0.35 });
  const fc = E.tag(c, "+ FOOD COLORING", 1040, 640, "#ff8a7a", "opacity:0;font-size:28px"); E.popIn(W("coloring,") - 0.05, fc);
  const ok = E.ic(c, "check", 1400, 420, 120, "opacity:0"); E.popIn(W("looked") - 0.05, ok);
  const okT = E.lbl(c, "LOOKS RIGHT", 1400, 520, "opacity:0;font-size:26px;color:var(--ink)"); E.fadeIn(W("right.") - 0.1, okT);
  E.evidence(c, 140, 700, { org: "Mariana's team · India", line: "A lab making fake amoxicillin: powder and food coloring.", hers: true, rot: -1.5, w: 600, size: 30 }, W("Just") - 0.3);

  // ===== D · that's the SAFE version (31.3 – 34.8) =====
  E.statement(tD, W("Mexico,") - 0.35, "And that's the <em>SAFE</em> version.", { size: 130, times: [W("And"), P("that's the SAFE"), W("the", 2), W("SAFE"), W("version.")], sfx: "thud" });

  // ===== E · LA Times tests pills in Mexico (34.9 – 47.9) =====
  const tF = W("Mariana's", 2) - 0.15;
  const e = E.beat(W("Mexico,") - 0.35, tF, "zoom", "whipL");
  E.mood(W("Mexico,"), [255, 107, 107], 1.0, 0.4);
  const mw = E.div(e, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M = E.map(mw, "na", 0, 60, 0.75, { fill: "rgba(245,245,242,0.07)" });
  M.hi("Mexico", "rgba(255,107,107,0.35)", W("Mexico,") - 0.1);
  const mx = E.tag(e, "MEXICO · TOURIST TOWNS", 600, 880, "var(--red)", "opacity:0;font-size:28px"); E.popIn(W("tourist") - 0.1, mx);
  E.evidence(e, 1200, 120, { org: "Los Angeles Times · 2023", line: "Bought pills at regular pharmacies in tourist towns and had them tested.", date: "Backed by a UCLA study", rot: 1.5, w: 600, size: 32 }, W("Times") - 0.3, W("Pills", 2) - W("Times") - 0.1);
  // two test results
  tl.to(mw, { opacity: 0.25, duration: 0.4 }, W("Pills", 2) - 0.4);
  const result = (y, sold, found, t0, t1, col) => {
    const r = E.div(e, "abs", `left:1000px;top:${y}px;width:820px;height:170px;opacity:0`);
    E.ic(r, "pill", 80, 85, 120);
    E.div(r, "abs", "left:170px;top:22px;font-family:Mono,monospace;font-weight:700;font-size:22px;letter-spacing:0.14em;color:var(--muted)", "SOLD AS");
    E.div(r, "abs", "left:170px;top:56px;font-size:54px;font-weight:900", sold);
    const fd = E.div(r, "abs", "left:500px;top:30px;padding:16px 26px;border-radius:14px;background:" + col + ";color:#140f0d;font-size:44px;font-weight:900;opacity:0", "FOUND: " + found);
    E.slideIn(t0 - 0.15, r, { x: 80 });
    tl.fromTo(fd, { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, duration: 0.25, ease: "power4.in" }, t1 - 0.15);
    E.sfx(t1, "stamp", { g: 0.5 }); E.shake(r, t1 + 0.05, 0.35, 8);
    return r;
  };
  const r1 = result(400, "PAINKILLER", "FENTANYL", W("Pills", 2), W("fentanyl"), "#FF6B6B");
  result(620, "ADDERALL", "METH", W("Pills", 3), W("meth."), "#ff8a3a");
  const lt = E.ic(e, "testtube", 860, 560, 120, "opacity:0");
  E.popIn(W("tested.") - 0.1, lt);

  // ===== F · cartels pushing fakes (48.2 – 55.6) =====
  const tG = P("And this, this") - 0.15;
  const f = E.beat(tF, tG, "whipL", "whipL");
  const nodes = E.chain(f, [{ icon: "alembic", label: "SAME LAB" }, { icon: "package", label: "FAKE PILLS" }, { icon: "store", label: "PHARMACY" }], 520, 400, 440);
  E.popIn(W("cartels") - 0.1, nodes[0]); E.popIn(W("fakes") - 0.1, nodes[1]); E.popIn(W("pharmacies,", 2) - 0.1, nodes[2]);
  [0, 1].forEach((k) => { const ar = E.svg(f, 200, 40, `<path d="M10 20 H170 M150 6 L172 20 L150 34" stroke="#C8FF4D" stroke-width="6" fill="none" stroke-linecap="round"/>`, `left:${640 + k * 440}px;top:380px`); E.draw((k ? W("pharmacies,", 2) : W("fakes")) - 0.2, ar.querySelectorAll("path"), 0.4); });
  const sl = E.tag(f, "MADE WHERE STREET DRUGS ARE MADE", 960, 610, "var(--red)", "opacity:0;font-size:32px"); E.popIn(W("street") - 0.1, sl);
  E.evidence(f, 660, 700, { org: "Mariana's own reporting", line: "Cartels pushing their fakes into pharmacies.", hers: true, rot: -1, w: 600, size: 32 }, W("reporting") - 0.2);

  // ===== G · WHO: at least 1 in 10 (55.7 – 66.6) =====
  const tH = P("So, buy") - 0.15;
  const g = E.beat(tG, tH, "whipL", "up");
  E.mood(tG, [255, 181, 71], 1.0, 0.4);
  const far = E.hl(g, "NOT A FAR-AWAY PROBLEM", 960, 170, 84, "opacity:0"); E.popIn(W("far-away") - 0.15, far);
  const pills = []; for (let i = 0; i < 10; i++) pills.push(E.ic(g, "pill", 300 + i * 147, 330, 120, "opacity:0"));
  E.popIn(W("World") - 0.1, pills, 0.05); E.sfx(W("World") - 0.1, "pops", { g: 0.3 });
  const ring = E.div(g, "abs", "left:1543px;top:250px;width:160px;height:160px;border-radius:50%;border:6px solid var(--red);opacity:0");
  tl.fromTo(ring, { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, W("one", 2) - 0.1);
  tl.set(pills[9], { filter: "hue-rotate(150deg) saturate(1.8)" }, W("one", 2) - 0.05);
  E.sfx(W("one", 2) - 0.1, "hit", { g: 0.35 });
  const ot = E.big(g, "1 in 10", 960, 530, 150, "var(--amber)", "opacity:0"); E.popIn(W("ten") - 0.2, ot);
  const ol = E.lbl(g, "MEDICINES IN LOW- AND MIDDLE-INCOME COUNTRIES", 960, 635, "opacity:0;font-size:28px;color:var(--ink)"); E.fadeIn(W("medicines") - 0.1, ol);
  const sf = E.tag(g, "SUBSTANDARD OR FAKE", 960, 700, "var(--red)", "opacity:0;font-size:32px"); E.popIn(W("substandard") - 0.1, sf);
  E.evidence(g, 1330, 760, { org: "WHO research · 2017", line: "About 1 in 10 medical products in low- and middle-income countries is substandard or falsified.", rot: 1.5, w: 480, size: 26 }, W("estimates") - 0.3);

  // ===== H · what to do (66.7 – end) =====
  const h = E.beat(tH, null, "up");
  E.mood(tH, [124, 196, 255], 1.0, 0.45);
  [["Buy from a licensed pharmacy", "buy", "hospital"], ["Keep the box", "keep", "package"], ["Price too good to be true?", "price", "moneybag"]].forEach(([t, w, icn], i) => {
    const row = E.div(h, "abs", `left:420px;top:${200 + i * 170}px;width:1100px;height:140px;opacity:0`);
    E.ic(row, icn, 70, 70, 120); E.div(row, "abs", "left:160px;top:38px;font-size:60px;font-weight:900;white-space:nowrap", t);
    E.slideIn(W(w) - 0.12, row, { x: -60 }); E.sfx(W(w) - 0.1, "tick", { g: 0.35 });
  });
  const ans = E.hl(h, "It probably isn't medicine.", 960, 800, 84, "opacity:0;color:var(--red)");
  E.popIn(W("probably") - 0.2, ans); E.sfx(W("probably") - 0.2, "thud", { g: 0.4 });

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(eyes, pill);
  E.bg(a, [["P089", 0.05, W("Medicine.") - 0.15, { dim: 0.45, tag: "ILLUSTRATIVE", tagc: "il" }], ["P088", W("Medicine.") - 0.15, tB, { dim: 0.35, tag: "ILLUSTRATIVE", tagc: "il" }]], 0.05, tB);
  E.bg(b, [["P085", tB, W("expensive.", 2) - 0.3, { dim: 0.66 }], ["P084", W("expensive.", 2) - 0.3, W("market") - 0.2, { dim: 0.66, tag: "ILLUSTRATIVE", tagc: "il" }], ["P083", W("market") - 0.2, W("pharmacy") - 0.2, { dim: 0.62, tag: "ILLUSTRATIVE", tagc: "il" }],
    ["P086", W("pharmacy") - 0.2, tC, { dim: 0.62, tag: "ILLUSTRATIVE · A PHARMACY", tagc: "il" }]], tB, tC);
  E.bg(e, [["P089", W("Mexico,") - 0.35, W("Pills", 2) - 0.4, { dim: 0.62, tag: "ILLUSTRATIVE · A PHARMACY SHELF", tagc: "il" }]], W("Mexico,") - 0.35, W("Pills", 2) - 0.4);
  hide([...f.children].filter((x) => x !== sl)); sl.style.top = "850px";
  E.card(f, "P092", tF + 0.05, tG, { w: 1400, y: 120 });
  hide([...g.children].filter((x) => x !== far));
  E.bg(g, [["P094", tG, W("World") - 0.1, { dim: 0.45, tag: "WORLD HEALTH ORGANIZATION, GENEVA" }], ["P093", W("World") - 0.1, W("one", 2) - 0.3, { dim: 0.4, tag: "WORLD HEALTH ORGANIZATION" }]], tG, W("one", 2) - 0.3);
  E.card(g, "P096", W("one", 2) - 0.3, tH, { w: 1450, y: 160 });
  E.hideAt(W("one", 2) - 0.4, far);
  E.bg(h, [["P087", tH, E.DUR, { dim: 0.74, tag: "ILLUSTRATIVE · A PHARMACIST (ARCHIVE PHOTO)", tagc: "il" }]], tH, E.DUR);
  hide(lab, tt);
  E.backdrop([["P088", tC, tC + 9.5, { tag: "ILLUSTRATIVE", tagc: "il" }], ["P089", tC + 9.4, tD + 0.3, { ms: 1, tag: "ILLUSTRATIVE", tagc: "il" }], ["P086", tD, W("Mexico,")], ["P088", W("Pills", 2) - 0.5, tF + 0.3, { ms: 2, tag: "ILLUSTRATIVE", tagc: "il" }],
    ["P085", tF, tG + 0.3], ["P094", tG, tH + 0.3]]);
}
