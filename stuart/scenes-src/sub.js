// SUB (sub), Jeb Stuart #25, the subscribe bridge between MOVE 1 and MOVE 2. Style W borrow look (LOCK v2 = r22), content only. Calm: no gunfire,
// no smoke preset. Build (from stuart/): python3 kit/build_scene.py sub east sub sub --borrow
// Map `east` (z8). Map px: Richmond 1435,1091 (baked name SW 1164-1416 x 1068-1114); Fredericksburg 1430,915; Chancellorsville 1398,914; the
//   Rappahannock (rappahannock_e) 1370,871 -> 1410,906 -> 1461,930; Washington's baked name 1187-1483 x 737-787 (kept above the frame).
// FACTS: winter 1862-63 Lee's army behind Fredericksburg, the Union army across the Rappahannock [S]; the question previews move 2 (Jackson shot in
//   the dark, his corps handed to Stuart overnight: FACT_NOTES move 2) without naming Jackson or Chancellorsville (not spoken here).
// Beats (pauses 5.84-6.02, 8.63-9.29, 11.18-11.36, 14.13-14.68, end 16.00):
//   frame 0: plaque 1863 (as m1g ends); the blue army rides up from Richmond to the Rappahannock behind Fredericksburg, the red army across the
//   river (they settle). "a cavalry general": Stuart's cavalry box + banner; "commander of an infantry corps": a blue infantry corps box pulses;
//   "shot in the dark": a short night + BW.hit on it (no gunfire); "handed to him overnight": Stuart's box rides to the corps, both pulse;
//   "That's the kind of question": morning, the camera eases out; "subscribing": the subscribe button; "Here's how Stuart did it": his banner
//   pulses, the light on the woods west of Fredericksburg (move 2's ground, not named).
{
const P = "sub";
const T_CAV = at(P, "a cavalry general"), T_CORPS = at(P, "the commander of an infantry corps"), T_SHOT = at(P, "shot in the dark"),
  T_HAND = at(P, "the whole corps is handed"), T_NIGHT = at(P, "overnight"), T_KIND = at(P, "That's the kind of question"), T_SUBS = at(P, "subscribing is how"),
  T_HOW = at(P, "Here's how Stuart did it");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
LIGHT("dusk", T_SHOT - 0.2, 1.2, 0.5);   // "in the dark": a dusk grade (a full night drowns the boxes at this scale)
LIGHT("morning", T_KIND - 0.3, 2.0, 0.3);
// full r2 B1: framed ~30 map px lower so the baked "Washington" (y 737-787) stays wholly above the frame (top edge >= ~795) and one whole
//   "Richmond" reads at the bottom: no half-cut carved names doubling at the frame edges
camera([[0, 1418, 1003, 2.6], [T_CAV, 1416, 995, 2.75, "sine.inOut"], [T_HAND + 1.0, 1408, 971, 3.1, "power2.inOut"], [T_KIND + 0.4, 1410, 973, 3.05],
  [T_SUBS + 1.0, 1420, 989, 2.8, "sine.inOut"], [T_HOW, 1418, 985, 2.85], [END, 1400, 965, 3.2, "power2.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("1863");
BW.legend(T_CAV + 1.0, T_SUBS - 0.5, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "the Army of the Potomac", color: "#bc2528" }]);
// frame 0: the blue army rides up from Richmond to the river behind Fredericksburg; the red army across it (they settle in: not idle)
const BL = { b1: [[1440, 1040], [1440, 952]], b2: [[1468, 1050], [1478, 965]], jc: [[1412, 1030], [1398, 940]] };
Object.entries(BL).forEach(([id, [p0, p1]], i) => { UNIT(id, "allies", p0, "infantry", { ech: id === "jc" ? "XXX" : "XX" });
  march(id, [p0, p1], 0.2 + i * 0.15, 3.0, { trail: false, dustSize: 14, dustOp: 0.35 }); });
const RD = { r1: [1428, 884], r2: [1466, 898], r3: [1398, 872] };
Object.entries(RD).forEach(([id, p], i) => { UNIT(id, "british", [p[0], p[1] - 22], "infantry", { ech: "XXX" });
  march(id, [[p[0], p[1] - 22], p], 0.3 + i * 0.15, 2.6, { trail: false, dustSize: 14, dustOp: 0.3 }); });
// "a cavalry general": Stuart's cavalry box + banner (on the west flank)
UNIT("st", "allies", [1372, 958], "cavalry", { ech: "", t: T_CAV - 0.05 });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", T_CAV + 0.15, { side: "west" });
// "the commander of an infantry corps is shot in the dark": the corps box pulses; a short night; it is hit (no gunfire)
PULSE(BLK("jc"), T_CORPS + 0.3, 1.25);
BW.hit("jc", T_SHOT + 0.3, { from: [1385, 925], at: [1398, 940], loss: 0.06, marks: 1, until: T_KIND });
SFX("hit", T_SHOT + 0.35);
// "and the whole corps is handed to him overnight": Stuart's box rides to the corps, both pulse
march("st", [[1372, 958], [1380, 952], [1384, 962]], T_HAND + 0.1, 1.4, { trail: false, dustSize: 14, dustOp: 0.35 });
PULSE(BLK("jc"), T_NIGHT + 0.1, 1.22); PULSE(STU.firstElementChild, T_NIGHT + 0.25, 1.12);
// "That's the kind of question we answer here": the red army pulses (the enemy he will face)
Object.keys(RD).forEach((id, i) => PULSE(BLK(id), T_KIND + 0.6 + i * 0.1, 1.15));
// subscribe (locked overlay; the kit ticks for click + bell)
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, END - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "Here's how Stuart did it": his banner pulses, the light on the woods west of Fredericksburg
PULSE(STU.firstElementChild, T_HOW + 0.1, 1.15);
focus([1395, 915], 40, T_HOW + 0.2, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14], { show: true });
}
