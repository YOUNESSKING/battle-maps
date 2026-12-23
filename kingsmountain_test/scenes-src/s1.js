// S1 (k-1), Kings Mountain TEST V1 "OURS" = THE DIVE scene. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset).
// Build (from kingsmountain_test/): python3 kit/build_scene.py s1 kmwide k-1 k-1 --borrow --inset km14
// Model: littlebighorn/scenes-src/c1.js (dive scene + camera segments).
// TIME BASE: the narration has a 1.0 s lead-in, so this scene starts at film 1.0: SCENE s = FILM s - 1.0. The dive file
//   dive/films/kingsmountain_test.json is in FILM seconds (r2: sw 10.4, landing 11.8); here SW = 9.4, landing 10.8.
// The film's first ~12 s are the DIVE BLOCK (the v6 3D world + clouds + dive over `kmwide`, landing on `km14` on the ridge), composited over
//   this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6, so this scene's camera is the r22 path (wide -> fall -> land) and HOLDS the
//   landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey: km14 x3.2 = kmwide x25.6, dist 45.98), then pushes in slowly to the end.
// Voice (word_times.json, SCENE s): "In seventeen eighty," 0.02-1.02 | "in the Carolinas," 1.28-2.26 | "Britain was close to winning back the
//   American South," 2.64-5.39 | "and the plan rested on Americans who would fight for the King." 5.78-8.93 ("Americans" 7.04) | pause |
//   "On the seventh of October," 9.80-11.07 | "about a thousand of them held a wooded ridge on the border:" 11.25-14.35 | pause |
//   "Kings Mountain." 14.80-15.62 | pause | "One hour later," 16.24-17.2 | "that army no longer existed." 17.36-19.22 ("no" 17.90, "longer"
//   18.20, "existed" 18.58) | silence to 19.97.
// Beats (r2, critics A 1-2 / B 1, 5; LAND ON THE WORD, rows in SPEC_V1.md). Under the dive (the json pins, film s): one red box on the ridge
//   from frame 0, three blue boxes on the road west of it (static flag pins), plaque 1780 (1.02), the riders' road traced 1.5-3.0, the camera
//   moving from ~3 s, stamp THE AMERICAN SOUTH on its words (5.24), the second red box drops on "Americans" (8.04), deck, white-out, the
//   LANDING at film 11.8 right after "On the seventh of October,".
//   2D (from the hand-off, scene s): the bare ridge on `km14`, the plaque still 1780 alone through the seam (no ghost plate); "about a thousand
//   of them" 11.25: the plaque turns to 7 OCTOBER 1780 and three red boxes drop onto the crest; a slow push-in from 11.2 to the end; the riders
//   come down the road from 12.6; "Kings Mountain" 14.80: the label, its fade started 0.45 s early (in the pause) so it is fully readable ON the
//   word; the ring CLOSES on "One hour later" 16.24; "no longer existed": the three red boxes fade one by one on "no" 17.90, "longer" 18.20,
//   "existed" 18.58 (BW.wipe, no marks, no slam).
//   NO THE ARMIES key in this scene: neither side's name is spoken in k-1 (STYLE_LOCK 1c); it steps in on "Patriot militia" in s2.
{
const P = "k-1";
const _p = [at(P, "In seventeen eighty"), at(P, "in the Carolinas"), at(P, "and the plan rested"), at(P, "On the seventh of October"), at(P, "Kings Mountain"),
  at(P, "One hour later"), at(P, "no longer existed")];   // (the phrases, checked to exist)
const W_ = { y1780: 0.02, plan: 5.78, amer: 7.04, king: 8.32, oct7: 9.80, thou: 11.25, km: 14.80, hour: 16.24, no: 17.90, longer: 18.20, existed: 18.58 };   // measured onsets (scene s = film s - 1.0)
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `kmwide`; the km14 map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
const LB = INSET("km14", { s0: 2.2, s1: 2.8, close: true });
const PP = (x, y) => [LB.box[0] + x * LB.k, LB.box[1] + y * LB.k];          // km14 map px -> kmwide map px
const SP = (s) => s / LB.k;                                                  // km14 camera scale -> kmwide camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = false) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (films/kingsmountain_test.json): target = the ridge centre km14 (1440, 810) = kmwide (1787.125, 1039.5); SW = 9.4 scene (10.4 film);
//   landing SW + 1.4 = 10.8 scene = 11.8 film; CEND (= landKey) held SW + 0.75 .. SW + 1.8 (the seam needs it from SW + 1.0)
const SW = 9.4, LAND = [1440, 810], TGT = PP(...LAND), KL = 3.2;
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...TGT, SP(KL)];                           // landed (= landKey): the ridge in the centre, the road end north-west of it
const CRING = [...PP(1440, 812), SP(3.62)];              // the slow push-in from the hand-off to "no longer existed" (nothing stands still)
const CENDX = [...PP(1440, 812), SP(3.8)];
{ const A0 = [TGT[0] - 150, TGT[1] - 110, 1.05], A1 = [TGT[0] - 75, TGT[1] - 55, 1.15], AD = [TGT[0], TGT[1] - 1, SP(KL) * 0.77];
  seg(0, SW - 1.4, A0, A1, "sine.inOut");
  seg(SW - 1.4, SW, A1, AD, "power2.in", true);
  seg(SW, TZ1, [AD[0], AD[1], SP(KL) * 0.89], CEND, "power2.out"); }
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, W_.no, CEND, CRING, "sine.inOut");
seg(W_.no + 0.02, END, CRING, CENDX, "sine.inOut");
CAM_KEYS = camKeys();   // (the drop-ins below size their fall by the camera scale at their time)
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "In seventeen eighty" -> 1780 (= the dive's plaque, film 1.02); "On the seventh of October" -> 7 OCTOBER 1780 (under the dive)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const TP = W_.y1780, d = B.date("1780", TP);
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
BW.date("7 OCTOBER 1780", W_.thou);   // r2 (critic A 2): 1780 alone through the seam (the dive plaque says 1780); the day turns on "about a thousand" (spoken at 9.80: on-or-after its word)
// ---------------------------------------------------------------------------------------------------------------------------------
// the wide layout (kmwide px) = the json pins: under the dive from frame 0, hidden before the swap
// ---------------------------------------------------------------------------------------------------------------------------------
const WR = { wa: [1772, 1050], wb: [1812, 1022] }, WB = { wx: [1257, 1059], wy: [1377, 1119], wz: [1505, 1107] };   // = the json pins
UNIT("wa", "british", WR.wa, "infantry", { ech: "" });
UNIT("wb", "british", WR.wb, "infantry", { ech: "", t: W_.amer });   // drops on "Americans" (who would fight for the King)
Object.entries(WB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "" }));
hideU([...Object.keys(WR), ...Object.keys(WB)], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed (inset, km14 px): the Loyalists on the crest, the riders on the road end north-west of the ridge
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const DUST = { dustSize: 2.2, dustOp: 0.4, trail: false, n: 40 };   // kmwide px
const TIN = SW + 0.9;    // under the last stratus
// the ridge on km14: axis A -> B (65.9 px), RK(u, d) = fraction u along the crest, d px off it (d > 0 = the NW side)
const A = [1412, 826], Bq = [1469, 793], LAB = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]), AX = [(Bq[0] - A[0]) / LAB, (Bq[1] - A[1]) / LAB], NN = [AX[1], -AX[0]];
const RK = (u, d) => [A[0] + AX[0] * u * LAB + NN[0] * d, A[1] + AX[1] * u * LAB + NN[1] * d];
const SLICE = (L, s0, s1) => { const out = []; let acc = 0;
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]), lerp = (s) => [a[0] + (b[0] - a[0]) * (s - acc) / d, a[1] + (b[1] - a[1]) * (s - acc) / d];
    if (s0 >= acc && s0 <= acc + d && !out.length) out.push(lerp(s0));
    if (out.length && s1 > acc + d) out.push(b);
    if (out.length && s1 <= acc + d) { out.push(lerp(s1)); break; }
    acc += d; }
  return out; };
const LLEN = (L) => L.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) : 0), 0);
const NEAR = (L, p) => { let best = 0, bd = 1e9, acc = 0;
  for (let i = 1; i < L.length; i++) { const a = L[i - 1], b = L[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const q = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (d * d))), x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, e = Math.hypot(p[0] - x, p[1] - y);
    if (e < bd) { bd = e; best = acc + d * q; } acc += d; }
  return best; };
// the Loyalists: three red boxes along the crest (26 km14 px apart = ~84 screen px)
const RED = { r0: RK(0.1, 0), r1: RK(0.5, 0), r2: RK(0.9, 0) };
Object.entries(RED).forEach(([id, p], i) => UNIT(id, "british", PP(...p), "infantry", { ech: "", t: W_.thou - 0.2 + 0.1 * i }));   // r2: they drop onto the crest on "about a thousand of them" (the 0.6 s drop starts 0.2 s early)
// the riders: 8 blue boxes on the baked road (it ends north-west of the ridge), the right column leading
const ROAD = [[1108, 451], [1149, 450], [1162, 492], [1165, 537], [1187, 571], [1228, 607], [1265, 638], [1302, 670], [1337, 694], [1368, 722]];
const LANE_R = [...ROAD, [1366, 776], RK(-0.78, 14), RK(-0.62, -30), RK(0, -46), RK(0.5, -46), RK(1, -46)];      // round the SW end, along the SE side
const LANE_L = [...ROAD, [1384, 760], RK(0.1, 46), RK(0.5, 46), RK(1, 46), RK(1.5, 34), RK(1.72, 0)];            // along the NW side, round the NE end
const FORK = LLEN(ROAD), RING = 30;
const BLUE = {   // id: [lane, station, start offset behind the fork]
  b0: [LANE_R, RK(1, -RING), 140], b1: [LANE_R, RK(0.5, -RING), 174], b2: [LANE_R, RK(0, -RING), 208], b3: [LANE_R, RK(-0.46, 0), 242],
  b4: [LANE_L, RK(1.46, 0), 276], b5: [LANE_L, RK(1, RING), 310], b6: [LANE_L, RK(0.5, RING), 344], b7: [LANE_L, RK(0, RING), 378] };
const TRIDE = 12.6;   // r2: the column starts beyond the frame's top edge and rides down the road; the ring CLOSES on "One hour later"
Object.entries(BLUE).forEach(([id, [L, st, off]], i) => { const route = [...SLICE(L, FORK - off, NEAR(L, st)), st].map((q) => PP(...q));
  UNITF(id, "allies", route[0], "infantry", { ech: "", t: TRIDE - 0.3, fade: 0.3 });
  march(id, route, TRIDE, W_.hour - TRIDE, DUST); });
// "Kings Mountain": the label, its fade started 0.45 s early (in the pause 14.35-14.80) so it is fully readable ON the word
PLACE_LABEL("Kings Mountain", TGT, W_.km - 0.45, { size: 38, dy: 226, hold: W_.no - 0.4 - (W_.km - 0.45) });
// "that army no longer existed": the red boxes fade one by one (no marks, no slam)
[["r0", W_.no], ["r1", W_.longer], ["r2", W_.existed]].forEach(([id, t]) => BW.wipe(id, t, { at: PP(...RED[id]), marks: 0 }));
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/kingsmountain_test.json landKey
}
