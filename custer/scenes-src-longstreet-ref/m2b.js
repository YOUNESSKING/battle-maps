// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M2B (m2-2, m2-3), Longstreet #22, MOVE 2 THE GAP: Chickamauga, morning of 20 Sep 1863, up to the column hitting the gap. Style W borrow look
// (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m2b chicka m2-2 m2-3 --borrow
// Map `chicka` (z13, 15.7 m per map px). Map px (GEO.json, OSM): Kelly field 1283,643; Poe field 1277,673; Brotherton cabin 1289,720; Dyer house
//   1236,718; Widow Glenn house 1234,770 (Rosecrans's HQ); Snodgrass hill 1233,648; LaFayette Road x ~1286-1298 from y 600 to 800 (baked "lafayette").
// FACTCHECK_B 3 + the Thomas film (do not contradict): Union line along the LaFayette Road facing east, Thomas behind log breastworks round Kelly
//   field on the left; the order (verbatim) to Wood; Wood pulled out; a gap about a quarter of a mile at Brotherton; Longstreet's column (8 brigades,
//   ~10,000) east of the Brotherton field went in at about 11:10. Union boxes N -> S: Thomas (3), Reynolds, Brannan, Wood, Davis, Sheridan.
// Beats (spoken words):
//   frame 0: the red Union line along the road, morning light, plaque 20 SEPTEMBER 1863 (the morning after m2a's night).
//   "William Rosecrans": his banner at the Widow Glenn house. "along the LaFayette Road": the road glows (ink) + label. "George Thomas": his banner
//   at Kelly field; "log breastworks": an ink trace of the works. "between Bragg": two blue boxes of Bragg's right wing press Thomas (volley; the
//   works hold). "Chattanooga": label at the north edge + a thin red arrow up the road. "only had to hold": the red boxes pulse.
//   "Longstreet": his banner east of the field; "the usual long, thin line": eight dim blue boxes in a thin line; "Instead, he stacked": they close
//   into a loose block, "one behind the other": the tight column 2 wide x 4 deep (R1 A9); "eight brigades" / "about ten thousand men": the card; "aimed at a single point": a thin blue arrow + focus.
//   "a little before eleven": the watch, "Before 11". "Rosecrans told": a red courier rides to Wood; "Thomas Wood": tag WOOD; "close up on
//   Reynolds": tag REYNOLDS + the quote card (verbatim); "pulled his whole division out": Wood's box marches north; "a gap": focus light;
//   "a quarter of a mile": ink bracket + caption; "Brotherton farm": label; "ten past eleven": the watch 11:10; "hit exactly there": the column
//   marches into the gap, a volley, the boxes on either side are hit.
{
const P2 = "m2-2", P3 = "m2-3";
const T_ROS = at(P2, "William Rosecrans"), T_HELD = at(P2, "held a line"), T_ROAD = at(P2, "LaFayette Road"), T_THOM = at(P2, "George Thomas"),
  T_LOGS = at(P2, "log breastworks"), T_OW = at(P2, "In other words"), T_BRAGG = at(P2, "between Bragg"), T_CHATT = at(P2, "Chattanooga"),
  T_HOLD = at(P2, "it only had to hold"), T_LONG = at(P2, "Longstreet did not"), T_USUAL = at(P2, "the usual long, thin line"), T_INST = at(P2, "Instead, he stacked"),
  T_8 = at(P2, "eight brigades"), T_10K = at(P2, "about ten thousand men"), T_BEH = at(P2, "one behind the other"), T_DEEP = at(P2, "deep column"),
  T_AIM = at(P2, "aimed at a single point");
const T_BEF = at(P3, "a little before eleven"), T_WRONG = at(P3, "a Union order went wrong"), T_TOLD = at(P3, "Rosecrans told"), T_WOOD = at(P3, "Thomas Wood"),
  T_CLOSE = at(P3, "close up on Reynolds"), T_REY = at(P3, "Reynolds as fast"), T_OBEY = at(P3, "Wood obeyed"), T_PULL = at(P3, "He pulled his whole division"),
  T_GAP = at(P3, "a gap about"), T_QM = at(P3, "a quarter of a mile"), T_BRO = at(P3, "Brotherton farm"), T_1110 = at(P3, "ten past eleven"),
  T_HIT = at(P3, "column hit exactly there");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.3 });
const GLENN = PLACE("widow_glenn"), BROTH = PLACE("brotherton");
const C0 = [1330, 712, 3.0], CW = [1292, 610, 2.3], CC = [1372, 715, 3.0], CQ = [1326, 722, 3.1], CG = [1306, 726, 3.35];
camera([[0, ...C0], [T_THOM, 1322, 700, 3.05], [T_OW + 0.1, 1320, 690, 3.0], [T_OW + 2.2, ...CW, "power2.inOut"], [T_HOLD, 1294, 614, 2.32],
  [T_LONG + 0.1, 1300, 620, 2.4], [T_USUAL + 0.6, ...CC, "power2.inOut"], [T_AIM, 1362, 718, 3.05], [T_BEF + 0.2, 1350, 720, 3.0],
  [T_TOLD + 1.6, ...CQ, "power2.inOut"], [T_GAP, 1316, 724, 3.15], [T_QM + 0.6, ...CG, "power2.inOut"], [T_1110, 1310, 726, 3.3],
  [T_HIT + 0.4, 1318, 726, 3.2, "power2.inOut"], [END, 1316, 726, 3.25]]);
BW.dateNow("20 SEPTEMBER 1863");
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (id, t, k = 1.25) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const tagOff = (id, t) => { const tg = B.units[id].el.querySelector(".tag"); if (tg) tl.to(tg, { autoAlpha: 0, duration: 0.4 }, t); };
// VOLLEY FRONT (critic A on the pilot: our smoke read 4-5x r22's size): every volley runs along the WHOLE front of the boxes that fire it,
//   from where they stand at the shot time: the line joins their muzzle edges (the side facing `foe`, ~22 screen px ahead of the box
//   centres) and runs out to the outer box edges (26 screen px); r22 density = 28 shots per ~320 screen px (8 min for one box); the span keeps
//   ~50 shots/s so the flashes stay <= 2 frames apart (flash-sync gate). Content only (positions, times, counts).
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(33, Math.round(28 * L * s / 320))), span = n >= 26 ? 0.55 : Math.max(0.2, n / 50);
  BW.musketVolley(pts, t0, span, n, o); };
// ---------------------------------------------------------------------------------------------------------------------------------
// the Union line (frame 0), N -> S; Rosecrans's HQ at the Widow Glenn house
const UL = { th1: [1309, 617], th2: [1313, 640], th3: [1309, 663], rey: [1301, 685], bra: [1296, 705], wood: [1291, 727], dav: [1286, 751], she: [1270, 778] };
Object.entries(UL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX",
  name: id === "wood" ? "WOOD" : id === "rey" ? "REYNOLDS" : "", nameAt: id === "wood" ? T_WOOD + 0.05 : T_REY + 0.05 }));
UNIT("ros", "british", [GLENN[0] + 4, GLENN[1] + 14], "cavalry", { ech: "" });
BANNER("rosecrans", "William Rosecrans", "gb", "ros", T_ROS + 0.05, { side: "sw" });
// "along the LaFayette Road": the road glows + label
const LAF = GD.bake.roads.find((r) => r.id === "lafayette").paths[0];
inkTrace(LAF.filter((q) => q[1] > 590 && q[1] < 800), T_HELD + 0.1, T_THOM + 0.4, 2.6);
PLACE_LABEL("LaFayette Road", [1296, 695], T_ROAD + 0.05, { dx: 118, dy: -14, size: 24 });
// "George Thomas dug in behind log breastworks": his banner + the works (an arc east of his boxes)
BANNER("thomas", "George Thomas", "gb", "th2", T_THOM + 0.05, { side: "nw" });
inkTrace([[1318, 600], [1326, 612], [1329, 630], [1330, 648], [1328, 664], [1322, 676]], T_LOGS + 0.1, T_OW + 1.0, 3.2);
// "dug in behind log breastworks": two blue boxes of Bragg's right wing attack Thomas's works (Polk, since 9:30); the works hold; "between Bragg": they pulse
UNIT("pk1", "allies", [1368, 606], "infantry", { ech: "XX", t: T_THOM + 0.5 });
UNIT("pk2", "allies", [1372, 640], "infantry", { ech: "XX", t: T_THOM + 0.7 });
march("pk1", [[1368, 606], [1350, 610]], T_THOM + 1.0, 1.4, { trail: false, dustOp: 0.35 });
march("pk2", [[1372, 640], [1352, 644]], T_THOM + 1.1, 1.4, { trail: false, dustOp: 0.35 });
VFRONT([[1350, 610], [1352, 644]], [1311, 628], T_OW - 0.45, { seed: 21, shake: ["th1", "th2"] });   // pk1 + pk2 fire from where they halted (march ends T_THOM + 2.5); R1 B12: in the pause after "left." (film ~320.2), not on "In other words"
march("pk1", [[1350, 610], [1366, 606]], T_OW + 0.2, 1.4, { trail: false, dust: false });   // the attack breaks on the works, falls back
march("pk2", [[1352, 644], [1370, 640]], T_OW + 0.3, 1.4, { trail: false, dust: false });
PULSE("pk1", T_BRAGG + 0.05); PULSE("pk2", T_BRAGG + 0.15);
tl.to([B.units.pk1.el, B.units.pk2.el], { autoAlpha: 0, duration: 0.7 }, T_USUAL - 0.4);
// "the railroad city of Chattanooga": a thin red arrow up the road + the name at the north edge (the city lies off the map)
{ const N = LAF.filter((q) => q[1] > 404 && q[1] < 596).slice().sort((a, b) => b[1] - a[1]);
  arw({ pts: N.filter((q, i) => i % 2 === 0), side: "rome", t: T_CHATT + 0.05, dur: 1.3, width: AW(CW[2], 10) }); }
PLACE_LABEL("&#9650; Chattanooga", [1302, 400], T_CHATT + 0.1, { dy: -10, size: 28 });
// "it only had to hold": the red line pulses N -> S
["th1", "th2", "th3", "rey", "bra", "wood", "dav", "she"].forEach((id, i) => PULSE(id, T_HOLD + 0.1 + i * 0.08, 1.18));
// ---------------------------------------------------------------------------------------------------------------------------------
// Longstreet: "the usual long, thin line" (eight dim boxes N-S), "Instead, he stacked eight brigades ... one behind the other, in a deep column"
// R1 A9: the deep column is 2 boxes wide x 4 deep (spacing ~1.1 box), its head aimed west at the Brotherton gap (Wood's place, y ~727):
//   "Instead, he stacked": the thin line slides into a loose 2 x 4 block; "one behind the other": it closes up into the tight column.
//   m2c frame 0 = COL(k) moved 38 px west (keep COL / CY / DX / DY in step with m2c.js).
const CY = 726, DX = 21, DY = 15, COL = (k, f = 1) => [1334 + DX * f * Math.floor(k / 2), CY + (k % 2 ? 1 : -1) * DY * f / 2], THIN = (k) => [1356, 672 + 21 * k];
const COLX = (k) => COL(k)[0];
const CIDS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"];
CIDS.forEach((id, k) => { UNIT(id, "allies", THIN(k), "infantry", { ech: "X", t: T_USUAL + 0.05 + k * 0.06 });
  tl.fromTo(B.units[id].el.querySelector(".blk"), { filter: "brightness(.8) saturate(.55) opacity(.75)" }, { filter: "brightness(.8) saturate(.55) opacity(.75)", duration: 0.01, immediateRender: false }, T_USUAL);
  tl.to(B.units[id].el.querySelector(".blk"), { filter: "brightness(1) saturate(1) opacity(1)", duration: 0.4 }, T_INST + 0.1);
  const L = [COL(0)[0] + (COL(k)[0] - COL(0)[0]) * 1.5, CY + (COL(k)[1] - CY) * 1.6];   // the loose block (same head)
  march(id, [THIN(k), [(THIN(k)[0] + L[0]) / 2 + 6, (THIN(k)[1] + L[1]) / 2], L], T_INST + 0.15 + k * 0.05, 1.4, { trail: false, dustOp: 0.3 });
  march(id, [L, COL(k)], T_BEH + 0.05 + (7 - k) * 0.04, 0.9, { trail: false, dustOp: 0.25 }); });
SIDEFLAG("sc", [1396, 612], T_THOM + 0.6);
BANNER("longstreet", "James Longstreet", "sc", [1506, 712], T_LONG + 0.05, { side: "up" });
// the card: 8 BRIGADES · ~10,000 MEN (one big card; THE ARMIES steps out)
{ const C = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:14px 58px 18px;background:rgb(18,16,12);border-top:6px solid #c9b48a;color:#f7f3ea;box-shadow:0 20px 44px rgba(0,0,0,.6)">
    <span style="font-size:76px;letter-spacing:.06em">8 BRIGADES</span><span class="p2" style="font-size:76px;letter-spacing:.06em;color:#9fc0ea"> &middot; ~10,000 MEN</span></div>`,
    "left:0;right:0;top:826px;display:flex;justify-content:center;transform-origin:50% 50%;");
  gsap.set(C.querySelector(".p2"), { autoAlpha: 0 });
  slam(C, T_8 + 0.05, { from: 1.4, shake: 3, until: T_AIM + 0.3 });
  tl.to(C.querySelector(".p2"), { autoAlpha: 1, duration: 0.3 }, T_10K + 0.05); SFX("tick", T_10K + 0.1); }
CIDS.forEach((id, k) => PULSE(id, T_DEEP + 0.05 + k * 0.05, 1.15));
arw({ pts: [[COLX(0) - 12, CY], [1312, CY], [1298, CY + 1]], side: "carth", t: T_AIM + 0.05, dur: 0.9, width: AW(CC[2], 10) });
focus([1292, 727], 30, T_AIM + 0.4, T_BEF + 1.0);
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-3: "a little before eleven": the watch (no exact minute spoken: text "Before 11")
BW.time(T_BEF + 0.05, { hands: "10:50", header: "20 SEPTEMBER 1863", label: "Before 11" }); SFX("tick", T_BEF + 0.15);
// "Rosecrans told one of his generals": a courier rides from the Glenn house to Wood
UNIT("cr", "british", [GLENN[0] + 22, GLENN[1] + 2], "cavalry", { ech: "", t: T_TOLD - 0.2 });
march("cr", [[GLENN[0] + 22, GLENN[1] + 2], [1258, 752], [1270, 738], [1276, 730]], T_TOLD + 0.1, T_CLOSE - T_TOLD + 0.2, { trail: false, dustOp: 0.4 });
tl.to(B.units.cr.el, { autoAlpha: 0, duration: 0.5 }, T_OBEY);
// the order, verbatim
quote("&ldquo;CLOSE UP ON REYNOLDS AS FAST AS POSSIBLE, AND SUPPORT HIM&rdquo;", "ORDER FROM ROSECRANS&rsquo;S HEADQUARTERS TO WOOD", T_CLOSE - 0.05, T_OBEY + 0.6, { col: "#c4121f", size: 44, top: 800, mw: 1400 });
tagOff("rey", T_PULL);
// "He pulled his whole division out of the line": Wood marches north behind Brannan toward Reynolds
march("wood", [UL.wood, [1278, 720], [1268, 704], [1266, 684]], T_PULL + 0.1, 2.8, { trail: false, dustOp: 0.4 });
tagOff("wood", T_GAP + 1.0);
// "a gap about a quarter of a mile wide opened near the Brotherton farm"
focus([1290, 728], 30, T_GAP - 0.05, T_HIT + 0.6);
SFX("hit", T_GAP + 0.15);
inkTrace([[1272, 708], [1266, 708], [1266, 748], [1272, 748]], T_QM + 0.05, T_QM + 2.4, 2.8);
PLACE_LABEL("&frac14; mile", [1266, 728], T_QM + 0.1, { dx: -62, dy: -16, size: 26, hold: 2.3 });
PLACE_LABEL("Brotherton", BROTH, T_BRO + 0.05, { dx: -92, dy: -16, size: 26 });
// "At about ten past eleven": the watch; "Longstreet's column hit exactly there"
BW.O.plaque.label(T_1110 + 0.05, "");
BW.time(T_1110 + 0.05, { hands: "11:10", header: "20 SEPTEMBER 1863" }); SFX("tick", T_1110 + 0.15);
CIDS.forEach((id, k) => march(id, [COL(k), [COL(k)[0] - 38, COL(k)[1]]], T_1110 + 0.9 + k * 0.04, T_HIT - T_1110 - 0.8, { trail: false, dustOp: 0.4 }));   // volley fix: the head is in the gap before it fires
VFRONT([[COL(0)[0] - 38, COL(0)[1]], [COL(1)[0] - 38, COL(1)[1]]], [1250, CY], T_HIT + 0.3, { seed: 47, shake: ["bra", "dav"] });   // the column's head pair (c1 + c2) fires
BW.hit("bra", T_HIT + 0.65, { from: [1296, 724], at: UL.bra, loss: 0.1, marks: 2 });
BW.hit("dav", T_HIT + 0.8, { from: [1296, 728], at: UL.dav, loss: 0.1, marks: 2 });
// ---------------------------------------------------------------------------------------------------------------------------------
const ARMIES = [{ name: "Confederates", sub: "Bragg's army + Longstreet", color: "#2c57b7" }, { name: "Union", sub: "Rosecrans's army", color: "#bc2528" }];
BW.legend(T_ROS + 0.4, T_8 - 0.2, ARMIES);
BW.legend(T_AIM + 0.6, T_CLOSE - 0.25, ARMIES);
BW.legend(T_OBEY + 1.0, END + 1, ARMIES);
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.1, wind: [-40, -14] }) });
if (GD.var.audit) LABEL_AUDIT([2, 10, 20, 30, 40, 50], { show: true });
}
