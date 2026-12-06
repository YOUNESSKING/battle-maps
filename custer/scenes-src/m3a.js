// M3A (m3-1), Custer #23, MOVE 3 THE LAST ROAD: Petersburg breaks, Richmond falls, Lee's march west, Amelia, the race, Sailor's Creek.
// Style W borrow look (LOCK v2 = r22), content only, no gunfire (no smoke preset).
// Build (from custer/): python3 kit/build_scene.py m3a east m3-1 m3-1 --borrow ; python3 tools/flag_dates.py m3a (US 35-star)
// Map `east` (z9). Map px: Petersburg 1622,1420 (painted town, no baked name); Richmond 1610,1278 (painted town art ~1585-1640 x 1215-1270, baked
//   name "Richmond" 1305-1585 x 1256-1308); Amelia Court House 1411,1368 (on the baked `retreat` road and the `danville` rail, no town art);
//   Sailor's Creek 1319,1385; Farmville 1261,1386 (painted town); Appomattox (Station) 1103,1363 (painted town); Lynchburg 988,1335 (painted town).
//   Baked `retreat` road Petersburg -> Amelia -> Sailor's Creek -> Farmville -> Appomattox -> Lynchburg; `southside` rail Petersburg -> Burkeville
//   (1330,1438) -> Farmville -> Appomattox -> Lynchburg; `danville` rail Richmond -> Amelia -> Burkeville -> south (North Carolina, off the map).
//   The baked "Washington" name (1383-1712 x 606-660) is far north of every frame here.
// FACTS (FACT_NOTES move 3): Petersburg lines broke 2 Apr 1865 after ~9.5 months; Richmond fell the next day; Lee's plan: west to the rations on
//   the railroad, then south to Johnston in North Carolina; Amelia Court House: the rations were not there, a day lost foraging; Sheridan's cavalry
//   raced west on the roads to the south; Sailor's Creek 6 Apr: about a fifth of Lee's army cut off, most captured.
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   frame 0: title card MOVE 3 / THE LAST ROAD alone; the red lines round Richmond + Petersburg, the blue lines facing them. "eighteen sixty-five":
//   plaque 2 APRIL 1865. "Lee's lines at Petersburg broke": the blue boxes push in (dust), the red Petersburg boxes are hit and pull out west;
//   "Richmond fell": the Richmond box leaves south-west along the Danville railroad, FORM 1 blue hatching over both cities (ground changes hands).
//   "Lee's plan": his banner on the column head; "march west": the column on the baked retreat road + a thin red arrow west; "food waiting ... on
//   the railroad": two red supply boxes (the trains) on the South Side Railroad in the west + an ink trace on the rail; "North Carolina": a thin red
//   arrow south down the Danville railroad off the map + label. "In other words": focus light on the trains, they pulse on "those supplies" /
//   "go on". "At Amelia Court House": label, the column arrives; "the food Lee expected was not there": an empty supply mark + a red X on the
//   rail; "lost a whole day searching": the column halts and spreads out; "Sheridan's cavalry": three blue cavalry boxes race west on the south
//   side (Sheridan's banner, Custer's banner on the lead box), the column marches on; "sixth of April": plaque 6 APRIL 1865, camera in on
//   Sailor's Creek (label on its words); "cut off": the blue boxes ride north into the column's rear boxes (hit); "most of it captured": grey.
// Voice pauses (scene s): 1.14-1.45, 2.76-3.18, 7.24-7.65, 9.29-10.08, 12.07-12.53, 15.43-15.86, 19.76-20.16, 23.39-23.62, 24.65-25.34,
//   26.66-26.92, 28.98-29.39, 32.35-33.07, 36.93-37.54, 39.65-40.04, 42.53-42.87, 44.07-.
{
const P = "m3-1";
const T_1865 = at(P, "eighteen sixty-five"), T_2APR = at(P, "second of April"), T_PETE = Math.max(at(P, "Petersburg"), 3.25), T_LINES = Math.max(at(P, "Lee's lines at Petersburg"), 3.2), T_BROKE = at(P, "broke after a siege"),
  T_RF = Math.max(at(P, "Richmond fell"), 8.4), T_PLAN = at(P, "Lee's plan"), T_WEST = at(P, "march west"), T_FOOD = Math.max(at(P, "pick up food"), 12.5),
  T_RAIL = at(P, "on the railroad"), T_SLIP = Math.max(at(P, "and then slip south"), 15.9), T_NC = at(P, "North Carolina"), T_OW = at(P, "In other words"),
  T_SUPP = at(P, "reached those supplies"), T_GOON = Math.max(at(P, "the war could go on"), 23.6), T_AMELIA = at(P, "At Amelia Court House"),
  T_NOT = Math.max(at(P, "was not there"), 28.2), T_LOST = Math.max(at(P, "lost a whole day"), 29.7), T_SHER = at(P, "Sheridan's cavalry"),
  T_SOUTH = at(P, "on a road to the south"), T_6 = at(P, "sixth of April"), T_SC = at(P, "at Sailor's Creek"), T_CUT = at(P, "was cut off"),
  T_CAPT = at(P, "most of it captured");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 1520, 1300, 1.45], [T_BROKE, 1520, 1300, 1.47], [T_PLAN - 0.2, 1500, 1300, 1.5], [T_SLIP, 1320, 1320, 1.7, "power2.inOut"],
  [T_OW + 0.2, 1300, 1320, 1.72], [T_GOON + 0.4, 1300, 1320, 1.74], [T_AMELIA + 0.6, 1400, 1330, 1.95, "power2.inOut"], [T_SHER, 1404, 1330, 2.0],
  [T_SOUTH + 0.8, 1380, 1340, 1.95], [T_6 + 0.2, 1370, 1350, 1.95], [T_SC + 0.8, 1330, 1360, 2.25, "power2.inOut"], [END, 1326, 1360, 2.3]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// the baked retreat road (Petersburg -> west) as an arc-length path: SUB(d0, d1) = the road between two distances from Petersburg
const ROAD = GD.bake.roads.find((r) => r.id === "retreat").paths[0];
const CUM = ROAD.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - ROAD[i - 1][0], p[1] - ROAD[i - 1][1]) : 0), a), []);
const PT = (d) => { for (let i = 1; i < ROAD.length; i++) if (CUM[i] >= d) { const k = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [ROAD[i - 1][0] + (ROAD[i][0] - ROAD[i - 1][0]) * k, ROAD[i - 1][1] + (ROAD[i][1] - ROAD[i - 1][1]) * k]; } return ROAD[ROAD.length - 1].slice(); };
const SUB = (d0, d1) => [PT(d0), ...ROAD.filter((p, i) => CUM[i] > d0 && CUM[i] < d1), PT(d1)];
const DAM = (() => { let b = 0, bd = 1e9; ROAD.forEach((p, i) => { const d = Math.hypot(p[0] - 1411, p[1] - 1368); if (d < bd) { bd = d; b = i; } }); return CUM[b]; })();   // Amelia on the road
const DSC = (() => { let b = 0, bd = 1e9; ROAD.forEach((p, i) => { const d = Math.hypot(p[0] - 1319, p[1] - 1386); if (d < bd) { bd = d; b = i; } }); return CUM[b]; })();   // Sailor's Creek
// ---------------------------------------------------------------------------------------------------------------------------------
// title card alone on the opening words; the plaque on the year (the day and the year are spoken together)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE LAST ROAD</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_LINES - 0.35 });
// fix r1 (critic A R5): frame 0 continues m2c's last plaque (APRIL 1865, rolled on "By the spring"); the day rolls on "second of April"
BW.dateNow("APRIL 1865");
BW.date("2 APRIL 1865", T_2APR + 0.3); SFX("tick", T_2APR + 0.4);
BW.date("6 APRIL 1865", T_6 + 0.05); SFX("tick", T_6 + 0.15);
BW.legend(T_LINES + 0.6, END + 1, [{ name: "Union", sub: "Grant's armies + Sheridan", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: the siege lines. Red: Richmond's lines (east of the town) and round Petersburg; blue facing them (east and south)
const RL = { rA: [1668, 1300], rB: [1590, 1462], rC: [1648, 1468] };
Object.entries(RL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
const BL = { bA: [1730, 1318], bB: [1700, 1520], bC: [1630, 1530], bD: [1560, 1515] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
// "Lee's lines at Petersburg broke": the blue boxes push in (dust), the Petersburg boxes are hit and pull out west onto the road
march("bB", [BL.bB, [1680, 1490]], T_BROKE + 0.1, 1.6, { trail: false, dustSize: 20, dustOp: 0.45 });
march("bC", [BL.bC, [1628, 1500]], T_BROKE + 0.2, 1.6, { trail: false, dustSize: 20, dustOp: 0.45 });
march("bD", [BL.bD, [1566, 1488]], T_BROKE + 0.3, 1.6, { trail: false, dustSize: 20, dustOp: 0.45 });
BW.hit("rC", T_BROKE + 1.0, { from: [1640, 1505], at: RL.rC, loss: 0.12, marks: 2, shaken: true, until: T_SLIP });
BW.hit("rB", T_BROKE + 1.15, { from: [1580, 1495], at: RL.rB, loss: 0.1, marks: 2, until: T_SLIP });
// the column (head k1 = rB, k2 = rC, k3 from Petersburg): onto the retreat road, then west
const D1 = 124, GAP = 44;
march("rB", [RL.rB, [1572, 1440], PT(D1)], T_BROKE + 1.6, 2.0, { trail: false, dustSize: 18, dustOp: 0.35 });
march("rC", [RL.rC, [1606, 1436], PT(D1 - GAP)], T_BROKE + 1.8, 2.0, { trail: false, dustSize: 18, dustOp: 0.35 });
// fix r1 (critic A 9): PETERSBURG carved on its word, between the baked "Richmond" (y <= 1308) and the Petersburg boxes (y >= 1450)
PLACE_LABEL("Petersburg", [1622, 1420], T_PETE + 0.05, { dx: 0, dy: -36, size: 30 });
// "Richmond fell": the Richmond box leaves south-west along the Danville railroad (to join at Amelia); blue hatching over both cities
march("rA", [RL.rA, [1640, 1326], [1580, 1344], [1510, 1352], [1452, 1352]], T_RF + 0.2, 3.2, { trail: false, dustSize: 16, dustOp: 0.3 });
march("bA", [BL.bA, [1690, 1300]], T_RF + 0.1, 1.4, { trail: false, dustSize: 18, dustOp: 0.4 });
HATCH([[[1592, 1196], [1690, 1186], [1728, 1260], [1718, 1400], [1700, 1480], [1640, 1500], [1596, 1470], [1600, 1420], [1640, 1330], [1600, 1300]]], "allies", T_RF + 0.15);
SFX("hit", T_RF + 0.3);
// "Lee's plan was to march west": his banner on the column head; the column marches west on the retreat road; a thin red arrow west
const LEE = BANNER("lee", "Robert E. Lee", "gb", "rB", T_PLAN + 0.05, { side: [-230, 70] });
UNIT("k3", "british", PT(D1 - 2 * GAP + 14), "infantry", { ech: "XX", t: T_PLAN + 0.3 });
const TA = T_AMELIA + 0.6;   // the head reaches Amelia on its words
march("rB", SUB(D1, DAM), T_WEST + 0.2, TA - T_WEST - 0.2, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
march("rC", SUB(D1 - GAP, DAM - GAP), T_WEST + 0.3, TA - T_WEST - 0.3, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
march("k3", SUB(D1 - 2 * GAP + 14, DAM - 2 * GAP), T_WEST + 0.6, TA - T_WEST - 0.6, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
arw({ pts: SUB(DAM - 40, DSC + 300).filter((p, i, a) => i % 2 === 0 || i === a.length - 1), side: "rome", t: T_WEST + 0.1, dur: 1.6, width: AW(1.55, 9) });
hideU(["bA", "bB", "bC", "bD"], T_SLIP + 0.5);
// "pick up food waiting for his army on the railroad": the trains on the South Side Railroad in the west (red supply boxes) + an ink trace on the rail
const SS = GD.bake.rails.find((r) => r.id === "southside").path;
const TR = { t1: [1150, 1404], t2: [1200, 1396] };
Object.entries(TR).forEach(([id, p], i) => UNIT(id, "british", p, "supply", { ech: "", t: T_FOOD + 0.1 + i * 0.15 }));
inkTrace([[1300, 1418], [1261, 1386], [1155, 1404], [1103, 1363]], T_RAIL + 0.05, T_SLIP + 1.2, 2.6);
// "and then slip south to join the Confederate army in North Carolina": a thin red arrow south down the Danville railroad, off the map
arw({ pts: [[1330, 1440], [1240, 1495], [1150, 1552], [1080, 1606]], side: "rome", t: T_NC - 0.2, dur: 1.2, width: AW(1.7, 9) });
PLACE_LABEL("&#9660; North Carolina", [1150, 1580], T_NC + 0.1, { dx: 120, dy: -6, size: 24 });
// "In other words": the light on the trains; they pulse on "those supplies" and "go on"
focus([1176, 1398], 70, T_OW + 0.1, T_AMELIA - 0.2);
["t1", "t2"].forEach((id, i) => { PULSE(BLK(id), T_SUPP + 0.6 + i * 0.12, 1.25); PULSE(BLK(id), T_GOON + 0.2 + i * 0.12, 1.2); });
// "At Amelia Court House": label; "the food Lee expected was not there": an empty supply mark on the rail + a red X
PLACE_LABEL("Amelia Court House", [1411, 1368], T_AMELIA + 0.05, { dx: 40, dy: 40, size: 30 });
UNIT("ea", "british", [1390, 1420], "supply", { ech: "", t: T_AMELIA + 0.9 });
gsap.set(BLK("ea"), { opacity: 0.55, filter: "saturate(0.3)" });
pinS(GG.pin(`<svg width="46" height="46" viewBox="-23 -23 46 46" style="display:block;overflow:visible"><path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#1a1410" stroke-width="10" stroke-linecap="round"/>
  <path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="#d3242b" stroke-width="6" stroke-linecap="round"/></svg>`, 1390, 1420, { t: T_NOT + 0.1, until: T_SHER - 0.3 }));
SFX("hit", T_NOT + 0.25);
hideU(["ea"], T_SHER - 0.3);
hideU(["t1", "t2"], T_SHER - 0.3);   // audit: the railroad trains step out once Amelia is passed (Lee's banner rides over their spot at ~40 s)
// "lost a whole day searching for something to eat": the column halts at Amelia and spreads out (foraging), then closes up again
const AM = { rB: PT(DAM), rC: PT(DAM - GAP), k3: PT(DAM - 2 * GAP) };
B.move("rC", T_LOST + 0.1, 1.4, AM.rC[0] + 6, AM.rC[1] + 34); B.move("k3", T_LOST + 0.3, 1.4, AM.k3[0] + 10, AM.k3[1] + 36);
B.move("rC", T_SHER - 1.0, 0.9, ...AM.rC); B.move("k3", T_SHER - 0.9, 0.9, ...AM.k3);
march("rA", [[1452, 1352], [1470, 1356]], T_AMELIA + 0.3, 1.0, { dust: false, trail: false });   // the Richmond troops wait east of the town
B.move("rA", T_LOST + 0.2, 1.2, 1478, 1360);
// "Sheridan's cavalry raced west beside them, on a road to the south": three blue cavalry boxes race west on the south side (along the rail)
const CAVP = [[1560, 1496], [1500, 1470], [1440, 1458], [1380, 1452], [1336, 1446]];
const CV = { u1: 0, u2: 46, u3: 92 };
Object.entries(CV).forEach(([id, off], i) => UNIT(id, "allies", [CAVP[0][0] + off, CAVP[0][1] + off * 0.25], "cavalry", { ech: "XX", t: T_SHER + 0.05 + i * 0.12 }));
const SHB = BANNER("sheridan", "Philip Sheridan", "us", "u3", T_SHER + 0.2, { side: "se", until: T_6 + 0.4 });
const CUB = BANNER("custer", "George A. Custer", "us", "u1", T_SOUTH + 0.1, { side: "sw" });
const CEND = { u1: [1336, 1446], u2: [1380, 1452], u3: [1424, 1458] };
Object.entries(CV).forEach(([id, off], i) => march(id, [[CAVP[0][0] + off, CAVP[0][1] + off * 0.25], ...CAVP.slice(1).filter((p) => p[0] > CEND[id][0]), CEND[id]],
  T_SHER + 0.4 + i * 0.15, T_6 - T_SHER - 0.2, { trail: false, dustSize: 20, dustOp: 0.45, n: 40 }));
arw({ pts: [[1580, 1520], [1500, 1494], [1420, 1482], [1340, 1474]], side: "carth", t: T_SHER + 0.3, dur: 2.2, width: AW(1.95, 9) });
// the column marches on west: the head and the second box past Sailor's Creek toward Farmville; the rear (k3 + the Richmond box) falls behind
march("rB", SUB(DAM, DSC + 110), T_SHER + 0.2, T_CUT - T_SHER, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
march("rC", SUB(DAM - GAP, DSC + 60), T_SHER + 0.3, T_CUT - T_SHER, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
march("k3", SUB(DAM - 2 * GAP, DSC + 4), T_SHER + 0.5, T_SC - T_SHER + 0.6, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
march("rA", [[1478, 1360], [1440, 1370], PT(DAM - 20), PT(DSC + 50 - 92)], T_SHER + 0.8, T_SC - T_SHER + 0.4, { trail: false, dustSize: 18, dustOp: 0.35, n: 40 });
// "at Sailor's Creek": label; "was cut off": the blue boxes ride north into the rear boxes (hit); "most of it captured": grey
PLACE_LABEL("Sailor's Creek", [1319, 1386], T_SC + 0.05, { dx: 0, dy: -76, size: 24 });
const KC = PT(DSC + 4), RC = PT(DSC - 42);
march("u1", [CEND.u1, [KC[0] + 6, KC[1] + 40]], T_CUT - 0.5, 1.2, { trail: false, dustSize: 22, dustOp: 0.5 });
march("u2", [CEND.u2, [RC[0] + 4, RC[1] + 40]], T_CUT - 0.4, 1.2, { trail: false, dustSize: 22, dustOp: 0.5 });
march("u3", [CEND.u3, [RC[0] + 50, RC[1] + 10]], T_CUT - 0.3, 1.3, { trail: false, dustSize: 22, dustOp: 0.5 });
BW.hit("k3", T_CUT + 0.8, { from: [KC[0], KC[1] + 40], at: KC, loss: 0.12, marks: 2, shaken: true, until: END });
BW.hit("rA", T_CUT + 0.95, { from: [RC[0], RC[1] + 40], at: RC, loss: 0.12, marks: 2, shaken: true, until: END });
["k3", "rA"].forEach((id, i) => BW.captured(id, T_CAPT + 0.2 + i * 0.15));
SFX("hit", T_CAPT + 0.35);
// the head goes on west (Lee's banner with it)
march("rB", SUB(DSC + 110, DSC + 150), T_CUT + 0.1, END - T_CUT, { dust: false, trail: false });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 43], { show: true });
}
