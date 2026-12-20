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
// M2A (m2-1), Hancock #26, MOVE 2 THE FIVE MINUTES: summer 1863, Hancock's Second Corps; 1 July: Lee's army strikes and breaks two Union corps
// north and west of Gettysburg; Lee wants the high ground south of the town before the rest of the Union army arrives. Style W borrow look
// (LOCK v2 = r22), content only, smoke preset "musket.day". Build (from hancock/): python3 kit/build_scene.py m2a gettys m2-1 m2-1 --borrow
// Map `gettys` (z14, 136 px/km). Map px (PLACES): Gettysburg 1077,616 (baked name W of the town ~916-1056 x 616-632: keep off); Cemetery Hill
//   1097,753; Culp's Hill 1194,783; Lutheran Seminary 930,605; railroad cut 878,507; the Taneytown road runs S from the hill (~1100 x 800-1600).
// FACTS (FACT_NOTES move 2): II Corps ~11,000; 1 Jul: Hill from the west and Ewell (Rodes from the NW, Early from the NE) broke the I Corps
//   (McPherson's Ridge, W) and the XI Corps (N of the town); both fell back through the town to Cemetery Hill; Lee asked Ewell to take the hill
//   "if practicable". II Corps was marching up from Taneytown (S, off the map): shown as three boxes on the Taneytown road at the south edge.
// ARCHIVE INSERT (coordinator 2026-12-18): from "In other words," (~19.2) to the paragraph end the Cemetery Hill gatehouse photo covers the map:
//   every beat (title card, plaque, Lee banner, the attack, the ring on the hill) is BEFORE it. "Cemetery Hill" is spoken only under the photo,
//   so NO carved label (nothing before its word): the gold ring marks "the high ground south of the town" on its own words instead.
// Voice (voice.wav pauses, scene s): 1.86-2.19, 3.96-4.33, 5.86-6.55, 7.77-8.09, 11.69-12.32 (after "and broke them."), 15.93-16.35,
//   18.67-19.24, 20.05-20.44, 24.62-25.41 (end).
// Beats: frame 0 the title card MOVE 2 / THE FIVE MINUTES alone over the southern field (Taneytown road); "summer of eighteen sixty-three":
//   plaque SUMMER 1863; "Hancock commanded the Second Corps": three blue boxes drop in on the Taneytown road + Hancock's banner; "eleven thousand":
//   caption; "first of July": plaque 1 JULY 1863, the camera runs north to the town, the I Corps (W) and XI Corps (N) boxes in line; "Lee's
//   army": red boxes drop in W and N + Lee's banner (W); "struck two Union corps": the red boxes close in (trails); red volleys in the pause
//   after "broke them." (11.72 / 11.86), the blue boxes are hit and fall back through the town onto the hill (dust); "the high ground south of
//   the town": gold ring on the hill; "if it could be done": the red boxes north of the town halt and pulse; "before the rest of the Union army
//   arrived": the II Corps boxes march north up the Taneytown road (camera pulls back). Under the photo: the camera eases in on the hill.
//   Last frame (1090,720 x2.4) = m2b frame 0.
{
const P = "m2-1";
const T_SUM = at(P, "summer of eighteen sixty-three"), T_HAN = at(P, "Hancock commanded"), T_11K = at(P, "eleven thousand"), T_JUL = at(P, "On the first of July"),
  T_1ST = at(P, "first of July"), T_LEE = at(P, "Lee's army"), T_STRUCK = at(P, "struck two Union corps"), T_BROKE = at(P, "and broke them"), T_HIGH = at(P, "the high ground"),
  T_IF = at(P, "if it could be done"), T_REST = at(P, "before the rest of the Union army"), T_OW = at(P, "In other words");
const V1 = 11.72, V2 = 11.86;   // the pause after "and broke them." (11.69-12.32)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const _CK = [[0, 1070, 1180, 1.5], [T_HAN, 1070, 1190, 1.5], [T_11K + 0.6, 1075, 1230, 1.6, "sine.inOut"], [T_1ST + 1.4, 1000, 600, 1.75, "power2.inOut"],
  [T_BROKE, 990, 595, 1.8, "sine.inOut"], [T_HIGH + 1.0, 1035, 650, 1.75, "power2.inOut"], [T_REST, 1040, 660, 1.72],
  [T_REST + 1.1, 1065, 790, 1.42, "power2.inOut"], [T_OW + 0.6, 1070, 790, 1.42], [END - 0.6, 1090, 720, 2.4, "power2.inOut"], [END, 1090, 720, 2.4, "none"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  // fix r1 (critic A 11: white V/Y curls = the auto-aimed jets converging on the nearest box): every musket fires straight ahead, square to the front
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE FIVE MINUTES</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_HAN - 0.1 });
// fix r1 (critic A): the plaque's own year / day lines (was one overflowing line "SUMMER 1863")
BW.date("SUMMER 1863", T_SUM + 0.6, null, true, { month: "1863", day: "Summer", note: "x" }); SFX("tick", T_SUM + 0.7);
BW.date("1 JULY 1863", T_1ST + 0.5); SFX("tick", T_1ST + 0.6);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Hancock commanded the Second Corps, about eleven thousand men": three blue boxes on the Taneytown road (marching up from Taneytown) + his banner
const II = { c1: [1112, 1300], c2: [1104, 1370], c3: [1098, 1440] };
Object.entries(II).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_HAN + 0.1 + i * 0.12 }));
const HAN = BANNER("hancock", "Winfield Scott Hancock", "us", "c1", T_HAN + 0.15, { side: "ne", until: T_1ST + 0.6 });
B.caption("ABOUT 11,000 MEN", T_11K + 0.1, T_JUL - 0.1);
Object.keys(II).forEach((id, i) => PULSE(BLK(id), T_11K + 0.2 + i * 0.08, 1.15));
// "On the first of July, Lee's army struck two Union corps at Gettysburg": the I Corps on the ridge west of the town, the XI Corps north of it
const BL = { i1: [842, 540], i2: [836, 612], i3: [860, 690], x1: [1010, 478], x2: [1092, 464], x3: [1176, 486] };
Object.entries(BL).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_1ST + 0.5 + i * 0.1 }));
// Lee's army: Hill from the west (Chambersburg Pike), Rodes from the north-west, Early from the north-east
const RD0 = { h1: [640, 520], h2: [628, 610], h3: [650, 700], e1: [900, 330], e2: [1110, 318], e3: [1250, 360] };
Object.entries(RD0).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_LEE + 0.05 + i * 0.1 }));
const LEE = BANNER("lee", "Robert E. Lee", "gb", "h2", T_LEE + 0.2, { side: "sw" });
// "struck": the red boxes close in (end >= 0.35 s before the first volley)
// fix r1: each red box closes to ~42-47 map px (~80 screen px at x1.8) square in front of its blue box, so the volley reads as one band
const RD1 = { h1: [800, 536], h2: [794, 612], h3: [818, 690], e1: [1002, 432], e2: [1094, 420], e3: [1180, 442] };
Object.entries(RD1).forEach(([id, p], i) => march(id, [RD0[id], p], T_STRUCK + 0.2 + i * 0.08, V1 - 0.4 - (T_STRUCK + 0.2 + i * 0.08), { trail: false, dustSize: 18, dustOp: 0.45 }));
// red volleys in the pause after "and broke them.": the blue lines are hit and fall back through the town onto the hill
VFRONT([RD1.h1, RD1.h2, RD1.h3], [840, 612], V1, { seed: 211, shake: ["i1", "i2", "i3"] });
VFRONT([RD1.e1, RD1.e2, RD1.e3], [1092, 470], V2, { seed: 212, shake: ["x1", "x2", "x3"] });
["i1", "i2", "i3"].forEach((id, k) => BW.hit(id, V1 + 0.4 + k * 0.05, { from: RD1["h" + (k + 1)], at: BL[id], loss: 0.08, marks: 2, shaken: true, until: END + 1 }));
["x1", "x2", "x3"].forEach((id, k) => BW.hit(id, V2 + 0.4 + k * 0.05, { from: RD1["e" + (k + 1)], at: BL[id], loss: 0.08, marks: 2, shaken: true, until: END + 1 }));
const HILL = { i1: [1036, 742], i2: [996, 792], i3: [1058, 806], x1: [1098, 734], x2: [1160, 748], x3: [1124, 806] };
const VIA = { i1: [[960, 548], [1100, 580]], i2: [[960, 690], [1030, 720]], i3: [[960, 730]], x1: [[1100, 560]], x2: [[1150, 600]], x3: [[1150, 640]] };
Object.keys(HILL).forEach((id, i) => march(id, [BL[id], ...VIA[id], HILL[id]], V1 + 0.75 + i * 0.12, 3.0, { trail: false, dustSize: 18, dustOp: 0.45 }));
// the red boxes follow to the edges of the town and stop there
const RD2 = { h1: [866, 528], h2: [870, 668], h3: [912, 720], e1: [1000, 440], e2: [1110, 440], e3: [1222, 462] };
Object.entries(RD2).forEach(([id, p], i) => march(id, [RD1[id], p], V2 + 0.9 + i * 0.1, 2.6, { trail: false, dustSize: 16, dustOp: 0.4 }));
// "Lee wanted the high ground south of the town taken": the gold ring on the hill (no carved name: "Cemetery Hill" is spoken under the photo)
const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-64px;top:-64px;width:128px;height:128px;border-radius:50%;border:5px solid #e8c25a;box-shadow:0 0 18px 4px rgba(232,194,90,.55)"></div></div>`, 1090, 768, {});
gsap.set(RING, { autoAlpha: 0 });
tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_HIGH + 0.1);
tl.fromTo(RING.firstElementChild, { scale: 0.5 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_HIGH + 0.1);
tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_IF + 2.6);
// "if it could be done": the red boxes north of the town halt and pulse (Ewell's "if practicable")
["e1", "e2", "e3"].forEach((id, i) => PULSE(BLK(id), T_IF + 0.15 + i * 0.08, 1.15));
PULSE(LEE.firstElementChild, T_IF + 0.4, 1.1);
// "before the rest of the Union army arrived": the Second Corps marches north up the Taneytown road toward the hill
const IIN = { c1: [1102, 1040], c2: [1096, 1104], c3: [1092, 1168] };
Object.entries(IIN).forEach(([id, p], i) => march(id, [II[id], p], T_REST - 0.1 + i * 0.1, 2.5, { trail: false, dustSize: 16, dustOp: 0.45 }));
// (from "In other words," - r2: on the map, the photo ends at "arrived."): the focus light on the hill, the camera eases in (= m2b frame 0)
focus([1090, 768], 120, T_OW + 0.1, END);
// r2 fix (critic B r2 N2): the insert now ends at "arrived." -> "Cemetery Hill" is spoken on the map: the gold ring comes back and the carved label
// lands on its word ("whoever held Cemetery Hill by nightfall")
{ const T_CH = at(P, "Cemetery Hill");
  tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_CH - 0.05);
  tl.fromTo(RING.firstElementChild, { scale: 0.6 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_CH - 0.05);
  tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_CH + 3.2);
  PLACE_LABEL("Cemetery Hill", [1097, 753], T_CH + 0.05, { dx: 0, dy: 112, size: 30 }); }
// THE ARMIES (after both sides are on the map); stays to the cut (m2b opens with it up)
BW.legend(T_LEE + 1.4, END + 1, [{ name: "Union", sub: "Meade's army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
if (GD.var.audit) LABEL_AUDIT([3, 7, 10, 13, 16, 18.5], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.8, wind: [40, -14] }) });
}
