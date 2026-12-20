// M2D (m2-4, m2-5), Hancock #26, MOVE 2 THE FIVE MINUTES: 2 July 1863. Hancock's corps holds the centre of Cemetery Ridge; Sickles moves the
// III Corps forward to the Peach Orchard on the Emmitsburg Road without Meade's approval; ~4 pm Longstreet breaks the salient; Hancock feeds his
// men into the gaps (a division to the Wheatfield, a brigade from his right); Sickles wounded, Hancock given that end of the line; ~7 pm a hole
// in the line and an Alabama brigade coming for it across Plum Run. Style W borrow look (LOCK v2 = r22), content only, smoke preset "cannon".
// Build (from hancock/): python3 kit/build_scene.py m2d gburg m2-4 m2-5 --borrow
// Map `gburg` (z15). Map px (PLACES): the copse 1489,707; Ziegler's Grove 1535,623; 1st Minnesota monument 1469,916; Plum Run 1398,939;
//   Klingle 1247,895; Sherfy 1181,968; Peach Orchard 1209,1094; Wheatfield 1370,1190; Stony Hill 1286,1149; Devil's Den 1333,1345; Little Round
//   Top 1493,1354; Warfield Ridge 1064,1242; Seminary Ridge S 1037,872; the Emmitsburg Road (1388,739) -> (1241,897) -> (1161,1028).
// FACTS (FACT_NOTES move 2): Sickles forward to the Peach Orchard without Meade's approval; Longstreet hit it about 4 pm and broke it; Caldwell's
//   division (not named) to the Wheatfield, a brigade from Hays (his right; not named); Sickles wounded ~6:30 pm, Meade put Hancock over that end of
//   the line (NOT the III Corps); a hole ~6-7 pm, Wilcox's Alabama brigade (~1,600; Wilcox not named) crossing Plum Run. One Confederate battery
//   fires on the salient in the voice pauses ("a battery": no gun count).
// Voice (voice.wav pauses, scene s): 1.36-1.69, 4.63-5.22, 6.01-6.26, 10.44-10.74, 13.24-13.86, 15.17-15.54, 18.16-18.93 (para gap), 21.22-21.68,
//   24.17-24.51, 25.82-26.53, 31.04-31.71, 33.10-33.47, 36.25-36.63, 38.95-39.40, 41.34-42.07 (end).
// Beats: frame 0 = m2c's last frame (1520,880 x1.1): the blue army on the fish-hook, Hancock's rider mid-ridge, Meade at his HQ, the red boxes on
//   Seminary Ridge. "second of July": plaque 2 JULY 1863; "Hancock's corps held the centre": his three boxes + banner pulse (Meade's banner
//   leaves); "But on his left": the III Corps pulses; "Daniel Sickles": his banner; "moved his whole corps forward": the III Corps marches west to
//   the Emmitsburg Road and the Peach Orchard (trails) and the ridge behind it is left empty; "peach orchard": label; "Emmitsburg Road": label
//   along the road; red battery drops in, shot in the pause after "Road." (13.30) on the orchard; "four o'clock": the watch 4:00; second shot in
//   the pause after "four o'clock," (15.20); "Longstreet's corps": four red boxes + his banner, they close on the salient (stop ~40 px short);
//   "and broke it": the salient's boxes are hit, two rout, the third falls back east. m2-5 "fed his own men into the gaps": Hancock's banner pulses;
//   "a whole division south to a wheatfield": his left box marches to the Wheatfield (label); "a brigade from his right": a small box from the
//   north end moves south; "Sickles was wounded": his box hit, banner dips and fades; "in charge of that end of the line": Hancock rides south,
//   the southern boxes pulse; "seven o'clock": the watch 7:00, evening light; "a hole in the line": focus on the empty ridge by the 1st Minnesota
//   monument; "an Alabama brigade": three larger red boxes come east from the Emmitsburg Road (red arrow toward the hole); "Plum Run": the carved
//   creek name. r2: red hatching (HATCH) on the Peach Orchard salient on "and broke it", spreading over the Wheatfield to the ground in
//   front of the ridge at seven o'clock (m2e pulls it back west of Plum Run); the second Peach Orchard shot dropped. Last frame (1420,930 x2.2) = m2e frame 0.
{
const P = "m2-4", Q = "m2-5";
const T_2ND = at(P, "second of July"), T_HELD = at(P, "Hancock's corps held"), T_LEFT = at(P, "But on his left"), T_SICK = at(P, "Daniel Sickles"),
  T_FWD = at(P, "moved his whole corps forward"), T_APPR = at(P, "without Meade's approval"), T_PO = at(P, "a peach orchard"), T_ER = at(P, "Emmitsburg Road"),
  T_FOUR = at(P, "four o'clock"), T_LONG = at(P, "Longstreet's corps"), T_BROKE = at(P, "and broke it");
const T_FED = at(Q, "Hancock fed"), T_DIV = at(Q, "a whole division"), T_WF = at(Q, "wheatfield"), T_BRIG = at(Q, "a brigade from his right"), T_WOUND = at(Q, "Sickles was wounded"),
  T_END = at(Q, "in charge of that end"), T_SEVEN = at(Q, "seven o'clock"), T_HOLE = at(Q, "a hole in the line"), T_ALA = at(Q, "an Alabama brigade"), T_PLUM = at(Q, "Plum Run");
const S1 = 13.30;   // the cannon flash in the pause 13.23-13.86 (frame-aligned in SHOT); r2: no second shot (15.20 masked "Longstreet's")
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
LIGHT("dusk", T_SEVEN + 0.1, 3.0, 0.25);
const C0 = [1520, 880, 1.1], CEND = [1420, 930, 2.2];
camera([[0, ...C0], [T_HELD + 1.6, 1500, 860, 1.2, "sine.inOut"], [T_LEFT, 1490, 880, 1.2], [T_FWD + 1.6, 1385, 955, 1.4, "power2.inOut"],
  [T_LONG - 0.2, 1370, 975, 1.4], [T_BROKE + 1.8, 1390, 990, 1.35, "sine.inOut"], [T_DIV + 2.2, 1420, 990, 1.3, "sine.inOut"], [T_SEVEN, 1430, 980, 1.3],
  [T_HOLE + 1.6, 1420, 940, 1.75, "power2.inOut"], [T_PLUM - 0.6, 1415, 935, 2.0, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// plaque, THE ARMIES
BW.dateNow("1 JULY 1863");
BW.date("2 JULY 1863", T_2ND + 0.4); SFX("tick", T_2ND + 0.5);
BW.time(T_FOUR + 0.2, { hands: "16:00", header: "2 JULY 1863" }); SFX("tick", T_FOUR + 0.3);
BW.time(T_SEVEN + 0.3, { hands: "19:00", header: "2 JULY 1863" }); SFX("tick", T_SEVEN + 0.4);
const ARMIES = [{ name: "Union", sub: "Hancock, Sickles", color: "#2c57b7" }, { name: "Confederates", sub: "Longstreet's corps", color: "#bc2528" }];
BW.legend(0, END + 1, [{ name: "Union", sub: "Meade's army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2c's end
const BL = { xi1: [1590, 425], xi2: [1700, 425], i1: [1530, 470], i2: [1770, 520], c1: [1833, 483], c2: [1886, 590], v1: [1720, 960],
  ii1: [1528, 612], ii2: [1492, 728], ii3: [1466, 830], iii1: [1478, 960], iii2: [1500, 1090], iii3: [1492, 1220] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: id.startsWith("v") || id.startsWith("c") ? "XXX" : "XX" }));
UNIT("g1", "allies", [1652, 482], "artillery", { ech: "" });
UNIT("hq", "allies", [1556, 772], "cavalry", { ech: "" });
UNIT("md", "allies", [1600, 668], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
BANNER("meade", "George G. Meade", "us", "md", 0, { side: "east", until: T_HELD + 0.8 });
const RD = { r1: [1270, 330], r2: [1222, 440], r3: [1182, 552], r4: [1150, 662], r5: [1962, 318] };
Object.entries(RD).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
// "Hancock's corps held the centre of Cemetery Ridge": his boxes and banner pulse
["ii1", "ii2", "ii3"].forEach((id, i) => PULSE(BLK(id), T_HELD + 0.3 + i * 0.08, 1.2));
PULSE(HAN.firstElementChild, T_HELD + 0.6, 1.12);
// "But on his left, Daniel Sickles moved his whole corps forward ... to a peach orchard on the Emmitsburg Road": the salient
["iii1", "iii2", "iii3"].forEach((id, i) => PULSE(BLK(id), T_LEFT + 0.2 + i * 0.08, 1.18));
const SK = BANNER("sickles", "Daniel Sickles", "us", "iii3", T_SICK + 0.05, { side: "east" });
const SAL = { iii1: [1252, 906], iii2: [1214, 1058], iii3: [1298, 1186] };
const SALV = { iii1: [[1420, 940], [1330, 920]], iii2: [[1420, 1080], [1300, 1070]], iii3: [[1420, 1210]] };
Object.entries(SAL).forEach(([id, p], i) => march(id, [BL[id], ...SALV[id], p], T_FWD + 0.4 + i * 0.15, T_PO - T_FWD - 0.6, { trail: true, dustSize: 18, dustOp: 0.45 }));
PLACE_LABEL("Peach Orchard", [1209, 1094], T_PO + 0.6, { dx: -20, dy: 34, size: 26 });
PLACE_LABEL("Emmitsburg Road", [1318, 812], T_ER + 0.05, { dx: 0, dy: -16, size: 24, rot: -50 });
// a red battery on the ridge west of the orchard; shots in the pauses (impact boom only where it lands in the pause)
UNIT("rg1", "british", [1098, 1082], "artillery", { ech: "", t: T_ER + 0.3 });
const SHOT = (gun, g, tw, tgt, off, imp, hitId) => { const t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - g[0], tgt[1] - g[1]), m = [g[0] + (tgt[0] - g[0]) / l * 12, g[1] + (tgt[1] - g[1]) / l * 12];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  if (hitId) BW.hit(hitId, t + 0.5, { from: g, at: tgt, loss: 0.06, marks: 1, until: END + 1 }); return t; };
const TS1 = SHOT("rg1", [1098, 1082], S1, SAL.iii2, [-30, 24], true, "iii2");
// (r2: the second Peach Orchard shot at S2 is dropped: its tail masked "Longstreet's"; one battery, one shot)
// "Longstreet's corps hit that salient, and broke it": four red boxes come in from the west, stop ~40 px short; the salient is broken
const LG0 = { l1: [1112, 878], l2: [1060, 990], l3: [1098, 1262], l4: [1170, 1342] };
Object.entries(LG0).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_LONG - 0.3 + i * 0.1 }));
const LB = BANNER("longstreet", "James Longstreet", "gb", "l2", T_LONG + 0.05, { side: "sw" });
const LG1 = { l1: [1206, 902], l2: [1166, 1030], l3: [1252, 1236], l4: [1320, 1292] };
Object.entries(LG1).forEach(([id, p], i) => march(id, [LG0[id], p], T_LONG + 0.3 + i * 0.08, T_BROKE - T_LONG - 0.35, { trail: true, dustSize: 18, dustOp: 0.5 }));
BW.rout("iii1", T_BROKE + 0.15, { dir: [0.9, 0.3], n: 4, seed: 41 });
BW.rout("iii2", T_BROKE + 0.3, { dir: [0.9, 0.2], n: 4, seed: 42 });
// r2 territory (FORM 1, the kit's HATCH, taker's colour): "and broke it": red hatching over the Peach Orchard salient; at seven o'clock it
// spreads east over the Wheatfield to the ground in front of the ridge (HZ_BIG); m2e pulls it back west of Plum Run once the line holds
const HZ_PO = [[1222, 872], [1300, 872], [1336, 960], [1336, 1080], [1326, 1180], [1262, 1240], [1172, 1232], [1128, 1132], [1150, 1010], [1190, 930]];
const HZ_BIG = [[1236, 866], [1330, 858], [1440, 868], [1442, 960], [1414, 1040], [1420, 1110], [1442, 1170], [1432, 1260], [1386, 1340], [1320, 1372],
  [1220, 1330], [1150, 1250], [1120, 1130], [1150, 1010], [1200, 920]];
HATCH(HZ_PO, "british", T_BROKE + 0.35, { hold: T_SEVEN + 0.4 - (T_BROKE + 0.85) });
BW.hit("iii3", T_BROKE + 0.2, { from: LG1.l3, at: SAL.iii3, loss: 0.1, marks: 2, shaken: true, until: END + 1 });
march("iii3", [SAL.iii3, [1380, 1236], [1462, 1262]], T_BROKE + 0.9, 2.6, { trail: false, dustSize: 16, dustOp: 0.45 });
const LG2 = { l1: [1262, 908], l2: [1215, 1056], l3: [1292, 1190], l4: [1262, 1330] };
Object.entries(LG2).forEach(([id, p], i) => march(id, [LG1[id], p], T_BROKE + 1.0 + i * 0.1, 2.4, { trail: false, dustSize: 16, dustOp: 0.45 }));
// m2-5 "Hancock fed his own men into the gaps. He sent a whole division south to a wheatfield, then a brigade from his right."
PULSE(HAN.firstElementChild, T_FED + 0.3, 1.12);
march("ii3", [BL.ii3, [1470, 960], [1440, 1110], [1372, 1186]], T_DIV + 0.2, T_WF - T_DIV + 1.4, { trail: true, dustSize: 18, dustOp: 0.5 });
PLACE_LABEL("Wheatfield", [1370, 1190], T_WF + 0.05, { dx: 0, dy: 36, size: 26 });
UNIT("b1", "allies", [1528, 612], "infantry", { ech: "X", t: T_BRIG + 0.05 });
march("b1", [[1528, 612], [1560, 700], [1556, 860], [1500, 1000], [1446, 1082]], T_BRIG + 0.35, 2.4, { trail: true, dustSize: 16, dustOp: 0.45 });
// "Sickles was wounded": his box hit, his banner dips and fades
BW.hit("iii3", T_WOUND + 0.05, { from: LG2.l3, at: [1462, 1262], loss: 0.08, marks: 1, shaken: true, until: END + 1 });
BW.dip(SK, T_WOUND + 0.15); SFX("hit", T_WOUND + 0.1);
tl.to(SK, { autoAlpha: 0, duration: 0.6 }, T_WOUND + 1.6);
// "and Meade put Hancock in charge of that end of the line as well": Hancock rides south, the southern boxes pulse
march("hq", [[1556, 772], [1566, 860], [1548, 940]], T_END + 0.1, 1.8, { trail: false, dustSize: 12, dustOp: 0.4 });
PULSE(HAN.firstElementChild, T_END + 1.9, 1.12);
["ii3", "b1", "iii3"].forEach((id, i) => PULSE(BLK(id), T_END + 2.1 + i * 0.08, 1.15));
// the red line settles: Longstreet's left box shifts south off the Emmitsburg Road (the Alabamians come in north of it)
march("l1", [LG2.l1, [1232, 1000], [1198, 1150]], T_SEVEN - 0.6, 2.4, { trail: false, dustSize: 14, dustOp: 0.4 });
// the division is driven out of the Wheatfield before seven (back east toward the ridge); the red hatching spreads over the lost ground
march("ii3", [[1372, 1186], [1430, 1170], [1480, 1150]], T_SEVEN - 1.6, 1.8, { trail: false, dustSize: 14, dustOp: 0.4 });
HATCH(HZ_BIG, "british", T_SEVEN + 0.4, { hold: END + 2 });
// "By about seven o'clock, there was a hole in the line on Cemetery Ridge": focus on the empty ridge
focus([1468, 900], 95, T_HOLE + 0.3, T_ALA + 0.8);
// "and an Alabama brigade was coming for it, across a creek called Plum Run": three larger red boxes from the Emmitsburg Road toward the hole
const WL0 = { w1: [1300, 848], w2: [1286, 914], w3: [1306, 980] }, WL1 = { w1: [1338, 878], w2: [1330, 936], w3: [1348, 996] };
Object.entries(WL0).forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "", t: T_ALA + 0.1 + i * 0.1 }); gsap.set(BLK(id), { scale: 1.18 }); });
Object.entries(WL1).forEach(([id, p], i) => march(id, [WL0[id], p], T_ALA + 0.8 + i * 0.1, END - T_ALA - 1.2, { trail: true, dustSize: 18, dustOp: 0.5 }));
arw({ pts: [[1350, 936], [1400, 926], [1440, 912]], side: "rome", t: T_ALA + 0.9, dur: 1.0, width: AW(1.75, 9) });
RIVER("plum_run", "Plum Run", T_PLUM + 0.05, { near: [1398, 960], side: "below" });
// THE ARMIES: names update once Sickles and Longstreet are on the map
BW.legend(T_LONG + 1.6, END + 1, ARMIES);
if (GD.var.audit) LABEL_AUDIT([2, 8, 12, 16, 20, 25, 30, 35, 40], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.4, cwind: [-16, -5],
  capBoxes: [BW.capBox("target", [1170, 1010, 1340, 1240], TS1 + 0.4, END + 1)] }) });
}
