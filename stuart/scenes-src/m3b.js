// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-custer-ref/m3c.js.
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
// M3B (m3-3), Jeb Stuart #25, MOVE 3 THE HILL: Buford out of the fog at Beverly's Ford, dawn 9 June 1863; the fight at St. James Church.
// Style W borrow look (LOCK v2 = r22), smoke preset "musket.day" (carbine volleys).
// Build (from stuart/): python3 kit/build_scene.py m3b brandy m3-3 m3-3 --borrow
// Map `brandy` (z13). Map px: Beverly's Ford 1597,491 (the ford road runs SW 1597,491 -> 1539,534 -> 1499,585 -> St. James Church 1465,649);
//   big woods 1490-1580 x 580-690, small woods 1440-1490 x 580-620; Fleetwood 1365,729.
// FACTS (FACT_NOTES move 3): Buford across Beverly's Ford ~4:30 AM in fog [V]; into the camps, Stuart surprised; his brigades formed near St. James
//   Church with the horse artillery (Beckham) and stopped Buford in the open; Pleasonton came across with Buford's wing. Fog only near the ford at
//   dawn (a light pale wash, gone before the church fight). No other weather.
// Beats (spoken words, scene s):
//   frame 0 = m3a's last framing (camps, Stuart's banner at Fleetwood, Buford's wing on the far bank with Pleasonton's banner); dawn light + a pale
//   fog wash on the ford. "ninth of June": plaque 9 JUNE 1863; "half past four in the morning": the watch 4:30. "Buford's troopers came across
//   Beverly's Ford out of the fog": BUFORD's box crosses the ford and rides down the road (dust), the infantry box and Pleasonton's box follow;
//   "into Stuart's camps": the nearest camp box (Jones) is hit and falls back. "Stuart was caught by surprise": his banner shakes.
//   "his brigades formed fast": the three camp boxes form a line north of the church (dust); "St. James Church": label; "his horse artillery":
//   two blue kit gun boxes on the flanks; the red wing deploys opposite; carbine volley from the blue line in the pause after "artillery,"
//   (16.45) and after "open fields." (19.10): the red boxes are hit. "Stuart rode forward": his HQ box + banner rides up from Fleetwood to the
//   church; "the whole fight turned north, toward Buford": the blue line pushes north (dust) + a thin blue arrow north.
// Voice pauses (scene s): 3.21-3.63, 8.33-8.93, 10.87-11.36, 13.17-13.55, 16.41-16.78, 19.07-19.61, 23.64-.
{
const P = "m3-3";
const T_9 = at(P, "ninth of June"), T_430 = at(P, "half past four"), T_BUF = at(P, "Buford's troopers"), T_FOG = at(P, "out of the fog"),
  T_CAMPS = at(P, "into Stuart's camps"), T_SURP = at(P, "caught by surprise"), T_FORM = at(P, "his brigades formed"), T_CH = at(P, "St. James Church"),
  T_ART = at(P, "horse artillery"), T_STOP = at(P, "they stopped Buford"), T_OPEN = at(P, "open fields"), T_RODE = at(P, "Stuart rode forward"),
  T_TURN = at(P, "the whole fight turned"), T_TOW = at(P, "toward Buford");
const V1 = 16.41, V2 = 19.1;   // voice pauses 16.41-16.78, 19.07-19.61 (full r2 B3: V1 on film frame 16770, its ripple ends by 16779 = before "they stopped")
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03, light: "morning" });   // F2 r1: cloud shadows halved
// F2 r1 (critic A 2): Fleetwood Hill as a painted relief ridge (tools/make_fleetwood_ridge.py: the 2e painted-relief manner, NW-lit crest,
//   soft SE shade, no hachures; spine from the GEO line GNIS summit 1314,611 -> Fleetwood Heights Rd 1385,740, set on the crest the units hold)
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const RIDGE = (t = 0, until) => MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280, t, until);
RIDGE(0);

LIGHT("day", T_FORM, 4.0, 0.4);
const C0 = [1450, 615, 1.8], CEND = [1440, 590, 1.9];   // C0 = m3a's last framing; CEND = m3c frame 0
const _CK = [[0, ...C0], [T_BUF - 0.3, 1460, 600, 1.85], [T_CAMPS + 0.4, 1500, 560, 2.0, "power2.inOut"], [T_FORM, 1496, 562, 2.0],
  [T_CH + 0.4, 1470, 575, 2.0, "power2.inOut"], [V2 + 0.5, 1466, 578, 2.02], [T_RODE + 0.4, 1440, 590, 1.9, "power2.inOut"], [END, ...CEND]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque: m3a's JUNE 1863 at frame 0; the day on "ninth of June", the watch on "half past four"
BW.dateNow("JUNE 1863");
BW.date("9 JUNE 1863", T_9 + 0.05); SFX("tick", T_9 + 0.15);
BW.time(T_430 + 0.1, { hands: "04:30", header: "9 JUNE 1863", label: "Dawn" }); SFX("tick", T_430 + 0.2);
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "Buford's wing", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3a's end: the camps (Stuart's banner on his HQ at Fleetwood), Buford's wing on the far bank (BUFORD tag, Pleasonton's banner)
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X" }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" });
const RW = { b1: [1655, 465, "cavalry"], b2: [1712, 498, "cavalry"], bi: [1700, 432, "infantry"] };
Object.entries(RW).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: "X", name: id === "b1" ? "BUFORD" : undefined, nameAt: 0 }));
const PLB = BANNER("pleasonton", "Alfred Pleasonton", "gb", "b2", 0, { side: "se" });
// the dawn fog: a light pale wash on the ford only, gone before the church fight
{ const F = GG.pin(`<div style="position:absolute;left:-170px;top:-120px;width:340px;height:240px;border-radius:50%;background:radial-gradient(closest-side,rgba(236,236,226,.5),rgba(236,236,226,.28) 55%,rgba(236,236,226,0))"></div>`, 1598, 488, {});
  gsap.set(F, { autoAlpha: 1 }); tl.to(F, { autoAlpha: 0, duration: 3.0, ease: "sine.inOut" }, T_FOG + 0.6); }
// "Buford's troopers came across Beverly's Ford out of the fog, and into Stuart's camps": over the ford and down the road (dust)
const HIT = [1576, 514];
march("b1", [RW.b1.slice(0, 2), [1622, 480], [1597, 491], [1586, 503], HIT], T_BUF + 0.05, T_CAMPS - T_BUF - 0.1, { trail: false, dustSize: 20, dustOp: 0.45 });
BW.hit("cJ", T_CAMPS + 0.15, { from: HIT, at: CAMP.cJ, loss: 0.08, marks: 1, until: END });
// the camp box falls back south-west to the church line
const J = { cL: [1400, 585], cH: [1445, 575], cJ: [1490, 563] };
march("cJ", [CAMP.cJ, [1508, 556], J.cJ], T_CAMPS + 0.7, 1.4, { trail: false, dustSize: 18, dustOp: 0.4 });
march("bi", [RW.bi.slice(0, 2), [1640, 462], [1600, 486], [1560, 508], [1500, 520], [1440, 526]], T_FOG, T_STOP - T_FOG - 2.0, { trail: false, dustSize: 16, dustOp: 0.3 });
march("b2", [RW.b2.slice(0, 2), [1650, 476], [1604, 488], [1572, 500], [1540, 500]], T_CAMPS + 0.3, T_STOP - T_CAMPS - 1.2, { trail: false, dustSize: 18, dustOp: 0.4 });
// "Stuart was caught by surprise": his banner shakes
tl.fromTo(STU.firstElementChild, { rotation: 0 }, { rotation: 6, duration: 0.08, yoyo: true, repeat: 5, ease: "none", transformOrigin: "50% 100%", immediateRender: false }, T_SURP + 0.1);
SFX("hit", T_SURP + 0.15);
// "But his brigades formed fast": the three camp boxes form a line north of the church (facing the ford road)
march("cL", [CAMP.cL, J.cL], T_FORM + 0.05, 1.5, { trail: false, dustSize: 18, dustOp: 0.4 });
march("cH", [CAMP.cH, [1350, 650], [1410, 600], J.cH], T_FORM + 0.1, 2.2, { trail: false, dustSize: 18, dustOp: 0.4 });
// the red wing deploys opposite (b1 west along the front), the marches end >= 0.3 s before the first volley
const RL = { bi: [1440, 526], b1: [1490, 512], b2: [1540, 500] };
march("b1", [HIT, [1530, 518], RL.b1], T_FORM + 0.4, 2.4, { trail: false, dustSize: 18, dustOp: 0.35 });
PLACE_LABEL("St. James Church", [1465, 649], T_CH + 0.05, { dx: 0, dy: 24, size: 24 });
// "with his horse artillery": two blue kit gun boxes on the flanks
UNIT("a1", "allies", [1348, 578], "artillery", { ech: "", t: T_ART + 0.05 });
UNIT("a2", "allies", [1546, 562], "artillery", { ech: "", t: T_ART + 0.2 });
// carbine volleys from the blue line in the pauses; the red boxes are hit
VFRONT([J.cL, J.cH, J.cJ], [1490, 512], V1, { seed: 331, shake: ["bi", "b1"], span: 0.22 });
BW.hit("bi", V1 + 0.35, { from: J.cH, at: RL.bi, loss: 0.08, marks: 2, until: END });
BW.hit("b1", V1 + 0.45, { from: J.cJ, at: RL.b1, loss: 0.08, marks: 2, until: END });
VFRONT([J.cL, J.cH, J.cJ], [1500, 508], V2, { seed: 332, shake: ["b1", "b2"] });
BW.hit("b1", V2 + 0.35, { from: J.cH, at: RL.b1, loss: 0.1, marks: 2, shaken: true, until: END });
BW.hit("b2", V2 + 0.45, { from: J.cJ, at: RL.b2, loss: 0.08, marks: 2, until: END });
// "Stuart rode forward": his HQ box + banner rides up from Fleetwood toward the church line (west of the church)
march("hq", [CAMP.hq, [1368, 672], [1365, 640]], T_RODE + 0.05, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 });
// "the whole fight turned north, toward Buford": the blue line pushes north (dust), the red line gives ground; a thin blue arrow north
const J2 = { cL: [1402, 568], cH: [1447, 558], cJ: [1492, 546] }, RL2 = { bi: [1438, 508], b1: [1490, 494], b2: [1542, 484] };
Object.entries(J2).forEach(([id, p], i) => march(id, [J[id], p], T_TURN + 0.1 + i * 0.1, 1.4, { trail: false, dustSize: 18, dustOp: 0.4 }));
Object.entries(RL2).forEach(([id, p], i) => march(id, [RL[id], p], T_TURN + 0.3 + i * 0.1, 1.4, { trail: false, dustSize: 16, dustOp: 0.3 }));
arw({ pts: [[1445, 540], [1455, 505], [1475, 470], [1505, 440]], side: "carth", t: T_TOW - 0.1, dur: 1.0, width: AW(1.9, 9) });
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.0, wind: [-34, 25] }) });
}
