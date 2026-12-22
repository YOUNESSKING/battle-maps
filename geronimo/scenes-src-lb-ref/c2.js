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
// Map `lbh` (z14, no roads, no baked names). Map px (kit/PLACES.md): Battle Ridge runs NW-SE: Last Stand Hill 1182,224 (NW end) .. Battle ridge 1229,268
//   .. Keogh 1249,279 .. Calhoun Hill 1295,329 (SE end); Deep Ravine 1142,309 (W, down to the river); Ford B 1306,603; Reno Hill 1766,1050;
//   village lodges on the west bank (= custer end.js LODGE_LINES; the north end 1250..1290, 616..712 is in the frame).
// FACTS (FACT_NOTES part1; FACTCHECK_A, critic B 4): 25 June 1876; Custer and every man of his five companies killed; "In all, two hundred and
//   sixty-eight Americans were killed" (the regiment's dead incl. scouts/civilians and the later dead); "the worst defeat the United States Army ever
//   suffered in the wars on the Great Plains". Respect: no "massacre", the warriors defend their village and win; deaths = boxes fading (BW.wipe, no
//   marks, no hit wash), no slam on the deaths.
// Voice (RE-VOICED c-2, voice_kokoro.wav silences, scene s = film s - 18.93): "On the twenty-fifth of June," 0.13-1.45 | pause | "warriors defending
//   their village wiped out George Armstrong Custer" 1.82-5.71 ("George Armstrong Custer" ~4.2) | pause 5.71-6.12 | "and every man in his five
//   companies." 6.12-8.27 | pause 8.27-8.83 (THE VOLLEY) | "In all," 8.83-9.33 | pause | "two hundred and sixty-eight Americans were killed."
//   9.75-12.44 | pause 12.44-13.09 | "It was the worst defeat" 13.09-14.23 ("worst defeat" ~13.45) | "the United States Army ever suffered in the
//   wars on the Great Plains." 14.45-18.59 ("Great Plains" ~17.7) | silence to 19.13.
// Beats (fix r2, critic A 3 / B 3, 5a, 9): frame 0 = Battle Ridge with the village's north end in the bottom of the frame: Custer's five companies
//   (blue cavalry boxes) along the ridge, Calhoun Hill (SE) .. Last Stand Hill (NW); plaque 1876 -> 25 JUNE 1876 on "On the twenty-fifth of June";
//   "warriors defending their village": the warriors come in loose groups, staggered: from the village across Ford B and up the coulees (S), up Deep
//   Ravine from the river (W), round the north end (N, NE); each stops >= ~40 screen px short of the blue boxes; "George Armstrong Custer": his
//   banner on Last Stand Hill with his company, inside the ring; ONE volley in the clean pause 8.27-8.83 (the 0.41 s gap 5.71-6.12 is too short: its
//   ripple tail ran under "every man"); the blue boxes fade one after another (BW.wipe, no marks), the banner fades; "In all": THE ARMIES steps out,
//   the ledger LITTLE BIGHORN / 25-26 June 1876, rows CUSTER AND HIS FIVE COMPANIES, then 268 AMERICANS KILLED IN ALL on "two hundred and sixty-eight";
//   "It was the worst defeat": the camera pulls back over the whole field (Reno Hill: the surviving companies dug in, warriors round them), stamp THE
//   WORST DEFEAT; "Great Plains": the warriors draw off, the village leaves (lodges fade).
{
const P = "c-2";
const _p = [at(P, "On the twenty-fifth of June"), at(P, "warriors defending their village"), at(P, "George Armstrong Custer"), at(P, "every man in his five companies"),
  at(P, "In all"), at(P, "two hundred and sixty-eight"), at(P, "It was the worst defeat"), at(P, "Great Plains")];   // (the phrases, checked to exist)
const W_ = { d25: 0.13, war: 1.82, custer: 4.2, every: 6.12, inall: 8.83, n268: 9.75, worst: 13.45, army: 14.45, plains: 17.7 };   // measured onsets
const V2 = 8.29;   // the voice pause 8.27-8.83
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const C0 = [1262, 405, 1.7], C1 = [1255, 386, 1.78], CW = [1470, 740, 1.12], CE = [1462, 744, 1.1];
const KEYS = [[0, ...C0], [V2 - 0.2, ...C1, "sine.inOut"], [W_.worst - 0.15, 1254, 384, 1.8, "sine.inOut"], [W_.army + 0.6, ...CW, "power2.inOut"], [END, ...CE, "sine.inOut"]];
CAM_KEYS = KEYS;   // CAM_AT (VFRONT, BW.wipe) reads the path before camera() at the end (after the volleys fill _VT)
// ---------------------------------------------------------------------------------------------------------------------------------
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
const MEAN = (ps) => ps.reduce((a, p) => [a[0] + p[0] / ps.length, a[1] + p[1] / ps.length], [0, 0]);
// plaque (c1 ends on 1876): the day on its words
BW.dateNow("1876");
BW.date("25 JUNE 1876", W_.d25 + 0.05); SFX("tick", W_.d25 + 0.15);
// THE ARMIES (on from frame 0 = c1's end; out for the ledger, back after it)
const ARMIES = [{ name: "7th Cavalry", sub: "US Army", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }];
BW.legend(0, W_.inall - 0.25, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(W_.worst + 0.2, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// the village (lodges, west bank) from frame 0 (its north end in the bottom of the ridge frame); it leaves on the last words
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_EL = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
tl.to(LODGE_EL, { autoAlpha: 0, duration: 1.0, stagger: 0.003 }, W_.plains - 0.5);   // fix r1 (critic B 8): the village leaves on "Great Plains", not after it
// ---------------------------------------------------------------------------------------------------------------------------------
// Custer's five companies along Battle Ridge (Calhoun Hill SE .. Last Stand Hill NW; gaps 36-52 map px = 61-88 screen px at 1.7)
const BB = { c1: [1298, 333], c2: [1274, 292], c3: [1243, 266], c4: [1209, 249], c5: [1182, 222] };   // L (Calhoun Hill), I (Keogh), C, E, F (Last Stand Hill)
const BLUE = Object.keys(BB);
BLUE.forEach((id) => UNIT(id, "allies", BB[id], "cavalry", { ech: "" }));
const CUS = BANNER("custer", "George A. Custer", "us", "c5", W_.custer + 0.05, { side: [0, -16] });   // on Last Stand Hill with his men, inside the ring (the north warriors stand NW / NE of it: the banner never covers a box)
// the warriors: loose groups, staggered, from below and from the north; each halts >= 46 map px (~80 screen px centre to centre) off the nearest blue box
const RED = {
  // Gall's warriors: out of the village, across Ford B and up the coulees toward Calhoun Hill (S)
  s0: [[1310, 562], [1322, 470], [1318, 378]], s1: [[1352, 540], [1366, 440], [1352, 352]], s2: [[1266, 578], [1262, 470], [1270, 374]],
  // up Deep Ravine from the river (W)
  w0: [[1150, 408], [1190, 362], [1222, 322]], w1: [[1098, 344], [1140, 314], [1170, 292]], w2: [[1066, 290], [1104, 262], [1136, 246]],
  // round the north end (N, NE)
  n0: [[1080, 150], [1104, 172], [1128, 192]], n1: [[1196, 96], [1230, 130], [1240, 176]], e0: [[1232, 128], [1266, 168], [1262, 222]],
};
const T0 = { s0: 1.9, s1: 2.15, s2: 2.4, w0: 2.7, w1: 2.95, w2: 3.2, n0: 3.6, n1: 3.9, e0: 4.3 }, TARR = V2 - 0.35;   // every ride ends >= 0.3 s before the volley
Object.entries(RED).forEach(([id, pp]) => { UNIT(id, "british", pp[0], "cavalry", { ech: "", t: T0[id] - 0.1 });
  march(id, pp, T0[id] + 0.1, TARR - T0[id] - 0.1 - (id < "s" ? 0.4 : 0), { trail: false, dustSize: 9, dustOp: 0.45 }); });
// THE VOLLEY in the clean pause after "five companies." (three groups along their whole fronts, auto-aim at the nearest blue box)
const FIN = (ids) => ids.map((id) => RED[id][2]);
VFRONT(FIN(["s2", "s0", "s1"]), MEAN([BB.c1, BB.c2]), V2, { seed: 71, shake: BLUE, span: 0.24 });
VFRONT(FIN(["w0", "w1", "w2"]), MEAN([BB.c3, BB.c4, BB.c5]), V2 + 0.05, { seed: 72, shake: BLUE, span: 0.24 });
VFRONT(FIN(["n0", "n1", "e0"]), MEAN([BB.c5, BB.c4, BB.c3]), V2 + 0.1, { seed: 73, shake: BLUE, span: 0.24 });   // fix r1: the ripple ends ~0.1 s before "In all"
// "every man in his five companies": the blue boxes fade one after another (no marks, no hit wash), Custer's banner fades last
["c1", "c2", "c3", "c4", "c5"].forEach((id, i) => BW.wipe(id, V2 + 0.4 + i * 0.16, { at: BB[id], marks: 0 }));
tl.to(CUS, { autoAlpha: 0, duration: 1.0 }, V2 + 1.05);
// ---------------------------------------------------------------------------------------------------------------------------------
// Reno Hill (off screen until the pull-back): the surviving companies dug in, warriors round them
const RH = { h0: [1735, 1065], h1: [1805, 1045], h2: [1768, 990] };
Object.entries(RH).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
const RHR = { q0: [[1655, 1030], [1560, 1060]], q1: [[1700, 1145], [1610, 1180]], q2: [[1860, 1115], [1700, 1240]] };
Object.entries(RHR).forEach(([id, r]) => UNIT(id, "british", r[0], "cavalry", { ech: "" }));
// "In all": the ledger alone (THE ARMIES out); the rows = only spoken things
BW.O.ledger.show(W_.inall + 0.05, { title: "LITTLE BIGHORN", sub: "25-26 June 1876" });
BW.rowParts("blue", [["Custer + 5 companies", W_.inall + 0.3]]);   // fix r1 (critic B 9): short rows, no wrap onto the divider
BW.rowParts("blue", [["268 killed in all", W_.n268 + 0.1]]);
BW.O.ledger.hide(W_.worst - 0.45);
// "It was the worst defeat": the pull-back over the whole field, the stamp
wstampL("THE WORST DEFEAT", 1520, 620, W_.worst + 0.05, W_.worst + 3.4, null, 42);   // fix r1 (critic B 9): phone size (>= 36 px caps)
// "the United States Army ever suffered ...": the warriors draw off from Reno Hill and the ridge toward the village; the village leaves
Object.entries(RHR).forEach(([id, r], i) => march(id, r, W_.army + 0.8 + 0.15 * i, 2.6, { trail: false, dustSize: 12, dustOp: 0.4 }));
const OFF = { s0: [1310, 548], s1: [1384, 520], s2: [1236, 540],   // fix r1: the south group spread (~70 map px), no box on another
  w0: [1170, 430], w1: [1120, 380], w2: [1080, 330], n0: [1060, 150], n1: [1215, 95], e0: [1268, 130] };   // back down the coulees / away north; never through each other
Object.entries(OFF).forEach(([id, p], i) => march(id, [RED[id][2], p], W_.army + 1.0 + 0.08 * i, 2.8, { trail: false, dustSize: 12, dustOp: 0.4 }));
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volley
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 1.78, wind: [30, -30] }) });
camera(_camH(KEYS));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17], { show: true });
}
