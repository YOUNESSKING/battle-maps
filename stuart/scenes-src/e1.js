// E1 (e-1), Jeb Stuart #25, ENDING: the Gettysburg ride, June - July 1863 (balanced: discretionary orders, blocked by the Union army, "historians
// still argue"). Consistent with our Custer #23 film: on 3 July Stuart's cavalry was thrown back east of the town and never reached the Union rear.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset): the clashes are dust + BW.hit.
// Build (from stuart/): python3 kit/build_scene.py e1 east e-1 e-1 --borrow
// Map `east` (z8, 477 m / map px). Map px: Culpeper 1332,875; Salem Depot 1357,785 (on the bottom of Washington's baked name 1187-1483 x 737-787:
//   Stuart's brigades stand below it); Washington 1507,777; Rockville 1486,733 (not spoken: no label); Westminster 1514,617; Hanover 1517,564;
//   Carlisle 1479,469; Gettysburg 1471,557; Frederick 1439,655; Hagerstown 1383,601; Chambersburg 1393,531; Harrisburg's baked name ~1546-1830 x 414-464.
// FACTS (FACT_NOTES ending): Lee's 22-23 Jun orders left the route to Stuart's discretion [V]; Rockville 28 Jun: 125 wagons -> "over a hundred
//   wagons" [H]; Hanover 30 Jun; Carlisle 1 Jul; joined Lee the afternoon of 2 Jul [V]; 3 Jul East Cavalry Field: thrown back, never reached the Union
//   rear (= Custer #23) [V]; historians debate the cost [S]. NOT shown: "You are here at last".
// Beats (pauses 5.92-6.45, 7.14-7.49, 11.38-11.79, 17.01-17.24, 22.05-22.71, 23.55-23.93, 26.61-27.19, end 30.84):
//   frame 0: Virginia, plaque JUNE 1863; Lee's infantry at Culpeper (marching north up the Valley), Stuart's three brigades below Salem Depot, the
//   Union army between them and Washington. "Lee left Stuart": Lee's banner; Stuart's banner; "ride around the Union army again": a thin blue arrow
//   east round the red army; "He tried": the brigades start east; "the Union army was moving north too": the red boxes march north + two red arrows;
//   "stood in his way": they pulse across his path (he swings wider east). "over a hundred wagons": a red wagon mark near Washington, tag 100+
//   WAGONS, captured (grey), it trails the column north (slows it); "Hanover": label + a red cavalry box, a clash (dust, hit); "Carlisle": label + a
//   fire glow; "did not reach Lee at Gettysburg": the column comes south to the town, label; "second of July": plaque 2 JULY 1863. "On the third
//   day": plaque 3 JULY 1863, the camera in close; Stuart's brigades push round east of the town toward the Union rear, a red cavalry box blocks;
//   "thrown back east of the town": hit, they fall back east + a red ring there; "Historians still argue": the camera eases out, Lee's banner pulses.
{
const P = "e-1";
const T_TWO = at(P, "Two weeks later"), T_LEE = at(P, "Lee left Stuart"), T_JUDGE = at(P, "to judge for himself"), T_AROUND = at(P, "ride around the Union army again"),
  T_TRIED = at(P, "He tried"), T_NORTH = at(P, "the Union army was moving north"), T_WAY = at(P, "stood in his way"), T_WAG = at(P, "over a hundred wagons"),
  T_WASH = at(P, "near Washington"), T_HAN = at(P, "fought at Hanover"), T_CAR = at(P, "and Carlisle"), T_REACH = at(P, "but he did not reach Lee"),
  T_GBG = at(P, "at Gettysburg"), T_2JUL = at(P, "second of July"), T_3RD = at(P, "On the third day"), T_BACK = at(P, "thrown back"), T_EAST = at(P, "east of the town"),
  T_HIST = at(P, "Historians still argue"), T_COST = at(P, "how much his absence cost Lee");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
camera([[0, 1410, 800, 2.5], [T_JUDGE, 1415, 795, 2.5], [T_NORTH + 0.5, 1440, 760, 2.35, "sine.inOut"], [T_WAG - 0.3, 1460, 740, 2.4],
  [T_HAN - 0.4, 1480, 605, 2.6, "power2.inOut"], [T_CAR + 0.4, 1490, 540, 2.7, "sine.inOut"], [T_GBG + 0.6, 1478, 555, 3.4, "power2.inOut"],
  [T_3RD + 0.8, 1480, 558, 4.3, "power2.inOut"], [T_HIST, 1484, 558, 4.3], [END, 1470, 570, 3.6, "sine.inOut"]]);
// full r2 A4: the baked "Harrisburg" ran off the frame edge in the push north: painted out of the map (tools/make_harrisburg_patch.py) and carved
//   again smaller, pulled inward east of the town (ends ~1783 map px, was 1830); it steps out before the Gettysburg zoom would clip it
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.0, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.5 }, until); return d; };
MAPLAYER("assets/media/e1_harr_label.png", 1556, 403.5, 226.5, 47.5, 0, T_GBG - 1.3);
MAPLAYER("assets/media/e1_harr_clean.png", 1538, 392, 312, 90);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("JUNE 1863");
BW.date("2 JULY 1863", T_2JUL + 0.05); SFX("tick", T_2JUL + 0.15);
BW.date("3 JULY 1863", T_3RD + 0.05); SFX("tick", T_3RD + 0.15);
BW.legend(0.4, END + 1, [{ name: "Confederates", sub: "Lee's army, Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "the Army of the Potomac", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Lee's infantry at Culpeper (marching north up the Valley all scene), Stuart's three brigades below Salem Depot, the Union army near Washington
const LV = { l1: [[1335, 860], [1300, 770], [1318, 690], [1370, 615], [1392, 545], [1428, 546], [1438, 546]],
             l2: [[1300, 880], [1285, 790], [1300, 705], [1355, 630], [1385, 565], [1414, 567], [1424, 568]] };
Object.entries(LV).forEach(([id, pts], i) => { UNIT(id, "allies", pts[0], "infantry", { ech: "XXX" });
  march(id, pts, 0.4 + i * 0.4, T_GBG - 0.6 - i * 0.4, { trail: true, dustSize: 12, dustOp: 0.3, n: 50 }); });
const ST = { s1: [1372, 830], s2: [1400, 848], s3: [1380, 872] };
Object.entries(ST).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
const UN = { u1: [1448, 820], u2: [1478, 840], u3: [1458, 862] };
Object.entries(UN).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
// "Lee left Stuart to judge for himself": Lee's banner, Stuart's banner; "ride around the Union army again": a thin blue arrow east round the red army
const LEE = BANNER("lee", "Robert E. Lee", "sc", "l1", T_LEE + 0.05, { side: "sw" });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "s2", T_LEE + 0.5, { side: "sw" });
arw({ pts: [[1410, 870], [1480, 905], [1540, 860], [1540, 770], [1510, 690]], side: "carth", t: T_AROUND + 0.05, dur: 1.5, width: AW(2.5, 9) });
// "He tried": the brigades start east; "But the Union army was moving north too, and stood in his way": the red boxes march north (arrows), pulse
const SR = (dx, dy) => [[1420 + dx, 880 + dy], [1470 + dx, 905 + dy], [1520 + dx, 900 + dy], [1548 + dx, 850 + dy], [1540 + dx, 770 + dy], [1512 + dx, 722 + dy]];   // wide round the red army (no crossing)
const SP = { s1: SR(0, -10), s2: SR(16, 6), s3: SR(-6, 22) };
Object.entries(SP).forEach(([id, pts], i) => march(id, [ST[id], ...pts], T_TRIED + 0.05 + i * 0.25, T_WAG - T_TRIED - 0.6, { trail: i === 1, dustSize: 12, dustOp: 0.35, n: 40 }));
const UP = { u1: [[1448, 820], [1425, 760], [1432, 700], [1438, 655], [1442, 620], [1444, 590]], u2: [[1478, 840], [1465, 770], [1460, 700], [1468, 640], [1482, 640], [1478, 614]],
  u3: [[1458, 862], [1440, 790], [1446, 715], [1452, 660], [1462, 625], [1468, 598]] };
Object.entries(UP).forEach(([id, pts], i) => march(id, pts, T_NORTH + 0.1 + i * 0.2, T_GBG - T_NORTH - 0.4, { trail: false, dustSize: 12, dustOp: 0.3, n: 40 }));
arw({ pts: [[1440, 800], [1432, 740], [1440, 680]], side: "rome", t: T_NORTH + 0.2, dur: 1.2, width: AW(2.4, 9) });
arw({ pts: [[1475, 815], [1466, 750], [1468, 690]], side: "rome", t: T_NORTH + 0.4, dur: 1.2, width: AW(2.4, 9) });
Object.keys(UN).forEach((id, i) => PULSE(BLK(id), T_WAY + 0.1 + i * 0.08, 1.18));
// "Stuart took over a hundred wagons near Washington": a red wagon mark, tag 100+ WAGONS, captured; it trails the column north (it slows him)
UNIT("wg", "british", [1530, 700], "supply", { ech: "", t: T_WAG + 0.05, name: "100+ WAGONS", nameAt: T_WAG + 0.3 });
BW.captured("wg", T_WASH + 0.3, 0.5);
// the column north by Westminster to Hanover
const N1 = { s1: [[1512, 712], [1516, 660], [1514, 617], [1512, 590]], s2: [[1528, 728], [1530, 670], [1528, 625], [1530, 598]], s3: [[1506, 744], [1500, 690], [1500, 640], [1498, 612]] };
Object.entries(N1).forEach(([id, pts], i) => march(id, pts, T_WASH + 0.4 + i * 0.15, T_HAN - T_WASH + 0.2, { trail: i === 1, dustSize: 12, dustOp: 0.35 }));
march("wg", [[1530, 700], [1540, 670], [1542, 640], [1540, 625]], T_WASH + 1.0, T_HAN - T_WASH + 0.4, { trail: false, dustSize: 10, dustOp: 0.3 });
tl.to(B.units.wg.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.3 }, T_HAN - 0.2);
// "and fought at Hanover": label, a red cavalry box, a clash (dust, hit)
PLACE_LABEL("Hanover", [1517, 564], T_HAN + 0.05, { dx: 34, dy: -16, size: 22 });
UNIT("kh", "british", [1520, 570], "cavalry", { ech: "", t: T_HAN - 0.1 });
march("s2", [[1530, 598], [1526, 586]], T_HAN + 0.3, 0.6, { trail: false, dustSize: 16, dustOp: 0.5 });
BW.hit("s2", T_HAN + 0.9, { from: [1520, 570], at: [1526, 586], loss: 0.05, marks: 1, until: T_REACH });
BW.hit("kh", T_HAN + 1.0, { from: [1526, 586], at: [1520, 570], loss: 0.05, marks: 1, until: T_CAR });
tl.to(B.units.kh.el, { autoAlpha: 0, duration: 0.6 }, T_CAR + 0.4);
// "and Carlisle": round east of Hanover north to Carlisle (label, a fire glow), then south to Gettysburg
const N2 = { s1: [[1512, 590], [1535, 545], [1520, 500], [1494, 476]], s2: [[1526, 586], [1550, 540], [1536, 497], [1506, 486]], s3: [[1498, 612], [1546, 570], [1552, 520], [1520, 500]] };
Object.entries(N2).forEach(([id, pts], i) => march(id, pts, T_CAR - 0.6 + i * 0.12, T_REACH - T_CAR + 0.6, { trail: i === 1, dustSize: 12, dustOp: 0.35 }));
march("wg", [[1540, 625], [1556, 580], [1560, 540]], T_CAR - 0.4, T_REACH - T_CAR + 0.6, { trail: false, dustSize: 10, dustOp: 0.3 });
PLACE_LABEL("Carlisle", [1479, 469], T_CAR + 0.05, { dx: -50, dy: -10, size: 22 });
fireGlowS(1481, 471, 8, T_CAR + 0.4, T_GBG + 1.0);
// "but he did not reach Lee at Gettysburg until the afternoon of the second of July": the column comes south to the town (from the north-east)
const G1 = { s1: [[1494, 476], [1490, 510], [1488, 532]], s2: [[1506, 486], [1504, 518], [1502, 540]], s3: [[1520, 500], [1518, 525], [1516, 548]] };
Object.entries(G1).forEach(([id, pts], i) => march(id, pts, T_REACH + 0.1 + i * 0.12, T_2JUL - T_REACH + 0.4, { trail: i === 1, dustSize: 10, dustOp: 0.35 }));
tl.to(B.units.wg.el, { autoAlpha: 0, duration: 0.8 }, T_GBG + 0.2);
PLACE_LABEL("Gettysburg", [1471, 557], T_GBG + 0.05, { dx: 10, dy: 36, size: 22 });   // full r1 B7: below the town, clear of Lee's and Stuart's banners (Lee's boxes end further west)
PULSE(LEE.firstElementChild, T_2JUL + 0.6, 1.12);
// "On the third day, his cavalry was thrown back east of the town": round east toward the Union rear; a red cavalry box blocks; hit; back east
const E3 = { s1: [1500, 548], s2: [1508, 562], s3: [1516, 576] };
Object.entries(E3).forEach(([id, p], i) => { const p0 = G1[id][G1[id].length - 1]; march(id, [p0, p], T_3RD + 0.1 + i * 0.12, 1.2, { trail: false, dustSize: 10, dustOp: 0.45 }); });
UNIT("gc", "british", [1494, 574], "cavalry", { ech: "", t: T_3RD + 0.3 });
Object.keys(E3).forEach((id, i) => BW.hit(id, T_BACK + 0.05 + i * 0.12, { from: [1494, 574], at: E3[id], loss: 0.08, marks: 1, until: END }));
const E4 = { s1: [1514, 542], s2: [1524, 556], s3: [1532, 570] };
Object.entries(E4).forEach(([id, p], i) => march(id, [E3[id], p], T_BACK + 0.5 + i * 0.1, 1.2, { trail: false, dustSize: 10, dustOp: 0.45 }));
const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:4px solid #bc2528;box-shadow:0 0 14px 3px rgba(188,37,40,.45)"></div></div>`, 1504, 560, {});
gsap.set(RING, { autoAlpha: 0 });
tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_EAST + 0.05);
tl.fromTo(RING.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.45, ease: "back.out(2)", immediateRender: false }, T_EAST + 0.05);
tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_EAST + 3.0);
// "Historians still argue how much his absence cost Lee": Lee's banner pulses, Stuart's banner pulses
PULSE(STU.firstElementChild, T_HIST + 0.3, 1.12);
PULSE(LEE.firstElementChild, T_COST + 0.4, 1.12);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30], { show: true });
}
