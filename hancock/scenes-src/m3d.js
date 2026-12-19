// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-stuart-ref/m3d.js.
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "sine.inOut"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// M3D (m3-4, m3-5), Hancock #26, MOVE 3 THE WALL: the wall. Hancock's men wait behind the wall until the Confederates are close, then fire; whole
// ranks go down; on the left a Vermont brigade swings out and fires into the flank of the attack; Hancock, who has ridden over to them, is hit
// (a bullet through the front of his saddle and into his thigh, with a bent nail); he will not be carried off, pulls the nail out, lies on the
// field and keeps giving orders. Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from hancock/): python3 kit/build_scene.py m3d gburg m3-4 m3-5 --borrow
// Map `gburg` (z15). THE 3 JULY LAYOUT: see m3a.js header; Hancock wounded (PLACES) 1463,818 (near Stannard's Vermonters, south of the copse).
// FACTS (FACT_NOTES move 3): the Union line held fire until close [S]; Stannard's Vermonters (13th / 16th) swung out and fired into Kemper's flank
//   [S]; Hancock wounded ~3 pm near Stannard's brigade: bullet through the saddle pommel into the inner thigh with a bent nail [S]; refused
//   evacuation until the issue was settled [S]; the nail joke "as the story goes" [H] (no text on screen). Stannard / Kemper are NOT named: tag
//   VERMONT only.
// Voice (voice.wav pauses, scene s): 3.78-4.09, 4.89-5.44, 6.69-7.35, 8.03-8.38, 12.76-13.55, 15.19-15.61, 18.71-19.08, 20.62-21.34 (para gap),
//   22.72-23.26, 26.43-26.75, 29.09-29.74, 32.46-33.14 (end).
// Beats: frame 0 = m3c's last frame (1440,700 x1.6): the red line over the Emmitsburg Road (two fences), the blue boxes flat behind the wall.
//   "waited behind the wall until the Confederates were close": the red boxes close in (stop ~40 px short of the wall boxes); "then fired": the
//   blue boxes rise; blue volley along the whole front in the pause after "fired." (4.93); "Whole ranks went down": the red front is hit, the
//   north box is wiped out; red volley back in the pause after "down." (6.74); "a Vermont brigade": tag VERMONT, the box swings out west and faces
//   north; "fired into the flank": volley into the red right flank in the pause after "attack." (12.81); "Hancock had ridden over to them": his
//   rider beside them; red volley at the wall in the pause after "them," (15.23); "into
//   his thigh": BW.hit on his rider, the banner shakes and tilts (dip). m3-5 "would not be carried off": a small blue party comes to him and goes
//   back without him; blue volley (22.76); "pulled the nail out himself": the banner pulses; "lay on the field": the banner lowers further;
//   "kept giving orders": three small couriers ride from him to the line; red volley (29.13). Last frame (1455,705 x2.0) = m3e frame 0.
{
const P = "m3-4", Q = "m3-5";
const T_WAIT = at(P, "waited behind the wall"), T_CLOSE = at(P, "were close"), T_FIRED = at(P, "then fired"), T_WHOLE = at(P, "Whole ranks"), T_LEFT = at(P, "On the left"),
  T_VT = at(P, "a Vermont brigade"), T_SWUNG = at(P, "swung out"), T_FLANK = at(P, "into the flank"), T_RIDDEN = at(P, "Hancock had ridden"), T_BULLET = at(P, "a bullet"),
  T_THIGH = at(P, "into his thigh"), T_NAIL = at(P, "a bent nail");
const T_CARR = at(Q, "would not be carried off"), T_PULL = at(Q, "pulled the nail out"), T_STORY = at(Q, "as the story goes"), T_LAY = at(Q, "lay on the field"), T_ORD = at(Q, "kept giving orders");
const V1 = 4.93, V2 = 6.76, V3 = 12.95, V4 = 15.28, V5 = 22.78, V6 = 29.18;   // r2: re-checked against the current voice.wav pauses
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
const C0 = [1440, 700, 1.6], CEND = [1455, 705, 2.0];
const _CK = [[0, ...C0], [T_CLOSE + 0.4, 1445, 700, 1.9, "sine.inOut"], [V2 + 0.4, 1445, 702, 1.9], [T_VT + 1.2, 1450, 770, 1.95, "power2.inOut"],
  [V3 + 0.5, 1452, 772, 1.95], [T_RIDDEN + 1.0, 1465, 800, 2.1, "sine.inOut"], [T_NAIL + 0.6, 1468, 805, 2.15, "sine.inOut"], [T_LAY, 1470, 800, 2.15],
  [T_ORD + 0.4, 1468, 770, 2.0, "sine.inOut"], [END - 0.3, ...CEND, "sine.inOut"], [END, ...CEND, "none"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = B.units[id].el.querySelector(".blk"), fl = blk.parentElement.lastElementChild;   // r2: a unit already hit
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }                                          // in the previous scene:
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };                  // its state at frame 0, no flash
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const TRACE = (pts, o = {}) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = o.w || 3.4;
  Object.entries({ fill: "none", stroke: o.col, "stroke-width": (o.w || 3.4) / 1.2, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: o.op ?? 0.75 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); return p; };
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// plaque (r2: 3 JULY 1863, date only, as m3c leaves it), THE ARMIES
BW.dateNow("3 JULY 1863");   // r2: date only (m3c dropped the 1:00 time on "Then the guns stopped")
BW.legend(0, END + 1, [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3c's end
TRACE([[1496, 580], [1494, 654], [1466, 670], [1468, 720], [1464, 772], [1456, 830], [1458, 890]], { col: "#3e372c", w: 9.0, op: 0.95 });
const ROADF = [[1552, 474], [1388, 739], [1374, 756], [1286, 850]];
const OFF = (pts, d) => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] + (b[1] - a[1]) / l * d, q[1] - (b[0] - a[0]) / l * d]; });
[7, -7].forEach((d) => TRACE(OFF(ROADF, d), { col: "#4a3b22", w: 2.2, op: 0.9 }));
const BU = { h1: [1534, 590, "X"], h2: [1516, 640, "X"], g1: [1502, 724, "XX"], g2: [1494, 774, "X"], vt: [1478, 826, "X"], s2: [1498, 960, "X"], s3: [1500, 1050, "X"],
  xi1: [1590, 425, "XX"], xi2: [1700, 425, "XX"], c1: [1833, 483, "XX"], c2: [1886, 590, "XX"], so1: [1470, 1170, "XX"], so2: [1440, 1210, "XX"] };
Object.entries(BU).forEach(([id, [x, y, e]]) => UNIT(id, "allies", [x, y], "infantry", { ech: e, name: id === "vt" ? "VERMONT" : undefined, nameAt: id === "vt" ? T_VT + 0.05 : undefined }));
const LINE = ["h1", "h2", "g1", "g2", "vt", "s2"];
LINE.forEach((id) => gsap.set(BLK(id), { scale: 0.88, y: 3 }));   // r2: as m3c leaves them (full boxes, no slivers)
UNIT("s1", "allies", [1486, 890], "infantry", { ech: "II" }); gsap.set(BLK("s1"), { scale: 0.85 });
HIT0("s1", { from: [1386, 942], at: [1486, 890], loss: 0.28, marks: 0, until: END + 1 });
const UG = { cg: [1484, 676], ug1: [1590, 668], ug2: [1585, 800], ug3: [1575, 930] };
Object.entries(UG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
UNIT("hq", "allies", [1532, 878], "cavalry", { ech: "" });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
const E = { p2: [1440, 600], p3: [1414, 650], p4: [1390, 698], t1: [1390, 588], t2: [1362, 642], garnett: [1370, 748], armistead: [1330, 724], kemper: [1346, 798] };
const ECH = { p2: "X", p3: "XX", p4: "XX", t1: "X", t2: "X", garnett: "", armistead: "", kemper: "" };
Object.entries(E).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: ECH[id], name: id === "p2" ? "PETTIGREW" : id === "t2" ? "TRIMBLE" : undefined, nameAt: 0 }));
const BIGTAG = (id, k = 1.4) => { const tg = B.units[id].el.querySelector(".tag"); if (!tg) return; const f = parseFloat(tg.style.fontSize) || 19, pd = parseFloat((tg.style.padding || "0 4px").split(" ")[1]) || 4;
  tg.style.fontSize = (f * k).toFixed(1) + "px"; tg.style.padding = `${(f * k * 0.08).toFixed(1)}px ${(pd * k).toFixed(1)}px`; };   // phone-readable unit tag (scene-level)
BIGTAG("vt");   // r2: VERMONT tag x1.4 (phone readability)
["p2", "t2"].forEach((id) => { const tg = B.units[id].el.querySelector(".tag"); tl.getTweensOf(tg).forEach((tw) => tw.kill()); gsap.set(tg, { autoAlpha: 0 }); });   // r2: m3c already stepped the tags out
BANNER("pickett", "George Pickett", "gb", [1100, 830], 0, { side: "sw", until: 1.0 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "Hancock's men waited behind the wall until the Confederates were close": the red boxes close in, ~40 px short of the wall boxes
const C = { p2: [1452, 600], t1: [1402, 590], p3: [1428, 644], t2: [1376, 644], p4: [1404, 692], garnett: [1408, 740], armistead: [1362, 722], kemper: [1404, 790] };   // ~40 px short of the wall boxes
const TCI = 0.4, TCE = V1 - 0.45;
Object.keys(C).forEach((id, i) => march(id, [E[id], C[id]], TCI + i * 0.08, TCE - TCI - i * 0.08, { trail: true, dust: false }));
// "then fired": the blue boxes rise; volley along the whole blue front in the pause after "fired."
LINE.forEach((id, i) => tl.to(BLK(id), { scale: 1, y: 0, duration: 0.3, ease: "power2.out" }, T_FIRED - 0.1 + i * 0.03));
VFRONT([BU.h1, BU.h2, UG.cg, BU.g1, BU.g2, BU.vt].map((q) => q.slice(0, 2)), [1380, 700], V1, { seed: 341, shake: ["p2", "p3", "p4", "garnett", "kemper"] });
// "Whole ranks went down": the red front is hit, the north box is wiped out
["p3", "p4", "garnett", "kemper", "t1"].forEach((id, k) => BW.hit(id, V1 + 0.4 + k * 0.05, { from: [1500, 690], at: C[id], loss: 0.12, marks: 2, shaken: true, until: END + 1 }));
BW.wipe("p2", T_WHOLE + 0.1, { from: BU.h1.slice(0, 2), at: C.p2, marks: 3, until: END + 1 });
// red volley back at the wall in the pause after "down."
VFRONT([C.p3, C.p4, C.garnett, C.kemper], [1500, 710], V2, { seed: 342, shake: ["h2", "g1", "g2"] });
BW.hit("g1", V2 + 0.4, { from: C.garnett, at: BU.g1.slice(0, 2), loss: 0.06, marks: 1, until: END + 1 });
BW.hit("h2", V2 + 0.45, { from: C.p3, at: BU.h2.slice(0, 2), loss: 0.06, marks: 1, until: END + 1 });
// "On the left, a Vermont brigade swung out from the line and fired into the flank of the attack": the box swings out west, faces north
const VT1 = [1426, 840];
march("vt", [BU.vt.slice(0, 2), [1452, 846], VT1], T_SWUNG + 0.05, Math.min(2.2, V3 - 0.4 - T_SWUNG - 0.05), { trail: true, dustSize: 14, dustOp: 0.45 });
PULSE(BLK("vt"), T_VT + 0.2, 1.18);
VFRONT([VT1], C.kemper, V3, { seed: 343, shake: ["kemper"] });
BW.hit("kemper", V3 + 0.4, { from: VT1, at: C.kemper, loss: 0.16, marks: 3, shaken: true, until: END + 1 });
BW.hit("garnett", V3 + 0.5, { from: VT1, at: C.garnett, loss: 0.06, marks: 1, until: END + 1 });
// "Hancock had ridden over to them": his rider beside them; blue volley along the front in the pause
const HQ1 = [1494, 846];
march("hq", [[1532, 878], [1512, 864], HQ1], T_RIDDEN + 0.05, 1.0, { trail: false, dustSize: 10, dustOp: 0.3 });
VFRONT([C.p3, C.p4, C.garnett, C.kemper], [1500, 740], V4, { seed: 344, shake: ["g1", "g2", "hq"] });   // red volley in the pause after "them,"
// "when a bullet went through the front of his saddle and into his thigh": (from the red volley in the pause before "when") the rider is hit,
// the banner shakes and tilts
BW.hit("hq", T_THIGH + 0.05, { from: C.kemper, at: HQ1, loss: 0.05, marks: 1, shaken: true, until: END + 1 });
tl.fromTo(HAN.firstElementChild, { x: -5 }, { x: 5, duration: 0.05, repeat: 5, yoyo: true, ease: "none", immediateRender: false }, T_THIGH + 0.05);
tl.set(HAN.firstElementChild, { x: 0 }, T_THIGH + 0.36);
tl.to(HAN.firstElementChild, { rotation: 32, transformOrigin: "50% 100%", opacity: 0.85, duration: 0.45, ease: "power2.in" }, T_THIGH + 0.4);   // tilts east, off the line SFX("hit", T_THIGH + 0.08);
// m3-5 "He would not be carried off": a small blue party comes to him and goes back without him
UNIT("lit", "allies", [1596, 900], "infantry", { ech: "", t: T_CARR - 0.3 }); gsap.set(BLK("lit"), { scale: 0.7 });
march("lit", [[1596, 900], [1540, 870]], T_CARR, 1.1, { trail: false, dust: false });
march("lit", [[1540, 870], [1600, 910]], T_PULL - 0.2, 1.2, { trail: false, dust: false });
tl.to(B.units.lit.el, { autoAlpha: 0, duration: 0.5 }, T_PULL + 1.0);
// blue volley along the front (the fight goes on at the wall)
VFRONT([BU.h1, BU.h2, UG.cg, BU.g1, BU.g2].map((q) => q.slice(0, 2)), [1380, 690], V5, { seed: 345, shake: ["t1", "p3", "p4", "garnett"] });
["p3", "p4", "t2"].forEach((id, k) => BW.hit(id, V5 + 0.4 + k * 0.05, { from: [1500, 680], at: C[id], loss: 0.08, marks: 1, until: END + 1 }));
// "He pulled the nail out himself": the banner pulses; "Then he lay on the field": the banner lowers further (it stays)
PULSE(HAN.firstElementChild, T_PULL + 0.3, 1.1);
tl.to(HAN.firstElementChild, { rotation: 58, opacity: 0.85, transformOrigin: "50% 100%", duration: 0.7, ease: "power2.inOut" }, T_LAY + 0.1);
// "and kept giving orders": three small couriers ride from him to the line
const CR = { cr1: [[1520, 840], [1530, 790]], cr2: [[1520, 836], [1540, 770], [1538, 730]], cr3: [[1520, 832], [1548, 760], [1556, 690], [1552, 650]] };
Object.entries(CR).forEach(([id, pts], i) => { UNIT(id, "allies", pts[0], "cavalry", { ech: "", t: T_ORD + 0.05 + i * 0.12 }); gsap.set(BLK(id), { scale: 0.7 });
  march(id, pts, T_ORD + 0.25 + i * 0.12, 1.4 + i * 0.3, { trail: false, dustSize: 8, dustOp: 0.3 }); });
VFRONT([C.p3, C.p4, C.garnett, C.t2], [1500, 690], V6, { seed: 346, shake: ["h2", "g1"] });   // red volley
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.95, wind: [10, -40] }) });
}
