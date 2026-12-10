// M1A (m1-1), Wayne #24, MOVE 1 THE NIGHT ASSAULT: the British plan of June 1779 (King's Ferry). Style W borrow look (lock v2 = r22).
// Build (from wayne/): python3 kit/build_scene.py m1a hwide m1-1 m1-1 --borrow
// Sides: Americans BLUE ("allies", banner nation "us" 13-star), British RED ("british", nation "gb" 1606). Calm scene: no gunfire, no smoke preset.
// FACTS (FACT_NOTES move 1): Clinton seized both ends of King's Ferry (Stony Point + Verplanck's Point) at the start of June 1779, coming up the
//   Hudson from New York by water; Washington's army in the Highlands at West Point.
// hwide map px (kit/PLACES.md): stony_point 1374,774; verplanck / fort_lafayette ~1399,742; King's Ferry crossing (baked) 1386,755;
//   west_point 1425,178 (live label, a fortress, not a baked town); baked names Peekskill 1542-1777 x 559-605, Haverstraw 1093-1380 x 927-966.
// m1-1 (wide s 1.25 -> ferry 2.05 -> West Point 1.75 -> wide 1.3):
//   frame 0 = the Highlands: blue boxes round West Point, two red ships low on the river (Haverstraw Bay); title card MOVE 1 / THE NIGHT ASSAULT
//   alone on "The British plan was simple"; "At the start of June": the ships sail up to the ferry; "seventeen seventy-nine": plaque JUNE 1779;
//   "Henry Clinton": his banner (red) on the lead ship; "seized both ends": red boxes land on both banks; "King's Ferry": the ferry crossing is cut
//   (a red cross on it); "dared Washington": the camera pans up to the Highlands, Washington's banner (blue); "come down out of the Highlands": the
//   blue boxes pulse; "West Point": live label; "fight for it": the red boxes pulse; "In other words": the camera pulls back, the focus circle on
//   the ferry; "risk his army in a battle in the open": a thin blue arrow down the west-shore road toward the ferry (it fades: the choice, not a
//   march); "watch the British sit on his road": blue supply wagons come along the east-bank road to the ferry and stop short of the red post.
// Voice pauses (scene s): 1.46-2.08, 4.77-5.19, 8.62-8.95, 13.32-14.02, 14.80-15.24, 18.29-18.78, 21.07-.
{
const P = "m1-1";
const T_SIMPLE = at(P, "was simple"), T_JUNE = at(P, "At the start of June"), T_79 = at(P, "seventeen seventy-nine"), T_HC = at(P, "Henry Clinton"),
  T_SEIZED = at(P, "seized both ends"), T_KF = at(P, "King's Ferry"), T_DARED = at(P, "dared Washington"), T_WASH = at(P, "Washington to come"),
  T_DOWN = at(P, "come down out of the Highlands"), T_WP = at(P, "West Point"), T_FIGHT = at(P, "fight for it"), T_OW = at(P, "In other words"),
  T_RISK = at(P, "risk his army"), T_OPEN = at(P, "in the open"), T_WATCH = at(P, "watch the British"), T_ROAD = at(P, "sit on his road");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
camera([[0, 1400, 590, 1.25], [2.0, 1402, 610, 1.32], [5.0, 1405, 700, 1.62, "power2.inOut"], [7.4, 1398, 752, 2.05, "power2.inOut"],
  [8.6, 1396, 750, 2.05], [10.6, 1408, 340, 1.75, "power2.inOut"], [T_OW - 0.2, 1406, 344, 1.76], [T_OW + 1.9, 1400, 470, 1.3, "power2.inOut"],
  [END, 1400, 474, 1.31]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const ROAD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
// title card (alone on the opening words), plaque, THE ARMIES
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE NIGHT ASSAULT</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_JUNE - 0.15 });
BW.dateNow("1779");
B.date("JUNE 1779", T_79 + 0.05); SFX("tick", T_79 + 0.15);
BW.legend(T_JUNE + 0.3, END + 1, [{ name: "Americans", sub: "Washington's army", color: "#2c57b7" }, { name: "British", sub: "Clinton's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Washington's army in the Highlands round West Point (three boxes west of the river, one east); they edge and settle (not idle)
const BW_ = [["a1", [1388, 222]], ["a2", [1362, 268]], ["a3", [1338, 318]], ["a4", [1478, 272]]];
BW_.forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "XX" }); B.move(id, 0.5 + i * 0.3, 4.5, p[0] - 3, p[1] + 6); });
// two red ships low on Haverstraw Bay; "At the start of June": they sail up the river to King's Ferry
const SH = { s1: [[1502, 950], [1488, 900], [1466, 862], [1432, 812]], s2: [[1530, 1000], [1516, 960], [1494, 908], [1470, 860]] };
Object.entries(SH).forEach(([id, pts]) => { UNIT(id, "british", pts[0], "ship", { ech: "", px: 64 }); along(id, pts, T_JUNE + (id === "s2" ? 0.3 : 0), 5.2, 24); });
// "Henry Clinton": his banner on the rear ship (staked on the east bank, clear of the landing boxes) (he came up the river with the army)
BANNER("clinton", "Henry Clinton", "gb", "s2", T_HC + 0.05, { side: "east", until: T_DARED + 1.4 });
// "seized both ends of King's Ferry": red boxes land on both banks (Stony Point W, Verplanck's Point E); the crossing is cut
const RW = [["r1", [1344, 780]], ["r2", [1334, 744]]], RE = [["r3", [1444, 724]], ["r4", [1466, 752]]];
[...RW, ...RE].forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "X", t: T_SEIZED + 0.15 + i * 0.14 }));
{ const X = GG.pin(`<svg width="40" height="40" viewBox="-20 -20 40 40" style="display:block;overflow:visible"><path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#bc2528" stroke-width="5" stroke-linecap="round" style="filter:drop-shadow(0 0 2px rgba(0,0,0,.7))"/></svg>`, 1387, 755, { t: T_KF + 0.1, until: T_DARED + 1.0 });
  pinS(X); tl.fromTo(X.firstElementChild, { scale: 0.3 }, { scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, T_KF + 0.1); }
// "dared Washington": the camera pans up to the Highlands, his banner; "come down out of the Highlands": the blue boxes pulse
BANNER("washington", "George Washington", "us", "a1", T_WASH + 0.25, { side: "west" });
BW_.forEach(([id], i) => PULSE(BLK(id), T_DOWN + 0.2 + i * 0.08, 1.15));
PLACE_LABEL("West Point", [1425, 178], T_WP + 0.05, { dx: 92, dy: -20, size: 26 });
// "fight for it": the red posts pulse (seen from the Highlands at the bottom of the frame)
[...RW, ...RE].forEach(([id], i) => PULSE(BLK(id), T_FIGHT + 0.1 + i * 0.06, 1.15));
// "In other words": the camera pulls back over the river; the light on the ferry
focus([1392, 752], 78, T_OW + 0.5, T_ROAD + 1.0);
// "risk his army in a battle in the open": a thin blue arrow down the west-shore road from the Highlands toward the ferry (fades: a choice)
{ const W = ROAD("west").filter((q) => q[1] > 330 && q[1] < 700).filter((q, i) => i % 6 === 0);
  arw({ pts: W.reverse(), side: "carth", t: T_RISK + 0.1, dur: 1.4, width: AW(1.3, 9) }); }
PULSE(BLK("r1"), T_OPEN + 0.2, 1.2); PULSE(BLK("r2"), T_OPEN + 0.28, 1.2);
// "watch the British sit on his road": blue supply wagons come along the east-bank ferry road and stop short of the red post at Verplanck's Point
{ const FE = ROAD("ferry_e").slice().reverse(); const stop = FE.findIndex((q) => q[0] < 1500); const R = FE.slice(0, stop > 0 ? stop : FE.length);
  [0, 1].forEach((k) => { const pts = R.filter((q, i) => i % 3 === 0 && q[0] > 1508 + k * 18); if (pts.length > 1) wagon(pts, T_WATCH + 0.1 + k * 0.5, 2.4, END + 1, { s: 16 }); });
  PULSE(BLK("r3"), T_ROAD + 0.2, 1.2); PULSE(BLK("r4"), T_ROAD + 0.3, 1.2); }
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
}
