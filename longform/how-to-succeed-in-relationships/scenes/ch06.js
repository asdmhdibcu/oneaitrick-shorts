/* Ch.6 · Your score, again: the anchor map rebuilt pillar by pillar, the same three questions, the second score,
 * faith left unscored on purpose, the SCORE comment, the credit, and the first frame again — wider and warmer. */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  E.chapterCard(0.12, E.LEAD - 0.35, "YOUR SCORE, AGAIN");

  // the map, back together
  const t1 = P("Now go back") - 0.3;
  const s1 = E.gshot(0, t1, "map recap", { enter: "cut", sfx: false });
  const A = E.anchor(s1, { id: "c6" });
  A.ghost(0.3);
  A.on(0, W("Allah,") - 0.1); A.label(0, W("Allah,") - 0.05, W("Your", 2) - 0.3);
  A.on(1, W("yourself:") - 0.15); A.label(1, W("yourself:") - 0.1, W("Your", 3) - 0.3);
  A.on(2, P("other people:") - 0.1); A.label(2, P("other people:") - 0.05, W("fourth,") - 0.3);
  A.on(3, W("fourth,") - 0.1); A.label(3, W("fourth,") - 0.05, t1 - 0.35);
  A.edges(W("women.") - 0.1);
  // the same three questions
  const t2 = W("Score") - 0.3;
  const s2 = E.gshot(t1, t2, "three questions again");
  E.label(s2, "THE SAME THREE QUESTIONS", 960, 330, t1 + 0.3, t2 - 0.35, { color: E.COL.ink });
  const rings = E.svg(s2, 1920, 1080, [700, 960, 1220].map((x) => `<g transform="translate(${x} 560)"><circle class="o" r="64" fill="none" stroke="#C8FF4D" stroke-width="7" opacity="0.35"/><circle class="f" r="30" fill="#C8FF4D"/></g>`).join(""), "left:0;top:0");
  const fs = [...rings.querySelectorAll(".f")], os = [...rings.querySelectorAll(".o")];
  E.tl.set(fs, { scale: 0, transformOrigin: "50% 50%" }, 0);
  E.tl.fromTo(os, { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 0.35, scale: 1, duration: 0.5, stagger: 0.15, ease: "back.out(1.8)" }, t1 + 0.2);
  [P("Someone you"), P("How you"), W("Whether")].forEach((t, i) => { E.tl.to(fs[i], { scale: 1, duration: 0.5, ease: "back.out(1.8)" }, t - 0.1); E.tl.to(os[i], { opacity: 1, duration: 0.4 }, t - 0.1); E.sfx(t - 0.1, "pin", { g: 0.2 }); });
  // score yourself again: before → after
  const t3 = P("The point") - 0.3;
  const s3 = E.gshot(t2, t3, "score again");
  G.score(E, s3, t2 + 0.1, t3 - 0.35, { pair: true });
  // each question tested a pillar; faith had no question, on purpose
  const t4 = W("Comment") - 0.3;
  const s4 = E.gshot(t3, t4, "not mine to score");
  const A2 = E.anchor(s4, { id: "c6b" });
  A2.all(t3 + 0.1, 0.25); [1, 2, 3].forEach((i, j) => A2.on(i, W("pillar") - 0.2 + j * 0.25));
  A2.dimOthers(0, W("faith.") - 0.2, 0.2); A2.on(0, W("faith.") - 0.1); A2.pulse(0, W("faith.") + 0.5);
  E.label(s4, "NOT MINE TO SCORE", 600, 760, P("That was on") - 0.2, t4 - 0.35, { color: E.COL.lime });
  // comment SCORE with both numbers
  const t5 = P("The full") - 0.3;
  const s5 = E.gshot(t4, t5, "comment score");
  E.title(s5, "COMMENT “SCORE”", 960, 420, 150, t4 + 0.2, t5 - 0.35, { color: E.COL.lime });
  // the full conversation: Fnjan, Thmanyah
  const t6 = W("Yasser") - 0.3;
  const s6 = E.gshot(t5, t6, "show cover");
  G.inset(E, s6, "S_SHOW", t5 + 0.05, t6, { w: 560, cx: 760, cy: 440 });
  E.label(s6, "FNJAN · THMANYAH", 1360, 440, t5 + 0.4, t6 - 0.3, { color: E.COL.ink });
  const t7 = P("Most of your") - 0.4;
  E.media(t6, t7, "C_0614", { ms: 8, tag: "LINK IN THE DESCRIPTION", tagc: "src", dim: 0.15 });
  // the first frame again, wider and warmer
  E.media(t7, E.DUR, "V_CROWD", { ms: 2, tag: IL, kb: [1.15, 1.0], grade: "saturate(1.08) sepia(0.18) brightness(1.04)" });
}
