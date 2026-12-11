// C1 (c-1): U5 COLD OPEN, the move's most dramatic moment first: Fleetwood Hill, late morning, the single gun against Gregg's climbing column.
// U6 scale change: a low tilted angle (BW.tilt) for these 7 s only (the owner switched tilt off on 2026-12-02 because it softens the frame:
//   here it is the TEST of "drop to a low angle for a few seconds"). U8: the last shot's boom carries over the cut to black (assembly).
// Clean first frame: no plaque, no key, no card (the date is not spoken yet); units on screen from frame 0.
// Build (from cinetest/): bash tools_ct/build_ct.sh c1 c-1 c-1
{
const P = "c-1";
const T_FW = at(P, "Fleetwood Hill"), T_ONE = at(P, "One gun"), T_AMMO = at(P, "ammunition"), T_COL = at(P, "And a column"), T_RIDE = at(P, "riding straight"), T_AT = at(P, "at it");
const VEND = B.T.paras[P][1];
const S1 = Math.ceil((T_AMMO + 0.85) * 30) / 30, S2 = Math.ceil((VEND + 0.12) * 30) / 30;   // gun: in the pause after "ammunition." and on the last word's end
LIVING({ clouds: 0.03 });
RIDGE(0);
// U10 breathing camera: a slow push the whole time (never a frozen hold)
camera([[0, 1392, 742, 2.6], [T_ONE, 1394, 738, 2.72, "sine.inOut"], [S1 + 0.2, 1396, 736, 2.78, "sine.inOut"], [T_RIDE, 1398, 742, 2.88, "sine.inOut"], [END, 1400, 744, 2.98, "sine.inOut"]]);
BW.tilt([[0, 26, 1.10], [END, 22, 1.16]]);
// the hill: McClellan's box + the single gun on the crest (no names: none spoken), Stuart's brigades not there yet
UNIT("mc", "allies", [1345, 688], "cavalry", { ech: "" });
const GUN = [1405, 712];
UNIT("gn", "allies", GUN, "artillery", { ech: "" });
// Gregg's column at the foot, then climbing straight at the gun on "riding straight at it"
const LINE = { g1: [1345, 795], g2: [1405, 775], gi: [1472, 762] }, UP = { g1: [1356, 752], g2: [1412, 742], gi: [1466, 730] };
Object.entries(LINE).forEach(([id, p]) => UNIT(id, "british", p, id === "gi" ? "infantry" : "cavalry", { ech: "X" }));
Object.entries(UP).forEach(([id, p], i) => march(id, [LINE[id], p], T_COL + 0.1 + i * 0.12, VEND - T_COL - 0.2, { trail: false, dustSize: 22, dustOp: 0.5 }));
PLACE_LABEL("Fleetwood Hill", [1335, 668], T_FW + 0.05, { dx: -150, dy: -30, size: 28 });
const RG = GRING([1380, 704], T_FW + 0.15, T_COL, 92); SFX("hit", T_FW + 0.3);
focus(GUN, 60, T_ONE, T_AMMO + 0.6);
PULSE(BLK("gn"), T_ONE + 0.15, 1.25);
// the gun fires twice; the second shot is the cut (black 0.25 s after its flash; the boom carries over: U8)
SFX("fire", S1); SFX("impact", S1 + 0.5);
BW.cannon([GUN[0] + 4, GUN[1] + 6], S1, LINE.g2, { unit: "gn", impact: 0.5, target: LINE.g2, impactOff: [12, 26] });
BW.hit("g2", S1 + 0.55, { from: GUN, at: LINE.g2, loss: 0.06, marks: 1, until: END });
SFX("fire", S2); SFX("impact", S2 + 0.5);
BW.cannon([GUN[0] + 4, GUN[1] + 6], S2, UP.g1, { unit: "gn", impact: 0.5, target: UP.g1, impactOff: [10, 28] });
BLACK(S2 + 0.25, null);
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 2.8, cwind: [-6, -15.5], capBoxes: [BW.capBox("target", [1320, 720, 1500, 810], S1 + 0.4, END + 1)] }) });
}
