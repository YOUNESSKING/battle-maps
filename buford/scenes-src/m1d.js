// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds.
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
// M1D (m1-6, m1-7), John Buford #28, MOVE 1 THE WARNING: 30 Aug 1862, Longstreet smashes Pope's flank; Buford's rearguard at Lewis Ford at dusk.
// Style W borrow look (lock v2 = r22), content only. Build (from buford/): python3 kit/build_scene.py m1d manassas m1-6 m1-7 --borrow
// Map `manassas` (z13). Union BLUE ("allies", "us"), Confederates RED ("british", "gb") = SWAPPED from Longstreet #22 (its m1b / m1c coordinates).
// FACTS (FACTS_A 15-16, = Longstreet #22): 30 Aug Pope ordered a pursuit; Longstreet's ~25,000 came out of the woods into his flank; by evening Pope
//   fell back toward Bull Run. Lewis Ford (NPS): Robertson's brigade rode east to cut the retreat, Buford's brigade met it, was outnumbered and driven
//   across the ford; Robertson did not press a pursuit; Pope's army got away. Buford hit in the knee by a spent bullet that day (place HEDGE: the
//   script says "That day"). Lewis Ford (1982,782) LOW +-800 m, on the Bull Run line (1921,760) -> (1961,775) -> (1999,803) -> (1983,849).
// Voice (voice.wav silences; scene s): m1-6 "The next afternoon," 0.03-1.08 | "Pope believed the rebels were retreating," 1.44-3.57 | "and ordered a
//   pursuit." 3.83-4.82 | pause (RED VOLLEY 4.86) | "Longstreet's twenty-five thousand men came out of the woods and smashed into his flank."
//   5.54-10.13 ("came out of the woods" ~7.4, "smashed" ~8.5) | pause (RED VOLLEY 10.16) | "By evening," 10.86-11.47 | "Pope's army was falling back
//   toward Bull Run." 11.91-14.66 ("Bull Run" ~14.1) || m1-7 (from 15.43) "That evening," 15.48-16.05 | "it was Buford's brigade that stood near Lewis
//   Ford," 16.29-19.24 ("Buford's brigade" ~16.9, "Lewis Ford" ~18.5) | "on Bull Run," 19.38-20.24 | pause | "against the Confederate cavalry riding to
//   cut off the retreat." 20.68-23.98 ("the Confederate cavalry" ~21.0) | pause 23.98-24.63 (BLUE + RED VOLLEYS 24.01 / 24.36) | "They were
//   outnumbered and driven back across the ford." 24.63-27.17 ("driven back" ~25.8) | pause 27.17-27.87 (RED VOLLEY 27.21) | "That day," 27.87-28.38 |
//   "Buford was also hit in the knee by a spent bullet." 28.79-31.57 ("in the knee" ~30.0) | pause | "But the Confederate cavalry did not press on,"
//   32.21-34.82 ("did not press on" ~33.8) | "and Pope's army got away across Bull Run." 35.21-37.73 | to 38.54.
// Beats: m1-6 (wide, afternoon): plaque 30 AUGUST 1862 on "The next afternoon"; Jackson's red line on the grade, Longstreet's dimmed line in the woods
//   on his right, Pope's blue boxes in front of Jackson + on Chinn Ridge / Henry Hill; "ordered a pursuit": the blue boxes push at the grade, RED
//   VOLLEY from the grade; "came out of the woods": Longstreet's line goes full colour (banner) and surges east in a wide arc into the blue flank
//   (march, dust); RED VOLLEY in the pause, BW.hit + BW.rout on the blue flank; "falling back toward Bull Run": the blue boxes fall back east
//   toward Henry Hill and Bull Run, red hatching on the ground taken, carved BULL RUN on its word. m1-7 (close on Lewis Ford, dusk with a start
//   value): Buford's brigade (3 cavalry boxes) facing west, his banner on "Buford's brigade"; LEWIS FORD label; "Confederate cavalry": four larger red
//   cavalry boxes charge from the west (tag ROBERTSON = the NPS name of that brigade); volleys both ways in the pause; "driven back across the ford":
//   the blue boxes fall back over the ford, the red follow to it; RED VOLLEY; "in the knee": BW.hit on Buford's box, his banner tilts and stays;
//   "did not press on": the red boxes halt and draw back a little; "got away across Bull Run": blue columns cross at the Stone Bridge (dust).
//   ONE smoke preset (musket.day).
{
const P6 = "m1-6", P7 = "m1-7";
const _p = [at(P6, "The next afternoon"), at(P6, "ordered a pursuit"), at(P6, "came out of the woods"), at(P6, "smashed into his flank"), at(P6, "falling back toward Bull Run"),
  at(P7, "That evening"), at(P7, "Buford's brigade"), at(P7, "Lewis Ford"), at(P7, "on Bull Run"), at(P7, "the Confederate cavalry"), at(P7, "driven back across the ford"),
  at(P7, "in the knee"), at(P7, "did not press on"), at(P7, "got away across Bull Run")];
const W_ = { next: 0.03, purs: 3.83, woods: 7.4, smash: 8.5, fall: 12.4, br: 14.1, eve: 15.48, bb: 16.9, lf: 18.75, onbr: 19.45, cav: 21.0, driven: 25.9, knee: 30.0, press: 33.8, away: 35.21 };
const V1 = 4.86, V2 = 10.16, V3 = 24.01, V4 = 24.45, V5 = 27.21;
const T7 = 15.43;
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, o.until); return id; };
const onLine = (path, d, off = 0) => { let acc = 0; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === path.length - 1) { const q = Math.min(1, (d - acc) / L), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * L * q - uy * off, a[1] + uy * L * q + ux * off]; } acc += L; } };
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const DUST = { dustSize: 14, dustOp: 0.4, trail: false };
const GRADE = ((p) => (p[0][0] < p[p.length - 1][0] ? p.slice().reverse() : p))(GD.bake.rails.find((r) => r.id === "unfinished").path);   // Sudley (NE) end first
// VOLLEY FRONT (Longstreet m1a)
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the whole field (m1-6), then close on Lewis Ford (m1-7)
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [1700, 800, 1.9], CW = [1745, 805, 1.8], CF = [1950, 790, 2.6];
camera(_camH([[0, ...C0], [V1 - 0.2, 1695, 798, 1.95, "sine.inOut"], [W_.woods, 1700, 820, 1.85, "sine.inOut"], [W_.fall, ...CW, "power2.inOut"], [T7 + 0.2, CW[0] + 10, CW[1], 1.82, "sine.inOut"],
  [T7 + 1.5, ...CF, "power2.inOut"], [W_.cav, CF[0] - 10, CF[1] + 4, 2.62, "sine.inOut"], [W_.knee, CF[0], CF[1] - 6, 2.7, "sine.inOut"], [END, CF[0] - 8, CF[1] - 12, 2.66, "sine.inOut"]]));
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque, light (start value), THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("29 AUGUST 1862", 0, null, false); NOW0(PQ); }
B.date("30 AUGUST 1862", W_.next + 0.08); SFX("tick", W_.next + 0.18);
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("dusk", T7 + 0.05, 1.8, 0.45);
BW.legend(0.5, W_.bb + 0.05, [{ name: "Union", sub: "Pope's army", color: "#2c57b7" }, { name: "Confederates", sub: "Jackson and Longstreet", color: "#bc2528" }]);
BW.legend(W_.bb + 0.1, END + 1, [   // full r1: no 1.5 s gap without the key over the slide
{ name: "Union", sub: "Buford's brigade", color: "#2c57b7" }, { name: "Confederates", sub: "cavalry", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-6: Jackson (grade), Longstreet (dimmed, woods), Pope's boxes; the pursuit; Longstreet's surge; the fall back
// ---------------------------------------------------------------------------------------------------------------------------------
const JD = [30, 100, 170, 240], JIDS = ["j1", "j2", "j3", "j4"];
JD.forEach((d, i) => UNIT(JIDS[i], "british", onLine(GRADE, d, 13), "infantry", { ech: "XX" }));
const SLOT = { c0: [1604, 952], c1: [1596, 905], c2: [1590, 856], c3: [1555, 880], c4: [1597, 806], c5: [1545, 822] };   // = m1c's end
const SURGE = { c0: [1704, 922], c1: [1696, 872], c2: [1694, 818], c3: [1648, 878], c4: [1668, 772], c5: [1620, 812] };
const HIDE = "brightness(.5) saturate(.45) opacity(.45)";
Object.entries(SLOT).forEach(([id, p]) => { UNIT(id, "british", p, "infantry", { ech: "X" }); gsap.set(B.units[id].el.querySelector(".blk"), { filter: HIDE }); });
// the pursuit (Porter's attack at the grade) from frame 0, then the flank on Chinn Ridge / Bald Hill, Henry Hill
const PU = { a1: [[1722, 760], [1662, 712]], a2: [[1752, 728], [1690, 684]], a3: [[1780, 700], [1716, 652]] };
Object.entries(PU).forEach(([id, r]) => UNIT(id, "allies", r[0], "infantry", { ech: "X" }));
Object.entries(PU).forEach(([id, r], i) => march(id, r, 0.3 + 0.15 * i, V1 - 0.35 - 0.3 - 0.15 * i, DUST));
const FL = { f1: [1735, 808], f2: [1752, 858], hh: [1812, 768] };
Object.entries(FL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "X" }));
BANNER("pope", "John Pope", "us", [1846, 708], W_.purs - 0.6, { side: "ne", until: T7 - 0.2 });
VFRONT(JIDS.slice(0, 3).map((id, i) => onLine(GRADE, JD[i], 13)), PU.a2[1], V1, { seed: 61, shake: ["a1", "a2", "a3"] });
Object.entries(PU).forEach(([id, r], i) => BW.hit(id, V1 + 0.35 + 0.08 * i, { from: onLine(GRADE, JD[i], 13), at: r[1], loss: 0.1, marks: 2, until: T7 }));
// "came out of the woods": full colour + banner, the surge east (dust)
Object.keys(SLOT).forEach((id, i) => { tl.to(B.units[id].el.querySelector(".blk"), { filter: "brightness(1) saturate(1) opacity(1)", duration: 0.4 }, W_.woods + 0.05 * i);
  march(id, [SLOT[id], [(SLOT[id][0] + SURGE[id][0]) / 2, (SLOT[id][1] + SURGE[id][1]) / 2 + (i % 2 ? 6 : -6)], SURGE[id]], W_.woods + 0.2 + 0.1 * i, V2 - 0.35 - W_.woods - 0.2 - 0.1 * i, DUST); });
BANNER("longstreet", "James Longstreet", "gb", "c3", W_.woods + 0.1, { side: "sw", until: T7 - 0.2 }); SFX("hit", W_.woods + 0.15);
VFRONT([SURGE.c4, SURGE.c2, SURGE.c1, SURGE.c0], FL.f2, V2, { seed: 102, shake: ["f1", "f2"] });
["f1", "f2"].forEach((id, i) => BW.hit(id, V2 + 0.3 + 0.1 * i, { from: SURGE.c2, at: FL[id], loss: 0.12, marks: 2, until: T7 }));
// "falling back toward Bull Run": the blue boxes go back east to Henry Hill and Bull Run; the pursuit wave and the flank rout first
["f1", "f2"].forEach((id, i) => BW.rout(id, W_.fall - 1.0 + 0.15 * i, { dir: [0.9, -0.3], n: 4, seed: 70 + i }));
const BACK = { a1: [1838, 742], a2: [1862, 708], a3: [1888, 676], hh: [1850, 786] };
Object.entries(BACK).forEach(([id, p], i) => { const p0 = id === "hh" ? FL.hh : PU[id][1]; march(id, [p0, p], W_.fall + 0.1 + 0.12 * i, 2.4, DUST); });
Object.entries(SURGE).forEach(([id, p], i) => march(id, [p, [p[0] + 40, p[1] - 10]], W_.fall + 0.6 + 0.08 * i, 2.2, DUST));
HATCH([[[1620, 700], [1720, 676], [1790, 720], [1800, 800], [1780, 880], [1720, 950], [1630, 930]]], "british", W_.fall + 0.6, { hold: Math.max(0.9, T7 - 0.75 - W_.fall - 1.1) });   // full r1: gone before the slide
RIVER("bull_run", "Bull Run", W_.br, { near: [1916, 700], s: 1.0 });
// hand-off to m1-7: the field units step out under the push in
// full r1 (critic A nice 3): they faded at ~50 % DURING the slide (a ghosted half-dissolve 222.8-223.8): now out before the camera moves (the slide starts T7 + 0.2)
hideU([...JIDS, ...Object.keys(SLOT), "a1", "a2", "a3", "hh", "f1", "f2"], T7 - 0.25);
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-7: Lewis Ford at dusk
// ---------------------------------------------------------------------------------------------------------------------------------
const BU0 = { u0: [1925, 792], u1: [1948, 815], u2: [1975, 838] }, BU1 = { u0: [1945, 758], u1: [1978, 770], u2: [2010, 792] };
Object.entries(BU0).forEach(([id, p], i) => UNITF(id, "allies", p, "cavalry", { ech: "X", t: T7 + 0.5 + 0.1 * i }));
B.move("u1", T7 + 1.2, 2.5, 1946, 812); B.move("u0", T7 + 1.4, 2.5, 1922, 789);   // the troopers form to face west
const BUF = BANNER("buford", "John Buford", "us", "u1", W_.bb + 0.05, { side: "nw" }); SFX("hit", W_.bb + 0.1);
PLACE_LABEL("Lewis Ford", PLACE("lewis_ford"), W_.lf + 0.05, { dx: 78, dy: 40, size: 26 });
RIVER("bull_run", "Bull Run", W_.onbr, { near: [2045, 900], s: 1.0 });
const RC = { r0: [[1790, 800], [1898, 822]], r1: [[1810, 860], [1921, 845]], r2: [[1840, 915], [1948, 868]], r3: [[1768, 860], [1873, 850]] };   // halt ~40 screen px short
const RCF = { r0: [1928, 800], r1: [1952, 822], r2: [1972, 850], r3: [1900, 832] };   // each straight on to the ford (no crossing paths)
Object.entries(RC).forEach(([id, r], i) => { UNITF(id, "british", r[0], "cavalry", { ech: "X", t: W_.cav - 0.15 + 0.1 * i, fade: 0.3, name: i === 0 ? "ROBERTSON" : undefined, nameAt: i === 0 ? W_.cav + 0.05 : undefined });
  if (i === 0) { const tg = B.units[id].el.querySelector(".tag"); if (tg) tg.style.fontSize = (parseFloat(tg.style.fontSize) * 1.35).toFixed(1) + "px"; }   // full r1 (critic B #8)
  gsap.set(B.units[id].el.querySelector(".blk"), { scale: 1.15, transformOrigin: "50% 50%" });
  march(id, r, W_.cav + 0.2 + 0.12 * i, V3 - 0.35 - W_.cav - 0.2 - 0.12 * i, DUST); });
VFRONT(Object.values(BU0), RC.r1[1], V3, { seed: 33, shake: ["r0", "r1", "r2"] });
VFRONT([RC.r0[1], RC.r1[1], RC.r2[1]], BU0.u1, V4, { seed: 34, shake: ["u0", "u1", "u2"] });
["r0", "r1", "r2"].forEach((id, i) => BW.hit(id, V3 + 0.3 + 0.07 * i, { from: BU0["u" + i], at: RC[id][1], loss: 0.06, marks: 2, until: END }));
// "driven back across the ford": the blue boxes go back over the ford, the red follow to it
Object.keys(BU0).forEach((id, i) => march(id, [i === 0 ? [1922, 789] : i === 1 ? [1946, 812] : BU0[id], BU1[id]], W_.driven + 0.35 * i, 1.4, DUST));   // each straight over the run
Object.entries(RC).forEach(([id, r], i) => march(id, [r[1], RCF[id]], W_.driven + 0.3 + 0.1 * i, 1.4, DUST));
VFRONT([RCF.r0, RCF.r1], BU1.u1, V5, { seed: 35, shake: ["u0", "u1"] });
// "hit in the knee": BW.hit on Buford's box; his banner tilts and stays
BW.hit("u1", W_.knee + 0.05, { from: RCF.r1, at: BU1.u1, loss: 0.04, marks: 1 });
{ const bn = BUF && BUF.firstElementChild;
  if (bn) { tl.to(bn, { rotation: 9, transformOrigin: "50% 100%", duration: 0.25, ease: "power2.out" }, W_.knee + 0.08); tl.to(bn, { rotation: 5, duration: 0.6, ease: "sine.inOut" }, W_.knee + 0.4); } }
SFX("hit", W_.knee + 0.08); K.shake(W_.knee + 0.08, 3, 0.25);
// "did not press on": the red boxes halt and draw back a little
Object.entries(RCF).forEach(([id, p], i) => march(id, [p, [p[0] - 22, p[1] + 8]], W_.press + 0.2 + 0.1 * i, 1.6, { ...DUST, dustOp: 0.25 }));
// "got away across Bull Run": blue columns cross at the Stone Bridge on the turnpike (dust)
const SB = [[1812, 722], [1860, 708], [1922, 690], [1997, 666], [2060, 648]];
["s0", "s1", "s2"].forEach((id, i) => { UNITF(id, "allies", SB[0], "infantry", { ech: "XX", t: W_.away - 0.3 + 0.35 * i, fade: 0.3 });
  march(id, SB.slice(0, 5 - i), W_.away + 0.35 * i, 2.6 - 0.2 * i, DUST); });
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~1.9 / 2.6); wind north-east
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.2, wind: [24, -28] }) });
if (GD.var.audit) LABEL_AUDIT([2, 7, 12, 17, 22, 27, 32, 37], { show: true });
}
