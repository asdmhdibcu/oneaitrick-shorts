/* Ch.5 · Is it still alive? His five kinds (the fifth is his warning, not a diagnosis), the three signs of
 * over-attachment on his footage (2:32:29), then scepticism peak 2: the host's claim (0:48) against Mann 2022 and
 * Holt-Lunstad 2010 — associations, said as associations. */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  E.chapterCard(0.12, E.LEAD - 0.35, "IS IT STILL ALIVE?");

  // five kinds, along one line
  const t1 = W("kept") - 0.3;
  const s1 = E.gshot(0, t1, "five kinds", { enter: "cut", sfx: false });
  const T1 = G.track(E, s1, 0.2);
  T1.allOn(W("five") - 0.1);
  E.tl.to(T1.ks.slice(1), { opacity: 0.16, duration: 0.5 }, W("living") - 0.2);
  T1.on(0, W("living") - 0.1);
  // a living one: commitment, kindness, justice, forgiveness
  const t2 = W("sick") - 0.3;
  E.media(t1, t2, "V_FAMILY_KIDS", { ms: 0, tag: IL });
  // sick, sickening, dead
  const t3 = P("Two people") - 0.3;
  const s3 = E.gshot(t2, t3, "sick to dead");
  const T2 = G.track(E, s3, t2 + 0.1);
  E.tl.to(T2.ks[0], { opacity: 0.45, duration: 0.5 }, t2 + 0.1);
  T2.on(1, W("sick") - 0.1, W("sickening") - 0.3);
  T2.on(2, W("sickening") - 0.1, W("dead") - 0.3);
  T2.on(3, W("dead") - 0.1, t3 - 0.35);
  // the tree relationship: side by side, no warmth
  const t4 = t3 + 5.4;
  E.media(t3, t4, "V_BENCH", { ms: 0, tag: IL, grade: "saturate(0.55) brightness(0.9)", kb: [1.0, 1.07] });
  const t5 = P("And the fifth") - 0.3;
  E.media(t4, t5, "V_FAMILY_COOK", { ms: 0, tag: IL, grade: "saturate(0.6) brightness(0.88)", kb: [1.08, 1.0] });
  // the fifth: his warning, and not a diagnosis
  const t6 = P("But he adds");
  const s6 = E.gshot(t5, t6, "his warning");
  const T3 = G.track(E, s6, t5 + 0.1);
  T3.ks.slice(0, 4).forEach((k) => E.tl.to(k, { opacity: 0.45, duration: 0.5 }, t5 + 0.1));
  T3.on(4, W("warning:") - 0.1, P("That's his") - 0.9);
  E.label(s6, "HIS FRAMEWORK, NOT A DIAGNOSIS", 960, 760, P("That's his") - 0.6, t6 - 0.35, { color: E.COL.amber });
  // the three signs, on his footage (2:32:29)
  const t7 = P("You think") - 0.3;
  E.media(t6, t7, "C_23229", { ms: 6, tag: "FNJAN · 2:32:29", tagc: "src", dim: 0.15 });
  const t8 = P("And he asks") - 0.3;
  const s8 = E.gshot(t7, t8, "three signs");
  const SG = G.signs(E, s8, t7 + 0.1);
  SG.fill(0, W("think") - 0.1); SG.fill(1, W("fixated") - 0.1); SG.fill(2, W("possessive.") - 0.1);
  SG.pulse(P("If all three") - 0.1);
  E.label(s8, "ALL THREE", 960, 680, P("If all three") - 0.1, t8 - 0.35, { color: E.COL.pink });
  // giving to love, or to be loved
  const t9 = t8 + 4.0;
  E.media(t8, t9, "V_FAMILY_ARRIVE", { ms: 0, tag: IL });
  // the host, on the episode's footage (his only on-camera stretch in the clips)
  const t10 = t9 + 4.0;
  const s10 = E.media(t9, t10, "C_3333", { ms: 67.3, enter: "cut", fo: 0.12, dim: 0.2 });
  E.nameCard(s10, t9 + 0.4, t10 - 0.35, "Abdulrahman Abumalih", "HOST · FNJAN");
  // his claim, 0:48
  const t11 = P("So what does") - 0.3;
  const s11 = E.gshot(t10, t11, "host claim");
  G.portrait(E, s11, "S_HOST", t10 + 0.05, t11, { cx: 700, r: 290, pos: "50% 30%", ring: "#7CC4FF" });
  E.label(s11, "HIS CLAIM · FNJAN 0:48", 1300, 450, t10 + 0.4, t11 - 0.35, { color: E.COL.blue });
  // what the research says: Mann et al. 2022
  const t12 = P("People who were") - 0.5;
  E.proof(t11, t12, "PR_MANN", { w: 1560, cy: 430 });
  const t13 = P("But that's an") - 0.3;
  const s13 = E.gshot(t12, t13, "odds ratio");
  E.numCard(s13, t12 + 0.1, t13 - 0.35, { big: "2.33×", scope: "THE ODDS OF LATER DEPRESSION", src: "OFTEN LONELY VS NOT · MANN ET AL. 2022 · 95% CI 1.62–3.34", y: 380, color: E.COL.amber });
  G.orBar(E, s13, W("2.33") + 0.2, 2.33, 1.62, 3.34, "#FFB547");
  // an association, either direction
  const t14 = P("And the bigger") - 0.3;
  const s14 = E.gshot(t13, t14, "either direction");
  const BW = G.both(E, s14, t13 + 0.1);
  E.label(s14, "ASSOCIATION, NOT CAUSE", 960, 760, W("association.") - 0.2, t14 - 0.35, { color: E.COL.amber });
  BW.a1(W("either") - 0.1); BW.a2(W("both.") - 0.1);
  // the bigger one: Holt-Lunstad, Smith & Layton 2010
  const t15 = W("more", 2) - 0.3;
  E.proof(t14, t15, "PR_HOLT", { w: 1560, cy: 430 });
  const t16 = P("People with stronger") - 0.3;
  const s16 = E.gshot(t15, t16, "people counted");
  E.numCard(s16, t15 + 0.1, t16 - 0.35, { big: "0", count: [0, 308849, null, 1.0], scope: "PEOPLE · 148 STUDIES · 7.5 YEARS ON AVERAGE", src: "HOLT-LUNSTAD, SMITH &amp; LAYTON 2010", color: E.COL.blue });
  const t17 = P("These are") - 0.3 + 0.6;
  const s17 = E.gshot(t16, t17, "survival odds");
  E.numCard(s17, t16 + 0.1, t17 - 0.35, { big: "+50%", scope: "HIGHER ODDS OF SURVIVAL", src: "STRONGER SOCIAL RELATIONSHIPS · OBSERVATIONAL, NOT PROOF", color: E.COL.lime });
  // a link, not proof — but a big one
  const t18 = P("So if people") - 0.3;
  E.media(t17, t18, "V_CROWD", { ms: 10, tag: IL, kb: [1.0, 1.06] });
  // the other side: people are tied to a lot of our health
  const t19 = t18 + 5.0;
  E.media(t18, t19, "V_TALK", { ms: 30, tag: IL });
  const t20 = P("His rule") - 0.3;
  E.media(t19, t20, "V_RIYADH", { ms: 20, tag: IL, grade: "saturate(0.9) sepia(0.15)" });
  // his rule (2:01:33)
  const s21 = E.gshot(t20, E.DUR, "retain or separate");
  G.portrait(E, s21, "S_GUEST", t20 + 0.05, E.DUR, { cx: 700, r: 290, pos: "50% 28%" });
  E.label(s21, "FNJAN · 2:01:33", 1340, 450, t20 + 0.4, E.DUR - 0.4, { color: E.COL.lime });
}
