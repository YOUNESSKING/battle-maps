// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001;
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M1C (m1-4, m1-5), Longstreet #22, MOVE 1 THE WAIT: the mass assault, 30 Aug 1862 ~4 PM, the rearguard on Henry Hill, the Stone Bridge, the
// ledger and the method card. Style W borrow look (lock v2 = r22). Build (from longstreet/): python3 kit/build_scene.py m1c manassas m1-4 m1-5 --borrow
// FACTS (FACTCHECK_A): ~4 PM, "the largest simultaneous mass assault of the war" (NPS wording, attributed in the script); past Groveton, over
//   Chinn Ridge, toward Henry Hill (~2 miles); a Union rearguard on Henry Hill held until dark; that night the army crossed Bull Run at the Stone
//   Bridge toward Centreville / Washington; losses Union ~14,500 / Confederates ~7,400 (the script's numbers).
// m1-4 (close -> pull back): frame 0 = Longstreet's hidden line (dimmed) south of the pike, Jackson's line on the grade, the guns on Battery
//   Heights, the thin Union line (Groveton, Chinn Ridge, Bald Hill, Henry Hill, the two boxes moved north). "Now Longstreet moved": the line in full
//   colour + his banner; "four o'clock": the watch 4:00; "surged forward": the whole wing advances east in a wide arc (march, dust), halts to fire
//   (auto-aimed volleys), advances again; "the largest simultaneous mass assault of the war": caption on its words; "Groveton": label + the red
//   box there wiped; "Chinn Ridge": label + the two red boxes routed; "Henry Hill": label; "almost two miles": FORM 1 blue hatching on the ground taken.
// m1-5: "Only a Union rearguard on Henry Hill": focus; the red boxes fire back and hold; "until dark": dusk, "That night": night; "Stone Bridge":
//   label, the red boxes cross east toward Washington (trail); ledger SECOND MANASSAS: Union about 14,500 / Confederates about 7,400 on their words;
//   (archive insert "Within two weeks" .. "removed from command"); method card 1. WAIT FOR THE MISTAKE on "Wait for the mistake".
{
const P4 = "m1-4", P5 = "m1-5";
const T_MOVED = at(P4, "Now Longstreet moved"), T_LS = at(P4, "Longstreet moved"), T_4 = at(P4, "four o'clock"), T_SURGE = at(P4, "surged forward"),
  T_ONCE = at(P4, "at once"), T_LARGEST = at(P4, "the largest simultaneous"), T_WAR = at(P4, "of the war"), T_SWEPT = at(P4, "They swept"),
  T_GROV = at(P4, "Groveton"), T_CHINN = at(P4, "Chinn Ridge"), T_HENRY = at(P4, "Henry Hill"), T_2MI = at(P4, "almost two miles");
const T_ONLY = at(P5, "Only a Union rearguard"), T_HH = at(P5, "Henry Hill"), T_HOLD = at(P5, "holding until dark"), T_DARK = at(P5, "dark, saved"),
  T_NIGHT = at(P5, "That night"), T_CROSS = at(P5, "crossed Bull Run"), T_SB = at(P5, "the Stone Bridge"), T_WASH = at(P5, "toward Washington"),
  T_UL = at(P5, "The Union lost"), T_14 = at(P5, "fourteen and a half thousand"), T_CL = at(P5, "The Confederates lost"), T_74 = at(P5, "seven thousand four hundred"),
  T_WITHIN = at(P5, "Within two weeks"), T_FIRST = at(P5, "That was the first part"), T_WAIT = at(P5, "Wait for the mistake");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.25 });
camera([[0, 1640, 840, 2.1], [T_SURGE, 1650, 838, 2.05], [T_LARGEST, 1690, 815, 1.85, "power2.inOut"], [T_GROV - 0.3, 1705, 812, 1.85], [T_2MI, 1745, 805, 1.9, "power2.inOut"],
  [T_ONLY + 0.6, 1790, 775, 2.3, "power2.inOut"], [T_NIGHT, 1810, 760, 2.3], [T_SB, 1860, 728, 2.15, "power2.inOut"], [T_UL + 0.4, 1860, 735, 2.0, "power2.inOut"], [T_FIRST, 1840, 725, 2.0], [T_WAIT - 0.4, 1770, 690, 2.0, "power2.inOut"], [END, 1765, 688, 2.0]]);
const onLine = (path, d, off = 0) => { let acc = 0; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === path.length - 1) { const q = Math.min(1, (d - acc) / L), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * L * q - uy * off, a[1] + uy * L * q + ux * off]; } acc += L; } };
const GRADE = ((p) => (p[0][0] < p[p.length - 1][0] ? p.slice().reverse() : p))(GD.bake.rails.find((r) => r.id === "unfinished").path);   // Sudley (NE) end first
const ADD = (p, dx, dy = 0) => [p[0] + dx, p[1] + dy];
// VOLLEY FRONT (critic A on the pilot: our smoke read 4-5x r22's size): every volley runs along the WHOLE front of the boxes that fire it,
//   from where they stand at the shot time: the line joins their muzzle edges (the side facing `foe`, ~22 screen px ahead of the box
//   centres) and runs out to the outer box edges (26 screen px); r22 density = 28 shots per ~320 screen px (critic A6 r1: cut to 18, our smoke read 1.5-2x r22) (8 min for one box); the span keeps
//   ~50 shots/s so the flashes stay <= 2 frames apart (flash-sync gate). Content only (positions, times, counts).
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = n >= 26 ? 0.55 : Math.max(0.2, n / 50);
  BW.musketVolley(pts, t0, span, n, o); };
// plaque, THE ARMIES (steps out before the ledger), dusk / night
BW.dateNow("30 AUGUST 1862");
BW.time(T_4 + 0.05, { hands: "16:00", header: "30 AUGUST 1862" }); SFX("tick", T_4 + 0.15);
B.date("30 AUGUST 1862", T_NIGHT + 0.05);
BW.legend(0.6, T_UL - 0.4, [{ name: "Confederates", sub: "Longstreet's wing", color: "#2c57b7" }, { name: "Union", sub: "Pope's army", color: "#bc2528" }]);
// critic B1: the night dim tweens the filter of #pins / #overlay; with no start value GSAP began it at brightness(0) (units snapped black)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("dusk", T_HOLD, 3.0, 0.4); LIGHT("night", T_NIGHT, 2.0, 0.7);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Jackson's line, the guns, Longstreet's hidden line (dimmed); the thin Union line
[30, 100, 170, 240, 310].forEach((d, i) => UNIT("j" + (i + 1), "allies", onLine(GRADE, d, 13), "infantry", { ech: "XX" }));
UNIT("g1", "allies", [1586, 776], "artillery", { ech: "" }); UNIT("g2", "allies", [1614, 800], "artillery", { ech: "" }); hideU(["g1", "g2"], T_SURGE - 0.6);
// the wing: start S0 -> mid M -> N -> final F (halts to fire between the bounds)
const L = {
  l1: [[1597, 806], [1640, 796], [1678, 786], [1735, 772]],
  l2: [[1590, 856], [1645, 852], [1695, 842], [1752, 836]],
  l3: [[1596, 905], [1660, 900], [1722, 888], [1792, 872]],
  l4: [[1604, 952], [1672, 948], [1745, 930], [1822, 912]],
  l5: [[1545, 822], [1592, 812], [1622, 806], [1660, 800]] };
const LIDS = Object.keys(L), HIDE = "brightness(.62) saturate(.55) opacity(.6)";
LIDS.forEach((id) => { UNIT(id, "allies", L[id][0], "infantry", { ech: "XX" }); const b = B.units[id].el.querySelector(".blk"); gsap.set(b, { filter: HIDE });
  tl.to(b, { filter: "brightness(1) saturate(1) opacity(1)", duration: 0.35 }, T_MOVED + 0.1); });
const LONG = BANNER("longstreet", "James Longstreet", "sc", "l5", T_LS + 0.1, { side: "west" });
// Union: Groveton, Chinn Ridge, Bald Hill, Henry Hill (rearguard), the two boxes north (moved there in m1-3)
UNIT("n1", "british", [1702, 758], "infantry", { ech: "X" });
UNIT("k1", "british", [1752, 802], "infantry", { ech: "X" });
UNIT("k2", "british", [1786, 830], "infantry", { ech: "X" });
UNIT("hh", "british", [1812, 764], "infantry", { ech: "X" });
UNIT("h2", "british", [1842, 742], "infantry", { ech: "X" });
UNIT("c1", "british", [1750, 708], "infantry", { ech: "X" });
UNIT("c2", "british", [1786, 722], "infantry", { ech: "X" });
// "surged forward ... at once": three bounds east in a wide arc (the right swings furthest), dust
const B1 = T_SURGE, B2 = T_WAR - 0.6, B3 = T_CHINN + 0.7;   // volley fix: every bound ends before its halt volley (the boxes stand still when they fire)
LIDS.forEach((id, i) => { const d = id === "l5" ? 0.9 : i * 0.08;
  march(id, [L[id][0], L[id][1]], B1 + d, 3.0, { dustSize: 28, dustOp: 0.45, trail: false });
  march(id, [L[id][1], L[id][2]], B2 + (id === "l5" ? 0.3 : d), 2.2, { dustSize: 28, dustOp: 0.45, trail: false });
  march(id, [L[id][2], L[id][3]], B3 + d, 2.0, { dustSize: 28, dustOp: 0.45, trail: false }); });
const FR = (k, ids) => ids.map((id) => L[id][k]);   // the firing boxes' centres at halt k (VFRONT puts the line on their muzzle edges)
// volleys at the halts (auto-aim at the nearest red box), the red line answers
const V1 = B1 + 3.3, V2 = T_GROV + 0.05, V3 = T_CHINN + 0.05, V4 = T_2MI + 0.3;
VFRONT(FR(1, ["l1", "l2", "l3", "l4"]), [1790, 840], V1, { seed: 41, shake: ["n1", "k1", "k2"] });
VFRONT([[1702, 758], [1752, 802], [1786, 830]], [1640, 850], V1 + 1.1, { seed: 42 });   // the red line answers (n1, k1, k2)
BW.hit("n1", V1 + 0.4, { from: L.l1[1], at: [1702, 758], loss: 0.12, marks: 2, until: T_NIGHT });
BW.hit("k1", V1 + 0.5, { from: L.l2[1], at: [1752, 802], loss: 0.12, marks: 2, until: T_NIGHT });
VFRONT(FR(2, ["l5", "l1", "l2"]), [1740, 770], V2, { seed: 43, shake: ["n1"] });
BW.wipe("n1", V2 + 0.4, { from: L.l1[2], at: [1702, 758], marks: 3, until: T_NIGHT });
VFRONT(FR(2, ["l2", "l3", "l4"]), [1800, 830], V3, { seed: 44, shake: ["k1", "k2"] });
BW.hit("k1", V3 + 0.3, { from: L.l2[2], at: [1752, 802], loss: 0.15, marks: 2, shaken: true, until: T_NIGHT });
BW.rout("k1", V3 + 0.8, { dir: [0.7, -0.7], n: 4, seed: 51 });
BW.rout("k2", V3 + 1.2, { dir: [0.8, -0.6], n: 4, seed: 52 });
VFRONT(FR(3, ["l1", "l2"]), [1812, 764], V4, { seed: 45, shake: ["hh"] });
BW.hit("hh", V4 + 0.35, { from: L.l1[3], at: [1812, 764], loss: 0.1, marks: 2, until: T_NIGHT });
// caption on its words; place labels on their words
B.caption("LARGEST SIMULTANEOUS MASS ASSAULT OF THE WAR", T_LARGEST + 0.05, T_SWEPT - 0.1);
PLACE_LABEL("Groveton", PLACE("groveton"), T_GROV + 0.05, { dx: 10, dy: -95, size: 24 });   // critic A12: clear of Longstreet's banner
PLACE_LABEL("Chinn Ridge", PLACE("chinn_ridge"), T_CHINN + 0.05, { dx: -10, dy: -72, size: 24 });
PLACE_LABEL("Henry Hill", PLACE("henry_hill"), T_HENRY + 0.05, { dx: 80, dy: 26, size: 24 });
// "almost two miles": FORM 1 blue hatching on the ground taken (Groveton - Chinn Ridge - Bald Hill)
HATCH([[[1612, 782], [1700, 768], [1745, 786], [1800, 820], [1836, 920], [1730, 968], [1618, 968], [1606, 880]]], "allies", T_2MI + 0.05);
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-5 "Only a Union rearguard on Henry Hill, holding until dark": focus; the rearguard fires and holds; dusk
focus([1822, 756], 90, T_HH + 0.05, T_DARK + 0.4);
VFRONT([[1812, 764], [1842, 742]], [1745, 805], T_HH + 0.4, { seed: 46, shake: ["l1", "l2"] });
VFRONT(FR(3, ["l1", "l2"]), [1825, 755], T_HOLD + 0.3, { seed: 47, shake: ["hh", "h2"] });
BW.hit("l1", T_HH + 0.75, { from: [1812, 764], at: L.l1[3], loss: 0.06, marks: 1, until: T_NIGHT + 2 });
BW.hit("hh", T_HOLD + 0.65, { from: L.l1[3], at: [1812, 764], loss: 0.08, marks: 1, until: T_NIGHT + 2 });
// "That night it crossed Bull Run at the Stone Bridge and fell back toward Washington": the red boxes leave east over the bridge (trail)
const SB = PLACE("stone_bridge"), EAST = [[1986, 660], [2050, 640]];
const OUT = [["c1", [[1750, 708], [1810, 712], [1868, 708], SB, ...EAST]], ["c2", [[1786, 722], [1838, 724], [1886, 702], SB, ...EAST]],
  ["h2", [[1842, 742], [1872, 712], SB, ...EAST]], ["hh", [[1812, 764], [1846, 734], [1880, 705], SB, ...EAST]]];
OUT.forEach(([id, pts], i) => { const t0 = T_CROSS - 0.4 + i * 0.75; march(id, pts, t0, 4.4, { dustSize: 22, dustOp: 0.3 }); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, t0 + 4.0); });
PLACE_LABEL("Stone Bridge", SB, T_SB + 0.05, { dx: 0, dy: 30, size: 24 });
// the blue line closes up on the empty hill after the rearguard has gone
B.move("l1", T_WASH + 0.5, 2.4, 1790, 770); B.move("l2", T_WASH + 0.7, 2.4, 1770, 815);
// ---------------------------------------------------------------------------------------------------------------------------------
// the ledger (each row on its words), then the method card on "Wait for the mistake"
BW.O.ledger.show(T_UL - 0.05, { title: "SECOND MANASSAS", sub: "29-30 August 1862" });
BW.rowParts("red", [["Union: about 14,500", T_14 + 0.05]]);
BW.rowParts("blue", [["Confederates: about 7,400", T_74 + 0.05]]);
BW.O.ledger.hide(T_WITHIN - 0.1);
// "That was the first part of Longstreet's method": the light on Longstreet, his banner pulses
focus(L.l5[3], 90, T_FIRST + 0.05, T_WAIT + 0.2);
tl.fromTo(LONG.firstElementChild, { scale: 1 }, { scale: 1.18, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, T_FIRST + 0.3);
GG.METHOD = ["WAIT FOR THE MISTAKE", "HIT ONE POINT", "FIND THE HIDDEN ROAD"]; GG.METHOD_TITLE = "LONGSTREET'S METHOD";
const MC = GG.method(1, T_WAIT - 0.15, null, [T_WAIT + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
// BW.tilt([[0, 6, 1.05], [END, 6.5, 1.055]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.9, wind: [34, -25] }) });
}
