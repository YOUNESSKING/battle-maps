// HOOK-A (hook-1), Winfield Scott Hancock #26. Style W borrow look (LOCK v2 = r22). Build (from hancock/):
//   python3 kit/build_scene.py hook-a gwide hook-1 hook-1 --borrow --inset gettys
// Models: ../custer/scenes-src/hook-a.js (the same two maps gwide -> gettys) + scenes-src-stuart-ref/hook-a.js. The film's first ~9.6 s are the
// DIVE BLOCK (dive/films/hancock.json: the v6 3D world + clouds + dive over `gwide`, landing on `gettys` on Cemetery Hill), composited over this
// scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s, so this scene's camera is the r22 path (wide -> fall -> land) and HOLDS the
// landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// SW = 8.0: landing SW + 1.4 = 9.4 s (see the film file: a landing on "toward a cemetery" 11.41 would need SW 10 = a 2.65 s frozen opening).
// Voice (voice.wav silences + syllable timing, scene s = film s): "On the first of July," 0.00-1.30 | "eighteen sixty-three," 1.68-2.89 | pause |
//   "the Union army was one hill away from losing the battle of Gettysburg." 3.37-7.53 ("one hill away" ~4.62, "losing" ~5.25, "Gettysburg" ~6.9) |
//   pause | "Its broken corps were running back through the town," 8.27-10.96 ("running back" ~9.2) | pause | "toward a cemetery on that hill."
//   11.41-13.08 ("cemetery" ~12.1, "that hill" ~12.6) | silence to 13.81.
// Beats: under the dive (films/hancock.json): Lee's army in red round the town (Hill W, Rodes N, Early drops in NE on "losing"), the Union I Corps W +
//   XI Corps NE of the town + a reserve on Cemetery Hill in blue; plaque JULY 1863 on "eighteen sixty-three" (1.70, hit + shake); stamp ONE HILL AWAY
//   on "one hill away" (4.62); the corps' roads back through the town onto the hill traced on "losing the battle" (5.3); deck, white-out, landing
//   (9.4) on Cemetery Hill. 2D (gettys close look from the hand-off): the broken blue corps north and west of the town fade in with the red boxes
//   close behind them (under the last stratus, 8.9); "running back through the town": the blue boxes run down the roads, through the town and onto
//   the hill (9.8-12.4, dust), the red boxes follow into the town's edge (stop >= 80 screen px behind); "toward a cemetery on that hill": a gold ring
//   pulses on Cemetery Hill (11.45) and the carved label CEMETERY HILL on "cemetery" (12.1); both side flags after the landing. No hero, no banner.
// FIX1 (pilot critics A+B): the dive's red corps advance from frame 0 (stepped box pins in films/hancock.json); the XI Corps pin is off the baked
//   "Gettysburg" G; the 2D units all start INSIDE the landed frame (and off the baked town name), so nothing walks in after the hand-off.
{
const H1 = "hook-1";
const _p = [at(H1, "eighteen sixty-three"), at(H1, "one hill away"), at(H1, "losing the battle of Gettysburg"), at(H1, "Its broken corps were running back through the town"),
  at(H1, "toward a cemetery on that hill"), at(H1, "cemetery")];   // (the phrases, checked to exist)
const W_ = { date: 1.70, hill: 4.62, losing: 5.25, corps: 8.27, run: 9.2, toward: 11.41, cem: 12.1 };   // measured onsets (voice.wav) win over at()
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `gwide`; the gettys map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1 });
const GT = INSET("gettys", { s0: 2.2, s1: 2.8, close: true });   // the CLOSE look from the landing on (= hook-c / hook-d's gettys look)
const PP = (x, y) => [GT.box[0] + x * GT.k, GT.box[1] + y * GT.k];          // gettys map px -> gwide map px
const SP = (s) => s / GT.k;                                                  // gettys camera scale -> gwide camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = false) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (films/hancock.json): target TGT = Cemetery Hill = the landed centre, SW = 8.0, landing SW + 1.4; CEND (= landKey) held SW + 0.75 .. SW + 1.8
const SW = 8.0, HILL = [1097, 753], TGT = PP(...HILL);
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...TGT, SP(2.6)];                          // landed (= landKey): the town (top third) .. Cemetery Hill (centre) .. the ridge south of it
const CRUN = [...PP(1078, 662), SP(2.35)];               // "running back through the town": the town + the hill in one frame
const CHILL = [...PP(1095, 735), SP(2.75)];              // "toward a cemetery on that hill": settle onto the hill
{ const A0 = [TGT[0] + 70, TGT[1] + 60, 1.05], A1 = [TGT[0] + 35, TGT[1] + 30, 1.15], AD = [TGT[0], TGT[1] - 1, 16.0];
  seg(0, 6.6, A0, A1, "sine.inOut");
  seg(6.6, SW, A1, AD, "power2.in", true);
  seg(SW, TZ1, [AD[0], AD[1], 18.5], CEND, "power2.out"); }
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, W_.toward, CEND, CRUN, "sine.inOut");
seg(W_.toward + 0.02, END, CRUN, CHILL, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen sixty-three" -> JULY 1863 lands with a hit + shake (the stamp of the first second) = the dive's plaque
// ---------------------------------------------------------------------------------------------------------------------------------
{ const TP = W_.date, d = B.date("July 1863", TP);
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the wide layout (gwide px) = films/hancock.json pins: under the dive from frame 0, hidden before the swap
// ---------------------------------------------------------------------------------------------------------------------------------
const WR = { wa: [1140, 688], wb: [1150, 745], wc: [1232, 638], wd: [1330, 674] }, WB = { wx: [1196, 700], wy: [1278, 672], wz: [1262, 748] };   // = the json pins' last steps (fix1)
Object.entries(WR).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
Object.entries(WB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
gsap.set(B.units.wd.el, { autoAlpha: 0 }); tl.to(B.units.wd.el, { autoAlpha: 1, duration: 0.3 }, W_.losing);   // = the dive's drop pin
hideU([...Object.keys(WR), ...Object.keys(WB)], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed on Cemetery Hill (inset, gettys px): the broken corps north and west of the town, the red boxes close behind them
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const DUST = { dustSize: 4.5, dustOp: 0.45, trail: false };   // gwide px: ~60 screen px at the landed scale
// the routes back (gettys px): I Corps down the Chambersburg Pike from Seminary Ridge, XI Corps down the Carlisle / Harrisburg roads, through the
//   town (hub 1080,612) and out the Baltimore Pike / Taneytown Road onto Cemetery Hill. End spots >= 30 gettys px (~75 screen px) apart.
// fix1: every start spot INSIDE the landed frame (CEND: x 728..1466, y 545..960) and clear of the baked "Gettysburg" (x 915-1055, y 612-636), so the
//   units are all on screen at the hand-off and nothing walks in later; the red keep the dive's directions (Hill W / SW, Rodes N, Early NE)
const ROUTES = {
  b0: [[900, 664], [965, 662], [1025, 656], [1052, 680], [1058, 712], [1058, 735]],     // I Corps (west, below the town's baked name)
  b1: [[930, 705], [990, 712], [1040, 730], [1080, 775]],                               // I Corps (south-west, across the fields from Seminary Ridge)
  b2: [[1088, 620], [1086, 652], [1095, 690], [1112, 728]],                // XI Corps (north, the Carlisle road through the town)
  b3: [[1165, 626], [1138, 656], [1128, 700], [1142, 762]],                // XI Corps (north-east, the Harrisburg road, the town's east side)
};
const RED = {   // Lee's army: Hill from the west, Ewell (Rodes, Early) from the north; they follow to the town's edge (well behind the blue)
  r0: [[800, 630], [872, 640]], r1: [[815, 705], [880, 712]], r2: [[1140, 578], [1110, 606]], r3: [[1235, 588], [1190, 612]] };   // north of the blue row (never interleaved)
const TIN = SW + 0.9;    // under the last stratus
Object.entries(ROUTES).forEach(([id, r], i) => UNITF(id, "allies", PP(...r[0]), "infantry", { ech: "XX", t: TIN + 0.04 * i, fade: 0.3 }));
Object.entries(RED).forEach(([id, r], i) => UNITF(id, "british", PP(...r[0]), "infantry", { ech: "XX", t: TIN + 0.06 + 0.04 * i, fade: 0.3 }));
// "running back through the town": the blue boxes run through the town onto the hill (staggered so they never stack in the town), the red follow
const TRUN = THOLD + 0.05;
Object.entries(ROUTES).forEach(([id, r], i) => march(id, r.map((q) => PP(...q)), TRUN + [0.1, 0.0, 0.2, 0.3][i], 2.5, DUST));
Object.entries(RED).forEach(([id, r], i) => march(id, r.map((q) => PP(...q)), TRUN + 0.5 + 0.1 * i, 2.2, DUST));
SIDEFLAG("us", PP(1205, 815), SW + 1.65); SIDEFLAG("gb", PP(905, 520), SW + 1.65);
// "toward a cemetery on that hill": a gold ring pulses on Cemetery Hill, then its carved label on "cemetery"
{ const C = PP(...HILL), c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", C[0]); c.setAttribute("cy", C[1]); c.setAttribute("r", 4.2);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 0.5, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 1.2px rgba(255,212,90,.9))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.25 }, W_.toward + 0.04);
  tl.fromTo(c, { attr: { r: 4.2 } }, { attr: { r: 7 }, duration: 0.55, ease: "sine.out", immediateRender: false }, W_.toward + 0.04);
  tl.to(c, { attr: { r: 5.8 }, duration: 0.4, ease: "sine.inOut" }, W_.toward + 0.62);
  tl.to(c, { attr: { r: 7 }, duration: 0.4, ease: "sine.inOut" }, W_.toward + 1.02);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.5 }, W_.toward + 1.7); SFX("hit", W_.toward + 0.06); }
PLACE_LABEL("Cemetery Hill", PP(1100, 812), W_.cem, { size: 30, dy: 0 });
// THE ARMIES (both sides on screen from the landing; the plaque + key are the borrow HUD)
BW.legend(THOLD - 0.3, END + 1, [{ name: "Union", sub: "broken corps", color: "#2c57b7" }, { name: "Confederates", sub: "closing in", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/hancock.json landKey
}
