/* Chapter 9 · Recap and close. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 181, 71], 0.1, 0.4);

  // ===== A · in one breath (0 – 4) =====
  const tB = W("About") - 0.15;
  const a = E.beat(0.05, tB, "fade", "up");
  E.donut(a, 960, 400, 170, 50, 1 / 3, W("hidden") - 0.2, 0.9, "var(--amber)", "rgba(245,245,242,0.16)");
  const t1 = E.hl(a, "THE HIDDEN THIRD", 960, 680, 110, "opacity:0"); E.popIn(W("hidden") - 0.1, t1);
  const t2 = E.lbl(a, "IN ONE BREATH", 960, 780, "opacity:0;font-size:32px;color:var(--amber)"); E.fadeIn(W("breath.") - 0.2, t2);

  // ===== B · the recap list (4.1 – 27.5) =====
  const tC = W("Mariana's") - 0.2;
  const b = E.beat(tB, tC, "up", "whipL");
  const items = [
    ["globe", "A third of the world's economy is off the books", "About"],
    ["phone", "The scam text may be typed by a prisoner", "scam"],
    ["brokenheart", "Romance scams always end with money", "Romance"],
    ["pill", "Cheap medicine can be fake, or worse", "Cheap"],
    ["stethoscope", "Fentanyl began with a pill sold as safe", "fentanyl"],
    ["truck", "Drugs flow one way, guns the other", "Drugs"],
    ["unlocked", "Most people inside wanted another way out", "most"],
  ];
  const rows = items.map(([icn, t, w], i) => {
    const r = E.div(b, "abs", `left:250px;top:${70 + i * 112}px;width:1500px;height:104px;opacity:0`);
    E.ic(r, icn, 55, 55, 96); E.div(r, "abs", "left:130px;top:26px;font-size:50px;font-weight:800;white-space:nowrap", t);
    const tt = W(w) - 0.2; E.slideIn(tt, r, { x: -50 }); E.sfx(tt, "tick", { g: 0.3 });
    if (i > 0) tl.to(rows_prev(i), { opacity: 0.4, duration: 0.3 }, tt);
    return r;
  });
  function rows_prev(i) { return b.children[i - 1]; }
  E.glow(rows[6], W("out.") - 0.2, "rgba(200,255,77,0.45)");

  // ===== C · the advice nobody should follow (27.6 – 35.4) =====
  const tD = P("So the next") - 0.15;
  const c = E.beat(tC, tD, "whipL", "zoom");
  const adv = E.lbl(c, "HER ONE PIECE OF ADVICE NOBODY SHOULD FOLLOW", 960, 200, "opacity:0;font-size:30px;color:var(--ink)"); E.fadeIn(W("advice") - 0.2, adv);
  const bq = E.hl(c, "“Be afraid of the world.”", 960, 400, 110, "opacity:0"); E.popIn(W("afraid") - 0.3, bq);
  const dont = E.stamp(c, "DON'T", 1640, 290, W("world.") + 0.1, "var(--red)", 70);
  tl.to(bq, { opacity: 0, duration: 0.25 }, W("Go") - 0.3);
  const g1 = E.ic(c, "globe", 640, 690, 170, "opacity:0"), g1t = E.tag(c, "GO OUT AND SEE IT", 640, 850, "var(--teal)", "opacity:0;font-size:34px");
  E.popIn(W("Go") - 0.15, [g1, g1t], 0.1);
  const g2 = E.ic(c, "eyes", 1280, 690, 170, "opacity:0"), g2t = E.tag(c, "KEEP YOUR EYES OPEN", 1280, 850, "var(--amber)", "opacity:0;font-size:34px");
  E.popIn(W("eyes") - 0.2, [g2, g2t], 0.1);

  // ===== D · the callback: "Hi, is this Emma?" (35.5 – 41.9) =====
  const tE = P("This was Mariana") - 0.15;
  const d = E.beat(tD, tE, "zoom", "fade");
  E.mood(tD, [255, 107, 107], 1.0, 0.45);
  // the room behind the message, faint
  const room = E.div(d, "abs", "left:0;top:0;width:1920px;height:1080px;opacity:0");
  for (let k = 0; k < 5; k++) { E.ic(room, "desktop", 1180 + k * 150, 560, 110); E.ic(room, "bust", 1180 + k * 150, 650, 110); }
  const ph = E.phone(d, 560, 470, 0.84, { lock: true, date: "Tuesday, 9 December", clock: "9:41" });
  E.notif(ph.scr, 300, { app: "MESSAGES", title: "Unknown number", text: "Hi, is this Emma? It's been so long." }, W("texts,") - 0.1);
  const big = E.div(d, "abs", "left:1000px;top:250px;width:720px;opacity:0");
  E.div(big, "", "display:inline-block;padding:30px 38px;border-radius:40px;border-bottom-left-radius:10px;background:#1E212B;font-size:54px;font-weight:700;line-height:1.18", "Hi, is this Emma?");
  tl.fromTo(big, { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, W("Hi,") - 0.2);
  tl.to(room, { opacity: 0.5, duration: 0.8 }, W("You'll") - 0.2);
  const who = E.tag(d, "YOU'LL KNOW WHO MIGHT BE TYPING", 1420, 820, "var(--amber)", "opacity:0;font-size:30px"); E.popIn(W("typing.") - 0.4, who);
  E.sfx(W("You'll"), "sub", { g: 0.4 });

  // ===== E · credit + subscribe (42.0 – end) =====
  const e = E.beat(tE, null, "fade");
  E.mood(tE, [255, 181, 71], 1.0, 0.35);
  const cr = E.div(e, "abs", "left:360px;top:250px;width:1200px;padding:50px 60px;border-radius:34px;background:#14161D;border:2px solid rgba(245,245,242,0.16);opacity:0");
  E.div(cr, "", "font-family:Mono,monospace;font-weight:700;font-size:26px;letter-spacing:0.16em;color:var(--muted)", "THIS WAS");
  E.div(cr, "", "margin-top:14px;font-size:80px;font-weight:900;letter-spacing:-0.02em", "Mariana van Zeller");
  E.div(cr, "", "margin-top:10px;font-size:46px;font-weight:700;color:var(--amber)", "on Raj Shamani's <b>Figuring Out</b>");
  E.slideIn(tE + 0.05, cr, { y: 60 }); E.sfx(tE + 0.05, "card", { g: 0.35 });
  const lk = E.tag(e, "FULL EPISODE LINKED BELOW ↓", 960, 690, "var(--ink)", "opacity:0;font-size:34px"); E.popIn(W("linked") - 0.2, lk);
  const sub = E.hl(e, "Subscribe for more big conversations, explained like this.", 960, 830, 54, "opacity:0;color:var(--amber)");
  E.fadeIn(W("Subscribe") - 0.15, sub, 0.5);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(g1, g2, room, ph, big);
  E.bg(b, [["P148", tB, tC, { dim: 0.8 }]], tB, tC);
  E.bg(c, [["P149", tC, W("Go") - 0.2, { dim: 0.6 }]], tC, W("Go") - 0.2);
  E.card(c, "P152", W("Go") - 0.2, tD, { w: 1300, y: 90 });
  E.bg(d, [["P005", tD, W("You'll") - 0.1, { dim: 0.12, ms: 2, tag: "AI ILLUSTRATION", tagc: "ai" }], ["P036", W("You'll") - 0.1, tE, { dim: 0.5, tag: "MYAWADDY · MYANMAR–THAILAND BORDER" }]], tD, tE);
  E.bg(e, [["P154", tE, E.DUR, { dim: 0.74, pos: "50% 30%" }]], tE, E.DUR);
  // the credit, with her photo beside it; the call to action replaces the captions at the end
  cr.style.left = "110px"; cr.style.width = "1120px";
  const mv = E.thumb(e, "P153", 1330, 150, 480, 480, { pos: "50% 50%", css: "border:3px solid #C8FF4D;opacity:0", t0: tE, t1: E.DUR });
  E.popIn(tE + 0.25, mv); E.sfx(tE + 0.25, "pop", { g: 0.25 });
  lk.style.left = "670px"; sub.style.top = "800px"; E.cover(W("Subscribe") - 0.15, E.DUR + 1);
  E.hideAt(W("Go") - 0.3, [adv, dont]);
  E.backdrop([["P147", 0, tB + 0.4, { dim: 0.8, pos: "50% 40%" }]]);
}
