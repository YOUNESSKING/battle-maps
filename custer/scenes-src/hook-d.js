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
// Model: scenes-src-longstreet-ref/hook-d.js. Map `gettys` (z14), camera scale 2.5 (frame 0, = hook-c) -> 2.2 (held) -> 2.25. 14.85 s.
// Voice (voice.wav, scene s = film s - 28.81): "His best brigades came off the ridge in one great column," 0.05-3.59 | pause 3.59-4.10 |
//   "straight at the Union guns." 4.10-5.81 | pause 5.81-6.38 | "Only one fresh Union regiment was left to meet them." 6.38-9.56 | pause 9.56-10.17 |
//   "And at its head rode a general who had worn his star for four days." 10.17-13.90 | 13.90-14.85 silence.
// Beats: frame 0 = hook-c's LAST frame exactly (camera 1865,590 x2.5: the gun bottom right, Cress Ridge top third with Stuart's box + banner and the
//   8-box column of twos, the Michigan line, Gregg's boxes; the gun's cloud from hook-c is not carried over, as before); "came off the ridge in
//   one great column": the column comes down SSE at the gun / the fresh regiment (dust, 175 px = ~385 screen px), halting for each volley;
//   Stuart's box + banner STAY on Cress Ridge; Michigan + Gregg's six boxes HOLD the Hanover Road line (the centre steps up ~40 px); VOLLEY 1
//   (the Michigan line, head-on into the column's head) in the pause 3.59-4.10; on "straight at the Union guns" the column lunges and the blue
//   line splits out of its path to both sides of its FRONT HALF; VOLLEY 2 (east flank) in the pause 5.81-6.38, VOLLEY 3 (west, then east 0.3 s
//   later) in the pause 9.56-10.17, auto-aimed into the column's sides; "Only one fresh Union regiment": one blue box marches straight up the
//   column's axis from the south (dust), square in front of its path, a gold ring pulse on arrival; "rode a general": the "?" banner on it; "four days": the tag 4 DAYS.
// fix-1 (critics A5 / A F9 / B4): frame-0 continuity, column of twos moving all scene, Stuart's banner off the charge, f0 marches in, banner on "rode a general".
// full-r1 (critic A R2 + flash gate 974/1057): ONE great column, 2 wide x 4 deep (hook-c's slots), comes down from Cress Ridge SSE at the gun and
//   the fresh regiment; Stuart's box + banner stay on the ridge; the six blue carbine boxes stand OUTSIDE its flanks (three a side, muzzles ~35 map
//   px = ~75-80 screen px off the nearest red box); the column HALTS for every volley (no box moves on the frames before a ripple's first shot: a
//   moving box's white slash counted as new warm px on the gate's frame-before check) and lunges on "straight at the Union guns".
// polish (pilot-2 critics A R4 / B3 / B7): frame 0 = hook-c's held gun framing; the column advances ~190 screen px in a held frame with a lunge on
//   "straight at the Union guns"; three-box firing lines on both flanks (Michigan + Gregg's boxes) ~90-120 screen px off the column; no US flag.
// ONE smoke preset (musket.day). No hero name, no Custer banner (the "?" only).
{
const H = "hook-3b";
const T_OFF = at(H, "came off the ridge"), T_GUNS = at(H, "straight at the Union guns"), T_ONLY = Math.max(at(H, "Only one fresh Union regiment"), 6.38),
  T_RODE = Math.max(at(H, "rode a general"), 10.79), T_4D = (at(H, "four days"), 13.35);   // measured: "rode a general" ~10.79, "four" ~13.35 (critic B word anchors)
const V1 = 3.62, V2 = 5.84, V3 = 9.6, V3B = 9.9;                    // volley onsets, all in the voice pauses
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-c's end state (gettys px), exactly: Stuart's box r0 + banner on the ridge, the 2 x 4 column on its slots, Michigan + Gregg, the gun
// ---------------------------------------------------------------------------------------------------------------------------------
const H0 = [1840, 520], CU = [0.25, 0.97], CN = [0.97, -0.25];          // = hook-c: head slot centre, column axis (SSE at the gun), file axis
const SLOT = (k, j) => [H0[0] - k * 38 * CU[0] + j * 23 * CN[0], H0[1] - k * 38 * CU[1] + j * 23 * CN[1]];
const R0E = [1720, 470];
// full-r1 cut continuity: hook-c placed r0 / r1 / r2 at hook-a's cut-off spots and MOVED them (transform) onto R0E / their slots; the same three
//   boxes here start on those spots + the same transform, so they rasterise on the same sub-pixels as hook-c's last frame
const PRE = { r0: [1739.1, 493.6], q1w: [1812, 477.5], q0e: [1894.1, 494.5], m0: [1704.1, 697.5], m1: [1768, 689.5], m2: [1832, 697.6], m3: [1896.1, 705.3],
  g0: [1744.4, 801.1], g1: [1871.9, 833.4] };   // (= hook-c's U0 cut-off spots: CUTOFF + the canonical spots)
const UNITP = (id, p, o, side = "british") => { if (!PRE[id]) return UNIT(id, side, p, "cavalry", o); UNIT(id, side, PRE[id], "cavalry", o);
  gsap.set(B.units[id].el, { x: p[0] - B.units[id].x, y: p[1] - B.units[id].y }); };
UNITP("r0", R0E, { ech: "X" });
{ const SB = BANNER("stuart", "Jeb Stuart", "gb", "r0", 0, { side: "west", pop: 1.3, bright: 1.1 });   // Stuart stays on Cress Ridge (Hampton + Fitz Lee led the charge)
  // full-r1 cut continuity: the cloth sway carries on from hook-c's last frame (its banner was up from hook-c 0: --bn-sw = 4.7667 s here)
  const cd = SB.firstElementChild, SW0 = 4.7667; tl.getTweensOf(cd).filter((tw) => tw.vars && "--bn-sw" in tw.vars).forEach((tw) => tw.kill());
  gsap.set(cd, { "--bn-sw": SW0 }); tl.fromTo(cd, { "--bn-sw": SW0 }, { "--bn-sw": SW0 + END + 1, duration: END + 1, ease: "none", immediateRender: false }, 0); }
const COL = []; for (let k = 0; k < 4; k++) for (const j of [-1, 1]) COL.push({ id: `q${k}${j < 0 ? "w" : "e"}`, k, j });
COL.forEach((c) => UNITP(c.id, SLOT(c.k, c.j), { ech: "X" }));
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => UNITP("m" + i, p, { ech: "X" }, "allies"));   // polish (critic A R5): the brigade mark, as every hook scene
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => UNITP("g" + i, p, { ech: "X" }, "allies"));
const GUN = [1960, 735];                                  // = hook-c's gun (open ground, east end of the Michigan line)
UNIT("gun", "allies", GUN, "artillery", { ech: "" });
// polish (critic A R4): no US side flag (hook-c has none either)
// ---------------------------------------------------------------------------------------------------------------------------------
// "came off the ridge in one great column": the column advances SSE along CU (175 px = ~385 screen px), HALTED in every volley window
//   (full-r1 flash gate: nothing moves near a ripple's first shot on the frames before it), with the lunge on "straight at the Union guns"
// ---------------------------------------------------------------------------------------------------------------------------------
const T_L0 = Math.max(T_GUNS, 4.1);
const SEGM = [[Math.max(T_OFF, 0.9), 3.35, 0, 55], [T_L0, 5.5, 55, 120], [6.3, 9.3, 120, 160], [10.3, 12.6, 160, 175]];   // [t0, t1, s0, s1]
const sAt = (t) => { let v = 0; for (const [t0, t1, s0, s1] of SEGM) { if (t >= t1) v = s1; else if (t > t0) v = s0 + (s1 - s0) * (t - t0) / (t1 - t0); } return v; };
const POS = (c, sv) => { const q = SLOT(c.k, c.j); return [q[0] + CU[0] * sv, q[1] + CU[1] * sv]; };
const DUST = { dustSize: 30, dustOp: 0.45, trail: false };
COL.forEach((c, i) => SEGM.forEach(([t0, t1, s0, s1], g) => march(c.id, [POS(c, s0), POS(c, s1)], t0 + 0.02 * i, t1 - t0 - 0.02 * i, { ...DUST, dustOp: g === 1 ? 0.55 : 0.45 })));
// full-r2 (critic A fix 1): NO pocket before "straight at the Union guns". Until T_GUNS the six blue boxes HOLD the Hanover Road line (the
//   Michigan centre m1-m3 steps up ~40 px to face the column), so the frame is a red column descending on a thin blue line and the gun; VOLLEY 1
//   (3.62, pause) is the Michigan line firing HEAD-ON into the column's head. On "straight at the Union guns" the line SPLITS out of the column's
//   path and the boxes step up beside its FRONT HALF only (west m0/m1/m2 + g0 ahead-left, east m3/g1; ~75 map px = ~165 screen px off its axis,
//   the rear stays open); every move ends >= 0.3 s before its volley.
const AX = (sv, d) => [H0[0] + CU[0] * (sv + d), H0[1] + CU[1] * (sv + d)];             // column axis point, d px ahead of the head centre
const WP = (sv, d, l = 75) => { const a = AX(sv, d); return [a[0] - CN[0] * l, a[1] - CN[1] * l]; };   // west of the axis
const EP = (sv, d, l = 75) => { const a = AX(sv, d); return [a[0] + CN[0] * l, a[1] + CN[1] * l]; };   // east of the axis
const UP = { m1: [1770, 652], m2: [1834, 650], m3: [1897, 664] };                        // the Michigan centre steps up ~40 px (still on its line)
Object.entries(UP).forEach(([id, q], i) => B.move(id, 0.6 + 0.12 * i, 1.6, ...q));
// front rank (75 px off the axis) beside the column's FRONT HALF only: west m2 / m1, east g1 / m3; second rank (135 px, supports) m0 / g0 west;
//   then the whole flank keeps pace with the column (same SEGM steps), so the column's rear stays open: a charge, not a pocket
const FL = { m2: WP(120, 15), m1: WP(120, -40), m0: WP(120, -15, 135), g0: WP(120, 40, 135), g1: EP(120, 0), m3: EP(120, -55) };
const T_SP = T_L0 + 0.05, MV = { ...DUST, dustSize: 22, dustOp: 0.35 };
march("m2", [UP.m2, FL.m2], T_SP, 0.9, MV);                                              // out of the path first (west file)
march("m3", [UP.m3, [1925, 615], FL.m3], T_SP, 1.1, MV);                                 // east file
march("m1", [UP.m1, FL.m1], T_SP + 0.15, 1.0, MV);
march("m0", [MB[0], FL.m0], T_SP + 0.1, 1.2, MV);
march("g0", [GB[0], FL.g0], T_SP + 0.05, 1.2, MV);
march("g1", [GB[1], [1915, 740], FL.g1], T_SP, 1.3, MV);                                 // ends T_SP + 1.3 = 5.45 (<= V2 - 0.3)
const FLS = (id, sv) => [FL[id][0] + CU[0] * (sv - 120), FL[id][1] + CU[1] * (sv - 120)];
Object.keys(FL).forEach((id, i) => [[6.3, 9.3, 120, 160], [10.3, 12.6, 160, 175]].forEach(([t0, t1, s0, s1]) =>
  march(id, [FLS(id, s0), FLS(id, s1)], t0 + 0.03 * i, t1 - t0 - 0.03 * i, { ...MV, dustOp: 0.25 })));
// VOLLEYS (muzzles 16 px toward the target; auto-aim); each opens with ONE shot (the wrapper), shooters + column standing
const TOW = (q, dir) => [q[0] + dir[0] * 16, q[1] + dir[1] * 16];
const ID = (k, j) => `q${k}${j < 0 ? "w" : "e"}`;
BW.musketVolley([TOW(UP.m2, [0, -1]), TOW(UP.m3, [-0.3, -0.95]), TOW(UP.m1, [0.5, -0.87])], V1, 0.55, 20, { seed: 13, shake: [ID(0, -1), ID(0, 1)] });
BW.musketVolley([TOW(FL.m3, [-CN[0], -CN[1]]), TOW(FL.g1, [-CN[0], -CN[1]])], V2, 0.55, 22, { seed: 17, shake: [ID(1, 1), ID(0, 1)] });
BW.musketVolley([TOW(FLS("m1", 160), CN), TOW(FLS("m2", 160), CN)], V3, 0.5, 18, { seed: 29, shake: [ID(0, -1), ID(1, -1)] });
BW.musketVolley([TOW(FLS("g1", 160), [-CN[0], -CN[1]]), TOW(FLS("m3", 160), [-CN[0], -CN[1]])], V3B, 0.5, 18, { seed: 31, shake: [ID(0, 1), ID(1, 1)] });
const HC = (k, j) => COL.find((c) => c.id === ID(k, j));
BW.hit(ID(0, -1), V1 + 0.4, { from: UP.m2, at: POS(HC(0, -1), sAt(V1 + 0.4)), loss: 0.06 });
BW.hit(ID(1, 1), V2 + 0.4, { from: FL.m3, at: POS(HC(1, 1), sAt(V2 + 0.4)), loss: 0.06 });
// "Only one fresh Union regiment": it marches straight up the column's axis from the south (dust), square IN FRONT of the column's path
//   (full-r2 critic A fix 1: not from the flank), ~90 px ahead of the column's final head; a gold ring on arrival
const FR = AX(0, 255), F_IN = AX(0, 385);
UNIT("f0", "allies", F_IN, "cavalry", { ech: "", t: T_ONLY + 0.02 });
march("f0", [F_IN, AX(0, 320), FR], T_ONLY + 0.1, 1.5, { dustSize: 26, dustOp: 0.45, trail: false });
{ const blk = B.units.f0.el.querySelector(".blk"), d = document.createElement("div");   // (as hook-a's Michigan ring; polish critic B3: twice the width + halo, held ~0.8 s)
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85),inset 0 0 8px rgba(255,220,120,.6);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d); tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "sine.out", immediateRender: false }, T_ONLY + 1.6); tl.to(d, { opacity: 0, duration: 0.4, ease: "sine.in" }, T_ONLY + 2.65); }
// "rode a general": the "?" banner on it (critic B4: not on "And at its head")
const QB = BANNER("custer", "George Armstrong Custer", "us", "f0", T_RODE, { myst: END + 60, mystName: "?", side: "sw", pop: 1.3, bright: 1.12 });   // full-r1: staked south-west, off the column's head
// "four days": the small tag beside it (east, clear of the gun)
wstampL("4 DAYS", FR[0] + 78, FR[1] + 26, T_4D + 0.05, END + 1, null, 26);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: frame 0 = hook-c's last framing (gun + Cress Ridge, x2.5); a gentle widen to x2.2 so the whole column, both flank lines and the gun
//   share one HELD frame while the column advances; then down onto the fresh box, its banner and the tag (holds at every volley via _camH)
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1865, 590, 2.5], [2.2, 1855, 592, 2.2, "sine.inOut"], [T_ONLY + 1.2, 1857, 612, 2.2, "sine.inOut"],
  [T_RODE + 0.5, 1860, 618, 2.25, "sine.inOut"], [END, 1862, 622, 2.25, "sine.inOut"]]));   // (Stuart's banner stays whole at the top)
{ const PQ = BW.date("AFTERNOON 1863", 0, null, false, { month: "1863", day: "Afternoon", note: "x" });   // = hook-c's last plaque
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.legend(0, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (2.2); the wind direction only (north-east, away from the banner)
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.2, wind: [30, -30] }) });
}
