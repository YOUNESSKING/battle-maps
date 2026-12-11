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
// r1 (critics A #1/#6, B #7; coordinator round 1): the whole scene stays at the close (painted) scale s >= 2.2, as the battle and m3d, so the woods
//   never change style; the Confederacy's line is on the ground from "chose its ground"; a whip-pan to Fort Miamis (British earthwork ring + gb flag)
//   on its word and back onto the timber on "torn down"; the trunk strokes ~1.5x heavier. The Legion = TWO LINES of infantry (5 + 4) facing the
//   timber, two dragoon boxes on the river (SE) flank, the Kentucky mounted volunteers (2 cavalry boxes) in front; the red volley in the pause BEFORE
//   "Fire from the timber" (38.07-38.79), the volunteers are driven back to the far (NW, inland) flank before the Zogbaum archive insert
//   ("But instead ..." .. "at home,"); only the front line charges (dust, no flashes) on "charge with the bayonet", stopping ~70 screen px short of the
//   red boxes; no box crosses another (min ~60 screen px = 27 map px at s 2.2); the warriors break NE toward Fort Miamis.
const V1 = 38.10;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.25 });
// polish r3 (critic B 1): m3b's quote card carries over the cut and holds 1.1 s, so "A CHIEF WHO NEVER SLEEPS" reads ~3 s in all (same card, same place)
{ const q = quote("&ldquo;A CHIEF WHO NEVER SLEEPS&rdquo;", "LITTLE TURTLE, BY TRADITION", 0, 1.1, { col: "#bc2528", size: 46, top: 800, mw: 1100 });
  tl.getTweensOf(q).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(q, { autoAlpha: 1, y: 0 }); }
const _CK = [[0, 1250, 455, 2.2], [T_BJ, 1245, 455, 2.2], [T_FM - 0.5, 1240, 450, 2.2], [T_FM + 0.9, 1830, 250, 2.2, "power2.inOut"], [T_TORN - 0.3, 1834, 252, 2.2],
  [T_TORN + 1.3, 1225, 455, 2.25, "power2.inOut"], [T_HORSE, 1215, 462, 2.3], [T_20, 1195, 478, 2.25, "sine.inOut"], [T_LEG + 1.5, 1140, 498, 2.2, "sine.inOut"],
  [V1 - 1.0, 1145, 492, 2.25, "sine.inOut"], [T_CHG, 1145, 490, 2.25], [T_DRAG + 0.5, 1160, 480, 2.2, "sine.inOut"], [T_SWUNG + 0.2, 1155, 450, 2.2, "sine.inOut"], [T_FAR + 0.3, 1160, 405, 2.2],
  [END, 1265, 380, 2.2, "power2.inOut"]];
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
BW.legend(T_CHOSE + 0.6, T_FM - 0.6, ARMIES);
BW.legend(T_WAIT + 0.4, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// geometry: the band's centre line (NW -> SE, s 0..300) and the Legion's side (off < 0 = SW, the march comes from there; off > 0 = NE)
const B0 = [1110, 335], U = [0.7071, 0.7071], D = [0.7071, -0.7071], BL = 300;
const BP = (s, off = 0) => [B0[0] + U[0] * s + D[0] * off, B0[1] + U[1] * s + D[1] * off];
// "Maumee River": the carved name (in frame: the river SE of the timber)
RIVER("maumee", "Maumee", T_MR + 0.05, { near: [1440, 540], side: "below" });
// "Fort Miamis": the British earthwork (bastioned ring in the Stony Point works ink style), its name, one gb flag pin (neutral: it never fires)
const FM = [2029, 125];
const FMW = (t = 0, o = {}) => { const k = 1.5, R0 = [[-22, -12], [-34, -34], [-12, -22], [12, -22], [34, -34], [22, -12], [22, 12], [34, 34], [12, 22], [-12, 22], [-34, 34], [-22, 12]];
  const ring = (d) => "M" + R0.map(([x, y]) => { const L = Math.hypot(x, y); return [FM[0] + x + x / L * d, FM[1] + y + y / L * d].map((v) => v.toFixed(2)).join(" "); }).join(" L") + " Z";
  const col = "#bc2528", g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "rd-svg");
  g.innerHTML = `<path d="${ring(0)}" fill="rgba(186,164,110,.22)" stroke="none"/>
    <path class="fw" pathLength="100" d="${ring(4.5)}" fill="none" stroke="#2c2412" stroke-width="${(1.3 * k).toFixed(3)}" stroke-linejoin="round" opacity=".85"/>
    <path class="fw rim" pathLength="100" d="${ring(0)}" fill="none" stroke="#5e4a26" stroke-width="${(2.2 * k).toFixed(3)}" stroke-linejoin="round"/>
    <path class="fw" pathLength="100" d="${ring(0)}" fill="none" stroke="#b39a62" stroke-width="${(1.1 * k).toFixed(3)}" stroke-linejoin="round" transform="translate(0,-0.8)"/>
    <path class="fw" pathLength="100" d="${ring(-2.5)}" fill="none" stroke="${col}" stroke-width="${(0.75 * k).toFixed(3)}" stroke-linejoin="round" opacity=".9"/>`;
  OVL.appendChild(g);
  if (t > 0) { gsap.set(g, { opacity: 0 }); tl.to(g, { opacity: 1, duration: 0.25 }, t);
    if (o.draw) { const ps = g.querySelectorAll(".fw"); gsap.set(ps, { strokeDasharray: "100 101", strokeDashoffset: 100 }); tl.to(ps, { strokeDashoffset: 0, duration: o.draw, ease: "power1.inOut", immediateRender: false }, t); } }
  return g; };
FMW(T_FM + 0.05, { draw: 0.9 });
PLACE_LABEL("Fort Miamis", FM, T_FM + 0.1, { dx: 0, dy: 84, size: 30 });
SIDEFLAG("gb", FM, T_FM + 0.3);
SFX("tick", T_FM + 0.15);
// "where a storm had once torn down a whole stretch of forest": the fallen-timber band, drawn LIVE as dark trunk strokes on the ground
{ const NS = "http://www.w3.org/2000/svg", R = (k) => { const h = Math.sin(k * 12.9898) * 43758.5453; return h - Math.floor(h); }, N = 6, segs = [...Array(N)].map(() => []);
  for (let k = 0; k < 340; k++) { const s = R(k + 1) * BL, off = (R(k + 501) - 0.5) * 54, a = R(k + 901) * Math.PI, l = 9 + R(k + 1301) * 13, c = BP(s, off);
    segs[Math.min(N - 1, Math.floor(s / BL * N))].push(`M${(c[0] - Math.cos(a) * l / 2).toFixed(1)} ${(c[1] - Math.sin(a) * l / 2).toFixed(1)} L${(c[0] + Math.cos(a) * l / 2).toFixed(1)} ${(c[1] + Math.sin(a) * l / 2).toFixed(1)}`); }
  const under = document.createElementNS(NS, "polygon"); under.setAttribute("points", [BP(-6, -30), BP(BL + 6, -30), BP(BL + 6, 30), BP(-6, 30)].map((q) => q.join(",")).join(" "));
  under.setAttribute("fill", "rgba(52,38,22,0.32)"); OVL.appendChild(under); gsap.set(under, { opacity: 0 }); tl.to(under, { opacity: 1, duration: 1.2 }, T_TORN + 0.4);
  segs.forEach((sg, i) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", sg.join(" ")); p.__w = 2.6;
    Object.entries({ fill: "none", stroke: "#24190f", "stroke-linecap": "round", "stroke-width": 2.6 }).forEach(([k, v]) => p.setAttribute(k, v)); OVL.appendChild(p); INKS.push(p);
    gsap.set(p, { opacity: 0 }); tl.to(p, { opacity: 0.9, duration: 0.35 }, T_TORN + 0.5 + i * 0.2); });
  window.__TIMBER = segs; }
SFX("tick", T_TORN + 0.6);
inkTrace([BP(0, -42), BP(BL, -42)], T_MILE + 0.05, T_MILE + 2.8, 2.2).setAttribute("stroke", "#efe3c8");
focus(BP(BL / 2), 150, T_WALL + 0.05, T_HORSE + 1.6);
// the Confederacy's line: Little Turtle steps back, Blue Jacket leads; the warriors take their ground on "chose its ground" (the band is drawn under them)
const RS = { t1: 40, t2: 95, t3: 150, t4: 205, t5: 260 }, RP = Object.fromEntries(Object.entries(RS).map(([id, s]) => [id, BP(s, 4)]));
UNIT("lt", "british", BP(150, 75), "infantry", { ech: "", t: T_LTB - 0.1, name: "LITTLE TURTLE", nameAt: T_LTB + 0.05 });
march("lt", [BP(150, 75), BP(150, 160)], T_LTB + 1.0, 1.6, { trail: false, dustSize: 14, dustOp: 0.3 }); tl.to(B.units.lt.el, { autoAlpha: 0, duration: 0.6 }, T_BJ + 0.6);
Object.entries(RP).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "", t: id === "t3" ? T_BJ - 0.1 : T_CHOSE + 0.1 + i * 0.15, name: id === "t3" ? "BLUE JACKET" : "", nameAt: T_BJ + 0.05 }));
tl.to(B.units.t3.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_MR + 0.2); tl.to(B.units.t3.el.querySelector(".tag"), { autoAlpha: 1, duration: 0.4 }, T_1100 + 0.6);
PULSE(BLK("t3"), T_CHOSE + 0.1, 1.25);
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_1100 + 0.1 + i * 0.08, 1.2));
RP.cm = BP(-14, 10); UNIT("cm", "british", RP.cm, "infantry", { ech: "", t: T_CM - 0.15, name: "CANADIAN MILITIA", nameAt: T_CM + 0.05 });
tl.to([B.units.t3.el.querySelector(".tag"), B.units.cm.el.querySelector(".tag")], { autoAlpha: 0, duration: 0.4 }, T_20 - 0.4);
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_WAIT + 0.1 + i * 0.06, 1.15));
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-5 "Wayne's Legion of about two thousand men ... came down the river": two lines of infantry facing the timber, the dragoons on the river flank;
//   "about a thousand mounted volunteers from Kentucky": two cavalry boxes out in front
const LG = { i1: BP(30, -110), i2: BP(90, -110), i3: BP(150, -110), i4: BP(210, -110), i5: BP(270, -110),
  j1: BP(60, -170), j2: BP(120, -170), j3: BP(180, -170), j4: BP(240, -170), d1: [1200, 660], d2: [1140, 690], v1: BP(80, -55), v2: BP(190, -55) };
const SH = [-D[0] * 240, -D[1] * 240];   // they come in from the SW, all on parallel tracks (no crossing)
Object.entries(LG).forEach(([id, p], i) => { const p0 = [p[0] + SH[0], p[1] + SH[1]], cav = id[0] === "v" || id[0] === "d";
  const t0 = id[0] === "v" ? T_MV - 0.1 : T_LEG - 0.2 + i * 0.07;
  UNIT(id, "allies", p0, cav ? "cavalry" : "infantry", { ech: cav ? "" : "X", t: t0 });
  march(id, [p0, p], t0 + 0.4, V1 - 0.45 - (t0 + 0.4), { trail: false, dustSize: 18, dustOp: 0.4 }); });
const WP = BP(-10, -250);   // behind the left of the lines, clear of every march track
const WY = BANNER("wayne", "Anthony Wayne", "us", WP, T_LEG + 0.1, { side: "east" });
// red volley from the timber into the mounted men at the front (voice pause before "Fire from the timber"); they are driven back to the far flank
VFRONT(["t1", "t2", "t3", "t4"].map((id) => RP[id]), BP(135, -55), V1, { seed: 631, shake: ["v1", "v2"] });
["v1", "v2"].forEach((id, i) => BW.hit(id, V1 + 0.4 + i * 0.1, { from: RP.t3, at: LG[id], loss: 0.12, marks: 2, shaken: true, until: END }));
const VF = { v1: BP(-50, -160), v2: BP(-45, -95) };   // the far (NW, inland) flank, beyond the end of both lines
march("v1", [LG.v1, BP(80, -76), BP(-30, -76), VF.v1], V1 + 0.7, 2.6, { trail: false, dustSize: 20, dustOp: 0.45 });
march("v2", [LG.v2, BP(190, -76), BP(-30, -76), VF.v2], V1 + 0.7, 3.2, { trail: false, dustSize: 20, dustOp: 0.45 });
// polish r3 (coordinator: the Zogbaum insert moved to "His dragoons" .. "far flank"; "But instead of a firefight" .. "at home," is map again):
//   the Legion stands halted facing the timber (both lines pulse on "But instead"), the warriors in the tangle answer on "where the warriors were at home"
["i1", "i2", "i3", "i4", "i5"].forEach((id, i) => PULSE(BLK(id), T_INST + 0.15 + i * 0.06, 1.15));
["j1", "j2", "j3", "j4"].forEach((id, i) => PULSE(BLK(id), T_INST + 0.6 + i * 0.06, 1.1));
Object.keys(RP).forEach((id, i) => PULSE(BLK(id), T_HOME + 0.1 + i * 0.06, 1.18));
PULSE(WY.firstElementChild, T_ORD + 0.1, 1.15);
// "charge with the bayonet, and drive them out of cover": ONLY the front line charges (dust, NO flashes) and stops ~70 px short; the second line steps up
// polish r3 (critic A 8): the front line stops at the tangle's edge, 48 map px (~105 screen px centre to centre, >= 40 px box to box) short of the red boxes
const CH = { i1: BP(30, -44), i2: BP(90, -44), i3: BP(150, -44), i4: BP(210, -44), i5: BP(270, -44) };
Object.keys(CH).forEach((id, i) => march(id, [LG[id], CH[id]], T_CHG + 0.05 + i * 0.06, 1.9, { trail: false, dustSize: 26, dustOp: 0.6 }));
arw({ pts: [BP(150, -100), BP(150, -60)], side: "carth", t: T_CHG + 0.1, dur: 0.6, width: AW(2.2, 11), until: T_COVER + 1.4 });
["j1", "j2", "j3", "j4"].forEach((id, i) => march(id, [LG[id], BP([60, 120, 180, 240][i], -112)], T_CHG + 1.2 + i * 0.06, 2.0, { trail: false, dustSize: 16, dustOp: 0.35 }));
["t2", "t3", "t4"].forEach((id, i) => BW.hit(id, T_COVER + 0.1 + i * 0.1, { from: CH.i3, at: RP[id], loss: 0.1, marks: 1, shaken: true, until: END }));
// "His dragoons rode along the river bank": the two dragoon boxes ride NE along the bank
march("d1", [LG.d1, [1280, 600], [1330, 560]], T_DRAG + 0.1, 2.6, { trail: false, dustSize: 22, dustOp: 0.5 });
march("d2", [LG.d2, [1225, 625], [1280, 590]], T_DRAG + 0.3, 2.6, { trail: false, dustSize: 22, dustOp: 0.5 });
// "the mounted volunteers swung around the far flank": round the NW end of the timber (outside the Canadian militia box)
march("v2", [VF.v2, BP(-95, -40), BP(-100, 40), BP(-50, 95)], T_SWUNG + 0.05, 3.2, { trail: false, dustSize: 22, dustOp: 0.5 });
march("v1", [VF.v1, BP(-110, -110), BP(-150, -10), BP(-115, 60)], T_SWUNG + 0.15, 3.4, { trail: false, dustSize: 22, dustOp: 0.5 });
arw({ pts: [BP(-60, -130), BP(-125, -60), BP(-130, 20), BP(-85, 85)], side: "carth", t: T_SWUNG + 0.1, dur: 1.4, width: AW(2.0, 10), until: T_BROKE + 1.0 });
// "the line in the timber broke": the warriors break NE toward Fort Miamis (two scatter); the front line moves into the timber; FORM 1 blue hatching
BW.rout("t5", T_BROKE + 0.1, { dir: [0.93, -0.36], n: 4 });
BW.rout("t1", T_BROKE + 0.3, { dir: [0.93, -0.36], n: 4 });
const RUN = { t2: [1400, 330], t3: [1450, 360], t4: [1500, 400], cm: [1340, 285] };
Object.entries(RUN).forEach(([id, p], i) => march(id, [RP[id], p], T_BROKE + 0.2 + i * 0.12, END - T_BROKE + 0.4, { trail: false, dustSize: 22, dustOp: 0.5 }));
Object.keys(CH).forEach((id, i) => march(id, [CH[id], BP([30, 90, 150, 210, 270][i], -16)], T_BROKE + 1.4 + i * 0.05, 0.9, { trail: false, dustSize: 18, dustOp: 0.4 }));
HATCH([BP(-10, -30), BP(BL + 10, -30), BP(BL + 10, 30), BP(-10, 30)], "allies", T_BROKE + 0.5, { hold: 1.6 });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 50, 56, 61], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.2, wind: [30, -30] }) });
}
