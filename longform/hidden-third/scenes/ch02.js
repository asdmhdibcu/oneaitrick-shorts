/* Chapter 2 · The hidden third: gray, black, and why it grows. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 181, 71], 0.1, 0.5);

  // ===== A · the question =====
  const tQ = W("what");
  E.statement(0.3, W("Picture") - 0.25, "What even <em>is</em> a black market?", { size: 128, times: [0.45, W("even"), W("IS"), W("a"), W("black"), W("market?")] });

  // ===== B · gray: a fruit cart (4.3 – 14.6) =====
  const tBlack = W("Now") - 0.15;
  const b = E.beat(W("Picture") - 0.2, tBlack, "up", "whipL");
  const cartX = 640;
  E.shadow(b, cartX, 640, 360, 0.8);
  const cart = E.ic(b, "cart", cartX, 520, 300, "opacity:0");
  const apples = [[-70, 400], [0, 380], [70, 400], [-35, 350], [35, 350]].map(([dx, y], i) => E.ic(b, "apple", cartX + dx, y, 90, "opacity:0"));
  E.slideIn(W("Picture") - 0.05, cart, { x: -300 });
  E.popIn(W("fruit") - 0.1, apples, 0.06);
  E.sfx(W("fruit") - 0.1, "pops", { g: 0.3, n: 5, gap: 0.06 });
  const noL = E.tag(b, "NO LICENSE", 1250, 380, "var(--muted)", "opacity:0;font-size:32px");
  const noT = E.tag(b, "NO TAXES", 1250, 480, "var(--muted)", "opacity:0;font-size:32px");
  E.popIn(W("license,") - 0.1, noL); E.popIn(W("taxes.") - 0.1, noT);
  const gray = E.hl(b, "GRAY MARKET", 1250, 640, 96, "color:#b9b3aa;opacity:0");
  E.slideIn(W("gray") - 0.1, gray, { y: 40 });
  const gs = E.lbl(b, "LEGAL GOODS · SOLD OUTSIDE THE SYSTEM", 1250, 720, "opacity:0;font-size:24px;color:var(--ink)");
  E.fadeIn(W("Legal") - 0.1, gs);

  // ===== C · black (14.7 – 21) =====
  const tPut = W("Put") - 0.15;
  const c = E.beat(tBlack, tPut, "whipL", "pull");
  E.mood(tBlack, [255, 107, 107], 0.6, 0.55);
  const pills = E.ic(c, "pill", 520, 430, 230, "opacity:0");
  const people = E.ic(c, "busts", 820, 430, 230, "opacity:0;filter:brightness(0.75)");
  const chains = E.ic(c, "chains", 670, 640, 200, "opacity:0");
  E.popIn(W("drugs") - 0.1, pills); E.popIn(W("people.") - 0.15, people); E.popIn(W("people.") + 0.2, chains);
  const blk = E.hl(c, "BLACK MARKET", 1320, 470, 96, "color:var(--red);opacity:0");
  E.slideIn(W("black", 2) - 0.1, blk, { y: 40 });
  E.stamp(c, "ILLEGAL", 1320, 620, W("Illegal,") - 0.05, "var(--red)", 70);

  // ===== D · together: the hidden third, measured (21 – 35.5) =====
  const tWhy = W("So", 2) - 0.15;
  const d = E.beat(tPut, tWhy, "pull", "zoom");
  E.mood(tPut, [255, 181, 71], 0.8, 0.5);
  const g1 = E.div(d, "abs", "left:520px;top:300px;width:300px;height:300px;border-radius:50%;background:rgba(185,179,170,0.35);opacity:0");
  const b1 = E.div(d, "abs", "left:1100px;top:300px;width:300px;height:300px;border-radius:50%;background:rgba(255,107,107,0.45);opacity:0");
  E.lbl(g1, "GRAY", 150, 150, "color:var(--ink)"); E.lbl(b1, "BLACK", 150, 150, "color:var(--ink)");
  E.popIn(W("gray", 2) - 0.1, g1); E.popIn(W("black", 3) - 0.1, b1);
  tl.to(g1, { x: 290, duration: 0.6, ease: "power3.inOut" }, W("together,") - 0.1);
  tl.to(b1, { x: -290, duration: 0.6, ease: "power3.inOut" }, W("together,") - 0.1);
  tl.to([g1, b1], { opacity: 0, scale: 0.6, duration: 0.4 }, W("hidden") - 0.3);
  E.sfx(W("together,"), "merge", { g: 0.35 });
  const dn = E.donut(d, 700, 450, 230, 64, 0.319, W("hidden") - 0.1, 1.2, "var(--amber)");
  tl.fromTo(dn, { opacity: 0 }, { opacity: 1, duration: 0.3 }, W("hidden") - 0.2);
  const pct = E.big(d, "0%", 700, 450, 120, "var(--amber)", "opacity:0");
  E.fadeIn(W("hidden") - 0.2, pct, 0.2);
  E.count(pct, W("hidden") - 0.1, W("hidden") + 1.1, 0, 31.9, (v) => v.toFixed(1) + "%");
  const ttl = E.lbl(d, "THE HIDDEN THIRD", 700, 760, "opacity:0;font-size:32px;color:var(--ink)");
  E.fadeIn(W("third.") , ttl);
  const evD = E.evidence(d, 1110, 280, { org: "IMF Working Paper 18/17", line: "Shadow economies of 158 countries averaged 31.9% of GDP, 1991–2015.", date: "Medina & Schneider, 2018", rot: 2 }, W("IMF") - 0.15);
  const n158 = E.big(d, "158", 1420, 700, 90, "var(--cream)", "opacity:0;text-shadow:none");
  const n158l = E.lbl(d, "COUNTRIES", 1420, 770, "opacity:0;font-size:24px");
  E.popIn(W("hundred") - 0.1, [n158, n158l], 0.1);
  E.count(n158, W("hundred"), W("countries") + 0.1, 0, 158);

  // ===== E · why it grows (35.5 – 43.9) =====
  const tCal = W("Here's") - 0.15;
  const e = E.beat(tWhy, tCal, "zoom", "whipL");
  const q = E.hl(e, "So why does it get so big?", 960, 360, 80, "opacity:0;color:var(--ink)");
  E.slideIn(W("So", 2), q, { y: 30 });
  tl.to(q, { opacity: 0.25, y: -120, scale: 0.7, duration: 0.5 }, P("Black markets grow") - 0.35);
  E.statement(P("Black markets grow") - 0.05, tCal - 0.05, "Black markets grow wherever the <em>system</em> stops working.", { size: 104, y: 52, scrim: 0.5, times: [P("Black markets grow"), P("markets grow"), P("grow wherever"), P("wherever the"), P("the system stops"), P("system stops"), P("stops working"), P("working for")] });

  // ===== F · California (44 – 62.4) =====
  const tKeep = W("Keep") - 0.15;
  const f = E.beat(tCal, tKeep, "whipL", "push");
  const leaf = E.ic(f, "herb", 360, 330, 200, "opacity:0");
  const ca = E.hl(f, "CALIFORNIA", 360, 480, 64, "opacity:0;color:var(--cream)");
  E.popIn(W("California") - 0.1, [leaf, ca], 0.1);
  const legal = E.tag(f, "LEGAL ✓", 360, 580, "var(--teal)", "opacity:0;font-size:34px");
  E.popIn(W("legal", 2) - 0.1, legal);
  const fin = E.hl(f, "“Black market: finished.”", 360, 690, 40, "opacity:0;color:var(--muted)");
  E.fadeIn(W("finished.") - 0.6, fin);
  tl.to(fin, { opacity: 0.3, textDecoration: "line-through", duration: 0.3 }, W("But") );
  // the price of the legal route stacks up; small sellers can't get through the gate
  const stack = E.div(f, "abs", "left:860px;top:190px;width:300px;height:560px");
  const seg = (label, h, col, y) => { const s = E.div(stack, "abs", `left:0;bottom:${y}px;width:300px;height:${h}px;border-radius:10px;background:${col};opacity:0;transform-origin:50% 100%`); E.lbl(s, label, 150, h / 2, "font-size:22px;color:#0d0c0b"); return s; };
  const s1 = seg("PRODUCT", 140, "#b9b3aa", 0), s2 = seg("TAXES", 170, "#C8FF4D", 146), s3 = seg("LICENSES", 170, "#ff7a52", 322);
  E.lbl(f, "LEGAL PRICE", 1010, 800, "font-size:24px;color:var(--ink)");
  tl.fromTo(s1, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.4 }, W("taxes", 2) - 0.4);
  tl.fromTo(s2, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.4, ease: "back.out(1.6)" }, W("taxes", 2));
  tl.fromTo(s3, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: 0.4, ease: "back.out(1.6)" }, W("license", 2));
  E.sfx(W("taxes", 2), "thud", { g: 0.3 }); E.sfx(W("license", 2), "thud", { g: 0.3 });
  const gate = E.svg(f, 120, 420, `<rect x="10" y="0" width="16" height="420" fill="#8f8a82"/><rect x="94" y="0" width="16" height="420" fill="#8f8a82"/><rect class="bar1" x="10" y="140" width="100" height="18" fill="#FF6B6B"/>`, "left:1330px;top:330px;opacity:0");
  E.fadeIn(W("small") - 0.3, gate);
  const sellers = [0, 1, 2].map((i) => E.ic(f, "bust", 1560 + i * 90, 640, 110, "opacity:0"));
  E.slideIn(W("small") - 0.1, sellers, { x: 200 }, 0.1);
  tl.to(sellers, { x: -120, duration: 0.5, ease: "power2.out", stagger: 0.08 }, W("couldn't") - 0.3);
  tl.to(sellers, { x: -60, duration: 0.3, ease: "back.out(3)", stagger: 0.08 }, W("couldn't") + 0.2);
  E.shake(gate, W("couldn't") + 0.15, 0.35, 8); E.sfx(W("couldn't") + 0.15, "clank", { g: 0.35 });
  // and today: the illegal market is still bigger
  tl.to([stack, gate, sellers], { opacity: 0.12, duration: 0.4 }, W("today,") - 0.2);
  tl.to([leaf, ca, legal, fin], { opacity: 0.12, duration: 0.4 }, W("today,") - 0.2);
  const evF = E.evidence(f, 660, 180, { org: "NPR · April 2024", line: "California's cannabis enforcement chief: the black market is “definitely larger than the legal market.”", rot: -1.5, w: 720, size: 32 }, W("enforcement") - 0.4);
  const bars = E.bars(f, 660, 640, 620, [{ label: "ILLEGAL", value: 1.0, color: "var(--red)", val: "BIGGER" }, { label: "LEGAL", value: 0.62, color: "var(--teal)", val: "" }], W("bigger") - 0.4, 0.35, { gap: 105 });
  const ill = E.lbl(f, "ILLUSTRATIVE · NO OFFICIAL SPLIT", 970, 880, "opacity:0;font-size:20px"); E.fadeIn(W("bigger"), ill);

  // ===== G · keep it in your pocket (62.5 – end) =====
  const g = E.beat(tKeep, null, "pull");
  const card = E.div(g, "abs", "left:560px;top:300px;width:800px;padding:40px 46px;border-radius:24px;background:var(--cream);color:#1b1815;box-shadow:0 30px 80px rgba(0,0,0,0.6);opacity:0",
    `<div style="font-family:Mono,monospace;font-weight:700;font-size:24px;letter-spacing:0.16em;color:#6b6155">REMEMBER THIS</div><div style="font-size:56px;font-weight:900;line-height:1.1;margin-top:14px">The system fails → <span style="color:#c23b30">the black market grows.</span></div>`);
  tl.fromTo(card, { opacity: 0, y: 80, rotation: -4 }, { opacity: 1, y: 0, rotation: -1.5, duration: 0.55, ease: "back.out(1.5)" }, tKeep + 0.1);
  E.sfx(tKeep + 0.1, "card", { g: 0.3 });
  E.camPush(card, tKeep + 0.7, E.DUR, 1.0, 1.08);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(cart, apples, pills, people, chains, leaf, sellers, bars.map((x) => [x.L, x.b, x.v]));
  const tb0 = W("Picture") - 0.2;
  E.bg(b, ["P021", "P019", "P018"], tb0, tBlack, { dim: 0.5 });
  E.card(c, "P024", tBlack + 0.15, tPut, { x: 70, w: 1040 }); blk.style.left = "1500px";
  E.card(d, "P026", W("IMF") + 2.4, tWhy, { w: 1500 });
  E.hideAt(W("IMF") + 2.25, [dn, pct, ttl, evD, n158, n158l]);
  E.bg(f, ["P027", "P029", "P028", "P030"], tCal, W("today,") - 0.2, { dim: 0.62 });
  E.card(f, "P033", W("bigger") - 0.7, tKeep, { w: 1300, y: 150 });
  E.hideAt(W("bigger") - 0.8, [evF, stack, gate, leaf, ca, legal, fin]);
  E.backdrop([["P019", 0, tb0 + 0.4], ["P018", tBlack, tPut + 0.3], ["P057", tPut, tWhy + 0.3], ["P020", tWhy, tCal + 0.3, { pos: "50% 60%" }], ["P029", W("today,") - 0.4, tKeep + 0.3, { dim: 0.8 }]]);
  E.bg(g, ["P020"], tKeep, E.DUR, { dim: 0.72 });
}
