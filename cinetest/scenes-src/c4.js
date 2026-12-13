// C4 (c-7, c-8): (U2 headline card covers "The Richmond papers mocked him anyway." in the assembly) -> the map pulls out wide, the Union wings
//   ride back over the fords, the hill held (hatching) -> "his own adjutant": McClellan's box on the hill pulses (tag) -> (U4 the quote page covers
//   c-8 in the assembly; the map underneath keeps breathing). Late-afternoon light.
// Build (from cinetest/): bash tools_ct/build_ct.sh c4 c-7 c-8
{
const P7 = "c-7";
const T_BUT = at(P7, "But his own adjutant"), T_ADJ = at(P7, "adjutant"), T_WROTE = at(P7, "later wrote"), T_DAY = at(P7, "what that day");
LIVING({ clouds: 0.03, light: "afternoon", lightK: 0.3 });
RIDGE(0);
camera([[0, 1400, 712, 2.4], [2.6, 1420, 700, 1.7, "power2.inOut"], [T_BUT, 1440, 690, 1.45, "sine.inOut"], [T_ADJ + 0.3, 1400, 700, 1.9, "power2.inOut"], [END, 1396, 702, 2.05, "sine.inOut"]]);
BW.time(0, { header: "9 JUNE 1863", label: "Evening" }); NOW0(BW.O.root.querySelector(".pdate"));
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
HATCH([[[1318, 640], [1372, 620], [1448, 640], [1500, 676], [1498, 720], [1440, 735], [1380, 745], [1330, 735], [1306, 700]]], "allies", 0);
PLACE_LABEL("Fleetwood Hill", [1335, 668], 0, { dx: -150, dy: -30, size: 28, hold: 1e3 });
const BL = { cJ: [1440, 712], cH: [1366, 722], cL: [1402, 620], hq: [1318, 640] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
UNIT("gn", "allies", [1405, 712], "artillery", { ech: "" });
UNIT("mc", "allies", [1345, 688], "cavalry", { ech: "", name: "H. B. McCLELLAN", nameAt: T_ADJ + 0.05 });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" }); NOW0(STU);
// the Union wings ride back east and north over the fords (dust)
const RD = { g1: [[1430, 820], [1560, 840], [1700, 880]], g2: [[1530, 790], [1660, 820], [1800, 860]], gi: [[1580, 770], [1700, 800], [1840, 840]],
  b1: [[1490, 512], [1560, 500], [1600, 488], [1660, 460]], b2: [[1540, 500], [1610, 486], [1700, 470]], bi: [[1440, 526], [1520, 510], [1620, 470]] };
Object.entries(RD).forEach(([id, pts], i) => { UNIT(id, "british", pts[0], id.endsWith("i") ? "infantry" : "cavalry", { ech: "X" });
  march(id, pts, 0.8 + i * 0.15, 4.5, { trail: false, dustSize: 18, dustOp: 0.35 }); });
arw({ pts: [[1520, 815], [1640, 835], [1760, 870]], side: "rome", t: 3.0, dur: 1.2, width: AW(1.6, 9) });
arw({ pts: [[1500, 505], [1580, 492], [1660, 462]], side: "rome", t: 3.2, dur: 1.2, width: AW(1.6, 9) });
PULSE(BLK("mc"), T_ADJ + 0.2, 1.3);
focus([1345, 688], 50, T_ADJ, T_DAY + 1.5);
}
