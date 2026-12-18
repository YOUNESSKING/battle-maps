// M1G (m1-9), Jeb Stuart #25, MOVE 1 THE RIDE: 26 June 1862, Lee attacks Porter north of the Chickahominy (Jackson from the north); Porter falls back;
// the Seven Days drive McClellan from Richmond; Stuart major general; the cliffhanger. Style W borrow look (LOCK v2 = r22), content only.
// A volley-free push (no smoke preset; BW.gl not called). Build (from stuart/): python3 kit/build_scene.py m1g rich m1-9 m1-9 --borrow
// Map `rich` (z14). Map px: Mechanicsville 1304,237; Beaver Dam Creek line 1449,102 -> 1465,318 -> 1445,466 -> 1563,576; Ellerson's Mill 1539,346;
//   Gaines' Mill 2123,479; Richmond 583,1196 (baked name SW 412-538 x 1210-1233); the James runs off the SW; the Union retreat to the James goes SE.
// FACTS (FACT_NOTES move 1): Lee attacked Porter 26 Jun (Beaver Dam Creek: Porter held, then fell back to Gaines' Mill 27 Jun); Seven Days 25 Jun -
//   1 Jul drove McClellan from Richmond to the James [V]; Jackson's move east was ordered 11 Jun, before the ride ("coming in from the north");
//   Stuart major general 25 Jul 1862, commanding Lee's cavalry [V]. Chancellorsville (May 1863) = "less than a year later" (not named here).
// Beats (pauses 5.03-5.57, 6.71-6.99, 7.81-8.33, 12.77-13.23, 15.30-15.48, 17.87-18.28, 19.66-19.90, 21.54-21.85, end 23.79):
//   frame 0: m1f's method card (row 1 KEEP GOING) held to ~2.4 s over the new map (rich): Porter's corps behind Beaver Dam Creek, the blue attack
//   columns west of it (they start forward at once). "twenty-sixth of June": plaque 26 JUNE 1862; Lee's banner (after the card); "Jackson's men
//   coming in from the north": blue boxes + a thin blue arrow from the top edge, Jackson's banner. "Porter held at first": the blue attack stops at
//   the creek and is hit; "then fell back": Porter's boxes withdraw east toward Gaines' Mill (dust, red arrows). "In seven days of battles": the
//   camera pulls out; "driven away from Richmond": the whole red army slides south-east toward the James (arrows), the light on Richmond (calm).
//   "Stuart was made a major general": Stuart's cavalry box + banner on the north flank, caption MAJOR GENERAL; "all of Lee's cavalry": three more
//   blue cavalry boxes join him. "less than a year later": plaque 1863, dusk; "win a battle on foot": his banner pulses; "an army that was not
//   his": the blue infantry pulses.
{
const P = "m1-9";
const T_LEE = at(P, "Lee attacked Porter"), T_26 = at(P, "twenty-sixth of June"), T_JACK = at(P, "with Jackson's men"), T_NORTH = at(P, "from the north"),
  T_HELD = at(P, "Porter held at first"), T_FELL = at(P, "then fell back"), T_SEVEN = at(P, "In seven days of battles"), T_DRIVEN = at(P, "was driven away"),
  T_STU = at(P, "Stuart was made"), T_MAJ = at(P, "a major general"), T_ALL = at(P, "all of Lee's cavalry"), T_YEAR = at(P, "But less than a year later"),
  T_FOOT = at(P, "win a battle on foot"), T_NOT = at(P, "an army that was not his");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
LIGHT("dusk", T_YEAR + 0.1, 3.0, 0.4);
camera([[0, 1520, 420, 1.3], [T_JACK, 1530, 415, 1.3], [T_HELD + 0.4, 1600, 430, 1.25, "sine.inOut"], [T_SEVEN, 1660, 470, 1.2, "sine.inOut"],
  [T_DRIVEN + 1.2, 1440, 810, 0.667, "power2.inOut"], [T_STU - 0.2, 1440, 810, 0.667], [T_STU + 1.4, 1500, 600, 0.85, "power2.inOut"],
  [T_YEAR, 1505, 610, 0.86], [END, 1560, 660, 0.9, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0, x: 0 }); };
// m1f's method card held over the cut (on screen at frame 0, row 1 lit), out at ~2.4 s
GG.METHOD = ["KEEP GOING", "MASS THE GUNS", "HOLD THE HILL"]; GG.METHOD_TITLE = "THE STUART METHOD";
{ const MC = GG.method(1, 0, 2.4, [0]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
  NOW0(MC); MC.querySelectorAll(".row.lit").forEach(NOW0); }
BW.dateNow("15 JUNE 1862");
BW.date("26 JUNE 1862", T_26 + 0.05); SFX("tick", T_26 + 0.15);
BW.date("1863", T_YEAR + 0.05); SFX("tick", T_YEAR + 0.15);
BW.legend(2.6, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Porter's corps behind Beaver Dam Creek (three boxes + a gun), the blue attack columns west of it; the Union army south of the river
const PO = { p1: [1525, 215], p2: [1530, 330], p3: [1580, 445] };
Object.entries(PO).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
UNIT("pg", "british", [1600, 270], "artillery", { ech: "" });
const SC = { s1: [1640, 844], s2: [1710, 1024], s3: [1800, 1204], s4: [1900, 1384] };
Object.entries(SC).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
const BL = { b1: [1400, 760], b2: [1440, 960], b3: [1500, 1160], b4: [1560, 1360] };
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const AT = { a1: [1250, 190], a2: [1270, 320], a3: [1320, 440] };
Object.entries(AT).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
// "Lee attacked Porter": the attack columns advance to the creek (dust); Lee's banner after the card
const AS = { a1: [1395, 196], a2: [1405, 318], a3: [1415, 440] };
Object.entries(AT).forEach(([id, p], i) => march(id, [p, AS[id]], 0.3 + i * 0.2, T_HELD - 0.6, { trail: true, dustSize: 24, dustOp: 0.45 }));
const LEE = BANNER("lee", "Robert E. Lee", "sc", "a2", 2.6, { side: "west" });
// "with Jackson's men coming in from the north": blue boxes + a thin blue arrow from the top edge; Jackson's banner
arw({ pts: [[1820, 0], [1800, 90], [1760, 170]], side: "carth", t: T_JACK + 0.05, dur: 1.2, width: AW(1.3, 10) });
const JK = { j1: [1790, 40], j2: [1870, 60] };
Object.entries(JK).forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_JACK + 0.2 + i * 0.15 });
  march(id, [p, [p[0] - 30, p[1] + 110]], T_NORTH + 0.1 + i * 0.1, 2.6, { trail: false, dustSize: 24, dustOp: 0.45 }); });
const JB = BANNER("jackson", "Stonewall Jackson", "sc", "j2", T_JACK + 0.4, { side: "ne", until: T_STU });
// "Porter held at first": the attack stops at the creek and is hit (it recoils a little)
Object.entries(AS).forEach(([id, p], i) => BW.hit(id, T_HELD + 0.05 + i * 0.12, { from: PO["p" + (i + 1)], at: p, loss: 0.06, marks: 1, until: T_SEVEN }));
Object.entries(AS).forEach(([id, p], i) => B.move(id, T_HELD + 0.4 + i * 0.1, 0.9, p[0] - 22, p[1]));
PULSE(BLK("p2"), T_HELD + 0.1, 1.18);
// "then fell back": Porter's boxes withdraw east toward Gaines' Mill (dust, red arrows)
const PF = { p1: [1930, 380], p2: [1990, 470], p3: [2060, 560], pg: [1900, 470] };
Object.entries(PF).forEach(([id, p], i) => march(id, [id === "pg" ? [1600, 270] : PO[id], p], T_FELL + 0.05 + i * 0.1, 2.4, { trail: false, dustSize: 26, dustOp: 0.45 }));
arw({ pts: [[1600, 330], [1760, 380], [1900, 440]], side: "rome", t: T_FELL + 0.2, dur: 1.2, width: AW(1.25, 9) });
Object.entries(AS).forEach(([id, p], i) => march(id, [[p[0] - 22, p[1]], [p[0] + 110, p[1] + 30]], T_FELL + 0.5 + i * 0.1, 2.2, { trail: false, dustSize: 24, dustOp: 0.4 }));
// "In seven days of battles, McClellan's army was driven away from Richmond": the whole red army slides south-east toward the James
const SE = { p1: [2380, 900], p2: [2450, 1010], p3: [2520, 1120], pg: [2310, 1000], s1: [2200, 1180], s2: [2300, 1330], s3: [2420, 1460], s4: [2580, 1560] };
Object.entries(SE).forEach(([id, p], i) => { const p0 = PF[id] || SC[id]; march(id, [p0, p], T_SEVEN + 0.1 + i * 0.12, T_STU - T_SEVEN - 0.6, { trail: false, dustSize: 40, dustOp: 0.35 }); });
arw({ pts: [[1900, 1000], [2150, 1220], [2420, 1440], [2640, 1580]], side: "rome", t: T_DRIVEN + 0.1, dur: 1.6, width: AW(0.7, 9) });
arw({ pts: [[2200, 700], [2380, 900], [2560, 1120], [2760, 1340]], side: "rome", t: T_DRIVEN + 0.3, dur: 1.6, width: AW(0.7, 9) });
const BF = { b1: [1760, 820], b2: [1820, 1000], b3: [1900, 1180], b4: [1980, 1360] };
Object.entries(BF).forEach(([id, p], i) => march(id, [BL[id], p], T_DRIVEN + 0.2 + i * 0.12, 3.2, { trail: false, dustSize: 40, dustOp: 0.3 }));
focus([590, 1190], 170, T_DRIVEN + 1.0, T_STU + 0.6);
// "Stuart was made a major general, in command of all of Lee's cavalry": his box + banner on the north flank; caption; three more cavalry boxes join
UNIT("st", "allies", [1720, 330], "cavalry", { ech: "", t: T_STU + 0.05 });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "st", T_STU + 0.25, { side: "ne" });
B.caption("MAJOR GENERAL", T_MAJ + 0.1, T_YEAR - 0.3);
const CV = { k1: [1640, 410], k2: [1800, 410], k3: [1720, 500] };
Object.entries(CV).forEach(([id, p], i) => { const p0 = [p[0] - 120 + i * 60, p[1] + 160]; UNIT(id, "allies", p0, "cavalry", { ech: "X", t: T_ALL + 0.05 + i * 0.12 });
  march(id, [p0, p], T_ALL + 0.3 + i * 0.12, 1.6, { trail: false, dustSize: 30, dustOp: 0.4 }); });
// "But less than a year later": plaque 1863, dusk; "win a battle on foot": his banner pulses; "an army that was not his": the blue infantry pulses
PULSE(STU.firstElementChild, T_FOOT + 0.3, 1.14);
["b1", "b2", "b3", "b4", "a1", "a2", "a3"].forEach((id, i) => PULSE(BLK(id), T_NOT + 0.1 + i * 0.07, 1.15));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22], { show: true });
}
