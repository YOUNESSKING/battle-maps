// ---- LBH COMMON (same block in k1b..k2c): flash-sync volley wrapper + camera holds (Hancock m2a pattern), the village lodges, VFRONT ----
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
// VFRONT: one volley along the whole front of `boxes` (map px) toward `foe`, every carbine square to the front (no converging jets)
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// the village (Custer #23 end.js): lodge marks along the WEST bank, village south 1686,1234 .. north 1335,638
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_SVG = `<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`;
const VILLAGE = () => LODGES.map(([x, y]) => { const el = GG.pin(LODGE_SVG, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
const ARMIES = [{ name: "7th Cavalry", sub: "Custer's regiment", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }];
const RENO_HILL = [1766, 1050];
// ---- end LBH COMMON ----
// K1B (ch1-4), Battle 27 "After the Little Bighorn", CHAPTER 1: 25 June 1876, the regiment splits in three; Reno's charge on the south end of the
// village; Gall's family killed; the warriors pour out; Reno's men run back across the river and up the bluffs (Reno Hill).
// Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from littlebighorn/): python3 kit/build_scene.py k1b lbh ch1-4 ch1-4 --borrow
// Map `lbh` (z14, 149 px/km, no roads, no baked names). Map px: Ford A 1728,1366; village south 1686,1234; Reno timber 1638,1033; retreat ford
//   1667,1047; Reno Hill 1766,1050; Weir Point 1581,825; Reno Creek in from the east (~1800-2200, y 1300-1400).
// FACTS (FACT_NOTES A/B): ~600 men, three battalions (Reno, Benteen, Custer) + the pack train; Reno ~3 companies charged the south end ~2:30-3 pm
//   ("about half past two", spoken); Gall's two wives and three children killed in the first attack (spoken); Reno's retreat across the river to
//   the bluffs within an hour, dozens dead. Reno: no photograph in assets (arch_reno.jpg missing) -> name tag RENO. Benteen not named here: no tag.
// Voice pauses (scene s): 1.24-1.62, 5.24-5.82, 7.18-7.62, 11.56-12.12, 16.10-16.67, 18.48-18.90, 23.94-24.38, 26.20-end 26.94.
// Beats: frame 0 the regiment rides in from the south-east along Reno Creek (Custer's banner), plaque JUNE 1876 -> 25 JUNE 1876 on "twenty-fifth
//   of June"; "about six hundred men": caption; "into three parts": the split (Reno toward Ford A, Benteen south-west off the map, Custer north
//   along the bluffs), three thin blue arrows; "half past two": the watch 2:30; "Major Marcus Reno": RENO tag, his three boxes cross Ford A and
//   charge NW at the south end of the village; blue carbines in the pause 11.56; "Gall's two wives": GALL tag on a red box at the south lodges, the
//   south lodges dim (restrained, no slam); "Warriors poured out": red mounted boxes out of the lodges in front of and round Reno's line; red fire
//   in the pause 18.48; "running back across the river": Reno's boxes break back along the river, over the retreat ford and up the bluffs (hit
//   marks, one box wiped); "the bluffs": label RENO HILL; red fire at the ford in the pause 23.94; "dozens of dead": the wiped box's marks.
{
const P = "ch1-4";
const T_25 = at(P, "twenty-fifth of June"), T_SPLIT = at(P, "Custer split"), T_600 = at(P, "about six hundred men"), T_THREE = at(P, "into three parts"),
  T_230 = at(P, "half past two"), T_RENO = at(P, "Major Marcus Reno"), T_SOUTH = at(P, "the south end of the village"), T_GALL = at(P, "Gall's two wives"),
  T_KILL = at(P, "were killed"), T_POUR = at(P, "Warriors poured out"), T_HOUR = at(P, "within an hour"), T_RUN = at(P, "running back across the river"),
  T_BLUFF = at(P, "up the bluffs"), T_DEAD = at(P, "leaving dozens of dead");
const V1 = 11.62, V2 = 18.52, V3 = 23.98;   // voice pauses
const S = 1.6;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.25 });
const _CK = [[0, 1900, 1140, 1.15], [T_600, 1880, 1150, 1.15], [T_THREE + 1.8, 1760, 1220, 1.35, "power2.inOut"], [T_230 + 0.4, 1700, 1260, S, "sine.inOut"],
  [T_POUR + 1.0, 1690, 1250, S], [T_RUN + 1.2, 1720, 1190, 1.5, "sine.inOut"], [END, 1730, 1170, 1.5, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("JUNE 1876");
BW.date("25 JUNE 1876", T_25 + 0.3); SFX("tick", T_25 + 0.4);
BW.time(T_230 + 0.1, { hands: "14:30", header: "25 JUNE 1876" }); SFX("tick", T_230 + 0.2);
const LOD = VILLAGE();
// the regiment rides in from the south-east along Reno Creek (frame 0), Custer's banner (named in ch1-2)
const IN = [[2240, 1372], [2120, 1340], [2010, 1318], [1900, 1300]];
const COL = ["cu1", "cu2", "cu3", "rn1", "rn2", "rn3", "bt1"];
const SP = (id) => { const i = COL.indexOf(id); return [IN[3][0] + i * 58, IN[3][1] + i * 8]; };
COL.forEach((id, i) => { const p0 = [IN[0][0] + i * 58, IN[0][1] + i * 8]; UNIT(id, "allies", p0, "cavalry", id === "rn1" ? { ech: "", name: "RENO", nameAt: T_RENO + 0.1 } : { ech: "" });
  march(id, [p0, ...IN.slice(1).map((p) => [p[0] + i * 58, p[1] + i * 8])], 0.1, T_THREE - 0.3, { trail: false, dustSize: 20, dustOp: 0.4 }); });
const CUS = BANNER("custer", "George A. Custer", "us", "cu1", 0, { side: "nw", until: T_THREE + 3.0 });
B.caption("ABOUT 600 MEN", T_600 + 0.1, T_THREE + 1.6);
// "into three parts": Custer north along the bluffs (out of the frame), Benteen south-west (off the map edge), Reno toward Ford A
const BLUFF = [[1880, 1250], [1830, 1160], [1800, 1060], [1720, 950], [1640, 860], [1560, 760]];
["cu1", "cu2", "cu3"].forEach((id, k) => { march(id, [SP(id), ...BLUFF.map((p) => [p[0] + k * 30, p[1] + k * 50])], T_THREE + 0.2 + k * 0.2, 7.5, { trail: false, dustSize: 20, dustOp: 0.4 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_THREE + 7.2 + k * 0.2); });
march("bt1", [SP("bt1"), [2140, 1420], [2060, 1500], [1980, 1600]], T_THREE + 0.3, 4.5, { trail: false, dustSize: 20, dustOp: 0.4 });
tl.to(B.units.bt1.el, { autoAlpha: 0, duration: 0.5 }, T_THREE + 4.4);
arw({ pts: [[1860, 1250], [1820, 1150], [1780, 1060]], side: "carth", t: T_THREE + 0.15, dur: 1.0, width: AW(1.3, 9) });
arw({ pts: [[2150, 1400], [2090, 1460], [2030, 1530]], side: "carth", t: T_THREE + 0.3, dur: 1.0, width: AW(1.3, 9) });
arw({ pts: [[1980, 1330], [1870, 1360], [1770, 1366]], side: "carth", t: T_THREE + 0.45, dur: 1.0, width: AW(1.3, 9) });
// Reno: to Ford A, across, and NW at the south end of the village (the skirmish line south of the lodges, facing NW)
const RL = { rn3: [1560, 1404], rn1: [1622, 1384], rn2: [1684, 1364] };
const FORD = [1728, 1366];
const RK = { rn3: 0, rn1: 1, rn2: 2 }, FK = (k) => [FORD[0] + (k - 1) * 44, FORD[1] + (k - 1) * 10];   // one crossing point each (no stacked boxes at the ford)
["rn1", "rn2", "rn3"].forEach((id, k) => march(id, [SP(id), [1950 + k * 40, 1352], [1800 + (RK[id] - 1) * 44, 1372 + (RK[id] - 1) * 10], FK(RK[id])], T_THREE + 0.3 + k * 0.15, T_RENO - T_THREE + 0.2, { trail: false, dustSize: 20, dustOp: 0.45 }));
["rn1", "rn2", "rn3"].forEach((id, k) => march(id, [FK(RK[id]), [1700 + (RK[id] - 1) * 40, 1390], RL[id]], T_RENO + 0.7 + k * 0.15, V1 - T_RENO - 1.4 - k * 0.15, { trail: false, dustSize: 22, dustOp: 0.5 }));
TAGOUT("rn1", T_RUN + 3.0);
arw({ pts: [[1720, 1395], [1660, 1360], [1610, 1320]], side: "carth", t: T_SOUTH + 0.05, dur: 0.9, width: AW(S, 9) });
// blue carbines at the south lodges in the pause (the first attack)
VFRONT([RL.rn3, RL.rn1, RL.rn2], [1640, 1290], V1, S, { seed: 141 });
// "Gall's two wives and three of his children were killed": GALL tag on a red box at the south lodges; the south lodges dim (restrained)
UNIT("gall", "british", [1606, 1252], "cavalry", { ech: "", t: T_GALL + 0.02, name: "GALL", nameAt: T_GALL + 0.08 }); TAGOUT("gall", T_GALL + 3.4);
const SOUTHL = LOD.filter((el, i) => LODGES[i][1] > 1220);
tl.to(SOUTHL, { autoAlpha: 0.35, duration: 1.2 }, T_KILL + 0.1);
focus([1650, 1280], 70, T_GALL + 0.2, T_POUR - 0.2);
// "Warriors poured out of the lodges": red mounted boxes out of the village in front of and round Reno's line (stop ~45 map px short)
const WL = { w1: [[1560, 1180], [1548, 1352]], w3: [[1660, 1200], [1668, 1314]], w4: [[1500, 1250], [1488, 1392]], w5: [[1460, 1300], [1500, 1450]] };
Object.entries(WL).forEach(([id, [a, b]], i) => { UNIT(id, "british", a, "cavalry", { ech: "", t: T_POUR + 0.05 + i * 0.1 });
  march(id, [a, b], T_POUR + 0.2 + i * 0.1, V2 - T_POUR - 0.6 - i * 0.1, { trail: false, dustSize: 22, dustOp: 0.5 }); });
WL.w2 = [[1606, 1252], [1608, 1334]]; march("gall", WL.w2, T_POUR + 0.3, V2 - T_POUR - 0.9, { trail: false, dustSize: 22, dustOp: 0.5 });
BW.legend(T_POUR + 0.8, END + 1, ARMIES);
VFRONT([WL.w4[1], WL.w1[1], WL.w2[1], WL.w3[1]], [1622, 1384], V2, S, { seed: 142, shake: ["rn1", "rn2", "rn3"] });
["rn3", "rn1", "rn2"].forEach((id, k) => BW.hit(id, V2 + 0.35 + k * 0.06, { from: WL.w2[1], at: RL[id], loss: 0.08, marks: 2, shaken: true, until: END + 1 }));
// "running back across the river and up the bluffs": along the river, over the retreat ford, up to the hilltop; the warriors follow to the ford
const RET = [[1712, 1330], [1730, 1230], [1712, 1130], [1680, 1062], [1667, 1047]];
const TOP = { rn1: [1766, 1046], rn2: [1822, 1070], rn3: [1716, 1004] };
["rn2", "rn1", "rn3"].forEach((id, k) => march(id, [RL[id], ...RET, TOP[id]], T_HOUR + 0.3 + k * 0.25, V3 - T_HOUR - 0.8, { trail: false, dustSize: 24, dustOp: 0.55, n: 40 }));
const WP = { w1: [1640, 1160], gall: [1620, 1100], w3: [1660, 1240], w4: [1560, 1300], w5: [1540, 1400] };
Object.entries(WP).forEach(([id, p], i) => march(id, [WL[id === "gall" ? "w2" : id][1], p], T_HOUR + 0.9 + i * 0.1, V3 - T_HOUR - 1.6 - i * 0.1, { trail: false, dustSize: 22, dustOp: 0.5 }));
PLACE_LABEL("Reno Hill", RENO_HILL, T_BLUFF + 0.1, { dx: 60, dy: -64, size: 28 });
VFRONT([WP.gall, WP.w1], [1700, 1040], V3, 1.5, { seed: 143, shake: ["rn3"] });
// "leaving dozens of dead behind them": the last box over the ford is wiped (fades, marks on the ground), the others hit
BW.wipe("rn3", V3 + 0.3, { from: WP.gall, at: TOP.rn3, marks: 3, until: END + 1 });
BW.hit("rn1", V3 + 0.4, { from: WP.w1, at: TOP.rn1, loss: 0.1, marks: 2, shaken: true, until: END + 1 });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / S, wind: [39, -15] }) });
}
