/* Chapter 0 · Cold open: the text you delete. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;

  // ===== A · the "wrong number" text (0 – 10) =====
  const tB = W("But");
  const a = E.beat(0, tB - 0.05, "fade", "zoom");
  const ph = E.phone(a, 600, 470, 0.84, { lock: true, date: "Tuesday, 9 December", clock: "9:41" });
  // the same message, big enough to read, on the right
  const big = E.div(a, "abs", "left:1000px;top:330px;width:720px;opacity:0");
  E.div(big, "", "font-family:Mono,monospace;font-weight:700;font-size:26px;letter-spacing:0.14em;color:var(--muted);margin:0 0 18px 8px", "UNKNOWN NUMBER");
  E.div(big, "", "display:inline-block;padding:30px 38px;border-radius:40px;border-bottom-left-radius:10px;background:#1E212B;font-size:54px;font-weight:700;line-height:1.18", "Hi, is this Emma?<br>It's been so long.");
  tl.fromTo(big, { opacity: 0, y: 40, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, W("Hi,") - 0.2);
  E.camPush(a, 0, tB, 1.0, 1.08);
  E.sfx(0.05, "sub", { g: 0.5 });
  const n = E.notif(ph.scr, 300, { app: "MESSAGES", title: "Unknown number", text: "Hi, is this Emma? It's been so long." }, W("Hi,") - 0.35);
  // the eye-roll and the delete
  const eyes = E.ic(a, "eyes", 1360, 700, 150, "opacity:0");
  E.popIn(W("roll") - 0.1, eyes); tl.to(eyes.i, { rotation: -14, y: -10, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, W("roll"));
  E.popOut(W("delete") - 0.1, eyes);
  const bin = E.ic(a, "wastebasket", 1360, 720, 150, "opacity:0");
  E.popIn(W("delete") - 0.15, bin);
  tl.to(n, { x: -560, rotation: -8, opacity: 0, duration: 0.5, ease: "power3.in" }, W("delete") + 0.05);
  tl.to(big, { x: 300, y: 260, scale: 0.2, rotation: 12, opacity: 0, duration: 0.5, ease: "power3.in" }, W("delete") + 0.05);
  E.sfx(W("delete") + 0.05, "swipe", { g: 0.45 });
  E.pulse(bin, W("delete") + 0.5, 1.2);
  E.popOut(W("done.") + 0.3, bin);
  tl.to(ph.scr, { filter: "brightness(0.55)", duration: 0.5 }, W("done.") + 0.2);

  // ===== B · the other side of the message (10 – 20) =====
  const tWorld = W("It's", 2);
  const b = E.beat(tB, tWorld - 0.1, "zoom", "push");
  E.mood(tB, [255, 107, 107], 1.2, 0.55);
  const room = E.div(b, "abs", "left:0;top:0;width:1920px;height:1080px");
  // barbed wire along the top
  let wire = "M0 70 "; for (let x = 0; x <= 1920; x += 48) wire += `L${x + 24} ${x % 96 ? 52 : 88} L${x + 48} 70 `;
  E.svg(room, 1920, 140, `<path class="wire" d="${wire}" fill="none" stroke="rgba(245,245,242,0.5)" stroke-width="4"/><path d="M0 70 H1920" stroke="rgba(245,245,242,0.35)" stroke-width="3"/>`, "left:0;top:40px");
  E.draw(tB + 0.3, room.querySelectorAll(".wire"), 1.4);
  const desks = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
    const x = 330 + c * 315 + (r ? 0 : 0), y = 380 + r * 290;
    const g = E.div(room, "abs", `left:${x - 130}px;top:${y - 120}px;width:260px;height:250px;opacity:0`);
    E.div(g, "abs", "left:20px;top:170px;width:220px;height:16px;border-radius:6px;background:#1E212B");
    E.ic(g, "desktop", 130, 110, 150);
    const who = E.ic(g, "bust", 130, 200, 110, "filter:brightness(0.35)");
    E.div(g, "abs", "left:85px;top:60px;width:90px;height:60px;border-radius:8px;background:radial-gradient(ellipse at 50% 50%, rgba(124,196,255,0.35), rgba(124,196,255,0))");
    desks.push({ g, who });
  }
  tl.fromTo(desks.map((d) => d.g), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: { each: 0.06, from: "center" } }, tB + 0.25);
  const mm = E.tag(room, "MYANMAR", 960, 210, "var(--red)", "opacity:0;font-size:30px");
  const pin = E.ic(room, "pushpin", 820, 200, 80, "opacity:0");
  E.popIn(W("Myanmar.") - 0.15, [pin, mm], 0.08);
  E.sfx(W("Myanmar.") - 0.1, "pin", { g: 0.4 });
  E.camPush(room, tB, tWorld, 1.0, 1.07);
  // "they get hurt"
  const hurt = W("hurt.");
  E.flash(hurt, 0.35, "#FF6B6B"); E.shake(room, hurt, 0.45, 18); E.sfx(hurt, "hit", { g: 0.55 });
  tl.to(desks[2].who.i, { filter: "brightness(1) drop-shadow(0 0 24px #FF6B6B)", duration: 0.3 }, hurt);
  tl.to(desks.filter((d, i) => i !== 2).map((d) => d.g), { opacity: 0.45, duration: 0.4 }, hurt);
  E.stamp(room, "TRUE STORY", 960, 560, W("plot.") - 0.05, "var(--amber)", 92);


  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(ph.el || ph, big, eyes, bin, desks.map((d) => d.g), pin);
  E.bg(a, [["P003", 0, W("texts") - 0.1, { dim: 0.3, fi: 0.01 }], ["P001", W("texts") - 0.1, W("Hi,") - 0.2, { dim: 0.3, pos: "50% 30%" }],
    ["P005", W("Hi,") - 0.2, W("You", 3) - 0.1, { dim: 0.1, tag: "AI ILLUSTRATION", tagc: "ai", kb: [1.0, 1.05] }],
    ["P002", W("You", 3) - 0.1, tB, { dim: 0.45 }]], 0, tB);
  // the claim on the first frame, then the clean shots
  E.card(a, "P006", 0, W("Hi,") - 0.25, { w: 1380, fi: 0.01, pop: false });
  E.bg(b, [["P036", tB, W("Myanmar.") + 1.6, { dim: 0.45, tag: "MYAWADDY · MYANMAR–THAILAND BORDER" }], ["P037", W("Myanmar.") + 1.6, tWorld, { dim: 0.55, tag: "THAILAND–MYANMAR BORDER" }]], tB, tWorld);

  // ===== C · a third of the world economy (20 – end) =====
  const c = E.beat(tWorld, null, "fade");
  E.mood(tWorld, [255, 181, 71], 1.2, 0.55);
  const mw = E.div(c, "abs", "left:0;top:0;width:1920px;height:1080px");
  const M = E.map(mw, "world", 110, 70, 1, { fill: "rgba(245,245,242,0.08)", stroke: "rgba(245,245,242,0.25)" });
  const my = M.pt("myawaddy"); mw.style.transformOrigin = `${110 + my[0]}px ${70 + my[1]}px`;
  tl.fromTo(mw, { scale: 5.5 }, { scale: 1, duration: 2.0, ease: "power2.inOut" }, tWorld + 0.05);
  M.pin("myawaddy", "", tWorld + 0.1, "#FF6B6B");
  tl.to(mw, { opacity: 0.35, duration: 0.6 }, W("third") - 0.6);
  // ...and it reaches you
  const tR = W("reaches"); const tThird = W("third");
  const icons = [["phone", 470, 330], ["pill", 1450, 330], ["moneybag", 1480, 700], ["house", 440, 700]].map(([nm, x, y]) => E.ic(c, nm, x, y, 170, "opacity:0"));
  const rays = E.svg(c, 1920, 1080, icons.map((_, i) => { const [x, y] = [[470, 330], [1450, 330], [1480, 700], [440, 700]][i]; const ang = Math.atan2(y - 470, x - 960); return `<path class="ray" d="M${960 + 335 * Math.cos(ang)} ${470 + 335 * Math.sin(ang)} L${x} ${y}" stroke="#C8FF4D" stroke-width="4" stroke-dasharray="10 12" fill="none" opacity="0"/>`; }).join(""), "left:0;top:0");
  E.draw(tR - 0.1, rays.querySelectorAll(".ray"), 0.6);
  // the donut: the global economy, one third hidden
  const dn = E.donut(c, 960, 470, 250, 70, 1 / 3, tThird - 0.25, 1.1, "var(--amber)", "rgba(245,245,242,0.16)");
  tl.fromTo(dn, { opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, W("about", 1) - 0.2);
  const third = E.big(c, "1/3", 960, 470, 150, "var(--amber)", "opacity:0");
  E.popIn(tThird, third);
  const lab = E.lbl(c, "THE HIDDEN THIRD", 960, 810, "opacity:0;font-size:34px;color:var(--ink)");
  E.fadeIn(W("economy.") - 0.2, lab, 0.5);

  E.popIn(tR + 0.2, icons, 0.15);
  icons.forEach((ic, i) => E.bob(ic.i, tR + 0.8, E.DUR, 10, 1.6 + i * 0.2));
  E.sfx(tR + 0.2, "pops", { g: 0.35, n: 4, gap: 0.15 });
  tl.to(c, { opacity: 0, duration: 0.45 }, E.DUR - 0.5);
  // v2: real photos in place of the 3D icons: your phone, your medicine, your money, your street
  [["P001"], ["P083"], ["P067_c", "14% 42%"], ["P020"]].forEach(([id, pos], i) => E.photoIc(icons[i], id, { round: true, col: "#C8FF4D", pos })); icons.forEach((ic) => (ic.style.zIndex = 3));
}
