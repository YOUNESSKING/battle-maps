// HOOK-C (hook-3 only), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-c gettys hook-3 hook-3 --borrow
// Model: scenes-src-longstreet-ref/hook-c.js. Map `gettys` (z14), camera scale 1.95 -> 2.1. 4.76 s.
// Voice (voice.wav, scene s = film s - 24.05): "But in the middle of the afternoon," 0.03-1.61 | pause 1.61-2.05 | "it looked like Stuart had already
//   won." 2.05-3.92 | pause 3.92-4.76 (scene end).
// Beats: frame 0 = hook-a's last framing (the red boxes back on Cress Ridge under Stuart's banner, the Michigan line + Gregg's boxes on the Hanover
//   Road); "the middle of the afternoon": the plaque turns to Afternoon (tick); "it looked like Stuart had already won": the red column forms on
//   Cress Ridge (four more boxes drop in behind: Hampton + Fitz Lee), the camera pushes in on the Union gun (Pennington's battery, kit gun box on
//   open ground by the Hanover Road) and the column; ONE Union cannon shot in the pause after "already won" (fire 3.97; its dust on open ground in
//   front of the column, no boom on a word). ONE smoke preset (cannon). No hero name.
{
const H3 = "hook-3";
const T_MID = at(H3, "the middle of the afternoon"), T_WON = at(H3, "it looked like Stuart had already won");
const T_SHOT = 1.65;                                     // the pause after "afternoon," (1.61-2.05): the cloud lives ~3 s (r22 cannon_1s / cannon_3s; Longstreet lesson)
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-a's end state (gettys px)
// ---------------------------------------------------------------------------------------------------------------------------------
const RB = [[1735, 492], [1812, 480], [1890, 495]];
RB.forEach((p, i) => UNIT("r" + i, "british", p, "cavalry", { ech: "X" }));
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => UNIT("m" + i, "allies", p, "cavalry", { ech: "" }));
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => UNIT("g" + i, "allies", p, "cavalry", { ech: "X" }));
SIDEFLAG("us", [1990, 880]); SIDEFLAG("gb", [1975, 430]);
BANNER("stuart", "Jeb Stuart", "gb", "r0", 0, { side: "west", pop: 1.3, bright: 1.1 });
// "it looked like Stuart had already won": the column forms on Cress Ridge (two more rows behind the first)
const COL = [[1772, 438], [1850, 430], [1772, 384], [1850, 376]];
COL.forEach((p, i) => UNIT("c" + i, "british", p, "cavalry", { ech: "X", t: T_WON + 0.1 + 0.12 * i }));
// the Union gun on open ground just north of the Hanover Road (between the Michigan line and Gregg's boxes)
const GUN = [1862, 752], TGT = [1850, 430];
UNIT("gun", "allies", GUN, "artillery", { ech: "", t: T_MID + 0.2 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: hook-a's last framing, then a push in on the gun and the column (gun, cloud and impact in one frame); still before the shot
// ---------------------------------------------------------------------------------------------------------------------------------
camera([[0, 1810, 590, 1.95], [T_SHOT - 0.35, 1808, 585, 2.1, "power2.inOut"], [END, 1808, 586, 2.11, "none"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque + THE ARMIES (full opacity across the cut)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("JULY 1863", 0, null, false, { month: "1863", day: "July", note: "x" });
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.time(T_MID + 0.3, { header: "1863", label: "Afternoon" }); SFX("tick", T_MID + 0.4);
BW.legend(0, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the ONE Union cannon shot, in the pause after "afternoon,"
// ---------------------------------------------------------------------------------------------------------------------------------
const TGF = Math.ceil(T_SHOT * 30 - 1e-6) / 30;
SFX("fire", TGF); SFX("impact", TGF + 0.5);   // the boom on the visible impact (as m1d / Longstreet m1b)
BW.cannon([GUN[0] + 4, GUN[1] - 14], TGF, TGT, { unit: "gun", impact: 0.5, target: TGT, impactOff: [-10, 52] });   // dust on open ground in front of the column
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot; the cloud drifts away from the target (south, past the gun)
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 2.1, cwind: [4, 16.3], capBoxes: [BW.capBox("target", [TGT[0] - 18, TGT[1] - 14, TGT[0] + 18, TGT[1] + 14], TGF + 0.4, END + 1)] }) });
}
