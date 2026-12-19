// M1A (m1-1), Jeb Stuart #25, MOVE 1 THE RIDE: McClellan's plan before Richmond, June 1862. Style W borrow look (LOCK v2 = r22), content only.
// No gunfire in this scene (no smoke preset; BW.gl not called).
// Build (from stuart/): python3 kit/build_scene.py m1a rich m1-1 m1-1 --borrow
// Map `rich` (z14, 7.57 m / map px). Map px: Richmond 583,1196 (baked name SW 412-538 x 1210-1233; town 482-689 x 1089-1302); Mechanicsville 1304,237;
//   Beaver Dam Creek 1442,318; Ellerson's Mill 1539,346; Gaines' Mill 2123,479; Fair Oaks 1989,1321; Seven Pines 2107,1463; the Chickahominy runs
//   913,20 -> 1301,404 -> 1743,634 -> 2313,945 -> 2896,1199; the Richmond & York River RR (baked "ryr") leaves the east edge at ~2880,1343 for White House.
// FACTS (FACT_NOTES move 1): McClellan astride the Chickahominy, four corps south, Porter's V Corps north near Mechanicsville guarding the RR to
//   White House Landing [V]; siege approach with heavy guns [S].
// Beats (spoken words, voice pauses 2.06-2.45, 6.67-6.92, 10.54-10.73, 14.30-14.93, 15.98-16.32, 19.31-19.95, 23.24-23.71, 24.98-25.20, end 26.41):
//   frame 0: the title card MOVE 1 / THE RIDE alone over the wide map (to the first pause); plaque JUNE 1862 (the hook said "June 1862").
//   "His army stood": the four red corps drop in south of the river; McClellan's banner (named in the first sentence) on his HQ box;
//   "Chickahominy River": the carved name; "most of it south": the four corps pulse; "facing Richmond": the thin blue line in front of the city;
//   "one corps": Porter's box north of the river, tag PORTER on "Fitz John Porter"; "north of it": it pulses; "guarding his railroad": the RR
//   lights up east (a red arrow to the edge), a red supply box rolls in along it; "White House Landing": label at the edge.
//   "edge forward": the corps creep west (dust); "heavy guns": four red gun boxes slide up behind the line; "shell his way into the city": thin red
//   arrows at Richmond, the light on the city. "In other words": the camera comes north, the light on Porter's corps; "Lee could not wait": Lee's
//   banner on the blue line; "a siege he would lose": the red guns pulse; "strike first": a thin blue arrow at the red line; "know where": every red
//   corps pulses in turn (which one?).
{
const P = "m1-1";
const T_HIS = at(P, "His army stood"), T_CHICK = at(P, "Chickahominy River"), T_SOUTH = at(P, "most of it south"), T_FACING = at(P, "facing Richmond"),
  T_ONE = at(P, "one corps under"), T_FJP = at(P, "Fitz John Porter"), T_NORTH = at(P, "north of it"), T_RR = at(P, "guarding his railroad"),
  T_WH = at(P, "White House Landing"), T_EDGE = at(P, "He would edge forward"), T_GUNS = at(P, "heavy guns"), T_SHELL = at(P, "shell his way"),
  T_OW = at(P, "In other words"), T_LEE = at(P, "Lee could not wait"), T_SIEGE = at(P, "a siege he would lose"), T_STRIKE = at(P, "He had to strike first"),
  T_KNOW = at(P, "he had to know where");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
camera([[0, 1500, 820, 0.7], [Math.max(2.3, T_HIS - 0.2), 1500, 820, 0.7], [T_FACING, 1620, 860, 0.8, "power2.inOut"], [T_ONE - 0.1, 1640, 850, 0.8],
  [T_FJP + 0.9, 1560, 520, 1.05, "power2.inOut"], [T_RR, 1570, 530, 1.05], [T_WH + 0.4, 2180, 1050, 0.9, "power2.inOut"], [T_EDGE - 0.2, 2140, 1040, 0.9],
  [T_GUNS + 0.6, 1700, 1080, 0.85, "sine.inOut"], [T_SHELL + 1.4, 1300, 1050, 0.82, "power2.inOut"], [T_OW, 1310, 1040, 0.82],
  [T_OW + 1.6, 1520, 700, 0.95, "power2.inOut"], [T_STRIKE, 1530, 710, 0.95], [END, 1560, 760, 0.9, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// title card (alone on the opening sentence), plaque, THE ARMIES
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE RIDE</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: 2.15 });
BW.dateNow("JUNE 1862");
BW.legend(T_FACING + 1.0, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "McClellan's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// "His army stood astride the Chickahominy River, most of it south of the river": four red corps south of the river, facing Richmond (west)
const SC = { s1: [1700, 840], s2: [1770, 1020], s3: [1860, 1200], s4: [1960, 1380] };
Object.entries(SC).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XXX", t: T_HIS + 0.1 + i * 0.12 }));
UNIT("mc", "british", [2330, 1180], "infantry", { ech: "", t: 2.3 });
const MCB = BANNER("mcclellan", "George McClellan", "gb", "mc", 2.45, { side: "ne" });
RIVER("chickahominy", "Chickahominy", T_CHICK + 0.05, { near: [1900, 800], side: "above" });
Object.keys(SC).forEach((id, i) => PULSE(BLK(id), T_SOUTH + 0.2 + i * 0.08, 1.18));
// "facing Richmond": the thin blue line in front of the city
const BL = { b1: [1400, 760], b2: [1440, 960], b3: [1500, 1160], b4: [1560, 1360] };
Object.entries(BL).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_FACING + 0.1 + i * 0.1 }));
// "one corps under Fitz John Porter north of it": Porter's corps behind Beaver Dam Creek
UNIT("por", "british", [1585, 330], "infantry", { ech: "XXX", t: T_ONE + 0.1, name: "PORTER", nameAt: T_FJP + 0.05 });
PULSE(BLK("por"), T_NORTH + 0.15, 1.22);
// "guarding his railroad to the supply base at White House Landing": the RR lights up east, a red arrow to the edge, a supply box rolls in on it
const RYR = GD.bake.rails.find((r) => r.id === "ryr").path;
const RR = RYR.filter((q) => q[0] > 1650 && q[0] < 2860).filter((q, i, a) => i % 4 === 0 || i === a.length - 1);
inkTrace(RR, T_RR + 0.2, T_RR + 3.4, 3.2).setAttribute("stroke", "#bc2528");
arw({ pts: RR.slice(-Math.min(RR.length, 12)), side: "rome", t: T_RR + 0.6, dur: 1.3, width: AW(0.95, 9) });
PLACE_LABEL("White House Landing &#9654;", [2700, 1300], T_WH + 0.05, { dx: -30, dy: -50, size: 26 });
const RRW = RR.slice().reverse().filter((q) => q[0] > 2100);
UNIT("sup", "british", RRW[0], "supply", { ech: "", t: T_WH + 0.2 });
march("sup", RRW, T_WH + 0.5, 4.2, { trail: false, dustSize: 30, dustOp: 0.3 });
// "He would edge forward": the corps creep west (dust)
Object.entries(SC).forEach(([id, p], i) => march(id, [p, [p[0] - 60, p[1] + 4]], T_EDGE + 0.05 + i * 0.1, 1.8, { trail: false, dustSize: 34, dustOp: 0.4 }));
// "bring up his heavy guns": four red gun boxes slide up behind the line
const GN = { g1: [1760, 930], g2: [1850, 1110], g3: [1950, 1290], g4: [1830, 760] };
Object.entries(GN).forEach(([id, p], i) => { const p0 = [p[0] + 180, p[1] + 20]; UNIT(id, "british", p0, "artillery", { ech: "", t: T_GUNS + 0.05 + i * 0.1 });
  march(id, [p0, p], T_GUNS + 0.3 + i * 0.1, 1.6, { trail: false, dustSize: 30, dustOp: 0.4 }); });
// "and shell his way into the city": thin red arrows at Richmond, the light on the city
arw({ pts: [[1580, 1010], [1250, 1080], [900, 1150], [720, 1180]], side: "rome", t: T_SHELL + 0.1, dur: 1.3, width: AW(0.82, 9) });
arw({ pts: [[1650, 1270], [1300, 1260], [950, 1230], [740, 1210]], side: "rome", t: T_SHELL + 0.3, dur: 1.3, width: AW(0.82, 9) });
focus([600, 1190], 160, T_SHELL + 0.5, T_OW - 0.1);
// "In other words": the light on Porter's corps north of the river
focus([1585, 330], 150, T_OW + 0.4, T_STRIKE - 0.2);
PULSE(BLK("por"), T_OW + 0.9, 1.2);
// "Lee could not wait": Lee's banner on the blue line; "a siege he would lose": the red guns pulse
const LEE = BANNER("lee", "Robert E. Lee", "sc", "b1", T_LEE + 0.05, { side: "nw" });
Object.keys(GN).forEach((id, i) => PULSE(BLK(id), T_SIEGE + 0.2 + i * 0.08, 1.2));
// "He had to strike first": a thin blue arrow toward the red line; "and he had to know where": each red corps pulses in turn
arw({ pts: [[1430, 900], [1520, 880], [1600, 860]], side: "carth", t: T_STRIKE + 0.05, dur: 0.9, width: AW(0.95, 10) });
["por", "s1", "s2", "s3", "s4"].forEach((id, i) => PULSE(BLK(id), T_KNOW + 0.05 + i * 0.16, 1.22));
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 26], { show: true });
}
