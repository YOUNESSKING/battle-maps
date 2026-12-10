// M3B (m3-2, m3-3), Custer #23, MOVE 3 THE LAST ROAD: Appomattox Station, 8 April 1865. The trains, the race, the 4 PM charge, Walker's guns,
// the night fight by moonlight. Style W borrow look (LOCK v2 = r22), smoke preset "cannon" (no volleys).
// Build (from custer/): python3 kit/build_scene.py m3b appo m3-2 m3-3 --borrow ; python3 tools/flag_dates.py m3b (US 35-star)
// Map `appo` (z14). Map px: Appomattox Station depot 1240,1013 (small painted depot, no baked name); Appomattox Court House 1603,655 (painted
//   village, no baked name); baked `southside` rail W -> (1008,882) -> (1140,976) -> the station -> (1367,1068) -> (1471,1235) -> SE; `stationrd`
//   station -> N to the `stage` road (1325,747); `stage` road W -> (1290,741) -> the Court House -> NE; `legrand` station -> SE.
// Walker's artillery park: GEO.json `appo/walker_artillery_park_approx` (1132,1023, W of the station) is marked UNVERIFIED / loose; the scene brief
//   puts the park NE/E of the station (the places.py keep-clear ground 37.365,-78.815 lies NE): drawn here as a semicircle on the open ground
//   NE of the station by the station road (1316-1420 x 800-906), facing the station.
// FACTS (FACT_NOTES move 3): scouts reported trains, 4 found, 3 captured, 1 escaped; Custer 25; attack ~4 PM; former railroad men drove the
//   captured engines off; Walker's reserve artillery park beside the station, ~25 guns; repeated charges, the line broke ~9 PM in bright
//   moonlight (the moon ~2 days short of full: no moon drawn, a lighter night grade only); nearly 1,000 prisoners; well over a hundred wagons.
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   m3-2 frame 0: the plaque 6 APRIL; the empty station. "eighth of April": plaque 8 APRIL 1865. "Custer's scouts": a small blue box rides up
//   from the south; "four trains": four red supply boxes (the trains) on the rail west of the depot; "Appomattox Station": label. "Custer was
//   twenty-five": his division (4 cavalry boxes) south of the station, his banner + AGE 25. "If Lee got there first": camera back; a red column on
//   the stage road far to the east by the Court House marches west (thin red arrow); "If Custer got there first": the blue division moves north
//   (thin blue arrow); "Late in the afternoon": watch 4 PM, camera in; "charged into the station": the boxes charge (dust); "captured three of the
//   trains": one by one grey, the fourth runs off west; "climbed into the engines and drove them off": the three captured trains roll east.
//   m3-3 "But there was a surprise": Walker's red gun boxes drop in NE of the station (tag WALKER'S ARTILLERY on "reserve artillery"); "opened
//   fire": two cannon shots in the pauses (35.62-36.21, 38.32-38.71) at the blue boxes; "kept attacking, charge after charge, into the dark":
//   three blue charges go in and recoil (one per beat); "into the dark": night (start value set); "nine at night": watch 9 PM; "bright
//   moonlight": a lighter night grade; "the Confederate line broke": the final charge, two guns rout, the rest grey (captured); "took the guns,
//   nearly a thousand prisoners": card ~25 GUNS · ~1,000 PRISONERS (second part on its words; THE ARMIES steps out).
// Voice pauses (scene s): 0.94-1.31, 6.32-6.96, 8.22-8.83, 10.99-11.56, 12.95-13.20, 13.91-14.66, 15.90-16.13, 18.19-18.56, 21.29-22.01,
//   26.91-27.64, 28.91-29.39, 32.71-32.89, 33.16-33.31, 35.62-36.21, 38.32-38.71, 42.34-42.96, 45.30-45.68, 47.17-47.76, 51.13-51.31, 53.22-.
{
const P2 = "m3-2", P3 = "m3-3";
const T_8 = at(P2, "eighth of April"), T_SCOUT = at(P2, "Custer's scouts"), T_4TR = Math.max(at(P2, "four trains"), 2.2), T_STA = Math.max(at(P2, "Appomattox Station"), 4.9),
  T_25 = at(P2, "Custer was twenty-five"), T_LEE = Math.max(at(P2, "If Lee got there first"), 8.85), T_EAT = at(P2, "his army would eat"),
  T_CUS = Math.max(at(P2, "If Custer got there first"), 11.56), T_STARVE = Math.max(at(P2, "it would starve"), 13.2), T_LATE = Math.max(at(P2, "Late in the afternoon"), 14.66),
  T_CHG = Math.max(at(P2, "his division charged"), 16.13), T_CAP = Math.max(at(P2, "captured three of the trains"), 18.9), T_AWAY = at(P2, "before they could get away"),
  T_TROOP = Math.max(at(P2, "Troopers who had worked"), 22.0), T_ENG = at(P2, "climbed into the engines"), T_DROVE = at(P2, "drove them off");
const T_SURP = Math.max(at(P3, "But there was a surprise"), 27.64), T_BESIDE = at(P3, "Right beside the station"), T_RES = at(P3, "reserve artillery"),
  T_25G = at(P3, "about twenty-five guns"), T_OPEN = at(P3, "and they opened fire"), T_INST = at(P3, "Instead of waiting"), T_KEPT = Math.max(at(P3, "Custer kept attacking"), 38.72),
  T_CAC = at(P3, "charge after charge"), T_DARK = at(P3, "into the dark"), T_NINE = Math.max(at(P3, "At about nine at night"), 42.96), T_MOON = at(P3, "bright moonlight"),
  T_BROKE = Math.max(at(P3, "the Confederate line broke"), 45.68), T_TOOK = Math.max(at(P3, "Custer's men took the guns"), 47.76), T_1000 = at(P3, "nearly a thousand prisoners"),
  T_WAG = at(P3, "well over a hundred wagons");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
camera([[0, 1220, 1010, 1.6], [T_25, 1224, 1020, 1.6], [T_LEE + 0.9, 1420, 860, 1.05, "power2.inOut"], [T_STARVE + 0.2, 1410, 870, 1.08],
  [T_LATE + 1.2, 1210, 1010, 1.75, "power2.inOut"], [T_TROOP, 1220, 1012, 1.78],
  // fix r1 (critic A 11): one slow continuous move from the trains to the park across the m3-2 / m3-3 join (was a 2 s swing at 27.6 s)
  [T_SURP + 1.8, 1300, 946, 1.56, "sine.inOut"],
  [T_OPEN, 1302, 944, 1.6], [T_KEPT, 1306, 940, 1.6], [T_NINE, 1300, 940, 1.72], [T_TOOK, 1320, 920, 1.72], [END, 1324, 916, 1.74]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const RAIL = GD.bake.rails.find((r) => r.id === "southside").path;
BW.dateNow("6 APRIL 1865");
BW.date("8 APRIL 1865", T_8 + 0.3); SFX("tick", T_8 + 0.4);
BW.time(T_LATE + 0.05, { hands: "16:00", header: "8 APRIL 1865" }); SFX("tick", T_LATE + 0.15);
BW.time(T_NINE + 0.05, { hands: "21:00", header: "8 APRIL 1865" }); SFX("tick", T_NINE + 0.15);
const ARMIES = [{ name: "Union", sub: "Custer's division", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(T_25 + 0.8, T_TOOK - 0.3, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Custer's scouts found four trains of supplies ... at Appomattox Station": a scout box rides up from the south; the four trains on the rail
UNIT("sc", "allies", [1236, 1150], "cavalry", { ech: "", t: T_SCOUT + 0.05 });
march("sc", [[1236, 1150], [1226, 1090]], T_SCOUT + 0.3, 1.8, { trail: false, dustSize: 16, dustOp: 0.35 });
const TR = { t1: [1196, 1000], t2: [1152, 986], t3: [1116, 950], t4: [1084, 910] };
Object.entries(TR).forEach(([id, p], i) => UNIT(id, "british", p, "supply", { ech: "", t: T_4TR + 0.05 + i * 0.15 }));
PLACE_LABEL("Appomattox Station", [1240, 1013], T_STA + 0.05, { dx: 150, dy: -14, size: 24 });
// "Custer was twenty-five": his division south of the station, his banner + AGE 25
const DV = { c1: [1236, 1110], c2: [1172, 1120], c3: [1300, 1124], c4: [1236, 1166] };
Object.entries(DV).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: T_25 - 0.3 + i * 0.1 }));
hideU(["sc"], T_25 - 0.1);
const CUS = BANNER("custer", "George A. Custer", "us", "c1", T_25 + 0.05, { side: "sw" });
wstampL("AGE 25", 1352, 1100, T_25 + 0.5, null, null, 24);
// "If Lee got there first, his army would eat": a red column on the stage road far to the east (by the Court House) marches west
const STAGE = GD.bake.roads.find((r) => r.id === "stage").paths[0];
const RC = { r1: [[1720, 540], [1652, 612], [1560, 670], [1500, 700]], r2: [[1756, 500], [1700, 562], [1636, 630], [1560, 670]], r3: [[1786, 460], [1736, 520], [1690, 572], [1640, 625]] };
Object.entries(RC).forEach(([id, pts], i) => { UNIT(id, "british", pts[0], "infantry", { ech: "XX", t: T_LEE + 0.6 + i * 0.12 });
  march(id, pts, T_EAT, T_LATE - T_EAT, { trail: false, dustSize: 20, dustOp: 0.35, n: 30 }); });
arw({ pts: [[1640, 625], [1540, 680], [1420, 722], [1330, 742], [1310, 820], [1290, 900]], side: "rome", t: T_EAT + 0.1, dur: 2.0, width: AW(1.05, 9) });
// "If Custer got there first, it would starve": the blue division moves north (thin blue arrow)
Object.entries(DV).forEach(([id, p], i) => march(id, [p, [p[0], p[1] - 24]], T_CUS + 0.1 + i * 0.08, 1.8, { trail: false, dustSize: 18, dustOp: 0.35 }));
arw({ pts: [[1236, 1130], [1238, 1080], [1240, 1040]], side: "carth", t: T_CUS + 0.15, dur: 1.0, width: AW(1.05, 9) });
hideU(["r1", "r2", "r3"], T_LATE + 1.4);
// "Late in the afternoon, his division charged into the station": the boxes charge (dust)
const AT = { c1: [1236, 1052], c2: [1166, 1032], c3: [1296, 1046], c4: [1112, 1000] };
Object.entries(AT).forEach(([id, p], i) => march(id, [[DV[id][0], DV[id][1] - 24], p], T_CHG + 0.1 + i * 0.12, T_CAP - T_CHG + 0.2, { trail: false, dustSize: 26, dustOp: 0.55 }));
// "and captured three of the trains before they could get away": grey one by one; the fourth runs off west along the rail
["t1", "t2", "t3"].forEach((id, i) => { BW.captured(id, T_CAP + 0.7 + i * 0.55); PULSE(BLK(id), T_CAP + 0.7 + i * 0.55, 1.15); });
{ const W = RAIL.filter((p) => p[0] < 1084 && p[0] > 600).reverse(); march("t4", [TR.t4, ...W], T_CAP + 0.4, 3.6, { trail: false, dustSize: 14, dustOp: 0.3 }); hideU(["t4"], T_CAP + 3.6); }
// "Troopers who had worked on railroads ... climbed into the engines and drove them off": the boxes pulse, the three trains roll east
["c1", "c2", "c4"].forEach((id, i) => PULSE(BLK(id), T_ENG + 0.1 + i * 0.12, 1.15));
{ const E = (x0, x1) => RAIL.filter((p) => p[0] > x0 && p[0] < x1);
  // fix r2 (critic A 5): the three trains roll on east along the rail and out of the bottom of the frame (y > ~1300 at this camera) before
  // they are hidden, so "drove them off" is shown to its end (no pop); the hide is a 0.6 s fade once they are off screen
  march("t1", [TR.t1, ...E(1196, 1570)], T_DROVE - 1.3, 5.0, { trail: false, dust: false, n: 40 });
  march("t2", [TR.t2, ...E(1152, 1570)], T_DROVE - 1.15, 5.0, { trail: false, dust: false, n: 40 });
  march("t3", [TR.t3, ...E(1116, 1570)], T_DROVE - 1.0, 5.0, { trail: false, dust: false, n: 40 }); }
["t1", "t2", "t3"].forEach((id) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_DROVE + 4.1));
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-3 "But there was a surprise": Walker's guns (a semicircle NE of the station by the station road, facing it)
// fix r1 (critics A R6 / B F7): 8 gun boxes (the script's "about twenty-five guns") in an arc (centre 1440,790, r 130) facing south-west to the
// station; the label reads the spoken words, LEE'S RESERVE ARTILLERY, on "reserve artillery", below the arc, clear of every box
const G = Object.fromEntries([60, 80, 100, 120, 140, 160, 180, 200].map((a, i) => ["g" + (i + 1), [Math.round(1440 + 130 * Math.cos(a * Math.PI / 180)), Math.round(790 + 130 * Math.sin(a * Math.PI / 180))]]));
Object.entries(G).forEach(([id, p], i) => UNIT(id, "british", p, "artillery", { ech: "", t: T_SURP + 0.15 + i * 0.09 }));
PLACE_LABEL("LEE'S RESERVE ARTILLERY", [1440, 964], T_RES + 0.05, { dx: 0, dy: 0, size: 30 });
focus([1400, 868], 110, T_BESIDE + 0.1, T_OPEN - 0.2);
// the blue boxes regroup north of the station, facing the guns
const BF = { c1: [1250, 1060], c2: [1196, 1046], c3: [1310, 1040], c4: [1150, 1016] };
Object.entries(BF).forEach(([id, p], i) => B.move(id, T_SURP + 0.5 + i * 0.1, 1.2, ...p));
// "and they opened fire": two shots in the voice pauses, impacts at the blue boxes
// audit: imp = false drops the impact boom when it would land on a spoken word
const SHOT = (gun, tw, tgtId, off, imp = true) => { const g = G[gun], t = Math.ceil(tw * 30 - 1e-6) / 30, tgt = BF[tgtId], l = Math.hypot(tgt[0] - g[0], tgt[1] - g[1]), m = [g[0] + (tgt[0] - g[0]) / l * 12, g[1] + (tgt[1] - g[1]) / l * 12];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  BW.hit(tgtId, t + 0.5, { from: g, at: tgt, loss: 0.08, marks: 2, until: T_TOOK }); return t; };
const TS1 = SHOT("g4", 35.66, "c3", [26, 18]);
const TS2 = SHOT("g5", 38.36, "c1", [-28, 16], false);   // impact 38.87 would land on "Instead" (pause 38.32-38.71): no impact SFX
// "Custer kept attacking, charge after charge, into the dark": three charges go in and recoil, one per beat
const CHG = (id, t, to) => { const p = BF[id]; march(id, [p, to], t, 0.7, { trail: false, dustSize: 26, dustOp: 0.55 });
  BW.hit(id, t + 0.75, { from: [1340, 870], at: to, loss: 0.05, marks: 1, until: T_TOOK });
  march(id, [to, p], t + 0.95, 0.9, { trail: false, dustSize: 18, dustOp: 0.35 }); };
CHG("c3", T_KEPT + 0.05, [1356, 968]);
CHG("c1", T_CAC + 0.05, [1290, 952]);
CHG("c2", T_DARK - 0.1, [1256, 900]);
// "into the dark": night (start value set: no black snap); "bright moonlight": a lighter night grade (confirmed; no moon drawn)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", T_DARK + 0.1, 2.0, 0.7);
LIGHT0("night", T_MOON + 0.1, 1.6, 0.42); NIGHT_DIM(T_MOON + 0.1, 0.88, 1.6);
// "the Confederate line broke": the final charge onto the guns, two guns rout, the rest are taken
const FIN = { c3: [1372, 940], c1: [1330, 924], c2: [1286, 866], c4: [1278, 806] };
Object.entries(FIN).forEach(([id, to], i) => march(id, [BF[id], to], T_MOON + 0.3 + i * 0.1, T_BROKE - T_MOON + 0.1, { trail: false, dustSize: 26, dustOp: 0.5 }));
BW.rout("g1", T_BROKE + 0.15, { dir: [1, -0.4], n: 4, seed: 51 }); BW.rout("g8", T_BROKE + 0.3, { dir: [0.6, -1], n: 4, seed: 52 });
["g2", "g3", "g4", "g5", "g6", "g7"].forEach((id, i) => { BW.hit(id, T_BROKE + 0.05 + i * 0.08, { from: FIN.c1, at: G[id], loss: 0.06, marks: 1, until: END + 1 }); BW.captured(id, T_TOOK + 0.1 + i * 0.1); });
SFX("hit", T_TOOK + 0.3);
// "took the guns, nearly a thousand prisoners": the card, the second part on its words (THE ARMIES steps out)
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:56px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap">ABOUT 25 GUNS<span class="wp" style="color:#c9b48a"> &#183; NEARLY 1,000 PRISONERS</span></div>`, "", 850, T_TOOK + 0.35, END - 0.6);   // fix r2 (critic A 4): lower third, clear of the park and the banner   // audit: fully gone before the cut (m3c opens without it)
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)";
  const w = GC.querySelector(".wp"); gsap.set(w, { autoAlpha: 0 }); tl.to(w, { autoAlpha: 1, duration: 0.35 }, T_1000 + 0.05); SFX("tick", T_1000 + 0.1); }
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 50], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
// fix r1 (critic A R6, coordinator): the lock rule, K = 1 / the camera scale at the shots (the camera holds 1.6 from "opened fire" through
// both shots); no size tuning; the cloud drifts to the muzzle (south-west) side
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.6, cwind: [-12, 12],
  capBoxes: [BW.capBox("target", [1180, 990, 1360, 1090], TS1 + 0.4, TS2 + 4.0)] }) });
}
