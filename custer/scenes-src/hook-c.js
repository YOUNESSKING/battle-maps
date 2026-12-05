// HOOK-C (hook-3 only), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-c gettys hook-3 hook-3 --borrow
// Model: scenes-src-longstreet-ref/hook-c.js. Map `gettys` (z14), camera scale 2.2 -> 3.1 (held). 4.76 s.
// Voice (voice.wav, scene s = film s - 24.05): "But in the middle of the afternoon," 0.03-1.61 | pause 1.61-2.05 | "it looked like Stuart had already
//   won." 2.05-3.92 | pause 3.92-4.76 (scene end).
// Beats: frame 0 = hook-a's last framing (the red boxes back on Cress Ridge under Stuart's banner, the Michigan line + Gregg's boxes on the Hanover
//   Road); "the middle of the afternoon": the plaque turns to Afternoon (tick) and the Union gun (Pennington's battery, kit gun box) unlimbers on
//   open ground at the EAST end of the Michigan line (its line of fire to the ridge clears every blue box); the camera pushes in (~1.35x) on the
//   gun and Cress Ridge; ONE Union cannon shot in the pause after "afternoon," (1.65: the cloud lives ~2.5 s on screen; NO impact boom: the impact
//   at +0.5 s would land on "it looked", critic B1; only the fire cue); "it looked like Stuart had already won": the red column forms on Cress
//   Ridge (four more boxes drop in behind: Hampton + Fitz Lee) and the camera pans north onto it, so the gun and its cloud are out of frame at the
//   cut (hook-d starts on this exact framing and these exact units). ONE smoke preset (cannon). No hero name.
// fix-1 (critics A F6 / A5 / B1): gun moved east onto open ground, camera pushed in, no impact SFX, end framing = hook-d frame 0.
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
// "it looked like Stuart had already won": the column forms on Cress Ridge (two more rows behind the first)
const COL = [[1772, 438], [1850, 430], [1772, 384], [1850, 376]];
COL.forEach((p, i) => UNIT("c" + i, "british", p, "cavalry", { ech: "X", t: T_WON + 0.1 + 0.12 * i }));
// the Union gun on open ground at the east end of the Michigan line (fire NW at the column's head on Cress Ridge, clear of every blue box)
const GUN = [1960, 735], TGT = [1850, 430];
UNIT("gun", "allies", GUN, "artillery", { ech: "", t: T_MID + 0.2 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: hook-a's last framing, then a push in on the gun and the column (gun, cloud and impact in one frame); still before the shot
// ---------------------------------------------------------------------------------------------------------------------------------
// polish (critic A R3): push ~1.4x onto the gun (2.2 -> 3.1: the gun box, its fireball and the line of fire to the north-west share the frame, as r22
// cannon_flash) and HOLD to the end (shot 1.65 -> end 4.76 = +3.1 s: the cloud's +1 s and +3 s stages on screen); hook-d starts on this framing and
// makes the pan north onto the column.
const CC0 = [1812, 589.5, 2.2], CCS = [1935, 690, 3.1];   // hook-a's end (scale 2.2) -> the gun (held; = hook-d frame 0)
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
BW.cannon([GUN[0] + 4, GUN[1] - 14], TGF, TGT, { unit: "gun", impact: 0.5, target: TGT, impactOff: [-10, 52] });   // dust on open ground in front of the column
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot; the cloud drifts away from the target (south, past the gun)
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 3.1, cwind: [5.7, 15.8], capBoxes: [BW.capBox("target", [TGT[0] - 18, TGT[1] - 14, TGT[0] + 18, TGT[1] + 14], TGF + 0.4, END + 1)] }) });
}
