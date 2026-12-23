// coordinator pattern (= littlebighorn c2 / hancock m2e): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later;
// flash-sync camera holds (the camera stands still from 0.13 s before each volley start to 0.03 s after it).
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
// S2 (k-2), Kings Mountain TEST V1 "OURS". Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s2 kmridge k-2 k-2 --borrow
// Map `kmridge` (z16, 1.95 m / map px; no road, no baked names). The crest runs SW (1328,873) -> NE (1557,739), ~265 map px (kit/PLACES.md).
// FACTS (FACT_NOTES 4-6): about 900 riflemen; about 3 pm; the ridge surrounded and climbed from every side; the Loyalists charged downhill with
//   the bayonet "again and again" (NOT "three times"); the riflemen gave ground, then came back. Who stood where (standard NPS account, the
//   boxes carry NO names): right column round the SW end along the SE side (Campbell, Sevier, McDowell, Winston), left column along the NW side
//   (Shelby, Williams/Lacey, Cleveland) with Chronicle/Hambright at the NE end. Respect: no hit-slams, no glory; no deaths shown in this scene.
// Voice (word_times.json, scene s = film s - 20.97): "They were hunted by about nine hundred riflemen:" 0.03-2.45 ("about" 0.76) | pause |
//   "Patriot militia from Virginia," 2.96-4.79 | "the Carolinas, and the settlements beyond the mountains." 5.05-7.81 | pause 7.81-8.38 |
//   "At about three in the afternoon," 8.38-10.07 | "the riflemen surrounded the ridge," 10.29-12.14 ("surrounded" 10.94) | "and climbed it from
//   every side." 12.46-13.95 ("climbed" 12.56, "every" 13.36) | pause 13.95-14.70 (VOLLEY 1) | "The Loyalists charged downhill with the bayonet,"
//   14.70-17.42 ("charged" 15.42) | pause | "again and again." 17.83-18.80 ("again" 17.83, "again." 18.44) | pause 18.80-19.55 (VOLLEY 2) |
//   "Each time, the riflemen gave ground," 19.55-21.6 ("gave" 21.06) | "then came back," 21.84-22.6 | "from tree to tree." 22.70-23.80 |
//   silence to 24.56 (VOLLEY 3).
// Beats (LAND ON THE WORD; rows in SPEC_V1.md): frame 0 = the ridge, 7 red boxes along the bare crest, plaque 7 OCTOBER 1780;
//   "about nine hundred riflemen" 0.76: 8 blue boxes drop in at the west, in two columns (r2: the 0.6 s drops start 0.2 s early: they LAND on the word); "Patriot militia" 2.96: THE ARMIES steps in, the two
//   columns ride round the ridge (right column round the SW end, left column along the NW side); "At about three" 8.38: the plaque turns to the
//   watch, 3 PM; the ring CLOSES on "surrounded" 10.94; the SE side climbs, landing on "climbed" 12.56, the NW side + the NE end land on "every"
//   13.36; VOLLEY 1 in the pause 13.97 (blue from every side, the crest answers); the SW red boxes start downhill on "The Loyalists" and land on
//   "charged" 15.42, the blue boxes below give ground; they go back up; the centre charges, landing on "again" 17.83; the NE end, landing on
//   "again." 18.44; VOLLEY 2 in the pause 18.83; "the riflemen gave ground": every blue box steps back, landing on "gave" 21.06; "then came back"
//   21.84: every blue box is back at close range ON the phrase; "from tree to tree": short bounds forward; VOLLEY 3 in the last silence 23.83.
{
const P = "k-2";
const _p = [at(P, "about nine hundred riflemen"), at(P, "Patriot militia"), at(P, "At about three"), at(P, "the riflemen surrounded"), at(P, "and climbed it"),
  at(P, "from every side"), at(P, "The Loyalists charged"), at(P, "again and again"), at(P, "Each time"), at(P, "gave ground"), at(P, "then came back"),
  at(P, "from tree to tree")];   // (the phrases, checked to exist)
const W_ = { about: 0.76, patriot: 2.96, three: 8.38, rifle: 10.29, surr: 10.94, climbed: 12.56, every: 13.36, loyal: 14.70, charged: 15.42, again1: 17.83,
  again2: 18.44, each: 19.55, gave: 21.06, back: 21.84, tree: 22.70 };   // measured onsets (tools/doc_kit/word_times.py, scene seconds)
const V1 = 13.97, V2 = 18.83, V3 = 23.83;   // the voice pauses 13.95-14.70, 18.80-19.55, 23.80-24.56
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const C0 = [1372, 812, 2.0], C1 = [1440, 808, 2.4];
const KEYS = [[0, ...C0], [W_.patriot, 1376, 812, 2.02, "sine.inOut"], [W_.three - 0.3, ...C1, "sine.inOut"], [V1 - 0.2, 1442, 806, 2.46, "sine.inOut"],
  [W_.charged + 0.4, 1420, 824, 2.56, "sine.inOut"], [W_.again2 + 0.2, 1452, 800, 2.5, "sine.inOut"], [W_.gave + 0.3, 1440, 808, 2.4, "sine.inOut"],
  [V3 - 0.2, 1440, 808, 2.52, "sine.inOut"], [END, 1440, 808, 2.56, "sine.inOut"]];
CAM_KEYS = KEYS;   // CAM_AT (VFRONT) reads the path before camera() at the end (after the volleys fill _VT)
// ---------------------------------------------------------------------------------------------------------------------------------
// the ridge geometry (kmridge map px): axis A -> B, unit vector AX, the NW normal NN; RP(u, d) = the point at fraction u along the crest, d px
//   off it (d > 0 = the NW side, d < 0 = the SE side)
const A = [1328, 873], Bq = [1557, 739], LEN_AB = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]);
const AX = [(Bq[0] - A[0]) / LEN_AB, (Bq[1] - A[1]) / LEN_AB], NN = [AX[1], -AX[0]];   // NN = (-0.505, -0.863): north-west
const RP = (u, d) => [+(A[0] + AX[0] * u * LEN_AB + NN[0] * d).toFixed(1), +(A[1] + AX[1] * u * LEN_AB + NN[1] * d).toFixed(1)];
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = (o.wide ?? 26) / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(6, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, wide: _wd, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const SLICE = (L, s0, s1) => { const out = []; let acc = 0;   // the part of polyline L between arc lengths s0 .. s1
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), lerp = (s) => [a[0] + (b[0] - a[0]) * (s - acc) / d, a[1] + (b[1] - a[1]) * (s - acc) / d];
    if (s0 >= acc && s0 <= acc + d && !out.length) out.push(lerp(s0));
    if (out.length && s1 > acc + d) out.push(b);
    if (out.length && s1 <= acc + d) { out.push(lerp(s1)); break; }
    acc += d; }
  return out; };
const LLEN = (L) => L.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) : 0), 0);
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// plaque (s1 ends on 7 OCTOBER 1780); "At about three": the watch, 3 PM
BW.dateNow("7 OCTOBER 1780");
// (the plaque swap takes 0.8 s: old out 0.35, new in 0.3-0.8, power2.out; started 0.55 s early, inside the pause 7.81-8.38: the watch is ~90 % in 3 frames after the word)
BW.time(W_.three - 0.55, { hands: "15:00", header: "7 OCTOBER 1780" }); SFX("tick", W_.three);
// THE ARMIES, in on "Patriot militia"
BW.legend(W_.patriot, END + 1, [{ name: "Patriot militia", sub: "about 900 riflemen", color: "#2c57b7" }, { name: "Loyalist militia", sub: "about 1,000 on the ridge", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the Loyalists: 7 red boxes along the crest from frame 0 (41 map px apart = ~98 screen px at 2.4)
const RU = [0.04, 0.19, 0.35, 0.5, 0.66, 0.81, 0.96], RED = RU.map((_, i) => "r" + i), RC = RU.map((u) => RP(u, 0));
RED.forEach((id, i) => UNIT(id, "british", RC[i], "infantry", { ech: "" }));
// the Patriots: 8 blue boxes. Stations: [fraction along the crest, side (+1 NW / -1 SE / 0 = the NE end, on the axis)]
const BS = { cam: [0.08, -1], sev: [0.36, -1], mcd: [0.64, -1], win: [0.92, -1], she: [0.08, 1], wil: [0.36, 1], cle: [0.64, 1], chr: [1, 0] };
const BLUE = Object.keys(BS);
const ST = (id, d) => { const [u, sd] = BS[id]; return sd ? RP(u, sd * d) : RP(1 + (d - 10) / LEN_AB, 0); };   // the station d px off the crest (the NE end: off red box r6)
const RING = 57, CLIMB = 35, BACK = 64, STEP = 52, TREE = 30;
// the two columns' roads round the ridge, 95 px out (right column: round the SW end, along the SE side; left column: along the NW side, round the NE end)
const LR = [[1000, 812], [1090, 850], [1180, 890], [1246, 921], [1304, 965], RP(0, -95), RP(0.36, -95), RP(0.64, -95), RP(0.92, -95)];
const LL = [[1000, 770], [1090, 790], [1180, 800], RP(0, 95), RP(0.36, 95), RP(0.64, 95), RP(1, 95), [1586, 649], [1639, 691]];
const S0 = { win: 200, mcd: 150, sev: 100, cam: 50, chr: 200, cle: 150, wil: 100, she: 50 };   // start arc lengths (the farthest-going box leads)
const NEAR = (L, p) => { let best = 0, bd = 1e9, acc = 0;   // arc length of the point of L nearest to p
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const q = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (d * d))), x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, e = Math.hypot(p[0] - x, p[1] - y);
    if (e < bd) { bd = e; best = acc + d * q; } acc += d; }
  return best; };
const ROUTE = {};
BLUE.forEach((id, i) => { const L = BS[id][1] < 0 ? LR : LL, end = ST(id, RING), s1 = id === "chr" ? LLEN(LL) : NEAR(L, end);
  ROUTE[id] = [...SLICE(L, S0[id], s1), end];
  UNIT(id, "allies", ROUTE[id][0], "infantry", { ech: "", t: W_.about - 0.2 + 0.09 * [3, 2, 1, 0, 3, 2, 1, 0][i] }); });   // the column heads first
// "Patriot militia ...": the two columns ride round the ridge; the ring CLOSES on "surrounded"
const T_RIDE = W_.patriot + 0.05;
BLUE.forEach((id) => march(id, ROUTE[id], T_RIDE, W_.surr - T_RIDE, { n: 60, dust: false }));
// "and climbed it": the SE side lands on "climbed"; "from every side": the NW side and the NE end land on "every"
const SE = ["cam", "sev", "mcd", "win"], NW = ["she", "wil", "cle", "chr"];
SE.forEach((id, i) => march(id, [ST(id, RING), ST(id, CLIMB)], W_.climbed - 0.85 + 0.03 * i, 0.82 - 0.03 * i, { trail: false, dust: false }));
NW.forEach((id, i) => march(id, [ST(id, RING), ST(id, CLIMB)], W_.every - 0.85 + 0.03 * i, 0.82 - 0.03 * i, { trail: false, dust: false }));
// VOLLEY 1 (the pause after "from every side."): the riflemen fire uphill from both sides and the NE end; the crest answers downhill
const AT = (ids, d) => ids.map((id) => ST(id, d));
VFRONT(AT(SE, CLIMB), RP(0.5, 0), V1, { seed: 21, shake: RED, span: 0.26 });
VFRONT(AT(["she", "wil", "cle"], CLIMB), RP(0.4, 0), V1 + 0.06, { seed: 22, shake: RED, span: 0.26 });
VFRONT([ST("chr", CLIMB)], RC[6], V1 + 0.1, { seed: 23, span: 0.2, wide: 14 });
VFRONT(RC.slice(0, 4), RP(0.3, -CLIMB), V1 + 0.3, { seed: 24, shake: SE, span: 0.2 });
// "The Loyalists charged downhill": the SW boxes go down the SE slope, landing on "charged"; the riflemen below give ground
const DUSTC = { trail: false, dust: false };   // r2 (critic A 4): no march dust in this scene (it read as sand stains bigger than the boxes)
const CH = (ids, d, t0, t1) => ids.forEach((i, k) => march(RED[i], [RC[i], RP(RU[i], d)], t0 + 0.03 * k, t1 - t0 - 0.03 * k, DUSTC));
const UP = (ids, d, t0, t1) => ids.forEach((i) => march(RED[i], [RP(RU[i], d), RC[i]], t0, t1 - t0, { trail: false, dust: false }));
const GIVE = (ids, d0, d1, t0, t1) => ids.forEach((id) => march(id, [ST(id, d0), ST(id, d1)], t0, t1 - t0, { trail: false, dust: false }));
CH([0, 1, 2], -30, W_.loyal + 0.02, W_.charged);
GIVE(["cam", "sev"], CLIMB, BACK, W_.loyal + 0.12, W_.charged + 0.1);
UP([0, 1, 2], -30, 16.3, 17.2); GIVE(["cam", "sev"], BACK, CLIMB, 16.5, 17.35);   // back up the slope; the riflemen follow
// "again": the centre charges down the NW slope, landing on the word; "and again.": the NE end, landing on the second "again"
CH([3, 4], 30, W_.again1 - 0.6, W_.again1);
GIVE(["wil", "cle"], CLIMB, BACK, W_.again1 - 0.5, W_.again1 + 0.1);
march("r5", [RC[5], RP(RU[5], -30)], W_.again2 - 0.55, 0.55, DUSTC);
march("r6", [RC[6], RP(RU[6] + 0.07, -16)], W_.again2 - 0.52, 0.52, DUSTC);
GIVE(["win", "mcd"], CLIMB, BACK, W_.again2 - 0.45, W_.again2 + 0.06);
march("chr", [ST("chr", CLIMB), ST("chr", BACK)], W_.again2 - 0.45, 0.5, { trail: false, dust: false });
// VOLLEY 2 (the pause after "again and again."): the riflemen fire into the charges from behind the trees
VFRONT([...AT(["cam", "sev"], CLIMB), ...AT(["mcd", "win"], BACK)], RP(0.5, 0), V2, { seed: 31, shake: RED, span: 0.26 });
VFRONT([ST("she", CLIMB), ...AT(["wil", "cle"], BACK)], RP(0.4, 0), V2 + 0.06, { seed: 32, shake: RED, span: 0.26 });
VFRONT([ST("chr", BACK)], RP(RU[6] + 0.07, -16), V2 + 0.1, { seed: 33, span: 0.2, wide: 14 });
// "Each time, the riflemen ...": the charges go back up, the riflemen follow them up
UP([3, 4], 30, V2 + 0.5, 20.1);
march("r5", [RP(RU[5], -30), RC[5]], V2 + 0.5, 0.8, { trail: false, dust: false });
march("r6", [RP(RU[6] + 0.07, -16), RC[6]], V2 + 0.5, 0.8, { trail: false, dust: false });
GIVE(["wil", "cle", "win", "mcd", "chr"], BACK, CLIMB, V2 + 0.65, 20.2);
// "gave ground": the whole crest pushes out a few yards, every blue box steps back, landing on "gave"
RED.forEach((id, i) => { const d = (i % 2 ? 1 : -1) * 13; B.move(id, W_.gave - 0.6, 0.55, ...RP(RU[i], d)); B.move(id, W_.back - 0.6, 0.5, ...RC[i]); });
GIVE(BLUE, CLIMB, STEP, W_.gave - 0.55, W_.gave);
// "then came back": every blue box is back at close range ON the phrase
BLUE.forEach((id) => march(id, [ST(id, STEP), ST(id, CLIMB)], W_.back - 0.5, 0.5, { trail: false, dust: false }));
// "from tree to tree": short bounds forward, one side then the other
SE.forEach((id, i) => B.move(id, W_.tree + 0.05 + 0.06 * i, 0.3, ...ST(id, TREE)));
NW.forEach((id, i) => B.move(id, W_.tree + 0.45 + 0.06 * i, 0.3, ...ST(id, TREE)));
// VOLLEY 3 (the last silence): from every side again, the crest answers
VFRONT(AT(SE, TREE), RP(0.5, 0), V3, { seed: 41, shake: RED, span: 0.26 });
VFRONT(AT(["she", "wil", "cle"], TREE), RP(0.4, 0), V3 + 0.06, { seed: 42, shake: RED, span: 0.26 });
VFRONT([ST("chr", TREE)], RC[6], V3 + 0.1, { seed: 43, span: 0.2, wide: 14 });
VFRONT(RC.slice(3, 7), RP(0.6, CLIMB), V3 + 0.28, { seed: 44, shake: NW, span: 0.2 });
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys
BW.gl({ mpu: 2, volley: BW.smoke("musket.day", { K: 1 / 2.5, wind: [38, -18] }) });
camera(_camH(KEYS));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22], { show: true });
}
