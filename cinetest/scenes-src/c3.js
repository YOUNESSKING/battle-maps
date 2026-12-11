// C3 (c-4, c-5, c-6): (U3 depth portrait covers "Jeb Stuart had been caught by surprise." in the assembly) -> St. James Church -> U7 chip LATE
//   MORNING -> Gregg's column behind Stuart -> Fleetwood Hill, a single gun -> it fires -> the brigades gallop back and charge, again and again
//   (U7 chip: HOURS OF FIGHTING 1 -> 14) -> U8 one second of silence (picture holds, slow push) -> "Stuart held the hill." (hatching, U9 III fills)
// Build (from cinetest/): bash tools_ct/build_ct.sh c3 c-4 c-6
{
const P4 = "c-4", P5 = "c-5", P6 = "c-6";
const T_SURP = at(P4, "caught by surprise"), T_STOP = at(P4, "He stopped Buford"), T_CH = at(P4, "Saint James Church"), T_THEN = at(P4, "Then, late"),
  T_LATE = at(P4, "late in the morning"), T_SEC = at(P4, "a second Union column"), T_BEH = at(P4, "behind him"), T_FW = at(P4, "On Fleetwood Hill"),
  T_HQ = at(P4, "his headquarters"), T_SINGLE = at(P4, "a single gun");
const T_FIRED = at(P5, "It fired"), T_GAL = at(P5, "Stuart's brigades galloped"), T_CHG = at(P5, "charged up the slope"), T_AGAIN = at(P5, "again and again"),
  T_HOURS = at(P5, "for hours"), E5 = B.T.paras[P5][1];
const T_HELD = at(P6, "Stuart held the hill");
const V0 = T_THEN - 0.5, S1 = Math.ceil((B.T.paras[P4][1] + 0.12) * 30) / 30, S2 = Math.ceil((T_GAL - 0.45) * 30) / 30;
LIVING({ clouds: 0.03, light: "morning", lightK: 0.3 });
RIDGE(0);
camera([[0, 1505, 556, 2.02], [T_STOP - 0.2, 1490, 566, 2.0, "sine.inOut"], [V0 + 0.4, 1484, 570, 2.04, "sine.inOut"], [T_SEC + 0.3, 1560, 760, 1.6, "power2.inOut"],
  [T_FW, 1420, 730, 2.1, "power2.inOut"], [T_SINGLE + 0.2, 1395, 722, 2.45, "power2.inOut"], [S1 + 0.6, 1396, 720, 2.5, "sine.inOut"], [T_GAL + 0.3, 1405, 705, 2.3, "power2.inOut"],
  [T_HOURS, 1405, 706, 2.42, "sine.inOut"], [E5 + 0.3, 1402, 708, 2.5, "sine.inOut"], [T_HELD, 1400, 708, 2.58, "sine.inOut"], [END, 1398, 704, 2.5, "sine.inOut"]]);
BW.time(0, { hands: "04:45", header: "9 JUNE 1863", label: "Dawn" });
{ const pc = BW.O.root.querySelector(".pclock"); if (pc) { let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => NOW0(el)); } }
BW.time(T_LATE + 0.1, { header: "9 JUNE 1863", label: "Late morning" }); SFX("tick", T_LATE + 0.2);
LIGHT("day", T_THEN, 3.0);
// T3 (owner test 2026-12-11): the "BY EVENING" black card covers E5..; the plaque and the light turn to evening under it (silent: no tick)
BW.time(E5 + 0.08, { header: "9 JUNE 1863", label: "Evening" });
LIGHT("afternoon", E5 + 0.08, 0.7, 0.3);
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// frame 0 = c2's end: the camps, Stuart's banner at Fleetwood, Buford's wing in the camps
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" }); NOW0(STU);
const RW = { b1: [1576, 514, "cavalry"], b2: [1712, 498, "cavalry"], bi: [1606, 484, "infantry"] };
Object.entries(RW).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: "X", name: id === "b1" ? "BUFORD" : undefined, nameAt: 0 }));
// "He stopped Buford at Saint James Church": the camps form a line by the church; a carbine volley in the pause after "Church."
const J = { cL: [1402, 568], cH: [1447, 558], cJ: [1492, 546] };
march("cJ", [CAMP.cJ, [1508, 556], J.cJ], T_STOP, 1.3, { trail: false, dustSize: 18, dustOp: 0.4 });
march("cL", [CAMP.cL, J.cL], T_STOP + 0.05, 1.3, { trail: false, dustSize: 18, dustOp: 0.4 });
march("cH", [CAMP.cH, [1350, 650], [1410, 600], J.cH], T_STOP + 0.1, Math.min(2.0, V0 - T_STOP - 0.4), { trail: false, dustSize: 18, dustOp: 0.4 });
const RL = { bi: [1440, 526], b1: [1490, 512], b2: [1540, 500] };
march("b1", [RW.b1.slice(0, 2), [1530, 518], RL.b1], T_STOP, 1.6, { trail: false, dustSize: 18, dustOp: 0.35 });
march("bi", [RW.bi.slice(0, 2), [1500, 520], RL.bi], T_STOP + 0.1, 1.7, { trail: false, dustSize: 16, dustOp: 0.3 });
march("b2", [RW.b2.slice(0, 2), [1604, 488], RL.b2], T_STOP + 0.2, 1.7, { trail: false, dustSize: 16, dustOp: 0.3 });
PLACE_LABEL("St. James Church", [1465, 649], T_CH + 0.05, { dx: 0, dy: 24, size: 24 });
VFRONT([J.cL, J.cH, J.cJ], [1490, 512], V0, { seed: 331, shake: ["bi", "b1"], span: 0.22 });
BW.hit("b1", V0 + 0.4, { from: J.cH, at: RL.b1, loss: 0.08, marks: 2, until: END });
march("hq", [CAMP.hq, [1368, 672], [1365, 640]], T_STOP + 0.3, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 });
// U7: the chip says LATE MORNING (no clock time: the sources give only "late in the morning")
// round 3 (critic): no LATE MORNING twice (the plaque says it); the counter ticks 1 -> 14 over "again and again, for hours" and lands before the card
const HSTEP = (E5 - 0.15 - T_AGAIN) / 13;
const CH = CHIP(T_AGAIN, END + 1, [[T_AGAIN, "HOURS OF FIGHTING", "1"],
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((h, i) => [T_AGAIN + (i + 1) * HSTEP, "HOURS OF FIGHTING", String(h)])]);
SFX("tick", T_AGAIN + 0.02); SFX("tick", E5 - 0.13);
// "a second Union column appeared behind him": Gregg's column up the Kelly's Ford road to the station (from off frame)
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();
const CUM = KR.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - KR[i - 1][0], p[1] - KR[i - 1][1]) : 0), a), []);
const PT = (d) => { for (let i = 1; i < KR.length; i++) if (CUM[i] >= d) { const k = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [KR[i - 1][0] + (KR[i][0] - KR[i - 1][0]) * k, KR[i - 1][1] + (KR[i][1] - KR[i - 1][1]) * k]; } return KR[KR.length - 1].slice(); };
const DOF = (p) => { let b = 0, bd = 1e9; KR.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; b = i; } }); return CUM[b]; };
const SUB = (d0, d1) => [PT(d0), ...KR.filter((p, i) => CUM[i] > d0 && CUM[i] < d1), PT(d1)];
const DH = DOF([1423, 752]), D0 = DOF([1700, 790]), GAP = 46, COL = { g1: 0, g2: 1, gi: 2 };
Object.entries(COL).forEach(([id, k]) => { UNIT(id, "british", PT(D0 - k * GAP), id === "gi" ? "infantry" : "cavalry", { ech: "X", t: T_SEC - 0.2 + k * 0.1 });
  march(id, SUB(D0 - k * GAP, DH - k * GAP), T_SEC + k * 0.1, T_FW - T_SEC, { trail: false, dustSize: 20, dustOp: 0.45, n: 40 }); });
// "On Fleetwood Hill, his headquarters, stood a single gun": label + ring; the gun box + card
PLACE_LABEL("Fleetwood Hill", [1335, 668], T_FW + 0.05, { dx: -150, dy: -30, size: 28, hold: END - T_FW + 1 });
const RG = GRING([1380, 704], T_FW + 0.15, T_SINGLE - 0.3, 92); SFX("hit", T_FW + 0.3);
PULSE(RG.firstElementChild.firstElementChild, T_HQ + 0.2, 1.12);
UNIT("mc", "allies", [1345, 688], "cavalry", { ech: "", t: T_FW + 0.4 });
const GUN = [1405, 712];
UNIT("gn", "allies", GUN, "artillery", { ech: "", t: T_SINGLE - 0.1 });
const CARD = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:12px 48px 16px;background:rgb(14,12,10);border-top:6px solid #c9b48a;box-shadow:0 20px 44px rgba(0,0,0,.6)">
  <div style="font-size:64px;letter-spacing:0.1em;color:#f7f3ea">A SINGLE GUN</div></div>`, "left:0;right:0;top:860px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(CARD, T_SINGLE + 0.1, { from: 1.4, shake: false, sfx: false, until: T_FIRED + 0.6 });
// "It fired what it had.": two shots (end of c-4 pause, then the pause before "Stuart's brigades")
const LINE = { g1: [1345, 795], g2: [1405, 775], gi: [1472, 762] };
const TG1 = PT(DH - GAP), TG2 = LINE.g2;
SFX("fire", S1); SFX("impact", S1 + 0.5);
BW.cannon([GUN[0] + 4, GUN[1] + 6], S1, TG1, { unit: "gn", impact: 0.5, target: TG1, impactOff: [12, 26] });
BW.hit("g2", S1 + 0.55, { from: GUN, at: TG1, loss: 0.06, marks: 1, until: END });
Object.entries(LINE).forEach(([id, p], i) => march(id, [PT(DH - COL[id] * GAP), p], S1 + 0.7 + i * 0.12, 1.2, { trail: false, dustSize: 18, dustOp: 0.35 }));
SFX("fire", S2); SFX("impact", S2 + 0.5);
BW.cannon([GUN[0] + 4, GUN[1] + 6], S2, TG2, { unit: "gn", impact: 0.5, target: TG2, impactOff: [10, 28] });
BW.hit("g1", S2 + 0.55, { from: GUN, at: LINE.g1, loss: 0.06, marks: 1, until: END });
// "Stuart's brigades galloped back and charged up the slope, again and again, for hours"
march("cJ", [J.cJ, [1472, 590], [1450, 624], [1430, 680]], T_GAL, T_CHG - T_GAL + 0.4, { trail: true, dustSize: 24, dustOp: 0.5 });
march("cH", [J.cH, [1420, 592], [1392, 628], [1362, 690]], T_GAL + 0.15, T_CHG - T_GAL + 0.3, { trail: true, dustSize: 24, dustOp: 0.5 });
march("hq", [[1365, 640], [1318, 640]], T_GAL + 0.3, 1.4, { trail: false, dustSize: 16, dustOp: 0.35 });
const UP = { g1: [1352, 748], g2: [1414, 740], gi: [1470, 726] };
Object.entries(UP).forEach(([id, p], i) => march(id, [LINE[id], p], T_GAL + 0.2 + i * 0.1, T_CHG - T_GAL - 0.2, { trail: false, dustSize: 20, dustOp: 0.45 }));
// the charge: blue down onto the red line, red thrown back; then back and forth twice ("again and again"), no shots after E5 (silence, U8)
const CHS = { cJ: [1440, 712], cH: [1366, 722] }, DN = { g1: [1345, 800], g2: [1440, 790], gi: [1500, 776] };
march("cJ", [[1430, 680], CHS.cJ], T_CHG + 0.5, 0.8, { trail: false, dustSize: 26, dustOp: 0.55 });
march("cH", [[1362, 690], CHS.cH], T_CHG + 0.6, 0.8, { trail: false, dustSize: 26, dustOp: 0.55 });
VFRONT([CHS.cH, CHS.cJ], [1410, 760], T_CHG + 1.5, { seed: 362, shake: ["g1", "g2"] });
BW.hit("g1", T_CHG + 1.85, { from: CHS.cH, at: UP.g1, loss: 0.1, marks: 2, shaken: true, until: END });
Object.entries(DN).forEach(([id, p], i) => march(id, [UP[id], p], T_CHG + 2.0 + i * 0.1, 1.1, { trail: false, dustSize: 20, dustOp: 0.4 }));
Object.entries(DN).forEach(([id, p], i) => march(id, [p, UP[id], p], T_AGAIN + 1.0 + i * 0.1, 2.4, { trail: false, dustSize: 18, dustOp: 0.35 }));
march("cJ", [CHS.cJ, [1438, 690], CHS.cJ], T_AGAIN + 1.2, 2.4, { trail: false, dust: false });
// U8: silence (picture holds, only the slow push); "Stuart held the hill.": FORM 1 blue hatching, the light on the hill, U9 tracker III fills
const OUT = { g1: [1430, 820], g2: [1530, 790], gi: [1580, 770] };
Object.entries(OUT).forEach(([id, p], i) => march(id, [DN[id], p], E5 + 0.4 + i * 0.1, 1.2, { trail: false, dustSize: 16, dustOp: 0.3 }));
HATCH([[[1318, 640], [1372, 620], [1448, 640], [1500, 676], [1498, 720], [1440, 735], [1380, 745], [1330, 735], [1306, 700]]], "allies", T_HELD + 0.05);
SFX("hit", T_HELD + 0.2);
focus([1400, 690], 110, T_HELD, END + 0.5);
Object.keys(CHS).forEach((id, i) => PULSE(BLK(id), T_HELD + 0.3 + i * 0.08, 1.15));
tl.to(CH, { autoAlpha: 0, duration: 0.4 }, E5 + 0.2);   // the chip steps out for the reveal + tracker (one thing at a time)
TRACKER(T_HELD + 0.2, END + 1, 3, T_HELD + 0.6, "left:0;right:0;top:40px;");
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.2, wind: [34, -25] }) });
}
