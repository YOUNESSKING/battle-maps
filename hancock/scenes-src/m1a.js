// M1A (m1-1), Winfield Scott Hancock #26, MOVE 1 THE DAM: May 1862, McClellan up the Peninsula, the Confederate rearguard behind the
// Williamsburg line, Fort Magruder in the middle, the wagons on the road to Richmond. Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset; BW.gl not called).
// Build (from hancock/): python3 kit/build_scene.py m1a penwide m1-1 m1-1 --borrow --inset wburg
// Maps: `penwide` (z11) with `wburg` (z14) nested 8x (INSET): one continuous zoom from the Peninsula onto the Williamsburg line.
//   penwide px: Richmond 1129,758 (baked name 1001-1257 x 680-728), Williamsburg 2198,1248 (baked name 2045-2357 x 1272-1326), Yorktown
//   2477,1309 (name 2371-2587 x 1334-1379); the baked road "williamsburg" Richmond -> Williamsburg -> Yorktown.
//   wburg px (PP() -> penwide): Fort Magruder = R6 1542,782; the redoubts R1..R14 (kit/PLACES.md, LOW where marked); the town 1153,676 (baked name
//   1065-1239 x 610-640); the Richmond road NW from 1048,680.
// FACTS (FACTS_A 1.1, FACT_NOTES): McClellan's Peninsula advance; Confederates left Yorktown 3-4 May; rearguard behind the Williamsburg line
//   (14 redoubts, College Creek -> Queens Creek), Fort Magruder = R6 in the centre; 5 May heavy rain + mud [S].
// Beats (voice pauses 1.70-2.08, 6.20-6.76, 8.53-9.43, 10.38-10.75, 12.78-13.30, 16.36-16.78, 19.40-19.82, 20.97-21.50, 23.81-24.14,
//   25.50-25.96, 28.44-29.24, 30.01-30.32, end 36.48):
//   frame 0: title card MOVE 1 / THE DAM alone over the Peninsula (to the first pause), plaque MAY 1862 ("In May eighteen sixty-two").
//   "McClellan's army": McClellan's banner on the blue HQ box, the blue column marches up from Yorktown; "toward Richmond": a thin blue arrow up
//   the road + the light on Richmond; "the Confederates were falling back": three red boxes retreat NW ahead of it (dust). "fifth of May": plaque
//   5 MAY 1862. "rearguard stood at Williamsburg": two red boxes halt by the town; the one continuous zoom onto the Williamsburg line (wburg inset);
//   "a line of earthen forts": the red redoubt marks pop S -> N + a thin red ink line along them; "Fort Magruder": its mark + label, pulse.
//   "Their plan was simple": red garrison boxes drop in at the fort; "hold the Union army in front of that fort": blue boxes come up the roads
//   east of the fort, the light on the fort; "in the rain and the mud": the cool grey light deepens; "the rest of their army to get away": two red
//   boxes march west toward the town and out of the light; "In other words": the camera comes west; "Confederate wagons": three wagons roll out the Richmond road;
//   "the road to Richmond": a thin red arrow up the road + label. Last frame = m1b frame 0 (wburg 1350,690 x1.45).
{
const P = "m1-1";
const T_MAY = at(P, "In May eighteen sixty-two"), T_MCC = at(P, "McClellan's army"), T_RICH = at(P, "toward Richmond"), T_BACK = at(P, "the Confederates were falling back"),
  T_5 = at(P, "On the fifth of May"), T_WB = at(P, "their rearguard stood at Williamsburg"), T_FORTS = at(P, "behind a line of earthen forts"),
  T_FM = at(P, "Fort Magruder"), T_MID = at(P, "in the middle"), T_PLAN = at(P, "Their plan was simple"), T_HOLD = at(P, "hold the Union army in front of that fort"),
  T_RAIN = at(P, "in the rain and the mud"), T_AWAY = at(P, "the rest of their army to get away"), T_OW = at(P, "In other words"),
  T_WAG = at(P, "Confederate wagons"), T_ROAD = at(P, "on the road to Richmond");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "morning", lightK: 0.3 });   // 5 May 1862: rain all day (FACTS_A 1.1); a cool grey light (no rain effect on this map)
LIGHT("morning", T_RAIN + 0.1, 2.5, 0.62);
const RI = INSET("wburg", { s0: 1.3, s1: 1.8 });
const PP = (x, y) => [RI.box[0] + x * RI.k, RI.box[1] + y * RI.k];   // wburg map px -> penwide map px
const PPL = (pts) => pts.map((q) => PP(q[0], q[1]));
const SP = (s) => s / RI.k;                                            // wburg camera scale -> penwide camera scale
// geometric zoom keys (the one continuous zoom; hook-a pattern)
const ZK = (t0, t1, a, b) => { const e = gsap.parseEase("sine.inOut"), K = [];
  for (let t = t0; t <= t1 + 1e-6; t += 0.05) { const u = e(Math.min(1, (t - t0) / (t1 - t0))), s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]);
    K.push([+t.toFixed(3), a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s, "none"]); } return K; };
const CW0 = [1600, 900, 0.75], CW1 = [1880, 1100, 1.05];
const CL = [...PP(1560, 735), SP(1.6)], CL2 = [...PP(1350, 690), SP(1.45)], CEND = CL2;   // = m1b frame 0
const tZ0 = T_WB + 0.3, tZ1 = T_FORTS + 1.1;   // short: the outer map's magnified name shows in the inset's feather for < 1 s
camera([[0, ...CW0], [T_MCC, ...CW0], [T_BACK + 1.2, ...CW1, "sine.inOut"], [tZ0 - 0.05, ...CW1], ...ZK(tZ0, tZ1, CW1, CL), [T_PLAN, ...CL],
  [T_OW + 1.6, ...CL2, "power2.inOut"], [T_ROAD + 1.8, ...CL2], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
// title card (alone on the opening words), plaque, THE ARMIES
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE DAM</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: 2.15 });
BW.dateNow("MAY 1862");
BW.date("5 MAY 1862", T_5 + 0.05); SFX("tick", T_5 + 0.15);
BW.legend(T_BACK + 0.8, END + 1, [{ name: "Union", sub: "McClellan's army", color: "#2c57b7" }, { name: "Confederates", sub: "the rearguard", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the Peninsula road (penwide "williamsburg": Richmond -> Williamsburg -> Yorktown) as arc lengths
const RD = GD.bake.roads.find((r) => r.id === "williamsburg").paths[0];
const CUM = [0]; for (let i = 1; i < RD.length; i++) CUM.push(CUM[i - 1] + Math.hypot(RD[i][0] - RD[i - 1][0], RD[i][1] - RD[i - 1][1]));
const RLEN = CUM[CUM.length - 1];
const RAT = (d) => { d = Math.max(0, Math.min(RLEN, d)); let i = 1; while (i < CUM.length - 1 && CUM[i] < d) i++; const f = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [RD[i - 1][0] + (RD[i][0] - RD[i - 1][0]) * f, RD[i - 1][1] + (RD[i][1] - RD[i - 1][1]) * f]; };
const RSUB = (d0, d1, step = 14) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => RAT(d0 + (d1 - d0) * k / n)); };
// the blue army at Yorktown (frame 0; off the road where the baked Williamsburg / Yorktown names sit on it), marching NW on "McClellan's army"
const BLU = ["b1", "mc", "b2", "b3"], BE = [[2300, 1225], [2380, 1243], [2460, 1263], [2540, 1283]], BS = BE.map((q) => [q[0] + 70, q[1] + 8]);
BLU.forEach((id, k) => UNIT(id, "allies", BS[k], "infantry", { ech: id === "mc" ? "" : "XX" }));
const MCB = BANNER("mcclellan", "George McClellan", "us", "mc", T_MCC + 0.05, { side: "up", until: tZ0 + 0.3 });
BLU.forEach((id, k) => march(id, [BS[k], BE[k]], T_MCC + 0.25 + k * 0.08, T_WB - T_MCC, { trail: false, dustSize: 26, dustOp: 0.4 }));
// "toward Richmond": a thin blue arrow up the road + the light on Richmond
arw({ pts: RSUB(1330, 260, 60), side: "carth", t: T_RICH + 0.05, dur: 1.6, width: AW(0.75, 10) });
focus([1129, 758], 120, T_RICH + 0.9, T_BACK + 0.4);
// "the Confederates were falling back": three red boxes retreat NW ahead of the blue (dust)
const RDN = { c1: 740, c2: 840, c3: 940 };
Object.entries(RDN).forEach(([id, d], i) => { UNIT(id, "british", RAT(d), "infantry", { ech: "XX", t: T_BACK + 0.1 + i * 0.1 });
  march(id, RSUB(d, d - 360), T_BACK + 0.5 + i * 0.1, 7.0, { trail: false, dustSize: 26, dustOp: 0.4 }); });
// "their rearguard stood at Williamsburg": two red boxes halt by the town (north of its baked name)
UNIT("rg1", "british", [2180, 1170], "infantry", { ech: "", t: T_BACK + 0.4 });
UNIT("rg2", "british", [2130, 1196], "infantry", { ech: "", t: T_BACK + 0.5 });
march("rg1", [[2180, 1170], [2215, 1214]], T_BACK + 0.8, 2.6, { trail: false, dustSize: 22, dustOp: 0.35 });
[["rg1"], ["rg2"]].forEach(([id], i) => PULSE(BLK(id), T_WB + 0.4 + i * 0.1, 1.2));
hideU([...BLU, ...Object.keys(RDN), "rg1", "rg2"], tZ0 + 0.35);
// ---------------------------------------------------------------------------------------------------------------------------------
// the Williamsburg line in the wburg inset (wburg px through PP): 13 redoubt marks (R10 is not drawn: LOW, between Hancock's later skirmish
// line and R9), Fort Magruder bigger; a thin red ink line along them on "across the Peninsula"
const RDS = [[1301, 971], [1353, 930], [1400, 893], [1447, 856], [1495, 819], [1582, 735], [1622, 688], [1663, 641], [1743, 547], [1724, 503], [1732, 422]];
const tR = T_FORTS + 0.9;
RDS.forEach((p, i) => REDOUBT("r" + i, PP(p[0], p[1]), tR + i * 0.09, { side: "british", px: 30 }));
const FMK = REDOUBT("fm", PP(1542, 782), T_FM + 0.05, { side: "british", px: 44 });
inkTrace(PPL([[1301, 971], [1400, 893], [1495, 819], [1542, 782], [1622, 688], [1703, 594], [1743, 547], [1732, 422]]), tR, tR + 1.6, 2.4).setAttribute("stroke", "#bc2528");
PLACE_LABEL("Fort Magruder", PP(1542, 782), T_FM + 0.1, { dx: -10, dy: 52, size: 28 });
tl.fromTo(FMK, { autoAlpha: 1 }, { autoAlpha: 0.2, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, T_MID + 0.1);   // blink (never scale a pinned work)
// "Their plan was simple": red garrison boxes at the fort and the line beside it
const RG = { g1: [1512, 760], g2: [1580, 752], g3: [1458, 832] };
Object.entries(RG).forEach(([id, p], i) => UNIT(id, "british", PP(...p), "infantry", { ech: "", t: T_PLAN + 0.1 + i * 0.12 }));
UNIT("fg", "british", PP(1538, 806), "artillery", { ech: "", t: T_PLAN + 0.5 });
// "hold the Union army in front of that fort": blue boxes come up the Hampton and Yorktown roads east of the fort; the light on the fort
const UB = { u1: [[1640, 1010], [1612, 905]], u2: [[1760, 900], [1665, 850]], u3: [[1700, 1060], [1650, 940]] };
Object.entries(UB).forEach(([id, [a, b]], i) => { UNIT(id, "allies", PP(...a), "infantry", { ech: "", t: T_HOLD + 0.05 + i * 0.1 });
  march(id, PPL([a, b]), T_HOLD + 0.3 + i * 0.12, 3.2, { trail: false, dustSize: 24, dustOp: 0.45 }); });
focus(PP(1550, 800), 110, T_HOLD + 0.4, T_RAIN + 1.6);
// "long enough for the rest of their army to get away": two red boxes march west on the Yorktown road through the town and out the Richmond road
// the wburg route below is hand-sampled from wburg_bake "yorktown" + "dog" + "richmond" (GD.bake holds the penwide roads here)
const WEST = [[1525, 759], [1483, 750], [1437, 752], [1394, 756], [1360, 741], [1319, 721], [1289, 689], [1250, 680], [1199, 673], [1146, 676], [1094, 680], [1048, 680], [1005, 630], [963, 577], [930, 515], [900, 456]];
const WSUB = (i0, i1) => PPL(WEST.slice(i0, i1 + 1));
// (the town's baked name sits just N of the road: the boxes leave the frame W before the town, the wagons are already W of it)
// fix1: they drop in W of the fort garrison (were on top of g1)
UNIT("w1", "british", PP(1437, 752), "infantry", { ech: "", t: T_AWAY - 0.2 });
UNIT("w2", "british", PP(1394, 756), "infantry", { ech: "", t: T_AWAY - 0.1 });
march("w1", WSUB(2, 6), T_AWAY + 0.4, 4.2, { trail: false, dustSize: 24, dustOp: 0.4 });
march("w2", WSUB(3, 7), T_AWAY + 0.1, 4.2, { trail: false, dustSize: 24, dustOp: 0.4 });
hideU(["w1", "w2"], T_AWAY + 4.3);
// "Confederate wagons": three wagons roll out the Richmond road (spaced ~60 screen px); "on the road to Richmond": a thin red arrow up it + label
// fix1: the wagons, arrow and label inside the final framing (1350,690 x1.45: visible wburg y >= ~360); the wagons fade into the distance at the cut
const RR = [[1048, 680], [1005, 630], [963, 577], [930, 515], [900, 456]];
const WG = ["wg1", "wg2", "wg3"], WGS = [[1000, 624], [1030, 660], [1062, 692]], WGE = [[948, 548], [978, 598], [1012, 640]];
WG.forEach((id, i) => { UNIT(id, "british", PP(...WGS[i]), "supply", { ech: "", t: T_WAG + 0.05 + i * 0.25 });
  march(id, PPL([WGS[i], ...RR.filter((q) => q[1] < WGS[i][1] && q[1] > WGE[i][1]), WGE[i]]), T_WAG + 0.5 + i * 0.1, END - T_WAG - 0.9, { trail: false, dustSize: 20, dustOp: 0.35 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.5 }, END - 0.55); });
arw({ pts: PPL([[934, 524], [918, 491], [905, 462]]), side: "rome", t: T_ROAD + 0.05, dur: 0.9, width: AW(SP(1.45), 8) });   // clear of the plaque (top-left)
PLACE_LABEL("road to Richmond", PP(905, 470), T_ROAD + 0.4, { dx: 200, dy: 0, size: 26 });
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31, 35], { show: true });
}
