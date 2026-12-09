/* Ch.1 · Where pain comes from: his opening idea, the 6:29 line on his own footage, the anchor map, the first pillar. */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  E.chapterCard(0.12, E.LEAD - 0.35, "WHERE PAIN COMES FROM");

  // the guest, on the episode's own footage (6:10)
  const t1 = W("every") - 0.2;
  const s1 = E.media(0, t1, "C_0614", { ms: 0, enter: "cut", sfx: false, dim: 0.2 });
  E.nameCard(s1, E.LEAD + 0.1, t1 - 0.35, "Yasser Alhozaiemy", "RELATIONSHIP COACH · FNJAN");
  // every relationship is driven by need
  const t2 = P("For help") - 0.4;
  const s2 = E.gshot(t1, t2, "need");
  const L1 = G.link(E, s2, t1 + 0.15);
  E.label(s2, "NEED", 960, 330, W("need.") - 0.2, t2 - 0.35, { color: E.COL.lime });
  L1.need(W("need.") - 0.1);
  // we need people
  const t3 = P("And a few") - 0.3;
  E.media(t2, t3, "V_FAMILY_COOK", { ms: 0, tag: IL });
  // his line, on his footage at 6:29
  const t4 = W("Put") - 0.3;
  E.media(t3, t4, "C_0614", { ms: 15.6, tag: "FNJAN · 6:29", tagc: "src", dim: 0.15 });
  // put the two together: the people we need can hurt us — and that's his view, not data
  const t5 = P("But the whole") - 0.3;
  const s5 = E.gshot(t4, t5, "need hurts");
  const L2 = G.link(E, s5, t4 + 0.15);
  L2.red(W("hurt") - 0.1);
  E.label(s5, "HIS VIEW, NOT DATA", 960, 700, W("observation,") - 0.2, t5 - 0.35, { color: E.COL.amber });
  // the map
  const t6 = P("For him") - 0.3;
  const s6 = E.gshot(t5, t6, "anchor build", { enter: "zoom" });
  const A = E.anchor(s6, { id: "c1" });
  A.ghost(t5 + 0.3);
  A.nodes.forEach((nd, i) => E.tl.to(nd, { opacity: 0.55, duration: 0.5 }, P("are four.") - 0.1 + i * 0.15));
  A.pulse(0, P("are four.") + 0.5);
  A.on(0, W("Allah,") - 0.1); A.label(0, W("Allah,") - 0.05, W("yourself.") - 0.3);
  A.on(1, W("yourself.") - 0.15); A.label(1, W("yourself.") - 0.1, P("other people,", 2) - 0.3);
  A.on(2, P("other people,", 2) - 0.1); A.label(2, P("other people,", 2) - 0.05, W("women.") - 0.3);
  A.on(3, W("women.") - 0.15); A.label(3, W("women.") - 0.1, P("affects all") - 0.2);
  A.edges(P("affects all") - 0.1); A.pulse(0, P("the others.") - 0.1);
  // you are seen: a quiet landscape
  const t7 = P("He flips") - 0.3;
  E.media(t6, t7, "V_RIYADH", { ms: 2, tag: IL, grade: "saturate(0.85) brightness(0.9) sepia(0.15)" });
  const t8 = W("Because") - 0.6;
  E.media(t7, t8, "V_CROWD", { ms: 26, tag: IL, grade: "saturate(0.8) brightness(0.9)", kb: [1.06, 1.0] });
  // his words at 10:36
  const t9 = W("being") - 0.2;
  const s9 = E.gshot(t8, t9, "guest 10:36");
  G.portrait(E, s9, "S_GUEST", t8 + 0.05, t9, { cx: 700, r: 290, pos: "50% 28%" });
  E.label(s9, "FNJAN · 10:36", 1340, 450, t8 + 0.4, t9 - 0.35, { color: E.COL.lime });
  // patience, anger held back, forgiveness
  const t10 = P("You hold") - 0.2;
  E.media(t9, t10, "V_RIYADH", { ms: 14, tag: IL, grade: "saturate(0.9) sepia(0.2) brightness(0.92)", kb: [1.08, 1.0] });
  const t11 = t10 + 5.2;
  E.media(t10, t11, "V_BENCH", { ms: 0, tag: IL });
  // this is his faith: no research verdict
  const t12 = P("But notice") - 0.3;
  const s12 = E.gshot(t11, t12, "faith caveat");
  const A2 = E.anchor(s12, { id: "c1b" });
  A2.all(t11, 0.25); A2.on(0, t11 + 0.1); A2.pulse(0, t11 + 1.2);
  E.label(s12, "HIS FAITH · NOT TESTED HERE", 960, 800, W("faith,") - 0.2, t12 - 0.35, { color: E.COL.lime });
  // patience that doesn't depend on the other person deserving it
  const t13 = t12 + 5.3;
  E.media(t12, t13, "V_FAMILY_KIDS", { ms: 0, tag: IL });
  // the second pillar
  const s14 = E.gshot(t13, E.DUR, "second pillar");
  const A3 = E.anchor(s14, { id: "c1c" });
  A3.all(t13, 0.3); A3.on(1, P("The second pillar") - 0.1); A3.dimOthers(1, P("The second pillar"), 0.2); A3.pulse(1, E.VEND - 0.6);
}
