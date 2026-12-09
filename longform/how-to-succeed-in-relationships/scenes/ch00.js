/* Cold open · the test. Real footage, the dated record card once, three questions, the score, the delayed label. */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  const cool = "saturate(0.78) contrast(1.06) brightness(0.86)";
  E.sfx(0.0, "sub", { g: 0.55 });

  // frame one: people, everywhere (the claim is in the caption from the first word)
  const t1 = P("That's one") - 0.35;
  E.media(0, t1, "V_CROWD", { ms: 2, enter: "cut", tag: IL, grade: cool, kb: [1.0, 1.08], sfx: false });
  // Finjan: the coffee cup the show is named after
  const t2 = t1 + 4.15;
  E.media(t1, t2, "V_COFFEE", { tag: IL, dim: 0.15, kb: [1.0, 1.06] });
  // the show itself, its own cover art
  const t3 = P("The episode has") - 0.2;
  const s3 = E.gshot(t2, t3, "show cover");
  G.inset(E, s3, "S_SHOW", t2 + 0.05, t3, { w: 560, cx: 760, cy: 440 });
  E.label(s3, "FNJAN · THMANYAH", 1360, 440, t2 + 0.4, t3 - 0.3, { color: E.COL.ink });
  // the record: one dated card, once
  const t4 = P("Before we get") - 0.15;
  const s4 = E.gshot(t3, t4, "record card");
  const rc = E.numCard(s4, t3 + 0.1, t4 - 0.3, { big: "0", scope: "VIEWS · CHECKED 9 DEC 2026", src: "MOST-VIEWED PODCAST EPISODE ON YOUTUBE · GUINNESS WORLD RECORDS", y: 400, count: [0, 167636575, null, 1.0] });
  const strip = E.div(rc, "abs", "position:relative;margin:22px auto 0;width:760px;height:56px;border-radius:8px;overflow:hidden;background:#fff");
  const si = document.createElement("img"); si.src = window.PROOFS.PR_YOUTUBE.src; si.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;object-position:0% 50%"; strip.appendChild(si);
  (window.__MUSE = window.__MUSE || []).push({ id: "PR_YOUTUBE", t0: +t3.toFixed(2), t1: +t4.toFixed(2) });

  // the test
  const t5 = W("One", 2) - 0.35;
  const s5 = E.gshot(t4, t5, "three questions");
  E.title(s5, "THREE QUESTIONS", 960, 330, 120, t4 + 0.3, t5 - 0.3, { color: E.COL.ink });
  const rings = E.svg(s5, 1920, 1080, [700, 960, 1220].map((x) => `<circle cx="${x}" cy="560" r="64" fill="none" stroke="#C8FF4D" stroke-width="7" opacity="0.9"/>`).join(""), "left:0;top:0");
  E.tl.fromTo(rings.querySelectorAll("circle"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 0.9, scale: 1, duration: 0.5, stagger: 0.2, ease: "back.out(1.8)" }, P("Three questions") + 0.2);
  // one: someone you can call
  const t6 = W("Two.") - 0.5;
  E.media(t5, t6, "V_TALK", { ms: 4, tag: IL, kb: [1.04, 1.0] });
  // two: how you talk to yourself
  const t7 = W("Three", 2) + 0.3;
  E.media(t6, t7, "V_BENCH_FACE", { ms: 0, tag: IL });
  // three: more yourself, or less
  const t8 = W("Now") - 0.3;
  E.media(t7, t8, "V_CROWD", { ms: 18, tag: IL, grade: cool, kb: [1.08, 1.0] });
  // the score
  const t9 = P("So what actually") - 0.3;
  const s9 = E.gshot(t8, t9, "score");
  G.score(E, s9, t8 + 0.2, t9 - 0.3);
  // what makes a relationship work
  const t10 = P("It's four") - 0.6;
  E.media(t9, t10, "V_FAMILY_COOK", { ms: 0, tag: IL });
  // the delayed label: four, then their name
  const s11 = E.gshot(t10, E.DUR, "four pillars tease");
  const A = E.anchor(s11, { id: "co" });
  A.ghost(t10 + 0.1);
  [0, 1, 2, 3].forEach((i) => A.on(i, P("It's four") + i * 0.18));
  E.title(s11, "THE FOUR PILLARS", 960, 800, 78, W("calls") - 0.05, E.DUR, { color: E.COL.lime });
  E.tl.to(A.host, { y: -90, scale: 0.9, duration: 1.0, ease: "power2.inOut" }, W("calls") - 0.3);
}
