/* Chapter 7 · Guns go south. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 181, 71], 0.1, 0.4);

  // ===== A · drugs go north, guns and money go south (0 – 7.5) =====
  const tB = W("Mexico") - 0.2;
  const a = E.beat(0.05, tB, "pull", "push");
  const mw = E.div(a, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M = E.map(mw, "na", 160, 90, 1, { fill: "rgba(245,245,242,0.07)" });
  const part = E.lbl(a, "THE PART MOST PEOPLE NEVER THINK ABOUT", 960, 110, "opacity:0;font-size:30px;color:var(--ink)");
  E.fadeIn(W("part") - 0.1, part);
  M.hi("Mexico", "rgba(200,255,77,0.18)", W("chain") - 0.1);
  M.hi("United States of America", "rgba(124,196,255,0.12)", W("chain") - 0.1);
  M.arc("culiacan", "philly", W("Drugs") - 0.1, "#FF6B6B", 0.9, 0.18);
  const dn = E.tag(a, "DRUGS GO NORTH ↑", 1360, 300, "var(--red)", "opacity:0;font-size:40px"); E.popIn(W("north.") - 0.15, dn);
  M.arc("phoenix", "mexicocity", W("Guns") - 0.1, "#7CC4FF", 0.9, -0.25);
  const gs = E.tag(a, "GUNS AND MONEY GO SOUTH ↓", 1300, 880, "var(--teal)", "opacity:0;font-size:40px"); E.popIn(W("south.") - 0.15, gs);
  E.sfx(W("north.") - 0.1, "rise", { g: 0.3 }); E.sfx(W("south.") - 0.1, "drop", { g: 0.35 });

  // ===== B · strict laws, one gun store, 7 in 10 from the US (7.7 – 21.3) =====
  const tC = W("Mariana") - 0.15;
  const b = E.beat(tB, tC, "push", "whipL");
  const law = E.stamp(b, "STRICT GUN LAWS", 480, 170, W("strict") - 0.05, "var(--amber)", 64);
  const store = E.ic(b, "store", 480, 430, 260, "opacity:0"); E.popIn(W("one") - 0.15, store);
  const one = E.big(b, "1", 640, 330, 150, "var(--amber)", "opacity:0"); E.popIn(W("legal") - 0.1, one);
  const ls = E.lbl(b, "MAIN LEGAL GUN STORE IN THE WHOLE COUNTRY", 480, 590, "opacity:0;font-size:26px;color:var(--ink)"); E.fadeIn(W("store") - 0.1, ls);
  const army = E.ic(b, "shield", 340, 680, 100, "opacity:0"); E.popIn(W("army") - 0.1, army);
  const at = E.tag(b, "RUN BY THE ARMY", 560, 680, "var(--teal)", "opacity:0;font-size:30px"); E.popIn(W("army") - 0.05, at);
  // seven in ten
  const sq = []; for (let i = 0; i < 10; i++) sq.push(E.div(b, "abs", `left:${1020 + (i % 5) * 150}px;top:${240 + Math.floor(i / 5) * 150}px;width:120px;height:120px;border-radius:22px;background:rgba(245,245,242,0.1);border:3px solid rgba(245,245,242,0.2);opacity:0`));
  E.popIn(W("government") - 0.1, sq, 0.04); E.sfx(W("government") - 0.1, "pops", { g: 0.3 });
  sq.slice(0, 7).forEach((s, i) => tl.to(s, { background: "#7CC4FF", borderColor: "#7CC4FF", duration: 0.15 }, W("seven") + i * 0.09));
  E.sfx(W("seven"), "ticks", { g: 0.3, d: 0.6 });
  const sv = E.big(b, "About 7 in 10", 1320, 610, 104, "var(--teal)", "opacity:0"); E.popIn(W("ten") - 0.15, sv);
  const sl = E.lbl(b, "OF GUNS RECOVERED IN MEXICO AND SUBMITTED FOR TRACING", 1320, 700, "opacity:0;font-size:24px;color:var(--ink)"); E.fadeIn(W("traced") - 0.2, sl);
  const evB1 = E.evidence(b, 1050, 760, { org: "US GAO · 2021 and 2026", line: "Of guns recovered in Mexico and submitted for tracing, roughly two-thirds to 70% came from the US.", rot: 1.5, w: 600, size: 28 }, W("States.") - 0.3);
  const evB2 = E.evidence(b, 150, 750, { org: "CBS News", line: "Mexico's legal gun sales are run by the army, mostly from one store.", rot: -1.5, w: 520, size: 26 }, W("runs") - 0.2, W("government") - W("runs") - 0.3);

  // ===== C · a rifle in a parking lot, no ID; no beer, no ID (21.4 – 39.9) =====
  const tD = W("Many") - 0.15;
  const c = E.beat(tC, tD, "whipL", "whipL");
  const ez = E.hl(c, "HOW EASY IT CAN BE", 960, 140, 76, "opacity:0"); E.popIn(W("easy") - 0.15, ez);
  tl.to(ez, { opacity: 0, duration: 0.3 }, W("Arizona,") - 0.3);
  const az = E.tag(c, "ARIZONA, USA", 960, 140, "var(--amber)", "opacity:0;font-size:34px"); E.popIn(W("Arizona,") - 0.1, az);
  const ph = E.phone(c, 520, 520, 0.78, { chat: "Online ad", chatSub: "private seller" });
  tl.fromTo(ph, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, W("online") - 0.3);
  E.bubble(ph.scr, "FOR SALE: AK-47 rifle", "l", 150, W("ad") - 0.1);
  E.bubble(ph.scr, "Meet in the Taco Bell parking lot?", "l", 260, W("Taco") - 0.2);
  const pl = E.tag(c, "A TACO BELL PARKING LOT", 520, 960, "var(--ink)", "opacity:0;font-size:26px"); E.popIn(W("parking") - 0.1, pl);
  const price = E.big(c, "$0", 1080, 360, 150, "var(--amber)", "opacity:0");
  E.popIn(W("Seven", 2) - 0.3, price); E.count(price, W("Seven", 2) - 0.2, W("dollars.") + 0.1, 0, 700, (v) => "$" + Math.round(v));
  E.sfx(W("Seven", 2) - 0.2, "ticks", { g: 0.25, d: 0.9 });
  const idk = E.ic(c, "idcard", 1080, 560, 150, "opacity:0"); E.popIn(W("asked") - 0.1, idk);
  const nidc = E.stamp(c, "NO ID CHECK", 1080, 690, W("ID.") - 0.05, "var(--red)", 56);
  E.evidence(c, 1360, 420, { org: "Mariana van Zeller", line: "Bought a rifle from an online ad for $700. No ID asked.", hers: true, rot: 1.5, w: 480, size: 28 }, W("bought") - 0.1, W("Then") - W("bought") - 0.2);
  // the same night: the beer
  tl.to([ph, pl, price, idk], { opacity: 0.25, duration: 0.3 }, W("Then") - 0.2);
  const night = E.tag(c, "THAT SAME NIGHT", 1500, 220, "var(--teal)", "opacity:0;font-size:30px"); E.popIn(W("same") - 0.1, night);
  const bar = E.ic(c, "beer", 1500, 450, 230, "opacity:0"); E.popIn(W("bar") - 0.15, bar);
  const nb = E.tag(c, "A BAR WOULDN'T SELL HER A BEER", 1500, 640, "var(--ink)", "opacity:0;font-size:26px"); E.popIn(W("wouldn't") - 0.1, nb);
  const nid = E.ic(c, "prohibited", 1500, 450, 260, "opacity:0"); E.popIn(W("No") - 0.05, nid); E.sfx(W("No") - 0.05, "buzz", { g: 0.4 });
  const nidt = E.big(c, "NO ID.", 1500, 780, 110, "var(--red)", "opacity:0"); E.popIn(W("ID.", 2) - 0.1, nidt);

  // ===== D · two views (40.0 – end) =====
  const d = E.beat(tD, null, "whipL");
  E.mood(tD, [124, 196, 255], 1.0, 0.35);
  const bal = E.ic(d, "balance", 960, 200, 200, "opacity:0"); E.popIn(W("Many") - 0.1, bal);
  E.sway(bal, W("Many") + 0.4, W("beer.", 2), 6, 1.6);
  const card = (x, head, col, lines, t) => {
    const k = E.div(d, "abs", `left:${x}px;top:360px;width:760px;padding:40px 44px;border-radius:30px;background:#14161D;border:2px solid ${col};opacity:0`);
    E.div(k, "", `font-family:Mono,monospace;font-weight:700;font-size:26px;letter-spacing:0.14em;color:${col}`, head);
    const ls = lines.map(([txt]) => E.div(k, "", "margin-top:22px;font-size:46px;font-weight:800;line-height:1.15;opacity:0", txt));
    E.slideIn(t, k, { y: 60 }); E.sfx(t, "card", { g: 0.3 });
    lines.forEach(([, tt], i) => tl.fromTo(ls[i], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35 }, tt));
    return k;
  };
  card(160, "MANY AMERICANS", "rgba(245,245,242,0.5)", [["Owning a gun is a basic right.", W("basic") - 0.3], ["Keep the government out of the way.", W("government", 2) - 0.2]], W("Americans") - 0.2);
  card(1000, "MARIANA'S VIEW", "var(--teal)", [["A right comes with responsibility.", W("if") - 0.1], ["Some checks.", W("checks.") - 0.2]], W("view") - 0.2);
  const beer = E.ic(d, "beer", 1380, 900, 120, "opacity:0"); E.popIn(W("beer.", 2) - 0.2, beer);
  const lb = E.tag(d, "LIKE FOR A BEER", 1100, 900, "var(--teal)", "opacity:0;font-size:30px"); E.popIn(W("Like") - 0.1, lb);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(store);
  E.bg(a, [["P136", 0.05, tB, { dim: 0.5, tag: "US–MEXICO BORDER WALL · YUMA, ARIZONA (CBP)" }]], 0.05, tB);
  E.bg(b, [["P134", W("seven") - 0.3, tC, { dim: 0.72, tag: "ILLUSTRATIVE", tagc: "il" }]], W("seven") - 0.3, tC);
  E.card(b, "P139", W("traced") - 0.3, tC, { w: 1450 });
  E.bg(c, [["P131", W("AK-47") - 0.3, W("Seven", 2) + 0.8, { dim: 0.62, tag: "ILLUSTRATIVE · AN AK-47 RIFLE", tagc: "il" }],
    ["P133", W("Seven", 2) + 0.8, W("Then") - 0.2, { dim: 0.72, tag: "ILLUSTRATIVE · AK-47 TRAINING, IRAQ", tagc: "il" }]], W("AK-47") - 0.3, W("Then") - 0.2);
  E.bg(d, [["P135", tD, W("view") - 0.3, { dim: 0.62, tag: "A US GUN STORE · CULVER CITY, CALIFORNIA" }],
    ["P132", W("view") - 0.3, E.DUR, { dim: 0.74, tag: "A US GUN-LAW ANNOUNCEMENT · CALIFORNIA" }]], tD, E.DUR);
  // v2.1: one clean card for the tracing number; no clip-art as the main picture
  hide(evB1, army, bar, nid, bal, beer, sl);
  E.hideAt(W("traced") - 0.35, [law, one, ls, at, sq, sv, sl, evB2]);
  nb.style.top = "450px";
  E.hideAt(W("Then") - 0.15, [ph, pl, price, idk, nidc, az]);
  E.backdrop([["P136", tB, W("seven") + 0.2, { dim: 0.78, tag: "YUMA, ARIZONA (CBP)" }], ["P136", tC, W("AK-47") + 0.2, { dim: 0.7, ms: 4, tag: "ARIZONA, USA (CBP)" }],
    ["P143", W("Then") - 0.3, tD + 0.3, { dim: 0.7, tag: "ILLUSTRATIVE · A NIGHT STREET", tagc: "il" }]]);
}
