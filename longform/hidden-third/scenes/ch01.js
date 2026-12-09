/* Chapter 1 · Who she is. */
function buildChapter(E) {
  const tl = E.tl, W = E.W, P = E.P;
  E.mood(0, [255, 181, 71], 0.1, 0.5);

  // ===== A · the reporter (0 – 16) =====
  const tB = W("She", 1) - 0.2; // "She made five seasons"
  const a = E.beat(0.05, tB, "wipe", "whipL");
  // Portugal on the right
  const mapw = E.div(a, "abs", "left:0;top:0;width:1920px;height:1080px;opacity:0");
  const M = E.map(mapw, "iberia", 980, 120, 0.72, { fill: "rgba(245,245,242,0.06)" });
  M.hi("Portugal", "rgba(200,255,77,0.38)", W("Portugal") - 0.1);
  M.pin("lisbon", "PORTUGAL", W("Portugal"), "#C8FF4D", "r");
  E.fadeIn(W("journalist") - 0.3, mapw, 0.5);
  // the opening: the world she knows, then her name
  const ow = E.div(a, "abs", "left:0;top:0;width:1920px;height:1080px");
  const OM = E.map(ow, "world", 110, 60, 1, { fill: "rgba(245,245,242,0.05)" });
  ["culiacan", "myawaddy", "joburg", "accra", "mumbai", "florida", "sihanoukville", "guangzhou"].forEach((k, i) => OM.pin(k, "", 0.4 + i * 0.32, "#FF6B6B"));
  const who = E.hl(a, "WHO KNOWS THIS WORLD BEST?", 960, 160, 70, "opacity:0"); E.popIn(W("knows") - 0.1, who);
  const nm = E.hl(a, "Mariana van Zeller", 960, 560, 130, "opacity:0;color:var(--amber)");
  tl.to(ow, { opacity: 0.25, duration: 0.4 }, W("Mariana") - 0.3); tl.to(who, { opacity: 0, duration: 0.3 }, W("Mariana") - 0.3);
  E.popIn(W("Mariana") - 0.1, nm); E.sfx(W("Mariana") - 0.1, "hit", { g: 0.4 });
  tl.to([nm, ow], { opacity: 0, duration: 0.35 }, W("journalist") - 0.4);
  E.nameCard(W("journalist") - 0.2, W("twenty") - 0.3, "Mariana van Zeller", "INVESTIGATIVE JOURNALIST");
  // 20+ years undercover
  const yrs = E.big(a, "20+", 600, 420, 300, "var(--amber)", "opacity:0");
  const yl = E.lbl(a, "YEARS UNDERCOVER", 600, 600, "opacity:0;font-size:38px;color:var(--ink)");
  E.popIn(W("twenty") - 0.05, yrs); E.fadeIn(W("years") , yl);
  E.count(yrs, W("twenty"), W("years") + 0.4, 0, 20, (v) => Math.round(v) + "+");
  tl.to(mapw, { opacity: 0.25, duration: 0.4 }, W("Cartels.") - 0.6);
  tl.to([yrs, yl], { opacity: 0, y: -30, duration: 0.35 }, W("Cartels.") - 0.4);
  // the four worlds she has been inside
  const four = [["CARTELS", "chains", "Cartels."], ["SCAM COMPOUNDS", "desktop", "Scam"], ["FENTANYL LABS", "alembic", "Fentanyl"], ["HITMEN", "bust", "Hitmen."]];
  four.forEach(([t, icon, w], i) => {
    const x = 330 + i * 420, y = 470;
    const card = E.div(a, "abs", `left:${x - 180}px;top:${y - 190}px;width:360px;height:380px;border-radius:28px;background:rgba(20,22,29,0.92);border:2px solid rgba(255,107,107,0.35);opacity:0`);
    E.thumb(card, ["P108", "P034", "P109", "P140"][i], 18, 18, 324, 250, { pos: "50% 40%" });
    E.lbl(card, t, 180, 310, "font-size:26px;color:var(--ink)");
    E.popIn(W(w) - 0.12, card, 0, { y: 60 });
    E.sfx(W(w) - 0.1, "thud", { g: 0.35 });
  });

  // ===== B · the show and the podcast (16 – 23.6) =====
  const tC = W("She", 3) - 0.2; // "She just sat down"
  const b = E.beat(tB, tC, "whipL", "whipL");
  // a TV frame for Trafficked
  const tv = E.div(b, "abs", "left:170px;top:190px;width:860px;height:500px;border-radius:26px;background:#090807;border:10px solid #2a2622;box-shadow:0 40px 100px rgba(0,0,0,0.6)");
  E.div(tv, "abs", "left:0;top:0;right:0;bottom:0;border-radius:16px;background:radial-gradient(ellipse at 50% 40%, rgba(255,107,107,0.25), rgba(0,0,0,0) 70%)");
  const tvT = E.hl(tv, "TRAFFICKED", 420, 200, 104, "color:var(--cream);letter-spacing:0.02em;opacity:0");
  const tvS = E.lbl(tv, "NATIONAL GEOGRAPHIC", 420, 290, "opacity:0;font-size:26px");
  tl.fromTo(tvT, { opacity: 0, letterSpacing: "0.4em" }, { opacity: 1, letterSpacing: "0.02em", duration: 0.7, ease: "power3.out" }, W("Trafficked") - 0.1);
  E.fadeIn(W("National"), tvS);
  const seasons = [0, 1, 2, 3, 4].map((i) => E.div(tv, "abs", `left:${250 + i * 70}px;top:360px;width:46px;height:46px;border-radius:10px;background:var(--amber);opacity:0`));
  E.popIn(W("five") - 0.05, seasons, 0.07);
  const sl = E.lbl(tv, "5 SEASONS", 420, 440, "opacity:0;font-size:24px;color:var(--amber)"); E.fadeIn(W("seasons"), sl);
  // podcast card
  const pod = E.div(b, "abs", "left:1150px;top:250px;width:600px;height:380px;border-radius:30px;background:linear-gradient(160deg,#1f1b17,#0f0e0c);border:2px solid rgba(200,255,77,0.35);opacity:0");
  E.ic(pod, "speaker", 300, 130, 150);
  E.hl(pod, "The Hidden Third", 300, 260, 56, "color:var(--amber)");
  E.lbl(pod, "HER PODCAST", 300, 330, "font-size:22px");
  E.slideIn(W("podcast") - 0.1, pod, { x: 120 });
  E.sfx(W("podcast") - 0.1, "card", { g: 0.3 });

  // ===== C · the episode (23.6 – 29.5) =====
  const tD = W("So,") - 0.1;
  const c = E.beat(tC, tD, "whipL", "zoom");
  const ep = E.div(c, "abs", "left:310px;top:190px;width:1300px;height:520px;border-radius:34px;background:rgba(20,22,29,0.95);border:2px solid rgba(245,245,242,0.15)");
  E.lbl(ep, "THE CONVERSATION", 650, 70, "font-size:24px");
  E.hl(ep, "Raj Shamani", 330, 200, 76);
  E.lbl(ep, "HOST · FIGURING OUT", 330, 270, "font-size:24px;color:var(--amber)");
  E.hl(ep, "Mariana van Zeller", 960, 200, 64);
  E.lbl(ep, "GUEST", 960, 270, "font-size:24px;color:var(--amber)");
  E.div(ep, "abs", "left:648px;top:150px;width:4px;height:150px;background:rgba(245,245,242,0.15)");
  const clock = E.big(ep, "0:00:00", 650, 420, 120, "var(--cream)", "opacity:0;text-shadow:none");
  E.fadeIn(W("almost", 2) - 0.2, clock);
  E.count(clock, W("almost", 2), W("hours.") + 0.2, 0, 8799, (v) => { const s = Math.round(v); return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; });
  E.sfx(W("almost", 2), "ticks", { g: 0.3, d: 1.2 });
  tl.fromTo(ep, { scale: 0.96 }, { scale: 1.02, duration: tD - tC, ease: "none" }, tC);

  // ===== D · twelve minutes, three things (29.5 – end) =====
  const d = E.beat(tD, null, "zoom");
  const t12 = E.big(d, "2:26:39", 960, 330, 190, "var(--cream)", "opacity:1;text-shadow:none");
  tl.set(t12, { opacity: 0 }, 0); tl.set(t12, { opacity: 1 }, tD);
  E.count(t12, W("twelve") - 0.3, W("minutes.") + 0.2, 8799, 720, (v) => { const s = Math.round(v); return s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; });
  tl.to(t12, { color: "#C8FF4D", duration: 0.3 }, W("minutes.") + 0.1);
  E.sfx(W("twelve") - 0.3, "rewind", { g: 0.35 });
  const lifeIcons = [["phone", 560], ["pill", 860], ["moneybag", 1160]].map(([n, x]) => E.ic(d, n, x, 640, 150, "opacity:0"));
  E.popIn(W("touch") - 0.1, lifeIcons, 0.12);
  const sh = E.ic(d, "shield", 1440, 640, 170, "opacity:0");
  E.popIn(W("keep") - 0.1, sh);
  E.glow(sh, W("keep") + 0.2, "rgba(124,196,255,0.8)");
  tl.to(t12, { y: -40, scale: 0.8, duration: 0.5, ease: "power2.inOut" }, W("touch") - 0.3);
  tl.to(d, { opacity: 0, duration: 0.4 }, E.DUR - 0.45);

  // ===== v2: real material carries the beats =====
  const hide = (...els) => els.flat(4).forEach((e) => e && (e.style.display = "none"));
  hide(nm, tv, pod, ep, lifeIcons);
  E.bg(a, [["P010", W("Mariana") - 0.15, W("journalist") - 0.3, { dim: 0.12, pos: "50% 22%", tag: "MARIANA VAN ZELLER" }],
    ["P011", W("journalist") - 0.3, W("Cartels.") - 0.4, { dim: 0.62, pos: "30% 30%" }]], W("Mariana") - 0.15, W("Cartels.") - 0.4);
  E.inset(b, "P008", 200, 130, 440, 660, W("Trafficked") - 0.25, tC, { tag: "NATIONAL GEOGRAPHIC", fit: "cover", pos: "50% 30%" });
  E.inset(b, "P009", 690, 250, 330, 495, W("National") - 0.1, tC, { fit: "cover" });
  const fs = E.tag(b, "5 SEASONS", 610, 860, "var(--amber)", "opacity:0;font-size:30px"); E.popIn(W("five") - 0.05, fs); E.sfx(W("five"), "tick", { g: 0.3 });
  E.inset(b, "P013", 1110, 190, 690, 518, W("podcast") - 0.15, W("podcast") + 0.9, { tag: "ILLUSTRATIVE · A PODCAST STUDIO", tagc: "il" });
  E.inset(b, "P014", 1110, 190, 690, 518, W("podcast") + 0.75, tC, { tag: "ILLUSTRATIVE · A PODCAST STUDIO", tagc: "il", pop: false });
  const hp = E.tag(b, "HER PODCAST · THE HIDDEN THIRD", 1455, 780, "var(--amber)", "opacity:0;font-size:28px"); E.popIn(W("Hidden") - 0.1, hp);
  // the episode itself: the official FO591 cover (Raj left, Mariana right), never the studio stills with another guest
  E.bg(c, [["P155", tC, tD, { dim: 0.22, kb: [1.0, 1.0], tag: "FIGURING OUT · EP 591 · OFFICIAL EPISODE COVER" }]], tC, tD);
  const ft = E.tag(c, "RAJ SHAMANI'S FIGURING OUT · EP 591", 960, 80, "var(--amber)", "opacity:0;font-size:34px"); E.popIn(W("Raj") - 0.1, ft);
  const gt = E.tag(c, "GUEST · MARIANA VAN ZELLER", 1300, 190, "var(--ink)", "opacity:0;font-size:26px"); E.popIn(W("Raj") + 0.4, gt);
  c.appendChild(clock); clock.style.left = "960px"; clock.style.top = "840px"; clock.style.background = "rgba(11,12,16,0.88)"; clock.style.padding = "10px 34px 16px"; clock.style.borderRadius = "22px"; clock.style.fontSize = "100px";
  E.bg(d, [["P147", tD, E.DUR, { dim: 0.6, pos: "50% 40%" }]], tD, E.DUR);
  t12.style.left = "560px"; t12.style.top = "300px"; t12.style.fontSize = "150px";
}
