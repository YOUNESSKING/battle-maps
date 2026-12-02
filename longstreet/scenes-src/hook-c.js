// HOOK-C (hook-3 only), James Longstreet #22. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-c manassas hook-3 hook-3 --borrow
// Map `manassas` (z13) at camera scale <= 1.5 (the wide ink art, the same look as hook-a's inset). 4.88 s.
// "But on the twenty-ninth of August," 0.03-1.64 s | "it looked like Lee had gambled and lost." 2.05-4.20 | pause 4.20-4.93 (voice.wav, scene s)
// Beats: frame 0 = the field the day before the smash: Jackson's boxes all WEST of the unfinished railroad, the Union boxes east of it, a Union
//   battery on open ground behind them; "twenty-ninth of August": the plaque rolls August -> 29 August (ticks); "gambled and lost": the red boxes
//   press toward the grade, the camera pushes in on the gun; in the pause after "lost" the gun fires ONCE (fire 4.23, impact 4.73) at Jackson's
//   box on the railroad: r15 fireball + the locked 5-lobe engine cloud drifting away from the target + impact dust on open ground beside it.
// ONE smoke preset (cannon). No hero name here.
{
const H3 = "hook-3";
const T_29 = at(H3, "twenty-ninth of August"), T_LOST = at(H3, "gambled and lost");
const T_PAUSE = 4.21;                                    // the pause after "lost" (4.20-4.93 s): no word sits on the shot
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units: Jackson's line WEST of the grade (he faced south-east), the Union east of it, the battery on open ground ~270 screen px east
// ---------------------------------------------------------------------------------------------------------------------------------
const RR = GD.bake.rails.find((r) => r.id === "unfinished").path;   // NE (Sudley) -> SW
const NW = [-0.62, -0.79], SE = [0.62, 0.79];
const off = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k];
const JF = [0.12, 0.32, 0.5, 0.7, 0.88];
const JP = JF.map((f, i) => off(posOn(RR, f), NW, i === 2 ? 9 : 30));   // the centre box stands on the cut itself (the target)
JP.forEach((p, i) => UNIT("j" + i, "allies", p, "infantry", { ech: i === 2 ? "XX" : "X" }));
const GUN = [1760, 800], TGT = JP[2];
UNIT("rgun", "british", GUN, "artillery", { ech: "" });
const R0 = [[1800, 640], [1850, 725], [1700, 880]], R1 = [[1735, 640], [1775, 712], [1655, 830]];
R0.forEach((p, i) => UNIT("u" + i, "british", p, "infantry", { ech: "X" }));
SIDEFLAG("gb", [1905, 760]); SIDEFLAG("sc", [1480, 640]);
// "gambled and lost": the Union boxes press toward the grade
R0.forEach((p, i) => B.move("u" + i, T_LOST - 0.2 + 0.1 * i, 1.6, ...R1[i]));
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the field, then a push in on the gun and its target (gun, cloud and impact all in one frame), scale <= 1.5
// ---------------------------------------------------------------------------------------------------------------------------------
camera([[0, 1640, 735, 1.3], [T_LOST - 0.3, 1660, 748, 1.36, "sine.inOut"], [T_PAUSE - 0.05, 1684, 760, 1.5, "power2.inOut"], [END, 1688, 762, 1.5, "none"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque + THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("AUGUST 1862", 0, null, false, { month: "1862", day: "August", note: "x" });
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.date("29 AUGUST 1862", T_29 + 0.05); for (let k = 0; k < 4; k++) SFX("tick", T_29 + 0.1 + k * 0.12);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "the bigger army", color: "#bc2528" }]);
BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// the ONE Union cannon shot, in the pause after "lost"
// ---------------------------------------------------------------------------------------------------------------------------------
const TGF = Math.ceil(T_PAUSE * 30 - 1e-6) / 30;
SFX("fire", TGF); SFX("impact", TGF + 0.5);
BW.cannon([GUN[0] - 14, GUN[1] - 6], TGF, TGT, { unit: "rgun", impact: 0.5, target: TGT, impactOff: [30, 16] });
BW.hit("j2", TGF + 0.5, { from: GUN, at: TGT, loss: 0.05 });
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot; the cloud drifts away from the target, through the gun (south-east)
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.5, cwind: [14.4, 8.7], capBoxes: [BW.capBox("target", [TGT[0] - 18, TGT[1] - 14, TGT[0] + 18, TGT[1] + 14], TGF + 0.6, END + 1)] }) });
}
