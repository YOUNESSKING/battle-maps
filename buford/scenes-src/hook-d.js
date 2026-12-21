// HOOK-D (hook-4), John Buford #28. Style W borrow look (LOCK v2 = r22). Build (from buford/):
//   python3 kit/build_scene.py hook-d gettys hook-4 hook-4 --borrow
// Models: scenes-src-hancock-ref/hook-d.js (the "?" banner, MILES AWAY), ../longstreet/scenes-src/hook-b.js + m1c.js (night with a start value).
// Map `gettys` (z14). 20.89 s. Night of 30 June 1863 (FACTS_B 5: Hill's corps ~9 mi W at Cashtown, Ewell coming from Carlisle / Heidlersburg;
//   the Union infantry spread across Maryland, most a day's march or more away; Reynolds's I Corps near Marsh Creek / Emmitsburg).
// r2 (pilot critics 2026-12-21): line 1 is now "But on the thirtieth of June, it looked hopeless." (spliced 37.20-39.73, voice_owner.wav:
//   "thirtieth" ~0.46, "of June" 0.81-1.43 scene s): the plaque rolls 3 JULY -> 30 JUNE on "thirtieth of June". A1: the live Carlisle-road
//   line (the stray thin white vertical line) is gone; the marches follow BAKED roads with the kit's arrow (arw): the Union infantry south down the
//   Emmitsburg + Taneytown roads, Ewell's column down the Harrisburg road (+ red arrow), every arrow out before 20.8 s; 9 MILES leaves on "another".
//   B5: a clear pull-back arrow on "pulled back" (down the Taneytown road), fading on "few would have blamed him", the camera pushes in on the banner.
//   A11: no literal "?": Buford's real portrait darkened / backlit with a blank name tag (the name comes in the slam, hook-b). B2: "two corps
//   closing in" fills on "another". B8: tags at ~1.5x.
// Voice (old voice.wav silences, line 1 replaced as above; scene s = film s - 37.17): "But the night before," 0.03-1.03 | "it looked hopeless." 1.24-2.24 | "The Union infantry was
//   still spread across Maryland," 2.77-5.88 ("spread across Maryland" ~4.5) | "most of it a day's march away or more." 6.28-8.67 ("a day's march"
//   ~7.1) | "Most of a Confederate corps was camped about nine miles to the west," 9.27-13.22 ("camped" ~11.3, "nine miles" ~12.0) | "and another was
//   coming from the north." 13.58-15.43 ("from the north" ~14.9) | "The general holding the town could have pulled back," 16.02-18.62 ("pulled
//   back" ~17.8) | "and few would have blamed him." 18.80-20.14 | silence to 20.89.
// Beats: frame 0 (white flash: back in time) = night (LIGHT with a start value), Buford's few cavalry boxes round the town (W on the Pike, NW, N, NE)
//   + the battery; plaque rolls back to 30 JUNE 1863 on "thirtieth of June"; "it looked hopeless": the blue boxes look thin (a slow pull back);
//   "spread across Maryland": the camera pulls back to the map's south edge, a thin blue arrow runs south off the map down the Taneytown Road,
//   small blue boxes far behind at the edge; "a day's march": stamp A DAY'S MARCH (the narrator's words); "a Confederate corps": the camera swings
//   west, "camped": red boxes with a camp-fire glow on the Pike at the west edge, one by one; "nine miles": a thin red line from the town to the west
//   edge + 9 MILES; "from the north": the Carlisle Road drawn live (thin ink) and a red column on it coming south; "The general holding the town":
//   back on the town, the "?" mystery banner (o.myst) on the HQ box; "could have pulled back": a faint blue arrow from the town to the south;
//   "few would have blamed him": it fades (he stays). No hero name. No gunfire (no smoke preset).
{
const H4 = "hook-4";
const _p = [at(H4, "thirtieth of June"), at(H4, "it looked hopeless"), at(H4, "spread across Maryland"), at(H4, "a day's march away"), at(H4, "a Confederate corps"),
  at(H4, "camped"), at(H4, "nine miles"), at(H4, "from the north"), at(H4, "The general holding the town"), at(H4, "pulled back"), at(H4, "few would have blamed him")];
const W_ = { june: 0.48, night: 0.1, hope: 1.24, spread: 4.5, day: 7.1, corps: 9.3, camped: 11.3, nine: 12.0, north: 14.9, another: 13.6, gen: 16.02, pulled: 18.1, few: 19.0 };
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
BW.date("30 JUNE 1863", W_.june); SFX("tick", W_.june + 0.1);
BW.legend(0.6, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "two corps closing in", color: "#bc2528" }]);
{ const s2 = [...BW.O.root.querySelectorAll(".legend")].pop().querySelectorAll(".s")[1]; gsap.set(s2, { autoAlpha: 0 });   // B2: on "another" (the second corps)
  tl.fromTo(s2, { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: 0.3, immediateRender: false }, W_.another + 0.1); }
// ---------------------------------------------------------------------------------------------------------------------------------
// Buford's few boxes round the town (gettys px), the battery, the HQ box by the Seminary (the "?" banner later)
// ---------------------------------------------------------------------------------------------------------------------------------
const BT = { g0: [880, 548], g1: [905, 470], d0: [1060, 470], d1: [1170, 500] };
Object.entries(BT).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
UNIT("gun", "allies", [930, 562], "artillery", { ech: "" });   // full r1: a little SW (clear of the banner)
UNIT("hq", "allies", [1000, 520], "cavalry", { ech: "" });   // full r1 (critic A nice 2): among his brigades NW of the town (was S of it, away from them)
// the pickets edge out (no idle frame 0): the W and N boxes push their posts a little
B.move("g0", 0.2, 3.0, 862, 544); B.move("d0", 0.4, 3.0, 1062, 452);
SIDEFLAG("us", [1185, 640], 0);
// ---------------------------------------------------------------------------------------------------------------------------------
// "spread across Maryland": an arrow south off the map down the Taneytown Road; small blue boxes far behind at the edge
// ---------------------------------------------------------------------------------------------------------------------------------
// the BAKED roads (kit/data/gettys_bake.json), town -> south edge
const EMM = [[1077, 616], [1042, 687], [1002, 758], [964, 829], [921, 913], [879, 997], [840, 1078], [798, 1158], [756, 1243], [714, 1324], [672, 1408], [634, 1481], [594, 1546]];
const TAN = [[1077, 616], [1074, 684], [1071, 764], [1070, 835], [1070, 911], [1066, 998], [1055, 1080], [1051, 1166], [1055, 1240], [1070, 1322], [1085, 1395], [1100, 1464], [1115, 1535]];
arw({ pts: EMM.slice(1), side: "carth", t: W_.spread + 0.05, dur: 1.2, width: AW(1.0, 17), until: W_.corps + 0.2 });
arw({ pts: TAN.slice(1), side: "carth", t: W_.spread + 0.2, dur: 1.2, width: AW(1.0, 17), until: W_.corps + 0.2 });
[["far0", [636, 1530]], ["far1", [1118, 1566]], ["far2", [706, 1418]]].forEach(([id, p], i) => { UNITF(id, "allies", p, "infantry", { ech: "XX", t: W_.spread + 0.9 + 0.15 * i, until: W_.corps + 0.8 });
  gsap.set(B.units[id].el.querySelector(".blk"), { scale: 0.75, transformOrigin: "50% 50%" }); });
wstampL("A DAY'S MARCH AWAY", 900, 1330, W_.day, W_.corps - 0.2, null, 38);
// ---------------------------------------------------------------------------------------------------------------------------------
// "camped about nine miles to the west": camp-fire boxes on the Pike at the W edge; a thin red line to the town + 9 MILES
// ---------------------------------------------------------------------------------------------------------------------------------
const CAMP = { c0: [60, 360], c1: [128, 377], c2: [196, 395], c3: [104, 440] };
Object.entries(CAMP).forEach(([id, p], i) => { UNITF(id, "british", p, "infantry", { ech: "XX", t: W_.camped + 0.15 * i, fade: 0.4 });
  const blk = B.units[id].el.querySelector(".blk"); gsap.set(blk, { filter: "drop-shadow(0 0 10px rgba(255,150,40,.95)) drop-shadow(0 0 22px rgba(255,110,20,.6))" });
  tl.to(blk, { filter: "drop-shadow(0 0 6px rgba(255,150,40,.7)) drop-shadow(0 0 16px rgba(255,110,20,.45))", duration: 0.5, yoyo: true, repeat: 9, ease: "sine.inOut" }, W_.camped + 0.5 + 0.1 * i); });
line([[860, 560], [700, 524], [500, 476], [300, 422], [230, 405]], { stroke: "#e45a4f", "stroke-width": 3.2, opacity: 0.9 }, W_.nine, W_.another - 0.4, 0.8);   // out before the northern column (A1)
wstampL("9 MILES", 520, 430, W_.nine + 0.3, W_.another - 0.4, null, 44);
// ---------------------------------------------------------------------------------------------------------------------------------
// "another was coming from the north": the Carlisle Road (not baked) drawn live, a red column on it coming south
// ---------------------------------------------------------------------------------------------------------------------------------
// (A1: no live road line; the column comes down the BAKED Harrisburg road, the kit arrow ahead of it, gone by ~18 s)
const HAR = [[1290, 10], [1266, 78], [1248, 139], [1226, 200], [1207, 263], [1181, 329], [1160, 385], [1141, 441]];
arw({ pts: HAR.slice(2), side: "rome", t: W_.north - 0.1, dur: 1.2, width: AW(1.3, 11), until: W_.gen + 1.6 });
[["n0", [1248, 139], [1207, 263]], ["n1", [1266, 78], [1232, 182]]].forEach(([id, a, b], i) => { UNITF(id, "british", a, "infantry", { ech: "XX", t: W_.north - 0.2 + 0.2 * i });
  march(id, [a, b], W_.north + 0.1 + 0.2 * i, 2.2, { dustSize: 8, dustOp: 0.35, trail: false }); });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The general holding the town": the "?" banner; "could have pulled back": a faint arrow south; "few would have blamed him": it fades
// ---------------------------------------------------------------------------------------------------------------------------------
// A11: the real portrait, darkened + backlit, with a BLANK name tag (no name before the slam; hook-b reveals it on "John Buford")
{ const w = BANNER("buford", "\u00a0", "us", "hq", W_.gen + 0.1, { side: "nw", pop: 1.6, bright: 0.2 });
  w.querySelectorAll("img")[1].style.filter = "contrast(1.6) brightness(0.2) drop-shadow(0 0 2px rgba(255,214,140,.95)) drop-shadow(0 0 5px rgba(255,190,90,.6))"; }
SFX("hit", W_.gen + 0.15);
// B5: "could have pulled back": a short blue arrow from the HQ back down the Taneytown road; it fades on "few would have blamed him"
arw({ pts: [[1014, 540], [1046, 584], [1074, 650], [1072, 720], [1070, 800]], side: "carth", t: W_.pulled - 0.15, dur: 0.75, width: AW(2.3, 13), until: W_.few - 0.05 });
Object.keys(BT).forEach((id, i) => PULSE(B.units[id].el.querySelector(".blk"), W_.few + 0.1 + 0.1 * i, 1.15));
// full r1 (critic B #7): "it looked hopeless": the few blue boxes shrink-pulse (so thin), one after another, under the push-in
Object.keys(BT).forEach((id, i) => PULSE(B.units[id].el.querySelector(".blk"), W_.hope + 0.15 + 0.18 * i, 0.8));
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the town -> the south edge -> the west (Cashtown side) -> the north -> the town (= hook-b frame 0)
// ---------------------------------------------------------------------------------------------------------------------------------
const CA = [990, 580, 2.0], CS = [900, 1080, 1.0], CW = [700, 460, 1.4], CN = [1060, 420, 1.3], CT = [995, 588, 2.05], CE = [990, 570, 2.45];   // CE = hook-b frame 0 (full r1: a real push onto the banner for the slam)
camera([[0, ...CA], [W_.hope + 2.3, 988, 590, 2.22, "sine.inOut"],   // full r1 (critic B #7): ease IN on "it looked hopeless" (was a static 37-41 s)
   [W_.spread + 1.3, ...CS, "power2.inOut"], [W_.corps, CS[0], CS[1] - 10, 1.02, "sine.inOut"],
  [W_.camped + 0.2, ...CW, "power2.inOut"], [W_.another, CW[0] + 10, CW[1], 1.42, "sine.inOut"], [W_.north + 0.5, ...CN, "power2.inOut"], [W_.gen - 0.3, CN[0], CN[1] + 10, 1.32, "sine.inOut"],
  [W_.gen + 0.9, ...CT, "power2.inOut"], [W_.few, 992, 578, 2.25, "sine.inOut"], [END, ...CE, "sine.in"]]);
}
