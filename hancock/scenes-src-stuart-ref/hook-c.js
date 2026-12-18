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
// HOOK-C (hook-3), Jeb Stuart #25. Style W borrow look (LOCK v2 = r22). Build (from stuart/):
//   python3 kit/build_scene.py hook-c ride hook-3 hook-3 --borrow
// Models: scenes-src-custer-ref/hook-d.js (volley wrapper + camera holds), hook-c.js. Map `ride` (z12). 15.24 s.
// Voice (voice.wav pauses + syllable timing, scene s = film s - 32.94): "But on the second day," 0.04-1.02 | "Union cavalry stood across their
//   road," 1.24-3.62 | pause 3.62-4.03 (VOLLEY 3.66) | "and they had to charge straight through it." 4.03-5.87 ("charge" ~4.75) | pause 5.87-6.62 |
//   "And the next morning," 6.62-7.64 | "the Chickahominy River ahead of them was in flood," 7.80-10.55 ("Chickahominy" ~7.97, "in flood" ~10.04) |
//   "its bridge gone," 10.98-12.11 | "with Union cavalry on their trail." 12.45-14.49 | silence to 15.24.
// Beats: frame 0 = the blue column (4 cavalry boxes, Lee's cavalry; Stuart not yet named) on the road from Haw's Shop toward the Totopotomoy
//   bridge (13 June 1862), already riding (dust); "the second day": the plaque reads DAY 2 (tick); "Union cavalry": two red cavalry boxes drop in
//   across the road beyond the bridge (Royall's squadron, Linney's corner); "stood across their road": the two lead blue boxes halt in line ~80
//   screen px short (march ends >= 0.3 s before the volley); CARBINE VOLLEY in the pause (3.66, auto-aim at the red boxes); "charge straight
//   through it": the red boxes are hit and rout east, the blue boxes charge through the crossing with dust (no flashes); "And the next morning":
//   DAY 3 on the plaque, the camera flies south-east to Forge Bridge on the Chickahominy where the blue column comes down the Courthouse road;
//   "the Chickahominy River": the carved river name; "in flood": the river swells (a wide water wash over the channel, shimmering); "its bridge
//   gone": an ink cross on the bridge; "Union cavalry on their trail": two red cavalry boxes ride down the road behind the column (dust).
//   hook-d starts on this exact framing and these units. ONE smoke preset (musket.day). No hero name, no Stuart banner.
{
const H = "hook-3";
const _p = [at(H, "the second day"), at(H, "Union cavalry stood across their road"), at(H, "charge straight through it"), at(H, "And the next morning"),
  at(H, "the Chickahominy River"), at(H, "in flood"), at(H, "its bridge gone"), at(H, "with Union cavalry on their trail")];
const W_ = { day: 0.06, ucav: 1.24, across: 2.6, charge: 4.05, morn: 6.62, chick: 7.97, flood: 10.04, bridge: 10.98, trail: 12.45 };
const V1 = 3.66;
LIVING({ clouds: 0.1 });
const DUST = { dustSize: 7, dustOp: 0.45, trail: false };
// ---------------------------------------------------------------------------------------------------------------------------------
// the second day (13 June): the Studley road, Haw's Shop -> Linney's -> the Totopotomoy bridge (ride px)
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = { c0: [1226, 414], c1: [1200, 405], c2: [1174, 399], c3: [1148, 397] };   // the column on the road (riding east from frame 0)
// pilot A5: THREE lead boxes halt in a firing line facing the bridge (~100 screen px apart), the fourth behind; muzzles ~30 map px (~75-85 screen
//   px) from the red boxes; every march ends >= 0.3 s before the volley
const C1 = { c0: [1270, 430], c1: [1264, 468], c2: [1262, 506], c3: [1238, 420] };
Object.entries(C0).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
march("c0", [C0.c0, [1248, 419], [1262, 424], C1.c0], 0, 2.8, DUST);
march("c1", [C0.c1, [1226, 414], [1248, 430], C1.c1], 0, 2.8, DUST);
march("c2", [C0.c2, [1200, 405], [1226, 414], [1248, 445], C1.c2], 0, 2.8, DUST);
march("c3", [C0.c3, [1174, 399], [1200, 405], C1.c3], 0, 2.8, DUST);
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.3 }, o.until); return id; };
const RS = { ra: [1306, 450], rb: [1306, 495] };                                      // Royall's squadron across the road at the bridge
Object.entries(RS).forEach(([id, p], i) => UNITF(id, "british", p, "cavalry", { ech: "", t: W_.ucav + 0.1 + 0.12 * i }));
// THE VOLLEY (carbines) along the WHOLE front of the three lead boxes (~22 shots over ~225 screen px, the locked ripple staggers them); auto-aim
const MZ = [[1284, 425], [1279, 468], [1276, 511]];
BW.musketVolley(MZ, V1, 0.32, 22, { seed: 23, shake: ["ra", "rb"] });
BW.hit("ra", V1 + 0.35, { from: C1.c0, at: RS.ra, loss: 0.08 }); BW.hit("rb", V1 + 0.45, { from: C1.c2, at: RS.rb, loss: 0.08 });
// "charge straight through it": the squadron breaks east toward Old Church; the line charges through the crossing (dust, no flashes)
BW.rout("ra", W_.charge + 0.45, { dir: [1, 0.35], n: 4, strag: 0 }); BW.rout("rb", W_.charge + 0.55, { dir: [1, 0.45], n: 4, strag: 0 });   // (pilot A6: no straggler left for Day 3)
march("c0", [C1.c0, [1300, 452], [1313, 492], [1352, 512]], W_.charge + 0.15, 1.6, { ...DUST, dustOp: 0.55 });
march("c1", [C1.c1, [1305, 490], [1330, 540]], W_.charge + 0.2, 1.55, { ...DUST, dustOp: 0.55 });
march("c2", [C1.c2, [1290, 530], [1300, 565]], W_.charge + 0.25, 1.5, { ...DUST, dustOp: 0.55 });
march("c3", [C1.c3, [1272, 425], [1290, 440]], W_.charge + 0.35, 1.3, DUST);
// ---------------------------------------------------------------------------------------------------------------------------------
// the next morning (14 June): Forge Bridge on the Chickahominy (ride px; bridge 1942,1309)
// ---------------------------------------------------------------------------------------------------------------------------------
hideU(["c0", "c1", "c2", "c3"], W_.morn + 0.15);
const HF = { h0: [1935, 1266], h1: [1940, 1232], h2: [1950, 1199], h3: [1957, 1166] };   // the column halted on the north bank, nose to the river
Object.entries(HF).forEach(([id, p], i) => { const s = [p[0] + 12, p[1] - 115]; UNITF(id, "allies", s, "cavalry", { ech: "X", t: W_.morn + 0.5, fade: 0.3 });
  march(id, [s, p], W_.morn + 0.55, 2.0 + 0.05 * i, DUST); });
RIVER("chickahominy", "Chickahominy", W_.chick + 0.03, { near: [1860, 1300], side: "below" });
// "in flood": the river swells over its channel (a wide water wash + a lighter sheen that shimmers); no rain (FACT: flood from earlier rain)
const RV = [[1707, 1195], [1714, 1217], [1737, 1227], [1759, 1244], [1774, 1268], [1801, 1266], [1824, 1270], [1849, 1272], [1873, 1283], [1879, 1304],
  [1896, 1301], [1912, 1302], [1934, 1309], [1954, 1314], [1970, 1310], [1981, 1331], [1982, 1340], [2000, 1372]];
{ const d = "M" + RV.map((q) => q.join(" ")).join(" L"), mk = (w, col, op) => { const p = document.createElementNS(NSs, "path");
    Object.entries({ d, fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
    OVL.insertBefore(p, OVL.firstChild); tl.to(p, { attr: { opacity: op }, duration: 1.2, ease: "sine.inOut" }, W_.flood); return p; };
  const w0 = mk(26, "#4f7f8e", 0.42), w1 = mk(15, "#6f9fac", 0.55), sh = mk(5, "#cfe3e6", 0.35);
  w0.style.filter = "blur(3px)"; w1.style.filter = "blur(1.5px)";
  for (let k = 0; k < 4; k++) tl.to(sh, { attr: { opacity: k % 2 ? 0.35 : 0.12 }, duration: 0.6, ease: "sine.inOut" }, W_.flood + 1.3 + 0.6 * k); }
// "its bridge gone": an ink cross on the bridge
{ const q = [1942, 1309], a = 7, d = `M${q[0] - a} ${q[1] - a} L${q[0] + a} ${q[1] + a} M${q[0] + a} ${q[1] - a} L${q[0] - a} ${q[1] + a}`;   // the broken bridge: a big ink cross (cream casing so it reads on the water)
  [["#efe6cc", 3.0, 0.85], ["#2a2312", 1.6, 1]].forEach(([c, w, op]) => { const g = document.createElementNS(NSs, "path"); Object.entries({ d, stroke: c, "stroke-width": w, "stroke-linecap": "round", fill: "none", opacity: 0 }).forEach(([k, v]) => g.setAttribute(k, v)); OVL.appendChild(g);
    tl.to(g, { attr: { opacity: op }, duration: 0.3 }, W_.bridge + 0.05); if (c !== "#efe6cc") SFX("hit", W_.bridge + 0.1); }); }
// "with Union cavalry on their trail": two red cavalry boxes ride down the Courthouse road behind the column, well back (pilot A8 / B5:
//   >= ~290 screen px from the column's rear: pursuit, not contact)
const KT = { k0: [1993, 1045], k1: [2007, 1010] };
Object.entries(KT).forEach(([id, p], i) => { const s = [p[0] + 30, p[1] - 90]; UNITF(id, "british", s, "cavalry", { ech: "X", t: W_.trail + 0.05 + 0.12 * i, fade: 0.3 });
  march(id, [s, p], W_.trail + 0.1 + 0.12 * i, 1.9, DUST); });
// pilot B4 / A6: the ride's loop (hook-a's route, ride px) stays faint under both days, so this is "inside that ride", not a second one; the
//   Day 2 -> Day 3 move is traced along it (Linney's, Old Church, Tunstall's, Talleysville, Forge Bridge) during the pull-out
const LOOPR = [[789, 907], [767, 856], [744, 803], [729, 678], [712, 529], [708, 381], [702, 321], [681, 212], [679, 99], [760, 150], [870, 90], [974, 70], [1004, 241],
  [1039, 333], [1072, 418], [1130, 407], [1210, 407], [1284, 426], [1302, 452], [1313, 492], [1346, 518], [1434, 523], [1498, 547], [1557, 581], [1632, 584], [1687, 639],
  [1734, 682], [1780, 754], [1803, 811], [1863, 897], [1866, 964], [1964, 1115], [1944, 1228], [1923, 1254], [1941, 1277], [1936, 1328], [1910, 1430], [1871, 1488],
  [1833, 1554], [1834, 1599], [1791, 1640], [1673, 1660], [1554, 1642], [1457, 1647], [1384, 1610], [1401, 1508], [1341, 1464], [1263, 1392], [1176, 1322], [1061, 1272],
  [963, 1211], [878, 1087], [845, 1012], [832, 948], [789, 907]];
{ const pth = document.createElementNS(NSs, "path"); Object.entries({ d: "M" + LOOPR.map((q) => q.join(" ")).join(" L"), fill: "none", stroke: "#2c57b7", "stroke-width": 2.2,
    "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.45 }).forEach(([k, v]) => pth.setAttribute(k, v)); OVL.insertBefore(pth, OVL.firstChild); }
trail(LOOPR.slice(18, 35), "#2c57b7", 3.2, W_.morn + 0.1, 1.5, END + 2);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the crossing (held at the volley), then the flight south-east to Forge Bridge, held on the column; = hook-d frame 0 at the end
// ---------------------------------------------------------------------------------------------------------------------------------
const CA = [1240, 470, 2.55], CB = [1268, 478, 2.6], CC = [1290, 490, 2.6], CMID = [1700, 880, 1.2], CF = [1918, 1240, 2.35], CEND = [1925, 1205, 2.3];
camera(_camH([[0, ...CA], [3.3, ...CB, "sine.inOut"], [5.9, ...CC, "sine.inOut"], [W_.morn + 0.8, ...CMID, "power2.inOut"], [W_.morn + 1.9, ...CF, "power2.inOut"],
  [W_.trail - 0.3, ...CF, "sine.inOut"], [W_.trail + 1.6, ...CEND, "sine.inOut"], [END, ...CEND, "none"]]));
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (= hook-a's June 1862) + the days; THE ARMIES (Stuart not named yet: "Lee's cavalry")
// ---------------------------------------------------------------------------------------------------------------------------------
// pilot A7: the two-line plaque from frame 0 with the real dates (FACT_NOTES: Linney's Corner 13 June, the Chickahominy 14 June; "the second day" is spoken at 0.04)
{ const PQ = BW.date("13 JUNE 1862", 0, null, false, { month: "1862", day: "13 June", note: "x" }); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
SFX("tick", W_.day + 0.1);
BW.time(W_.morn + 0.3, { header: "1862", label: "14 June" }); SFX("tick", W_.morn + 0.4);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's cavalry", color: "#2c57b7" }, { name: "Union", sub: "cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
SIDEFLAG("gb", [1350, 560], W_.ucav + 0.3, W_.morn - 0.4); SIDEFLAG("sc", [1150, 470], 0, W_.morn - 0.4);   // pilot A6: Day 2 flags gone before the pull-out
SIDEFLAG("sc", [1880, 1215], W_.morn + 1.9); SIDEFLAG("gb", [2060, 990], W_.trail + 0.4);
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volley; wind east, away from the column
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.6, wind: [36, -22] }) });
}
