/* Chapter 4 · Love, money and a fake general (romance scams, sextortion). */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 181, 71], 0.1, 0.5);

  // ===== A · "How could you fall for that?" (0 – 11) =====
  const tB = P("A fake nose") - 0.15;
  const a = E.beat(0.05, tB, "pull", "whipL");
  const bh = E.ic(a, "brokenheart", 960, 430, 260, "opacity:0"); E.popIn(0.3, bh); E.sfx(0.3, "sub", { g: 0.4 });
  const vt = E.tag(a, "ROMANCE SCAM VICTIMS", 960, 640, "var(--amber)", "opacity:0;font-size:34px"); E.popIn(W("victims,") - 0.1, vt);
  tl.to([bh, vt], { opacity: 0, scale: 0.8, duration: 0.3 }, P("How could you") - 0.3);
  const qs = [[520, 300, -4], [1380, 260, 3], [760, 560, 2], [1220, 600, -3], [430, 720, 4]].map(([x, y, r], i) => {
    const b = E.div(a, "abs", `left:${x - 230}px;top:${y - 50}px;padding:22px 30px;border-radius:30px;border-bottom-left-radius:8px;background:#1E212B;font-size:${i ? 32 : 40}px;font-weight:800;opacity:0;transform:rotate(${r}deg)`, "How could you fall for that?");
    return b;
  });
  qs.forEach((b, i) => { tl.fromTo(b, { opacity: 0, scale: 0.6 }, { opacity: i ? 0.55 : 1, scale: 1, duration: 0.35, ease: "back.out(2)" }, P("How could you") - 0.1 + i * 0.18); E.sfx(P("How could you") - 0.1 + i * 0.18, "blip", { g: 0.2 }); });
  tl.to(qs, { opacity: 0.12, duration: 0.4 }, W("wild.") - 0.4);
  const bait = E.hl(a, "SHE BECAME <span style='color:var(--amber)'>THE BAIT</span>", 960, 470, 130, "opacity:0");
  E.popIn(W("bait.") - 0.25, bait); E.sfx(W("bait.") - 0.25, "hit", { g: 0.4 });

  // ===== B · Mary Zelle (11 – 23) =====
  const tC = W("Over") - 0.15;
  const b = E.beat(tB, tC, "whipL", "whipL");
  const woman = E.ic(b, "woman", 480, 430, 330, "opacity:0");
  E.shadow(b, 480, 620, 300, 0.7);
  E.popIn(W("fake") - 0.1, woman);
  const parts = [["FAKE NOSE", "nose,", 220, 230], ["WIG", "wig,", 740, 220], ["BIG GLASSES", "glasses.", 760, 600]].map(([t, w, x, y]) => { const tg = E.tag(b, t, x, y, "var(--amber)", "opacity:0;font-size:28px"); E.popIn(W(w) - 0.1, tg); E.sfx(W(w) - 0.1, "pop", { g: 0.3 }); return tg; });
  const gl = E.ic(b, "glasses", 480, 385, 150, "opacity:0");
  E.popIn(W("glasses.") - 0.05, gl, 0, { y: -80 });
  // her dating profile
  const ph = E.phone(b, 1340, 470, 0.84, {});
  const prof = E.div(ph.scr, "abs", "left:24px;right:24px;top:90px;height:560px;border-radius:30px;background:linear-gradient(170deg,#3a3129,#1c1814);opacity:0");
  E.photoIc(E.ic(prof, "woman", 196, 190, 220), "P010", { round: true, pos: "50% 22%" });
  E.div(prof, "abs", "left:30px;top:340px;font-size:44px;font-weight:900", "Mary Zelle");
  E.div(prof, "abs", "left:30px;top:400px;font-size:22px;font-weight:600;color:rgba(245,245,242,0.75);line-height:1.4", "Divorced · grown-up kids");
  tl.fromTo(prof, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45 }, W("Mary") - 0.2);
  E.sfx(W("Mary") - 0.2, "card", { g: 0.3 });
  const app = E.tag(b, "DATING APPS", 1340, 120, "var(--teal)", "opacity:0;font-size:28px");
  E.popIn(W("dating") - 0.1, app);
  for (let i = 0; i < 5; i++) E.notif(ph.scr, 40 + i * 30, { app: "MATCH", title: "New message", text: ["Hello beautiful 😊", "Hi Mary, I'm new here", "You have a kind smile", "Hello dear", "Are you single?"][i] }, W("minutes,") + i * 0.28);

  // ===== C · the general and the Clooneys (23 – 37.7) =====
  const tD = P("With a white-hat") - 0.15;
  const c = E.beat(tC, tD, "whipL", "zoom");
  const prof2 = (x, y, name, sub, col, t, rot) => {
    const k = E.div(c, "abs", `left:${x}px;top:${y}px;width:420px;padding:26px 28px;border-radius:26px;background:#14161D;border:2px solid ${col};opacity:0;transform:rotate(${rot}deg)`);
    E.ic(k, "bust", 60, 56, 90); E.div(k, "", "margin-left:110px;font-size:36px;font-weight:900;line-height:1.05", name); E.div(k, "", "margin-left:110px;margin-top:6px;font-family:Mono,monospace;font-size:20px;letter-spacing:0.1em;color:var(--muted)", sub);
    tl.fromTo(k, { opacity: 0, y: 60, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(1.8)" }, t); E.sfx(t, "pop", { g: 0.28 }); return k;
  };
  const gen = prof2(140, 200, "General ★★★★", "DEPLOYED · SYRIA", "rgba(200,255,77,0.7)", W("four-star") - 0.1, -2);
  const cl = [0, 1, 2].map((i) => prof2(700 + i * 40, 160 + i * 150, "George Clooney", "VERIFIED?", "rgba(245,245,242,0.25)", W("George") - 0.1 + i * 0.15, i * 2 - 2));
  const bp = [0, 1].map((i) => prof2(1260 + i * 40, 300 + i * 150, "Brad Pitt", "VERIFIED?", "rgba(245,245,242,0.25)", W("Brad") - 0.05 + i * 0.15, 2 - i * 3));
  const x3 = E.big(c, "×3", 1100, 760, 150, "var(--amber)", "opacity:0");
  E.popIn(W("Three", 2) - 0.05, x3); E.sfx(W("Three", 2), "boing", { g: 0.35 });
  E.shake(cl[1], W("Three", 2), 0.4, 10);
  const q = E.ic(c, "thinking", 300, 700, 170, "opacity:0");
  E.popIn(W("Which") - 0.1, q);

  // ===== D · the trace to Ghana (37.8 – 49.3) =====
  const tE = W("Then") - 0.15;
  const d = E.beat(tD, tE, "zoom", "whipL");
  const mw = E.div(d, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M = E.map(mw, "world", 110, 60, 1, { fill: "rgba(245,245,242,0.07)" });
  const det = E.ic(d, "detective", 300, 760, 200, "opacity:0");
  E.popIn(W("hacker,") - 0.2, det);
  const hk = E.tag(d, "WHITE-HAT HACKER", 300, 600, "var(--teal)", "opacity:0;font-size:26px"); E.popIn(W("good-guy") - 0.1, hk);
  M.pin("syria", "SYRIA?", W("traced") - 0.1, "#C8FF4D", "r");
  E.stamp(d, "NOT A GENERAL", 1400, 170, W("Not") - 0.05, "var(--red)", 52);
  M.arc("syria", "accra", W("trail") - 0.1, "#FF6B6B", 1.1, 0.25);
  M.pin("accra", "GHANA", W("Ghana,") - 0.1, "#FF6B6B", "l");
  M.hi("Ghana", "rgba(255,107,107,0.4)", W("Ghana,"));
  E.evidence(d, 1210, 610, { org: "Super Scam Me · Nat Geo, Oct 2026", line: "She traced her scammer to Ghana and confronted him.", hers: true, rot: 2, w: 600, size: 30 }, W("confront") - 0.4);

  // ===== E · Leslie (49.4 – 72.4) =====
  const tF = W("Romance") - 0.15;
  const e = E.beat(tE, tF, "whipL", "push");
  const les = E.div(e, "abs", "left:150px;top:200px;width:620px;opacity:0");
  E.ic(les, "woman", 130, 130, 220);
  E.div(les, "abs", "left:260px;top:60px;font-size:64px;font-weight:900", "Leslie");
  E.div(les, "abs", "left:262px;top:140px;font-family:Mono,monospace;font-weight:700;font-size:24px;letter-spacing:0.14em;color:var(--muted)", "LOUISIANA, USA");
  E.slideIn(W("Leslie,") - 0.2, les, { x: -80 });
  const yr = E.tag(e, "ALMOST A YEAR", 430, 520, "var(--amber)", "opacity:0;font-size:32px"); E.popIn(W("year,") - 0.1, yr);
  const fan = E.ic(e, "redheart", 430, 660, 120, "opacity:0"); E.popIn(W("relationship") - 0.1, fan);
  const ph2 = E.phone(e, 1300, 470, 0.84, { chat: "★ Rock star ✓", chatSub: "a page that looked verified" });
  const fake = E.tag(e, "FAKE ACCOUNT", 1300, 90, "var(--red)", "opacity:0;font-size:26px"); E.popIn(W("verified,") - 0.1, fake);
  E.bubble(ph2.scr, "Thank you for being a fan! What's your favorite song? 🎸", "l", 140, W("friendly") - 0.2);
  E.bubble(ph2.scr, "Skip the concert.", "l", 300, W("skip") - 0.1);
  E.bubble(ph2.scr, "Let's do a meet-and-greet ❤️", "l", 380, W("meet-and-greet,") - 0.1);
  E.bubble(ph2.scr, "Just pay my management.", "l", 470, W("management.") - 0.3, "warn");
  // the money keeps going
  const bills = []; for (let i = 0; i < 10; i++) bills.push(E.ic(e, "dollar", 360 + (i % 5) * 70, 800 - Math.floor(i / 5) * 60, 100, "opacity:0"));
  tl.to([les, yr, fan], { opacity: 0.25, duration: 0.4 }, W("more.") - 0.4);
  E.popIn(W("more.") - 0.05, bills.slice(0, 4), 0.06); E.popIn(W("more.", 2) - 0.05, bills.slice(4), 0.06);
  E.sfx(W("more.") - 0.05, "coins", { g: 0.35 }); E.sfx(W("more.", 2) - 0.05, "coins", { g: 0.4 });
  const house = E.ic(e, "house", 430, 470, 220, "opacity:0"), der = E.ic(e, "derelict", 430, 470, 220, "opacity:0");
  tl.to(bills, { opacity: 0.2, duration: 0.3 }, W("losing") - 0.4);
  E.popIn(W("losing") - 0.3, house);
  tl.to(house, { opacity: 0, duration: 0.4 }, W("house.") - 0.1); tl.to(der, { opacity: 1, duration: 0.4 }, W("house.") - 0.1);
  E.shake(der, W("house."), 0.5, 12); E.sfx(W("house."), "crack", { g: 0.45 });

  // ===== F · the number (72.5 – 79.1) =====
  const tG = P("And there's a darker") - 0.15;
  const f = E.beat(tF, tG, "push", "fade");
  const rb = E.big(f, "$0", 600, 440, 230, "var(--amber)", "opacity:0");
  const rl = E.lbl(f, "REPORTED LOST TO ROMANCE SCAMS · 2025", 600, 590, "opacity:0;font-size:28px;color:var(--ink)");
  E.popIn(W("billion") - 0.3, [rb, rl], 0.1);
  E.count(rb, W("billion") - 0.2, W("dollars") + 0.5, 0, 1.0, (v) => v >= 0.995 ? "$1B+" : "$" + Math.round(v * 1000) + "M");
  E.sfx(W("billion") - 0.2, "ticks", { g: 0.3, d: 1.0 });
  const evF = E.evidence(f, 1080, 300, { org: "FTC Consumer Sentinel", line: "Americans reported $1.16 billion lost to romance scams in January to September 2025.", date: "Reported losses, not all losses", rot: 1.5, w: 640, size: 34 }, W("FTC") - 0.4);

  // ===== G · sextortion (79.2 – 93.7) =====
  const tH = W("If") - 0.15;
  const g = E.beat(tG, tH, "fade", "fade");
  E.mood(tG, [79, 120, 209], 1.0, 0.45);
  const teen = E.ic(g, "worried", 480, 420, 280, "opacity:0");
  E.fadeIn(W("teenagers,") - 0.4, teen, 0.6);
  const tb = E.tag(g, "MOSTLY TEEN BOYS", 480, 640, "var(--cream)", "opacity:0;font-size:28px"); E.popIn(W("boys.") - 0.2, tb);
  const ph3 = E.phone(g, 1300, 470, 0.84, { chat: "“Sophie” 🙂", chatSub: "new contact" });
  E.bubble(ph3.scr, "you're cute. send a pic? 😉", "l", 140, W("cute") - 0.2);
  const lockI = E.ic(ph3.scr, "locked", 196, 330, 110, "opacity:0"); E.popIn(W("photo,") - 0.1, lockI);
  E.bubble(ph3.scr, "Pay now, or I send it to all your friends.", "l", 420, W("threatens") - 0.1, "warn");
  E.sfx(W("threatens"), "dread", { g: 0.35 });
  E.evidence(g, 160, 700, { org: "FBI warning", line: "Victims are often boys aged 14 to 17. Report it: tips.fbi.gov", rot: -1.5, w: 640, size: 28 }, W("FBI") - 0.2);
  tl.to(teen, { opacity: 0.3, duration: 0.4 }, W("FBI") - 0.3);

  // ===== H · what to do (93.8 – end) =====
  const h = E.beat(tH, null, "fade");
  E.mood(tH, [124, 196, 255], 1.0, 0.45);
  const hdr = E.lbl(h, "IF IT EVER HAPPENS TO YOU, OR YOUR KID", 960, 180, "opacity:0;font-size:30px;color:var(--teal)");
  E.fadeIn(W("If") , hdr);
  [["Don't pay", "don't"], ["Stop replying", "stop"], ["Tell someone you trust", "tell"], ["Report it", "report"]].forEach(([t, w], i) => {
    const row = E.div(h, "abs", `left:560px;top:${250 + i * 120}px;width:800px;height:96px;opacity:0`);
    E.ic(row, "check", 48, 48, 86); E.div(row, "abs", "left:110px;top:16px;font-size:56px;font-weight:900;white-space:nowrap", t);
    E.slideIn(W(w) - 0.12, row, { x: -60 }); E.sfx(W(w) - 0.1, "tick", { g: 0.35 });
  });
  tl.to(h, { opacity: 0, duration: 0.3 }, W("You're", 2) - 0.3);
  E.statement(W("You're", 2) - 0.05, E.DUR - 0.2, "You're not in trouble.<br><span class='t'>You're the victim.</span>", { size: 110, scrim: 0.3, times: [W("You're", 2), W("not", 3), W("in", 4), W("trouble."), W("You're", 3), P("the victim"), W("victim.")], sfx: "swell" });

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(bh, woman, gl, cl, bp, det, teen, les.querySelector(".ic"));
  E.bg(a, [["P055", 0.05, P("How could you") - 0.3, { dim: 0.45, tag: "ILLUSTRATIVE · A DATING APP", tagc: "il" }], ["P056", P("How could you") - 0.3, tB, { dim: 0.72 }]], 0.05, tB);
  // her disguise and the dating apps (a real photo of her, the disguise as a list)
  E.inset(b, "P011", 200, 150, 480, 640, W("fake") - 0.2, tC, { tag: "MARIANA VAN ZELLER", pos: "50% 20%" });
  parts.forEach((tg, i) => { tg.style.left = "930px"; tg.style.top = (300 + i * 110) + "px"; });
  E.inset(b, "P054", 760, 12, 1000, 143, W("dating") - 0.15, tC, { fit: "cover", kb: [1.0, 1.0] }); hide(app); ph.style.top = (parseFloat(ph.style.top) + 70) + "px";
  // three Clooneys, two Pitts: the real stars whose names the scammers used
  const st = [["P073", 560], ["P074", 940], ["P068", 1320]];
  st.forEach(([id, x], i) => E.inset(c, id, x, 120, 360, 440, W("George") - 0.12 + i * 0.16, W("Which") - 0.1, { tag: i ? "" : "GEORGE CLOONEY", pos: "50% 25%" }));
  [["P071", 640], ["P072", 980]].forEach(([id, x], i) => E.inset(c, id, x, 590, 320, 320, W("Brad") - 0.08 + i * 0.16, W("Which") - 0.1, { tag: i ? "" : "BRAD PITT", pos: "50% 25%" }));
  x3.style.left = "1560px"; x3.style.top = "760px";
  const fk = E.tag(c, "REAL STARS · FAKE PROFILES", 1500, 640, "var(--red)", "opacity:0;font-size:26px"); E.popIn(W("George") + 0.6, fk);
  E.bg(c, [["P069", W("Which") - 0.1, (W("Which") + tD) / 2, { dim: 0.45, tag: "THE REAL GEORGE CLOONEY", pos: "50% 30%" }], ["P070", (W("Which") + tD) / 2, tD, { dim: 0.45, pos: "50% 30%" }]], W("Which") - 0.1, tD);
  tl.to(mw, { opacity: 0.12, duration: 0.4 }, W("Ghana,") + 0.6);
  E.bg(d, [["P057", W("Ghana,") + 0.5, W("confront") - 0.2, { dim: 0.5, tag: "MAKOLA MARKET, ACCRA, GHANA" }], ["P053", W("confront") - 0.2, tE, { dim: 0.5, tag: "JAMESTOWN, ACCRA, GHANA" }]], W("Ghana,") + 0.5, tE);
  E.inset(e, "P075", 760, 140, 330, 495, W("Jon") - 0.15, W("skip") - 0.2, { tag: "JON BON JOVI · IMPERSONATED", pos: "50% 20%" });
  E.inset(e, "P076", 760, 140, 330, 495, W("skip") - 0.25, W("more.") - 0.4, { pos: "50% 20%", pop: false });
  E.card(f, "P079", W("2025,") - 0.1, tG, { w: 1450 });
  E.bg(g, [["P080", tG, tH, { dim: 0.5, tag: "FBI HEADQUARTERS, WASHINGTON, D.C." }]], W("FBI") - 0.25, tH);
  hide([...h.children]);
  E.card(h, "P082", tH + 0.05, W("You're", 2) - 0.25, { w: 1500 });
  // v2.1: no clip-art as the main picture; the losses as words
  hide(q, bills, house, der);
  const mo1 = E.tag(e, "MORE", 430, 700, "var(--red)", "opacity:0;font-size:34px"), mo2 = E.tag(e, "AND MORE", 430, 790, "var(--red)", "opacity:0;font-size:34px");
  E.popIn(W("more.") - 0.05, mo1); E.popIn(W("more.", 2) - 0.05, mo2);
  E.hideAt(W("losing") - 0.4, [mo1, mo2]);
  E.stamp(e, "LOSING HER HOUSE", 430, 520, W("losing") - 0.2, "var(--red)", 50);
  E.backdrop([["P010", tB, tC + 0.3, { dim: 0.84, pos: "50% 22%" }], ["P055", tC, W("George") + 0.5], ["P075", tE, tF + 0.3, { dim: 0.86, pos: "50% 20%" }], ["P055", tF, tG + 0.3], ["P080", tH, E.DUR]]);
  E.hideAt(W("losing") - 0.35, [les, yr, fan]);
  E.hideAt(W("2025,") - 0.15, [rb, rl]); hide(evF);
}
