// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-longstreet-ref/m2c.js.
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M2B (m2-2), Custer #23, MOVE 2 THE SWEEP: Early's dawn attack at Cedar Creek, 19 Oct 1864. Style W borrow look (LOCK v2 = r22), content only.
// Build (from custer/): python3 kit/build_scene.py m2b cedar m2-2 m2-2 --borrow ; python3 tools/flag_dates.py m2b
// Map `cedar` (z13). Map px: Belle Grove 1244,1030 (painted house, no name); Middletown 1379,979 (baked name E of it); pike bridge 1155,1139.
// FACTS (FACT_NOTES / FACTCHECK_B): ~5 AM (Wert ~5:40) out of a thick fog; Gordon's columns (over the North Fork, from the east) and Kershaw
//   (over Cedar Creek, from the south) hit the VIII Corps camps, then the XIX; two corps broke; by late morning the army was pushed back past
//   (north-east of) Middletown; ~20 guns lost; Custer's division on the far Union right facing Rosser.
// FOG: confirmed in the sources, but the kit has no fog asset for `cedar` (kit/weather has none; W.fog without its map layer is only a white veil,
//   which the look lock forbids): dawn light only.
// Frame 0 = m2a's last frame (night, camera 1214,1112 x2.12): the camps, Custer's six boxes on the right, Gordon's three boxes south-east of the
//   camps, Kershaw's two at Hupp's Hill. Last frame = m2b2's frame 0 (camera 1180,960 x1.6).
// Beats (spoken words):
//   "about five in the morning": dawn comes up, the watch 5:00. "Early's men struck": the red columns close in (Gordon from the east and south-east,
//   Kershaw over the creek from the south); volley 1 in the pause after "struck." at the VIII Corps camps; "Two Union corps were caught in their
//   camps and broke": VIII Corps routs, the red line moves into the camps; volley 2 in the pause after "broke." at the XIX Corps; XIX routs.
//   "By late morning": the camera pulls back; "pushed back": the VI Corps falls back north, the rallied boxes re-appear north-east of the town;
//   the red line comes up to Middletown; "Middletown": a focus light on the town; "lost about twenty guns": the two blue gun boxes go grey
//   (captured), caption ~20 UNION GUNS LOST. "Out on the far right": the camera goes west; "Custer's division": his banner; "facing Rosser
//   again": Rosser's boxes ride up the Back Road side with his banner (the Tom's Brook pay-off); "falling back": the camera pulls back wide.
{
const P = "m2-2";
const T_FIVE = at(P, "about five"), T_FOG = at(P, "thick fog"), T_STRUCK = at(P, "men struck"), T_TWO = at(P, "Two Union corps"), T_BROKE = at(P, "and broke"),
  T_LATE = at(P, "By late morning"), T_PUSHED = at(P, "pushed back"), T_MID = at(P, "Middletown"), T_LOST = at(P, "had lost"), T_20 = at(P, "about twenty guns"),
  T_FAR = at(P, "Out on the far right"), T_CDIV = at(P, "Custer's division"), T_ROSS = at(P, "facing Rosser again"), T_ROSN = at(P, "Rosser again"),
  T_WATCH = at(P, "could only watch"), T_FALL = at(P, "falling back");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night" });
LIGHT("morning", T_FIVE + 0.05, 4.0, 0.4);
const _CK = [[0, 1214, 1112, 2.12], [T_STRUCK, 1230, 1130, 2.1], [T_BROKE, 1240, 1110, 2.05, "sine.inOut"], [T_LATE, 1244, 1106, 2.05],
  [T_MID + 0.3, 1290, 1000, 1.65, "power2.inOut"], [T_FAR, 1286, 1000, 1.65], [T_CDIV + 0.4, 1040, 960, 1.9, "power2.inOut"], [T_WATCH, 1050, 960, 1.9],
  [END - 0.2, 1180, 960, 1.6, "power2.inOut"], [END, 1180, 960, 1.6]];
camera([_CK[0]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// plaque + the watch; THE ARMIES on screen at frame 0 (as m2a ends)
BW.dateNow("19 OCTOBER 1864");
BW.time(T_FIVE + 0.1, { hands: "05:00", header: "19 OCTOBER 1864" }); SFX("tick", T_FIVE + 0.2);
BW.legend(0, END + 1, [{ name: "Union", sub: "Sheridan's army", color: "#2c57b7" }, { name: "Confederates", sub: "Early's army", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2a ends)
const CAMP = { v1: [1230, 1135], v2: [1285, 1100], x1: [1185, 1075], x2: [1205, 1010], s1: [1270, 950], s2: [1325, 935] };
Object.entries(CAMP).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XXX" }));
const CAV = { c1: [930, 880], c2: [965, 925], c3: [1000, 970], c4: [985, 860], c5: [1020, 905], c6: [1055, 950] };
Object.entries(CAV).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
const GUN = { gA: [1292, 1058], gB: [1200, 1112] };
Object.entries(GUN).forEach(([id, p], i) => UNIT(id, "allies", p, "artillery", { ech: "", t: T_FIVE + 0.4 + i * 0.15 }));   // the camps' guns show with the light
const R0 = { g1: [1330, 1205], g2: [1290, 1250], g3: [1240, 1290], k1: [1000, 1170], k2: [1030, 1218] };
Object.entries(R0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
// "Early's men struck": the red columns close in on the VIII Corps camps (Gordon east / south-east, Kershaw over Cedar Creek from the south)
const R1 = { g1: [1338, 1140], g2: [1312, 1178], g3: [1272, 1205], k1: [1158, 1176], k2: [1200, 1198] };
// fix r1 (flash-sync gate, film frames 10518 / 10616): every firing box stands still >= 0.3 s before its volley (a box still marching
// on the frame before the ripple-first shot moved its pink X edges = "new warm px")
march("g1", [R0.g1, R1.g1], T_FOG - 1.4, 2.2, { trail: false, dustSize: 14, dustOp: 0.3 });
march("g2", [R0.g2, R1.g2], T_FOG - 1.2, 2.0, { trail: false, dustSize: 14, dustOp: 0.3 });
march("g3", [R0.g3, R1.g3], T_FOG - 1.0, 1.8, { trail: false, dustSize: 14, dustOp: 0.3 });
march("k1", [R0.k1, [1080, 1188], R1.k1], T_FOG - 1.6, 2.6, { trail: false, dustSize: 14, dustOp: 0.3 });
march("k2", [R0.k2, [1110, 1220], R1.k2], T_FOG - 1.5, 2.6, { trail: false, dustSize: 14, dustOp: 0.3 });
// volley 1 in the pause after "struck." (4.06-4.65): Gordon at VIII Corps (v2), Kershaw at v1
const V1 = 4.1, V1b = 4.36;
VFRONT([R1.g1, R1.g2, R1.g3], CAMP.v2, V1, { seed: 311, shake: ["v1", "v2"] });
VFRONT([R1.k1, R1.k2], CAMP.v1, V1b, { seed: 312, shake: ["v1"] });
BW.hit("v2", V1 + 0.4, { from: R1.g2, at: CAMP.v2, loss: 0.14, marks: 2, shaken: true, until: T_FAR });
BW.hit("v1", V1b + 0.35, { from: R1.k2, at: CAMP.v1, loss: 0.14, marks: 2, shaken: true, until: T_FAR });
// "Two Union corps were caught in their camps and broke": VIII Corps routs north-west, the red line moves into its camps
BW.rout("v2", T_TWO + 0.9, { dir: [-0.55, -0.85], n: 4 });
BW.rout("v1", T_TWO + 1.15, { dir: [-0.45, -0.9], n: 4 });
const R2 = { g1: [1338, 1095], g2: [1300, 1118], g3: [1258, 1142], k1: [1178, 1140], k2: [1218, 1172] };
Object.keys(R2).forEach((id, i) => march(id, [R1[id], R2[id]], T_TWO + 1.3 + i * 0.08, 1.0, { trail: false, dustSize: 16, dustOp: 0.4 }));
// volley 2 in the pause after "broke." (7.33-7.92): at the XIX Corps; XIX routs
const V2 = 7.36;
VFRONT([R2.k1, R2.g3, R2.g2], CAMP.x1, V2, { seed: 313, shake: ["x1", "x2"] });
BW.hit("x1", V2 + 0.4, { from: R2.k1, at: CAMP.x1, loss: 0.14, marks: 2, until: T_FAR });
BW.hit("x2", V2 + 0.5, { from: R2.g3, at: CAMP.x2, loss: 0.1, marks: 1, until: T_FAR });
BW.rout("x1", T_LATE + 0.3, { dir: [0.1, -1], n: 4 });
BW.rout("x2", T_LATE + 0.55, { dir: [0.3, -0.95], n: 4 });
// "By late morning ... pushed back past Middletown": the VI Corps falls back north; the rallied VIII / XIX boxes show north-east of the town;
// the red line comes up to Middletown (focus on the town)
const B3 = { s1: [1290, 852], s2: [1362, 842] };
march("s1", [CAMP.s1, B3.s1], T_LATE + 0.6, 2.6, { trail: false, dustSize: 14, dustOp: 0.3 });
march("s2", [CAMP.s2, B3.s2], T_LATE + 0.8, 2.6, { trail: false, dustSize: 14, dustOp: 0.3 });
UNIT("u1", "allies", [1432, 850], "infantry", { ech: "XXX", t: T_PUSHED + 0.2 });
UNIT("u2", "allies", [1500, 866], "infantry", { ech: "XXX", t: T_PUSHED + 0.4 });
const R3 = { g1: [1402, 1032], g2: [1350, 1022], g3: [1310, 1008], k2: [1250, 1078], k1: [1196, 1062] };
Object.keys(R3).forEach((id, i) => march(id, [R2[id], R3[id]], T_LATE + 1.0 + i * 0.12, 3.0, { trail: false, dustSize: 16, dustOp: 0.35 }));
focus([1378, 982], 60, T_MID + 0.05, T_LOST + 0.4);
BW.date("19 OCTOBER 1864", T_LATE + 0.1);   // "late morning": back to the date (no clock time spoken until "half past ten", m2b2)
// "had lost about twenty guns": the camps' two gun boxes go grey (captured); caption
// fix r1 (critic A 10): captured = grey with a RED edge (now Confederate-held), so they no longer read as Union guns behind the red line
const REDEDGE = (id) => { B.units[id].el.querySelector(".blk").parentElement.lastElementChild.style.boxShadow = "0 0 0 3px #bc2528"; };
BW.captured("gA", T_LOST + 0.3); REDEDGE("gA"); BW.captured("gB", T_LOST + 0.5); REDEDGE("gB");
B.caption("ABOUT 20 UNION GUNS LOST", T_20 + 0.05, T_20 + 3.0);
// "Out on the far right, Custer's division was facing Rosser again": his banner; Rosser's boxes come up from the south-west with his banner
const CUS = BANNER("custer", "George A. Custer", "us", "c5", T_CDIV + 0.05, { side: "nw" });
const RO = { ro1: [832, 952], ro2: [866, 1002], ro3: [900, 1050] };
Object.entries(RO).forEach(([id, p], i) => { UNIT(id, "british", [p[0] - 70, p[1] + 50], "cavalry", { ech: "", t: T_ROSS - 0.4 + i * 0.1 });
  march(id, [[p[0] - 70, p[1] + 50], p], T_ROSS - 0.3 + i * 0.1, 1.6, { trail: false, dustSize: 18, dustOp: 0.45 }); });
const ROS = BANNER("rosser", "Thomas Rosser", "gb", "ro2", T_ROSN + 0.05, { side: "sw" });
PULSE(ROS.firstElementChild, T_ROSN + 0.6);
["c1", "c2", "c3"].forEach((id, i) => PULSE(BLK(id), T_ROSN + 0.3 + i * 0.08, 1.15));
// "could only watch the army falling back": the camera pulls back wide; the Union line to the north edges back
["s1", "s2", "u1", "u2"].forEach((id, i) => B.move(id, T_FALL - 0.4 + i * 0.1, 1.6, (id in B3 ? B3[id][0] : id === "u1" ? 1432 : 1500), (id in B3 ? B3[id][1] : id === "u1" ? 850 : 866) - 10));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 21], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.07, wind: [30, -30] }) });
}
