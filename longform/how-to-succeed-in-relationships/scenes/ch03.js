/* Ch.3 · Sword and sheath: the third pillar. His image on his own footage (6:14), proper place (44:22), kindness
 * before justice, the interpretation gap (his advice, not a study), and the contract line (1:46:21). */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  E.chapterCard(0.12, E.LEAD - 0.35, "SWORD AND SHEATH");

  // that's you; now the people around you: the amber pillar
  const t1 = W("image:") - 0.2;
  const s1 = E.gshot(0, t1, "third pillar", { enter: "cut", sfx: false });
  const A = E.anchor(s1, { id: "c3" });
  A.all(0.2, 0.22); A.on(1, E.LEAD + 0.1); A.dimOthers(2, W("Now,") - 0.2, 0.22);
  A.on(2, W("Now,") - 0.1); A.label(2, W("people") - 0.1, t1 - 0.35);
  // the image: a sword and its sheath
  const t2 = P("the line you") - 0.3;
  const s2 = E.gshot(t1, t2, "sword and sheath");
  const S1 = G.sword(E, s2);
  S1.blade(W("sword") - 0.1); S1.sheath(W("sheath.") - 0.1);
  // his own words, 6:14: the sword draws a line they won't cross
  const t3 = P("A sword with") - 0.3;
  E.media(t2, t3, "C_0614", { ms: 4, tag: "FNJAN · 6:14", tagc: "src", dim: 0.15 });
  // no sheath: violence; no sword: weakness; both
  const t4 = P("Then he says") - 0.3;
  const s4 = E.gshot(t3, t4, "sword without sheath");
  const S2 = G.sword(E, s4);
  S2.blade(t3 + 0.1); S2.sheath(t3 + 0.3);
  S2.violent(W("violence.") - 0.15);
  E.label(s4, "VIOLENCE", 960, 640, W("violence.") - 0.05, P("And a sheath") - 0.3, { color: E.COL.red });
  S2.weak(W("weakness.") - 0.15);
  E.label(s4, "WEAKNESS", 960, 640, W("weakness.") - 0.05, W("both.") - 0.3, { color: "#9A9DA6" });
  S2.both(W("both.") - 0.1);
  E.label(s4, "STRENGTH + KINDNESS", 960, 640, W("Strength", 2) - 0.1, t4 - 0.35, { color: E.COL.lime });
  // proper place: magnify them and you shrink (44:22)
  const t5 = P("He also") - 0.3;
  const s5 = E.gshot(t4, t5, "proper place");
  const PL = G.place(E, s5, t4 + 0.1);
  PL.magnify(W("bigger") - 0.2);
  E.label(s5, "FNJAN · 44:22", 960, 820, W("Whenever") - 0.2, t5 - 0.35, { color: E.COL.lime });
  PL.shrink(W("smaller") - 0.2);
  // kindness before justice
  const t6 = P("This next one") - 0.3;
  E.media(t5, t6, "V_FAMILY_COOK", { ms: 0, tag: IL, kb: [1.06, 1.0] });
  // the space between what someone does and how you react
  const t7 = P("So a friend") - 0.3;
  const s7 = E.gshot(t6, t7, "interpretation gap");
  const G1 = G.gap(E, s7, t6 + 0.1);
  G1.open(W("space") - 0.1);
  E.label(s7, "INTERPRETATION", 960, 640, W("interpretation.") - 0.1, t7 - 0.35, { color: E.COL.lime });
  // a friend doesn't reply all day
  const t8 = t7 + 5.4;
  E.media(t7, t8, "V_BENCH", { ms: 0, tag: IL });
  // the gap is the moment you choose: his advice, not a study
  const t9 = P("And when someone") - 0.3;
  const s9 = E.gshot(t8, t9, "the gap again");
  const G2 = G.gap(E, s9, t8 + 0.1);
  G2.open(t8 + 0.4);
  G2.spin(P("That gap") - 0.1, W("choose.") + 0.4);
  E.label(s9, "HIS ADVICE, NOT A STUDY", 960, 640, W("advice,") - 0.4, t9 - 0.35, { color: E.COL.amber });
  // treated like a transaction: you treat me contractually, I treat you with goodwill (1:46:21)
  const t10 = P("And that word") - 0.3;
  const s10 = E.gshot(t9, t10, "contract and goodwill");
  const B = G.balance(E, s10, t9 + 0.1);
  B.tip(W("transaction,") - 0.1, 10);
  E.label(s10, "FNJAN · 1:46:21", 960, 760, W("contractually,") - 0.4, t10 - 0.35, { color: E.COL.lime });
  B.tip(W("goodwill.") - 0.2, 0);
  // where modern life starts to go wrong
  E.media(t10, E.DUR, "V_CROWD", { ms: 32, tag: IL, grade: "saturate(0.8) brightness(0.88)" });
}
