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
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = the ridge, close: five red boxes between two blue; the ledger KINGS
//   MOUNTAIN / 7 October 1780 is ON from frame 0 (the phrase starts at 0.02), its row 65 MINUTES on "sixty-five" 0.12; "More than six hundred"
//   2.42: the card MORE THAN 600 PRISONERS (fully in 3 frames after the phrase start), THE ARMIES, and the column leaves the ridge north-west,
//   blue boxes at its head and tail; "Hold on to that number" 6.97: the card pulses; "Two months later" 8.76: the plaque turns to DECEMBER 1780
//   ON the phrase; from 9.26 the prisoners leave the column one by one (ghosts), one red box left ON "only" 11.46, the card ONLY ABOUT 130; "So where did the rest go?"
//   14.16: the column halts, a question mark over each ghost.
{
const P = "k-5";
const _p = [at(P, "In sixty-five minutes"), at(P, "More than six hundred"), at(P, "Hold on to that number"), at(P, "Two months later"),
  at(P, "only about a hundred and thirty"), at(P, "So where did the rest go")];   // (the phrases, checked to exist)
const W_ = { m65: 0.12, over: 1.30, m600: 2.42, marched: 4.42, hold: 6.97, two: 8.76, only: 11.46, where: 14.16 };   // measured onsets (scene s)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
const KM = [1787, 1040];
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const PULSE = (el, t, k = 1.1) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.24, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// parchment card (the quote card's family: r2, critic A 8: no black slab beside the ivory plaque / ledger); 0.45 s rise
const PCARD = (txt, top, t, until, size = 58) => { const el = scr0(`<div style="padding:16px 44px 18px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center">
  <div style="font-family:Oswald;font-weight:700;font-size:${size}px;letter-spacing:.06em;color:#2a2014;white-space:nowrap">${txt}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  if (until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
// plaque: the day of the battle; "Two months later": DECEMBER 1780 on the phrase
BW.dateNow("7 OCTOBER 1780");
BW.date("DECEMBER 1780", W_.two, undefined, true, { month: "1780", day: "December", note: "x" }); SFX("tick", W_.two);   // year above, month below (the plaque's two-line form)
// the ledger, ON from frame 0 ("In sixty-five minutes" starts at 0.02); it leaves before the next card
BW.O.ledger.show(0, { title: "KINGS MOUNTAIN", sub: "7 October 1780" });
tl.getChildren(true, true, false).filter((tw) => tw.startTime() < 0.05 && tw.vars.autoAlpha === 1 && tw.targets().some((el) => el instanceof Element && BW.O.root.contains(el) && el.querySelector && el.querySelector(".t0")))
  .forEach((tw) => { gsap.set(tw.targets(), { autoAlpha: 1, y: 0 }); tw.kill(); });
BW.rowParts("blue", [["65 minutes", W_.m65]]);
BW.O.ledger.hide(W_.over + 0.4);
// the column on the ridge (r2, critic A 5: closer, longer, marching, thinning): five red boxes (the prisoners) between two blue, 38 map px
//   apart (~95 screen px at 2.5), heading north-west; the camera rides with it
const LINE = [[1787, 1040], [1700, 985], [1600, 925], [1500, 862], [1400, 800], [1300, 735], [1200, 668]];
const posOnL = (s) => { let acc = 0; for (let i = 1; i < LINE.length; i++) { const a = LINE[i - 1], b = LINE[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (s <= acc + d) return [a[0] + (b[0] - a[0]) * (s - acc) / d, a[1] + (b[1] - a[1]) * (s - acc) / d]; acc += d; } return LINE[LINE.length - 1]; };
const COL = [["bh", "allies", 114], ["p0", "british", 76], ["p1", "british", 38], ["p2", "british", 0], ["p3", "british", -38], ["p4", "british", -76], ["bt", "allies", -114]];   // id, side, start arc length (the ridge = 0)
const BACK = (s) => (s >= 0 ? posOnL(s) : [KM[0] + s * -0.845, KM[1] + s * -0.535]);   // behind the ridge: the same line, extended south-east
const GO = 290, T_GO = W_.m600 + 0.05, T_STOP = W_.where - 0.25;   // map px marched in this scene; the column halts just before the question
const prog = (t) => Math.max(0, Math.min(1, (t - T_GO) / (T_STOP - T_GO))), posAt = (s0, t) => BACK(s0 + GO * prog(t));
COL.forEach(([id, side, s0]) => UNIT(id, side, BACK(s0), "infantry", { ech: "" }));
// "More than six hundred ... were marched off that ridge": the column leaves and keeps marching (it was a week's march)
COL.forEach(([id, , s0]) => { const pts = []; for (let k = 0; k <= 12; k++) pts.push(BACK(s0 + GO * k / 12)); march(id, pts, T_GO, T_STOP - T_GO, { n: 80, trail: false, dust: false }); });
{ const K = [[0, ...BACK(0), 2.3]]; [T_GO, 4.5, 6.5, 8.5, 10.5, 12.5, T_STOP].forEach((t) => K.push([t, ...posAt(0, t), t <= T_GO ? 2.36 : 2.5, t <= T_GO ? "sine.inOut" : "none"])); K.push([END, ...posAt(0, T_STOP), 2.62, "sine.inOut"]); camera(K); }
// the cards (parchment): MORE THAN 600 PRISONERS (rise started 0.3 s early in the pause), pulsing on "Hold on to that number"; then ONLY ABOUT 130
const C600 = PCARD("MORE THAN 600 PRISONERS", 880, W_.m600 - 0.3, W_.only - 0.75, 62);
PULSE(C600.firstElementChild, W_.hold + 0.05); PULSE(C600.firstElementChild, W_.hold + 0.83, 1.06);   // "Hold on" ... "that number"
PCARD("ONLY ABOUT 130", 880, W_.only - 0.3, END + 1, 62);
// THE ARMIES (in with the column's start)
BW.legend(W_.m600, END + 1, [{ name: "Patriot militia", sub: "the victors", color: "#2c57b7" }, { name: "Loyalist militia", sub: "the prisoners", color: "#bc2528" }]);
// "Two months later ... only about a hundred and thirty": the prisoners leave the column one by one (they fade to ghosts: nobody yet knows
//   where they went); one red box is left ON "only"
[["p0", W_.two + 0.5], ["p4", W_.two + 1.15], ["p1", W_.two + 1.8], ["p3", W_.only - 0.55]].forEach(([id, t]) => tl.to(B.units[id].el, { autoAlpha: 0.16, duration: 0.55, ease: "sine.inOut" }, t));
// "So where did the rest go?": the column halts, a question mark over the two ghosts nearest the last prisoners
[["p1", 38], ["p3", -38]].forEach(([id, s0], k) => PLACE_LABEL("?", posAt(s0, T_STOP), W_.where + 0.1 * k, { size: 76, dy: -52, hold: 3 }));
}
