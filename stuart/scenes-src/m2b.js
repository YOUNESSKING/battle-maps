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
// M2B (m2-2), Stuart #25, MOVE 2 THE GUNS: Lee splits his army again, Jackson's flank march round the Union right, the 2 May attack.
// Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from stuart/): python3 kit/build_scene.py m2b chanc m2-2 m2-2 --borrow
// Map `chanc` (z14). Map px: Wilderness Church 967,904 / Dowdall's 1062,902 (painted hamlets on the turnpike, no baked names); Jackson's flank
//   line 833,843; Catharine Furnace 1229,1245; Hazel Grove 1189,1024; Fairview 1288,971; Chancellorsville 1386,948; McLaws' line 1578,1103.
// FACTS (FACT_NOTES move 2): Jackson's flank march ~30,000 (Lee kept ~14,000) by Catharine Furnace and round to the west; the attack in the
//   evening of 2 May (~5:15 PM) on the XI Corps (the Union right, facing south along the turnpike), routed it ~2 miles east.
//   No place names are spoken here (no labels): the march is shown by its trail.
// Voice (voice.wav pauses, scene s): "But instead of retreating," 0-1.13 | "Lee split his small army again," 1.54-3.39 | "and sent Stonewall
//   Jackson with about thirty thousand men" 3.90-5.88 | "on a march around the Union flank." 6.14-9.27 | "On the evening of the second of May,"
//   10.17-11.96 | "Jackson's attack smashed the Union right," 12.39-14.74 | "and drove it back for two miles." 15.25-16.81 | to 17.77.
// Beats: frame 0 = m2a's last frame (1680,1030 x1.15; Lee's line, Hooker's corps, Sedgwick's box, both banners, THE ARMIES); "instead of
//   retreating": the blue line pulses; "Lee split his small army again": three boxes pull out of the line, Lee's two stay and spread; "Stonewall
//   Jackson": his banner on his staff box; "about thirty thousand men": caption; "on a march around the Union flank": the column marches west by
//   Catharine Furnace and round to the north-west (trail, dust), the camera frames the whole march; Lee's banner steps out with the camera;
//   "On the evening": dusk light; "second of May": plaque 2 MAY 1863; the camera closes on the flank: the blue line faces east, the XI Corps
//   faces south; VOLLEY 1 in the pause 11.96-12.39 into the XI Corps' flank, it routs; the blue line advances; VOLLEY 2 in the pause 14.74-15.25;
//   "drove it back for two miles": the second box routs, the blue line drives east (arrow, FORM 1 blue hatching on the ground taken).
//   Last frame (1150,930 x1.8) = m2c's frame 0.
{
const P = "m2-2";
const _ph = [at(P, "instead of retreating"), at(P, "Lee split his small army"), at(P, "Stonewall Jackson"), at(P, "about thirty thousand men"),
  at(P, "on a march around"), at(P, "On the evening"), at(P, "second of May"), at(P, "Jackson's attack smashed"), at(P, "drove it back"), at(P, "two miles")];
const T_INST = _ph[0], T_SPLIT = Math.max(_ph[1], 1.54), T_JACK = Math.max(_ph[2], 4.2), T_30 = _ph[3], T_MARCH = Math.max(_ph[4], 6.14), T_EVE = Math.max(_ph[5], 10.17),
  T_MAY = _ph[6], T_ATT = Math.max(_ph[7], 12.39), T_DROVE = Math.max(_ph[8], 15.25), T_2MI = _ph[9];
const V1 = 11.98, V2 = 14.78;   // volleys in the pauses 11.96-12.39 and 14.74-15.25
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
LIGHT("dusk", T_EVE + 0.1, 2.5, 0.4);
const _CK = [[0, 1680, 1030, 1.15], [T_SPLIT + 0.4, 1675, 1032, 1.15], [T_MARCH + 0.2, 1260, 1050, 1.15, "power2.inOut"], [9.6, 1250, 1040, 1.17],
  [11.6, 960, 890, 1.7, "power2.inOut"], [12.5, 962, 890, 1.7], [14.4, 1000, 892, 1.72, "sine.inOut"], [15.3, 1004, 892, 1.72],
  [END - 0.3, 1150, 930, 1.8, "power2.inOut"], [END, 1150, 930, 1.8]];
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const CAMS = (t) => { const K = _CK; if (t <= K[0][0]) return K[0][3]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return K[i - 1][3] + (K[i][3] - K[i - 1][3]) * (t - K[i - 1][0]) / Math.max(K[i][0] - K[i - 1][0], 0.01); return K[K.length - 1][3]; };
// VOLLEY FRONT: shots along the WHOLE front of the firing boxes, ~28 shots per ~300 screen px (r22 m3f density)
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAMS(t0), m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(10, Math.min(30, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// plaque, THE ARMIES on screen at frame 0 (as m2a ends)
BW.dateNow("SPRING 1863");
BW.date("2 MAY 1863", T_MAY + 0.05); SFX("tick", T_MAY + 0.15);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2a ends)
const RED = { x1: [930, 864], x2: [1012, 862], v: [1318, 862], ii: [1480, 962], xii: [1322, 1042], iii: [1196, 1056], sd: [2440, 1092] };
Object.entries(RED).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
BANNER("hooker", "Joseph Hooker", "gb", "ii", 0, { side: "ne" });
const LB = { l1: [1548, 1132], l2: [1624, 1110] }, JB0 = { j2: [1702, 1102], j1: [1780, 1112], j3: [1664, 1180] };
Object.entries(LB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
Object.entries(JB0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
BANNER("lee", "Robert E. Lee", "sc", "l2", 0, { side: "up", until: T_MARCH + 1.4 });   // steps out as the camera follows the march west
// "But instead of retreating": the blue line pulses
[...Object.keys(LB), ...Object.keys(JB0)].forEach((id, i) => PULSE(BLK(id), T_INST + 0.1 + i * 0.06, 1.15));
// "Lee split his small army again": three boxes pull out of the line (south-west), Lee's two spread to hold the front
const PULL = { j1: [1700, 1196], j2: [1640, 1212], j3: [1580, 1226] };
Object.entries(PULL).forEach(([id, p], i) => march(id, [JB0[id], p], T_SPLIT + 0.2 + i * 0.15, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 }));
B.move("l1", T_SPLIT + 0.4, 1.4, 1536, 1146); B.move("l2", T_SPLIT + 0.5, 1.4, 1652, 1112);
// "and sent Stonewall Jackson": his banner on his staff box (cavalry), which joins the column
UNIT("jp", "allies", [1660, 1250], "cavalry", { ech: "", t: T_JACK - 0.25 });
const JK = BANNER("jackson", "Stonewall Jackson", "sc", "jp", T_JACK + 0.05, { side: "nw" });
B.caption("ABOUT 30,000 MEN", T_30 + 0.1, T_30 + 2.7);
// "on a march around the Union flank": the column marches west by Catharine Furnace, then north-west round the Union right (trail, dust)
const PATH = [[1520, 1240], [1380, 1256], [1240, 1268], [1100, 1300], [960, 1300], [840, 1230], [790, 1110], [790, 990], [806, 905]];
const DEP = { j1: [872, 808], j2: [876, 866], j3: [880, 924], jp: [806, 872] };
const ST = { j3: 4.35, jp: 4.75, j2: 5.1, j1: 5.45 }, DU = 5.0;
march("j3", [PULL.j3, ...PATH, [838, 845], DEP.j1], ST.j3, DU, { trail: true, dustSize: 22, dustOp: 0.45, n: 48 });
march("jp", [[1660, 1250], ...PATH, DEP.jp], ST.jp, DU - 0.3, { trail: false, dustSize: 18, dustOp: 0.4, n: 48 });
march("j2", [PULL.j2, ...PATH, DEP.j2], ST.j2, DU, { trail: false, dustSize: 22, dustOp: 0.45, n: 48 });
march("j1", [PULL.j1, ...PATH.slice(0, -1), [820, 960], DEP.j3], ST.j1, DU, { trail: false, dustSize: 22, dustOp: 0.45, n: 48 });
// (ids from here on: the north box = j3, middle j2, south j1)
const JL = { j3: DEP.j1, j2: DEP.j2, j1: DEP.j3 };
// ---------------------------------------------------------------------------------------------------------------------------------
// VOLLEY 1 in the pause after "second of May," into the XI Corps' open flank; it routs east
VFRONT(Object.values(JL), RED.x1, V1, { seed: 521, shake: ["x1"] });
BW.hit("x1", V1 + 0.35, { from: JL.j2, at: RED.x1, loss: 0.16, marks: 2, shaken: true, until: END + 1 });
BW.rout("x1", T_ATT + 0.5, { dir: [1, 0.12], n: 4, seed: 31 });
// the blue line advances on the next box (ends >= 0.3 s before volley 2)
const JL2 = { j3: [956, 812], j2: [960, 866], j1: [964, 922] };
Object.keys(JL2).forEach((id, i) => march(id, [JL[id], JL2[id]], T_ATT + 0.45 + i * 0.1, 1.5, { trail: false, dustSize: 18, dustOp: 0.45 }));
march("jp", [DEP.jp, [896, 872]], T_ATT + 0.6, 1.5, { trail: false, dustSize: 14, dustOp: 0.3 });
// VOLLEY 2 in the pause after "the Union right," ; "drove it back for two miles": it routs, the blue line drives east
VFRONT(Object.values(JL2), RED.x2, V2, { seed: 522, shake: ["x2"] });
BW.hit("x2", V2 + 0.35, { from: JL2.j2, at: RED.x2, loss: 0.16, marks: 2, shaken: true, until: END + 1 });
BW.rout("x2", T_DROVE + 0.1, { dir: [1, 0.08], n: 4, seed: 32 });
const JL3 = { j3: [1150, 846], j2: [1156, 904], j1: [1152, 962] };
Object.keys(JL3).forEach((id, i) => march(id, [JL2[id], JL3[id]], T_DROVE + 0.3 + i * 0.1, 2.0, { trail: false, dustSize: 20, dustOp: 0.5 }));
march("jp", [[896, 872], [1096, 896]], T_DROVE + 0.5, 2.0, { trail: false, dustSize: 14, dustOp: 0.3 });
arw({ pts: [[990, 880], [1060, 886], [1130, 890]], side: "carth", t: T_DROVE + 0.2, dur: 1.2, width: AW(1.75, 9) });
HATCH([[900, 790], [1130, 800], [1136, 990], [900, 960]], "allies", T_2MI + 0.05, { hold: 1.6 });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 13, 15, 17], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.7, wind: [30, -30] }) });
}
