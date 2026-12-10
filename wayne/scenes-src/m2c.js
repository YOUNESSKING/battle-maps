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
// M2C (m2-4), Wayne #24, MOVE 2 THE CHARGE: "he attacked": the grapeshot, the bayonet charge to ~70 yards, fifteen minutes in the fire, the British
// advance stopped. Style W borrow look (LOCK v2 = r22), content only; smoke preset "musket.day" (the red volleys only).
// Build (from wayne/): python3 kit/build_scene.py m2c green m2-4 m2-4 --borrow ; python3 tools/shot_risk.py m2c
// Map `green` (z14). Ground as m2b: the blue front f1 1018,754 .. p3 1162,646 (facing south-east), the 3 guns behind it, the red line 1065,816 ..
//   1245,681 (Cornwallis's banner on r1), one red box behind (1292,762).
// FACTS (FACT_NOTES move 2): Wayne attacked instead of retreating: one discharge of grapeshot, a bayonet charge, his men got within ~70 yards and stood
//   in the fire ~15 minutes; the charge checked the British advance and bought time. The grapeshot is the 3 gun boxes' exchange PULSE + an ink fan
//   (not fired: one smoke preset per scene = musket). The charge = boxes moving with dust and NO blue muzzle flash.
// Frame 0 = m2b's last frame (camera 1110,705 x2.35, the decision card faded out).
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   "he attacked": m2b's decision card comes back ~1.9 s and B (ATTACK) lights blue; "one blast of grapeshot": the 3 gun boxes pulse, an ink fan from
//   each gun onto the red line, the red boxes are hit (no flash); "charged straight at the British line with the bayonet": the blue front (5 boxes)
//   charges with dust, no flashes, halts ~80 screen px off (= ~70 yards); red volley 1 in the pause 8.96-9.56 into the halted line; "stood there in
//   the fire for about fifteen minutes": the blue boxes pulse/shake, the plaque watch runs on a quarter hour; red volley 2 in the pause 14.81-15.38;
//   "stopped the British advance in its tracks": the red line pulses, a short ink bar before it (halt mark); "bought Wayne the time": his banner pulses.
// Voice pauses (scene s): 1.56-2.11, 3.39-3.87, 8.96-9.56, 14.81-15.38, 18.23-18.60, 20.71-.
{
const P = "m2-4";
const T_INST = at(P, "Instead, he attacked"), T_ATT = at(P, "he attacked"), T_GRAPE = at(P, "one blast of grapeshot"), T_CHG = at(P, "charged straight"),
  T_BAY = at(P, "with the bayonet"), T_70 = at(P, "seventy yards"), T_STOOD = at(P, "stood there in the fire"), T_15 = at(P, "fifteen minutes"),
  T_STOP = at(P, "stopped the British advance in its tracks"), T_BOUGHT = at(P, "bought Wayne");
const V1 = 8.99, V2 = 14.84;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.35 });
const _CK = [[0, 1110, 705, 2.35], [T_GRAPE, 1115, 712, 2.4, "sine.inOut"], [T_CHG + 2.4, 1130, 735, 2.5, "sine.inOut"], [T_STOOD, 1132, 738, 2.5],
  [T_STOP + 1.5, 1128, 725, 2.35, "sine.inOut"], [END, 1126, 722, 2.33]];
camera([_CK[0]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, rev: _rv, ...oo } = o; if (_rv) pts.reverse();
  BW.musketVolley(pts, t0, span, n, oo); };
BW.dateNow("6 JULY 1781");
const ARMIES = [{ name: "Americans", sub: "Wayne's 800", color: "#2c57b7" }, { name: "British", sub: "Cornwallis's army", color: "#bc2528" }];
BW.legend(T_ATT + 2.2, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2b ends)
// r1: the blue front + guns stand 24 map px further back (as m2b ends), so the charge covers ~105 screen px and halts as ONE line
//   ~80-90 screen px (edge to edge) in front of the red line, no box crossing
const BK = (o) => Object.fromEntries(Object.entries(o).map(([k, p]) => [k, [p[0] - 14.4, p[1] - 19.2]]));
const BL = BK({ a1: [1018, 754], a2: [1054, 727], p1: [1090, 700], p2: [1126, 673], p3: [1162, 646] });
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: id[0] === "a" ? "" : "II" }));
const GN = BK({ g1: [1066, 662], g2: [1102, 636], g3: [1138, 609] });
Object.entries(GN).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
const WY = BANNER("wayne", "Anthony Wayne", "us", "a1", 0, { side: "west" });
const RL = Object.fromEntries(Object.entries({ rg: [1069, 822], r1: [1105, 795], r3: [1141, 768], r2: [1177, 741], r4: [1213, 714], r6: [1249, 687] })
  .map(([id, p]) => [id, [p[0] - 4, p[1] - 6]]));
Object.entries(RL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: id === "rg" ? "" : "II" }));
UNIT("r5", "british", [1292, 762], "infantry", { ech: "II" });
const COR = BANNER("cornwallis", "Lord Cornwallis", "gb", "r1", 0, { side: "se" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "he attacked": m2b's choice comes back ~1.9 s and B (ATTACK) lights blue (the kit's decide reveal)
BW.O.engage.decide({ sub: "GREEN SPRING · 6 JULY 1781 · 800 MEN, A MARSH BEHIND YOU", a: "FALL BACK ACROSS THE CAUSEWAY", b: "ATTACK", real: 1, t: T_ATT - 0.05, instant: true,
  tReveal: T_ATT + 0.3, until: T_GRAPE - 0.15, dim: 0.45 });
{ const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DM = [...BW.O.root.querySelectorAll(".dim")].pop();
  tl.set(DC.querySelector(".cm"), { autoAlpha: 0 }, T_ATT - 0.05);
  tl.fromTo(DC, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_ATT - 0.05);
  tl.fromTo(DM, { autoAlpha: 0 }, { autoAlpha: 0.45, duration: 0.3, immediateRender: false }, T_ATT - 0.05); }
SFX("tick", T_ATT + 0.35);
PULSE(WY.firstElementChild, T_INST + 0.1, 1.15);
// "one blast of grapeshot": the guns pulse, an ink fan from each gun onto the red line (not fired), the red front boxes are hit (no flash)
const FAN = (g, tgt, t) => [-10, 0, 10].forEach((dx, k) => inkTrace([g, [tgt[0] + dx, tgt[1] - dx * 0.6]], t + k * 0.04, t + 1.2, 1.8).setAttribute("stroke", "#efe3c8"));
[["g1", "r1"], ["g2", "r3"], ["g3", "r2"]].forEach(([g, r], i) => { PULSE(BLK(g), T_GRAPE + 0.1 + i * 0.12, 1.3); FAN(GN[g], RL[r], T_GRAPE + 0.15 + i * 0.12); });
SFX("hit", T_GRAPE + 0.2);
["r1", "r3", "r2"].forEach((id, i) => BW.hit(id, T_GRAPE + 0.55 + i * 0.1, { from: GN.g2, at: RL[id], loss: 0.08, marks: 1, until: T_BOUGHT }));
// "charged straight at the British line with the bayonet": the blue front charges (dust, no flashes) and halts ~80 screen px (~70 yards) off
const NRM = [0.6, 0.8], GAP = 60;   // r1: centre to centre 60 map px along the normal = ~150 screen px at x2.5 (box depth ~57) = an ~85-93 px gap
const BF = Object.fromEntries(Object.entries(BL).map(([id, p], i) => { const r = Object.values(RL)[i];
  const d = (r[0] - p[0]) * NRM[0] + (r[1] - p[1]) * NRM[1] - GAP; return [id, [p[0] + NRM[0] * d, p[1] + NRM[1] * d]]; }));
Object.keys(BL).forEach((id, i) => march(id, [BL[id], BF[id]], T_CHG + 0.05 + i * 0.06, V1 - 0.4 - (T_CHG + 0.05 + i * 0.06), { trail: false, dustSize: 22, dustOp: 0.55 }));
arw({ pts: [[1098, 674], [1110, 690], [1122, 706]], side: "carth", t: T_CHG + 0.1, dur: 0.7, width: AW(2.4, 11), until: T_BAY + 1.6 });
// red volley 1 into the halted line (auto-aim), red volley 2 after "fifteen minutes."
const RF = Object.values(RL);
VFRONT(RF, [1120, 730], V1, { seed: 541, shake: ["a1", "a2", "p1", "p2", "p3"] });
["a2", "p1", "p2", "p3"].forEach((id, i) => BW.hit(id, V1 + 0.4 + i * 0.07, { from: RL.r3, at: BF[id], loss: 0.06, marks: 1, until: END }));
// "within about seventy yards": a short ink measure between the lines
inkTrace([[BF.p2[0], BF.p2[1]], [RL.r2[0] - 4, RL.r2[1] - 6]], T_70 + 0.05, T_70 + 2.4, 2.2).setAttribute("stroke", "#efe3c8");
// "stood there in the fire for about fifteen minutes": the line pulses, (no clock time is spoken: the plaque stays)
Object.keys(BL).forEach((id, i) => PULSE(BLK(id), T_STOOD + 0.2 + i * 0.07, 1.12));
VFRONT(RF, [1120, 730], V2, { seed: 542, shake: ["a1", "a2", "p1", "p2", "p3"], rev: true });
["a1", "p2"].forEach((id, i) => BW.hit(id, V2 + 0.4 + i * 0.1, { from: RL.r1, at: BF[id], loss: 0.05, marks: 1, until: END }));
// "stopped the British advance in its tracks": the red line pulses + a short ink halt bar in front of it
Object.keys(RL).forEach((id, i) => PULSE(BLK(id), T_STOP + 0.1 + i * 0.06, 1.15));
PULSE(BLK("r5"), T_STOP + 0.5, 1.15);
inkTrace([[RL.rg[0] - 18, RL.rg[1] - 24], [RL.r6[0] - 18, RL.r6[1] - 24]], T_STOP + 0.3, T_STOP + 3.0, 3.2).setAttribute("stroke", "#bc2528");
// "bought Wayne the time he needed": his banner + the line pulse
PULSE(WY.firstElementChild, T_BOUGHT + 0.1, 1.15);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.5, wind: [30, -30] }) });
}
