// S5 (k-5), Kings Mountain TEST V1 "OURS". Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s5 kmwide k-5 k-5 --borrow
// Map `kmwide` (z11, 16 px/km, no baked names): Kings Mountain 1787,1040; Gilbert Town 971,571; Biggerstaff's 1140,509 (kit/PLACES.md).
// FACTS (FACT_NOTES 12-15): the fight lasted an hour and five minutes; more than six hundred prisoners marched off; 7 Dec 1780 (Greene): all
//   dismissed, paroled or enlisted "except about 130"; "So where did the rest go?" is the open loop (NOT "600 escaped": the missing boxes fade,
//   they do not run). The march went north-west toward Gilbert Town (no baked road there: the column moves across country, no route line claimed).
// Voice (word_times.json, scene s = film s - 77.6): "In sixty-five minutes," 0.02-1.2 | "it was over." 1.30-1.85 | pause | "More than six hundred
//   Loyalists were marched off that ridge as prisoners." 2.42-6.51 ("marched" 4.42) | pause | "Hold on to that number." 6.97-8.17 | pause |
//   "Two months later," 8.76-9.7 | "the American army could find only about a hundred and thirty of them." 9.85-13.69 ("only" 11.46) | pause |
//   "So where did the rest go?" 14.16-15.49 | silence to 16.26.
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = the border country, the ridge: three red boxes between two blue; the ledger KINGS
//   MOUNTAIN / 7 October 1780 is ON from frame 0 (the phrase starts at 0.02), its row 65 MINUTES on "sixty-five" 0.12; "More than six hundred"
//   2.42: the card MORE THAN 600 PRISONERS (fully in 3 frames after the phrase start), THE ARMIES, and the column leaves the ridge north-west,
//   blue boxes at its head and tail; "Hold on to that number" 6.97: the card pulses; "Two months later" 8.76: the plaque turns to DECEMBER 1780
//   ON the phrase; "only about a hundred and thirty" 11.46: two of the three red boxes fade to ghosts, the card ONLY ABOUT 130; "So where did the rest go?"
//   14.16: the column halts, a question mark over each ghost.
{
const P = "k-5";
const _p = [at(P, "In sixty-five minutes"), at(P, "More than six hundred"), at(P, "Hold on to that number"), at(P, "Two months later"),
  at(P, "only about a hundred and thirty"), at(P, "So where did the rest go")];   // (the phrases, checked to exist)
const W_ = { m65: 0.12, over: 1.30, m600: 2.42, marched: 4.42, hold: 6.97, two: 8.76, only: 11.46, where: 14.16 };   // measured onsets (scene s)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
const KM = [1787, 1040];
camera([[0, 1730, 1000, 1.9], [W_.m600, 1722, 994, 1.86, "sine.inOut"], [W_.two, 1560, 890, 1.6, "sine.inOut"], [W_.only, 1500, 850, 1.62, "sine.inOut"], [END, 1490, 844, 1.7, "sine.inOut"]]);
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const PULSE = (el, t, k = 1.1) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.24, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
// plaque: the day of the battle; "Two months later": DECEMBER 1780 on the phrase
BW.dateNow("7 OCTOBER 1780");
BW.date("DECEMBER 1780", W_.two, undefined, true, { month: "1780", day: "December", note: "x" }); SFX("tick", W_.two);   // year above, month below (the plaque's two-line form)
// the ledger, ON from frame 0 ("In sixty-five minutes" starts at 0.02); it leaves before the next card
BW.O.ledger.show(0, { title: "KINGS MOUNTAIN", sub: "7 October 1780" });
tl.getChildren(true, true, false).filter((tw) => tw.startTime() < 0.05 && tw.vars.autoAlpha === 1 && tw.targets().some((el) => el instanceof Element && BW.O.root.contains(el) && el.querySelector && el.querySelector(".t0")))
  .forEach((tw) => { gsap.set(tw.targets(), { autoAlpha: 1, y: 0 }); tw.kill(); });
BW.rowParts("blue", [["65 minutes", W_.m65]]);
BW.O.ledger.hide(W_.over + 0.4);
// the column on the ridge: three red boxes (the prisoners) between two blue (56 map px apart = ~95 screen px), heading north-west
const LINE = [[1787, 1040], [1700, 985], [1600, 925], [1500, 862], [1400, 800], [1300, 735], [1200, 668]];
const posOnL = (s) => { let acc = 0; for (let i = 1; i < LINE.length; i++) { const a = LINE[i - 1], b = LINE[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (s <= acc + d) return [a[0] + (b[0] - a[0]) * (s - acc) / d, a[1] + (b[1] - a[1]) * (s - acc) / d]; acc += d; } return LINE[LINE.length - 1]; };
const COL = [["bh", "allies", 112], ["p0", "british", 56], ["p1", "british", 0], ["p2", "british", -56], ["bt", "allies", -112]];   // id, side, start arc length (the ridge = 0)
const BACK = (s) => (s >= 0 ? posOnL(s) : [KM[0] + s * -0.845, KM[1] + s * -0.535]);   // behind the ridge: the same line, extended south-east
const GO = 280, T_STOP = W_.where - 0.25;   // map px marched in this scene; the column halts just before the question
COL.forEach(([id, side, s0]) => UNIT(id, side, BACK(s0), "infantry", { ech: "" }));
// "More than six hundred ... were marched off that ridge": the column leaves, slowly, all through the scene (it was a week's march)
const T_GO = W_.m600 + 0.05;
COL.forEach(([id, , s0]) => { const pts = []; for (let k = 0; k <= 12; k++) pts.push(BACK(s0 + GO * k / 12)); march(id, pts, T_GO, T_STOP - T_GO, { n: 60, trail: false, dustOp: 0.35 }); });
// the cards: MORE THAN 600 PRISONERS (0.7 s rise, started 0.25 s early in the pause), pulsing on "Hold on to that number"; then ONLY ABOUT 130
const CARD = (txt, t, until) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 850, t, until);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return C; };
const C600 = CARD("MORE THAN 600 PRISONERS", W_.m600 - 0.25, W_.only - 0.75);
PULSE(C600.querySelector(".inner"), W_.hold + 0.05); PULSE(C600.querySelector(".inner"), W_.hold + 0.83, 1.06);   // "Hold on" ... "that number"
CARD("ONLY ABOUT 130", W_.only - 0.2, END + 1);
// THE ARMIES (in with the column's start)
BW.legend(W_.m600, END + 1, [{ name: "Patriot militia", sub: "the victors", color: "#2c57b7" }, { name: "Loyalist militia", sub: "the prisoners", color: "#bc2528" }]);
// "only about a hundred and thirty": two of the three red boxes fade away (they do not fall: nobody yet knows where they went)
const posAt = (s0, t) => BACK(s0 + GO * Math.max(0, Math.min(1, (t - T_GO) / (T_STOP - T_GO))));
["p0", "p2"].forEach((id, k) => tl.to(B.units[id].el, { autoAlpha: 0.2, duration: 0.7, ease: "sine.inOut" }, W_.only + 0.12 * k));   // ghosts
// "So where did the rest go?": a question mark where each missing box was
[["p0", 56], ["p2", -56]].forEach(([id, s0], k) => PLACE_LABEL("?", posAt(s0, T_STOP), W_.where + 0.1 * k, { size: 76, dy: -52, hold: 3 }));
}
