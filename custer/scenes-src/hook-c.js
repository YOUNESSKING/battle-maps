// HOOK-C (hook-3 only), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-c gettys hook-3 hook-3 --borrow
// Model: scenes-src-longstreet-ref/hook-c.js. Map `gettys` (z14), camera scale 2.2 -> 2.5 (held). 4.76 s.
// Voice (voice.wav, scene s = film s - 24.05): "But in the middle of the afternoon," 0.03-1.61 | pause 1.61-2.05 | "it looked like Stuart had already
//   won." 2.05-3.92 | pause 3.92-4.76 (scene end).
// Beats: frame 0 = hook-a's last framing (the red boxes back on Cress Ridge under Stuart's banner, the Michigan line + Gregg's boxes on the Hanover
//   Road); "the middle of the afternoon": the plaque turns to Afternoon (tick) and the Union gun (Pennington's battery, kit gun box) unlimbers on
//   open ground at the EAST end of the Michigan line (its line of fire to the ridge clears every blue box); the camera pushes in (~1.35x) on the
//   gun and Cress Ridge; ONE Union cannon shot in the pause after "afternoon," (1.65: the cloud lives ~2.5 s on screen; NO impact boom: the impact
//   at +0.5 s would land on "it looked", critic B1; only the fire cue); "it looked like Stuart had already won": IN the held frame (gun + cloud
//   bottom right, Cress Ridge top third) the red column forms on Cress Ridge, 2 wide x 4 deep (r1 / r2 step in, six boxes drop in behind them:
//   Hampton + Fitz Lee), r0 stays with Stuart's banner; hook-d starts on this exact framing and these exact units. ONE smoke preset (cannon).
//   No hero name.
// fix-1 (critics A F6 / A5 / B1): gun moved east onto open ground, camera pushed in, no impact SFX, end framing = hook-d frame 0.
// full-r1 (critic A R3): the end framing holds the gun + cloud AND Cress Ridge with the 8-box column forming on "already won" (see below).
// polish (pilot-2 critics A R1/R3/R5): frame 0 at scale 2.2 (= hook-a's new end: same lens vignette), push 1.4x onto the gun and HOLD to the end
//   (the column forms off-frame on "already won"; hook-d pans north onto it), Michigan boxes carry the X, no US side flag.
{
const H3 = "hook-3";
const T_MID = at(H3, "the middle of the afternoon"), T_WON = at(H3, "it looked like Stuart had already won");
const T_SHOT = 1.65;                                     // the pause after "afternoon," (1.61-2.05): the cloud lives ~3 s (r22 cannon_1s / cannon_3s; Longstreet lesson)
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-a's end state (gettys px)
// ---------------------------------------------------------------------------------------------------------------------------------
// polish (critic A R1: the boxes nudged 10-14 px at the cut): hook-a draws its boxes on `gwide` (1 gwide px = 8 gettys px), so its last frame
//   has them a few gettys px off these values (measured from the two cut frames, hook-a 24.03 vs hook-c 0). Frame 0 starts on hook-a's exact
//   spots; the boxes ease onto the canonical spots during the push-in (0.1-1.3 s, camera moving), so hook-d / hook-b are unchanged.
const CUTOFF = { r0: [4.1, 1.6], r1: [0, -2.5], r2: [4.1, -0.5], m0: [4.1, -2.5], m1: [3.0, -2.5], m2: [2.0, 1.6], m3: [1.1, -0.7], g0: [6.4, 1.1], g1: [3.9, 1.4] };
const U0 = (id, side, p, o) => { const d = CUTOFF[id]; UNIT(id, side, [p[0] + d[0], p[1] + d[1]], "cavalry", o); B.move(id, 0.1, 1.2, p[0], p[1]); };
const RB = [[1735, 492], [1812, 480], [1890, 495]];
RB.forEach((p, i) => U0("r" + i, "british", p, { ech: "X" }));
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => U0("m" + i, "allies", p, { ech: "X" }));   // polish (critic A R5): the brigade mark, as every hook scene
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => U0("g" + i, "allies", p, { ech: "X" }));
// (no "gb" side flag: Stuart's banner is the side's flag; the kit hid hook-a's at "Jeb Stuart's", so a gb flag here popped in at frame 0, critic A5)
BANNER("stuart", "Jeb Stuart", "gb", "r0", 0, { side: "west", pop: 1.3, bright: 1.1 });
// full-r1 (critic A R3): "it looked like Stuart had already won": ONE great column forms on Cress Ridge in frame (2 wide x 4 deep, aimed SSE at the
//   gun): r1 / r2 step into the head rows, six more boxes drop in behind them (Hampton + Fitz Lee); r0 stays with Stuart's banner up on the ridge.
//   SLOT(k, j) = column slot, row k (0 = head) and file j (-1 west / +1 east); hook-d starts on these exact slots.
const H0 = [1840, 520], CU = [0.25, 0.97], CN = [0.97, -0.25];
const SLOT = (k, j) => [H0[0] - k * 38 * CU[0] + j * 23 * CN[0], H0[1] - k * 38 * CU[1] + j * 23 * CN[1]];
const R0E = [1720, 470];                                  // Stuart's box (and banner) eases up the ridge, clear of hook-d's west firing line
B.move("r0", 1.35, 0.6, ...R0E);
const S1 = SLOT(1, -1), S2 = SLOT(0, 1);
B.move("r1", T_WON + 0.05, 0.7, ...S1); B.move("r2", T_WON + 0.05, 0.7, ...S2);
[[0, -1], [1, 1], [2, -1], [2, 1], [3, -1], [3, 1]].forEach(([k, j], i) => UNIT("c" + i, "british", SLOT(k, j), "cavalry", { ech: "X", t: T_WON + 0.15 + 0.13 * i }));
// the Union gun on open ground at the east end of the Michigan line (fire NW at the head of the forming column, clear of every blue box)
const GUN = [1960, 735], TGT = [1845, 512];
UNIT("gun", "allies", GUN, "artillery", { ech: "", t: T_MID + 0.2 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: hook-a's last framing, then a push onto the gun AND Cress Ridge (gun + cloud bottom right, the ridge top third), held to the end
// ---------------------------------------------------------------------------------------------------------------------------------
// full-r1 (critic A R3): push 2.2 -> 2.5 (was 3.1 on the gun alone) so the column forming on the ridge is in the same held frame as the gun, its
//   fireball and its cloud (+1 / +3 s); hook-d starts on this framing.
const CC0 = [1812, 589.5, 2.2], CCS = [1865, 590, 2.5];   // hook-a's end (scale 2.2) -> gun + ridge (held; = hook-d frame 0)
camera([[0, ...CC0], [T_SHOT - 0.3, ...CCS, "power2.inOut"], [END, ...CCS, "none"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque + THE ARMIES (full opacity across the cut)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("July 1863", 0, null, false);   // = hook-a's plaque (month-only "July 1863", fix-1 B5)
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.time(T_MID + 0.3, { header: "1863", label: "Afternoon" }); SFX("tick", T_MID + 0.4);
BW.legend(0, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the ONE Union cannon shot, in the pause after "afternoon,"
// ---------------------------------------------------------------------------------------------------------------------------------
const TGF = Math.ceil(T_SHOT * 30 - 1e-6) / 30;
SFX("fire", TGF);   // fix-1 (critic B1): no impact boom (it landed on "it looked"); the impact dust stays visual
BW.cannon([GUN[0] + 4, GUN[1] - 14], TGF, TGT, { unit: "gun", impact: 0.5, target: TGT, impactOff: [-6, 40] });   // dust on open ground in front of the column's head
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot; the cloud drifts away from the target (south-east, past the gun, stays in frame)
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 2.5, cwind: [12, 11.5], capBoxes: [BW.capBox("target", [TGT[0] - 18, TGT[1] - 14, TGT[0] + 18, TGT[1] + 14], TGF + 0.4, END + 1)] }) });
}
