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
// M3E (m3-6, m3-7), Hancock #26, MOVE 3 THE WALL: the Angle. A few hundred Virginians break through at the angle of the wall; Lewis Armistead,
// Hancock's old friend from Los Angeles, at their head; he reaches the Union guns and is shot down beside them; within minutes the Virginians
// around him are killed or captured. (m3-7: Bingham carries his belongings and message to Hancock: ARCHIVE INSERT; Armistead died two days later.)
// Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from hancock/): python3 kit/build_scene.py m3e gburg m3-6 m3-7 --borrow
// Map `gburg` (z15). THE 3 JULY LAYOUT: see m3a.js header; the Angle 1471,683 (the outer angle of the wall 1466,670); Cushing's guns = cg 1484,676.
// FACTS (FACT_NOTES move 3): ~250 Virginians crossed at the Angle; Armistead, hat on sword (NOT drawn: the words carry it), shot beside the Union
//   guns (Cushing's); died 5 July (= "two days later"). Armistead and Hancock never met on 3 July: no meeting is shown (Hancock stays where he
//   fell, his banner lowered). Ground did not change hands: no hatching.
// ARCHIVE INSERT (archive_inserts.json): m3-7 "One of Hancock's staff officers" .. "which he would always regret." (scene ~20.4-34.5 s): Armistead's
//   photograph covers the map: no cards, labels, shots or beats in that window (the camera only drifts).
// Voice (voice.wav pauses, scene s): 3.58-4.21, 6.94-7.22, 8.52-8.95, 11.44-11.99, 15.08-15.76, 16.45-16.76, 19.58-20.39 (para gap), 23.41-23.64,
//   25.82-26.05, 26.85-27.21, 28.91-29.48, 31.58-31.94, 34.50-35.28, 37.18-37.93 (end).
// Beats: frame 0 = m3d's last frame (1455,705 x2.0): the red mass at the wall, the blue line, Hancock lowered south of the copse. "At the angle of
//   the wall": the camera closes on the Angle, label THE ANGLE; "a few hundred Virginians broke through": a small red box crosses the wall at the
//   angle, the blue box behind it bends back; blue volley along the front in the pause after "through." (3.62); red volley at the wall in the pause
//   after "Armistead," (8.56); "Lewis Armistead": his banner (red) on the small box; "Hancock's old friend from Los Angeles": the camera takes in
//   Hancock's lowered banner, it pulses; blue volley at the breakthrough in the pause after "Angeles." (11.48); "He reached the Union guns": the box
//   reaches the gun box; "shot down": BW.hit on the box, Armistead's banner falls (dip); "Within minutes": the blue boxes close around it, volley
//   along the whole front in the pause after "them." (15.12), the red boxes outside the wall are hit; "killed or captured": BW.captured on the box.
//   (Archive insert.) "Armistead died two days later": his banner greys. Last frame (1450,705 x2.1) = m3f frame 0.
{
const P = "m3-6", Q = "m3-7";
const T_ANGLE = at(P, "angle of the wall"), T_FEW = at(P, "a few hundred Virginians"), T_BROKE = at(P, "broke through"), T_HEAD = at(P, "At their head"),
  T_ARM = at(P, "Lewis Armistead"), T_FRIEND = at(P, "Hancock's old friend"), T_REACH = at(P, "He reached the Union guns"), T_SHOT = at(P, "shot down"),
  T_WITHIN = at(P, "Within minutes"), T_KILLED = at(P, "killed or captured");
const T_STAFF = at(Q, "One of Hancock's staff officers"), T_DIED = at(Q, "Armistead died two days later");
const V1 = 3.62, V2 = 8.58, V3 = 11.50, V4 = 15.19;   // r2: re-checked against the current voice.wav pauses
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "day" });
const C0 = [1455, 705, 2.0], CEND = [1450, 705, 2.1];
const _CK = [[0, ...C0], [T_ANGLE + 1.2, 1470, 690, 2.5, "power2.inOut"], [T_HEAD, 1472, 692, 2.5], [T_FRIEND + 0.9, 1478, 745, 2.25, "sine.inOut"],
  [T_REACH, 1480, 735, 2.3, "sine.inOut"], [T_REACH + 1.2, 1482, 700, 2.6, "sine.inOut"], [T_WITHIN + 0.4, 1480, 705, 2.45, "sine.inOut"],
  [T_STAFF + 0.2, 1478, 706, 2.42], [T_DIED - 0.4, 1470, 706, 2.3, "sine.inOut"], [END - 0.3, ...CEND, "sine.inOut"], [END, ...CEND, "none"]];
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
// frame 0 = m3d's end
TRACE([[1496, 580], [1494, 654], [1466, 670], [1468, 720], [1464, 772], [1456, 830], [1458, 890]], { col: "#3e372c", w: 9.0, op: 0.95 });
const ROADF = [[1552, 474], [1388, 739], [1374, 756], [1286, 850]];
const OFF = (pts, d) => pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [q[0] + (b[1] - a[1]) / l * d, q[1] - (b[0] - a[0]) / l * d]; });
[7, -7].forEach((d) => TRACE(OFF(ROADF, d), { col: "#4a3b22", w: 2.2, op: 0.9 }));
const BU = { h1: [1534, 590, "X"], h2: [1516, 640, "X"], g1: [1502, 724, "XX"], g2: [1494, 774, "X"], vt: [1426, 840, "X"], s2: [1498, 960, "X"], s3: [1500, 1050, "X"],
  xi1: [1590, 425, "XX"], xi2: [1700, 425, "XX"], c1: [1833, 483, "XX"], c2: [1886, 590, "XX"] };
Object.entries(BU).forEach(([id, [x, y, e]]) => UNIT(id, "allies", [x, y], "infantry", { ech: e }));
HIT0("g1", { loss: 0.06, until: END + 1 }); HIT0("h2", { loss: 0.06, until: END + 1 });
UNIT("s1", "allies", [1486, 890], "infantry", { ech: "II" }); gsap.set(BLK("s1"), { scale: 0.85 });
HIT0("s1", { from: [1386, 942], at: [1486, 890], loss: 0.28, marks: 0, until: END + 1 });
const UG = { cg: [1484, 676], ug1: [1590, 668], ug2: [1585, 800], ug3: [1575, 930] };
Object.entries(UG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
const HQ = [1494, 846];
UNIT("hq", "allies", HQ, "cavalry", { ech: "" }); HIT0("hq", { loss: 0.05, until: END + 1 });
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "hq", 0, { side: "east" });
gsap.set(HAN.firstElementChild, { rotation: 58, transformOrigin: "50% 100%", opacity: 0.85 });
const CR = { cr1: [1530, 790], cr2: [1538, 730], cr3: [1552, 650] };
Object.entries(CR).forEach(([id, p], i) => { UNIT(id, "allies", p, "cavalry", { ech: "" }); gsap.set(BLK(id), { scale: 0.7 }); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, 0.3 + i * 0.15); });
const C = { t1: [1402, 590], p3: [1428, 644], t2: [1376, 644], p4: [1404, 692], garnett: [1408, 740], armistead: [1362, 722], kemper: [1404, 790] };
const ECH = { p3: "XX", p4: "XX", t1: "X", t2: "X", garnett: "", armistead: "", kemper: "" };
Object.entries(C).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: ECH[id] }));
[["p3", 0.12], ["p4", 0.12], ["garnett", 0.12], ["kemper", 0.2], ["t1", 0.12], ["t2", 0.08]].forEach(([id, k]) => HIT0(id, { loss: k, shaken: true, until: END + 1 }));
// ---------------------------------------------------------------------------------------------------------------------------------
// "At the angle of the wall": label; "a few hundred Virginians broke through": a small red box crosses the wall at the angle; the blue box bends back
PLACE_LABEL("The Angle", [1466, 670], T_ANGLE + 0.1, { dx: -10, dy: -46, size: 24 });
tl.to(BLK("armistead"), { scale: 0.8, duration: 0.4 }, T_FEW);
const AR = [[1362, 722], [1404, 712], [1430, 708], [1450, 708]];
march("armistead", AR, T_FEW + 0.1, V1 - 0.35 - T_FEW - 0.1, { trail: false, dustSize: 12, dustOp: 0.45 });
march("g1", [BU.g1.slice(0, 2), [1530, 732]], Math.min(T_BROKE, V1 - 1.2), 0.8, { trail: false, dust: false });
VFRONT([BU.h2.slice(0, 2), UG.cg, BU.g2.slice(0, 2)], [1400, 700], V1, { seed: 361, shake: ["p3", "p4", "garnett"] });
// "At their head ... was Lewis Armistead": his banner on the small box
const ARMB = BANNER("armistead", "Lewis Armistead", "gb", "armistead", T_ARM + 0.05, { side: "sw" });
SFX("hit", T_ARM + 0.1);
// red volley at the wall in the pause after "Armistead,"
VFRONT([C.p3, C.p4, C.garnett], [1510, 700], V2, { seed: 362, shake: ["h2", "g2"] });
// "Hancock's old friend from Los Angeles": the camera takes in Hancock's lowered banner, it pulses
PULSE(HAN.firstElementChild, T_FRIEND + 0.6, 1.1);
// blue volley at the breakthrough in the pause after "Angeles." (h2, the gun, g1 bent back)
VFRONT([BU.h2.slice(0, 2), [1530, 732]], AR[3], V3, { seed: 363, shake: ["armistead"] });
// "He reached the Union guns, and was shot down beside them"
const AV = [1468, 712];   // over the wall at the Angle, beside the guns, not inside the blue boxes
march("armistead", [AR[3], AV], T_REACH + 0.1, 0.9, { trail: false, dust: false });
BW.hit("armistead", T_SHOT + 0.05, { from: [1530, 732], at: AV, loss: 0.15, marks: 2, shaken: true, until: END + 1 });
BW.dip(ARMB.firstElementChild, T_SHOT + 0.2); SFX("hit", T_SHOT + 0.1);
// "Within minutes, the Virginians around him were killed or captured": the blue boxes close around, volley along the whole front, captured
march("h2", [BU.h2.slice(0, 2), [1528, 668]], V4 - 1.5, 1.0, { trail: false, dustSize: 10, dustOp: 0.3 });
march("g2", [BU.g2.slice(0, 2), [1502, 752]], V4 - 1.45, 0.95, { trail: false, dustSize: 10, dustOp: 0.3 });
VFRONT([[1528, 668], UG.cg, [1530, 732], [1502, 752]], [1420, 700], V4, { seed: 364, shake: ["p3", "p4", "garnett", "kemper"] });
["p3", "p4", "garnett"].forEach((id, k) => BW.hit(id, V4 + 0.4 + k * 0.05, { from: [1500, 700], at: C[id], loss: 0.1, marks: 2, until: END + 1 }));
BW.wipe("p4", T_WITHIN + 0.5, { from: UG.cg, at: C.p4, marks: 2, until: END + 1 });
BW.captured("armistead", T_KILLED + 0.1);
// r2 fix (critic B r2 N1): the insert now ends at "back to Hancock," -> the message as a parchment note on "a grievous injury" (the spoken
// words, as the staff officer remembered them), out just before "Armistead died two days later"
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
{ const T_GRIEV = at(Q, "a grievous injury");
  const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">ARMISTEAD'S MESSAGE &middot; AS REMEMBERED</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:44px;color:#2a2014;margin-top:8px;letter-spacing:.01em">a grievous injury, which he would always regret</div></div>`,
    "left:0;right:0;top:170px;display:flex;justify-content:center;");
  tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_GRIEV + 0.05);
  tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_DIED - 0.3); SFX("tick", T_GRIEV + 0.1); }
// m3-7: under the archive photo nothing new (the camera only drifts); "Armistead died two days later": his banner greys
tl.to(ARMB.firstElementChild, { filter: "grayscale(1) brightness(0.85)", duration: 0.8 }, T_DIED + 0.2);
focus(AV, 60, T_DIED + 0.1, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 35, 37], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.5, wind: [10, -40] }) });
}
