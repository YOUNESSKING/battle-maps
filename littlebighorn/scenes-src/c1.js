// C1 (c-1), Battle 27 "After the Little Bighorn" (In The Margins). Style W borrow look (LOCK v2 = r22), content only. Build (from littlebighorn/):
//   python3 kit/build_scene.py c1 lbwide c-1 c-1 --borrow --inset lbh
// Model: scenes-src-hancock-ref/hook-a.js (dive scene + camera segments) and custer/scenes-src/end.js (the lbh village / 7th Cavalry layout).
// The film's first ~11 s are the DIVE BLOCK (dive/films/littlebighorn.json: the v6 3D world + clouds + dive over `lbwide`, landing on `lbh` on the
// village / Reno Creek mouth), composited over this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s, so this scene's camera is the
// r22 path (wide -> fall -> land) and HOLDS the landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// SW = 8.25 (fix r2, pilot critics A 15 / B 1; was 9.6): v6's first camera key is held only to ~0.9 s, so the camera moves from frame ~27 and the
//   dive is under way by ~6-7 s; landing SW + 1.4 = 9.65 s = the voice pause 9.65-10.18 right after "... the United States Army". The first 8 s
//   (dive json pins): plaque 1876 on "eighteen" (0.98), the village pins step in on "Lakota" (2.75) and "Cheyenne" (3.3), the column's route
//   down Reno Creek traced 3.7-4.8 (from its rear box), stamp A GREAT VICTORY 5.3-7.1 ("greatest victories" 5.14-5.5), the dive from ~6.5.
//   (The dive stamp's size is fixed in the locked dive index.html: no size field in the film json.)
// Voice (voice_kokoro.wav silences + char timing, scene s = film s): "In the summer of eighteen seventy-six," 0.03-2.16 ("eighteen" ~0.98) | pause |
//   "the Lakota and Cheyenne were about to win one of the greatest victories any Native people ever won over the United States Army," 2.59-9.61
//   ("greatest victories" ~5.5, "United States Army" ~8.56) | pause | "and within a year," 10.18-10.96 | pause | "lose the land they were fighting for."
//   11.42-13.22 | pause | "It started in a valley in Montana," 13.95-15.98 ("valley" ~14.9, "Montana" ~15.5) | pause | "on a river called the Little
//   Bighorn." 16.43-18.09 ("Little Bighorn" ~17.4) | silence to 18.93.
// Beats: under the dive (films/littlebighorn.json): the village as red box pins along the Little Bighorn's west bank, the 7th Cavalry column as blue
//   box flag pins on Reno Creek west of the divide (flag pins have no times: static), plaque 1876 on "eighteen" (0.98); stamp A GREAT VICTORY on
//   "greatest victories" (5.3-7.1); the column's route down Reno Creek traced 3.7-4.8; deck, white-out, landing 9.65.
//   2D (lbh close look from the hand-off): the village lodges on the west bank + three red boxes (warriors) among them, the blue column (6 cavalry
//   boxes) riding down Reno Creek toward the river; THE ARMIES; "lose the land they were fighting for": the column reaches the split point and splits
//   in three (3 thin blue arrows; Reno's 2 boxes over Ford A and north toward the village, Benteen's 1 box south-west, Custer's 3 boxes north along the bluffs); "It started in a
//   valley": the red boxes ride out of the village's south end toward Reno (stop well short); "Little Bighorn": the carved river name (no
//   floating MONTANA TERRITORY label at battle scale, critic A 12). No banner (no name spoken), no fire (no smoke preset).
{
const P = "c-1";
const _p = [at(P, "eighteen seventy-six"), at(P, "greatest victories"), at(P, "United States Army"), at(P, "and within a year"), at(P, "lose the land"),
  at(P, "It started in a valley"), at(P, "Montana"), at(P, "a river called the Little Bighorn"), at(P, "Little Bighorn")];   // (the phrases, checked to exist)
const W_ = { date: 0.98, great: 5.5, army: 8.56, year: 10.18, lose: 11.42, fight: 12.6, valley: 13.95, montana: 15.5, river: 16.43, lbh: 17.42 };   // measured onsets
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `lbwide`; the lbh map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
const LB = INSET("lbh", { s0: 2.2, s1: 2.8, close: true });
const PP = (x, y) => [LB.box[0] + x * LB.k, LB.box[1] + y * LB.k];          // lbh map px -> lbwide map px
const SP = (s) => s / LB.k;                                                  // lbh camera scale -> lbwide camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = false) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (films/littlebighorn.json): target TGT = lbh (1800, 1180) = lbwide (1260.12, 576.62) = the landed centre (the village's south half,
//   Ford A, the mouth of Reno Creek), SW = 8.25 (fix r2, was 9.6), landing SW + 1.4 = 9.65 (the pause 9.65-10.18); CEND (= landKey) held SW + 0.75 .. SW + 1.8 (K 1.6)
const SW = 8.25, LAND = [1800, 1180], TGT = PP(...LAND);
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...TGT, SP(3.0)];                          // landed (= landKey, dist 49 < the v6 deck): the village's south end (W) .. Ford A (S) .. the column on Reno Creek (E)
const CSPL = [...PP(1765, 1222), SP(2.1)];   // fix r2: lower, so Reno (Ford A) and Benteen stay inside the frame              // "lose the land": pull back over the split
const CVAL = [...PP(1690, 1150), SP(1.55)];              // "It started in a valley": the whole valley, the column north on the bluffs
const CRIV = [...PP(1670, 1140), SP(1.5)];                // "Little Bighorn": settle
{ const A0 = [TGT[0] + 70, TGT[1] + 60, 1.05], A1 = [TGT[0] + 35, TGT[1] + 30, 1.15], AD = [TGT[0], TGT[1] - 1, SP(3.0) * 0.77];
  seg(0, SW - 1.4, A0, A1, "sine.inOut");
  seg(SW - 1.4, SW, A1, AD, "power2.in", true);
  seg(SW, TZ1, [AD[0], AD[1], SP(3.0) * 0.89], CEND, "power2.out"); }
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, W_.valley, CEND, CSPL, "sine.inOut");
seg(W_.valley + 0.02, W_.river, CSPL, CVAL, "sine.inOut");
seg(W_.river + 0.02, END, CVAL, CRIV, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen seventy-six" -> JUNE 1876 lands with a hit + shake (the stamp of the first second) = the dive's plaque
// ---------------------------------------------------------------------------------------------------------------------------------
{ const TP = W_.date, d = B.date("1876", TP);   // year only until a day is spoken (25 June arrives in c2)
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the wide layout (lbwide px) = films/littlebighorn.json pins: under the dive from frame 0, hidden before the swap
// ---------------------------------------------------------------------------------------------------------------------------------
const WR = { wa: [1228, 596], wb: [1204, 548], wc: [1180, 500] }, WB = { wx: [1362, 621], wy: [1420, 623], wz: [1478, 636] };   // = the json pins
const WRT = { wa: 0, wb: 2.75, wc: 3.3 };   // = the json pins: south from frame 0, centre on "Lakota", north (the Cheyenne circle) on "Cheyenne"
Object.entries(WR).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "", ...(WRT[id] ? { t: WRT[id] } : {}) }));
Object.entries(WB).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
hideU([...Object.keys(WR), ...Object.keys(WB)], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed (inset, lbh px): the village (lodges, west bank), the warriors, the 7th Cavalry column on Reno Creek
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const DUST = { dustSize: 2.6, dustOp: 0.42, trail: false };   // lbwide px: ~40 screen px at the landed scale
const TIN = SW + 0.9;    // under the last stratus
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// the lodges (= custer end.js LODGE_LINES, lbh px), in from the landing
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_EL = LODGES.map(([x, y]) => { const [X, Y] = PP(x, y); const el = GG.pin(`<svg width="1.8" height="2.05" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`, X, Y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
tl.to(LODGE_EL, { autoAlpha: 1, duration: 0.3 }, TIN - 0.1);
// the warriors in the village (red, mounted), west of the lodge line
const RV = { r0: [1585, 1205], r1: [1490, 1112], r2: [1405, 1035] };
Object.entries(RV).forEach(([id, p], i) => UNITF(id, "british", PP(...p), "cavalry", { ech: "", t: TIN + 0.06 + 0.04 * i, fade: 0.3 }));
// the 7th Cavalry column on Reno Creek (= custer end.js IN, shifted so the whole column is inside the landed frame x 1040..2480)
//   landed frame (lbh x3.0 at 1800,1180) = x 1480..2120, y 1000..1360: the column starts at x 1940..2090 and rides ~50 px west to the split point
const COL = ["cu1", "cu2", "cu3", "rn1", "rn2", "bt1"], SPC = 36;
const P0 = (i) => [1940 + i * 30, 1316 + i * 4];
const SPLIT = (i) => [1890 + i * SPC, 1300 + i * 5];
COL.forEach((id, i) => UNITF(id, "allies", PP(...P0(i)), "cavalry", { ech: "", t: TIN + 0.04 * i, fade: 0.3 }));
const TRIDE = THOLD + 0.05;   // the column rides on from the hand-off, reaches the split point on "they were fighting for"
COL.forEach((id, i) => march(id, [P0(i), SPLIT(i)].map((q) => PP(...q)), TRIDE, W_.fight - TRIDE, DUST));
// "lose the land they were fighting for": the regiment splits in three
const TS = W_.fight + 0.05;
march("rn1", [SPLIT(3), [1960, 1350], [1830, 1372], [1770, 1366], [1745, 1340]].map((q) => PP(...q)), TS + 0.1, 3.4, DUST);   // fix r2 (critic A 11): over Ford A, then north toward the village
march("rn2", [SPLIT(4), [2010, 1366], [1880, 1392], [1806, 1396], [1785, 1374]].map((q) => PP(...q)), TS + 0.2, 3.4, DUST);
march("bt1", [SPLIT(5), [2066, 1356], [2052, 1380]].map((q) => PP(...q)), TS + 0.3, 3.0, DUST);   // fix r2 (critic A 11): short, inside the frame
arw({ pts: [[1930, 1336], [1830, 1366], [1760, 1362], [1736, 1318]].map((q) => PP(...q)), side: "carth", t: TS, dur: 1.0, width: AW(SP(1.95), 8) });   // Reno: Ford A, then north (stops short of the lodges)
arw({ pts: [[2090, 1340], [2078, 1372], [2058, 1400]].map((q) => PP(...q)), side: "carth", t: TS + 0.15, dur: 1.0, width: AW(SP(1.95), 8) });
arw({ pts: [[1880, 1270], [1830, 1170], [1790, 1080]].map((q) => PP(...q)), side: "carth", t: TS + 0.3, dur: 1.0, width: AW(SP(1.95), 8) });
// Custer's three companies north along the bluffs east of the river (toward Weir Point), spaced ~60 lbh px
const BLUFF = [[1890, 1300], [1820, 1170], [1780, 1060], [1690, 940], [1610, 850]];
[["cu1", 0], ["cu2", 1], ["cu3", 2]].forEach(([id, k]) => { const path = [SPLIT(k), ...BLUFF.slice(1, BLUFF.length - k)];
  march(id, path.map((q) => PP(...q)), TS + 0.2 + k * 0.3, END - TS - 0.6 - k * 0.3, { ...DUST, n: 40 }); });
// "It started in a valley": the warriors ride out of the village's south end toward Reno (they stop ~40 screen px short of his boxes)
const RO = { r0: [[1585, 1205], [1640, 1250], [1690, 1288]], r1: [[1490, 1112], [1560, 1220], [1632, 1300]], r2: [[1405, 1035], [1470, 1120], [1556, 1222]] };   // >= ~70 lbh px (~110 screen px) off Reno's boxes
Object.entries(RO).forEach(([id, r], i) => march(id, r.map((q) => PP(...q)), W_.valley + 0.1 + 0.15 * i, 2.6, DUST));
// "Montana": the territory label (a place label, ~3.5 s); "Little Bighorn": the carved river name
// (fix r2, critic A 12: no floating MONTANA TERRITORY label at battle scale; the carved river name carries the place)
RIVER("little_bighorn_w", "Little Bighorn", W_.lbh + 0.02, { near: PP(1590, 1045), side: "above", s: CRIV[2] });
// THE ARMIES (both sides on screen from the landing; the plaque + key are the borrow HUD)
BW.legend(THOLD - 0.3, END + 1, [{ name: "7th Cavalry", sub: "US Army", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/littlebighorn.json landKey
}
