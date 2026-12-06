// M1B (m1-3), Longstreet #22, MOVE 1 THE WAIT: Porter's attack at the Deep Cut, 30 Aug 1862, shot up by Longstreet's guns. Style W borrow look
// (lock v2 = r22). Build (from longstreet/): python3 kit/build_scene.py m1b manassas m1-3 m1-3 --borrow
// FACTS (FACTCHECK_A): Pope ordered a "pursuit" ~midday 30 Aug; ~3 PM Porter's attack (V Corps + Hatch, 6,000-8,000) across the Groveton
//   fields at the Deep Cut; Confederate guns (S. D. Lee's battalion on the ridge S of the pike near Brawner farm = Battery Heights, GEO
//   manassas/battery_heights 1603,781) fired into its left flank; repulsed. Pope had pulled troops off his left (Chinn Ridge) to help.
// m1-3 (close, s 2.5): frame 0 = Jackson's line behind the grade, Longstreet's hidden line south of the pike (dimmed), the Union left on Chinn
//   Ridge, the Henry Hill box. "thirtieth of August": plaque 30 AUGUST 1862; "Pope": his banner (NE, Buck Hill side); "ordered a pursuit": a thin
//   red arrow west at the grade; "three in the afternoon": the watch 3:00; "the men of Fitz John Porter": three red boxes drop in east of the
//   Deep Cut (tag PORTER on "Porter"); "marched across open fields": they march NW at the grade; "the Deep Cut": label; "across the front of":
//   two gun boxes drop on Battery Heights; "Longstreet's guns": they pulse; "The batteries tore": shot 1, "into their flank": shot 2, "shot to
//   pieces": shot 3 (one BW.cannon per beat, each a hit on its red box), then the three boxes rout; "pulled troops away from his left": the two
//   Chinn Ridge boxes slide north; "almost empty": the focus light on the empty ridge.
{
const P = "m1-3";
const T_30 = at(P, "thirtieth of August"), T_POPE = at(P, "Pope made up his mind"), T_PURS = at(P, "ordered a pursuit"), T_3 = at(P, "three in the afternoon"),
  T_MEN = at(P, "the men of Fitz John Porter"), T_PORTER = at(P, "Porter marched"), T_FIELDS = at(P, "across open fields"), T_JL = at(P, "Jackson's line"),
  T_DEEP = at(P, "the Deep Cut"), T_FRONT = at(P, "right across the front"), T_GUNS = at(P, "Longstreet's guns"), T_BATT = at(P, "The batteries tore"),
  T_FLANK = at(P, "into their flank"), T_PIECES = at(P, "shot to pieces"), T_HELP = at(P, "To help Porter"), T_PULL = at(P, "pulled troops away"),
  T_LEFT = at(P, "from his left"), T_EMPTY = at(P, "almost empty");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
camera([[0, 1682, 722, 2.5], [T_MEN, 1675, 725, 2.55], [T_FRONT, 1668, 735, 2.6, "power2.inOut"], [T_PIECES + 0.6, 1672, 738, 2.6], [T_PULL, 1700, 752, 2.5, "power2.inOut"], [END, 1705, 760, 2.48]]);
const onLine = (path, d, off = 0) => { let acc = 0; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === path.length - 1) { const q = Math.min(1, (d - acc) / L), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * L * q - uy * off, a[1] + uy * L * q + ux * off]; } acc += L; } };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const GRADE = ((p) => (p[0][0] < p[p.length - 1][0] ? p.slice().reverse() : p))(GD.bake.rails.find((r) => r.id === "unfinished").path);   // Sudley (NE) end first
// plaque + THE ARMIES
BW.dateNow("29 AUGUST 1862");
B.date("30 AUGUST 1862", T_30 + 0.05); SFX("tick", T_30 + 0.15);
BW.time(T_3 + 0.05, { hands: "15:00", header: "30 AUGUST 1862" }); SFX("tick", T_3 + 0.15);
BW.legend(0.8, END + 1, [{ name: "Confederates", sub: "Jackson and Longstreet", color: "#2c57b7" }, { name: "Union", sub: "Pope's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Jackson's line behind the grade, Longstreet's hidden line (dimmed) south of the pike, the Union left on Chinn Ridge, Henry Hill
[30, 100, 170, 240, 310].forEach((d, i) => UNIT("j" + (i + 1), "allies", onLine(GRADE, d, 13), "infantry", { ech: "XX" }));
const HIDE = "brightness(.62) saturate(.55) opacity(.6)";
[["l2", [1590, 856]], ["l3", [1596, 905]], ["l4", [1604, 952]], ["l5", [1545, 822]]].forEach(([id, p]) => { UNIT(id, "allies", p, "infantry", { ech: "XX" }); gsap.set(B.units[id].el.querySelector(".blk"), { filter: HIDE }); });
UNIT("c1", "british", [1735, 808], "infantry", { ech: "X" });
UNIT("c2", "british", [1772, 834], "infantry", { ech: "X" });
UNIT("hh", "british", [1812, 764], "infantry", { ech: "X" });
// "Pope made up his mind": his banner NE of the field; "ordered a pursuit": a thin solid red arrow west at the grade
BANNER("pope", "John Pope", "gb", [1806, 646], T_POPE + 0.1, { side: "ne" });
// critic A10: the arrow starts at a red box beside Pope, and that box marches along it (it becomes Porter's centre brigade r2)
const PU0 = [1784, 676], PU1 = [1732, 714];
const RS = [["r1", [1702, 748], [1654, 698]], ["r2", PU1, [1684, 664]], ["r3", [1762, 680], [1714, 632]]];
UNIT("r2", "british", PU0, "infantry", { ech: "X", t: T_PURS + 0.05, name: "PORTER", nameAt: T_PORTER });
arw({ pts: [PU0, [1752, 700], [1720, 723]], side: "rome", t: T_PURS + 0.25, dur: 1.4, width: AW(2.55, 9) });
march("r2", [PU0, PU1], T_PURS + 0.25, 1.5, { dustSize: 22, dustOp: 0.35, trail: false });
// ---------------------------------------------------------------------------------------------------------------------------------
// "the men of Fitz John Porter": two more red brigade boxes beside the pursuit box, east of the Deep Cut, tag PORTER; "marched across open fields": NW at the grade
RS.forEach(([id, p0], i) => { if (id !== "r2") UNIT(id, "british", p0, "infantry", { ech: "X", t: T_MEN + 0.1 + i * 0.15 }); });
RS.forEach(([id, p0, p1], i) => march(id, [p0, p1], T_FIELDS - 0.3 + i * 0.1, T_DEEP - T_FIELDS + 0.2, { dustSize: 22, dustOp: 0.35, trail: false }));
PLACE_LABEL("Deep Cut", PLACE("deep_cut"), T_DEEP + 0.05, { dx: -30, dy: 52, size: 24 });
// they reach the grade: the front boxes of Jackson's line brace (shake)
["j3", "j4"].forEach((id, i) => BW.shake(id, T_DEEP + 0.3 + i * 0.1, 2));
// "right across the front of Longstreet's guns": two gun boxes on Battery Heights (ridge S of the pike); they pulse on "Longstreet's guns"
const G1 = [1586, 776], G2 = [1614, 800];
UNIT("g1", "allies", G1, "artillery", { ech: "", t: T_FRONT + 0.3 });
UNIT("g2", "allies", G2, "artillery", { ech: "", t: T_FRONT + 0.45 });
PULSE(B.units.g1.el.querySelector(".blk"), T_GUNS + 0.1); PULSE(B.units.g2.el.querySelector(".blk"), T_GUNS + 0.25);
// the three shots, one per spoken beat, each visible: flash at the gun, the ball lands on / beside its red box 0.5 s later (locked fire / impact cues)
const SHOT = (gun, g, tw, id, tgt, off) => { const t = Math.ceil(tw * 30 - 1e-6) / 30, m = [g[0] + 6, g[1] - 4];
  SFX("fire", t); SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  BW.hit(id, t + 0.5, { from: g, at: tgt, loss: 0.2, marks: 3, shaken: true, until: END }); return t; };
const TS1 = SHOT("g1", G1, T_BATT + 0.05, "r1", RS[0][2], [10, 22]);
const TS2 = SHOT("g2", G2, T_FLANK + 0.05, "r2", RS[1][2], [14, 22]);
const TS3 = SHOT("g1", G1, T_PIECES + 0.05, "r3", RS[2][2], [16, 20]);
BW.hit("r1", TS2 + 0.6, { from: G1, at: RS[0][2], loss: 0.12, marks: 2, until: END });
// "shot to pieces": the attack breaks, the pieces flee east, away from the grade and the guns
RS.forEach(([id], i) => BW.rout(id, TS3 + 0.75 + i * 0.18, { dir: [0.85, 0.5], n: 4, seed: 31 + i }));
// ---------------------------------------------------------------------------------------------------------------------------------
// "pulled troops away from his left": the two Chinn Ridge boxes slide north (west of the Henry Hill box); "almost empty": light on the bare ridge
march("c1", [[1735, 808], [1742, 760], [1750, 708]], T_PULL + 0.1, 2.6, { dustSize: 22, dustOp: 0.35, trail: false });
march("c2", [[1772, 834], [1778, 778], [1786, 722]], T_PULL + 0.3, 2.6, { dustSize: 22, dustOp: 0.35, trail: false });
focus([1752, 822], 90, T_EMPTY + 0.05, END + 1);
// ---------------------------------------------------------------------------------------------------------------------------------
// BW.tilt([[0, 6, 1.05], [END, 6.5, 1.055]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 2.6, cwind: [-12, 12],
  capBoxes: [BW.capBox("target", [1630, 610, 1740, 720], TS1 + 1.0, TS3 + 4.0)] }) });
}
