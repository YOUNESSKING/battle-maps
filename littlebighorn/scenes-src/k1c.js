// ---- LBH COMMON (same block in k1b..k2c): flash-sync volley wrapper + camera holds (Hancock m2a pattern), the village lodges, VFRONT ----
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
// VFRONT: one volley along the whole front of `boxes` (map px) toward `foe`, every carbine square to the front (no converging jets)
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 75 / s, y + d[1] * 75 / s] }); };   // fix r1: muzzle-to-target ~75 screen px
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// the village (Custer #23 end.js): lodge marks along the WEST bank, village south 1686,1234 .. north 1335,638
const LODGE_LINES = [[[1652, 1286], [1630, 1186], [1590, 1112], [1530, 1062], [1460, 1052], [1408, 980], [1380, 906], [1344, 870]], [[1290, 712], [1268, 660], [1250, 616]]];
const LODGES = [];
LODGE_LINES.forEach((L, li) => { const tot = LEN(L), n = Math.round(tot / 13); for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1;
  while (i < L.length - 1 && d > Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])) { d -= Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); i++; }
  const a = L[i - 1], b = L[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
  [-1, 1].forEach((side, r) => { const h = Math.sin((k * 7 + r * 3 + li * 11) * 12.9898) * 43758.5453, j = h - Math.floor(h);
    LODGES.push([a[0] + (b[0] - a[0]) * q + nx * side * (10 + 8 * j) + (j - 0.5) * 6, a[1] + (b[1] - a[1]) * q + ny * side * (10 + 8 * j)]); }); } });
const LODGE_SVG = `<svg width="15" height="17" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/><path d="M-1.2 -9.6 L0 -7.6 L1.2 -9.6" stroke="#3a2a18" stroke-width=".6" fill="none"/></svg>`;
const VILLAGE = () => LODGES.map(([x, y]) => { const el = GG.pin(LODGE_SVG, x, y, {}); gsap.set(el, { autoAlpha: 1 }); return el; });
const ARMIES = [{ name: "7th Cavalry", sub: "Custer's regiment", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }];
const RENO_HILL = [1766, 1050];
// ---- end LBH COMMON ----
// K1C (ch1-5), Battle 27 "After the Little Bighorn", CHAPTER 1: Custer's five companies on the ridge north; the warriors cross the river and come
// from below and from the north; Lame White Man ("Come. We can kill all of them."), killed in the fight; in less than an hour Custer and every man
// with him dead on Last Stand Hill. Respectful: deaths = boxes fading (BW.wipe), no slam, no "massacre".
// Style W borrow look (LOCK v2 = r22), content only, smoke preset "musket.day".
// Build (from littlebighorn/): python3 kit/build_scene.py k1c lbh ch1-5 ch1-5 --borrow
// Map `lbh`: Last Stand Hill 1182,224; Calhoun Hill 1295,329; Battle Ridge 1229,268; Keogh 1249,279; Deep Ravine 1142,309; Greasy Grass Ridge
//   1225,409; Ford B (Medicine Tail) 1306,603; Nye-Cartwright 1536,457; the north lodges 1250-1290 x 616-712 (W bank).
// FACTS (FACT_NOTES A): five companies, ~210 men (spoken); warriors crossed and attacked from below (Medicine Tail / Deep Ravine side) and from
//   the north; Lame White Man, Southern Cheyenne (lived with the Northern Cheyenne), his words as remembered: "Come. We can kill all of them."
//   (quote card = the spoken words, verbatim); he was killed; under an hour; no survivors with Custer.
// Voice pauses (scene s): 2.87-3.08, 4.58-5.27, 8.76-9.07, 10.59-11.25, 16.12-16.57, 16.84-17.42, 18.59-19.08, 20.21-20.87, 24.24-24.66,
//   27.13-end 27.82. Fix r1: volleys only in 10.63-11.24 and 20.28-20.86 (the quote "Come. We can kill all of them." stays dry).
// Beats: frame 0 Custer's five boxes ride up from the Medicine Tail side onto the ridge, his banner (spoken at 0); "about two hundred and ten men":
//   caption; "Warriors crossed the river": red mounted boxes out of the north lodges over Ford B and up the coulees ("from below"); "and from the
//   north": more from the north-west / north; "Lakota and Cheyenne together": THE ARMIES; red fire from below in the pause 10.59; the blue boxes
//   pull together on the hill; "Lame White Man": red tag on the box at the south-east; "Come.": the parchment note (the spoken words); blue fire
//   outward in 16.12, red fire from the north in 16.84 and the west in 18.59; "He was killed in the fight": his box fades (wipe); "In less than an
//   hour": the red ring closes, red fire in 20.21, the blue boxes fade one by one; "were dead": Custer's banner fades; "Last Stand Hill": label +
//   the light on the hill.
{
const P = "ch1-5";
const T_210 = at(P, "about two hundred and ten men"), T_CROSS = at(P, "Warriors crossed the river"), T_BELOW = at(P, "from below"), T_NORTH = at(P, "and from the north"),
  T_TOG = at(P, "Lakota and Cheyenne together"), T_LWM = at(P, "Lame White Man"), T_COME = (at(P, "Come. We can"), 16.5),   // fix full r2 (critic B 3): the measured "Come" (film 220.75-220.80 = scene 16.5), not the at() estimate (+0.9 s)
  T_HE = at(P, "He was killed"),
  T_HOUR = at(P, "In less than an hour"), T_DEAD = at(P, "were dead"), T_LSH = at(P, "Last Stand Hill");
const V1 = 10.65, V5 = 20.30;   // fix r1 (critic B 2a): only the voice pauses 10.63-11.24 and 20.28-20.86 (voice_owner.wav); no shots under the quote
const S = 1.6;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.3 });
const _CK = [[0, 1420, 430, 1.3], [T_210, 1380, 410, 1.35, "sine.inOut"], [T_TOG, 1250, 345, S, "power2.inOut"], [T_HOUR, 1235, 340, S],
  [T_LSH + 0.4, 1215, 345, 1.7, "sine.inOut"], [END, 1212, 345, 1.72, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("25 JUNE 1876");
VILLAGE();
// Custer's five companies ride up from the Medicine Tail side onto the ridge (frame 0), banner
const RIDGE = { c1: [1300, 334], c2: [1262, 300], c3: [1228, 268], c4: [1200, 240], c5: [1176, 212] };
const CIDS = Object.keys(RIDGE);
// (one file along one track, ~60 map px apart, the same speed: no box overtakes another)
const TRK = [[1700, 640], [1600, 540], [1500, 460], [1400, 390]];
CIDS.forEach((id, k) => { const j = 4 - k, p0 = [TRK[0][0] + j * 40, TRK[0][1] + j * 44]; UNIT(id, "allies", p0, "cavalry", { ech: "" });
  march(id, [p0, ...TRK, RIDGE[id]], 0.05, 4.7, { trail: false, dustSize: 20, dustOp: 0.45, n: 40 }); });
const CUS = BANNER("custer", "George A. Custer", "us", "c5", 0.1, { side: "nw" });
B.caption("5 COMPANIES &middot; ABOUT 210 MEN", T_210 + 0.1, T_CROSS + 1.2);
// the warriors: from below (out of the north lodges over Ford B, up the coulees) and from the north
const R = { r1: [[1330, 640], [1380, 490], [1374, 394]], r2: [[1300, 680], [1290, 520], [1276, 430]], r3: [[1270, 640], [1200, 500], [1160, 410]],
  r4: [[1150, 560], [1060, 430], [1060, 330]], r5: [[960, 200], [1010, 190], [1060, 186]], r7: [[1320, 40], [1300, 100], [1270, 150]] };
const RIDS = Object.keys(R);
RIDS.forEach((id, i) => { const tIn = i < 4 ? T_CROSS + 0.05 + i * 0.12 : T_NORTH + 0.05 + (i - 4) * 0.12; const p = R[id];
  UNIT(id, "british", p[0], "cavalry", { ech: "", t: tIn, ...(id === "r1" ? { name: "LAME WHITE MAN", nameAt: T_LWM + 0.1 } : {}) });
  march(id, p, tIn + 0.2, V1 - tIn - 0.6, { trail: false, dustSize: 22, dustOp: 0.5 }); });
BW.legend(T_TOG + 0.1, END + 1, ARMIES);
// red fire from below in the pause 10.63-11.24; the blue boxes are hit and pull together on the hill
const RE = (id) => R[id][2];
VFRONT([RE("r3"), RE("r2"), RE("r1")], [1240, 300], V1, S, { seed: 151, shake: ["c1", "c2", "c3"], span: 0.32 });
["c1", "c2", "c3"].forEach((id, k) => BW.hit(id, V1 + 0.35 + k * 0.06, { from: RE("r2"), at: RIDGE[id], loss: 0.08, marks: 2, shaken: true, until: END + 1 }));
// fix r1 (critic A 4): a tight hill position (centres 39-49 map px apart), the red ring kept well outside it (>= ~55 map px = ~90 screen px of
//   clear ground edge to edge); the warriors only close in AFTER the blue boxes have faded
const HILL = { c5: [1182, 222], c4: [1228, 232], c3: [1168, 268], c2: [1240, 280], c1: [1204, 298] };
CIDS.forEach((id, k) => march(id, [RIDGE[id], HILL[id]], V1 + 0.8 + k * 0.1, 3.0, { trail: false, dustSize: 18, dustOp: 0.45 }));
const RC = [1205, 258], RING = {};
const ANG = { r1: 0.44, r2: 1.32 };   // (radians) Lame White Man east of r2: his tag (under his box) clear of every box
RIDS.forEach((id, i) => { const p = RE(id), a = ANG[id] ?? Math.atan2(p[1] - RC[1], p[0] - RC[0]); RING[id] = [RC[0] + 128 * Math.cos(a), RC[1] + 112 * Math.sin(a)];
  march(id, [p, RING[id]], V1 + 1.2 + i * 0.1, 3.4, { trail: false, dustSize: 20, dustOp: 0.45 }); });
TAGOUT("r1", T_LWM + 3.4);
// "Come. We can kill all of them.": the parchment note (the spoken words, as remembered); fix r1 (critic B 2a): NO gunfire under the quote
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">LAME WHITE MAN &middot; AS REMEMBERED</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:50px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;Come. We can kill all of them.&rdquo;</div></div>`,
  "left:0;right:0;top:640px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_COME - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_HE + 0.5); SFX("tick", T_COME);
// "He was killed in the fight": Lame White Man's box fades (no slam)
BW.wipe("r1", T_HE + 0.6, { from: HILL.c2, at: RING.r1, marks: 0, until: END + 1 });
// the pause after "He was killed in the fight." (20.28-20.86): red fire from the south and the west; "In less than an hour": the blue boxes fade
//   one by one; the warriors close in only after the last one has gone (fallen units fade before the attackers move up)
VFRONT([RING.r2, RING.r3, RING.r4], RC, V5, S, { seed: 155, shake: ["c1", "c2", "c3"], span: 0.3 });
["c1", "c2", "c3", "c4", "c5"].forEach((id, k) => BW.wipe(id, V5 + 0.5 + k * 0.6, { from: RC, at: HILL[id], marks: 2, until: END + 1 }));
const TCL = Math.max(T_DEAD + 0.3, V5 + 0.5 + 4 * 0.6 + 2.2);
["r2", "r3", "r4", "r5", "r7"].forEach((id, i) => { const p = RING[id]; march(id, [p, [p[0] + (RC[0] - p[0]) * 0.16, p[1] + (RC[1] - p[1]) * 0.16]], TCL + i * 0.1, 2.2, { trail: false, dustSize: 18, dustOp: 0.4 }); });
tl.to(CUS, { autoAlpha: 0, duration: 1.4 }, T_DEAD + 0.1);
// "on the ridge that would be called Last Stand Hill": the label + the light
PLACE_LABEL("Last Stand Hill", [1200, 246], T_LSH + 0.05, { dx: 0, dy: -12, size: 30 });   // on the emptied hill, inside the red ring (clear of every box)
focus([1190, 240], 80, T_LSH + 0.1, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / S, wind: [39, -15] }) });
}
