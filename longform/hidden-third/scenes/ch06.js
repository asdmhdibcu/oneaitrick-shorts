/* Chapter 6 · Made in a doctor's office (opioids -> heroin -> fentanyl, the chain, Portugal). */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 107, 107], 0.1, 0.4);

  // ===== A · not a cartel lab: a doctor's office (0 – 10.2) =====
  const tB = P("In the late") - 0.15;
  const a = E.beat(0.05, tB, "zoom", "whipL");
  const fen = E.hl(a, "FENTANYL", 960, 470, 190, "opacity:0;color:var(--red)");
  E.popIn(W("Fentanyl.") - 0.1, fen); E.sfx(W("Fentanyl.") - 0.1, "sub", { g: 0.5 });
  tl.to(fen, { opacity: 0, y: -80, duration: 0.35 }, W("cartel") - 0.45);
  const lab = E.ic(a, "alembic", 560, 430, 260, "opacity:0");
  const lt = E.lbl(a, "A CARTEL LAB", 560, 620, "opacity:0;font-size:30px;color:var(--ink)");
  E.popIn(W("cartel") - 0.2, [lab, lt], 0.1);
  const x1 = E.ic(a, "cross", 560, 430, 200, "opacity:0"); E.popIn(W("lab.") - 0.05, x1); E.sfx(W("lab.") - 0.05, "thud", { g: 0.35 });
  tl.to([lab, lt], { opacity: 0.3, duration: 0.3 }, W("lab.") + 0.1);
  const doc = E.ic(a, "stethoscope", 1360, 410, 260, "opacity:0"), off = E.ic(a, "hospital", 1500, 500, 150, "opacity:0");
  const dt = E.lbl(a, "A DOCTOR'S OFFICE", 1380, 620, "opacity:0;font-size:30px;color:var(--teal)");
  E.popIn(P("doctor's office") - 0.2, [doc, off, dt], 0.1);
  E.mood(P("It started"), [124, 196, 255], 0.8, 0.35);

  // ===== B · Purdue sells OxyContin as safe (10.3 – 21.4) =====
  const tC = W("Florida,") - 0.2;
  const b = E.beat(tB, tC, "whipL", "whipL");
  const yr = E.tag(b, "LATE 1990s", 360, 160, "var(--amber)", "opacity:0;font-size:34px"); E.popIn(W("1990s,") - 0.1, yr);
  const co = E.div(b, "abs", "left:150px;top:240px;width:520px;padding:30px 34px;border-radius:22px;background:#14161D;border:2px solid rgba(245,245,242,0.18);opacity:0");
  E.ic(co, "office", 64, 64, 100);
  E.div(co, "", "margin-left:120px;font-size:46px;font-weight:900;line-height:1.05", "Purdue Pharma");
  E.div(co, "", "margin-left:120px;margin-top:8px;font-family:Mono,monospace;font-size:20px;letter-spacing:0.12em;color:var(--muted)", "A DRUG COMPANY");
  E.slideIn(W("Purdue") - 0.2, co, { x: -60 });
  // the bottle
  const bot = E.div(b, "abs", "left:830px;top:200px;width:300px;height:420px;opacity:0");
  E.div(bot, "abs", "left:60px;top:0;width:180px;height:70px;border-radius:12px;background:#e9e2d6");
  E.div(bot, "abs", "left:20px;top:60px;width:260px;height:360px;border-radius:30px;background:linear-gradient(180deg,rgba(255,160,70,0.85),rgba(200,100,30,0.85))");
  E.div(bot, "abs", "left:20px;top:150px;width:260px;height:150px;background:#E9E7E0;color:#1b1815;text-align:center;padding-top:28px;font-size:40px;font-weight:900;box-sizing:border-box", "OxyContin<div style='font-family:Mono,monospace;font-size:18px;letter-spacing:0.12em;color:#6b6155;margin-top:8px'>PAINKILLER</div>");
  E.slideIn(W("painkiller,") - 0.2, bot, { y: 80 });
  const safe = E.stamp(b, "“SAFE”", 980, 700, W("safe.") - 0.05, "var(--teal)", 90);
  // doctors gave it out for everything
  const st = E.ic(b, "stethoscope", 1480, 230, 150, "opacity:0"); E.popIn(W("Doctors") - 0.15, st);
  [["BACK PAIN", "back"], ["AFTER SURGERY", "after"], ["ALMOST EVERYTHING", "almost"]].forEach(([t, w], i) => {
    const r = E.tag(b, t, 1480, 400 + i * 120, i === 2 ? "var(--red)" : "var(--ink)", "opacity:0;font-size:36px");
    E.popIn(W(w) - 0.1, r); E.sfx(W(w) - 0.1, "pop", { g: 0.28 });
  });
  const pl = []; for (let i = 0; i < 8; i++) pl.push(E.ic(b, "pill", 1250 + (i % 4) * 150, 830 + Math.floor(i / 4) * 90, 90, "opacity:0"));
  E.popIn(W("everything.") - 0.1, pl, 0.05); E.sfx(W("everything.") - 0.1, "pops", { g: 0.3 });

  // ===== C · Florida pain clinics, the guilty plea (21.5 – 32.9) =====
  const tD = P("When the pills") - 0.15;
  const c = E.beat(tC, tD, "whipL", "push");
  const mw = E.div(c, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M = E.map(mw, "na", 160, 90, 1, { fill: "rgba(245,245,242,0.07)" });
  M.pin("florida", "FLORIDA", W("Florida,"), "#C8FF4D", "l");
  tl.to(mw, { opacity: 0.22, duration: 0.4 }, W("undercover") - 0.2);
  const det = E.ic(c, "detective", 330, 420, 220, "opacity:0"); E.popIn(W("undercover") - 0.1, det);
  const sign = E.div(c, "abs", "left:560px;top:250px;width:600px;padding:26px 0;text-align:center;border-radius:16px;background:#E9E7E0;color:#1b1815;font-size:66px;font-weight:900;letter-spacing:-0.01em;opacity:0", "PAIN CLINIC");
  E.slideIn(W("clinics") - 0.25, sign, { y: -60 }); E.sfx(W("clinics") - 0.2, "clank", { g: 0.3 });
  const pour = []; for (let i = 0; i < 14; i++) pour.push(E.ic(c, "pill", 600 + (i * 83) % 520, 470 + (i * 47) % 260, 80, "opacity:0"));
  tl.fromTo(pour, { opacity: 0, y: -260, rotation: -60 }, { opacity: 1, y: 0, rotation: 0, duration: 0.6, ease: "bounce.out", stagger: 0.06 }, W("handed") - 0.1);
  E.sfx(W("handed"), "pops", { g: 0.35 });
  E.quote(W("words,") - 0.1, W("Purdue", 2) - 0.25, "Like Tic Tacs.", "Mariana van Zeller", { size: 110, cps: 0.06 });
  tl.to([det, sign, ...pour], { opacity: 0.2, duration: 0.3 }, W("Purdue", 2) - 0.3);
  E.evidence(c, 1020, 380, { org: "CBS News · 24 Nov 2020", line: "Purdue Pharma pleaded guilty to three federal crimes over how it sold OxyContin.", rot: 1.5, w: 680, size: 34 }, W("Purdue", 2) - 0.2);
  E.stamp(c, "GUILTY", 1360, 790, W("guilty") - 0.05, "var(--red)", 110);

  // ===== D · pills get harder to get -> heroin -> cartels (33.0 – 40.6) =====
  const tE = W("Then") - 0.15;
  const d = E.beat(tD, tE, "push", "zoom");
  E.mood(tD, [255, 181, 71], 0.8, 0.4);
  const pp = E.ic(d, "pill", 360, 420, 220, "opacity:0"), lk = E.ic(d, "locked", 430, 500, 120, "opacity:0");
  E.popIn(W("pills", 3) - 0.1, pp); E.popIn(W("harder") - 0.1, lk);
  const hl1 = E.lbl(d, "HARDER TO GET", 380, 640, "opacity:0;font-size:30px;color:var(--ink)"); E.fadeIn(W("harder") - 0.1, hl1);
  const walkers = [0, 1, 2].map((i) => E.ic(d, "walker", 700 + i * 90, 470, 130, "opacity:0"));
  tl.fromTo(walkers, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.12 }, W("people") - 0.2);
  tl.to(walkers, { x: 200, duration: 1.2, ease: "power1.inOut" }, W("moved") - 0.3);
  const hook = E.tag(d, "ALREADY HOOKED", 790, 640, "var(--amber)", "opacity:0;font-size:28px"); E.popIn(W("hooked") - 0.1, hook);
  const her = E.hl(d, "HEROIN", 1460, 470, 120, "opacity:0;color:var(--red)"); E.popIn(W("heroin.") - 0.1, her); E.sfx(W("heroin.") - 0.1, "hit", { g: 0.4 });
  const mb = E.ic(d, "moneybag", 1460, 760, 170, "opacity:0"); E.popIn(W("cartels") - 0.1, mb);
  const bo = E.tag(d, "A BUSINESS OPPORTUNITY", 1460, 900, "var(--amber)", "opacity:0;font-size:30px"); E.popIn(W("business") - 0.1, bo);
  E.sfx(W("business"), "coins", { g: 0.35 });

  // ===== E · heroin vs fentanyl (40.7 – 56.5) =====
  const tF = P("Mariana says one") - 0.15;
  const e = E.beat(tE, tF, "zoom", "whipL");
  E.mood(tE, [255, 107, 107], 0.8, 0.4);
  const ftop = E.hl(e, "THEN CAME FENTANYL", 960, 140, 90, "opacity:0;color:var(--red)"); E.popIn(W("fentanyl.", 2) - 0.2, ftop);
  tl.to(ftop, { opacity: 0, duration: 0.3 }, W("love") - 0.2);
  const why = E.hl(e, "WHY CARTELS LOVE IT", 960, 140, 76, "opacity:0"); E.fadeIn(W("love") - 0.1, why);
  const colL = E.div(e, "abs", "left:150px;top:240px;width:760px;height:680px;border-radius:30px;background:rgba(245,245,242,0.05);opacity:0");
  const colR = E.div(e, "abs", "left:1010px;top:240px;width:760px;height:680px;border-radius:30px;background:rgba(255,107,107,0.08);border:2px solid rgba(255,107,107,0.3);opacity:0");
  E.div(colL, "abs", "left:40px;top:30px;font-size:60px;font-weight:900", "HEROIN"); E.div(colR, "abs", "left:40px;top:30px;font-size:60px;font-weight:900;color:var(--red)", "FENTANYL");
  E.fadeIn(W("heroin", 2) - 0.2, colL); E.fadeIn(W("Fentanyl", 3) - 0.2, colR);
  const leftItems = [["hibiscus", "FROM POPPIES", "poppies."], ["herb", "A CROP: NEEDS LAND", "land"], ["sun", "GOOD WEATHER", "weather."]].map(([icn, t, w], i) => {
    const r = E.div(colL, "abs", `left:40px;top:${150 + i * 170}px;width:680px;height:140px;opacity:0`);
    E.ic(r, icn, 60, 70, 110); E.div(r, "abs", "left:140px;top:44px;font-size:42px;font-weight:800;white-space:nowrap", t);
    E.slideIn(W(w) - 0.15, r, { x: -40 }); E.sfx(W(w) - 0.15, "pop", { g: 0.25 }); return r;
  });
  [["testtube", "SYNTHETIC", "synthetic."], ["alembic", "MADE FROM CHEMICALS", "chemicals,"], ["labcoat", "IN A LAB", "lab."]].forEach(([icn, t, w], i) => {
    const r = E.div(colR, "abs", `left:40px;top:${150 + i * 170}px;width:680px;height:140px;opacity:0`);
    E.ic(r, icn, 60, 70, 110); E.div(r, "abs", "left:140px;top:44px;font-size:42px;font-weight:800;white-space:nowrap", t);
    E.slideIn((w === "lab." ? W("lab.", 2) : W(w)) - 0.15, r, { x: 40 }); E.sfx((w === "lab." ? W("lab.", 2) : W(w)) - 0.15, "pop", { g: 0.25 });
  });
  // No farm. No seasons. No bad harvest.
  [["NO FARM", 1], ["NO SEASONS", 2], ["NO BAD HARVEST", 3]].forEach(([t, k], i) => {
    const sx = E.div(colL, "abs", `left:30px;top:${216 + i * 170}px;width:700px;height:8px;border-radius:4px;background:var(--red);transform-origin:0 50%;transform:scaleX(0)`);
    tl.to(sx, { scaleX: 1, duration: 0.3, ease: "power3.out" }, W("No", k) - 0.05);
    E.sfx(W("No", k), "zap", { g: 0.3 });
    const tg = E.tag(e, t, 960, 140, "var(--red)", "opacity:0;font-size:60px");
    if (k === 1) tl.to(why, { opacity: 0, duration: 0.15 }, W("No", 1) - 0.15);
    tl.fromTo(tg, { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.2 }, W("No", k) - 0.05);
    if (k < 3) tl.to(tg, { opacity: 0, duration: 0.15 }, W("No", k + 1) - 0.12);
  });
  tl.to(leftItems, { opacity: 0.35, duration: 0.3 }, W("harvest.") + 0.2);

  // ===== F · the $40,000 chemist (56.6 – 64.6) =====
  const tG = P("After years") - 0.15;
  const f = E.beat(tF, tG, "whipL", "whipL");
  E.mood(tF, [255, 181, 71], 0.8, 0.4);
  const chem = E.ic(f, "labcoat", 480, 420, 280, "opacity:0"); E.popIn(W("Colombian") - 0.2, chem);
  const ct = E.tag(f, "A COLOMBIAN CHEMIST", 480, 620, "var(--ink)", "opacity:0;font-size:30px"); E.popIn(W("chemist") - 0.1, ct);
  const fee = E.big(f, "$0", 1240, 380, 170, "var(--amber)", "opacity:0");
  E.popIn(W("forty") - 0.3, fee); E.count(fee, W("forty") - 0.2, W("dollars") + 0.2, 0, 40000, (v) => "$" + Math.round(v).toLocaleString("en-US"));
  E.sfx(W("forty") - 0.2, "ticks", { g: 0.3, d: 1.1 });
  const fl = E.lbl(f, "TO TEACH THEM HOW", 1240, 500, "opacity:0;font-size:28px;color:var(--ink)"); E.fadeIn(W("teach") - 0.1, fl);
  E.evidence(f, 140, 720, { org: "Mariana van Zeller", line: "One cartel paid a chemist about $40,000 to teach them.", hers: true, rot: -1.5, w: 580, size: 30 }, W("paid") - 0.2);
  const bil = E.big(f, "BILLIONS", 1240, 720, 170, "var(--red)", "opacity:0");
  E.popIn(W("billions") - 0.15, bil); E.sfx(W("billions") - 0.15, "boom", { g: 0.5 }); E.shake(bil, W("billions") + 0.2, 0.4, 10);
  const bags = []; for (let i = 0; i < 6; i++) bags.push(E.ic(f, "moneybag", 960 + i * 110, 900, 100, "opacity:0"));
  E.popIn(W("since.") - 0.2, bags, 0.06);

  // ===== G · inside a Sinaloa lab (64.7 – 77.9) =====
  const tH = P("And the business runs") - 0.15;
  const g = E.beat(tG, tH, "whipL", "fade");
  E.mood(tG, [255, 107, 107], 1.0, 0.3);
  const mw2 = E.div(g, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M2 = E.map(mw2, "na", 160, 90, 1, { fill: "rgba(245,245,242,0.07)" });
  M2.hi("Mexico", "rgba(255,107,107,0.25)", W("years") - 0.1);
  M2.pin("culiacan", "SINALOA", W("Sinaloa.") - 0.1, "#FF6B6B", "r");
  const ask = E.tag(g, "YEARS OF ASKING", 420, 200, "var(--amber)", "opacity:0;font-size:30px"); E.popIn(W("asking,") - 0.1, ask);
  tl.to([mw2, ask], { opacity: 0, duration: 0.4 }, W("team") - 0.3);
  const s1 = E.div(g, "abs", "left:200px;top:220px;width:700px;height:520px;border-radius:30px;background:rgba(245,245,242,0.05);opacity:0");
  E.ic(s1, "goggles", 350, 190, 230); E.div(s1, "abs", "left:0;right:0;top:350px;text-align:center;font-size:46px;font-weight:900", "HER TEAM");
  E.div(s1, "abs", "left:0;right:0;top:415px;text-align:center;font-family:Mono,monospace;font-weight:700;font-size:24px;letter-spacing:0.12em;color:var(--teal)", "FITTED HAZMAT SUITS");
  E.slideIn(W("team") - 0.15, s1, { x: -60 });
  const s2 = E.div(g, "abs", "left:1020px;top:220px;width:700px;height:520px;border-radius:30px;background:rgba(255,107,107,0.08);border:2px solid rgba(255,107,107,0.3);opacity:0");
  E.ic(s2, "mask", 350, 190, 230); E.div(s2, "abs", "left:0;right:0;top:350px;text-align:center;font-size:46px;font-weight:900", "THE CHEMIST");
  E.div(s2, "abs", "left:0;right:0;top:415px;text-align:center;font-family:Mono,monospace;font-weight:700;font-size:24px;letter-spacing:0.12em;color:var(--red)", "A NORMAL FACE MASK");
  E.slideIn(W("chemist", 2) - 0.15, s2, { x: 60 });
  // how he knew a batch was ready: his heart
  tl.to([s1, s2], { opacity: 0, duration: 0.4 }, W("batch") - 0.3);
  E.mood(W("batch") - 0.3, [120, 10, 10], 0.8, 0.55);
  const heart = E.ic(g, "redheart", 960, 400, 220, "opacity:0");
  E.fadeIn(W("batch") - 0.2, heart, 0.5);
  const ecg = E.svg(g, 1600, 200, `<path d="M0 100 H300 L340 40 L380 160 L420 100 H620 L650 20 L690 180 L720 100 H820 L840 30 L870 170 L890 100 H960 L975 40 L995 160 L1010 100 H1060 L1072 40 L1088 160 L1100 100 H1140 L1150 40 L1162 160 L1172 100 H1600" stroke="#FF6B6B" stroke-width="7" fill="none" stroke-linejoin="round"/>`, "left:160px;top:600px");
  E.draw(W("His") - 0.1, ecg.querySelectorAll("path"), W("racing.") - W("His") + 0.6, "none");
  [0, 0.55, 1.0, 1.35, 1.62, 1.85, 2.05].forEach((o) => { E.pulse(heart, W("His") + o, 1.18, 0.22); E.sfx(W("His") + o, "thud", { g: 0.25 }); });
  const bt = E.lbl(g, "HIS OWN HEART RACING = THE BATCH IS READY", 960, 880, "opacity:0;font-size:30px;color:var(--ink)"); E.fadeIn(W("racing.") - 0.2, bt);

  // ===== H · the business runs like a company: the chain (78.0 – 97.5) =====
  const tI = P("More than a million") - 0.2;
  const h = E.beat(tH, tI, "fade", "fade");
  E.mood(tH, [255, 181, 71], 0.8, 0.4);
  const hdr = E.hl(h, "IT RUNS LIKE A COMPANY", 960, 150, 84, "opacity:0"); E.popIn(W("company", 2) - 0.2, hdr);
  E.evidence(h, 1180, 690, { org: "DEA · 2024 drug threat report", line: "Cartels rely on China-based companies for the chemicals.", rot: 1.5, w: 560, size: 30 }, W("DEA") - 0.2, W("picks") - W("DEA") + 0.3);
  const steps = [["ship", "CHINA", "China."], ["truck", "PICK UP", "picks"], ["house", "STORE", "stores"], ["alembic", "COOK", "Chemists"], ["package", "PACK", "packs."], ["walker", "CROSS", "crosses"], ["moneybag", "SELL", "sells."]];
  const nodes = E.chain(h, steps.map(([icon, label]) => ({ icon, label })), 210, 450, 250);
  steps.forEach(([, , w], i) => { E.popIn(W(w) - 0.15, nodes[i]); E.sfx(W(w) - 0.15, "pop", { g: 0.3 }); });
  const links = []; for (let i = 0; i < 6; i++) { const l = E.div(h, "abs", `left:${315 + i * 250}px;top:446px;width:40px;height:8px;border-radius:4px;background:var(--amber);opacity:0`); links.push(l); tl.to(l, { opacity: 1, duration: 0.2 }, W(steps[i + 1][2]) - 0.1); }
  // each group only knows the next one
  tl.to(nodes, { opacity: 0.35, duration: 0.3 }, W("each") - 0.1);
  for (let i = 0; i < 6; i++) { const t = W("each") + 0.1 + i * 0.28; tl.to([nodes[i], nodes[i + 1]], { opacity: 1, duration: 0.12 }, t); if (i < 5) tl.to(nodes[i], { opacity: 0.35, duration: 0.12 }, t + 0.28); }
  const kn = E.tag(h, "EACH GROUP ONLY KNOWS THE NEXT ONE", 960, 640, "var(--ink)", "opacity:0;font-size:30px"); E.popIn(W("next") - 0.2, kn);
  tl.to(nodes, { opacity: 1, duration: 0.2 }, W("catch") - 0.3);
  tl.to(kn, { opacity: 0, duration: 0.2 }, W("catch") - 0.3);
  // catch one link: it drops; a new one takes its place
  E.stamp(h, "CAUGHT", 960, 300, W("catch") - 0.05, "var(--red)", 60);
  tl.to(nodes[3], { y: 380, opacity: 0, rotation: 20, duration: 0.6, ease: "power2.in" }, W("link...") - 0.1);
  const rep = E.chain(h, [{ icon: "alembic", label: "NEW COOK" }], 960, 450, 0)[0];
  E.popIn(W("doesn't") - 0.1, rep); E.sfx(W("doesn't") - 0.1, "clank", { g: 0.35 });
  const nf = E.hl(h, "The chain doesn't fall.", 960, 640, 70, "opacity:0;color:var(--amber)"); E.popIn(W("fall.") - 0.2, nf);

  // ===== I · the cost: CDC (98.4 – 107.0) =====
  const tJ = W("Mariana's") - 0.15;
  const ii = E.beat(tI, tJ, "fade", "fade");
  E.mood(tI, [60, 80, 140], 1.2, 0.45);
  const cnt = E.big(ii, "0", 700, 400, 180, "var(--ink)", "opacity:0");
  E.fadeIn(W("million") - 0.3, cnt, 0.3);
  E.count(cnt, W("million") - 0.2, W("died") + 0.3, 0, 1000000, (v) => Math.round(v).toLocaleString("en-US") + (v >= 999999 ? "+" : ""));
  E.sfx(W("million") - 0.2, "ticks", { g: 0.25, d: 1.4 });
  const cl = E.lbl(ii, "AMERICANS DEAD FROM DRUG OVERDOSES SINCE 1999", 700, 540, "opacity:0;font-size:28px;color:var(--ink)"); E.fadeIn(W("overdoses") - 0.2, cl);
  const evC = E.evidence(ii, 200, 650, { org: "CDC", line: "More than 1,000,000 people have died from a drug overdose in the US since 1999.", rot: -1.5, w: 640, size: 32 }, W("CDC.") - 0.3);
  const op = E.ic(ii, "pill", 1460, 470, 240, "opacity:0"); E.popIn(W("most") - 0.1, op);
  const dl = E.lbl(ii, "MOST NOW INVOLVE AN OPIOID", 1460, 760, "opacity:0;font-size:28px;color:var(--ink)"); E.fadeIn(W("opioid.") - 0.2, dl);

  // ===== J · nobody chooses this (107.2 – 120.3) =====
  const tK = P("Her home country") - 0.15;
  const j = E.beat(tJ, tK, "fade", "whipL");
  E.mood(tJ, [124, 196, 255], 1.0, 0.35);
  const lsn = E.hl(j, "HER BIGGEST LESSON", 960, 470, 100, "opacity:0;color:var(--teal)"); E.popIn(W("lesson") - 0.2, lsn); tl.to(lsn, { opacity: 0, duration: 0.25 }, W("Nobody") - 0.3);
  E.statement(W("Nobody") - 0.1, W("colleague") - 0.6, "Nobody <em>chooses</em> this.", { size: 150, times: [W("Nobody"), W("chooses"), W("this", 3)] });
  const story = [["tooth", "DENTAL SURGERY", "dental"], ["pill", "A STRONG PAINKILLER", "strong"], ["calendar", "2 WEEKS LATER", "two"], ["thought", "WANTING MORE", "wanting"]];
  const sn = E.chain(j, story.map(([icon, label]) => ({ icon, label })), 360, 440, 400);
  story.forEach(([, , w], i) => { E.popIn(W(w) - 0.15, sn[i]); E.sfx(W(w) - 0.15, "pop", { g: 0.28 }); });
  const cg = E.tag(j, "A FORMER COLLEAGUE OF HERS", 960, 230, "var(--teal)", "opacity:0;font-size:30px"); E.popIn(W("colleague") - 0.1, cg);
  tl.to(sn[3], { borderColor: "rgba(255,107,107,0.8)", duration: 0.3 }, W("wanting"));
  const fast = E.ic(j, "hourglass", 960, 800, 140, "opacity:0"); E.popIn(W("fast") - 0.2, fast);
  const fh = E.lbl(j, "THAT'S HOW FAST", 960, 920, "opacity:0;font-size:32px;color:var(--ink)"); E.fadeIn(W("fast") - 0.1, fh);
  E.sway(fast, W("fast"), tK, 10, 0.8);

  // ===== K · Portugal (120.4 – end) =====
  const k = E.beat(tK, null, "whipL");
  E.mood(tK, [124, 196, 255], 1.0, 0.45);
  const mw3 = E.div(k, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M3 = E.map(mw3, "iberia", 360, 160, 1, { fill: "rgba(245,245,242,0.07)" });
  M3.hi("Portugal", "rgba(124,196,255,0.4)", W("Portugal,") - 0.1);
  M3.pin("lisbon", "PORTUGAL", W("Portugal,"), "#7CC4FF", "r");
  const y01 = E.big(k, "2001", 1500, 300, 160, "var(--teal)", "opacity:0"); E.popIn(W("2001.") - 0.15, y01);
  tl.to([mw3, y01], { opacity: 0, duration: 0.4 }, W("Get", 2) - 0.3);
  // the path: small amount -> not prison -> a panel -> treatment
  const pth = [["pill", "A SMALL AMOUNT", "small"], ["chains", "NOT PRISON", "prison,"], ["busts", "A PANEL", "panel"], ["stethoscope", "TREATMENT", "treatment."]];
  const pn = E.chain(k, pth.map(([icon, label]) => ({ icon, label })), 360, 330, 400);
  pth.forEach(([, , w], i) => { E.popIn(W(w) - 0.15, pn[i]); E.sfx(W(w) - 0.15, "pop", { g: 0.28 }); });
  const xp = E.ic(k, "cross", 760, 330, 150, "opacity:0"); E.popIn(W("prison,") + 0.1, xp);
  // results
  tl.to(pn, { opacity: 0, y: -40, duration: 0.35 }, P("Drug deaths fell") - 0.35);
  tl.to(xp, { opacity: 0, duration: 0.3 }, P("Drug deaths fell") - 0.35);
  const res = (y, t, w, tt) => { const r = E.div(k, "abs", `left:360px;top:${y}px;width:1200px;height:150px;opacity:0`); E.ic(r, "chartdown", 70, 75, 130); E.div(r, "abs", "left:170px;top:40px;font-size:58px;font-weight:900;white-space:nowrap", t); E.slideIn(tt - 0.15, r, { x: -60 }); E.sfx(tt - 0.1, "tick", { g: 0.35 }); return r; };
  const rr1 = res(220, "Drug deaths fell", null, P("Drug deaths fell"));
  const rr2 = res(400, "New HIV among people who inject drugs fell", null, W("HIV") - 0.3);
  const alot = E.tag(k, "A LOT", 1500, 560, "var(--teal)", "opacity:0;font-size:44px"); E.popIn(W("lot.", 2) - 0.1, alot);
  const pev = E.evidence(k, 1180, 640, { org: "Transform · UNSW reviews", line: "After 2001, drug deaths and new HIV cases among people who inject drugs fell.", rot: 1.5, w: 580, size: 28 }, W("drugs") - 0.4);
  const nl = E.stamp(k, "NOT LEGALIZATION", 700, 680, W("legalization.") - 0.15, "var(--amber)", 70);
  E.statement(W("treating") - 0.3, W("Because") - 0.25, "Treat addiction like an <span class='t'>illness.</span>", { size: 120, times: [W("treating"), W("addiction"), W("like", 3), W("an", 2), W("illness.")] });
  tl.to([rr1, rr2, alot, pev, nl], { opacity: 0, duration: 0.3 }, W("treating") - 0.2);
  // demand -> supply
  const dm = E.hl(k, "DEMAND", 640, 470, 120, "opacity:0;color:var(--ink)");
  const ar = E.svg(k, 240, 60, `<path d="M10 30 H210 M180 8 L214 30 L180 52" stroke="#C8FF4D" stroke-width="8" fill="none" stroke-linecap="round"/>`, "left:850px;top:440px");
  const sp = E.hl(k, "SUPPLY", 1320, 470, 120, "opacity:0;color:var(--amber)");
  E.popIn(W("demand,") - 0.15, dm); E.draw(W("someone") - 0.2, ar.querySelectorAll("path"), 0.5); E.popIn(W("supply") - 0.15, sp);
  E.sfx(W("supply") - 0.15, "hit", { g: 0.4 });
  const sv = E.lbl(k, "AS LONG AS THERE'S DEMAND, SOMEONE WILL SUPPLY IT", 960, 620, "opacity:0;font-size:28px;color:var(--ink)"); E.fadeIn(W("always") - 0.2, sv);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(lab, x1, doc, off, bot, det, chem, s1.querySelector(".ic"));
  E.bg(a, [["P112", W("cartel") - 0.4, P("It started") - 0.1, { dim: 0.58, tag: "ILLUSTRATIVE", tagc: "il" }], ["P121", P("It started") - 0.1, tB, { dim: 0.42, tag: "ILLUSTRATIVE · A DOCTOR'S OFFICE", tagc: "il" }]], W("cartel") - 0.4, tB);
  E.bg(b, [["P097", tB, W("OxyContin,") - 0.3, { dim: 0.55, tag: "STAMFORD, CONNECTICUT" }], ["P098", W("OxyContin,") - 0.3, W("Doctors") - 0.2, { dim: 0.68 }], ["P099", W("Doctors") - 0.2, tC, { dim: 0.7 }]], tB, tC);
  E.inset(b, "P100", 760, 170, 480, 360, W("painkiller,") - 0.2, tC, { tag: "OXYCONTIN · OC TABLET" });
  E.inset(c, "P007", 1230, 520, 600, 400, W("undercover") - 0.2, W("words,") - 0.3, { tag: "“THE OXYCONTIN EXPRESS” · PEABODY AWARDS" });
  E.bg(d, [["P114", W("cartels") - 0.2, tE, { dim: 0.7, tag: "ILLUSTRATIVE", tagc: "il", pos: "50% 15%" }]], W("cartels") - 0.2, tE);
  E.bg(e, [["P106", tE, W("heroin", 2) - 0.2, { dim: 0.3, tag: "AI ILLUSTRATION", tagc: "ai", kb: [1.0, 1.04] }],
    ["P102", W("heroin", 2) - 0.2, W("crop,") - 0.1, { dim: 0.6, tag: "ILLUSTRATIVE · POPPY FIELD, TURKEY", tagc: "il" }],
    ["P103", W("crop,") - 0.1, W("Fentanyl", 3) - 0.2, { dim: 0.62, tag: "ILLUSTRATIVE · POPPY FIELD, TURKEY", tagc: "il" }],
    ["P105", W("Fentanyl", 3) - 0.2, W("No", 1) - 0.1, { dim: 0.68, tag: "ILLUSTRATIVE · SPECIES NOT VERIFIED", tagc: "il" }],
    ["P104", W("No", 1) - 0.1, tF, { dim: 0.7, tag: "ILLUSTRATIVE · POPPY FIELD, TURKEY", tagc: "il" }]], tE, tF);
  E.bg(f, [["P111", tF, tG, { dim: 0.72, tag: "ILLUSTRATIVE", tagc: "il" }]], tF, tG);
  E.bg(g, [["P108", tG, W("team") - 0.3, { dim: 0.45, tag: "CULIACÁN, SINALOA, MEXICO" }], ["P113", W("batch") - 0.3, tH, { dim: 0.82, tag: "ILLUSTRATIVE", tagc: "il" }]], tG, tH);
  E.inset(s1, "P109", 40, 40, 620, 300, W("team") - 0.1, W("batch") - 0.3, { tag: "ILLUSTRATIVE · HAZMAT SUITS", tagc: "il", pop: false });
  E.card(h, "P117", tH + 0.05, W("DEA") - 0.25, { w: 1500 });
  E.bg(h, [["P114", W("China.") - 0.2, W("each") - 0.2, { dim: 0.8, tag: "ILLUSTRATIVE · SHIPPING", tagc: "il", pos: "50% 15%", ms: 3 }]], W("China.") - 0.2, W("each") - 0.2);
  E.inset(h, "P110", 1330, 640, 460, 346, W("crosses") - 0.15, W("each") - 0.1, { tag: "US BORDER PATROL" });
  E.bg(ii, [["P118", tI, W("CDC.") - 0.1, { dim: 0.6, tag: "THE CDC" }]], tI, W("CDC.") - 0.1);
  E.card(ii, "P120", W("CDC.") - 0.1, tJ, { w: 1450 });
  E.bg(k, [["P122", tK, W("2001.") + 0.6, { dim: 0.42, tag: "LISBON, PORTUGAL" }], ["P129", W("2001.") + 0.6, W("small") - 0.2, { dim: 0.55, tag: "LISBON, PORTUGAL" }],
    ["P124", W("small") - 0.2, P("Drug deaths fell") - 0.3, { dim: 0.55, tag: "AI ILLUSTRATION", tagc: "ai" }],
    ["P126", P("Drug deaths fell") - 0.3, W("legalization.") - 0.2, { dim: 0.7, tag: "LISBON, PORTUGAL" }],
    ["P128", W("legalization.") - 0.2, W("demand,") - 0.3, { dim: 0.7, tag: "LISBON, PORTUGAL" }], ["P127", W("demand,") - 0.3, E.DUR, { dim: 0.7, tag: "LISBON, PORTUGAL" }]], tK, E.DUR);
  hide(rr1, rr2, alot, pev);
  E.card(k, "P130", P("Drug deaths fell") - 0.25, W("legalization.") - 0.25, { w: 1450 });
  // v2.1: clip-art off the main picture; dim real photos behind every gap
  const st0 = [...b.querySelectorAll(".ic")].filter((x) => x.parentNode === b); hide(st0);
  hide(pp, lk, walkers, mb, bags, heart, op);
  const s2k = [...s2.children]; hide(s2k[0]); s2k[1].style.top = "150px"; s2k[2].style.top = "222px";
  E.stamp(s2, "NO HAZMAT SUIT", 350, 380, W("mask") - 0.1, "var(--red)", 46);
  E.backdrop([["P109", 0, W("cartel") - 0.1, { pos: "50% 40%" }], ["P121", tC, tC + 9.6, { dim: 0.8, tag: "ILLUSTRATIVE", tagc: "il" }], ["P100", tC + 9.5, tD + 0.3, { dim: 0.8 }], ["P112", W("team") - 0.5, W("batch") + 0.2, { dim: 0.8, pos: "50% 30%" }], ["P088", tD, W("cartels") + 0.3, { tag: "ILLUSTRATIVE", tagc: "il" }],
    ["P108", tH, tI + 0.3, { dim: 0.8 }], ["P118", tI, tJ + 0.3], ["P100", tJ, tK + 0.3, { dim: 0.8 }]]);
  E.hideAt(W("CDC.") - 0.2, [cnt, cl]); hide(evC);
  dl.style.left = "960px"; dl.style.top = "855px"; dl.style.fontSize = "26px";
}
