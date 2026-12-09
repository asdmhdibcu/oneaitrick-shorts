/* Ch.4 · Why your score leaks: the mid-video reset. His three modern traps (contracts, replacing, the balloon), the
 * verbatim divorce line (1:27:15), and his cultural argument, labelled as one. */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  E.chapterCard(0.12, E.LEAD - 0.35, "WHY YOUR SCORE LEAKS");

  // remember your score? it leaks
  const t1 = P("The first trap") - 0.3;
  const s1 = E.gshot(0, t1, "score leaks", { enter: "cut", sfx: false });
  G.score(E, s1, E.LEAD + 0.1, t1 - 0.35, { drip: W("why") - 0.2 });
  // trap one: relationships turning into contracts
  const t2 = P("The second is") - 0.3;
  const s2 = E.gshot(t1, t2, "contract balance");
  const B = G.balance(E, s2, t1 + 0.1);
  E.label(s2, "GIVE → GET", 960, 760, W("contracts.") - 0.2, W("legal") - 0.4, { color: E.COL.amber });
  B.tip(W("this", 2) - 0.1, 12); B.tip(W("that.") - 0.1, -12);
  E.label(s2, "NO HUMANITY IN IT", 960, 760, W("legal") - 0.1, t2 - 0.35, { color: E.COL.red });
  B.tip(W("humanity") - 0.1, 0);
  // trap two: replace, don't repair
  const t3 = P("His example") - 0.3;
  const s3 = E.gshot(t2, t3, "replace not repair");
  const RP = G.replace(E, s3, t2 + 0.1);
  E.label(s3, "REPLACE, DON'T REPAIR", 960, 760, W("replacing") - 0.1, t3 - 0.35, { color: E.COL.pink });
  RP.crack(W("down") - 0.1); RP.swap(W("mute") - 0.1);
  // his own words, 1:27:15 (verbatim, from the episode's English captions)
  const t4 = P("And the third") - 0.3;
  const s4 = E.gshot(t3, t4, "guest 1:27:15");
  G.portrait(E, s4, "S_GUEST", t3 + 0.05, t4, { cx: 1220, r: 280, pos: "50% 28%", z0: 1.1, z1: 1.0, ring: "#FF7AC6" });
  E.label(s4, "FNJAN · 1:27:15", 600, 450, t3 + 0.4, t4 - 0.35, { color: E.COL.pink });
  // trap three, a bit uncomfortable
  const t5 = t4 + 4.8;
  E.media(t4, t5, "V_BENCH_FACE", { ms: 0, tag: IL, kb: [1.08, 1.0], grade: "saturate(0.85)" });
  // the balloon that runs on outside air, drifting toward the needle factory
  const t6 = P("He goes further") - 0.3;
  const s6 = E.gshot(t5, t6, "balloon");
  const BL = G.balloon(E, s6, t5 + 0.1);
  BL.show(W("balloon.") - 0.3);
  BL.inflate(W("air") - 0.2, W("fine.") + 0.3);
  BL.drift(W("drift") - 0.2, W("pop") - 0.25);
  BL.pop(W("pop") + 0.05);
  // separate individuals: his cultural argument, said as one
  const t7 = t6 + 4.2;
  E.media(t6, t7, "V_CROWD", { ms: 6, tag: IL, grade: "saturate(0.75) brightness(0.86)" });
  const t8 = P("But if your") - 0.3;
  const s8 = E.gshot(t7, t8, "apart");
  G.apart(E, s8, t7 + 0.1, t8);
  E.label(s8, "A CULTURAL ARGUMENT, NOT A FINDING", 960, 800, W("cultural") - 0.2, t8 - 0.35, { color: E.COL.amber });
  // if your third answer was "less like myself"
  const t9 = t8 + 4.8;
  E.media(t8, t9, "V_TALK", { ms: 40, tag: IL, grade: "saturate(0.8) brightness(0.9)" });
  // running on their air
  const t10 = P("So which") - 0.3;
  const s10 = E.gshot(t9, t10, "their air");
  const BL2 = G.balloon(E, s10, t9 + 0.1);
  BL2.show(t9 + 0.2); BL2.inflate(W("running") - 0.3, t10 - 0.2);
  // he has a way to sort them
  const s11 = E.gshot(t10, E.DUR, "five kinds tease");
  const TR = G.track(E, s11, t10 + 0.1);
  TR.allOn(W("sort") - 0.2);
}
