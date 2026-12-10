// M3B (m3-3), Wayne #24, MOVE 3 THE FALLEN TIMBERS: the Legion of the United States: Legionville, the forts north of the Ohio, Fort Recovery (1794).
// Style W borrow look (LOCK v2 = r22), content only (no gunfire: no BW.gl). Respectful framing: the Confederacy's boxes = an army like any other.
// Build (from wayne/): python3 kit/build_scene.py m3b east m3-3 m3-3 --borrow
// Map `east` (z8). Map px: Legionville 1182,650 (sits on the corner of the baked "Pittsburgh" name box 916-1192 x 655-706: the Legion is staged NORTH of
//   it, y <= 615, its label above); Fort Washington 402,1011 (river); Fort Hamilton ~398,930; Fort Jefferson 375,792; Fort Greene Ville 379,774; Fort
//   Recovery = St. Clair's field 352,700.
// FACTS (FACT_NOTES move 3): 1792-94 Wayne built the Legion of the United States (infantry, riflemen, dragoons, artillery in four sub-legions); winter
//   1792-93 drilling at Legionville on the Ohio below Pittsburgh; then a line of forts north from Fort Washington, Fort Recovery built on St. Clair's
//   battlefield; 30 June-1 July 1794 more than a thousand warriors attacked Fort Recovery and were driven off; Little Turtle is said to have called
//   Wayne "the chief who never sleeps" (tradition: the card says "is said to" in the words, the quote card carries no source claim beyond that).
// Frame 0 = m3a's last frame (camera 1205,705 x0.81): the red boxes along the Ohio, the British flag pins at Detroit + the Maumee, Washington's banner.
// Beats (spoken words):
//   0.3: Wayne's banner (his name ended m3a) on a blue HQ box north of Pittsburgh; the camera comes in; "two years": plaque 1792; "the Legion of the United
//   States": the Legion drops in as four groups (3 infantry, riflemen, dragoons = cavalry, a kit gun box); "Legionville": label; "marksmanship" /
//   "bayonet": the infantry pulse; "a whole winter": plaque 1793; "Then he moved north slowly": the Legion moves down the Ohio and north (blue arrow);
//   "a fort at every stage": blue fort pins one by one north of Fort Washington; "on the very field of St. Clair's defeat": focus; "Fort Recovery":
//   label; "seventeen ninety-four": plaque 1794; "more than a thousand warriors attacked it": red boxes close on Fort Recovery, "were driven off":
//   they are hit and fall back north; "Little Turtle": a name tag on one red box; "a chief who never sleeps": the lower-third quote card.
{
const P = "m3-3";
const T_TWO = at(P, "two years"), T_LEG = at(P, "the Legion of the United States"), T_CAMP = at(P, "At a camp on the Ohio"), T_LV = at(P, "Legionville"),
  T_MARK = at(P, "marksmanship"), T_BAY = at(P, "bayonet"), T_WINT = at(P, "through a whole winter"), T_NORTH = at(P, "Then he moved north"),
  T_FORT = at(P, "a fort at every stage"), T_FIELD = at(P, "on the very field"), T_FR = at(P, "Fort Recovery"), T_SUM = at(P, "In the summer"),
  T_94 = at(P, "seventeen ninety-four"), T_THOU = at(P, "more than a thousand warriors"), T_ATT = at(P, "attacked it"), T_DRIV = at(P, "were driven off"),
  T_LT = at(P, "Little Turtle"), T_CHIEF = at(P, "a chief who never sleeps");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
// polish r3 (critic A 7): the fort-line shot is framed ~40 map px further north so the Maumee flag pin (555,440) stays inside the top edge
camera([[0, 1205, 705, 0.81], [0.4, 1205, 705, 0.81], [T_TWO + 1.2, 1135, 600, 1.4, "power2.inOut"], [T_NORTH, 1130, 605, 1.42],
  [T_FORT + 0.6, 720, 770, 1.35, "power2.inOut"], [T_FIELD + 0.4, 712, 770, 1.38], [T_SUM + 1.0, 580, 750, 1.75, "power2.inOut"], [END, 575, 752, 1.78]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("4 NOVEMBER 1791");
BW.date("1792", T_TWO + 0.1); SFX("tick", T_TWO + 0.2);
BW.date("1793", T_WINT + 0.1); SFX("tick", T_WINT + 0.2);
BW.date("1794", T_94 + 0.1); SFX("tick", T_94 + 0.2);
const ARMIES = [{ name: "United States", sub: "Wayne's Legion", color: "#2c57b7" }, { name: "Western Confederacy", sub: "Shawnee · Miami · Lenape · allies", color: "#bc2528" }];
BW.legend(0, T_TWO + 0.6, [{ name: "United States", sub: "St. Clair's army", color: "#2c57b7" }, ARMIES[1]]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
BW.legend(T_LV + 0.6, T_CHIEF - 0.3, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m3a ends): the red boxes along the Ohio, the British flags, Washington's banner (they leave as the story moves on)
const BORDER = [[300, 985], [455, 1010], [610, 1040], [760, 1050], [880, 985], [990, 880]];
BORDER.forEach((p, i) => UNIT("w" + i, "british", p, "infantry", { ech: "" }));
hideU(BORDER.map((p, i) => "w" + i), T_TWO);
const DET = [545, 305], MAU = [555, 440];
SIDEFLAG("gb", DET, 0, T_FIELD + 0.2); SIDEFLAG("gb", MAU, 0, T_FIELD + 0.2);   // polish r3 (critic A 7): they leave before the close Fort Recovery shot (the Maumee pin would clip the top edge); m3c shows Fort Miamis again on its word
const WAS = BANNER("washington", "George Washington", "us", [2106, 800], 0, { side: [-230, 0], until: 1.2 });
// ---------------------------------------------------------------------------------------------------------------------------------
// Wayne's banner on the HQ box north of Pittsburgh; "the Legion of the United States": four groups drop in around Legionville
const LV0 = { wy: [1170, 598], i1: [1090, 634], i2: [1150, 636], i3: [1030, 640], rf: [1060, 598], dr: [1095, 590], ar: [1000, 612] };   // final polish (critic A r3 #2): on the Ohio bank at Legionville (1182,650), not ~60 km north
UNIT("wy", "allies", LV0.wy, "cavalry", { ech: "", t: 0.3 });
const WY = BANNER("wayne", "Anthony Wayne", "us", "wy", 0.45, { side: "east" });
const TYPE = { i1: "infantry", i2: "infantry", i3: "infantry", rf: "infantry", dr: "cavalry", ar: "artillery" };
const GRP = [["i1", "i2", "i3"], ["rf"], ["dr"], ["ar"]];
GRP.forEach((g, k) => g.forEach((id, j) => UNIT(id, "allies", LV0[id], TYPE[id], { ech: TYPE[id] === "infantry" && id !== "rf" ? "X" : "", t: T_LEG + 0.1 + k * 0.35 + j * 0.08 })));
PLACE_LABEL("Legionville", [1182, 650], T_LV + 0.05, { dx: -330, dy: -150, size: 26 });
["i1", "i2", "i3", "rf"].forEach((id, i) => PULSE(BLK(id), T_MARK + 0.1 + i * 0.08, 1.2));
["i1", "i2", "i3"].forEach((id, i) => PULSE(BLK(id), T_BAY + 0.1 + i * 0.08, 1.25));
// "Then he moved north slowly": down the Ohio to Fort Washington (blue arrow), then north up the line of forts
const OH = GD.rivers.ohio, OHS = OH.filter((q, i) => i % 3 === 0 && q[0] < 1140);
arw({ pts: [[1120, 640], ...OHS.slice(0, OHS.length - 1).map((q) => [q[0], q[1] - 30]), [420, 990]], side: "carth", t: T_NORTH + 0.1, dur: 2.0, width: AW(1.0, 8), until: T_FORT + 2.2 });
const NFORT = [[398, 930], [372, 812], [386, 768], [352, 700]];
const LEGF = { i1: [424, 838], i2: [474, 852], i3: [432, 898], rf: [504, 886], dr: [486, 940], ar: [524, 838], wy: [462, 790] };
Object.keys(LEGF).forEach((id, i) => { const p0 = LV0[id];
  march(id, [p0, ...OHS.slice(1).map((q) => [q[0] + (i % 3) * 14 - 14, q[1] - 34 - (i % 2) * 18]), [470, 960], LEGF[id]], T_NORTH + 0.3 + i * 0.12, T_FIELD - T_NORTH - 0.4, { trail: false, dustSize: 16, dustOp: 0.4, n: 50 }); });
// "a fort at every stage": blue fort pins one by one (Fort Recovery last, on "Fort Recovery")
const FORTPIN = (p, t) => pinS(GG.pin(`<svg width="30" height="30" viewBox="-15 -15 30 30" style="display:block;overflow:visible"><path d="M-10 -10 H10 V10 H-10 Z M-10 -10 l-4 -4 M10 -10 l4 -4 M10 10 l4 4 M-10 10 l-4 4" fill="#2c57b7" fill-opacity=".35" stroke="#1f3f8f" stroke-width="3" stroke-linejoin="round"/>
  <path d="M-10 -10 H10 V10 H-10 Z" fill="none" stroke="#f3eee2" stroke-width="1.2"/></svg>`, p[0], p[1], { t, pop: true }));
const FP = NFORT.map((p, i) => FORTPIN(p, i < 3 ? T_FORT + 0.1 + i * 0.6 : T_FR + 0.05));
SFX("tick", T_FORT + 0.15); SFX("tick", T_FORT + 0.75); SFX("tick", T_FORT + 1.35);
// "on the very field of St. Clair's defeat, called Fort Recovery": focus, label
focus([352, 700], 70, T_FIELD + 0.1, T_FR + 2.4);
PLACE_LABEL("Fort Recovery", [352, 700], T_FR + 0.05, { dx: -20, dy: -62, size: 26 });
// "more than a thousand warriors attacked it, and were driven off": red boxes close on the fort, are hit, fall back north
const C = [352, 700], RA = [[300, 664], [334, 646], [384, 652], [298, 716]];
const RS = RA.map((p) => [C[0] + (p[0] - C[0]) * 3.0, C[1] + (p[1] - C[1]) * 3.0 - 30]);
RA.forEach((p, i) => { const id = "a" + i; UNIT(id, "british", RS[i], "infantry", { ech: "", t: T_THOU - 0.1 + i * 0.12, name: i === 1 ? "LITTLE TURTLE" : "", nameAt: T_LT + 0.05 });
  march(id, [RS[i], p], T_THOU + 0.3 + i * 0.12, T_DRIV - T_THOU - 0.6, { trail: false, dustSize: 16, dustOp: 0.45 });
  BW.hit(id, T_DRIV - 0.05 + i * 0.08, { from: C, at: p, loss: 0.1, marks: 1, until: END });
  march(id, [p, [RS[i][0] * 0.6 + p[0] * 0.4, RS[i][1] * 0.6 + p[1] * 0.4]], T_DRIV + 0.4 + i * 0.1, 2.4, { trail: false, dustSize: 16, dustOp: 0.45 }); });
PULSE(FP[3].firstElementChild, T_ATT + 0.1, 1.4); PULSE(FP[3].firstElementChild, T_DRIV + 0.2, 1.4);
tl.to(B.units.a1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_LT + 3.6);
["wy", "i1", "rf", "ar"].forEach((id, i) => PULSE(BLK(id), T_DRIV + 0.5 + i * 0.08, 1.15));
// "a chief who never sleeps": the lower-third quote card (tradition: "is said to" is in the words)
// polish r3 (critic B 1): the card lands ON its word (the measured word is ~0.17 s before the proportional at(): film 570.93 = scene 35.86) and
//   holds to the cut; m3c opens on the same card for 1.1 s (scenes-src/m3c.js top), so it reads ~3 s in all
quote("&ldquo;A CHIEF WHO NEVER SLEEPS&rdquo;", "LITTLE TURTLE, BY TRADITION", T_CHIEF - 0.15, null, { col: "#bc2528", size: 46, top: 800, mw: 1100 });
PULSE(WY.firstElementChild, T_CHIEF + 0.3, 1.15);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 37], { show: true });
}
