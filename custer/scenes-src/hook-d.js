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
// HOOK-D (hook-3b), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-d gettys hook-3b hook-3b --borrow
// Model: scenes-src-longstreet-ref/hook-d.js. Map `gettys` (z14), camera scale 3.1 (frame 0, = hook-c) -> 2.0 (held) -> 2.15. 14.85 s.
// Voice (voice.wav, scene s = film s - 28.81): "His best brigades came off the ridge in one great column," 0.05-3.59 | pause 3.59-4.10 |
//   "straight at the Union guns." 4.10-5.81 | pause 5.81-6.38 | "Only one fresh Union regiment was left to meet them." 6.38-9.56 | pause 9.56-10.17 |
//   "And at its head rode a general who had worn his star for four days." 10.17-13.90 | 13.90-14.85 silence.
// Beats: frame 0 = hook-c's LAST frame exactly (camera 1840,470 x2.6 on the red column on Cress Ridge; the same 7 red boxes, Michigan line, Gregg's
//   boxes, flags, Stuart's banner; the gun + its cloud are out of frame at the cut); "came off the ridge in one great column": the column (a
//   staggered column of twos, not a block) trots SSE at the Union gun the whole scene (dust, ~210 px), Stuart's banner STAYS on Cress Ridge
//   (Hampton + Fitz Lee led the charge); the four dismounted Michigan boxes step out to both sides of its path; VOLLEY 1 (west flank) in the
//   pause 3.59-4.10, VOLLEY 2 (east flank) in the pause 5.81-6.38, VOLLEY 3 (both flanks) in the pause 9.56-10.17, auto-aimed into the
//   column's sides; "Only one fresh Union regiment": one blue box marches up from the south (dust) to the gun's side, a gold ring pulse on arrival;
//   "rode a general": the "?" banner on it; "four days": the tag 4 DAYS beside it.
// fix-1 (critics A5 / A F9 / B4): frame-0 continuity, column of twos moving all scene, Stuart's banner off the charge, f0 marches in, banner on "rode a general".
// polish (pilot-2 critics A R4 / B3 / B7): frame 0 = hook-c's held gun framing; the column advances ~190 screen px in a held frame with a lunge on
//   "straight at the Union guns"; three-box firing lines on both flanks (Michigan + Gregg's boxes) ~90-120 screen px off the column; no US flag.
// ONE smoke preset (musket.day). No hero name, no Custer banner (the "?" only).
{
const H = "hook-3b";
const T_OFF = at(H, "came off the ridge"), T_GUNS = at(H, "straight at the Union guns"), T_ONLY = Math.max(at(H, "Only one fresh Union regiment"), 6.38),
  T_RODE = Math.max(at(H, "rode a general"), 10.79), T_4D = (at(H, "four days"), 13.35);   // measured: "rode a general" ~10.79, "four" ~13.35 (critic B word anchors)
const V1 = 3.62, V2 = 5.84, V3 = 9.6;
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-c's end state (gettys px), exactly
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [[1735, 492], [1812, 480], [1890, 495], [1772, 438], [1850, 430], [1772, 384], [1850, 376]];
C0.forEach((p, i) => UNIT("r" + i, "british", p, "cavalry", { ech: "X" }));
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => UNIT("m" + i, "allies", p, "cavalry", { ech: "X" }));   // polish (critic A R5): the brigade mark, as every hook scene
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => UNIT("g" + i, "allies", p, "cavalry", { ech: "X" }));
const GUN = [1960, 735];                                  // = hook-c's gun (open ground, east end of the Michigan line)
UNIT("gun", "allies", GUN, "artillery", { ech: "" });
// polish (critic A R4): no US side flag (hook-c has none either; it popped in here as the camera came south)
BANNER("stuart", "Jeb Stuart", "gb", [C0[0][0], C0[0][1] - 7], 0, { side: "west", pop: 1.3, bright: 1.1 });   // pinned to Cress Ridge (r0's frame-0 spot): it does not ride in the charge
// "came off the ridge": one great column of twos (staggered), aimed SSE at the gun; polish (critic A R4 / B7): it visibly ADVANCES in a held frame
//   (~95 gettys px = ~190 screen px over the scene), with a lunge on "straight at the Union guns" (4.1-5.6), and halts ~140 px short of the gun
const DV = [30, 90];
const FORM = [[1811, 501], [1867, 539], [1884, 478], [1785, 454], [1862, 429], [1766, 401], [1839, 378]];   // r1 = the lead box
const DUST = { dustSize: 30, dustOp: 0.45, trail: false };
const T_MV = 12.0, T_L0 = Math.max(T_GUNS, 4.1), T_L1 = T_L0 + 1.5;   // the lunge on "straight at the Union guns"
const UK = [[T_OFF, 0], [T_L0 - 0.05, 0.3], [T_L0, 0.3], [T_L1, 0.75], [T_L1 + 0.35, 0.75], [T_MV, 1.0]];   // [t, share of DV]
const RAT = (i, t) => { let u = 0; for (let k = 1; k < UK.length; k++) if (t >= UK[k - 1][0]) { const [t0, u0] = UK[k - 1], [t1, u1] = UK[k]; u = u0 + (u1 - u0) * Math.min(1, (t - t0) / Math.max(t1 - t0, 1e-3)); }
  return [FORM[i][0] + DV[0] * u, FORM[i][1] + DV[1] * u]; };
C0.forEach((p, i) => B.move("r" + i, 0.25, Math.max(0.6, T_OFF - 0.3), ...FORM[i]));
FORM.forEach((p, i) => { const P = (u) => [p[0] + DV[0] * u, p[1] + DV[1] * u], d = 0.03 * i;
  march("r" + i, [P(0), P(0.3)], T_OFF + d, T_L0 - 0.05 - T_OFF, DUST);
  march("r" + i, [P(0.3), P(0.75)], T_L0 + d, T_L1 - T_L0, { ...DUST, dustOp: 0.55 });
  march("r" + i, [P(0.75), P(1)], T_L1 + 0.35 + d, T_MV - T_L1 - 0.35, DUST); });
// the flank lines: the four dismounted Michigan boxes + Gregg's two boxes step up to both sides of the column's path (three boxes a side, ~55 px apart,
//   so every volley has a firing line along its whole front: critic A R4); nearest red ~45-60 gettys px (~90-120 screen px) off each line at its volley
const WL = [[1755, 500], [1750, 555], [1757, 610]], EL = [[1950, 500], [1955, 555], [1960, 612]];
const STEP = { m1: WL[0], m0: WL[1], g0: WL[2], m2: EL[0], m3: EL[1], g1: EL[2] };
Object.entries(STEP).forEach(([id, q], i) => B.move(id, 0.2 + 0.1 * i + (id[0] === "g" ? 0.3 : 0), 2.4, ...q));
// VOLLEYS into the column's sides (muzzles ~16 px toward the column, along the whole flank line; auto-aim)
const MZW = [[WL[0][0] + 16, WL[0][1] - 4], [WL[2][0] + 16, WL[2][1] + 4]], MZE = [[EL[0][0] - 16, EL[0][1] - 4], [EL[2][0] - 16, EL[2][1] + 4]];
BW.musketVolley(MZW, V1, 0.55, 22, { seed: 13, shake: ["r3", "r5"] });
BW.musketVolley(MZE, V2, 0.55, 22, { seed: 17, shake: ["r2", "r1"] });
BW.musketVolley([MZW[1], MZW[0]], V3, 0.5, 18, { seed: 29, shake: ["r0", "r3"] });
BW.musketVolley([MZE[0], MZE[1]], V3 + 0.3, 0.5, 18, { seed: 31, shake: ["r2"] });
BW.hit("r3", V1 + 0.4, { from: WL[0], at: RAT(3, V1 + 0.4), loss: 0.06 });
BW.hit("r2", V2 + 0.4, { from: EL[1], at: RAT(2, V2 + 0.4), loss: 0.06 });
// "Only one fresh Union regiment": it marches up from the south (dust) to the gun's west side, facing the column's head; a gold ring on arrival
const FR = [1880, 768];
UNIT("f0", "allies", [1800, 915], "cavalry", { ech: "", t: T_ONLY + 0.02 });
march("f0", [[1800, 915], [1812, 832], FR], T_ONLY + 0.1, 1.5, { dustSize: 26, dustOp: 0.45, trail: false });
{ const blk = B.units.f0.el.querySelector(".blk"), d = document.createElement("div");   // (as hook-a's Michigan ring; polish critic B3: twice the width + halo, held ~0.8 s)
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85),inset 0 0 8px rgba(255,220,120,.6);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d); tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "sine.out", immediateRender: false }, T_ONLY + 1.6); tl.to(d, { opacity: 0, duration: 0.4, ease: "sine.in" }, T_ONLY + 2.65); }
// "rode a general": the "?" banner on it (critic B4: not on "And at its head")
const QB = BANNER("custer", "George Armstrong Custer", "us", "f0", T_RODE, { myst: END + 60, mystName: "?", side: "west", pop: 1.3, bright: 1.12 });
// "four days": the small tag beside it (east, clear of the gun)
wstampL("4 DAYS", 1962, 800, T_4D + 0.05, END + 1, null, 26);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: frame 0 = hook-c's last framing (the gun, x3.1); the pan north onto the column on "came off the ridge", then a HELD frame so the
//   column visibly advances (polish, critic A R4), then down onto the fresh box, its banner and the tag
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1935, 690, 3.1], [2.5, 1848, 560, 2.0, "sine.inOut"], [T_ONLY + 1.2, 1850, 572, 2.02, "sine.inOut"],
  [T_RODE + 0.5, 1855, 612, 2.1, "sine.inOut"], [END, 1858, 625, 2.15, "sine.inOut"]]));   // (Stuart's banner stays whole at the top edge)
{ const PQ = BW.date("AFTERNOON 1863", 0, null, false, { month: "1863", day: "Afternoon", note: "x" });   // = hook-c's last plaque
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.legend(0, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~2.05-2.1); the wind direction only (north-east, away from the banner)
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.0, wind: [30, -30] }) });
}
