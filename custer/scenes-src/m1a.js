// M1A (m1-1, m1-2), Custer #23, MOVE 1 THE COUNTERCHARGE: the Confederate plan for 3 July 1863 and East Cavalry Field before the fight.
// Style W borrow look (lock v2 = r22). Build (from custer/): python3 kit/build_scene.py m1a gettys m1-1 m1-2 --borrow
// Sides: Union BLUE ("allies", banner nation "us"), Confederates RED ("british", nation "gb").
// gettys map px (GEO.json via kit/proj.py): town 1077,616; Seminary Ridge 890,757; Cemetery Ridge 1033,913; Copse 1023,895; Cemetery Hill 1097,753;
//   Baltimore Pike (baked "baltpike") 1102,770 -> 1193,907 -> 1304,1002; York Pike (baked "york") 1201,568 -> 1405,425; Cress Ridge 1805,493;
//   Rummel farm 1785,588; Hanover Road x Low Dutch Road junction 1841,827; Lott farm 1857,720; Michigan monument 1845,687.
// No date is spoken in these paragraphs (the hook said "July eighteen sixty-three"): the plaque shows JULY 1863, the watch 11:00 on "Around eleven".
// m1-1 (main field, s 2.0 -> wide 1.4 -> pike 1.85): frame 0 = the red infantry mass on Seminary Ridge facing the blue line on Cemetery Ridge;
//   title card MOVE 1 / THE COUNTERCHARGE alone on "The Confederate plan was simple"; "Pickett's men": Pickett's banner + a thin red arrow at the
//   Union centre; "Cemetery Ridge": label; "Jeb Stuart": the red cavalry column drops in NE of the town + Stuart's banner; "around to the east":
//   it rides out the York Pike; "get behind the Union army": a thin red arrow sweeps round south toward the pike; "out of touch with Lee": Lee's
//   banner on Seminary Ridge; "In other words": the camera comes in on the ridge, the light on the Baltimore Pike behind it, supply wagons on it;
//   "the charge in front of them": the red mass pulses; "enemy cavalry behind their backs": the red arrow again; "on the Baltimore Pike": label.
// m1-2 (pan east to East Cavalry Field, s 2.4): "Only one Union cavalry division": two blue cavalry boxes drop at the crossroads; "David Gregg":
//   his banner; "the Hanover Road" / "the Low Dutch Road": labels; "Custer's brigade": four blue cavalry boxes + Custer's banner; "ride south":
//   a thin blue arrow south that fades; "Gregg held on to it": Gregg's banner pulses, the boxes settle in; "only four days": the light on Custer;
//   "four days": the 4 DAYS tag + Custer's banner pulses; "at Hanover": a thin blue arrow east along the Hanover Road to the edge + "Hanover" (full r1 B4b); "Around eleven": watch 11:00; "Cress Ridge": the red column comes down onto the
//   ridge (label) and dims in the woods; "four signal guns": four small flashes + puffs along the ridge (no gun sound: a calm scene, no smoke preset).
{
const P1 = "m1-1", P2 = "m1-2";
const T_WHILE = at(P1, "While Pickett's men"), T_PICK = at(P1, "Pickett's men"), T_SMASH = at(P1, "smashed into the Union centre"), T_CEM = at(P1, "Cemetery Ridge"),
  T_JEB = at(P1, "Jeb Stuart"), T_EAST = at(P1, "around to the east"), T_BEHIND = at(P1, "get behind the Union army"), T_REACH = at(P1, "Stuart had only reached"),
  T_LEE = at(P1, "out of touch with Lee"), T_OW = at(P1, "In other words"), T_FRONT = at(P1, "the charge in front of them"), T_BACKS = at(P1, "enemy cavalry behind their backs"),
  T_BP = at(P1, "on the Baltimore Pike");
const T_ONLY = at(P2, "Only one Union cavalry division"), T_GREGG = at(P2, "David Gregg"), T_HR = at(P2, "the Hanover Road"), T_LD = at(P2, "the Low Dutch Road"),
  T_CB = at(P2, "Custer's brigade"), T_SOUTH = at(P2, "ride south"), T_HELD = at(P2, "Gregg held on to it"), T_FOUR = at(P2, "only four days"), T_4D = at(P2, "four days"),
  T_HAN = at(P2, "at Hanover"), T_ELEVEN = at(P2, "Around eleven"), T_CRESS = at(P2, "Cress Ridge"), T_GUNS = at(P2, "four signal guns"), T_FIRED = at(P2, "fired four");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 985, 862, 2.0], [T_JEB - 0.1, 990, 860, 2.02], [T_EAST + 0.8, 1330, 715, 1.42, "power2.inOut"], [T_OW - 0.3, 1320, 720, 1.44],
  [T_OW + 2.0, 1125, 878, 1.85, "power2.inOut"], [T_BP + 1.4, 1132, 872, 1.88], [T_GREGG - 0.2, 1815, 700, 2.35, "power2.inOut"],
  [T_FOUR - 0.4, 1838, 712, 2.38], [T_HAN - 0.3, 1880, 758, 2.4, "power2.inOut"], [T_ELEVEN + 0.3, 1884, 760, 2.4],
  [T_CRESS + 0.5, 1795, 604, 2.3, "power2.inOut"], [END, 1792, 600, 2.32]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const ROAD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const seg = (path, x0, x1) => path.filter((q) => q[0] >= Math.min(x0, x1) && q[0] <= Math.max(x0, x1));
// title card (alone on the opening words), plaque, THE ARMIES
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE COUNTERCHARGE</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_WHILE - 0.1 });
BW.dateNow("JULY 1863");
BW.time(T_ELEVEN + 0.05, { hands: "11:00", header: "JULY 1863" }); SFX("tick", T_ELEVEN + 0.15);
BW.legend(T_CEM + 1.2, T_ONLY - 0.4, [{ name: "Union", sub: "the army on Cemetery Ridge", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
BW.legend(T_LD + 1.6, END + 1, [{ name: "Union", sub: "Gregg + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: the red infantry mass on Seminary Ridge facing the blue line on Cemetery Ridge (they edge and settle: not idle)
const RM = [["q1", [896, 792]], ["q2", [901, 852]], ["q3", [906, 912]], ["q4", [858, 880]]];
RM.forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "XX" }); B.move(id, 0.4 + i * 0.3, 5, p[0] + 8, p[1] + 1); });
const UL = [["u1", [1094, 770]], ["u2", [1052, 838]], ["u3", [1040, 902]], ["u4", [1036, 964]]];
UL.forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "XX" }); B.move(id, 0.6 + i * 0.3, 5, p[0] - 4, p[1]); });
// "Pickett's men": his banner on the south box; "smashed into the Union centre": a thin red arrow at the copse (the plan, it fades)
BANNER("pickett", "George Pickett", "gb", "q3", T_PICK + 0.05, { side: "sw", until: T_JEB + 0.2 });
arw({ pts: [[922, 900], [975, 896], [1018, 896]], side: "rome", t: T_SMASH + 0.1, dur: 1.2, width: AW(2.0, 9) });
PLACE_LABEL("Cemetery Ridge", [1036, 902], T_CEM + 0.05, { dx: 118, dy: 12, size: 24 });
// "Jeb Stuart": the red cavalry column NE of the town, his banner; "around to the east": out the York Pike; then on east, north of the field
const YK = ROAD("york"), YP = seg(YK, 1150, 1410).filter((q, i) => i % 3 === 0);
const COL = [["s1", 0], ["s2", 1], ["s3", 2], ["s4", 3]];
const HOLD = { s1: [1640, 448], s2: [1588, 438], s3: [1536, 428], s4: [1484, 420] };
const C0 = { s1: [1300, 498], s2: [1262, 528], s3: [1224, 554], s4: [1186, 578] };   // on the York Pike NE of the town, clear of the baked name
COL.forEach(([id, k]) => { UNIT(id, "british", C0[id], "cavalry", { ech: "X", t: T_JEB + 0.1 + k * 0.12 });
  const route = [C0[id], ...YP.filter((q) => q[0] > C0[id][0] + 4), [1440, 418], HOLD[id]];
  march(id, route, T_EAST - 0.2 + k * 0.35, T_REACH - T_EAST + 2.6 - k * 0.2, { dustSize: 22, dustOp: 0.35, trail: false }); });
const STU = BANNER("stuart", "Jeb Stuart", "gb", "s1", T_JEB + 0.15, { side: "se" });
// "get behind the Union army": a thin red arrow round the east and south toward the pike (the plan; fades ~2 s after it lands)
const BEHIND = [[1600, 470], [1700, 560], [1700, 720], [1560, 900], [1360, 1000], [1262, 980]];
arw({ pts: BEHIND, side: "rome", t: T_BEHIND + 0.1, dur: 1.6, width: AW(1.42, 9) });
// "out of touch with Lee": Lee's banner on Seminary Ridge (he watched the charge from there)
const LEE = BANNER("lee", "Robert E. Lee", "gb", [866, 744], T_LEE + 0.05, { side: "nw", until: T_ONLY - 0.3 });
PULSE(STU.firstElementChild, T_REACH + 0.2);
// "In other words": the light on the Baltimore Pike behind the ridge; supply wagons roll up it toward the front
const BP = ROAD("baltpike"), BPS = seg(BP, 1100, 1300);
focus([1160, 870], 105, T_OW + 0.6, T_BP + 1.2);
[[0, 1.0], [1, 1.7], [2, 2.4]].forEach(([k, d]) => { const pts = BPS.filter((q) => q[0] <= 1290 - k * 40).reverse(); const sub = pts.filter((q, i) => i % 4 === 0 && q[0] >= 1150 - k * 25);
  wagon(sub, T_OW + d, 9, END - 0.5, { s: 13 }); });
// "the charge in front of them": the red mass pulses; "enemy cavalry behind their backs": the red arrow sweeps round again
RM.forEach(([id], i) => PULSE(BLK(id), T_FRONT + 0.1 + i * 0.08, 1.15));
arw({ pts: BEHIND.slice(2), side: "rome", t: T_BACKS + 0.1, dur: 1.2, width: AW(1.85, 9) });
PLACE_LABEL("Baltimore Pike", [1200, 912], T_BP + 0.05, { dx: 86, dy: -10, size: 24 });
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-2: East Cavalry Field. "Only one Union cavalry division": Gregg's boxes at the crossroads; "David Gregg": his banner
UNIT("g1", "allies", [1882, 772], "cavalry", { ech: "X", t: T_ONLY + 0.6 });
UNIT("g2", "allies", [1898, 836], "cavalry", { ech: "X", t: T_ONLY + 0.8 });
const GREGG = BANNER("gregg", "David Gregg", "us", "g1", T_GREGG + 0.05, { side: "ne" });
PLACE_LABEL("Hanover Road", [1700, 786], T_HR + 0.05, { dx: -10, dy: 26, size: 22 });
PLACE_LABEL("Low Dutch Road", [1846, 806], T_LD + 0.05, { dx: 88, dy: 34, size: 22 });
// "Custer's brigade": four Michigan boxes along the Hanover Road west of the crossroads + Custer's banner
const CB = [["c1", [1806, 768]], ["c2", [1752, 758]], ["c3", [1698, 748]], ["c4", [1644, 736]]];
CB.forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "X", t: T_CB + 0.1 + i * 0.12 }));
const CUS = BANNER("custer", "George A. Custer", "us", "c2", T_CB + 0.2, { side: "nw" });
// "ride south, to the other end of the battlefield": a thin blue arrow south (his orders); "Gregg held on to it": it fades, Gregg's banner pulses
arw({ pts: [[1720, 772], [1690, 830], [1640, 890]], side: "carth", t: T_SOUTH + 0.1, dur: 1.0, width: AW(2.35, 9) });
PULSE(GREGG.firstElementChild, T_HELD + 0.2);
CB.forEach(([id, p], i) => B.move(id, T_HELD + 0.5 + i * 0.15, 1.6, p[0] + 6, p[1] - 10));
// "only four days": the light on Custer's brigade
focus([1726, 748], 95, T_FOUR + 0.05, T_HAN + 0.4);
// critic B4b (full r1): "four days" = the 4 DAYS tag beside Custer's banner (as in hook-d) + the banner pulses
wstampL("4 DAYS", 1808, 690, T_4D + 0.05, T_HAN + 0.2, null, 24);
PULSE(CUS.firstElementChild, T_4D + 0.3);
// "at Hanover" (~12 km east, off the map): a thin blue arrow east along the Hanover Road to the frame edge + the name at its tip
const HAN = ROAD("hanover"), HN = HAN.findIndex((q, i) => i > 0 && q[0] > HAN[i - 1][0]);   // the baked path runs east -> west; its first westward run
const HANP = HAN.slice(0, HN > 0 ? HN : HAN.length).filter((q) => q[0] >= 1975 && q[0] <= 2215).reverse().filter((q, i, a) => i % 6 === 0 || i === a.length - 1);
arw({ pts: HANP, side: "carth", t: T_HAN + 0.05, dur: 0.9, width: AW(2.4, 9) });
PLACE_LABEL("Hanover &rarr;", [2160, 894], T_HAN + 0.15, { dx: 0, dy: -54, size: 28 });
// "Around eleven, Stuart's men reached Cress Ridge": the red column comes down from the north onto the ridge, into the woods (dims)
const CR = { s1: [1838, 500], s2: [1784, 488], s3: [1730, 478], s4: [1676, 466] };
COL.forEach(([id, k]) => march(id, [HOLD[id], CR[id]], T_ELEVEN + 0.2 + k * 0.15, 2.6, { dustSize: 22, dustOp: 0.35, trail: false }));
COL.forEach(([id, k]) => tl.fromTo(BLK(id), { filter: "brightness(1) saturate(1)" }, { filter: "brightness(.72) saturate(.7)", duration: 0.6, immediateRender: false }, T_GUNS - 0.6 + k * 0.05));  // explicit start (README lesson 5; full r2 B R2: no black flash)
PLACE_LABEL("Cress Ridge", [1790, 484], T_CRESS + 0.05, { dx: 0, dy: -64, size: 24 });
// "four signal guns": four small flashes and puffs along the ridge front, one after another (no sound, no smoke preset)
const FLASH = (p, t) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div class="fx0" style="position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle,rgba(255,246,214,1) 0%,rgba(255,196,96,.85) 30%,rgba(230,110,30,.35) 60%,rgba(200,80,20,0) 75%)"></div>
  <div class="fx1" style="position:absolute;left:-20px;top:-26px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,rgba(236,232,222,.85) 0%,rgba(214,210,200,.55) 45%,rgba(200,196,186,0) 72%)"></div></div>`, p[0], p[1], { t }));
  const a = el.querySelector(".fx0"), b = el.querySelector(".fx1"); gsap.set([a, b], { opacity: 0 });
  tl.fromTo(a, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.1, duration: 0.07, immediateRender: false }, t); tl.to(a, { opacity: 0, duration: 0.35 }, t + 0.1);
  tl.fromTo(b, { opacity: 0, scale: 0.4 }, { opacity: 0.9, scale: 1, duration: 0.3, immediateRender: false }, t + 0.06); tl.to(b, { opacity: 0, scale: 1.6, y: -10, duration: 2.2, ease: "power1.out" }, t + 0.4); };
[[1700, 494], [1756, 506], [1810, 516], [1862, 526]].forEach((p, i) => FLASH(p, T_FIRED + 0.25 + i * 0.3));
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 50], { show: true });
}
