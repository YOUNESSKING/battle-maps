// M2D (m2-5), Wayne #24, MOVE 2 THE CHARGE: the withdrawal over the causeway at dusk, the losses (2 guns), Yorktown, method card 2. Style W borrow look
// (LOCK v2 = r22), content only (no gunfire: no BW.gl). Build (from wayne/): python3 kit/build_scene.py m2d green m2-5 m2-5 --borrow
// Map `green` (z14). Map px: the causeway = baked road "cause" (Green Spring 880,364 -> 1122,795); Williamsburg 2075,170 (name box 1909-2065 x 147-171);
//   Yorktown is off the map to the east (a "Yorktown" arrow label at the east edge, no place pin).
// FACTS (FACT_NOTES move 2): Wayne pulled back over the causeway, Lafayette's light infantry covering; sunset, Cornwallis did not pursue; Americans
//   ~140 killed, wounded and missing + 2 guns (horses shot); British ~75; Wayne: "prudent, tho' daring"; another officer blamed his impetuosity; that
//   army was trapped at Yorktown a few months later (Oct 1781).
// ARCHIVE (coordinator): archive_inserts.json covers "Wayne called it" .. "blamed his impetuosity." (~5 s, Wayne's portrait): the map stays calm
//   there and the "PRUDENT, THO' DARING" quote card is dropped (the archive shot carries the line).
// Frame 0 = m2c's last frame (camera 1126,722 x2.33): the halted blue front + 3 guns, the red line + Cornwallis's banner, Wayne's banner.
// Beats (spoken words):
//   "Then he pulled his men back": the blue boxes march back north-west over the causeway in a column (dust), one gun with them, two guns stay;
//   "Lafayette's light infantry": two blue boxes at the causeway's north end, either side of it, "covered them": they pulse; "The sun was going down":
//   dusk light; "Cornwallis did not follow": the red line comes up to the old blue ground and halts (pulse); "The Americans lost": the ledger (THE ARMIES
//   steps out) with each number on its words; "two guns": the two guns left behind go grey; archive window (calm map); "But his men were alive": the
//   blue boxes at Green Spring pulse; "trapped at Yorktown": the camera pulls wide, a red arrow + "Yorktown" at the east edge; "That was the second
//   part": method card 2 (lines 1 + 2), line 2 on "attack the trap"; "His hardest fight was still ten years ahead": calm, THE ARMIES back, slow drift.
{
const P = "m2-5";
const T_PULL = at(P, "Then he pulled"), T_OVER = at(P, "over the causeway"), T_LI = at(P, "Lafayette's light infantry"), T_COV = at(P, "covered them"),
  T_SUN = at(P, "The sun was going down"), T_NOT = at(P, "Cornwallis did not follow"), T_AL = at(P, "The Americans lost"), T_140 = at(P, "a hundred and forty"),
  T_2G = at(P, "two guns"), T_BL = at(P, "The British lost"), T_75 = at(P, "seventy-five"), T_CALL = at(P, "Wayne called it"), T_ALIVE = at(P, "But his men were alive"),
  T_FEW = at(P, "a few months later"), T_YT = at(P, "trapped at Yorktown"), T_SECOND = at(P, "That was the second part"), T_ATT = at(P, "attack the trap"),
  T_HARD = at(P, "His hardest fight"), T_TEN = at(P, "ten years ahead");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.35 });
camera([[0, 1126, 722, 2.33], [T_PULL + 0.4, 1126, 722, 2.33], [T_COV + 1.5, 1010, 590, 1.75, "power2.inOut"], [T_AL, 1005, 590, 1.75],
  [T_ALIVE, 990, 560, 1.8, "sine.inOut"], [T_YT + 1.0, 1745, 700, 0.9, "power2.inOut"], [T_HARD, 1735, 700, 0.9, "sine.inOut"], [END, 1560, 700, 0.95, "sine.inOut"]]);
// r1: the cliffhanger drifts slowly west (no static hold); Wayne's banner stays clear of the plaque
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("6 JULY 1781");
const ARMIES = [{ name: "Americans", sub: "Wayne's 800", color: "#2c57b7" }, { name: "British", sub: "Cornwallis's army", color: "#bc2528" }];
BW.legend(0, T_AL - 0.3, ARMIES);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
const T_MC1 = Math.max(T_ATT + 3.5, 39.6);   // r1: method card held >= 3 s after "attack the trap" (film ~473.6)
BW.legend(T_MC1 + 0.5, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2c ends)
const NRM = [0.6, 0.8], GAP = 60;   // r1: = m2c (the blue front + guns 24 map px further back, the halt ~80-90 screen px off the red line)
const BK = (o) => Object.fromEntries(Object.entries(o).map(([k, p]) => [k, [p[0] - 14.4, p[1] - 19.2]]));
const BL = BK({ a1: [1018, 754], a2: [1054, 727], p1: [1090, 700], p2: [1126, 673], p3: [1162, 646] });
const RL = Object.fromEntries(Object.entries({ rg: [1069, 822], r1: [1105, 795], r3: [1141, 768], r2: [1177, 741], r4: [1213, 714], r6: [1249, 687] })
  .map(([id, p]) => [id, [p[0] - 4, p[1] - 6]]));
const BF = Object.fromEntries(Object.entries(BL).map(([id, p], i) => { const r = Object.values(RL)[i];
  const d = (r[0] - p[0]) * NRM[0] + (r[1] - p[1]) * NRM[1] - GAP; return [id, [p[0] + NRM[0] * d, p[1] + NRM[1] * d]]; }));
Object.entries(BF).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: id[0] === "a" ? "" : "II" }));
const GN = BK({ g1: [1066, 662], g2: [1102, 636], g3: [1138, 609] });
Object.entries(GN).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
const WY = BANNER("wayne", "Anthony Wayne", "us", "a1", 0, { side: "west" });
Object.entries(RL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: id === "rg" ? "" : "II" }));
UNIT("r5", "british", [1292, 762], "infantry", { ech: "II" });
const COR = BANNER("cornwallis", "Lord Cornwallis", "gb", "r1", 0, { side: "se" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "Then he pulled his men back over the causeway": a column up the causeway (one gun with it); "Lafayette's light infantry covered them"
const CW = GD.bake.roads.find((r) => r.id === "cause").paths[0].slice().reverse();   // Green Spring -> the south end
const UP = CW.filter((q, i) => q[1] < 660 && q[1] > 470 && i % 6 === 0).reverse();     // south -> north
const FIN = { g3: [962, 432], p3: [1012, 470], p2: [902, 404], p1: [946, 372], a2: [858, 440], a1: [894, 476] };
["g3", "p3", "p2", "p1", "a2", "a1"].forEach((id, i) => { const p0 = id[0] === "g" ? GN[id] : BF[id];
  march(id, [p0, [1080, 668], ...UP, FIN[id]], T_PULL + 0.15 + i * 0.75, 6.2, { trail: false, dustSize: 18, dustOp: 0.45, n: 40 }); });
const LI = { li1: [918, 532], li2: [1002, 508] };
Object.entries(LI).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "", t: T_LI - 0.1 + i * 0.12 }));
["li1", "li2"].forEach((id, i) => PULSE(BLK(id), T_COV + 0.1 + i * 0.1, 1.25));
PLACE_LABEL("Lafayette's light infantry", [960, 520], T_LI + 0.2, { dx: 0, dy: 34, size: 20, hold: 3.2 });
// "The sun was going down": dusk; "Cornwallis did not follow": the red line comes up to the old blue ground and halts
LIGHT("dusk", T_SUN + 0.05, 3.0, 0.45);
BW.time(T_SUN + 0.1, { header: "6 JULY 1781", label: "Sunset" }); SFX("tick", T_SUN + 0.2);
Object.entries(RL).forEach(([id, p], i) => march(id, [p, [p[0] - 18, p[1] - 24]], T_PULL + 1.0 + i * 0.15, T_NOT - T_PULL - 1.6, { trail: false, dustSize: 14, dustOp: 0.3 }));
Object.keys(RL).forEach((id, i) => PULSE(BLK(id), T_NOT + 0.2 + i * 0.06, 1.12));
inkTrace([[RL.rg[0] - 40, RL.rg[1] - 54], [RL.r6[0] - 40, RL.r6[1] - 54]], T_NOT + 0.3, T_NOT + 2.6, 3.0).setAttribute("stroke", "#bc2528");
// the ledger (THE ARMIES steps out), each number on its words; "two guns whose horses had been shot": the two guns left behind go grey
BW.O.ledger.show(T_AL - 0.05, { title: "GREEN SPRING", sub: "killed, wounded and missing" });
BW.rowParts("blue", [["Americans: ", T_AL + 0.1], ["about 140", T_140 + 0.05], [" · 2 guns", T_2G + 0.05]]);
BW.rowParts("red", [["British: ", T_BL + 0.1], ["about 75", T_75 + 0.05]]);
BW.O.ledger.hide(T_CALL - 0.3);
["g1", "g2"].forEach((id, i) => { PULSE(BLK(id), T_2G + 0.05 + i * 0.1, 1.2); BW.captured(id, T_2G + 0.3 + i * 0.12); });
// archive window (T_CALL .. ~T_ALIVE): the map stays calm. "But his men were alive": the blue boxes at Green Spring pulse
["a1", "a2", "p1", "p2", "p3", "g3", "li1", "li2"].forEach((id, i) => PULSE(BLK(id), T_ALIVE + 0.2 + i * 0.06, 1.15));
PULSE(WY.firstElementChild, T_ALIVE + 0.3, 1.12);
// "that same British army was trapped at Yorktown": the camera pulls wide; a red arrow off the east edge + "Yorktown"
arw({ pts: [[1300, 780], [1700, 600], [2100, 360], [2760, 280]], side: "rome", t: T_YT - 0.3, dur: 1.4, width: AW(0.8, 8) });
PLACE_LABEL("Yorktown &#9654;", [2700, 300], T_YT + 0.3, { dx: -60, dy: 30, size: 30, hold: 1.5 });
Object.keys(RL).forEach((id, i) => PULSE(BLK(id), T_YT + 0.4 + i * 0.05, 1.2));
hideU(["g1", "g2", "rg", "r5", "r4"], T_YT - 0.6);   // the wide shot: fewer boxes (no pile-up at s 0.9)
// method card 2 (lines 1 + 2), line 2 on "attack the trap"
GG.METHOD = ["PLAN EVERY STEP", "ATTACK THE TRAP", "TRAIN FIRST"]; GG.METHOD_TITLE = "THE WAYNE METHOD";
// r1: m1e's pattern: line 1 lit with the card, slot 2 a dim placeholder (as slot 3) until line 2 lands on its words; the card sits in the lower
//   third (clear of the Cornwallis banner and the Yorktown arrow) and holds >= 3 s after "attack the trap"
const MC = GG.method(2, T_SECOND + 0.25, T_MC1, [T_SECOND + 0.45, T_ATT + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "650px"; MC.style.left = "400px";   // lower third, right of centre: clear of the Cornwallis banner and the Yorktown arrow
{ const R2 = MC.querySelectorAll(".row.lit")[1], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">2</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R2.offsetLeft}px;top:${R2.offsetTop}px`;
  R2.parentNode.insertBefore(PH, R2); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, T_ATT + 0.05); }
// the cliffhanger: calm; Wayne's banner pulses once
PULSE(WY.firstElementChild, T_TEN + 0.2, 1.12);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 20, 26, 30, 34, 40, 44], { show: true });
}
