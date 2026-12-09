/* Chapter 3 · The person typing: scams, trafficking and the money. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 181, 71], 0.1, 0.5);

  // ===== A · three markets, tangled (0 – 10.5) =====
  const tPig = W("Take") - 0.15;
  const a = E.beat(0.05, tPig, "zoom", "whipL");
  const three = E.big(a, "3", 960, 420, 300, "var(--amber)", "opacity:0"); E.popIn(W("three") - 0.15, three); E.sfx(W("three") - 0.15, "hit", { g: 0.35 });
  const tbm = E.lbl(a, "THE BIGGEST BLACK MARKETS RIGHT NOW", 960, 620, "opacity:0;font-size:32px;color:var(--ink)"); E.fadeIn(W("biggest") - 0.1, tbm);
  tl.to([three, tbm], { opacity: 0, scale: 0.8, duration: 0.3 }, W("drugs,") - 0.35);
  const tiles = [["DRUGS", "pill", "drugs,", 480], ["SCAMS", "phone", "scams", 960], ["HUMAN TRAFFICKING", "busts", "human", 1440]].map(([t, icon, w, x]) => {
    const c = E.div(a, "abs", `left:${x - 190}px;top:250px;width:380px;height:400px;border-radius:30px;background:rgba(20,22,29,0.93);border:2px solid rgba(245,245,242,0.15);opacity:0`);
    E.thumb(c, { pill: "P100", phone: "P035", busts: "P036" }[icon], 18, 18, 344, 270); E.lbl(c, t, 190, 330, "font-size:26px;color:var(--ink)");
    E.popIn(W(w) - 0.1, c, 0, { y: 60 }); E.sfx(W(w) - 0.1, "thud", { g: 0.35 });
    return c;
  });
  const knots = E.svg(a, 1920, 1080, `
    <path class="kn" d="M480 640 C 620 900, 820 380, 960 640 S 1300 900, 1440 640" stroke="#FF6B6B" stroke-width="7" fill="none" opacity="0"/>
    <path class="kn" d="M480 250 C 700 80, 760 760, 1440 250" stroke="#C8FF4D" stroke-width="6" fill="none" opacity="0"/>
    <path class="kn" d="M960 250 C 760 60, 520 820, 480 640 M960 640 C 1180 860, 1600 380, 1440 250" stroke="#ff7a52" stroke-width="6" fill="none" opacity="0"/>`, "left:0;top:0");
  E.draw(W("tangled") - 0.2, knots.querySelectorAll(".kn"), 0.9);
  E.sfx(W("tangled") - 0.2, "tangle", { g: 0.35 });
  tl.to(tiles, { rotation: (i) => [-3, 2, -2][i], duration: 0.5, ease: "back.out(2)" }, W("tangled"));

  // ===== B · pig butchering (10.6 – 28.4) =====
  const tWho = W("But") - 0.15;
  const b = E.beat(tPig, tWho, "whipL", "flip");
  const pigT = E.lbl(b, "“PIG BUTCHERING”", 520, 210, "opacity:0;font-size:40px;color:var(--amber)");
  E.popIn(W("pig") - 0.15, pigT);
  const pig = E.ic(b, "pig", 520, 470, 220, "opacity:0");
  E.popIn(W("pig") - 0.05, pig);
  const ph = E.phone(b, 1300, 470, 0.84, { chat: "Ava", chatSub: "+ unknown number" });
  const chat = ph.scr;
  E.bubble(chat, "Hi! Sorry, wrong number 🙂", "l", 140, W("stranger") - 0.1);
  E.bubble(chat, "No worries! Where are you from?", "r", 250, W("messages") + 0.1);
  E.bubble(chat, "Good morning, friend ☀️", "l", 360, W("friend,") - 0.1);
  E.bubble(chat, "I think about you a lot ❤️", "l", 460, W("more") - 0.1);
  E.bubble(chat, "My uncle shows me a crypto app. It can't lose.", "l", 560, W("crypto") - 0.3);
  const heart = E.ic(b, "redheart", 900, 300, 110, "opacity:0");
  E.popIn(W("more") , heart); E.bob(heart.i, W("more") + 0.4, W("crypto"), 8, 1.0);
  tl.to(heart, { opacity: 0, duration: 0.3 }, W("crypto") - 0.3);
  // the chart that "can't lose"
  const chartBox = E.div(b, "abs", "left:220px;top:640px;width:600px;height:230px;opacity:0");
  const pts = []; for (let i = 0; i <= 20; i++) pts.push([i * 30, 200 - Math.pow(i / 20, 1.6) * 170 - Math.sin(i) * 8]);
  const chartSvg = E.svg(chartBox, 600, 230, `<path class="up" d="M${pts.map((p) => p.join(" ")).join(" L")}" stroke="#7CC4FF" stroke-width="7" fill="none" stroke-linecap="round"/>
     <path class="dn" d="M600 30 L630 40 L650 215" stroke="#FF6B6B" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`, "left:0;top:0");
  const bal = E.big(chartBox, "$0", 300, -40, 64, "var(--teal)", "text-shadow:none");
  E.fadeIn(W("crypto") - 0.1, chartBox, 0.3);
  E.draw(W("crypto"), chartSvg.querySelectorAll(".up"), 1.8, "power1.in");
  E.count(bal, W("crypto"), W("lose.") , 0, 48200, (v) => "$" + Math.round(v).toLocaleString("en-US"));
  E.draw(W("gone.") - 0.3, chartSvg.querySelectorAll(".dn"), 0.35, "power3.in");
  tl.set(bal, { textContent: "$0", color: "#FF6B6B" }, W("gone.") - 0.05);
  E.sfx(W("gone.") - 0.2, "drop", { g: 0.5 });
  const gone = E.bubble(chat, "This user is unavailable.", "l", 690, W("gone.") - 0.05, "warn");
  E.shake(b, W("gone."), 0.4, 12);
  // fattening the pig
  tl.to(pig, { scale: 1.6, duration: 1.0, ease: "power1.in" }, W("fattening") - 0.1);
  tl.to(pig.i, { filter: "brightness(0.5) drop-shadow(0 0 22px #FF6B6B)", duration: 0.3 }, W("slaughter.") - 0.05);
  E.sfx(W("slaughter.") - 0.05, "hit", { g: 0.4 });

  // ===== C · who's typing: the job ad and the route (28.5 – 43.1) =====
  const tUN = P("The United Nations") - 0.15;
  const c = E.beat(tWho, tUN, "flip", "zoom");
  E.mood(tWho, [255, 107, 107], 0.8, 0.5);
  const q = E.hl(c, "Who's typing on the other end?", 960, 160, 64, "opacity:0");
  E.slideIn(W("who's") - 0.1, q, { y: 30 });
  const ad = E.div(c, "abs", "left:180px;top:270px;width:560px;padding:34px 36px;border-radius:24px;background:#14161D;color:#F5F5F2;border:1px solid rgba(245,245,242,0.14);box-shadow:0 30px 80px rgba(0,0,0,0.55);opacity:0",
    `<div style="font-family:Mono,monospace;font-weight:700;font-size:20px;letter-spacing:0.18em;color:#2f8a7f">NOW HIRING · ONLINE JOB</div>
     <div style="font-size:46px;font-weight:900;line-height:1.08;margin-top:12px">Customer support,<br>Bangkok office</div>
     <div class="perk" style="font-size:30px;font-weight:700;margin-top:18px;opacity:0">✓ Good pay</div>
     <div class="perk" style="font-size:30px;font-weight:700;margin-top:6px;opacity:0">✓ Nice office</div>
     <div class="perk" style="font-size:30px;font-weight:700;margin-top:6px;opacity:0">✓ Free flight</div>`);
  tl.fromTo(ad, { opacity: 0, y: 60, rotation: -5 }, { opacity: 1, y: 0, rotation: -2, duration: 0.5, ease: "back.out(1.5)" }, W("answered") - 0.1);
  E.sfx(W("answered") - 0.1, "card", { g: 0.3 });
  const perks = ad.querySelectorAll(".perk");
  tl.fromTo(perks[0], { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3 }, W("good"));
  tl.fromTo(perks[1], { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3 }, W("nice"));
  tl.fromTo(perks[2], { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3 }, W("nice") + 0.5);
  tl.to(ad, { opacity: 0.25, scale: 0.85, x: -40, duration: 0.5 }, W("land") - 0.3);
  const M = E.map(c, "sea", 640, 190, 0.78, { fill: "rgba(245,245,242,0.06)" });
  tl.fromTo(M.s, { opacity: 0 }, { opacity: 1, duration: 0.5 }, W("land") - 0.4);
  M.hi("Thailand", "rgba(124,196,255,0.25)", W("Thailand,") - 0.2);
  M.pin("bangkok", "THAILAND", W("Thailand,") - 0.1, "#7CC4FF", "r");
  M.arc("bangkok", "myawaddy", W("driven"), "#FF6B6B", 0.8, 0.5);
  M.hi("Myanmar", "rgba(255,107,107,0.35)", W("Myanmar") - 0.1);
  M.pin("myawaddy", "MYANMAR", W("Myanmar") - 0.05, "#FF6B6B", "l");
  M.arc("bangkok", "sihanoukville", W("Cambodia,") - 0.3, "#FF6B6B", 0.7, -0.3);
  M.hi("Cambodia", "rgba(255,107,107,0.35)", W("Cambodia,") - 0.1);
  M.pin("sihanoukville", "CAMBODIA", W("Cambodia,"), "#FF6B6B", "r");
  const pass = E.ic(c, "passport", 420, 760, 150, "opacity:0");
  E.popIn(W("passport") - 0.2, pass);
  tl.to(pass, { x: -420, rotation: -30, opacity: 0, duration: 0.5, ease: "power3.in" }, W("taken.") - 0.1);
  E.stamp(c, "PASSPORT TAKEN", 470, 760, W("taken.") + 0.05, "var(--red)", 46);

  // ===== D · the scale (43.2 – 52.9) =====
  const tMan = W("Mariana", 2) - 0.15;
  const d = E.beat(tUN, tMan, "zoom", "whipL");
  const n1 = E.big(d, "0", 560, 360, 170, "var(--red)", "opacity:0"), l1 = E.lbl(d, "AT LEAST · IN MYANMAR", 560, 480, "opacity:0;font-size:30px;color:var(--ink)");
  const n2 = E.big(d, "0", 560, 640, 170, "var(--red)", "opacity:0"), l2 = E.lbl(d, "AROUND · IN CAMBODIA", 560, 760, "opacity:0;font-size:30px;color:var(--ink)");
  E.popIn(W("hundred") - 0.1, [n1, l1], 0.1); E.count(n1, W("hundred"), W("people") + 0.2, 0, 120000);
  E.popIn(W("hundred", 2) - 0.1, [n2, l2], 0.1); E.count(n2, W("hundred", 2), W("Cambodia,", 2) + 0.2, 0, 100000);
  E.sfx(W("hundred"), "ticks", { g: 0.25, d: 1.2 }); E.sfx(W("hundred", 2), "ticks", { g: 0.25, d: 1.0 });
  const evUN = E.evidence(d, 1030, 300, { org: "UN Human Rights Office · Aug 2023", line: "At least 120,000 people in Myanmar and around 100,000 in Cambodia may be forced to run online scams.", date: "OHCHR report", rot: 1.5, w: 700, size: 34 }, W("United") - 0.1);
  E.statement(W("Forced") - 0.05, tMan - 0.1, "<span class='r'>Forced</span> to scam.", { size: 150, scrim: 0.6, times: [W("Forced"), W("Forced") + 0.45, W("Forced") + 0.65] });

  // ===== E · the man who was rescued (53 – 65.9) =====
  const tTwo = W("So", 1) - 0.15; // "So that wrong number text"
  const e = E.beat(tMan, tTwo, "whipL", "fade");
  E.shadow(e, 520, 760, 360, 0.8);
  const man = E.ic(e, "bust", 520, 520, 420, "opacity:0;filter:brightness(0.45)");
  E.fadeIn(W("Indian") - 0.2, man, 0.6);
  E.evidence(e, 150, 120, { org: "Her interview", line: "An Indian man, the day after his rescue from a compound in Myanmar.", hers: true, rot: -2, w: 560, size: 30 }, W("rescued") - 0.3);
  const scar = E.svg(e, 420, 420, `<path class="sc" d="M120 300 L300 200" stroke="#FF6B6B" stroke-width="6" stroke-linecap="round" fill="none" opacity="0"/><path class="sc" d="M150 330 L320 250" stroke="#FF6B6B" stroke-width="5" stroke-linecap="round" fill="none" opacity="0"/>`, "left:310px;top:310px");
  E.draw(W("scars.") - 0.1, scar.querySelectorAll(".sc"), 0.4, "power3.out");
  const harms = [["BEATINGS", "beatings,"], ["ELECTRIC SHOCKS", "electric"], ["A DAILY QUOTA", "daily"]].map(([t, w], i) => { const tg = E.tag(e, t, 1260, 260 + i * 110, "var(--red)", "opacity:0;font-size:34px"); E.popIn(W(w) - 0.1, tg); E.sfx(W(w) - 0.1, "thud", { g: 0.3 }); return tg; });
  // the quota meter
  const meter = E.div(e, "abs", "left:960px;top:640px;width:600px;height:56px;border-radius:14px;background:#14161D;border:2px solid rgba(245,245,242,0.2);overflow:hidden;opacity:0");
  const fill = E.div(meter, "abs", "left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,#C8FF4D,#ff7a52);transform-origin:left center;transform:scaleX(0)");
  const line = E.div(e, "abs", "left:1430px;top:620px;width:6px;height:96px;background:var(--cream);opacity:0");
  const ql = E.lbl(e, "TARGET", 1433, 600, "opacity:0;font-size:20px;color:var(--cream)");
  E.fadeIn(W("quota.") - 0.2, [meter, line, ql]);
  tl.to(fill, { scaleX: 0.62, duration: 1.0, ease: "power1.out" }, W("quota.") + 0.1);
  tl.to(fill, { background: "linear-gradient(90deg,#FF6B6B,#FF6B6B)", duration: 0.2 }, W("Miss"));
  E.flash(W("hurt") , 0.3, "#FF6B6B"); E.shake(e, W("hurt"), 0.4, 14); E.sfx(W("hurt"), "hit", { g: 0.5 });

  // ===== F · two victims (66 – 72.9) =====
  const tMoney = P("And the money") - 0.15;
  const f = E.beat(tTwo, tMoney, "fade", "zoom");
  E.mood(tTwo, [255, 181, 71], 0.8, 0.5);
  const left = E.div(f, "abs", "left:200px;top:110px;width:700px;height:520px;border-radius:30px;background:rgba(255,107,107,0.08);border:2px solid rgba(255,107,107,0.4);opacity:0");
  E.thumb(left, "P034", 40, 40, 620, 350);
  E.lbl(left, "THE ONE TYPING", 350, 440, "font-size:28px;color:var(--ink)");
  const right = E.div(f, "abs", "left:1020px;top:110px;width:700px;height:520px;border-radius:30px;background:rgba(200,255,77,0.08);border:2px solid rgba(200,255,77,0.4);opacity:0");
  E.thumb(right, "P002", 40, 40, 620, 350, { pos: "50% 35%" });
  E.lbl(right, "THE ONE READING", 350, 440, "font-size:28px;color:var(--ink)");
  E.slideIn(W("two") - 0.4, left, { x: -120 }); E.slideIn(W("two") - 0.2, right, { x: 120 });
  const two = E.big(f, "2", 960, 370, 220, "var(--amber)", "opacity:0");
  E.popIn(W("two"), two); E.sfx(W("two"), "hit", { g: 0.35 });
  E.evidence(f, 600, 665, { org: "UN Human Rights Office · 2023", line: "Two sets of victims: those trafficked, and those they are forced to rob.", date: "Volker Türk, UN rights chief", rot: -1, w: 720, size: 32 }, W("UN's") - 0.1);

  // ===== G · the money (73 – 91.2) =====
  const tCJ = W("Even") - 0.15;
  const g = E.beat(tMoney, tCJ, "zoom", "whipL");
  const usd = E.big(g, "$0", 620, 360, 190, "var(--amber)", "opacity:0");
  const usl = E.lbl(g, "LOST BY AMERICANS · EVERY YEAR", 620, 490, "opacity:0;font-size:28px;color:var(--ink)");
  E.popIn(W("hundred", 3) - 0.2, [usd, usl], 0.1);
  E.count(usd, W("hundred", 3), W("dollars") + 0.3, 0, 148, (v) => "$" + Math.round(v) + "B");
  E.sfx(W("hundred", 3), "ticks", { g: 0.3, d: 1.3 });
  E.evidence(g, 1080, 210, { org: "Consumer Federation of America · July 2026", line: "An estimated $148 billion lost to online scams and crimes in 2025.", date: "Estimate: 7× what was reported to the FBI", rot: 2, w: 660, size: 32 }, W("Consumer") - 0.15);
  tl.to([usd, usl], { opacity: 0.2, duration: 0.4 }, W("Worldwide") - 0.3);
  const wb = E.bars(g, 260, 650, 900, [{ label: "SCAMS, 42 COUNTRIES (GASA 2025)", value: 442, color: "var(--amber)", val: "$442B" }, { label: "DRUG TRADE (GFI 2017)", value: 540, color: "var(--red)", val: "$426–652B" }], W("Worldwide") - 0.1, 1.6, { gap: 130, max: 652 });
  tl.to([usd, usl], { y: -40, duration: 0.4 }, W("Worldwide") - 0.3);
  const rv = E.tag(g, "ESTIMATES: SCAMS MAY RIVAL IT", 1500, 780, "var(--cream)", "opacity:0;font-size:30px");
  E.popIn(W("rival") - 0.1, rv);

  // ===== H · even a cartel moved in (91.3 – 102.2) =====
  const tPat = W("So", 2) - 0.15; // "So here's the pattern"
  const h = E.beat(tCJ, tPat, "whipL", "push");
  const NA = E.map(h, "na", 120, 120, 0.62, { fill: "rgba(245,245,242,0.06)" });
  NA.hi("Mexico", "rgba(200,255,77,0.22)", W("Mexican") - 0.1);
  NA.pin("vallarta", "PUERTO VALLARTA", W("Puerto") - 0.1, "#FF6B6B", "r");
  const cj = E.tag(h, "CJNG CARTEL", 560, 160, "var(--red)", "opacity:0;font-size:34px");
  E.popIn(W("CJNG") - 0.1, cj);
  const beach = E.ic(h, "beach", 560, 700, 150, "opacity:0");
  E.popIn(W("timeshare") - 0.1, beach);
  E.evidence(h, 1130, 190, { org: "US Treasury · sanctions, 2023–2025", line: "CJNG took control of timeshare fraud in Puerto Vallarta around 2012. Victims are often older Americans.", date: "Office of Foreign Assets Control", rot: 1.5, w: 640, size: 31 }, W("Treasury") - 0.1);
  const olds = [0, 1, 2].map((i) => E.ic(h, "walker", 1250 + i * 130, 760, 120, "opacity:0"));
  E.popIn(W("older") - 0.1, olds, 0.08);

  // ===== I · the pattern, and where you stop (102.3 – end) =====
  const ii = E.beat(tPat, null, "pull");
  E.mood(tPat, [124, 196, 255], 0.8, 0.45);
  const steps = [["stranger", "bust", "A STRANGER", 330], ["friend", "handshake", "A FRIEND", 800], ["opportunity", "chartup", "AN “OPPORTUNITY”", 1270]];
  const arrows = E.svg(ii, 1920, 1080, `<path class="ar" d="M470 470 L640 470" stroke="#8f8a82" stroke-width="6" fill="none"/><path class="ar" d="M940 470 L1110 470" stroke="#8f8a82" stroke-width="6" fill="none"/><path class="ar" d="M1410 470 L1540 470" stroke="#FF6B6B" stroke-width="6" fill="none"/>`, "left:0;top:0");
  steps.forEach(([w, icon, t, x], i) => {
    const k = E.div(ii, "abs", `left:${x - 130}px;top:330px;width:260px;height:300px;opacity:0`);
    E.photoIc(E.ic(k, icon, 130, 110, 170), ["P148", "P055", "P049"][i], { round: true, box: i === 2 ? "inset(30% 0% 4% 72%)" : undefined }); E.lbl(k, t, 130, 250, "font-size:24px;color:var(--ink)");
    const wt = w === "stranger" ? W("stranger", 2) : w === "friend" ? W("friend", 3) : W("opportunity.") ;
    E.popIn(wt - 0.1, k); E.sfx(wt - 0.1, "pop", { g: 0.3 });
    if (i < 3) E.draw(wt + 0.2, arrows.querySelectorAll(".ar")[i], 0.35);
  });
  const stop = E.ic(ii, "stop", 1690, 470, 230, "opacity:0");
  E.stamp(ii, "STOP HERE", 1690, 470, W("stop.") - 0.15, "var(--red)", 58); E.flash(W("stop.") - 0.05, 0.25, "#FF6B6B"); E.sfx(W("stop.") - 0.1, "hit", { g: 0.5 });
  tl.to(ii, { opacity: 0, duration: 0.4 }, E.DUR - 0.45);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(pig, pass, man, beach, olds);
  // pig butchering: the real price chart, then the AI illustration of the moment the money goes
  E.inset(b, "P049", 160, 600, 680, 298, W("crypto") - 0.2, W("gone.") - 0.3, { fit: "cover", tag: "BITCOIN PRICE HISTORY", kb: [1.0, 1.0] }); hide(chartBox);
  E.media(b, "P050", W("gone.") - 0.3, W("name") - 0.1, { full: true, dim: 0.12, tag: "AI ILLUSTRATION", tagc: "ai", kb: [1.0, 1.05] });
  E.card(b, "P052", W("name") - 0.1, tWho, { w: 1500 });
  // who's typing: arrive in Thailand, cross the border, passport taken
  const L = (id, t0, t1, tag, tagc) => E.inset(c, id, 60, 560, 520, 340, t0, t1, { tag, tagc: tagc || "loc" });
  L("P039", W("land") - 0.15, W("Thailand,") + 0.6, "ILLUSTRATIVE · AN AIRPORT", "il");
  L("P040", W("Thailand,") + 0.5, W("border") - 0.1, "BANGKOK, THAILAND");
  L("P038", W("border") - 0.15, W("Cambodia,") - 0.2, "TACHILEIK · MYANMAR–THAILAND BORDER");
  L("P035", W("Cambodia,") - 0.25, W("passport") - 0.2, "SIHANOUKVILLE, CAMBODIA");
  L("P041", W("passport") - 0.25, tUN, "AI ILLUSTRATION", "ai");
  // the UN numbers
  E.bg(d, [["P043", tUN, W("hundred", 2) - 0.2, { dim: 0.6, tag: "UNITED NATIONS HEADQUARTERS, NEW YORK" }],
    ["P035", W("hundred", 2) - 0.2, W("Forced") - 0.1, { dim: 0.7, tag: "SIHANOUKVILLE, CAMBODIA" }]], tUN, tMan);
  // the job ad's promise: an ordinary office (never the compound)
  E.bg(c, [["P046", W("good") - 0.2, W("land") - 0.3, { dim: 0.55, tag: "ILLUSTRATIVE · THE PROMISE: AN ORDINARY OFFICE", tagc: "il" }]], W("good") - 0.2, W("land") - 0.3);
  E.card(d, "P048", W("Cambodia,", 2) + 0.2, W("Forced") - 0.05, { w: 1300 });
  E.bg(e, ["P034"], tMan, tTwo, { dim: 0.78, tag: "SIHANOUKVILLE PROVINCE, CAMBODIA" });
  E.inset(f, "P044", 1330, 650, 440, 290, W("UN's") - 0.15, W("UN's") + 1.5, { tag: "VOLKER TÜRK · UN HUMAN RIGHTS CHIEF" });
  E.inset(f, "P045", 1330, 650, 440, 290, W("UN's") + 1.35, tMoney, { tag: "VOLKER TÜRK", pop: false });
  // the money
  E.card(g, "P067", W("dollars") + 0.3, W("Worldwide") - 0.15, { w: 1450 });
  E.bg(g, [["P064", W("Worldwide") - 0.2, tCJ, { dim: 0.78, tag: "ILLUSTRATIVE · GLOBAL TRADE", tagc: "il", pos: "50% 20%" }]], W("Worldwide") - 0.2, tCJ);
  // CJNG and Puerto Vallarta timeshares
  E.bg(h, [["P059", tCJ, W("Treasury") - 0.1, { dim: 0.55 }], ["P061", W("Treasury") - 0.1, W("timeshare") - 0.15, { dim: 0.6, tag: "PUERTO VALLARTA, MEXICO" }],
    ["P063", W("timeshare") - 0.15, W("Vallarta,") + 0.4, { dim: 0.55, tag: "PUERTO VALLARTA, MEXICO" }], ["P062", W("Vallarta,") + 0.4, W("older") - 0.1, { dim: 0.6 }],
    ["P060", W("older") - 0.1, tPat, { dim: 0.55, tag: "PUERTO VALLARTA, MEXICO" }]], tCJ, tPat);
  hide(stop);
  E.backdrop([["P036", 0, tPig + 0.3], ["P148", tPig, tWho + 0.3, { pos: "50% 40%" }], ["P035", W("Forced") - 0.3, tMan + 0.3, { dim: 0.78 }], ["P037", tWho, tUN + 0.3, { pos: "50% 40%" }],
    ["P036", tTwo, tMoney + 0.3], ["P147", tMoney, W("Worldwide"), { pos: "50% 40%" }], ["P149", tPat, E.DUR, { pos: "50% 40%" }]]);
  E.hideAt(W("name") - 0.15, [ph, pigT, heart]);
  E.hideAt(W("Cambodia,", 2) + 0.05, [n1, l1, n2, l2, evUN]); // the UN card carries the numbers
}
