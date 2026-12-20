// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: Stuart #25 m3b / m3d.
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
// M2C (m2-5, m2-6), John Buford #28, MOVE 2 THE FORD: Gregg behind Stuart, Stuart turns south to save Fleetwood Hill; Buford swings onto Yew Ridge
// and fights Rooney Lee for hours; Pleasonton orders everyone back. Style W borrow look (LOCK v2 = r22), smoke preset "musket.day" (carbines).
// Build (from buford/): python3 kit/build_scene.py m2c brandy m2-5 m2-6 --borrow
// Map `brandy` (z13) = Stuart #25 m3c coordinates, colours SWAPPED. Map px: St. James Church 1465,649; Yew Ridge 1429,513 (LOW +-1200 m);
//   Fleetwood (house) 1365,729, the ridge 1314,611 -> 1385,740; Brandy Station 1303,797; the Kelly's Ford road (baked `kelly`); Beverly's Ford 1603,491.
// FACTS (FACT_NOTES move 2): late morning Gregg's wing reached Brandy Station behind Stuart; Stuart turned brigades south to save Fleetwood Hill
//   (his HQ); Buford swung part of his force north onto Yew Ridge and fought Rooney Lee's brigade for hours along stone walls, pushing it back
//   toward Fleetwood; mid-afternoon Pleasonton ordered the withdrawal across the river; Stuart kept Fleetwood Hill. Late afternoon light (no weather).
// Beats (spoken words, scene s; voice pauses 0.94-1.23, 3.04-3.48, 4.31-4.73, 8.11-8.39, 9.26-9.90, 11.33-11.88, 13.99-14.25, 16.14-16.58,
//   19.71-20.15, 22.64-22.87, 24.47-25.30 | m2-6 from 25.26: 26.79-27.16, 29.57-30.18, end 31.79-32.56):
//   frame 0 = m2b's end (the St. James line, the guns, Stuart at Fleetwood; Buford's line in the fields, his banner). "Late in the morning": the
//   plaque Late morning. "Gregg's wing": the camera pulls out, three blue boxes march up the Kelly's Ford road (tag GREGG) to Brandy Station;
//   "behind Stuart": his banner shakes. "turn his brigades south": two red boxes gallop south to the hill (dust), the church line shifts;
//   "Fleetwood Hill": label + gold ring; "That was Buford's chance": his banner pulses; "swung half his force around to the north": two blue boxes
//   ride north-west; "Yew Ridge": label; "Rooney Lee's brigade": two red boxes + tag ROONEY LEE; "stone walls": an ink wall line between them;
//   blue carbine volley in the pause after "brigade," (16.14), red volley after "fields," (19.71); "pushed it back toward Fleetwood": the red
//   boxes fall back south (dust), the blue follow. m2-6 (late afternoon light): "Pleasonton ordered": his banner at the ford; "back across the
//   river": Buford's boxes ride back over Beverly's Ford, Gregg's down the Kelly's Ford road (dust) + thin blue arrows; "Stuart kept Fleetwood
//   Hill": his banner pulses, the red boxes on the hill pulse, a gold ring.
{
const P5 = "m2-5", P6 = "m2-6";
const T_LATE = at(P5, "Late in the morning"), T_GW = at(P5, "Gregg's wing"), T_BEH = at(P5, "behind Stuart"), T_TURN = at(P5, "turn his brigades south"),
  T_FW = at(P5, "Fleetwood Hill"), T_CHANCE = at(P5, "That was Buford's chance"), T_SWING = at(P5, "He swung half"), T_YEW = at(P5, "Yew Ridge"),
  T_HOURS = at(P5, "for hours"), T_RL = at(P5, "Rooney Lee's brigade"), T_WALLS = at(P5, "along stone walls"), T_PUSH = at(P5, "pushed it back");
const T_ORD = at(P6, "Pleasonton ordered"), T_BACK = at(P6, "back across the river"), T_KEPT = at(P6, "Stuart kept Fleetwood");
const V1 = 16.17, V2 = 19.74;   // pauses 16.14-16.58 (blue), 19.71-20.15 (red)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03 });
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280);
LIGHT("day", 0.05, 0.1, 0.4);   // start value (late morning)
LIGHT("afternoon", T_ORD - 0.6, 2.4, 0.35);   // the middle of the afternoon
const C0 = [1480, 580, 1.9], CEND = [1600, 700, 1.25];   // C0 = m2b's last framing; CEND = m2d frame 0
const _CK = [[0, ...C0], [T_GW - 0.2, 1478, 590, 1.88], [T_GW + 1.6, 1520, 700, 1.5, "power2.inOut"], [T_TURN, 1500, 690, 1.52],
  [T_FW + 0.4, 1420, 640, 1.7, "power2.inOut"], [T_CHANCE + 0.2, 1425, 620, 1.72], [T_SWING + 1.0, 1425, 545, 1.9, "power2.inOut"],
  [T_PUSH + 0.6, 1410, 560, 1.88, "sine.inOut"], [T_ORD - 0.2, 1415, 565, 1.86], [T_ORD + 1.8, ...CEND, "power2.inOut"], [END, ...CEND]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const GRING = (p, t, until, r = 46) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, p[0], p[1], {}));
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (m2b's watch 4:30 on screen at frame 0) -> Late morning; THE ARMIES
BW.time(0, { hands: "04:30", header: "9 JUNE 1863", label: "Dawn" });
{ const pc = BW.O.root.querySelector(".pclock"); if (pc) { let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); } }
BW.time(T_LATE + 0.1, { header: "9 JUNE 1863", label: "Late morning" }); SFX("tick", T_LATE + 0.2);
BW.time(T_ORD + 0.1, { header: "9 JUNE 1863", label: "Afternoon" }); SFX("tick", T_ORD + 0.2);
BW.legend(0, END + 1, [{ name: "Union", sub: "Pleasonton's cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m2b's end
const RD0 = { cL: [1400, 598], pk: [1445, 590], cJ: [1490, 580], cH: [1380, 640], hq: [1372, 700] };
Object.entries(RD0).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
UNIT("a1", "british", [1330, 560], "artillery", { ech: "" }); UNIT("a2", "british", [1548, 572], "artillery", { ech: "" });
const STU = BANNER("stuart", "Jeb Stuart", "gb", "hq", 0, { side: "up" });
const BL0 = { dv: [1440, 520, "cavalry"], b3: [1492, 508, "cavalry"], bi: [1545, 500, "infantry"], bu: [1596, 470, "cavalry"] };
Object.entries(BL0).forEach(([id, [x, y, ty]]) => UNIT(id, "allies", [x, y], ty, { ech: id === "bu" ? "" : "X" }));
const BUF = BANNER("buford", "John Buford", "us", "bu", 0, { side: "ne" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "Late in the morning, Gregg's wing reached Brandy Station, behind Stuart": the column up the Kelly's Ford road (from off frame)
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();   // Kelly's -> Brandy Station
const CUM = KR.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - KR[i - 1][0], p[1] - KR[i - 1][1]) : 0), a), []);
const PT = (d) => { for (let i = 1; i < KR.length; i++) if (CUM[i] >= d) { const k = (d - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  return [KR[i - 1][0] + (KR[i][0] - KR[i - 1][0]) * k, KR[i - 1][1] + (KR[i][1] - KR[i - 1][1]) * k]; } return KR[KR.length - 1].slice(); };
const DOF = (p) => { let b = 0, bd = 1e9; KR.forEach((q, i) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; b = i; } }); return CUM[b]; };
const SUB = (d0, d1) => [PT(d0), ...KR.filter((p, i) => CUM[i] > d0 && CUM[i] < d1), PT(d1)];
const DH = DOF([1430, 760]), D0 = DOF([1830, 920]), GAP = 62;
const COL = { g1: 0, g2: 1, gi: 2 };
Object.entries(COL).forEach(([id, k]) => { UNIT(id, "allies", PT(D0 - k * GAP), id === "gi" ? "infantry" : "cavalry", { ech: "X", name: id === "g1" ? "GREGG" : undefined, nameAt: T_GW + 0.1 });
  march(id, SUB(D0 - k * GAP, DH - k * GAP), 0.2 + k * 0.1, T_BEH + 0.4, { trail: false, dustSize: 20, dustOp: 0.45, n: 40 }); });
tl.fromTo(STU.firstElementChild, { rotation: 0 }, { rotation: 6, duration: 0.08, yoyo: true, repeat: 5, ease: "none", transformOrigin: "50% 100%", immediateRender: false }, T_BEH + 0.1);
SFX("hit", T_BEH + 0.15);
// "and Stuart had to turn his brigades south": two brigades gallop back to the hill (dust); the church line shifts; the near gun limbers back
const SO = { cJ: [[1490, 580], [1450, 610], [1380, 615], [1318, 655]], pk: [[1445, 590], [1400, 625], [1340, 680], [1300, 722]] };
march("cJ", SO.cJ, T_TURN + 0.05, 2.6, { trail: true, dustSize: 22, dustOp: 0.5 });
march("pk", SO.pk, T_TURN + 0.25, 2.8, { trail: true, dustSize: 22, dustOp: 0.5 });
march("cL", [[1400, 598], [1430, 612]], T_TURN + 0.6, 1.6, { trail: false, dustSize: 16, dustOp: 0.35 });
march("a1", [[1330, 560], [1360, 600], [1420, 640], [1482, 630]], T_TURN + 0.4, 2.4, { trail: false, dustSize: 14, dustOp: 0.3 });
// "to save Fleetwood Hill, his headquarters": label + gold ring on the hill
PLACE_LABEL("Fleetwood Hill", [1335, 668], T_FW + 0.05, { dx: -150, dy: -10, size: 26 });
GRING([1360, 690], T_FW + 0.15, T_CHANCE + 0.6, 78); SFX("hit", T_FW + 0.3);
// "That was Buford's chance": his banner pulses
PULSE(BUF.firstElementChild, T_CHANCE + 0.15, 1.15);
// "He swung half his force around to the north, onto a ridge called Yew Ridge": two blue boxes ride north-west; the infantry holds the fields
const YR = { dv: [1398, 462], b3: [1452, 446] };
march("dv", [[1440, 520], [1425, 495], YR.dv], T_SWING + 0.1, 2.6, { trail: false, dustSize: 20, dustOp: 0.45 });
march("b3", [[1492, 508], [1475, 470], YR.b3], T_SWING + 0.3, 2.6, { trail: false, dustSize: 20, dustOp: 0.45 });
PLACE_LABEL("Yew Ridge", [1425, 418], T_YEW + 0.05, { dx: 0, dy: -10, size: 24 });
// "Rooney Lee's brigade": two red boxes on the slope south of the ridge + tag ROONEY LEE
const RL = { rl1: [1386, 512], rl2: [1440, 496] };
const T_RLW = Math.min(T_RL + 0.1, 15.45);   // "Rooney Lee's brigade," ends at the 16.14 pause (the proportional estimate runs late here)
Object.entries(RL).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "X", t: 13.7 + i * 0.15, name: id === "rl1" ? "ROONEY LEE" : undefined, nameAt: T_RLW }));
tl.to(B.units.rl1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_ORD - 0.3);
// "along stone walls": an ink wall line between the two lines
inkTrace([[1362, 490], [1395, 484], [1428, 476], [1470, 466]], T_WALLS + 0.05, T_PUSH - 0.2, 2.2).setAttribute("stroke", "#5a5048");
// carbine volleys in the pauses: blue after "brigade," (16.14), red after "fields," (19.71)
VFRONT([YR.dv, YR.b3], [1414, 504], V1, { seed: 521, shake: ["rl1", "rl2"] });
BW.hit("rl1", V1 + 0.35, { from: YR.dv, at: RL.rl1, loss: 0.08, marks: 2, until: END });
BW.hit("rl2", V1 + 0.45, { from: YR.b3, at: RL.rl2, loss: 0.08, marks: 2, until: END });
VFRONT([RL.rl1, RL.rl2], [1425, 454], V2, { seed: 522, shake: ["dv", "b3"] });
BW.hit("dv", V2 + 0.35, { from: RL.rl1, at: YR.dv, loss: 0.06, marks: 1, until: END });
// "and pushed it back toward Fleetwood": the red boxes fall back south (dust), the blue boxes follow
const RL2 = { rl1: [1322, 574], rl2: [1390, 562] }, YR2 = { dv: [1352, 516], b3: [1418, 504] };
Object.entries(RL2).forEach(([id, p], i) => march(id, [RL[id], p], Math.max(T_PUSH, V2 + 0.6) + i * 0.12, 1.8, { trail: false, dustSize: 20, dustOp: 0.45 }));
Object.entries(YR2).forEach(([id, p], i) => march(id, [YR[id], p], Math.max(T_PUSH, V2 + 0.6) + 0.4 + i * 0.12, 1.8, { trail: false, dustSize: 18, dustOp: 0.4 }));
// m2-6 "But in the middle of the afternoon, Pleasonton ordered everyone back across the river": his banner at the ford; the wings ride back
BANNER("pleasonton", "Alfred Pleasonton", "us", "bi", T_ORD + 0.05, { side: "se" }); SFX("hit", T_ORD + 0.1);
const HOME = { dv: [[1352, 516], [1450, 500], [1544, 532], [1603, 491], [1650, 462]], b3: [[1418, 504], [1500, 500], [1560, 512], [1603, 491], [1668, 520]],
  bi: [[1545, 500], [1575, 500], [1603, 491], [1660, 492], [1735, 500]], bu: [[1596, 470], [1650, 445], [1705, 445]] };
Object.entries(HOME).forEach(([id, pts], i) => march(id, pts, T_BACK + 0.05 + i * 0.15, END - T_BACK - 0.4 - i * 0.1, { trail: false, dustSize: 18, dustOp: 0.4 }));
Object.entries(COL).forEach(([id, k], i) => march(id, SUB(DH - k * GAP - 200, DH - k * GAP).reverse(), T_BACK + 0.2 + i * 0.12, END - T_BACK - 0.4, { trail: false, dustSize: 18, dustOp: 0.4 }));
arw({ pts: [[1560, 520], [1600, 495], [1650, 478]], side: "carth", t: T_BACK + 0.3, dur: 1.0, width: AW(1.3, 9) });
arw({ pts: KR.filter((p, i, a) => CUM[i] > DH - 300 && CUM[i] < DH - 60 && i % 2 === 0).reverse(), side: "carth", t: T_BACK + 0.5, dur: 1.2, width: AW(1.3, 9) });
// "Stuart kept Fleetwood Hill": his banner pulses, the red boxes on the hill pulse, a gold ring
PULSE(STU.firstElementChild, T_KEPT + 0.15, 1.15);
["cJ", "pk", "hq", "rl1", "rl2"].forEach((id, i) => PULSE(BLK(id), T_KEPT + 0.3 + i * 0.07, 1.15));
GRING([1360, 690], T_KEPT + 0.2, END + 1, 82);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.9, wind: [-34, 25] }) });
}
