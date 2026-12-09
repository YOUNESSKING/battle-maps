// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-longstreet-ref/m2c.js.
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
// M3C (m3-4, m3-5), Wayne #24, MOVE 3 THE FALLEN TIMBERS: the ground by the Maumee (the storm-felled timber), the battle of 20 August 1794.
// Style W borrow look (LOCK v2 = r22), content only; smoke preset "musket.day" (the red volley from the timber only; the bayonet charge has NO flashes).
// Respectful framing: the Confederacy's boxes are an army like any other (red, no flag, name tags only).
// Build (from wayne/): python3 kit/build_scene.py m3c maumee m3-4 m3-5 --borrow ; python3 tools/shot_risk.py m3c
// Map `maumee` (z14, no baked towns; one baked road "trace" = the Legion's line of march down the NW bank). Map px: Fort Miamis 2029,125 (British post,
//   north bank); the timber belt (drawn LIVE: PLACES_NOTES) = a band ~52 px wide across the march from 1110,335 to 1320,545 (centre 1213,476 =
//   PLACE timber_line), the river SE of it; the Legion comes from the SW (legion_line 1149,522 sits just in front of the band).
// FACTS (FACT_NOTES move 3): by August 1794 Blue Jacket led; the Confederacy chose ground by the Maumee a few miles from the British Fort Miamis, where
//   a storm had felled a stretch of forest (~a mile long), hard for horses; 1,100-1,500 warriors with Canadian militia. 20 Aug: the Legion (~2,000) +
//   ~1,000 mounted Kentucky volunteers came down the river; fire from the timber drove back the mounted men at the front; Wayne ordered the front line
//   to charge with the bayonet; the dragoons along the river bank; the mounted volunteers round the far flank; within about an hour the line broke.
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   frame 0: the wide river (plaque AUGUST 1794 on "By August"); "Blue Jacket led": the camera starts down the river; "Maumee River": carved name; "Fort
//   Miamis": label + the fort outline + one British flag pin (neutral: it never fires); "torn down a whole stretch of forest": the fallen-timber band is
//   drawn live (thin dark trunk strokes on the ground), "nearly a mile long": an ink measure along it; "a natural wall": it pulses; "between eleven
//   hundred and fifteen hundred warriors": five red boxes in the tangle (tag BLUE JACKET); "Canadian militia": one more red box (tag CANADIAN MILITIA).
//   m3-5: "twentieth of August": plaque 20 AUGUST 1794; "Wayne's Legion": the Legion (2 lines of infantry, dragoons by the river) marches down the
//   river (dust), Wayne's banner; "a thousand mounted volunteers": two cavalry boxes at the front; red volley from the timber in the pause after "the
//   mounted men at the front." (42.22-42.59); the front recoils; "charge with the bayonet": the front line charges into the tangle (dust, NO flashes);
//   "drive them out of cover": the red boxes are hit; "His dragoons ... along the river bank": the dragoon box rides the bank; "the mounted volunteers
//   swung around the far flank": round the NW end (thin blue arrow); "the line in the timber broke": the red boxes break north-east toward Fort Miamis
//   (two rout), FORM 1 blue hatching over the timber ground.
// Voice pauses (scene s): 3.51-4.13, 6.91-7.29, 10.20-10.61, 13.59-14.21, 17.07-17.60, 20.57-21.20, 24.33-24.58, 25.91-26.27, 26.99-27.84, 29.80-30.24,
//   32.93-33.36, 36.72-37.13, 38.07-38.79, 42.22-42.59, 46.43-46.90, 51.50-52.26, 54.72-55.09, 58.24-58.80, 59.76-60.08, 61.74-.
{
const P4 = "m3-4", P5 = "m3-5";
const T_AUG = at(P4, "By August"), T_LTB = at(P4, "Little Turtle had stepped back"), T_CHOSE = at(P4, "chose its ground"), T_BJ = at(P4, "Blue Jacket led"), T_MR = at(P4, "Maumee River"), T_FM = at(P4, "Fort Miamis"), T_TORN = at(P4, "torn down a whole stretch of forest"),
  T_MILE = at(P4, "nearly a mile long"), T_WALL = at(P4, "a natural wall"), T_HORSE = at(P4, "hard for horses"), T_1100 = at(P4, "between eleven hundred"),
  T_CM = at(P4, "Canadian militia"), T_WAIT = at(P4, "waited for him");
const T_20 = at(P5, "twentieth of August"), T_LEG = at(P5, "Wayne's Legion"), T_MV = at(P5, "a thousand mounted volunteers"), T_DOWN = at(P5, "came down the river"),
  T_FIRE = at(P5, "Fire from the timber"), T_FRONT = at(P5, "the mounted men at the front"), T_INST = at(P5, "But instead of a firefight"),
  T_HOME = at(P5, "where the warriors were at home"), T_ORD = at(P5, "Wayne ordered"), T_CHG = at(P5, "charge with the bayonet"), T_COVER = at(P5, "drive them out of cover"),
  T_DRAG = at(P5, "His dragoons"), T_BANK = at(P5, "along the river bank"), T_SWUNG = at(P5, "the mounted volunteers swung"), T_FAR = at(P5, "far flank"),
  T_BROKE = at(P5, "the line in the timber broke");
const V1 = 42.25;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.25 });
const _CK = [[0, 1500, 560, 1.0], [T_BJ, 1500, 560, 1.0], [T_FM + 0.6, 1560, 520, 1.05, "sine.inOut"], [T_TORN + 0.4, 1225, 455, 2.05, "power2.inOut"],
  [T_HORSE, 1215, 460, 2.1], [T_LEG + 0.5, 1150, 520, 1.85, "sine.inOut"], [T_FIRE, 1175, 480, 2.2, "sine.inOut"], [T_CHG, 1175, 482, 2.2],
  [T_DRAG + 0.5, 1190, 470, 2.05, "sine.inOut"], [T_FAR + 0.5, 1180, 440, 2.0], [END, 1300, 400, 1.75, "power2.inOut"]];
camera([_CK[0]]);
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
BW.dateNow("1794");
BW.date("AUG. 1794", T_AUG + 0.1); SFX("tick", T_AUG + 0.2);
BW.date("20 AUGUST 1794", T_20 + 0.05); SFX("tick", T_20 + 0.15);
const ARMIES = [{ name: "United States", sub: "Wayne's Legion", color: "#2c57b7" }, { name: "Western Confederacy", sub: "Shawnee · Miami · Lenape · allies", color: "#bc2528" }];
BW.legend(T_WAIT + 0.4, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// geometry: the band's centre line (NW -> SE) and the march direction (NE)
const B0 = [1110, 335], U = [0.7071, 0.7071], D = [0.7071, -0.7071], BL = 300;
const BP = (s, off = 0) => [B0[0] + U[0] * s + D[0] * off, B0[1] + U[1] * s + D[1] * off];
// "Maumee River": the carved name; "Fort Miamis": label + the fort outline + one British flag pin (neutral, never fires)
RIVER("maumee", "Maumee", T_MR + 0.05, { near: [1560, 470], side: "below" });
const FM = [2029, 125];
const FORT = pinS(GG.pin(`<svg width="64" height="64" viewBox="-32 -32 64 64" style="display:block;overflow:visible"><path d="M-18 -18 H18 V18 H-18 Z M-18 -18 l-8 -8 M18 -18 l8 -8 M18 18 l8 8 M-18 18 l-8 8" fill="#bc2528" fill-opacity=".22" stroke="#3a2418" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-18 -18 H18 V18 H-18 Z" fill="none" stroke="#f3eee2" stroke-width="1.4"/></svg>`, FM[0], FM[1], { t: T_FM + 0.05, pop: true }));
PLACE_LABEL("Fort Miamis", FM, T_FM + 0.05, { dx: 0, dy: 40, size: 28 });
SIDEFLAG("gb", [FM[0] + 26, FM[1] - 8], T_FM + 0.25);
// "where a storm had once torn down a whole stretch of forest": the fallen-timber band, drawn LIVE as thin dark trunk strokes on the ground
{ const NS = "http://www.w3.org/2000/svg", R = (k) => { const h = Math.sin(k * 12.9898) * 43758.5453; return h - Math.floor(h); }, N = 6, segs = [...Array(N)].map(() => []);
  for (let k = 0; k < 300; k++) { const s = R(k + 1) * BL, off = (R(k + 501) - 0.5) * 54, a = R(k + 901) * Math.PI, l = 7 + R(k + 1301) * 11, c = BP(s, off);
    segs[Math.min(N - 1, Math.floor(s / BL * N))].push(`M${(c[0] - Math.cos(a) * l / 2).toFixed(1)} ${(c[1] - Math.sin(a) * l / 2).toFixed(1)} L${(c[0] + Math.cos(a) * l / 2).toFixed(1)} ${(c[1] + Math.sin(a) * l / 2).toFixed(1)}`); }
  const under = document.createElementNS(NS, "polygon"); under.setAttribute("points", [BP(-6, -30), BP(BL + 6, -30), BP(BL + 6, 30), BP(-6, 30)].map((q) => q.join(",")).join(" "));
  under.setAttribute("fill", "rgba(58,44,28,0.22)"); OVL.appendChild(under); gsap.set(under, { opacity: 0 }); tl.to(under, { opacity: 1, duration: 1.2 }, T_TORN + 0.1);
  segs.forEach((sg, i) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", sg.join(" ")); p.__w = 1.7;
    Object.entries({ fill: "none", stroke: "#2b2016", "stroke-linecap": "round", "stroke-width": 1.7 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p); INKS.push(p);
    gsap.set(p, { opacity: 0 }); tl.to(p, { opacity: 0.85, duration: 0.35 }, T_TORN + 0.15 + i * 0.22); });
  window.__TIMBER = segs; }
SFX("tick", T_TORN + 0.3);
inkTrace([BP(0, -40), BP(BL, -40)], T_MILE + 0.05, T_MILE + 2.8, 2.2).setAttribute("stroke", "#efe3c8");
focus(BP(BL / 2), 150, T_WALL + 0.05, T_HORSE + 1.6);
// "between eleven hundred and fifteen hundred warriors, with Canadian militia, waited for him": red boxes in the tangle (no flag)
const RS = { t1: 40, t2: 95, t3: 150, t4: 205, t5: 260 }, RP = Object.fromEntries(Object.entries(RS).map(([id, s]) => [id, BP(s, 4)]));
// "Little Turtle had stepped back, and Blue Jacket led": two tagged red boxes up the river (Little Turtle's steps back and fades), "chose its ground": the light
UNIT("lt", "british", BP(150, 70), "infantry", { ech: "", t: T_LTB - 0.1, name: "LITTLE TURTLE", nameAt: T_LTB + 0.05 });
march("lt", [BP(150, 70), BP(150, 150)], T_LTB + 1.0, 1.6, { trail: false, dustSize: 14, dustOp: 0.3 }); tl.to(B.units.lt.el, { autoAlpha: 0, duration: 0.6 }, T_BJ + 0.6);
Object.entries(RP).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "", t: id === "t3" ? T_BJ - 0.1 : T_1100 + 0.1 + i * 0.15, name: id === "t3" ? "BLUE JACKET" : "", nameAt: T_BJ + 0.05 }));
tl.to(B.units.t3.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_MR + 0.2); tl.to(B.units.t3.el.querySelector(".tag"), { autoAlpha: 1, duration: 0.4 }, T_1100 + 0.6);
PULSE(BLK("t3"), T_CHOSE + 0.1, 1.25); focus(RP.t3, 70, T_CHOSE + 0.1, T_MR + 0.6);
RP.cm = BP(-14, 10); UNIT("cm", "british", RP.cm, "infantry", { ech: "", t: T_CM - 0.15, name: "CANADIAN MILITIA", nameAt: T_CM + 0.05 });
tl.to([B.units.t3.el.querySelector(".tag"), B.units.cm.el.querySelector(".tag")], { autoAlpha: 0, duration: 0.4 }, T_20 - 0.4);
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_WAIT + 0.1 + i * 0.06, 1.15));
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-5 "Wayne's Legion ... with about a thousand mounted volunteers from Kentucky, came down the river": the march NE (dust)
const LG = { v1: BP(110, -46), v2: BP(190, -46), i1: BP(60, -140), i2: BP(150, -140), i3: BP(240, -140), j1: BP(60, -200), j2: BP(150, -200), j3: BP(240, -200),
  dr: [1216, 639], wy: BP(190, -236) };
const SH = [-D[0] * 230, -D[1] * 230];
Object.entries(LG).forEach(([id, p], i) => { const p0 = [p[0] + SH[0], p[1] + SH[1]], ty = id[0] === "v" || id === "dr" || id === "wy" ? "cavalry" : "infantry";
  const t0 = id[0] === "v" ? T_MV - 0.1 : T_LEG - 0.2 + i * 0.07;
  UNIT(id, "allies", p0, ty, { ech: ty === "infantry" ? "X" : "", t: t0 });
  march(id, [p0, p], t0 + 0.4, V1 - 0.45 - (t0 + 0.4), { trail: false, dustSize: 18, dustOp: 0.4 }); });
const WY = BANNER("wayne", "Anthony Wayne", "us", "wy", T_LEG + 0.1, { side: "east" });
// red volley from the timber into the mounted men at the front (pause after "at the front."); the front recoils
VFRONT(["t1", "t2", "t3", "t4"].map((id) => RP[id]), BP(150, -46), V1, { seed: 631, shake: ["v1", "v2"] });
["v1", "v2"].forEach((id, i) => BW.hit(id, V1 + 0.4 + i * 0.1, { from: RP.t3, at: LG[id], loss: 0.12, marks: 2, shaken: true, until: END }));
const VB = { v1: BP(95, -102), v2: BP(205, -102) };
["v1", "v2"].forEach((id, i) => march(id, [LG[id], VB[id]], V1 + 0.7 + i * 0.1, 1.6, { trail: false, dustSize: 20, dustOp: 0.45 }));
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_HOME + 0.1 + i * 0.06, 1.12));
PULSE(WY.firstElementChild, T_ORD + 0.1, 1.15);
// "charge with the bayonet, and drive them out of cover": the front line charges into the tangle (dust, NO flashes); the second line follows
const CH = { i1: BP(60, -34), i2: BP(150, -34), i3: BP(240, -34) };
["i1", "i2", "i3"].forEach((id, i) => march(id, [LG[id], CH[id]], T_CHG + 0.05 + i * 0.08, 2.2, { trail: false, dustSize: 26, dustOp: 0.6 }));
["j1", "j2", "j3"].forEach((id, i) => march(id, [LG[id], BP([60, 150, 240][i], -108)], T_CHG + 0.5 + i * 0.08, 2.4, { trail: false, dustSize: 20, dustOp: 0.45 }));
arw({ pts: [BP(150, -120), BP(150, -60)], side: "carth", t: T_CHG + 0.1, dur: 0.6, width: AW(2.2, 11), until: T_COVER + 1.4 });
["t2", "t3", "t4"].forEach((id, i) => BW.hit(id, T_COVER + 0.1 + i * 0.1, { from: CH.i2, at: RP[id], loss: 0.1, marks: 1, shaken: true, until: END }));
// "His dragoons rode along the river bank": the dragoon box along the bank (NE)
march("dr", [LG.dr, [1260, 600], [1300, 560], [1342, 518]], T_DRAG + 0.1, 2.6, { trail: false, dustSize: 22, dustOp: 0.5 });
// "the mounted volunteers swung around the far flank": round the NW end of the timber
const FL = [VB.v1, BP(-40, -90), BP(-80, -10), BP(-50, 70)];
march("v1", FL, T_SWUNG + 0.05, 3.2, { trail: false, dustSize: 22, dustOp: 0.5 });
march("v2", [VB.v2, BP(30, -110), ...FL.slice(1).map((q) => [q[0] + 20, q[1] + 20]), BP(-10, 80)], T_SWUNG + 0.25, 3.4, { trail: false, dustSize: 22, dustOp: 0.5 });
arw({ pts: [BP(10, -100), BP(-60, -70), BP(-85, 0), BP(-55, 60)], side: "carth", t: T_SWUNG + 0.1, dur: 1.4, width: AW(2.0, 10) });
// "the line in the timber broke": the red boxes break NE toward Fort Miamis (two scatter); FORM 1 blue hatching over the timber ground
BW.rout("t5", T_BROKE + 0.1, { dir: [0.75, -0.66], n: 4 });
BW.rout("t1", T_BROKE + 0.3, { dir: [0.75, -0.66], n: 4 });
const RUN = { t2: [1400, 330], t3: [1450, 360], t4: [1500, 400], cm: [1350, 300] };
Object.entries(RUN).forEach(([id, p], i) => march(id, [RP[id], p], T_BROKE + 0.2 + i * 0.12, END - T_BROKE + 0.4, { trail: false, dustSize: 22, dustOp: 0.5 }));
HATCH([BP(-10, -30), BP(BL + 10, -30), BP(BL + 10, 30), BP(-10, 30)], "allies", T_BROKE + 0.5, { hold: 1.6 });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 50, 56, 61], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.2, wind: [30, -30] }) });
}
