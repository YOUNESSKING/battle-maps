// M3B (m3-2), Hancock #26, MOVE 3 THE WALL: the cannonade, ~1 pm 3 July 1863. About 150 Confederate guns open fire; for more than an hour
// shells crash onto the ridge; Hancock's men lie flat behind a low stone wall; Hancock rides slowly along his line in full view; an officer begs
// him to get down; he keeps riding. Style W borrow look (LOCK v2 = r22), content only, smoke preset "cannon".
// Build (from hancock/): python3 kit/build_scene.py m3b gburg m3-2 m3-2 --borrow
// Map `gburg` (z15). THE 3 JULY LAYOUT: see m3a.js header (the wall, the blue boxes behind it, the red line + guns on Seminary Ridge).
// FACTS (FACT_NOTES move 3): the cannonade from about 1 pm, ~150 guns (150-170), 1-2 hours [S]; Hancock rode the line in full view; an officer
//   protested his exposure, he kept riding [H, biographies]. Many Confederate shells overshot the crest and burst behind the line [S, common]:
//   the impact dust lands on the ridge and behind it. "the corps flag" is the flag on Hancock's banner (no extra flag).
// Voice (voice.wav pauses, scene s): 4.38-4.96, 7.79-8.27, 11.24-11.77, 12.78-13.40, 18.83-19.50, 21.67-22.20, 22.94-23.72 (end).
// Beats: frame 0 = m3a's last frame (1360,690 x1.32): the red line + 6 red guns on Seminary Ridge, the blue line on Cemetery Ridge, Hancock east
//   of the copse, Pickett's + Lee's banners. "one o'clock": the watch 1:00; "a hundred and fifty Confederate guns": card 150 GUNS; the red guns
//   fire in the voice pauses (pairs 4.44/4.61, 7.84, 11.27, 12.83/13.00, 18.88/19.05, 21.72, 22.99/23.16), the impact dust on the ridge and behind
//   it, the blue guns shaken; "shells crashed onto the ridge": the camera eases toward the blue line; "low stone wall": the wall drawn (a thin
//   grey line in front of the blue boxes), "lay flat": the blue infantry boxes flatten; "Hancock did not": his banner pulses, he rides north to
//   the end of the line, then "He rode slowly along his line": slowly south behind the wall; "One of his officers begged him": a small blue rider
//   comes alongside, "He kept riding": the rider falls back, Hancock rides on. r2: Lee's banner leaves before the camera move (no ghost under
//   the plaque); "lay flat" keeps full boxes (scale 0.88, no slivers); PETTIGREW / TRIMBLE tags x1.4. Last frame (1420,720 x1.5) = m3c frame 0.
{
const P = "m3-2";
const T_ONE = at(P, "one o'clock"), T_150 = at(P, "a hundred and fifty"), T_OPEN = at(P, "opened fire"), T_HOUR = at(P, "For more than an hour"),
  T_RIDGE = at(P, "crashed onto the ridge"), T_FLAT = at(P, "lay flat"), T_WALL = at(P, "low stone wall"), T_DID = at(P, "Hancock did not"),
  T_RODE = at(P, "He rode slowly"), T_VIEW = at(P, "in full view"), T_STILL = at(P, "still there"), T_BEG = at(P, "One of his officers"), T_KEPT = at(P, "He kept riding");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const C0 = [1360, 690, 1.32], CEND = [1420, 720, 1.5];
camera([[0, ...C0], [T_HOUR, 1370, 690, 1.34, "sine.inOut"], [T_FLAT + 0.6, 1440, 700, 1.6, "power2.inOut"], [T_DID + 0.6, 1470, 650, 1.75, "sine.inOut"],
  [T_STILL + 0.5, 1460, 760, 1.7, "sine.inOut"], [T_BEG + 1.0, 1450, 760, 1.6, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = B.units[id].el.querySelector(".blk"), fl = blk.parentElement.lastElementChild;   // r2: a unit already hit
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }                                          // in the previous scene:
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };                  // its state at frame 0, no flash
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const CARD = (txt, t0, t1) => { const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 820, t0, t1);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return C; };
const TRACE = (pts, t0, t1, o = {}) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.4;
  Object.entries({ fill: "none", stroke: o.col || "#2c57b7", "stroke-width": (o.w || 3.4) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.75 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "sine.inOut" }, t0); return p; };
// plaque (3 JULY 1863 from m3a; the watch at 1:00 on "one o'clock"), THE ARMIES
BW.dateNow("3 JULY 1863");
BW.time(T_ONE + 0.2, { hands: "13:00", header: "3 JULY 1863" }); SFX("tick", T_ONE + 0.3);
BW.legend(0, END + 1, [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3a's end (THE 3 JULY LAYOUT)
const BU = { h1: [1534, 590, "X"], h2: [1516, 640, "X"], g1: [1502, 724, "XX"], g2: [1494, 774, "X"], vt: [1478, 826, "X"], s2: [1498, 960, "X"], s3: [1500, 1050, "X"],
  xi1: [1590, 425, "XX"], xi2: [1700, 425, "XX"], c1: [1833, 483, "XX"], c2: [1886, 590, "XX"], so1: [1470, 1170, "XX"], so2: [1440, 1210, "XX"] };
Object.entries(BU).forEach(([id, [x, y, e]]) => UNIT(id, "allies", [x, y], "infantry", { ech: e }));
UNIT("s1", "allies", [1486, 890], "infantry", { ech: "II" }); gsap.set(BLK("s1"), { scale: 0.85 });
HIT0("s1", { from: [1386, 942], at: [1486, 890], loss: 0.28, marks: 0, until: END + 1 });
const UG = { cg: [1484, 676], ug1: [1590, 668], ug2: [1585, 800], ug3: [1575, 930] };
Object.entries(UG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
UNIT("hq", "allies", [1592, 720], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
const RR = { p1: [1230, 430, "XX"], p2: [1212, 494, "X"], p3: [1194, 558, "XX"], p4: [1176, 622, "XX"], t1: [1140, 520, "X"], t2: [1122, 590, "X"],
  garnett: [1180, 740, ""], armistead: [1112, 760, ""], kemper: [1168, 830, ""], l2: [1200, 1120, "XX"] };
Object.entries(RR).forEach(([id, [x, y, e]]) => UNIT(id, "british", [x, y], "infantry", { ech: e, name: id === "p2" ? "PETTIGREW" : id === "t2" ? "TRIMBLE" : undefined, nameAt: 0 }));
const BIGTAG = (id, k = 1.4) => { const tg = B.units[id].el.querySelector(".tag"); if (!tg) return; const f = parseFloat(tg.style.fontSize) || 19, pd = parseFloat((tg.style.padding || "0 4px").split(" ")[1]) || 4;
  tg.style.fontSize = (f * k).toFixed(1) + "px"; tg.style.padding = `${(f * k * 0.08).toFixed(1)}px ${(pd * k).toFixed(1)}px`; };   // phone-readable unit tag (scene-level)
BIGTAG("p2"); BIGTAG("t2"); gsap.set(B.units.p2.el.querySelector(".tag"), { x: -16 }); gsap.set(B.units.t2.el.querySelector(".tag"), { x: -34 }); ["p2", "t2"].forEach((id) => { B.units[id].el.style.zIndex = 60; });   // r2 (critic A/B r2): the tags sit above the neighbouring boxes   // (the bigger PETTIGREW tag clears the box to its west)
const RG = { a1: [1300, 440], a2: [1284, 520], a3: [1268, 600], a4: [1256, 680], a5: [1256, 760], a6: [1246, 840] };
Object.entries(RG).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
BANNER("pickett", "George Pickett", "gb", [1100, 830], 0, { side: "sw" });
BANNER("lee", "Robert E. Lee", "gb", [1060, 560], 0, { side: "west", until: T_HOUR - 0.6 });   // r2: gone before the camera move brings it under the plaque
// ---------------------------------------------------------------------------------------------------------------------------------
// "about a hundred and fifty Confederate guns opened fire": card; the red guns fire in the voice pauses (impact boom only where it lands in a pause)
CARD("150 GUNS", T_150 + 0.05, T_OPEN + 0.9);
const SHOT = (gun, tw, tgt, off, imp, hitId) => { const g = RG[gun], t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - g[0], tgt[1] - g[1]), m = [g[0] + (tgt[0] - g[0]) / l * 12, g[1] + (tgt[1] - g[1]) / l * 12];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  if (hitId) BW.hit(hitId, t + 0.5, { from: g, at: UG[hitId] || tgt, loss: 0.04, marks: 1, until: END + 1 }); return t; };
const TS = [
  SHOT("a2", 4.44, [1556, 640], [-14, 18], true),
  SHOT("a5", 4.61, [1612, 760], [10, 20], false, "ug2"),
  SHOT("a3", 7.84, [1548, 700], [16, -18], false),
  SHOT("a6", 11.27, [1540, 870], [14, 16], false),
  SHOT("a1", 12.83, [1566, 560], [12, 18], true),
  SHOT("a4", 13.00, [1620, 690], [8, -20], false, "ug1"),
  SHOT("a5", 18.88, [1548, 800], [16, 12], true),
  SHOT("a3", 19.05, [1610, 620], [10, 16], false),
  SHOT("a6", 21.78, [1612, 900], [12, -16], false, "ug3"),
  SHOT("a2", 22.99, [1546, 660], [14, 14], true),
  SHOT("a4", 23.16, [1560, 760], [16, -12], false)];
// "low stone wall": the wall in front of the blue boxes; "lay flat": the infantry boxes flatten behind it
TRACE([[1496, 580], [1494, 654], [1466, 670], [1468, 720], [1464, 772], [1456, 830], [1458, 890]], T_WALL + 0.05, T_WALL + 1.2, { col: "#3e372c", w: 9.0, op: 0.95 });
// r2: the boxes stay full boxes with their symbol (no flat slivers): they settle a little lower and smaller behind the wall
["h1", "h2", "g1", "g2", "vt", "s2"].forEach((id, i) => tl.to(BLK(id), { scale: 0.88, y: 3, duration: 0.35, ease: "power2.out" }, T_FLAT + 0.1 + i * 0.06));
// "Hancock did not. He rode slowly along his line, on horseback, in full view": north to the end of the line, then slowly south behind the wall
PULSE(HAN.firstElementChild, T_DID + 0.1, 1.12);
march("hq", [[1592, 720], [1628, 690], [1622, 610], [1585, 565], [1566, 556]], T_DID + 0.2, T_RODE - T_DID + 0.2, { trail: false, dustSize: 12, dustOp: 0.35 });
const RIDE = [[1566, 556], [1564, 612], [1546, 660], [1538, 720], [1540, 790], [1534, 850]];
march("hq", RIDE, T_RODE + 0.5, T_BEG - T_RODE + 0.2, { trail: false, dustSize: 12, dustOp: 0.35 });
// "One of his officers begged him to get down": a small blue rider comes alongside; "He kept riding": it falls back, Hancock rides on
UNIT("off", "allies", [1650, 860], "cavalry", { ech: "", t: T_BEG - 0.2 });
gsap.set(BLK("off"), { scale: 0.8 });
march("off", [[1650, 860], [1596, 858]], T_BEG, 1.2, { trail: false, dustSize: 10, dustOp: 0.3 });
march("off", [[1596, 858], [1640, 820]], T_KEPT + 0.1, 1.0, { trail: false, dust: false });
march("hq", [[1534, 850], [1532, 878]], T_KEPT + 0.2, END - T_KEPT - 0.4, { trail: false, dustSize: 10, dustOp: 0.3 });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.4, cwind: [-16, -5],
  capBoxes: [BW.capBox("target", [1460, 540, 1640, 960], TS[0] + 0.4, END + 1)] }) });
}
