// HOOK-A (hook-1), John Buford #28. Style W borrow look (LOCK v2 = r22). Build (from buford/):
//   python3 kit/build_scene.py hook-a gwide hook-1 hook-1 --borrow --inset gettys
// Model: scenes-src-hancock-ref/hook-a.js (the same two maps gwide -> gettys). The film's first ~8.6 s are the DIVE BLOCK (dive/films/buford.json:
// the v6 3D world + clouds + dive over `gwide`, landing on `gettys` on the Chambersburg Pike west of the town), composited over this scene; the seam
// hands off to THIS scene at SW + 1.0 .. + 1.6 s, so this scene's camera is the r22 path (wide -> fall -> land) and HOLDS the landed framing CEND
// from SW + 0.75 to the end (= the dive's landKey; hook-c opens on the same framing).
// SW = 6.6: landing SW + 1.4 = 8.0 s = ON "Gettysburg" (8.01).
// Voice (voice.wav silences): "In eighteen sixty-three," 0.00-1.45 ("eighteen" ~0.25) | "whoever held the ten roads of one small town would hold the
//   ground for the biggest battle of the war:" 1.92-7.45 ("ten roads" ~3.0) | "Gettysburg." 8.01-8.66 | silence to 9.47.
// Beats: under the dive (films/buford.json): red columns advancing from frame 0 (Heth / Hill down the Chambersburg Pike from Cashtown, Ewell down the
//   Carlisle Road from the north), Buford's cavalry at the town (blue); plaque 1863 (year only) on "eighteen sixty-three" (0.30, hit + shake); "ten roads":
//   stamp TEN ROADS + the ten roads traced into the town as spokes (3.0); push 5.9, deck, white-out 6.6, landing 8.0 on "Gettysburg".
//   2D (gettys close look from the hand-off): Heth's column (6 red boxes) on the baked Pike to the west, coming on; Buford's thin blue line of
//   cavalry boxes on McPherson's Ridge across the Pike + one box north of the town; "Gettysburg": a gold ring pulses on the town (its baked name is
//   the label); both side flags; THE ARMIES. No hero, no banner.
{
const H1 = "hook-1";
const _p = [at(H1, "eighteen sixty-three"), at(H1, "ten roads"), at(H1, "Gettysburg")];   // (the phrases, checked to exist)
const W_ = { date: 0.30, roads: 3.0, gburg: 8.01 };   // measured onsets (voice.wav) win over at()
LIVING({ clouds: 0.1 });
const GT = INSET("gettys", { s0: 2.2, s1: 2.8, close: true });   // the CLOSE look from the landing on (= hook-c's gettys look)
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
// the dive (films/buford.json): target TGT = the Pike between Herr and McPherson's Ridges (gettys 820,540) = the landed centre; SW 6.6
const SW = 6.6, LAND = [820, 540], TGT = PP(...LAND);
const TZ1 = SW + 0.75;
const CEND = [...TGT, SP(2.3)];   // landed (= landKey = hook-c frame 0): the Pike from x ~400 (Heth's column) .. McPherson's Ridge .. the town (right)
{ const A0 = [TGT[0] + 70, TGT[1] + 60, 1.05], A1 = [TGT[0] + 35, TGT[1] + 30, 1.15], AD = [TGT[0], TGT[1] - 1, 16.0];
  seg(0, SW - 1.4, A0, A1, "sine.inOut");
  seg(SW - 1.4, SW, A1, AD, "power2.in", true);
  seg(SW, TZ1, [AD[0], AD[1], 16.5], CEND, "power2.out"); }
seg(TZ1 + 0.02, END + 0.1, CEND, CEND, "none");   // the hand-off hold (the seam warps the dive onto this framing) to the cut
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen sixty-three" -> 1863 lands with a hit + shake (= the dive's plaque)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const TP = W_.date, d = B.date("1863", TP);   // year only until a day is spoken (A10)
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the wide layout (gwide px) = films/buford.json pins' last steps: under the dive, hidden before the swap
// ---------------------------------------------------------------------------------------------------------------------------------
const WR = { wa: [1176, 694], wb: [1124, 680], wc: [1258, 588], wd: [1264, 532] }, WB = { wx: [1216, 703], wy: [1256, 688] };
Object.entries(WR).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
Object.entries(WB).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "X" }));
hideU([...Object.keys(WR), ...Object.keys(WB)], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed (inset, gettys px): Heth's column on the baked Pike (W), Buford's thin blue line on McPherson's Ridge (+ one box N of the town)
// ---------------------------------------------------------------------------------------------------------------------------------
// the BAKED Chambersburg Pike on gettys (kit/data/gettys_bake.json "chamb", W -> E, every ~30 px)
const PIKE = [[2,346],[32,353],[62,359],[93,368],[124,376],[155,382],[185,390],[215,397],[244,407],[275,416],[305,424],[336,432],[366,440],[396,450],[427,458],[458,466],[489,471],[519,478],[550,487],[580,494],[610,502],[641,508],[670,517],[702,526],[731,536],[762,544],[792,551],[823,560],[853,568],[882,576],[912,582],[943,588],[975,594],[1005,600],[1036,607],[1066,614],[1077,616]];
const onPike = (d) => { let acc = 0; for (let i = 1; i < PIKE.length; i++) { const a = PIKE[i - 1], b = PIKE[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === PIKE.length - 1) { const q = Math.min(1, (d - acc) / L); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; } acc += L; } };
const pikeSub = (d0, d1, step = 12) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => onPike(d0 + (d1 - d0) * k / n)); };
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const DUST = { dustSize: 4.5, dustOp: 0.45, trail: false };   // gwide px: ~60 screen px at the landed scale
const TIN = SW + 0.9;    // under the last stratus
const TIN0 = SW + 0.2;   // the 2D landed boxes are ON from the camera's landing (the seam uses this scene from SW + 1.0: nothing fades in at the hand-off)
// Heth's column: 6 boxes 40 px apart along the Pike, HELD at d 562 through the seam (= the dive's close-region red pins, films/buford.json,
//   so the boxes carry over from the emerge frame), then on at hook-c's pace (31 px/s) to d 600 by the cut (= hook-c frame 0: head d 600)
const COL = [0, 1, 2, 3, 4, 5].map((i) => "h" + i), D0 = 562, D1 = 600, GAP = 40, TMV = 8.25;
COL.forEach((id, i) => UNITF(id, "british", PP(...onPike(D0 - GAP * i)), "infantry", { ech: "X", t: TIN0, fade: 0.2 }));
COL.forEach((id, i) => march(id, pikeSub(D0 - GAP * i, D1 - GAP * i).map((q) => PP(...q)), TMV, END - TMV + 0.05, DUST));
// Buford's thin line on the McPherson's Ridge crest, ~50 px EAST of the baked Willoughby Run (the creek in front of it; A3) (= hook-c frame 0)
//   + Devin's box north of the town
const BLUE = { b0: [870, 440], b1: [876, 492], b2: [882, 544], b3: [884, 596], n0: [1105, 440] };
// full r1 (critic A #1): the locked dive draws no blue boxes, so a blue box ON at TIN0 only ghosted in through the 8.0-8.2 crossfade (read as a
//   pop at 8.3). Now they arrive cleanly AFTER the crossfade (SW + 1.6 = 8.2), on "Gettysburg", with a 0.45 s fade + a small settle.
const TBL = SW + 1.62;
Object.entries(BLUE).forEach(([id, p], i) => { UNITF(id, "allies", PP(...p), "cavalry", { ech: "X", t: TBL + i * 0.04, fade: 0.45 });
  tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1.35, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.45, ease: "power2.out", immediateRender: false }, TBL + i * 0.04); });
SIDEFLAG("us", PP(975, 445), SW + 1.65); SIDEFLAG("gb", PP(700, 640), SW + 1.65);
// "Gettysburg": a gold ring pulses on the town (its baked name is the label)
{ const C = PP(1077, 616), c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", C[0]); c.setAttribute("cy", C[1]); c.setAttribute("r", 3.8);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 0.45, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 1.2px rgba(255,212,90,.9))"; OVL.appendChild(c);
  const T = Math.max(W_.gburg, SW + 1.45);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.25 }, T);
  tl.fromTo(c, { attr: { r: 3.8 } }, { attr: { r: 6.2 }, duration: 0.55, ease: "sine.out", immediateRender: false }, T);
  tl.to(c, { attr: { r: 5.2 }, duration: 0.4, ease: "sine.inOut" }, T + 0.58);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.4 }, END - 0.35); SFX("hit", T + 0.04); }
// THE ARMIES (both sides on screen from the landing)
// names only: "cavalry" / "infantry division" are not spoken yet (B2: they fill on their words in hook-c)
BW.legend(SW + 1.5, END + 1, [{ name: "Union", color: "#2c57b7" }, { name: "Confederates", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/buford.json landKey
}
