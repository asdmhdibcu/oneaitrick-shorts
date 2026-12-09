/* Ch.2 · Confident, or arrogant? His three lines, the Dunning-Kruger check (the paper's real quartile pattern, never the
 * folk curve), and the self-compassion evidence. Scepticism peak 1. */
function buildChapter(E) {
  const W = E.W, P = E.P, G = GFX, IL = "ILLUSTRATIVE";
  E.chapterCard(0.12, E.LEAD - 0.35, "CONFIDENT, OR ARROGANT?");

  // your second answer: the blue pillar (under the card, then alone)
  const t1 = W("He") - 0.3;
  const s1 = E.gshot(0, t1, "second answer", { enter: "cut", sfx: false });
  const A = E.anchor(s1, { id: "c2" });
  A.all(0.2, 0.22); A.on(1, E.LEAD + 0.1); A.pulse(1, E.LEAD + 1.3);
  A.label(1, E.LEAD + 0.4, t1 - 0.35);
  // two ways to get it wrong — one: too low
  const t2 = W("when") - 0.2;
  const s2 = E.gshot(t1, t2, "scale low");
  const M = G.meter(E, s2, t1 + 0.1);
  M.to(560, "#FF6B6B", W("self-contempt,", 1) - 0.1);
  E.label(s2, "SELF-CONTEMPT", 560, 600, W("self-contempt,", 1) + 0.2, t2 - 0.35, { color: E.COL.red });
  const t3 = P("The other is") - 0.3;
  E.media(t2, t3, "V_BENCH_FACE", { ms: 0, tag: IL });
  // two: too high, and it ends in disappointment
  const t4 = t3 + 4.9;
  const s4 = E.gshot(t3, t4, "scale high");
  const M2 = G.meter(E, s4, t3 + 0.1);
  M2.to(1380, "#FFB547", W("rating") - 0.1);
  E.label(s4, "TOO HIGH", 1380, 600, W("high.") - 0.1, t4 - 0.35, { color: E.COL.amber });
  M2.shake(W("disappointment...") - 0.05);
  // ...and resentment toward the people who want good things for you
  const t5 = t4 + 4.0;
  E.media(t4, t5, "V_FAMILY_ARRIVE", { ms: 0, tag: IL });
  // he draws three lines (his own footage at 33:30)
  const t6 = W("Confidence") - 0.35;
  E.media(t5, t6, "C_3333", { ms: 3.0, tag: "FNJAN · 33:33", tagc: "src", dim: 0.15 });
  // belief and ability
  const t7 = P("To back this") - 0.3;
  const s7 = E.gshot(t6, t7, "belief and ability");
  const R = G.rings(E, s7);
  R.show(0, W("Confidence") - 0.05, W("Arrogance") - 0.3);
  R.show(1, W("Arrogance") - 0.05, W("self-contempt", 2) - 0.3);
  R.show(2, W("self-contempt", 2) - 0.05, t7 - 0.35);
  // the version that circulates online
  const t8 = P("You start something") - 0.3;
  const s8 = E.gshot(t7, t8, "dunning-kruger title");
  E.title(s8, "THE DUNNING-KRUGER EFFECT", 960, 440, 96, t7 + 0.3, t8 - 0.35, { color: E.COL.ink });
  const t9 = P("But here's where") - 0.3;
  E.media(t8, t9, "V_TALK", { ms: 10, tag: IL });
  // the famous curve is not in the paper: empty axes, a scan finds nothing, then the stamp after the pause
  const t10 = P("Here's what Kruger") - 0.3;
  const s10 = E.gshot(t9, t10, "not in the paper");
  const F = G.frame(E, s10, t9 + 0.1);
  E.tl.fromTo(F, { scale: 1 }, { scale: 1.06, transformOrigin: "50% 50%", duration: t10 - t9, ease: "none" }, t9);
  const scan = E.div(s10, "abs", "position:absolute;left:566px;top:200px;width:10px;height:556px;border-radius:5px;background:linear-gradient(180deg,rgba(124,196,255,0),rgba(124,196,255,0.85),rgba(124,196,255,0));box-shadow:0 0 40px rgba(124,196,255,0.6);opacity:0");
  const a0 = W("curve,") - 0.2;
  E.tl.fromTo(scan, { x: 0, opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.25 }, { x: 800, duration: 2.9, ease: "sine.inOut" }, { opacity: 0, duration: 0.25 }] }, a0); E.sfx(a0, "whoosh", { g: 0.12 });
  E.label(s10, "NOT IN THE PAPER", 970, 470, W("isn't") - 0.1, t10 - 0.35, { color: E.COL.amber, size: 40 });
  E.sfx(W("isn't") - 0.1, "thud", { g: 0.25 });
  // the real paper, one sentence
  const t11 = t10 + 4.9;
  E.proof(t10, t11, "PR_KD", { w: 1500, cy: 430 });
  // the real quartile pattern (Study 2, logic test)
  const t12 = P("But the study never") - 0.3;
  const s12 = E.gshot(t11, t12, "quartile chart");
  const D = G.dk(E, s12, t11 + 0.1, t12 - 0.4, {
    actual: W("bottom") - 0.2, guess: W("guessed", 1) - 0.2,
    calls: [["BOTTOM QUARTER · 12TH", 0, 12, "#7CC4FF", W("12th") - 0.1, W("guessed", 1) - 0.1],
      ["THEY GUESSED · 62ND", 0, 62, "#C8FF4D", W("62nd.") - 0.1, W("top") - 0.3],
      ["TOP QUARTER · 86TH", 3, 86, "#7CC4FF", W("86th,") - 0.1, W("68th.") - 0.25],
      ["THEY GUESSED · 68TH", 3, 68, "#C8FF4D", W("68th.") - 0.1, t12 - 0.6]],
  });
  D.bottom(W("lowest") - 0.1);
  // what the study did not show
  const t13 = P("That same 1999") - 0.3;
  const s13 = E.gshot(t12, t13, "chart caveats");
  const D2 = G.dk(E, s13, t12, t13 - 0.4, { actual: t12 - 0.01, guess: t12 - 0.01, calls: [], quiet: true });
  E.tl.fromTo(D2.card, { scale: 0.86, y: -80, transformOrigin: "50% 30%" }, { scale: 0.8, duration: t13 - t12, ease: "none" }, t12);
  E.tl.to(D2.card, { opacity: 0.35, duration: 0.7 }, t12 + 0.5);
  E.label(s13, "NO CRASH MEASURED", 960, 800, t12 + 0.3, W("specific") - 0.3, { color: E.COL.amber });
  E.label(s13, "SPECIFIC SKILLS, NOT GENERAL INTELLIGENCE", 960, 800, W("specific") - 0.05, W("Researchers") - 0.3, { color: E.COL.amber });
  E.label(s13, "STILL DEBATED", 960, 800, W("Researchers") - 0.05, t13 - 0.35, { color: E.COL.amber });
  // training helped people judge themselves (the same paper, Study 4)
  const t14 = P("The more skills") - 0.3;
  const s14 = E.gshot(t13, t14, "training");
  const M3 = G.meter(E, s14, t13 + 0.1);
  E.tl.set(M3.mk, { attr: { cx: 1380, fill: "#FFB547" } }, 0);
  E.label(s14, "KRUGER & DUNNING 1999 · STUDY 4", 960, 620, t13 + 0.4, W("trained") - 0.4, { color: E.COL.blue });
  M3.to(960, "#C8FF4D", W("trained") - 0.1);
  E.label(s14, "TRAINING HELPED SELF-JUDGMENT", 960, 620, W("trained") + 0.1, t14 - 0.35, { color: E.COL.lime });
  // his advice: build real skill
  const t15 = P("So his three") - 0.3;
  E.media(t14, t15, "V_TALK", { ms: 20, tag: IL, kb: [1.0, 1.06] });
  // his three lines still hold as a check; the self-contempt evidence
  const t16 = P("A 2012 review") - 0.3;
  const s16 = E.gshot(t15, t16, "rings again");
  const R2 = G.rings(E, s16);
  R2.g.forEach((g, i) => E.popIn(t15 + 0.1 + i * 0.2, g));
  E.label(s16, "STILL A USEFUL CHECK", 960, 652, t15 + 0.6, P("And on self-contempt") - 0.35, { color: E.COL.lime });
  R2.focus(2, P("And on self-contempt") - 0.1);
  E.label(s16, "SELF-CONTEMPT", 1440, 652, P("And on self-contempt") + 0.1, t16 - 0.35, { color: "#9A9DA6" });
  const t17 = t16 + 4.9;
  E.proof(t16, t17, "PR_MACBETH", { w: 1560, cy: 430 });
  const s18 = E.gshot(t17, E.DUR, "correlation card");
  E.numCard(s18, t17 + 0.1, E.DUR - 0.4, { big: "r = −0.54", scope: "SELF-KINDNESS AND DISTRESS", src: "MACBETH &amp; GUMLEY 2012 · 14 STUDIES · A LINK, NOT A CAUSE", color: E.COL.blue });
}
