// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M1B (m1-3), Custer #23, MOVE 1 THE COUNTERCHARGE: the dismounted fight at the Rummel farm, ~1 PM 3 July 1863. Style W borrow look (lock v2 = r22).
// Build (from custer/): python3 kit/build_scene.py m1b gettys m1-3 m1-3 --borrow
// FACTS (FACT_NOTES): ~1 PM fight at the Rummel farm, dismounted Michigan men behind fences; Spencer repeaters (5th Michigan + two companies of
//   the 6th -> "most of the 5th Michigan"), 7 shots; Jenkins's dismounted men at the barn; Pennington's battery vs Stuart's guns (Breathed on
//   Cress Ridge, GEO ecf/breathed_battery 1812,523); ammunition ran low, they fell back, the 1st Virginia charged mounted.
// gettys map px: Rummel barn 1785,594; Cress Ridge 1805,493; 1st NJ (west end of the Union line) 1791,647; Michigan monument 1845,687.
// m1-3 (close, s 3.0): frame 0 = red dismounted boxes at the barn, the blue line (dismounted) south of it, the two batteries quiet.
//   "one o'clock": the watch 1:00; "the Rummel farm": label; "Custer put his men on foot": his banner; "behind the fences": an ink trace along the
//   fence line, the first carbine volley (in the pause after "fences,"); "5th Michigan": tag; "Spencer repeating rifles": caption; volley 2 + the
//   red answer in the pause after "reloading."; "held off the Confederates at the barn": volley 3, the red boxes hit; "Custer's own battery
//   duelled": both gun boxes named + lit, an ink exchange between them + pulses (no firing: one smoke preset per scene = musket; full r1 B5);
//   "ammunition ran low": the blue line pulls back south; "Stuart's mounted Virginians charged": the red mounted box comes down off the ridge (dust).
// Volley onsets in the voice pauses (silencedetect on voice.wav, scene s): 3.36-4.08, 6.40-6.80, 12.59-13.32, 15.28-15.81, 19.87-20.44.
{
const P = "m1-3";
const T_ONE = at(P, "one o'clock"), T_RUM = at(P, "the Rummel farm"), T_CPUT = at(P, "Custer put his men"), T_FENCE = at(P, "behind the fences"),
  T_5TH = at(P, "5th Michigan"), T_SPEN = at(P, "Spencer repeating rifles"), T_SEVEN = at(P, "seven shots"), T_HELD = at(P, "They held off"),
  T_BARN = at(P, "at the barn"), T_BATT = at(P, "Custer's own battery"), T_SG = at(P, "Stuart's guns"), T_DUEL = at(P, "duelled"), T_RIDGE = at(P, "up on the ridge"), T_LOW = at(P, "ammunition ran low"),
  T_FELL = at(P, "they fell back"), T_VA = at(P, "Stuart's mounted Virginians");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
camera([[0, 1792, 600, 2.32], [1.7, 1796, 632, 2.9, "power2.inOut"], [T_FENCE, 1794, 636, 3.0], [T_HELD, 1798, 636, 3.05, "power2.inOut"], [T_BATT - 0.2, 1805, 628, 2.75, "power2.inOut"],
  [T_LOW, 1800, 632, 2.8], [END, 1796, 640, 2.95, "power2.inOut"]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// VOLLEY FRONT (Longstreet pattern): the shots run along the WHOLE front of the firing boxes (muzzle edges, out to the outer box edges)
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// plaque, the watch, THE ARMIES
BW.dateNow("JULY 1863");
// cut continuity (audit): the watch (11:00) and THE ARMIES are on screen at frame 0, as m1a ends
BW.time(0, { hands: "11:00", header: "JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
BW.time(T_ONE + 0.05, { hands: "13:00", header: "JULY 1863" }); SFX("tick", T_ONE + 0.15);
BW.legend(0, END + 1, [{ name: "Union", sub: "Gregg + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: red dismounted boxes at the barn, the blue dismounted line south of it, the two batteries
const RB = [["r1", [1744, 604]], ["r2", [1788, 616]], ["r3", [1832, 606]]];
// cut continuity (audit): frame 0 = m1a's last frame (Stuart's four boxes on Cress Ridge, dimmed in the woods; Custer's four + Gregg's two by
// the Hanover Road; the three banners); over "At about one o'clock" the camera comes in and the boxes move to the Rummel fight
const R0 = { r3: [1838, 500], r2: [1784, 488], r1: [1730, 478] }, B0 = { b3: [1812, 758], b2: [1758, 748], b1: [1704, 738] };
RB.forEach(([id, p], i) => { UNIT(id, "british", R0[id], "cavalry", { ech: "II" }); gsap.set(BLK(id), { filter: "brightness(.72) saturate(.7)" });
  tl.to(BLK(id), { filter: "brightness(1) saturate(1)", duration: 1.0 }, 0.3 + i * 0.1);
  march(id, [R0[id], [(R0[id][0] + p[0]) / 2, (R0[id][1] + p[1]) / 2 + 10], p], 0.15 + i * 0.12, 1.7, { dustSize: 18, dustOp: 0.3, trail: false });
  B.move(id, 2.2 + i * 0.3, 3, p[0], p[1] + 4); });
UNIT("s4", "british", [1676, 466], "cavalry", { ech: "X" }); gsap.set(BLK("s4"), { filter: "brightness(.72) saturate(.7)" }); hideU(["s4"], 0.5);
[["c4", [1650, 726]], ["g1", [1882, 772]], ["g2", [1898, 836]]].forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" })); hideU(["c4", "g1", "g2"], 0.5);
const BL = [["b1", [1742, 640]], ["b2", [1790, 650]], ["b3", [1838, 644]]];   // audit: ~80-90 screen px from the barn boxes (r22 volley geometry: short burst band)
BL.forEach(([id, p], i) => { UNIT(id, "allies", B0[id], "cavalry", { ech: "II", name: i === 1 ? "5TH MICHIGAN" : "", nameAt: T_5TH + 0.05 });
  march(id, [B0[id], p], 0.2 + i * 0.12, 1.6, { dustSize: 16, dustOp: 0.3, trail: false }); B.move(id, 2.2 + i * 0.3, 3, p[0], p[1] - 4); });
BANNER("stuart", "Jeb Stuart", "gb", "r3", 0, { side: "se", until: 0.9 });
BANNER("gregg", "David Gregg", "us", "g1", 0, { side: "ne", until: 0.9 });
BANNER("custer", "George A. Custer", "us", "b2", 0, { side: "nw", until: 0.9 });
const BPOS = Object.fromEntries(BL.map(([id, p]) => [id, [p[0], p[1] - 4]])), RPOS = Object.fromEntries(RB.map(([id, p]) => [id, [p[0], p[1] + 4]]));
UNIT("gb", "allies", [1912, 768], "artillery", { ech: "", t: 1.2, name: "CUSTER'S GUNS", nameAt: T_BATT + 0.1 });
UNIT("gr", "british", [1846, 530], "artillery", { ech: "", t: 1.3, name: "STUART'S GUNS", nameAt: T_SG + 0.1 });
PLACE_LABEL("Rummel farm", [1785, 594], T_RUM + 0.05, { dx: 0, dy: -62, size: 24 });
// "Custer put his men on foot": his banner beside the line (east, off the action)
const CUS = BANNER("custer", "George A. Custer", "us", "b3", T_CPUT + 0.05, { side: "se" });   // audit: the gun box (gb) moved SE so the banner no longer hides it after the fall-back
// "behind the fences": the fence line (ink), then the first volley in the pause after it
{ const pts = []; for (let x = 1716; x <= 1866; x += 10) pts.push([x, 627.5]); inkTrace(pts, T_FENCE + 0.1, T_FENCE + 3.2, 2.4).setAttribute("stroke", "#efe3c8"); }
const BF = () => BL.map(([id]) => BPOS[id]), RF = () => RB.map(([id]) => RPOS[id]);
const V1 = 6.45, V2 = 12.65, VR = 13.0, V3 = 15.40, VR2 = 19.92;   // audit: onsets inside the measured pauses 12.62-13.32, 15.36-15.81
VFRONT(BF(), [1788, 610], V1, { seed: 131, shake: ["r1", "r2", "r3"] });
B.caption("SPENCER REPEATERS · 7 SHOTS WITHOUT RELOADING", T_SPEN + 0.05, T_SPEN + 3.4);
VFRONT(BF(), [1788, 610], V2, { seed: 132, shake: ["r1", "r2", "r3"], span: 0.22 });
VFRONT(RF(), [1790, 676], VR, { seed: 231, span: 0.2 });
RB.forEach(([id], i) => BW.hit(id, V2 + 0.35 + i * 0.08, { from: BPOS.b2, at: RPOS[id], loss: 0.1, marks: 2, until: END }));
// "They held off the Confederates at the barn": volley 3, the red boxes are hit again and hold at the barn
VFRONT(BF(), [1788, 610], V3, { seed: 133, shake: ["r1", "r2", "r3"] });
RB.forEach(([id], i) => BW.hit(id, V3 + 0.35 + i * 0.08, { from: BPOS.b2, at: RPOS[id], loss: 0.12, marks: 2, shaken: i === 1, until: END }));
focus([1788, 612], 80, T_BARN + 0.05, T_BATT - 0.2);
// the gun duel (critic B5, full r1): both batteries named + lit, an ink exchange between them on "duelled" (not fired: one smoke
// preset per scene = musket, and no musket flashes for guns): blue gun -> ridge, ridge -> blue gun, again; each box pulses as it "fires"
focus([1880, 650], 150, T_BATT + 0.05, T_LOW - 0.2);
const ARC = (a, b, bend, n = 14) => { const m = [(a[0] + b[0]) / 2 + bend[0], (a[1] + b[1]) / 2 + bend[1]];
  return [...Array(n + 1)].map((_, k) => { const u = k / n; return [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1]]; }); };
const GB = [1906, 756], GR = [1852, 542];
[[GB, GR, [96, 0], T_DUEL + 0.05], [GR, GB, [78, 0], T_DUEL + 0.75], [GB, GR, [96, 0], T_RIDGE + 0.1], [GR, GB, [78, 0], T_RIDGE + 0.8]].forEach(([a, b, bend, t]) =>
  inkTrace(ARC(a, b, bend), t, t + 1.3, 2.0).setAttribute("stroke", "#efe3c8"));
[["gb", T_BATT + 3.6], ["gr", T_SG + 3.6]].forEach(([id, t]) => tl.to(B.units[id].el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, t));   // tags ~3.5 s (m1c has none)
PULSE(BLK("gb"), T_DUEL + 0.05); PULSE(BLK("gr"), T_DUEL + 0.75); PULSE(BLK("gb"), T_RIDGE + 0.1); PULSE(BLK("gr"), T_RIDGE + 0.8);
// the red boxes answer once more as the blue fire slackens
VFRONT(RF(), [1790, 676], VR2, { seed: 232, span: 0.22 });
BL.forEach(([id], i) => BW.hit(id, VR2 + 0.35 + i * 0.08, { from: RPOS.r2, at: BPOS[id], loss: 0.06, marks: 1, until: END }));
// "ammunition ran low, they fell back": the blue line pulls back south toward the guns
const BBACK = { b1: [1756, 718], b2: [1804, 726], b3: [1852, 736] };   // = m1c frame 0
BL.forEach(([id], i) => march(id, [BPOS[id], BBACK[id]], T_LOW + 0.5 + i * 0.12, 2.2, { dustSize: 14, dustOp: 0.25, trail: false }));
// "Stuart's mounted Virginians charged after them": the red mounted box comes down off the ridge east of the barn (dust)
UNIT("va", "british", [1800, 530], "cavalry", { ech: "II", t: T_FELL + 0.2, name: "1ST VIRGINIA", nameAt: T_VA + 0.4 });
march("va", [[1800, 530], [1850, 560], [1868, 612], [1856, 640], [1840, 662]], T_VA + 0.15, END - T_VA - 0.1, { dustSize: 24, dustOp: 0.45, trail: false });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.92, wind: [30, -30] }) });
}
