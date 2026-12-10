// M1B (m1-2), Wayne #24, MOVE 1 THE NIGHT ASSAULT: the set-up, Paoli (night of 20-21 September 1777). Style W borrow look (lock v2 = r22).
// Build (from wayne/): python3 kit/build_scene.py m1b paoli m1-2 m1-2 --borrow
// NIGHT scene, bayonets only: NO muzzle flash, NO musket fire, NO smoke preset (BW.gl not called). LIVING({ light: "night" }) sets the night at
//   frame 0 without a tween (no brightness(0) snap; Longstreet lesson 5).
// FACTS (FACT_NOTES move 1): Grey ~1,200, bayonet only, flints removed where charges could not be drawn [V]; about fifty of Wayne's men killed,
//   more than a hundred wounded; Wayne demanded a court-martial and was cleared [V]. Grey marched from Howe's camp at Tredyffrin west on the
//   Swedesford Road, turned south down the lane to the Admiral Warren (LOW, ~800 m) and came down the camp lane into the camp.
// paoli map px (kit/PLACES.md + paoli_bake.json): paoli_camp 1423,882 (on the camp lane); Paoli tavern 1784,703; Admiral Warren 1330,692;
//   swedesford_turn 1383,508; Howe's camp 1971,435. Open ground E of the camp lane 1513-1738 x 765-965 (the blue boxes stand on it).
// m1-2 (close s 2.0 -> 1.6 wide -> 2.4 on the camp):
//   frame 0 = Wayne's camp at night, five blue boxes beside the camp lane, the camera drifting in (plaque 1779, cut continuity from m1a);
//   "the one general who knew": the light on the camp; "twentieth of September": the plaque rolls back to 20 SEPTEMBER 1777 (ticks);
//   "near Paoli": the camera pulls out, live label Paoli on the tavern; "British troops": a red column drops in on the Swedesford Road (from
//   Howe's camp); "Charles Grey": his banner (red) on the head box; "attacked Wayne's camp": Wayne's banner (blue) on the camp + the red column
//   marches (dust, no flashes) west, down the lane past the Admiral Warren and the camp lane; "flints taken out": tag FLINTS TAKEN OUT by the column;
//   "give them away": the red boxes rush into the camp (bayonets: dust, no flash); "killed": BW.hit on three blue boxes, two rout west/south-west;
//   "wounded": two more hits; "court-martial": Wayne's banner pulses; "cleared": lower-third tag COURT-MARTIAL: CLEARED; "did not forget the
//   lesson": the red column withdraws north up the lane, the light on Wayne's banner.
// Voice pauses (scene s): 2.25-2.59, 6.70-7.43, 8.81-9.11, 10.68-11.08, 11.99-12.41, 16.41-16.95, 18.19-18.71, 21.06-21.39, 23.38-23.88,
//   26.10-26.39, 28.00-28.57, 31.27-31.73, 33.20-.
{
const P = "m1-2";
const T_ONE = at(P, "the one general"), T_20 = at(P, "twentieth of September"), T_77 = at(P, "seventeen seventy-seven"), T_PAOLI = at(P, "near Paoli"),
  T_BRIT = at(P, "British troops"), T_GREY = at(P, "Charles Grey"), T_ATT = at(P, "had attacked"), T_WCAMP = at(P, "Wayne's camp"),
  T_BAY = at(P, "mostly with the bayonet"), T_FLINT = at(P, "flints taken out"), T_AWAY = at(P, "give them away"), T_KILLED = at(P, "were killed"),
  T_WOUND = at(P, "hundred wounded"), T_COURT = at(P, "court-martial"), T_CLEAR = Math.max(at(P, "cleared"), 30.78), T_LESSON = at(P, "He did not forget");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night", lightK: 0.75 });
camera([[0, 1520, 872, 2.0], [T_20 - 0.6, 1512, 868, 2.2, "sine.inOut"], [T_PAOLI + 0.9, 1592, 647, 1.6, "power2.inOut"], [T_ATT + 0.6, 1584, 653, 1.62],
  [T_FLINT + 1.0, 1500, 720, 1.8, "sine.inOut"], [T_AWAY + 0.4, 1470, 820, 2.15, "sine.inOut"], [T_KILLED + 0.6, 1478, 850, 2.35, "power2.inOut"],
  [T_LESSON, 1482, 846, 2.3], [END, 1480, 830, 2.25]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const ROAD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
// plaque: 1779 at the cut (m1a ends on JUNE 1779), rolls back on "twentieth of September" (with ticks)
BW.dateNow("JUNE 1779");
B.date("20 SEPTEMBER 1777", T_20 + 0.05); [0.1, 0.3, 0.5].forEach((d) => SFX("tick", T_20 + d));
BW.legend(T_BRIT + 0.6, END + 1, [{ name: "Americans", sub: "Wayne's division", color: "#2c57b7" }, { name: "British", sub: "Grey's troops", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Wayne's camp beside the camp lane (five boxes on the open ground east of it); a sentry box shifts (not idle)
const CAMP = { b1: [1452, 846], b2: [1500, 878], b3: [1462, 912], b4: [1548, 842], b5: [1544, 924] };
Object.entries(CAMP).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "II" }));
B.move("b4", 0.6, 4.0, 1556, 834); B.move("b5", 1.2, 4.0, 1538, 930);
// "the one general who knew exactly what a night attack felt like": the light on the camp
focus([1500, 878], 90, T_ONE + 0.1, T_20 - 0.3);
// "near Paoli": the place called Paoli = the Paoli tavern on the Lancaster Road (live label)
PLACE_LABEL("Paoli", PLACE("paoli_tavern"), T_PAOLI + 0.25, { dx: 0, dy: -50, size: 38 });
// "British troops": the red column on the Swedesford Road from Howe's camp; "Charles Grey": his banner on the head box
const SW = ROAD("swedesford").filter((q) => q[0] >= 1383 && q[0] <= 1860).reverse();
const LF = ROAD("longford"), LC = ROAD("lancaster").filter((q) => q[0] > 1332 && q[0] < 1394), CL = ROAD("camp").filter((q) => q[1] <= 812);
const ROUTE = [...SW, ...LF, ...LC, ...CL];
const ARC = [0]; for (let i = 1; i < ROUTE.length; i++) ARC.push(ARC[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]));
const AT = (s) => { s = Math.max(0, Math.min(ARC[ARC.length - 1], s)); let i = 1; while (i < ARC.length - 1 && ARC[i] < s) i++; const k = (s - ARC[i - 1]) / Math.max(ARC[i] - ARC[i - 1], 1e-6);
  return [ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * k, ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * k]; };
const SUB = (s0, s1) => { const n = Math.max(2, Math.round((s1 - s0) / 12)); return Array.from({ length: n + 1 }, (_, i) => AT(s0 + (s1 - s0) * i / n)); };
const LEN = ARC[ARC.length - 1], GAP = 44, HEAD0 = 200;
const RED = ["r1", "r2", "r3", "r4"];
const FIN = { r1: [1426, 816], r2: [1496, 828], r3: [1416, 880], r4: [1446, 786] };   // into the camp (each >= ~26 map px = 60 screen px off the next box)
RED.forEach((id, k) => { UNIT(id, "british", AT(HEAD0 - k * GAP), "infantry", { ech: "II", t: T_BRIT + 0.1 + k * 0.12 });
  const a0 = HEAD0 - k * GAP, a1 = LEN - k * GAP;
  march(id, SUB(a0, a1), T_ATT + 0.1 + k * 0.05, T_AWAY - T_ATT - 0.5, { dustSize: 20, dustOp: 0.4, trail: false });
  march(id, [AT(a1), FIN[id]], T_AWAY + 0.05 + k * 0.08, 0.9, { dustSize: 26, dustOp: 0.55, trail: false }); });
BANNER("grey", "Charles Grey", "gb", "r1", T_GREY + 0.05, { side: "west", pop: 1.4, bright: 1.18 });
// "attacked Wayne's camp": Wayne's banner on the camp
const WAY = BANNER("wayne", "Anthony Wayne", "us", "b4", T_WCAMP + 0.05, { side: "east", pop: 1.4, bright: 1.18 });
// "flints taken out of their muskets": the small tag by the column
{ const p = AT(LEN * 0.62); wstampL("FLINTS TAKEN OUT", p[0] + 70, p[1] - 10, T_FLINT + 0.05, T_AWAY + 0.2, null, 48); }
// "killed": three blue boxes hit (bayonets: no flash), two rout west / south-west; "wounded": two more hits
const HIT = (id, t, from) => BW.hit(id, t, { from, at: CAMP[id], loss: 0.16, marks: 2, shaken: true, until: END });
HIT("b1", T_KILLED + 0.05, FIN.r1); HIT("b3", T_KILLED + 0.12, FIN.r3); HIT("b2", T_KILLED + 0.19, FIN.r2);
BW.rout("b3", T_KILLED + 0.75, { dir: [-0.55, 0.85], n: 4, seed: 31 });
BW.rout("b1", T_KILLED + 0.9, { dir: [-0.9, 0.45], n: 4, seed: 37 });
HIT("b5", T_WOUND + 0.1, FIN.r3); HIT("b4", T_WOUND + 0.25, FIN.r2);
["r1", "r3"].forEach((id, i) => B.move(id, T_KILLED + 1.3 + i * 0.1, 1.0, ...(id === "r1" ? [1446, 838] : [1440, 902])));   // they press on into the camp
// "court-martial": Wayne's banner pulses; "cleared": the lower-third tag (fix agent r1, critic B 9: on "cleared" itself = the k-closure at
//   scene 30.75-30.83 in voice.wav, "and was cleared." 30.2-31.15; at(P, "was cleared") had it on "was"). Camera keys 2-3 +25 map px south
//   (critic A 11: the camp boxes clipped on the bottom edge at 2:10)
PULSE(WAY.firstElementChild, T_COURT + 0.2, 1.15);
GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:46px;letter-spacing:0.08em;color:#f7f3ea;white-space:nowrap">COURT-MARTIAL<span style="color:#c9b48a"> &#183; CLEARED</span></div>`, "", 870, T_CLEAR + 0.05, END - 0.2);
// "He did not forget the lesson": the red column withdraws up the camp lane (dust); the light on Wayne's banner
RED.forEach((id, k) => { const from = id === "r1" ? [1446, 838] : id === "r3" ? [1440, 902] : FIN[id];
  march(id, [from, [1410, 776 - k * 30], [1404, 700 - k * 34]], T_LESSON - 0.6 + k * 0.12, 2.4, { dustSize: 18, dustOp: 0.35, trail: false }); });
focus([1556, 834], 80, T_LESSON + 0.1, END + 0.5);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
}
