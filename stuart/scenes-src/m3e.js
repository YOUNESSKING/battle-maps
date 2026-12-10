// M3E (m3-7), Jeb Stuart #25, MOVE 3 THE HILL: Pleasonton pulls back, the ledger, Lee's march hidden, the papers, method card row 3.
// Style W borrow look (LOCK v2 = r22), content only, no gunfire (no smoke preset).
// Build (from stuart/): python3 kit/build_scene.py m3e brandy m3-7 m3-7 --borrow
// Map `brandy` (z13). Map px: Culpeper 706,1009 (baked name); Fleetwood 1365,729; Beverly's Ford 1597,491; Kelly's Ford 1965,980.
// FACTS (FACT_NOTES move 3): ~14 hours of fighting [S]; Pleasonton withdrew without finding Lee's infantry [V NPS]; losses Union 866-907, Confederate
//   433-523 -> "about nine hundred / about five hundred" [H] (ledger shows "about"); the Richmond papers criticised Stuart [V]; the Union cavalry
//   learned it could stand up to him [V paraphrase]. Late afternoon light (no weather).
// Beats (spoken words, scene s):
//   frame 0 = m3d's last frame (Stuart's brigades on the crest, Gregg's line pulling back east). "fourteen hours": plaque Evening; late light.
//   "Pleasonton pulled back across the river": the camera pulls out wide; Buford's wing rides back over Beverly's Ford, Gregg's wing down the
//   Kelly's Ford road (dust) + two thin red arrows; "without ever finding Lee's infantry": the light on the untouched Culpeper boxes (pulse).
//   "The Union lost": the ledger BRANDY STATION (THE ARMIES steps out), "about nine hundred" / "about five hundred" on their words.
//   "Lee's march north stayed hidden": a thin blue arrow north from Culpeper, the infantry pulses. "the Richmond papers mocked Stuart": his banner
//   dips and comes back; "the Union cavalry had learned it could stand up to him": the withdrawing red boxes pulse. "Rule three": method card
//   THE STUART METHOD, row 3 HOLD THE HILL on "hold the hill"; "find the ground that matters": the light on Fleetwood Hill, the crest boxes pulse.
// Voice pauses (scene s): 4.19-4.44, 6.27-6.91, 10.75-11.34, 13.04-13.63, 16.53-16.78, 19.49-20.24, 20.97-21.54, 25.09-.
{
const P = "m3-7";
const T_14 = at(P, "fourteen hours"), T_PULL = at(P, "Pleasonton pulled back"), T_RIVER = at(P, "across the river"), T_WITHOUT = at(P, "without ever finding"),
  T_INF = at(P, "Lee's infantry"), T_LOST = at(P, "The Union lost"), T_900 = at(P, "about nine hundred"), T_STU5 = at(P, "Stuart about five"),
  T_HID = at(P, "stayed hidden"), T_MARCH = at(P, "Lee's march north"), T_BUT = at(P, "But the Richmond"), T_MOCK = at(P, "mocked Stuart"),
  T_LEARN = at(P, "the Union cavalry had learned"), T_STAND = at(P, "stand up to him"), T_RULE = at(P, "Rule three"), T_FIND = at(P, "find the ground"),
  T_HOLD = at(P, "hold the hill");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03, light: "afternoon", lightK: 0.3 });   // F2 r1: cloud shadows halved (critic A 3)
// F2 r1 (critic A 2): Fleetwood Hill as a painted relief ridge (tools/make_fleetwood_ridge.py: the 2e painted-relief manner, NW-lit crest,
//   soft SE shade, no hachures; spine from the GEO line GNIS summit 1314,611 -> Fleetwood Heights Rd 1385,740, set on the crest the units hold)
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const RIDGE = (t = 0, until) => MAPLAYER("assets/media/fleetwood_ridge.png", 1020.5, 308.5, 679, 731, t, until);
RIDGE(0);

LIGHT("dusk", T_14 + 0.2, 6.0, 0.3);
const C0 = [1390, 720, 1.75];   // = m3d's last framing
camera([[0, ...C0], [T_PULL - 0.2, 1385, 722, 1.74], [T_RIVER + 1.0, 1300, 860, 1.3, "power2.inOut"], [T_RULE, 1298, 858, 1.31], [T_FIND + 0.6, 1385, 552, 1.75, "power2.inOut"], [END, 1386, 554, 1.77]]);   // the hill below the method card
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (m3d's "Late morning" at frame 0; "Evening" on "fourteen hours"), THE ARMIES (steps out for the ledger and the method card)
BW.time(0, { header: "9 JUNE 1863", label: "Late morning" }); NOW0(BW.O.root.querySelector(".pdate"));
BW.time(T_14 + 0.3, { header: "9 JUNE 1863", label: "Evening" }); SFX("tick", T_14 + 0.4);
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry, Lee's infantry", color: "#2c57b7" }, { name: "Union", sub: "Pleasonton's cavalry", color: "#bc2528" }];
BW.legend(0, T_LOST - 0.3, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_BUT + 0.3, T_RULE - 0.2, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3d's end
const BL = { cL: [1402, 568], cJ: [1430, 680], cH: [1340, 716], cH2: [1478, 690], hq: [1318, 640], mc: [1298, 690] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: ["hq", "mc"].includes(id) ? "" : "X", name: undefined }));   // F2 r1: the JONES / McCLELLAN tags left in m3d
UNIT("a1", "allies", [1348, 578], "artillery", { ech: "" }); UNIT("a2", "allies", [1546, 562], "artillery", { ech: "" });
UNIT("gn", "allies", [1405, 712], "artillery", { ech: "" });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" });
const HB = BANNER("hampton", "Wade Hampton", "sc", "cH2", 0, { side: "ne", until: T_PULL + 0.4 });
const RB = { bi: [1438, 508, "infantry"], b1: [1490, 494, "cavalry"], b2: [1542, 484, "cavalry"] };
Object.entries(RB).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: "X", name: id === "b1" ? "BUFORD" : undefined, nameAt: 0 }));
const PLB = BANNER("pleasonton", "Alfred Pleasonton", "gb", "b2", 0, { side: "se" });
const RG = { g1: [1430, 820, "cavalry"], g2: [1530, 790, "cavalry"], rg1: [1360, 820, "artillery"], rg2: [1600, 740, "artillery"] };
Object.entries(RG).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: ty === "artillery" ? "" : "X" }));
// (Gregg's banner left in m3c on "Above the station": the hill reads clean)
// Lee's infantry round Culpeper (off frame until the pull-out; untouched all day)
const INF = { i1: [650, 940], i2: [770, 920], i3: [880, 1000], i4: [790, 1075], i5: [660, 1080] };
Object.entries(INF).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
// "Pleasonton pulled back across the river": Buford's wing back over Beverly's Ford, Gregg's wing down the Kelly's Ford road (dust) + arrows
const NB = { bi: [[1438, 508], [1520, 505], [1580, 500], [1610, 486], [1660, 450]], b1: [[1490, 494], [1560, 500], [1600, 490], [1640, 470], [1705, 480]],
  b2: [[1542, 484], [1585, 494], [1625, 480], [1700, 425]] };
Object.entries(NB).forEach(([id, pts], i) => march(id, pts, T_PULL + 0.1 + i * 0.25, 3.6, { trail: false, dustSize: 18, dustOp: 0.4 }));
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0];   // Brandy Station -> Kelly's
const KS = (x0, x1) => KR.filter((p) => p[0] > x0 && p[0] < x1);
march("g1", [[1430, 820], [1520, 760], ...KS(1560, 1760)], T_PULL + 0.2, 4.2, { trail: false, dustSize: 18, dustOp: 0.4 });
march("g2", [[1530, 790], [1590, 760], ...KS(1640, 1860)], T_PULL + 0.3, 4.2, { trail: false, dustSize: 18, dustOp: 0.4 });
march("rg2", [[1600, 740], ...KS(1660, 1700)], T_PULL + 0.2, 2.8, { trail: false, dustSize: 16, dustOp: 0.3 });
march("rg1", [[1360, 820], [1460, 790], [1540, 755], ...KS(1560, 1640)], T_PULL + 0.4, 4.2, { trail: false, dustSize: 16, dustOp: 0.3 });
arw({ pts: [[1560, 520], [1610, 492], [1680, 455], [1740, 420]], side: "rome", t: T_RIVER + 0.1, dur: 1.4, width: AW(1.4, 9) });
arw({ pts: KS(1600, 1960).filter((p, i) => i % 2 === 0), side: "rome", t: T_RIVER + 0.3, dur: 1.8, width: AW(1.4, 9) });
// F2 r1 (critic B): the JONES tag (under the gun box at the wide zoom) and the BUFORD tag (under the ledger) step out as the camera pulls out
tl.to(B.units.b1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_LOST - 0.5);
// "without ever finding Lee's infantry": the light on the untouched Culpeper boxes
focus([765, 1000], 130, T_WITHOUT + 0.1, T_LOST + 0.4);
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_INF + 0.2 + i * 0.08, 1.2));
// the ledger, each number on its words (THE ARMIES stepped out)
BW.O.ledger.show(T_LOST - 0.05, { title: "BRANDY STATION", sub: "9 June 1863 · about 14 hours" });
BW.rowParts("red", [["Union: about 900", T_900 + 0.05]]);
BW.rowParts("blue", [["Stuart: about 500", T_STU5 + 0.1]]);
BW.O.ledger.hide(T_BUT - 0.1);
// "Lee's march north stayed hidden": a thin blue arrow north from Culpeper, the infantry pulses
arw({ pts: [[800, 900], [820, 800], [860, 690], [900, 560]], side: "carth", t: T_MARCH + 0.1, dur: 1.3, width: AW(1.36, 9) });
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_HID + 0.2 + i * 0.08, 1.15));
// "the Richmond papers mocked Stuart": his banner dips and comes back; "the Union cavalry had learned it could stand up to him": red pulses
tl.to(STU.firstElementChild, { rotation: -18, transformOrigin: "50% 100%", duration: 0.4, ease: "power2.in" }, T_MOCK + 0.1);
tl.to(STU.firstElementChild, { rotation: 0, duration: 0.6, ease: "power2.inOut" }, T_MOCK + 1.4);
SFX("hit", T_MOCK + 0.3);
["b1", "b2", "bi", "g1", "g2"].forEach((id, i) => PULSE(BLK(id), T_STAND + 0.1 + i * 0.07, 1.2));
// "Rule three": method card 3, row 3 on "hold the hill"; "find the ground that matters": the light on the hill, the crest boxes pulse
GG.METHOD = ["KEEP GOING", "MASS THE GUNS", "HOLD THE HILL"]; GG.METHOD_TITLE = "THE STUART METHOD";
const MC = GG.method(3, T_RULE + 0.1, null, [T_RULE + 0.3, T_RULE + 0.45, T_HOLD + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "150px";
// F2 r1 (m2f pattern): rows 1 and 2 lit, slot 3 a dim placeholder until "hold the hill", then row 3 lights
{ const R3 = MC.querySelectorAll(".row.lit")[2], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">3</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R3.offsetLeft}px;top:${R3.offsetTop}px;width:${R3.offsetWidth}px;overflow:hidden`;
  R3.parentNode.insertBefore(PH, R3); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, T_HOLD + 0.05); }
focus([1385, 690], 110, T_FIND + 0.1, END + 1);
["cJ", "cH", "cH2", "gn"].forEach((id, i) => PULSE(BLK(id), T_HOLD + 0.3 + i * 0.08, 1.18));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26], { show: true });
}
