// M2B2 (m2-3, m2-3b), Custer #23, MOVE 2 THE SWEEP: Sheridan's return, the new Union line, the Confederate halt; "What would you do?".
// Style W borrow look (LOCK v2 = r22), content only. Build (from custer/): python3 kit/build_scene.py m2b2 cedar m2-3 m2-3b --borrow ; python3 tools/flag_dates.py m2b2
// Map `cedar` (z13). Map px: Middletown 1379,979 (baked name E: box 1388-1523 x 965-987); Belle Grove 1244,1030; Newtown 1741,562; the pike = baked
//   road "pike" (SW -> NE); Winchester off the top edge.
// FACTS (FACT_NOTES / FACTCHECK_B): Sheridan reached the field ~10:30 AM up the Valley Pike from Winchester and rode along the lines; the men cheered
//   [S]; a new line formed north of Middletown; Early halted ("fatal halt"), many men looting the Union camps [S / NPS]. No "twenty miles".
// Frame 0 = m2b's last frame (camera 1180,960 x1.6): the Union line north of Middletown (s1, s2, u1, u2), Custer's six boxes + banner on the right
//   (west), Rosser's three boxes + banner facing them, the red line at Middletown (g1, g2, g3, k1, k2), the two captured (grey) Union gun boxes.
// Last frame = m2c's frame 0 (camera 1240,930 x1.65): the card is gone; the blue line (y ~850), the red line halted north of Middletown (y ~940),
//   the looters in the camps, Custer and Rosser as before; THE ARMIES out (m2c fades it back in).
// Beats (spoken words):
//   "half past ten": the watch 10:30. "Sheridan galloped": his box + banner come down the pike from the north-east edge; "Valley Pike": label;
//   "from Winchester": the name + arrow at the top edge; "rode along his broken lines": he rides west along the front; "The men cheered": the blue
//   boxes pulse; "turned around, and formed a new line": they close into one straight line (a short ink line under it). "Early's army, tired and
//   hungry": the red boxes pulse; "had stopped": they come up and halt north of Middletown (focus light); "looting the Union camps": two red boxes
//   peel back into the camps by the captured guns and mill about (all through the card).
//   m2-3b: "put yourself in Custer's place": the decision card (sub CEDAR CREEK · 19 OCTOBER 1864) on the dimmed map, Custer's banner pulses; under
//   it the camera pushes slowly onto Custer and the Confederate left; "charge the Confederate line head on": option A + a short thin blue arrow at
//   the red line; "ride all the way around it": option B + a thin blue arrow round the red left (west end) to its rear; "Tell us in the comments":
//   the 3 ticks; the card fades out over the last 0.4 s. No reveal here (m2c lights B on "beyond the Confederate left").
{
const P = "m2-3", Q = "m2-3b";
const T_HALF = at(P, "half past ten"), T_SHER = at(P, "Sheridan galloped"), T_VP = at(P, "Valley Pike"), T_WIN = at(P, "from Winchester"),
  T_RODE = at(P, "rode along his broken lines"), T_CHEER = at(P, "The men cheered"), T_TURN = at(P, "turned around"), T_FORMED = at(P, "formed a new line"),
  T_EARLY = at(P, "Early's army"), T_TIRED = at(P, "tired and hungry"), T_STOP = at(P, "had stopped"), T_HOLD = at(P, "to hold what"), T_LOOT = at(P, "looting");
const T_PUT = at(Q, "put yourself in Custer's place"), T_ARMY = at(Q, "The army is about to counterattack"), T_A = at(Q, "charge the Confederate line"),
  T_HEAD = at(Q, "head on"), T_B = at(Q, "ride all the way around"), T_BEH = at(Q, "come in behind"), T_TELL = at(Q, "Tell us in the comments");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.15 });
camera([[0, 1180, 960, 1.6], [T_SHER - 0.2, 1200, 950, 1.6], [T_SHER + 1.4, 1450, 800, 1.5, "power2.inOut"], [T_WIN + 0.3, 1440, 810, 1.5],
  [T_RODE + 1.8, 1300, 910, 1.7, "power2.inOut"], [T_STOP, 1300, 915, 1.7], [T_LOOT + 0.6, 1270, 960, 1.72, "sine.inOut"], [T_PUT, 1260, 955, 1.72],
  [T_B + 0.6, 1150, 965, 1.85, "sine.inOut"], [T_TELL, 1155, 960, 1.86], [END - 0.5, 1240, 930, 1.65, "power2.inOut"], [END, 1240, 930, 1.65]]);
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const PIKE = GD.bake.roads.find((r) => r.id === "pike").paths[0];
// the watch: 10:30 on its words (the plaque shows the date at frame 0, as m2b ends)
BW.dateNow("19 OCTOBER 1864");
BW.time(T_HALF + 0.05, { hands: "10:30", header: "19 OCTOBER 1864" }); SFX("tick", T_HALF + 0.15);
BW.legend(0, T_PUT - 0.3, [{ name: "Union", sub: "Sheridan's army", color: "#2c57b7" }, { name: "Confederates", sub: "Early's army", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2b ends)
const BL0 = { s1: [1290, 842], s2: [1362, 832], u1: [1432, 840], u2: [1500, 856] };
Object.entries(BL0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XXX" }));
const CAV = { c1: [930, 880], c2: [965, 925], c3: [1000, 970], c4: [985, 860], c5: [1020, 905], c6: [1055, 950] };
Object.entries(CAV).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
const CUS = BANNER("custer", "George A. Custer", "us", "c5", 0, { side: "nw" });
const RO = { ro1: [832, 952], ro2: [866, 1002], ro3: [900, 1050] };
Object.entries(RO).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "" }));
const ROS = BANNER("rosser", "Thomas Rosser", "gb", "ro2", 0, { side: "sw" });
const GUN = { gA: [1292, 1058], gB: [1200, 1112] };
const CAP0 = (id) => { BW.captured(id, 0, 0.01); [...B.units[id].el.querySelector(".blk").parentElement.children].slice(-2).forEach((d) => gsap.set(d, { opacity: 1 })); };   // audit: grey AT frame 0 (a 0-time tween renders its start value on frame 0)
Object.entries(GUN).forEach(([id, p]) => { UNIT(id, "allies", p, "artillery", { ech: "" }); CAP0(id);
  B.units[id].el.querySelector(".blk").parentElement.lastElementChild.style.boxShadow = "0 0 0 3px #bc2528"; });   // fix r1: captured, red edge (as m2b)
const RL0 = { g1: [1402, 1032], g2: [1350, 1022], g3: [1310, 1008], k2: [1250, 1078], k1: [1196, 1062] };
Object.entries(RL0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
// ---------------------------------------------------------------------------------------------------------------------------------
// "Sheridan galloped up the Valley Pike from Winchester and rode along his broken lines"
const PK = PIKE.filter((q) => q[0] > 1462 && q[0] < 1720).reverse();
const SH0 = PK[0], SH1 = PK[PK.length - 1];
UNIT("sh", "allies", SH0, "cavalry", { ech: "", t: T_SHER - 0.05 });
const SHB = BANNER("sheridan", "Philip Sheridan", "us", "sh", T_SHER + 0.05, { side: "ne", until: T_PUT - 0.2 });
march("sh", PK, T_SHER + 0.1, 2.6, { trail: false, dustSize: 18, dustOp: 0.5, n: 30 });
{ const mid = PK[Math.floor(PK.length / 2)]; PLACE_LABEL("Valley Pike", mid, T_VP + 0.05, { dx: 70, dy: -10, size: 24, rot: -44 }); }
PLACE_LABEL("&#9650; Winchester", [1690, 600], T_WIN + 0.1, { dx: 0, dy: -36, size: 26 });
arw({ pts: [[1700, 640], [1660, 690], [1610, 750]], side: "carth", t: T_WIN + 0.1, dur: 0.9, width: AW(1.5, 9) });
march("sh", [SH1, [1420, 880], [1340, 884], [1262, 886], [1200, 894]], T_RODE + 0.1, 3.0, { trail: false, dustSize: 18, dustOp: 0.5 });
march("sh", [[1200, 894], [1236, 822]], T_FORMED + 0.6, 1.2, { trail: false, dustSize: 14, dustOp: 0.35 });   // back behind the new line
// "The men cheered, turned around, and formed a new line": pulses, then one straight line (a short ink line under it)
Object.keys(BL0).forEach((id, i) => PULSE(BLK(id), T_CHEER + 0.05 + i * 0.08));
const BL1 = { s1: [1232, 858], s2: [1306, 850], u1: [1380, 846], u2: [1454, 850] };
Object.keys(BL1).forEach((id, i) => march(id, [BL0[id], BL1[id]], T_TURN + 0.1 + i * 0.1, 1.8, { trail: false, dustSize: 14, dustOp: 0.3 }));
inkTrace([[1198, 876], [1270, 870], [1345, 866], [1420, 866], [1490, 870]], T_FORMED + 0.3, T_FORMED + 3.2, 2.4).setAttribute("stroke", "#2c57b7");
// "Early's army, tired and hungry, had stopped to hold what it had won": pulses; the line comes up and halts north of Middletown (focus light)
Object.keys(RL0).forEach((id, i) => PULSE(BLK(id), T_EARLY + 0.05 + i * 0.07, 1.15));
const RL1 = { g1: [1412, 912], g2: [1348, 924], g3: [1284, 936], k1: [1218, 952] };
march("g1", [RL0.g1, [1356, 990], RL1.g1], T_TIRED + 0.1, 2.0, { trail: false, dustSize: 14, dustOp: 0.3 });
march("g2", [RL0.g2, RL1.g2], T_TIRED + 0.2, 1.8, { trail: false, dustSize: 14, dustOp: 0.3 });
march("g3", [RL0.g3, RL1.g3], T_TIRED + 0.3, 1.8, { trail: false, dustSize: 14, dustOp: 0.3 });
march("k1", [RL0.k1, RL1.k1], T_TIRED + 0.4, 1.8, { trail: false, dustSize: 14, dustOp: 0.3 });
focus([1318, 945], 120, T_STOP + 0.05, T_HOLD + 2.6);
// "many of his men were looting the Union camps": two red boxes peel back into the camps by the captured guns, then mill about
UNIT("l1", "british", RL1.g3, "infantry", { ech: "", t: T_LOOT - 0.6 });
UNIT("l2", "british", RL1.g2, "infantry", { ech: "", t: T_LOOT - 0.5 });
march("l1", [RL1.g3, [1268, 1000], [1232, 1120]], T_LOOT - 0.5, 2.0, { trail: false, dustSize: 14, dustOp: 0.35 });
march("l2", [RL1.g2, [1330, 1010], [1322, 1098]], T_LOOT - 0.4, 2.0, { trail: false, dustSize: 14, dustOp: 0.35 });
march("k2", [RL0.k2, [1266, 1094]], T_LOOT + 0.2, 1.2, { trail: false, dust: false });
PULSE(BLK("k2"), T_LOOT + 0.05, 1.2);
// milling about in the camps under the card (motion, no static hold)
[["l1", [1232, 1120]], ["l2", [1322, 1098]], ["k2", [1266, 1094]]].forEach(([id, p], i) => [0, 1, 2, 3, 4].forEach((k) => {
  const t = T_LOOT + 2.2 + i * 0.5 + k * 3.0, dx = (k % 2 ? -1 : 1) * (8 + 3 * i), dy = (k % 2 ? 1 : -1) * (5 + 2 * i);
  B.move(id, t, 1.8, p[0] + (k === 4 ? 0 : dx), p[1] + (k === 4 ? 0 : dy)); }));
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-3b: the decision card (silent overlay; the kit SFX added here), A / B on their words, the comments line + 3 ticks; no reveal
BW.O.engage.decide({ sub: "CEDAR CREEK · 19 OCTOBER 1864", a: "CHARGE THE ENEMY'S FRONT", b: "RIDE AROUND TO HIS REAR", real: 1, t: T_PUT - 0.1,
  tA: T_A + 0.1, tB: T_B + 0.1, tNote: T_TELL + 0.02, tCount: T_TELL + 0.2, until: null, dim: 0.7 });
const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DIM = [...BW.O.root.querySelectorAll(".dim")].pop();
SFX("hit", T_PUT - 0.05); SFX("tick", T_A + 0.15); SFX("tick", T_B + 0.15); [0, 1, 2].forEach((k) => SFX("tick", T_TELL + 0.2 + k * 0.8));
tl.to([DC, DIM], { autoAlpha: 0, duration: 0.4 }, END - 0.4);
PULSE(CUS.firstElementChild, T_PUT + 0.4, 1.15);
// "The army is about to counterattack": the blue line pulses; A: a short arrow at the red line; B: an arrow round the red left (west end) to its rear
Object.keys(BL1).forEach((id, i) => PULSE(BLK(id), T_ARMY + 0.6 + i * 0.08, 1.12));
arw({ pts: [[1300, 872], [1296, 902], [1292, 928]], side: "carth", t: T_HEAD + 0.05, dur: 0.7, width: AW(1.8, 11) });
arw({ pts: [[1020, 920], [1052, 1000], [1110, 1052], [1180, 1062], [1236, 1036]], side: "carth", t: T_B + 0.4, dur: 1.8, width: AW(1.85, 11) });
Object.keys(RL1).forEach((id, i) => PULSE(BLK(id), T_A + 0.3 + i * 0.07, 1.12));
// a soft warm light on the Confederate left (above the card's dim, below the card) while option B is read, following the camera
{ const Qp = [1180, 1000], F = document.createElement("div"), t0 = T_B + 0.2, t1 = T_TELL + 0.2;
  F.style.cssText = "position:absolute;left:0;top:0;width:440px;height:440px;margin:-220px 0 0 -220px;border-radius:50%;pointer-events:none;mix-blend-mode:screen;"
    + "background:radial-gradient(circle,rgba(255,236,190,.26) 0%,rgba(255,220,160,.14) 38%,rgba(255,200,130,.05) 62%,rgba(255,200,130,0) 72%)";
  DIM.after(F); const SP = (t) => { const [cx, cy, cs] = CAM_AT(t); return { x: 960 + (Qp[0] - cx) * cs, y: 540 + (Qp[1] - cy) * cs }; };
  gsap.set(F, { autoAlpha: 0, ...SP(t0) });
  tl.fromTo(F, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out", immediateRender: false }, t0);
  for (let k = 1; k <= 8; k++) { const a = t0 + (t1 - t0) * (k - 1) / 8, b = t0 + (t1 - t0) * k / 8; tl.fromTo(F, SP(a), { ...SP(b), duration: b - a, ease: "none", immediateRender: false }, a); }
  tl.to(F, { autoAlpha: 0, duration: 0.8 }, t1 - 0.8); }
// Rosser's boxes edge forward under the card (they keep Custer's three regiments busy in m2c)
Object.entries(RO).forEach(([id, p], i) => B.move(id, T_ARMY + 1.0 + i * 0.3, 3.0, p[0] + 14, p[1] - 10));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
}
