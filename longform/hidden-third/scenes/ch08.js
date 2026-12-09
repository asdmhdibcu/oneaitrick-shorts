/* Chapter 8 · The hitman's question. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [60, 70, 110], 0.1, 0.4);

  // ===== A · the last story (0 – 3.5) =====
  const tB = P("In South Africa") - 0.15;
  const a = E.beat(0.05, tB, "fade", "zoom");
  const cdl = E.ic(a, "candle", 960, 420, 200, "opacity:0"); E.fadeIn(0.3, cdl, 0.8);
  const ls = E.hl(a, "THE LAST STORY", 960, 640, 96, "opacity:0"); E.popIn(W("last") - 0.1, ls);
  const st = E.lbl(a, "THE ONE THAT STICKS", 960, 740, "opacity:0;font-size:30px;color:var(--amber)"); E.fadeIn(W("sticks.") - 0.2, st);

  // ===== B · a hitman in South Africa, $1,500 (3.6 – 12.7) =====
  const tC = W("He", 2) - 0.15;
  const b = E.beat(tB, tC, "zoom", "whipL");
  const mw = E.div(b, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M = E.map(mw, "world", 110, 60, 1, { fill: "rgba(245,245,242,0.06)" });
  M.hi("South Africa", "rgba(200,255,77,0.35)", W("Africa,") - 0.1);
  M.pin("joburg", "SOUTH AFRICA", W("South"), "#C8FF4D", "r");
  tl.fromTo(mw, { scale: 1 }, { scale: 2.2, x: -135, y: -178, duration: 1.4, ease: "power2.inOut" }, W("interviewed") - 0.4);
  tl.to(mw, { opacity: 0.07, duration: 0.4 }, W("killed") - 0.4);
  const man = E.ic(b, "bust", 560, 430, 300, "opacity:0"); E.fadeIn(W("hitman.") - 0.2, man, 0.5);
  const hm = E.tag(b, "A HITMAN", 560, 640, "var(--red)", "opacity:0;font-size:34px"); E.popIn(W("hitman.") - 0.05, hm);
  const pr = E.big(b, "$0", 1300, 400, 170, "var(--amber)", "opacity:0");
  E.popIn(W("fifteen") - 0.3, pr); E.count(pr, W("fifteen") - 0.2, W("dollars") + 0.2, 0, 1500, (v) => "$" + Math.round(v).toLocaleString("en-US"));
  E.sfx(W("fifteen") - 0.2, "ticks", { g: 0.25, d: 1.0 });
  const pe = E.lbl(b, "FOR EACH PERSON HE KILLED", 1300, 530, "opacity:0;font-size:28px;color:var(--ink)"); E.fadeIn(W("each.") - 0.2, pe);
  const lc = E.tag(b, "WHAT A LIFE COST THERE", 1300, 640, "var(--red)", "opacity:0;font-size:32px"); E.popIn(W("life") - 0.1, lc);
  E.evidence(b, 1000, 760, { org: "Mariana van Zeller", line: "A hitman in South Africa: about $1,500 a killing.", hers: true, rot: 1.5, w: 600, size: 30 }, W("each.") - 0.2);

  // ===== C · "bad men" / "Unfortunately, I do." (12.8 – 21.9) =====
  const tD = W("Then") - 0.15;
  const c = E.beat(tC, tD, "whipL", "fade");
  const man2 = E.ic(c, "bust", 400, 470, 300, "opacity:0"); E.fadeIn(tC, man2, 0.4);
  const bm = E.tag(c, "ONLY “BAD MEN”", 400, 690, "var(--amber)", "opacity:0;font-size:34px"); E.popIn(W("bad") - 0.1, bm);
  E.quote(W("asked") - 0.2, W("And") - 0.3, "Do you see yourself as a bad person?", "Mariana's question", { size: 76, cps: 0.05, scrim: 0.6 });
  E.quote(W("said", 2) - 0.2, tD - 0.05, "Unfortunately, I do.", "The hitman", { size: 110, cps: 0.07, scrim: 0.7 });
  E.sfx(W("Unfortunately,"), "sub", { g: 0.4 });

  // ===== D · his childhood (22.0 – 30.0) =====
  const tE = P("So she asked him", 2) - 0.15;
  const d = E.beat(tD, tE, "fade", "fade");
  E.mood(tD, [40, 40, 60], 1.0, 0.45);
  const ch = E.tag(d, "HIS CHILDHOOD", 960, 160, "var(--ink)", "opacity:0;font-size:34px"); E.popIn(W("childhood.") - 0.15, ch);
  const p1 = E.ic(d, "bust", 760, 420, 230, "opacity:0"), p2 = E.ic(d, "silhouettewoman", 1160, 420, 230, "opacity:0");
  E.popIn(W("parents") - 0.2, [p1, p2], 0.12);
  const kid = E.ic(d, "bust", 960, 520, 120, "opacity:0"); E.popIn(W("parents") + 0.1, kid);
  tl.to([p1, p2], { filter: "grayscale(1) brightness(0.35)", opacity: 0.4, duration: 0.5 }, W("killed", 3) - 0.1);
  E.sfx(W("killed", 3), "thud", { g: 0.4 });
  const byh = E.stamp(d, "BY HITMEN", 960, 790, W("hitmen.") - 0.05, "var(--red)", 58);
  tl.to([p1, p2], { opacity: 0, duration: 0.6 }, W("alone,") - 0.3);
  const city = E.ic(d, "nightcity", 960, 470, 520, "opacity:0"); tl.to(city, { opacity: 0.35, duration: 0.8 }, W("grew") - 0.2);
  tl.to(kid, { y: 140, scale: 1.4, duration: 0.8, ease: "power2.inOut" }, W("grew") - 0.2);
  const al = E.lbl(d, "ALONE, ON THE STREET", 960, 880, "opacity:0;font-size:32px;color:var(--ink)"); E.fadeIn(W("street.") - 0.4, al);

  // ===== E · the question (30.1 – 38.5) =====
  const tF = W("After") - 0.15;
  const e = E.beat(tE, tF, "fade", "fade");
  E.quote(tE + 0.05, W("He", 6) - 0.25, "Do you see that you're doing to other children exactly what was done to you?", "Mariana's question", { size: 70, cps: 0.045, scrim: 0.7 });
  const th = E.ic(e, "thought", 960, 400, 220, "opacity:0"); E.fadeIn(W("He", 6) - 0.2, th, 0.5);
  const nt = E.hl(e, "He had never thought about that.", 960, 620, 76, "opacity:0"); E.fadeIn(W("never") - 0.1, nt, 0.6);
  E.sfx(W("never"), "swell", { g: 0.3 });

  // ===== F · he came back (38.6 – 49.5) =====
  const tG = W("That's", 2) - 0.15;
  const f = E.beat(tF, tG, "fade", "whipL");
  E.mood(tF, [255, 181, 71], 1.0, 0.35);
  const man3 = E.ic(f, "pensive", 960, 380, 240, "opacity:0"); E.popIn(W("came") - 0.2, man3);
  const em = E.tag(f, "HE CAME BACK, EMOTIONAL", 960, 580, "var(--amber)", "opacity:0;font-size:32px"); E.popIn(W("emotional.") - 0.2, em);
  tl.to([man3, em], { opacity: 0, duration: 0.25 }, W("You're", 2) - 0.3);
  tl.to(man3, { opacity: 1, duration: 0.3 }, W("He", 10) - 0.1);
  E.quote(W("You're", 2) - 0.15, W("He", 10) - 0.2, "You're the first person who ever asked about my life.", "The hitman", { size: 84, cps: 0.05, scrim: 0.7 });
  const q1 = E.tag(f, "HE SAID HE WANTED TO QUIT", 960, 700, "var(--teal)", "opacity:0;font-size:34px"); E.popIn(W("quit.") - 0.2, q1);
  const q2 = E.lbl(f, "SHE DOESN'T KNOW IF HE DID", 960, 790, "opacity:0;font-size:28px;color:var(--muted)"); E.fadeIn(W("know") - 0.2, q2);

  // ===== G · why criminals talk to her (49.6 – 59.3) =====
  const tH = P("And that's where") - 0.15;
  const g = E.beat(tG, tH, "whipL", "fade");
  const hdr = E.hl(g, "WHY CRIMINALS TALK TO HER", 960, 160, 84, "opacity:0"); E.popIn(W("criminals") - 0.15, hdr);
  const rows = [["crown", "Ego", "ego."], ["siren", "No fear of the police", "fear"], ["speech", "Everyone wants to be understood", "understood."]];
  const rr = rows.map(([icn, t, w], i) => {
    const r = E.div(g, "abs", `left:300px;top:${290 + i * 200}px;width:1300px;height:170px;opacity:0`);
    E.ic(r, icn, 85, 85, 140); E.div(r, "abs", `left:190px;top:46px;font-size:${i === 2 ? 66 : 58}px;font-weight:900;white-space:nowrap;${i === 2 ? "color:var(--amber)" : ""}`, t);
    E.slideIn(W(w) - 0.25, r, { x: -60 }); E.sfx(W(w) - 0.2, "pop", { g: 0.3 }); return r;
  });
  const most = E.tag(g, "MOSTLY", 1500, 650, "var(--amber)", "opacity:0;font-size:30px"); E.popIn(W("mostly,") - 0.1, most);
  tl.to([rr[0], rr[1]], { opacity: 0.35, duration: 0.3 }, W("mostly,") - 0.1);
  E.glow(rr[2], W("understood."), "rgba(200,255,77,0.5)");

  // ===== H · broken systems make them (59.4 – end) =====
  const h = E.beat(tH, null, "fade");
  const wv = E.ic(h, "globe", 960, 420, 220, "opacity:0"); E.popIn(W("view") - 0.2, wv);
  const wl = E.hl(h, "HER WHOLE VIEW OF THE WORLD", 960, 640, 76, "opacity:0"); E.popIn(W("whole") - 0.2, wl);
  tl.to([wv, wl], { opacity: 0, duration: 0.3 }, P("People aren't born") - 0.4);
  E.mood(tH, [124, 196, 255], 1.2, 0.35);
  E.statement(P("People aren't born") - 0.15, W("Fix") - 0.25, "People aren't born monsters.<br><span class='t'>Broken systems make them.</span>", { size: 104, times: [W("People", 2), W("aren't"), W("born"), W("monsters."), W("Broken"), W("systems"), W("make"), W("them.")], sfx: "thud" });
  const lnk = E.chain(h, [{ icon: "link", label: "FIX THE SYSTEMS" }, { icon: "chartdown", label: "LESS EVIL" }], 660, 470, 600);
  E.popIn(W("Fix") - 0.1, lnk[0]); E.popIn(W("less") - 0.1, lnk[1]);
  const ar = E.svg(h, 380, 60, `<path d="M10 30 H340 M310 8 L344 30 L310 52" stroke="#7CC4FF" stroke-width="8" fill="none" stroke-linecap="round"/>`, "left:770px;top:440px");
  E.draw(W("and", 3) - 0.1, ar.querySelectorAll("path"), 0.5);
  const fin = E.lbl(h, "LESS EVIL IN THE WORLD", 960, 700, "opacity:0;font-size:34px;color:var(--teal)"); E.fadeIn(W("evil") - 0.1, fin);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(cdl, man, man2, p1, p2, kid, city, man3);
  E.bg(a, [["P143", 0.05, tB, { dim: 0.5, tag: "ILLUSTRATIVE · NOT SOUTH AFRICA", tagc: "il" }]], 0.05, tB);
  E.bg(b, [["P142", W("killed") - 0.4, W("life") - 0.2, { dim: 0.55, tag: "JOHANNESBURG, SOUTH AFRICA" }], ["P141", W("life") - 0.2, tC, { dim: 0.6, tag: "JOHANNESBURG, SOUTH AFRICA" }]], W("killed") - 0.4, tC);
  E.bg(c, [["P140", tC, tD, { dim: 0.6, tag: "JOHANNESBURG, SOUTH AFRICA" }]], tC, tD);
  E.card(d, "P146", W("childhood.") - 0.1, W("grew") - 0.3, { w: 1400 });
  E.bg(d, [["P143", W("grew") - 0.3, tE, { dim: 0.55, ms: 4, tag: "ILLUSTRATIVE · NOT SOUTH AFRICA", tagc: "il" }]], W("grew") - 0.3, tE);
  // v2.1: real places behind the quotes, no clip-art
  hide(ch, th, wv);
  E.backdrop([["P142", tD, W("grew") + 0.3, { dim: 0.82, tag: "JOHANNESBURG, SOUTH AFRICA" }], ["P141", tE, tF + 0.3, { dim: 0.8, tag: "JOHANNESBURG, SOUTH AFRICA" }], ["P140", tF, tG + 0.3, { dim: 0.8, tag: "JOHANNESBURG, SOUTH AFRICA" }],
    ["P011", tG, tH + 0.3, { dim: 0.78, pos: "30% 30%" }], ["P010", tH, E.DUR, { dim: 0.8, pos: "50% 22%" }]]);
  hide(byh); // the card already says it
}
