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
// M2B (m2-2, m2-3), Wayne #24, MOVE 2 THE CHARGE: Green Spring, 6 July 1781: the skirmish at the causeway, the 800, the British come out of the woods,
// "What would you do?". Style W borrow look (LOCK v2 = r22), content only; smoke preset "musket.day".
// Build (from wayne/): python3 kit/build_scene.py m2b green m2-2 m2-3 --borrow ; python3 tools/shot_risk.py m2b
// Map `green` (z14). Map px: Green Spring 880,364; the causeway = baked road "cause" (Green Spring 880,364 -> its south end 1122,795 on the Jamestown
//   road); the mainland landing 1050,866; the woods by the crossing ~1200-1350 x 800-910 (the hidden red army of m2a).
// FACTS (FACT_NOTES move 2): 6 July 1781 Wayne's advance guard skirmished all afternoon across a narrow causeway (~400 yards) through the marsh near
//   the Green Spring plantation; by late afternoon ~800 men (riflemen, the Pennsylvania Line, 3 guns); late afternoon the British main body came out.
// Frame 0 = m2a's last frame (camera 1060,690 x1.35): the hidden red boxes (~35 %) in the woods + Cornwallis's (faded) banner, the rear guard on the
//   shore, Lafayette's three blue boxes at Green Spring.
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   "sent Wayne ahead": two blue advance boxes (riflemen) step off from Lafayette's boxes, Wayne's banner; "sixth of July": plaque 6 JULY 1781;
//   "skirmished": they come down the causeway; "causeway": label along it + focus; volley 1 (blue, pause 7.54-7.79) at the red picket (the rear
//   guard); "Green Spring": label; volley 2 (red picket answers, pause 12.14-12.83); then the camera closes on the ground. "eight hundred men": card
//   ABOUT 800 MEN; "riflemen" / "Pennsylvania Line" / "three guns": the blue boxes come down the causeway on their words (3 kit gun boxes); "Late in
//   the afternoon": afternoon light; "came out of the woods": the hidden red boxes come to full strength and march out; "It was not a rear guard":
//   they form a long line overlapping the blue front, the picket joins it; "main body of Cornwallis's army": his banner back to full + pulse; "the rest
//   close behind": one more red box behind the line.
//   m2-3: "put yourself in Wayne's place": the decision card on the dimmed map, Wayne's banner pulses; "a marsh behind you": a light on the causeway;
//   "Do you fall back": option A + a thin blue arrow back up the causeway; "or do you attack": option B + a short blue arrow at the red line;
//   "Tell us in the comments": the 3 ticks; the card fades out over the last 0.4 s (m2c brings it back and lights B on "he attacked").
// Voice pauses (scene s): 1.57-2.12, 3.26-3.55, 7.54-7.79, 9.56-9.75, 12.14-12.83, 15.45-15.83, 18.86-19.39, 22.20-22.63, 24.01-24.46, 26.92-27.19,
//   28.54-29.43, 32.56-33.03, 37.86-38.32, 40.09-40.69, 43.60-44.07, 46.03-46.59, 47.03-.
{
const P = "m2-2", Q = "m2-3";
const T_WAYNE = at(P, "sent Wayne ahead"), T_6 = at(P, "sixth of July"), T_ADV = at(P, "advance guard"), T_SKIRM = at(P, "skirmished"), T_CAUSE = at(P, "causeway"),
  T_GS = at(P, "Green Spring"), T_BYLATE = at(P, "By late afternoon"), T_800 = at(P, "eight hundred men"), T_RIF = at(P, "riflemen"), T_PL = at(P, "Pennsylvania Line"),
  T_GUNS = at(P, "three guns"), T_LATE = at(P, "Late in the afternoon"), T_OUT = at(P, "came out of the woods"), T_NOTRG = at(P, "It was not a rear guard"),
  T_MAIN = at(P, "It was the main body"), T_REST = at(P, "the rest close behind");
const T_PUT = at(Q, "put yourself"), T_MARSH = at(Q, "a marsh behind you"), T_ONE = at(Q, "one narrow causeway"), T_RUN = at(Q, "If you run"),
  T_A = at(Q, "Do you fall back"), T_B = at(Q, "or do you attack"), T_TELL = at(Q, "Tell us in the comments");
const V1 = 7.54, V2 = 12.16;   // r1: volley 1 ends <= 7.72 (span 0.11), before the next word
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const _CK = [[0, 1060, 690, 1.35], [T_SKIRM + 1.6, 1020, 620, 1.5, "power2.inOut"], [V2 + 0.4, 1030, 630, 1.5], [T_800 - 0.2, 1120, 720, 2.2, "power2.inOut"],
  [T_GUNS + 1.0, 1125, 715, 2.25], [T_NOTRG + 1.5, 1135, 730, 2.15, "sine.inOut"], [T_PUT, 1135, 728, 2.15], [T_TELL, 1110, 705, 2.35, "sine.inOut"], [END, 1110, 705, 2.35]];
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
const CW = GD.bake.roads.find((r) => r.id === "cause").paths[0].slice().reverse();   // Green Spring -> the south end (1122,795)
const CWS = (y0, y1) => CW.filter((q, i) => q[1] >= y0 && q[1] <= y1 && i % 5 === 0);
// plaque (as m2a ends), THE ARMIES
BW.dateNow("JULY 1781");
BW.date("6 JULY 1781", T_6 + 0.05); SFX("tick", T_6 + 0.15);
const ARMIES = [{ name: "Americans", sub: "Wayne's advance", color: "#2c57b7" }, { name: "British", sub: "Cornwallis's army", color: "#bc2528" }];
BW.legend(0, T_PUT - 0.3, ARMIES);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2a ends)
const WOODS = { r1: [1206, 905], r2: [1262, 902], r3: [1226, 856], r4: [1286, 850], r5: [1344, 842], r6: [1306, 800] };
// r1: m2a ends on the hidden army flashed to full ("whole army"): they sink back to ~35 % in the first second
Object.entries(WOODS).forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "II" }); tl.fromTo(B.units[id].el, { opacity: 1 }, { opacity: 0.35, duration: 0.6, immediateRender: true }, 0.35 + i * 0.03); });
const RG = [1082, 842]; UNIT("rg", "british", RG, "infantry", { ech: "" });
const COR = BANNER("cornwallis", "Lord Cornwallis", "gb", "r1", 0, { side: "se" }); tl.fromTo(COR, { opacity: 1 }, { opacity: 0.55, duration: 0.6, immediateRender: true }, 0.35);
const LF = { l3: [872, 430], l1: [935, 455], l2: [996, 488] };
Object.entries(LF).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "II" }));
hideU(Object.keys(LF), T_BYLATE + 0.6);   // Lafayette stays back at Green Spring (off the close frame): no idle boxes on the frame edge
// ---------------------------------------------------------------------------------------------------------------------------------
// "Lafayette sent Wayne ahead": two advance boxes (riflemen) + Wayne's banner; "skirmished ... across a narrow causeway": down the causeway
const A0 = { a1: [1012, 520], a2: [1046, 548] }, A1 = { a1: [1072, 786], a2: [1112, 772] };
Object.entries(A0).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "", t: T_WAYNE - 0.2 + i * 0.12 }));
const WY = BANNER("wayne", "Anthony Wayne", "us", "a1", T_WAYNE + 0.1, { side: "west" });
march("a1", [A0.a1, ...CWS(530, 780), A1.a1], T_SKIRM - 0.1, V1 - 0.35 - (T_SKIRM - 0.1), { trail: false, dustSize: 14, dustOp: 0.35 });
march("a2", [A0.a2, ...CWS(560, 770).map((q) => [q[0] + 26, q[1] + 4]), A1.a2], T_SKIRM + 0.1, V1 - 0.35 - (T_SKIRM + 0.1), { trail: false, dustSize: 14, dustOp: 0.35 });
// "causeway": a label along it + a light on it
PLACE_LABEL("Causeway", [992, 560], T_CAUSE + 0.05, { dx: -40, dy: -10, size: 24, rot: 53 });
focus([1000, 575], 110, T_CAUSE + 0.1, T_CAUSE + 3.2);
// skirmish: volley 1 (blue at the picket), volley 2 (the picket answers)
VFRONT([A1.a1, A1.a2], RG, V1, { seed: 521, shake: ["rg"], span: 0.11 });
BW.hit("rg", V1 + 0.4, { from: A1.a1, at: RG, loss: 0.06, marks: 1, until: T_OUT });
PLACE_LABEL("Green Spring", [880, 364], T_GS + 0.05, { dx: 0, dy: -44, size: 26 });
focus([880, 364], 60, T_GS + 0.1, T_GS + 2.6);
VFRONT([RG], [1092, 779], V2, { seed: 522, shake: ["a1", "a2"] });
BW.hit("a2", V2 + 0.4, { from: RG, at: A1.a2, loss: 0.05, marks: 1, until: T_LATE });
// ---------------------------------------------------------------------------------------------------------------------------------
// "about eight hundred men up: riflemen, the Pennsylvania Line, and three guns": the card; the line forms on the words
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">ABOUT 800 MEN</div>`, "", 850, T_800 + 0.05, T_LATE - 0.3);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("hit", T_800 + 0.1); }
// r1: the blue front + guns stand 24 map px further back (north-west) so m2c's charge can halt ~80 screen px off the red line
const BK = (o) => Object.fromEntries(Object.entries(o).map(([k, p]) => [k, [p[0] - 14.4, p[1] - 19.2]]));
const BL = BK({ f1: [1018, 754], f2: [1054, 727], p1: [1090, 700], p2: [1126, 673], p3: [1162, 646] });
const GN = BK({ g1: [1066, 662], g2: [1102, 636], g3: [1138, 609] });
march("a1", [A1.a1, BL.f1], T_RIF + 0.1, 1.4, { trail: false, dustSize: 12, dustOp: 0.3 });
march("a2", [A1.a2, BL.f2], T_RIF + 0.25, 1.4, { trail: false, dustSize: 12, dustOp: 0.3 });
const PLINE = (id, k, t, dest, type) => { const p0 = CW[CW.length - 60 - k * 22]; UNIT(id, "allies", p0, type, { ech: type === "artillery" ? "" : "II", t: t - 0.3 });
  march(id, [p0, ...CW.slice(CW.length - 60 - k * 22, CW.length - 40).filter((q, i) => i % 6 === 0), dest], t, 2.2, { trail: false, dustSize: 14, dustOp: 0.35 }); };
["p1", "p2", "p3"].forEach((id, i) => PLINE(id, i, T_PL + 0.05 + i * 0.25, BL[id], "infantry"));
["g1", "g2", "g3"].forEach((id, i) => PLINE(id, i, T_GUNS + 0.05 + i * 0.25, GN[id], "artillery"));
PULSE(BLK("a1"), T_RIF + 1.7, 1.2); PULSE(BLK("a2"), T_RIF + 1.8, 1.2);
// "Late in the afternoon": the light
LIGHT("afternoon", T_LATE + 0.05, 2.5, 0.35);
// "the British came out of the woods. It was not a rear guard": the hidden boxes to full strength, a long red line overlapping the blue front
const RL = { rg: [1069, 822], r1: [1105, 795], r3: [1141, 768], r2: [1177, 741], r4: [1213, 714], r6: [1249, 687] };
Object.keys(WOODS).forEach((id, i) => tl.to(B.units[id].el, { opacity: 1, duration: 0.6 }, T_OUT + 0.05 + i * 0.06));
tl.to(COR, { opacity: 1, duration: 0.6 }, T_OUT + 0.1);
Object.entries(RL).filter(([id]) => id !== "rg").forEach(([id, p], i) => { const a = WOODS[id];
  march(id, [a, [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2 + 6], p], T_OUT + 0.3 + i * 0.2, 3.4, { trail: false, dustSize: 16, dustOp: 0.4 }); });
march("rg", [RG, RL.rg], T_NOTRG + 0.1, 1.4, { trail: false, dustSize: 12, dustOp: 0.3 });
march("r5", [WOODS.r5, [1292, 762]], T_REST + 0.05, 1.8, { trail: false, dustSize: 16, dustOp: 0.4 });
PULSE(COR.firstElementChild, T_MAIN + 0.3, 1.15);
Object.keys(RL).forEach((id, i) => PULSE(BLK(id), T_NOTRG + 0.6 + i * 0.07, 1.12));
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-3: the decision card (A / B on their words, the comments line + 3 ticks; no reveal here)
BW.O.engage.decide({ sub: "GREEN SPRING · 6 JULY 1781 · 800 MEN, A MARSH BEHIND YOU", a: "FALL BACK ACROSS THE CAUSEWAY", b: "ATTACK", real: 1, t: T_PUT - 0.1,
  tA: T_A + 0.1, tB: T_B + 0.1, tNote: T_TELL + 0.02, tCount: T_TELL + 0.2, until: null, dim: 0.7 });
const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DIM = [...BW.O.root.querySelectorAll(".dim")].pop();
SFX("hit", T_PUT - 0.05); SFX("tick", T_A + 0.15); SFX("tick", T_B + 0.15); [0, 1, 2].forEach((k) => SFX("tick", T_TELL + 0.2 + k * 0.8));
tl.to([DC, DIM], { autoAlpha: 0, duration: 0.4 }, END - 0.4);
PULSE(WY.firstElementChild, T_PUT + 0.4, 1.15);
["a1", "a2", "p1", "p2", "p3"].forEach((id, i) => PULSE(BLK(id), T_MARSH - 0.2 + i * 0.07, 1.12));
arw({ pts: [[1060, 650], [1036, 610], [1010, 575], [985, 545]], side: "carth", t: T_A + 0.3, dur: 0.9, width: AW(2.2, 10) });
arw({ pts: [[1092, 686], [1106, 708], [1118, 728]], side: "carth", t: T_B + 0.2, dur: 0.6, width: AW(2.3, 11) });
Object.keys(RL).forEach((id, i) => PULSE(BLK(id), T_RUN + 0.2 + i * 0.07, 1.12));
// the red line edges forward under the card (no static hold)
Object.entries(RL).forEach(([id, p], i) => B.move(id, T_PUT + 1.0 + i * 0.2, 6.0, p[0] - 4, p[1] - 6));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 36, 42, 46], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.5, wind: [30, -30] }) });
}
