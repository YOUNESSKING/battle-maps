// M3C (m3-3), Hancock #26, MOVE 3 THE WALL: Pickett's Charge steps off, ~3 pm 3 July 1863. The guns stop; out of the woods on Seminary Ridge
// comes a line of infantry about a mile wide; the Union guns open on it as it crosses the fields; at the Emmitsburg Road it has to climb two
// fences under fire before it can close on the wall. Style W borrow look (LOCK v2 = r22), content only, smoke preset "cannon".
// Build (from hancock/): python3 kit/build_scene.py m3c gburg m3-3 m3-3 --borrow
// Map `gburg` (z15). THE 3 JULY LAYOUT: see m3a.js header. The Emmitsburg Road (PLACES): (1604,390) -> (1388,739) -> (1374,756) -> (1241,897).
// FACTS (FACT_NOTES move 3): the line about a mile wide from Seminary Ridge / Spangler's Woods [S]; the Union guns (~77-80) opened on it [S]; two
//   post-and-rail fences at the Emmitsburg Road [S]. The far-left brigade (Pettigrew's left, Brockenbrough's; not named) broke early under fire from
//   the north [S, common]: the north box routs. ~9 red boxes, the 6 red guns fall silent (they fade out before the line passes them).
// Voice (voice.wav pauses, scene s): 1.09-1.81, 6.50-7.24, 10.30-10.50, 10.60-11.13, 14.99-15.37, 17.14-17.86 (end).
// Beats: frame 0 = m3b's last frame (1420,720 x1.5): the blue boxes flat behind the wall, Hancock behind the line south of the copse, the red line
//   and the guns on Seminary Ridge. "Then the guns stopped": the red guns fall silent (fade), the camera pulls back wide; "Out of the woods on
//   Seminary Ridge came a line of infantry": the 9 red boxes step off (dust trails); "about a mile wide": a thin red bracket along the front;
//   "The Union guns opened on them": the blue guns pulse; shots in the pauses (10.34 ug1, 10.66 ug3, 15.03 ug1, 17.18 ug2), the boxes are hit;
//   "the Emmitsburg Road": label along the road, "two fences": two thin fence lines either side of it; the red boxes slow at the fences (creep),
//   the north box routs (15.5), then the line comes on over the road. Last frame (1440,700 x1.6) = m3d frame 0.
{
const P = "m3-3";
const T_STOP = at(P, "Then the guns stopped"), T_OUT = at(P, "Out of the woods"), T_MILE = at(P, "about a mile wide"), T_UG = at(P, "The Union guns opened"),
  T_FIELDS = at(P, "crossed the fields"), T_ER = at(P, "the Emmitsburg Road"), T_FENCE = at(P, "two fences"), T_UNDER = at(P, "under fire"), T_CLOSE = at(P, "close on the wall");
const SA = 10.34, SB = 10.66, SC = 15.03, SD = 17.18;   // the Union guns, in the pauses 10.30-10.50, 10.60-11.13, 14.99-15.37, 17.14-17.86
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const C0 = [1420, 720, 1.5], CEND = [1440, 700, 1.6];
camera([[0, ...C0], [T_STOP + 0.2, 1415, 715, 1.48], [T_OUT + 1.2, 1370, 660, 1.3, "power2.inOut"], [T_UG, 1380, 660, 1.3, "sine.inOut"],
  [SA - 0.3, 1400, 670, 1.38, "sine.inOut"], [T_ER + 0.4, 1410, 675, 1.42, "sine.inOut"], [SC - 0.5, 1420, 680, 1.48, "sine.inOut"], [END, ...CEND, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const TRACE = (pts, t0, t1, o = {}) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.4;
  Object.entries({ fill: "none", stroke: o.col || "#2c57b7", "stroke-width": (o.w || 3.4) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.75 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": t1 - t0 < 0.05 ? 0 : L } });
  if (t1 - t0 >= 0.05) tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: t1 - t0, ease: "sine.inOut" }, t0);
  if (o.until != null) tl.to(p, { opacity: 0, duration: 0.8 }, o.until); return p; };
// plaque (the watch at 1:00 from m3b, on screen at frame 0), THE ARMIES
BW.time(0, { hands: "13:00", header: "3 JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
BW.legend(0, END + 1, [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3b's end (THE 3 JULY LAYOUT; the blue infantry flat behind the wall)
const WALL = [[1496, 580], [1494, 654], [1466, 670], [1468, 720], [1464, 772], [1456, 830], [1458, 890]];
TRACE(WALL, 0, 0, { col: "#5b5346", w: 5.0, op: 0.92 });
const BU = { h1: [1534, 590, "X"], h2: [1516, 640, "X"], g1: [1502, 724, "XX"], g2: [1494, 774, "X"], vt: [1478, 826, "X"], s2: [1498, 960, "X"], s3: [1500, 1050, "X"],
  xi1: [1590, 425, "XX"], xi2: [1700, 425, "XX"], c1: [1833, 483, "XX"], c2: [1886, 590, "XX"], so1: [1470, 1170, "XX"], so2: [1440, 1210, "XX"] };
Object.entries(BU).forEach(([id, [x, y, e]]) => UNIT(id, "allies", [x, y], "infantry", { ech: e }));
["h1", "h2", "g1", "g2", "vt", "s2"].forEach((id) => gsap.set(BLK(id), { scaleY: 0.55 }));
UNIT("s1", "allies", [1486, 890], "infantry", { ech: "II" }); gsap.set(BLK("s1"), { scale: 0.85 });
BW.hit("s1", 0, { from: [1386, 942], at: [1486, 890], loss: 0.28, marks: 0, until: END + 1 });
const UG = { cg: [1484, 676], ug1: [1590, 668], ug2: [1585, 800], ug3: [1575, 930] };
Object.entries(UG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
UNIT("hq", "allies", [1532, 878], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
UNIT("off", "allies", [1640, 820], "cavalry", { ech: "" }); gsap.set(BLK("off"), { scale: 0.8 }); tl.to(B.units.off.el, { autoAlpha: 0, duration: 0.6 }, 0.4);
const R0 = { p1: [1230, 430, "XX"], p2: [1212, 494, "X"], p3: [1194, 558, "XX"], p4: [1176, 622, "XX"], t1: [1140, 520, "X"], t2: [1122, 590, "X"],
  garnett: [1180, 740, ""], armistead: [1112, 760, ""], kemper: [1168, 830, ""] };
Object.entries(R0).forEach(([id, [x, y, e]]) => UNIT(id, "british", [x, y], "infantry", { ech: e, name: id === "p2" ? "PETTIGREW" : id === "t2" ? "TRIMBLE" : undefined, nameAt: 0 }));
UNIT("l2", "british", [1200, 1120], "infantry", { ech: "XX" });
["p2", "t2"].forEach((id) => tl.to(B.units[id].el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_OUT));   // the tags step out as the line steps off
const RG = { a1: [1300, 440], a2: [1284, 520], a3: [1268, 600], a4: [1256, 680], a5: [1256, 760], a6: [1246, 840] };
Object.entries(RG).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
BANNER("pickett", "George Pickett", "gb", [1100, 830], 0, { side: "sw" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "Then the guns stopped": the red guns fall silent and fade before the line passes them
Object.keys(RG).forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.9 }, T_STOP + 0.6 + i * 0.12));
// "Out of the woods on Seminary Ridge came a line of infantry about a mile wide": the line steps off; F = at the fences, E = over the road
const F = { p1: [1420, 520], p2: [1448, 598], p3: [1418, 648], p4: [1392, 694], t1: [1396, 586], t2: [1366, 640], garnett: [1362, 744], armistead: [1318, 722], kemper: [1316, 800] };
const E = { p2: [1468, 600], p3: [1438, 650], p4: [1412, 698], t1: [1414, 588], t2: [1386, 642], garnett: [1384, 748], armistead: [1340, 724], kemper: [1346, 798] };
const T0 = T_OUT + 0.15, TF = T_ER - 0.2, TC0 = T_FENCE + 0.6, TC1 = SD - 0.4;
const ST = { p1: 0.1, p2: 0.05, p3: 0.12, p4: 0.08, t1: 0.3, t2: 0.36, garnett: 0, armistead: 0.25, kemper: 0.04 };
// (dust only on the first ~2.2 s, as the boxes clear the woods: a long dusty march stalls the SwiftShader snapshot)
Object.keys(F).forEach((id) => { const a = R0[id].slice(0, 2), f = F[id], d = TF - T0 - ST[id], u = 2.2 / d, m = [a[0] + (f[0] - a[0]) * u, a[1] + (f[1] - a[1]) * u];
  march(id, [a, m], T0 + ST[id], 2.2, { trail: false, dustSize: 16, dustOp: 0.45 }); march(id, [m, f], T0 + ST[id] + 2.2, d - 2.2, { trail: false, dust: false }); });
Object.keys(E).forEach((id) => march(id, [F[id], E[id]], TC0 + ST[id] * 0.5, TC1 - TC0 - ST[id] * 0.5, { trail: false, dust: false }));
const pos = (id, t) => { const a = R0[id].slice(0, 2), f = F[id], e = E[id] || f, t0 = T0 + ST[id];
  if (t <= TF) { const u = Math.max(0, Math.min(1, (t - t0) / (TF - t0))); return [a[0] + (f[0] - a[0]) * u, a[1] + (f[1] - a[1]) * u]; }
  const t1 = TC0 + ST[id] * 0.5, u = Math.max(0, Math.min(1, (t - t1) / (TC1 - t1))); return [f[0] + (e[0] - f[0]) * u, f[1] + (e[1] - f[1]) * u]; };
// "about a mile wide": a thin red bracket along the front as it clears the woods
{ const tb = T_MILE + 0.1, pts = ["p1", "p2", "p3", "p4", "garnett", "kemper"].map((id) => { const q = pos(id, tb + 0.6); return [q[0] + 30, q[1]]; });
  TRACE(pts, tb, tb + 0.8, { col: "#bc2528", w: 3.0, op: 0.8, until: T_UG - 0.1 }); }
// "The Union guns opened on them as they crossed the fields": the blue guns pulse; shots in the pauses, the red boxes are hit
["cg", "ug1", "ug2", "ug3"].forEach((id, i) => PULSE(BLK(id), T_UG + 0.4 + i * 0.08, 1.22));
const SHOT = (gun, tw, tid, off, imp, k = 0.06) => { const g = UG[gun], t = Math.ceil(tw * 30 - 1e-6) / 30, tgt = pos(tid, t + 0.5), l = Math.hypot(tgt[0] - g[0], tgt[1] - g[1]);
  const m = [g[0] + (tgt[0] - g[0]) / l * 12, g[1] + (tgt[1] - g[1]) / l * 12];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  BW.hit(tid, t + 0.5, { from: g, at: tgt, loss: k, marks: 1, until: END + 1 }); return [t, tgt]; };
const S = [SHOT("ug1", SA, "p3", [-20, 22], true), SHOT("ug3", SB, "kemper", [-22, -18], false), SHOT("ug1", SC, "p1", [-24, -16], false, 0.1), SHOT("ug2", SD, "garnett", [-22, 20], true)];
// "At the Emmitsburg Road, they had to climb two fences, under fire": the road's label, two fence lines either side of it
PLACE_LABEL("Emmitsburg Road", [1540, 500], T_ER + 0.05, { dx: 0, dy: -16, size: 24, rot: -58 });
const ROADF = [[1552, 474], [1388, 739], [1374, 756], [1286, 850]];
const OFF = (pts, d) => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] + (b[1] - a[1]) / l * d, q[1] - (b[0] - a[0]) / l * d]; });
TRACE(OFF(ROADF, 7), T_FENCE + 0.05, T_FENCE + 0.9, { col: "#4a3b22", w: 2.2, op: 0.9 });
TRACE(OFF(ROADF, -7), T_FENCE + 0.2, T_FENCE + 1.05, { col: "#4a3b22", w: 2.2, op: 0.9 });
// the north box (Pettigrew's left) breaks under fire from the north
BW.rout("p1", SC + 0.55, { dir: [-1, -0.25], n: 4, seed: 31 });
// the red boxes pulse at the fences ("under fire")
["p2", "p3", "p4", "garnett", "kemper"].forEach((id, i) => PULSE(BLK(id), T_UNDER + 0.15 + i * 0.06, 1.15));
if (GD.var.audit) LABEL_AUDIT([1, 3, 5, 7, 9, 11, 13, 15, 17], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.42, cwind: [16, -5],
  capBoxes: S.map(([t, q]) => BW.capBox("target", [q[0] - 16, q[1] - 12, q[0] + 16, q[1] + 12], t + 0.4, END + 1)) }) });
}
