// HOOK-D (hook-4), John Buford #28. Style W borrow look (LOCK v2 = r22). Build (from buford/):
//   python3 kit/build_scene.py hook-d gettys hook-4 hook-4 --borrow
// Models: scenes-src-hancock-ref/hook-d.js (the "?" banner, MILES AWAY), ../longstreet/scenes-src/hook-b.js + m1c.js (night with a start value).
// Map `gettys` (z14). 20.89 s. Night of 30 June 1863 (FACTS_B 5: Hill's corps ~9 mi W at Cashtown, Ewell coming from Carlisle / Heidlersburg;
//   the Union infantry spread across Maryland, most a day's march or more away; Reynolds's I Corps near Marsh Creek / Emmitsburg).
// Voice (voice.wav silences; scene s = film s - 37.17): "But the night before," 0.03-1.03 | "it looked hopeless." 1.24-2.24 | "The Union infantry was
//   still spread across Maryland," 2.77-5.88 ("spread across Maryland" ~4.5) | "most of it a day's march away or more." 6.28-8.67 ("a day's march"
//   ~7.1) | "Most of a Confederate corps was camped about nine miles to the west," 9.27-13.22 ("camped" ~11.3, "nine miles" ~12.0) | "and another was
//   coming from the north." 13.58-15.43 ("from the north" ~14.9) | "The general holding the town could have pulled back," 16.02-18.62 ("pulled
//   back" ~17.8) | "and few would have blamed him." 18.80-20.14 | silence to 20.89.
// Beats: frame 0 (white flash: back in time) = night (LIGHT with a start value), Buford's few cavalry boxes round the town (W on the Pike, NW, N, NE)
//   + the battery; plaque rolls back to 30 JUNE 1863 on "the night before"; "it looked hopeless": the blue boxes look thin (a slow pull back);
//   "spread across Maryland": the camera pulls back to the map's south edge, a thin blue arrow runs south off the map down the Taneytown Road,
//   small blue boxes far behind at the edge; "a day's march": stamp A DAY'S MARCH (the narrator's words); "a Confederate corps": the camera swings
//   west, "camped": red boxes with a camp-fire glow on the Pike at the west edge, one by one; "nine miles": a thin red line from the town to the west
//   edge + 9 MILES; "from the north": the Carlisle Road drawn live (thin ink) and a red column on it coming south; "The general holding the town":
//   back on the town, the "?" mystery banner (o.myst) on the HQ box; "could have pulled back": a faint blue arrow from the town to the south;
//   "few would have blamed him": it fades (he stays). No hero name. No gunfire (no smoke preset).
{
const H4 = "hook-4";
const _p = [at(H4, "the night before"), at(H4, "it looked hopeless"), at(H4, "spread across Maryland"), at(H4, "a day's march away"), at(H4, "a Confederate corps"),
  at(H4, "camped"), at(H4, "nine miles"), at(H4, "from the north"), at(H4, "The general holding the town"), at(H4, "pulled back"), at(H4, "few would have blamed him")];
const W_ = { night: 0.1, hope: 1.24, spread: 4.5, day: 7.1, corps: 9.3, camped: 11.3, nine: 12.0, north: 14.9, another: 13.6, gen: 16.02, pulled: 18.1, few: 19.0 };
LIVING({ clouds: 0.08 });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, o.until); return id; };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const line = (pts, attrs, t0, t1, draw = 0.9) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L"));
  Object.entries({ fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", ...attrs }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p);
  const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L }, opacity: 0 });
  tl.to(p, { opacity: 1, duration: 0.15 }, t0); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: draw, ease: "sine.inOut" }, t0); tl.to(p, { opacity: 0, duration: 0.5 }, t1); return p; };
// ---------------------------------------------------------------------------------------------------------------------------------
// night from frame 0 (start value: Longstreet lesson 5), white flash, plaque 30 JUNE 1863, THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", 0, 0.01, 0.85);
{ const fl = document.createElement("div"); fl.style.cssText = "position:absolute;inset:0;background:#fffaf0;pointer-events:none"; SCN.insertBefore(fl, document.getElementById("credit"));
  gsap.set(fl, { autoAlpha: 0.85 }); tl.to(fl, { autoAlpha: 0, duration: 0.3, ease: "power2.out" }, 0.02); SFX("whoosh", 0); }
{ const PQ = BW.date("3 JULY 1863", 0, null, false); NOW0(PQ); }
BW.date("30 JUNE 1863", W_.night + 0.05); SFX("tick", W_.night + 0.15);
BW.legend(0.6, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "two corps closing in", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// Buford's few boxes round the town (gettys px), the battery, the HQ box by the Seminary (the "?" banner later)
// ---------------------------------------------------------------------------------------------------------------------------------
const BT = { g0: [880, 548], g1: [905, 470], d0: [1060, 470], d1: [1170, 500] };
Object.entries(BT).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
UNIT("gun", "allies", [960, 548], "artillery", { ech: "" });
UNIT("hq", "allies", [990, 705], "cavalry", { ech: "" });   // S of the town's baked name, on the Emmitsburg Road side
// the pickets edge out (no idle frame 0): the W and N boxes push their posts a little
B.move("g0", 0.2, 3.0, 862, 544); B.move("d0", 0.4, 3.0, 1062, 452);
SIDEFLAG("us", [1185, 640], 0);
// ---------------------------------------------------------------------------------------------------------------------------------
// "spread across Maryland": an arrow south off the map down the Taneytown Road; small blue boxes far behind at the edge
// ---------------------------------------------------------------------------------------------------------------------------------
arw({ pts: [[1074, 700], [1071, 900], [1070, 1100], [1060, 1300], [1056, 1450], [1062, 1600]], side: "carth", t: W_.spread + 0.05, dur: 1.2, width: AW(1.0, 11) });
[["far0", [1010, 1560]], ["far1", [1110, 1572]], ["far2", [1200, 1548]]].forEach(([id, p], i) => { UNITF(id, "allies", p, "infantry", { ech: "XX", t: W_.spread + 0.9 + 0.15 * i, until: W_.corps + 0.8 });
  gsap.set(B.units[id].el.querySelector(".blk"), { scale: 0.75, transformOrigin: "50% 50%" }); });
wstampL("A DAY'S MARCH AWAY", 1080, 1420, W_.day, W_.corps - 0.2, null, 26);
// ---------------------------------------------------------------------------------------------------------------------------------
// "camped about nine miles to the west": camp-fire boxes on the Pike at the W edge; a thin red line to the town + 9 MILES
// ---------------------------------------------------------------------------------------------------------------------------------
const CAMP = { c0: [60, 360], c1: [128, 377], c2: [196, 395], c3: [104, 440] };
Object.entries(CAMP).forEach(([id, p], i) => { UNITF(id, "british", p, "infantry", { ech: "XX", t: W_.camped + 0.15 * i, fade: 0.4 });
  const blk = B.units[id].el.querySelector(".blk"); gsap.set(blk, { filter: "drop-shadow(0 0 10px rgba(255,150,40,.95)) drop-shadow(0 0 22px rgba(255,110,20,.6))" });
  tl.to(blk, { filter: "drop-shadow(0 0 6px rgba(255,150,40,.7)) drop-shadow(0 0 16px rgba(255,110,20,.45))", duration: 0.5, yoyo: true, repeat: 9, ease: "sine.inOut" }, W_.camped + 0.5 + 0.1 * i); });
line([[860, 560], [700, 524], [500, 476], [300, 422], [230, 405]], { stroke: "#e45a4f", "stroke-width": 3.2, opacity: 0.9 }, W_.nine, W_.gen - 0.3, 0.8);
wstampL("9 MILES", 520, 430, W_.nine + 0.3, W_.gen - 0.3, null, 30);
// ---------------------------------------------------------------------------------------------------------------------------------
// "another was coming from the north": the Carlisle Road (not baked) drawn live, a red column on it coming south
// ---------------------------------------------------------------------------------------------------------------------------------
line([[1077, 0], [1077, 160], [1077, 325], [1078, 474], [1078, 600]], { stroke: "#efe3c8", "stroke-width": 2.4, opacity: 0.8 }, W_.another, END + 1, 1.0);
[["n0", [1077, 80], [1077, 215]], ["n1", [1077, 25], [1077, 160]]].forEach(([id, a, b], i) => { UNITF(id, "british", a, "infantry", { ech: "XX", t: W_.north - 0.2 + 0.2 * i });
  march(id, [a, b], W_.north + 0.1 + 0.2 * i, 2.2, { dustSize: 8, dustOp: 0.35, trail: false }); });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The general holding the town": the "?" banner; "could have pulled back": a faint arrow south; "few would have blamed him": it fades
// ---------------------------------------------------------------------------------------------------------------------------------
BANNER("buford", "John Buford", "us", "hq", W_.gen + 0.1, { myst: END + 60, mystName: "?", side: "sw", pop: 1.4, bright: 1.18 });
SFX("hit", W_.gen + 0.15);
arw({ pts: [[1000, 725], [1030, 760], [1060, 790], [1090, 840]], side: "carth", t: W_.pulled - 0.1, dur: 0.9, width: AW(2.1, 9) });
Object.keys(BT).forEach((id, i) => PULSE(B.units[id].el.querySelector(".blk"), W_.few + 0.1 + 0.1 * i, 1.15));
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the town -> the south edge -> the west (Cashtown side) -> the north -> the town (= hook-b frame 0)
// ---------------------------------------------------------------------------------------------------------------------------------
const CA = [990, 580, 2.0], CS = [1090, 1080, 1.0], CW = [700, 460, 1.4], CN = [1010, 420, 1.3], CT = [1000, 610, 2.1];
camera([[0, ...CA], [W_.spread - 0.4, 995, 600, 1.9, "sine.inOut"], [W_.spread + 1.3, ...CS, "power2.inOut"], [W_.corps, CS[0], CS[1] - 10, 1.02, "sine.inOut"],
  [W_.camped + 0.2, ...CW, "power2.inOut"], [W_.another, CW[0] + 10, CW[1], 1.42, "sine.inOut"], [W_.north + 0.5, ...CN, "power2.inOut"], [W_.gen - 0.3, CN[0], CN[1] + 10, 1.32, "sine.inOut"],
  [W_.gen + 0.9, ...CT, "power2.inOut"], [END, CT[0], CT[1] + 4, 2.16, "sine.inOut"]]);
}
