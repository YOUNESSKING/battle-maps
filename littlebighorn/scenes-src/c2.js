// coordinator (pilot v2 gate, = hancock m2e): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync
// camera holds (the camera stands still from 0.13 s before each volley start to 0.03 s after it).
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
// C2 (c-2), Battle 27 "After the Little Bighorn". Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from littlebighorn/): python3 kit/build_scene.py c2 lbh c-2 c-2 --borrow
// Map `lbh` (z14, no roads, no baked names). Map px: Last Stand Hill 1182,224; Calhoun Hill 1295,329; Keogh ridge 1249,279; Ford B 1306,603;
//   Deep Ravine 1142,309; Reno Hill 1766,1050; village lodges on the west bank (= custer end.js LODGE_LINES).
// FACTS (FACT_NOTES part1, Custer #23 figures kept): 25 June 1876; Custer's five companies, about 210 men, none survived; 268 US dead by the evening
//   of the 26th (the whole regiment's dead incl. Reno's and Benteen's); the worst Army defeat of the Indian Wars. Respect: no "massacre", the
//   warriors defend their village and win; deaths = boxes breaking up (BW.wipe, no marks), no slam on the deaths.
// Voice (voice_kokoro.wav silences, scene s = film s - 18.93): "On the twenty-fifth of June," 0.13-1.50 | pause | "warriors defending their village
//   wiped out George Armstrong Custer" 1.87-5.79 ("George Armstrong Custer" ~4.3) | pause 5.79-6.18 (VOLLEY 1) | "and every man in his five
//   companies." 6.18-8.06 | pause 8.06-8.94 (VOLLEY 2) | "By the next evening," 8.94-9.83 | pause | "two hundred and sixty-eight Americans were
//   dead." 10.34-12.80 | pause 12.80-13.56 | "It was the worst defeat" 13.56-14.64 | "the United States Army ever suffered in the Indian Wars."
//   14.87-18.17 | silence to 19.13.
// Beats: frame 0 = the ridge (Calhoun Hill .. Last Stand Hill) close: Custer's five companies (blue cavalry boxes) on the ridge, the village lodges
//   below to the south-west, plaque JUNE 1876 -> 25 JUNE 1876 on "On the twenty-fifth of June"; "warriors defending their village": red boxes ride
//   out from the village side (SW), round the north end and up the coulees (NE, S) and close round the ridge (stop ~85 screen px off), the blue
//   line edges north toward Last Stand Hill; "George Armstrong Custer": his banner; VOLLEY 1 (5.8, the SW warriors); VOLLEY 2 (8.1, NE + the
//   ends); the blue boxes break up one after another (BW.wipe, no marks), the banner fades; "By the next evening": plaque 26 JUNE 1876;
//   "two hundred and sixty-eight": THE ARMIES steps out, the ledger LITTLE BIGHORN / 25-26 June 1876 (rows 268 US DEAD, CUSTER AND ABOUT 210 MEN,
//   NOT ONE LEFT ALIVE); "It was the worst defeat": the camera pulls back over the whole field (Reno Hill: the surviving companies dug in, warriors
//   round them), stamp THE WORST DEFEAT; "Indian Wars": the warriors draw off from Reno Hill and the ridge toward the village, the village leaves
//   (lodges fade).
{
const P = "c-2";
const _p = [at(P, "On the twenty-fifth of June"), at(P, "warriors defending their village"), at(P, "George Armstrong Custer"), at(P, "every man in his five companies"),
  at(P, "By the next evening"), at(P, "two hundred and sixty-eight"), at(P, "It was the worst defeat"), at(P, "Indian Wars")];   // (the phrases, checked to exist)
const W_ = { d25: 0.13, war: 1.87, custer: 4.3, every: 6.18, next: 8.94, n268: 10.34, dead: 11.8, worst: 13.56, army: 14.87, wars: 17.3 };   // measured onsets
const V1 = 5.82, V2 = 8.1;   // the voice pauses 5.79-6.18 and 8.06-8.94
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const C0 = [1245, 300, 2.0], C1 = [1240, 292, 2.08], CW = [1470, 740, 1.12], CE = [1462, 744, 1.1];
const KEYS = [[0, ...C0], [V1 - 0.2, ...C1, "sine.inOut"], [W_.worst - 0.1, 1238, 290, 2.1, "sine.inOut"], [W_.army + 0.6, ...CW, "power2.inOut"], [END, ...CE, "sine.inOut"]];
CAM_KEYS = KEYS;   // CAM_AT (VFRONT, BW.wipe) reads the path before camera() at the end (after the volleys fill _VT)
// ---------------------------------------------------------------------------------------------------------------------------------
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = (o.wide ?? 26) / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, wide: _wd, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const ADD = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
// plaque (c1 ends on JUNE 1876): the day on its words, the next day on "By the next evening"
BW.dateNow("June 1876");
BW.date("25 JUNE 1876", W_.d25 + 0.05); SFX("tick", W_.d25 + 0.15);
BW.date("26 JUNE 1876", W_.next + 0.05); SFX("tick", W_.next + 0.15);
// THE ARMIES (on from frame 0 = c1's end; out for the ledger, back after it)
const ARMIES = [{ name: "7th Cavalry", sub: "US Army", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "defending the village", color: "#bc2528" }];
BW.legend(0, W_.n268 - 0.25, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(W_.worst + 0.2, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// the village (lodges, west bank) from frame 0; it leaves on the last words
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_EL = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
tl.to(LODGE_EL, { autoAlpha: 0, duration: 1.4, stagger: 0.004 }, W_.wars - 0.3);
// ---------------------------------------------------------------------------------------------------------------------------------
// Custer's five companies on the ridge (Calhoun Hill -> Last Stand Hill); they edge north while the warriors close in
const D = [-0.737, -0.676], NSW = [-0.676, 0.737], NNE = [0.676, -0.737];   // the ridge direction (to Last Stand Hill) and its two sides
const BB0 = [[1300, 335], [1272, 305], [1246, 280], [1220, 256], [1188, 229]], BB1 = BB0.map((p) => ADD(p, D, 10));
const BLUE = ["c1", "c2", "c3", "c4", "c5"];
BLUE.forEach((id, i) => { const p0 = ADD(BB0[i], D, -55); UNIT(id, "allies", p0, "cavalry", { ech: "" });   // riding up onto the ridge from frame 0
  march(id, [p0, BB0[i]], 0.0, 1.75, { trail: false, dustSize: 10, dustOp: 0.4 }); B.move(id, W_.war + 0.3 + i * 0.05, 2.6, ...BB1[i]); });
const CUS = BANNER("custer", "George A. Custer", "us", "c5", W_.custer + 0.05, { side: [-230, -60] });
// the warriors: SW side from the village (Deep Ravine / Greasy Grass Ridge), NE side round the north end, the ends from the coulees
const MID = BB1.slice(1).map((p, i) => [(p[0] + BB1[i][0]) / 2, (p[1] + BB1[i][1]) / 2]);
const RSW = MID.map((p) => ADD(p, NSW, 42)), RNE = MID.map((p) => ADD(p, NNE, 42)), RS = ADD(BB1[0], D, -46), RN = ADD(BB1[4], D, 46);
const RED = {};
RSW.forEach((p, i) => { RED["s" + i] = [ADD(p, NSW, 165), p]; });
RNE.forEach((p, i) => { RED["n" + i] = [ADD(p, NNE, 160), p]; });
RED.e0 = [[RS[0] + 110, RS[1] + 120], RS]; RED.e1 = [[RN[0] - 120, RN[1] - 110], RN];
const TRIDE = W_.war + 0.05, TARR = V1 - 0.4;   // every ride ends >= 0.3 s before volley 1
Object.entries(RED).forEach(([id, [a, b]], i) => { UNIT(id, "british", a, "cavalry", { ech: "", t: TRIDE + 0.04 * i });
  march(id, [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], TRIDE + 0.15 + 0.06 * (i % 4), TARR - TRIDE - 0.15 - 0.06 * (i % 4), { trail: false, dustSize: 10, dustOp: 0.45 }); });
// VOLLEY 1 (the SW warriors), VOLLEY 2 (the NE warriors + the ends) in the voice pauses; auto-aim at the nearest blue box
const BC = BB1.reduce((a, p) => [a[0] + p[0] / 5, a[1] + p[1] / 5], [0, 0]);
VFRONT(RSW, BC, V1, { seed: 71, shake: BLUE, span: 0.3 });
VFRONT([RN, ...RNE, RS], BC, V2, { seed: 72, shake: BLUE, span: 0.45 });
BLUE.forEach((id, i) => BW.hit(id, V1 + 0.3 + 0.05 * i, { from: RSW[Math.min(i, 3)], at: BB1[i], loss: 0.1, marks: 0 }));
// "every man in his five companies": the blue boxes break up one after another (no marks), Custer's banner fades last
["c1", "c2", "c3", "c4", "c5"].forEach((id, i) => BW.wipe(id, V2 + 0.45 + i * 0.22, { at: BB1[i], marks: 0 }));
tl.to(CUS, { autoAlpha: 0, duration: 1.2 }, V2 + 1.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// Reno Hill (off screen until the pull-back): the surviving companies dug in, warriors round them
const RH = { h0: [1735, 1065], h1: [1805, 1045], h2: [1768, 990] };
Object.entries(RH).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
const RHR = { q0: [[1655, 1030], [1560, 1060]], q1: [[1700, 1145], [1610, 1180]], q2: [[1860, 1115], [1700, 1240]] };
Object.entries(RHR).forEach(([id, r]) => UNIT(id, "british", r[0], "cavalry", { ech: "" }));
// "two hundred and sixty-eight": the ledger alone (THE ARMIES out), the rows on their words
BW.O.ledger.show(W_.n268 + 0.05, { title: "LITTLE BIGHORN", sub: "25-26 June 1876" });
BW.rowParts("blue", [["268 US dead", W_.n268 + 0.3]]);
BW.rowParts("blue", [["Custer and about 210 men", W_.dead - 0.4]]);
BW.rowParts("blue", [["not one left alive", W_.dead + 0.5]]);
BW.O.ledger.hide(W_.worst - 0.3);
// "It was the worst defeat": the pull-back over the whole field, the stamp
wstampL("THE WORST DEFEAT", 1450, 470, W_.worst + 0.1, W_.wars - 0.4, null, 30);
// "Indian Wars": the warriors draw off from Reno Hill and the ridge toward the village; the village leaves
Object.entries(RHR).forEach(([id, r], i) => march(id, r, W_.army + 0.8 + 0.15 * i, 2.6, { trail: false, dustSize: 12, dustOp: 0.4 }));
const OFF = { s0: [1215, 470], s1: [1160, 455], s2: [1105, 440], s3: [1050, 425], n0: [1190, 410], n1: [1135, 395], n2: [1080, 380], n3: [1025, 365], e0: [1270, 485], e1: [970, 350] };   // back toward the village (SW), never through each other
Object.entries(OFF).forEach(([id, p], i) => march(id, [RED[id][1], p], W_.army + 1.0 + 0.08 * i, 2.8, { trail: false, dustSize: 12, dustOp: 0.4 }));
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.08, wind: [30, -30] }) });
camera(_camH(KEYS));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17], { show: true });
}
