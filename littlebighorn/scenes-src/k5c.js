// ---- flash-sync volley wrapper + camera holds (Hancock m2a pattern, as k1b) + VFRONT ----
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
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(28, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
// ---- end common ----
// K5C (ch5-4), Battle 27 "After the Little Bighorn", CHAPTER 5 THE WINTER WAR: the Dull Knife (Red Fork) fight, 25 November 1876: Mackenzie's
// 4th Cavalry finds the Northern Cheyenne village of Dull Knife and Little Wolf in a canyon of the Bighorn Mountains, drives the people out at
// dawn and burns all 173 lodges; about 40 Cheyenne killed; that night eleven babies froze to death (Utley); 7th Cavalry property in the camp.
// Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset ("musket.day": the dawn charge).
// Build (from littlebighorn/): python3 kit/build_scene.py k5c plains ch5-4 ch5-4 --borrow
// Map `plains` (z7, 1.17 px/km; HD-lifted art, camera ~3x). Map px: Dull Knife fight 1172,1046 (the Red Fork of the Powder River, on the east
//   flank of the Bighorn Mountains, painted relief 1140,940); Mackenzie from Cantonment Reno (east, ~1240,1034, schematic).
// FACTS (FACT_NOTES 81, FACTCHECK_A ch5-4 OK): Col. Ranald Mackenzie, 4th Cavalry (+ scouts); 173 lodges burned with the winter food and robes;
//   about 40 Cheyenne killed; Utley: eleven babies froze to death that night (attributed, as spoken); 7th Cavalry items found in the camp.
//   Mackenzie = banner (mackenzie_head.png, made from arch_mackenzie.jpg). Dull Knife, Little Wolf = name TAGS on red boxes. Weather: the cold
//   night only (no falling snow: the snow is sourced only for Wolf Mountain). Deaths = fading boxes (BW.wipe), no slam, no hit-shake.
// Voice (voice silences, scene s): pauses 0.68-1.12, 3.14-3.42, 7.06-7.38, 9.54-10.20, 11.72-12.22 (BLUE VOLLEY), 17.84-18.24, 19.88-20.10,
//   20.22-20.66, 22.48-23.20, 24.66-25.00, 26.78-27.16, 29.26-29.90, 33.88-end 34.71.
// Beats: frame 0 = night over the Bighorn Mountains' east flank (plaque FALL 1876 from k5b); "In November": plaque NOV. 1876; "Colonel Ranald
//   Mackenzie": his banner on the lead box, the column rides west in the dark; "the Northern Cheyenne village": lodge marks in the canyon; "Dull
//   Knife", "Little Wolf": tags; "Bighorn Mountains": label; "At dawn on the twenty-fifth": plaque 25 NOVEMBER 1876, the dawn light, the charge
//   (stops short); BLUE VOLLEY in the pause 11.72; "drove the people out into the snow": the red boxes are driven west up the mountain; "burned all
//   one hundred and seventy-three lodges": the lodges glow and smoke, ledger RED FORK + row; "About forty Cheyenne were killed": row, one red
//   box fades; "That night, in the bitter cold": night again, the red boxes huddle; "eleven babies froze to death": row (restrained);
//   "Seventh Cavalry property": a gold ring on the burnt camp, caption.
{
const P = "ch5-4";
const T_NOV = at(P, "In November"), T_MAC = at(P, "Colonel Ranald Mackenzie"), T_VIL = at(P, "the Northern Cheyenne village"), T_DK = at(P, "Dull Knife"),
  T_LW = at(P, "Little Wolf"), T_BHM = at(P, "Bighorn Mountains"), T_DAWN = at(P, "At dawn"), T_25 = at(P, "twenty-fifth"), T_DROVE = at(P, "drove the people out"),
  T_BURN = at(P, "burned all"), T_173 = at(P, "one hundred and seventy-three"), T_FOOD = at(P, "winter food and robes"), T_40 = at(P, "About forty"),
  T_NIGHT = at(P, "That night"), T_COLD = at(P, "the bitter cold"), T_11 = at(P, "eleven babies"), T_UTL = at(P, "Robert Utley"), T_PROP = at(P, "Seventh Cavalry property");
const V1 = 11.76;   // the voice pause 11.72-12.22
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night" });
const S = 3.0, DKF = [1172, 1046];
const _CK = [[0, 1200, 1010, 2.2], [T_MAC, 1205, 1015, 2.3, "sine.inOut"], [T_VIL + 0.4, 1190, 1030, 2.6, "sine.inOut"], [T_BHM + 0.6, 1170, 1015, 2.4, "sine.inOut"],
  [T_DAWN, 1182, 1045, S, "power2.inOut"], [T_BURN, 1176, 1048, S, "sine.inOut"], [T_40 + 0.2, 1168, 1046, 2.85, "sine.inOut"], [T_NIGHT + 0.6, 1150, 1040, 2.55, "sine.inOut"],
  [T_PROP, 1165, 1045, 2.75, "sine.inOut"], [END, 1167, 1046, 2.8, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
BW.dateNow("FALL 1876");
BW.date("NOV. 1876", T_NOV + 0.05); SFX("tick", T_NOV + 0.15);
BW.date("25 NOVEMBER 1876", T_25 + 0.05); SFX("tick", T_25 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Colonel Ranald Mackenzie's cavalry": the column rides west in the dark (one speed, the gaps stay)
const MC = { k1: [[1262, 1020], [1208, 1012]], k2: [[1284, 1058], [1216, 1054]], k3: [[1306, 1096], [1210, 1094]] };
Object.entries(MC).forEach(([id, [a, b]], i) => { UNIT(id, "allies", a, "cavalry", { ech: "", t: T_MAC + 0.1 * i });
  march(id, [a, b], T_MAC + 0.3, T_BHM - T_MAC + 0.4, { trail: false, dustSize: 3.2, dustOp: 0.3 }); });
const MB = BANNER("mackenzie", "Ranald S. Mackenzie", "us", "k1", T_MAC + 0.1, { side: [150, -150], until: T_NIGHT }); SFX("hit", T_MAC + 0.15);
// "the Northern Cheyenne village of Dull Knife and Little Wolf in a canyon of the Bighorn Mountains": the lodges, the tags, the label
const LODGES = [];
for (let k = 0; k < 22; k++) { const h = (n) => { const v = Math.sin((k * 9 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  LODGES.push([1148 + 32 * h(1), 1022 + 62 * h(2)]); }
const LOD = LODGES.map(([x, y]) => { const el = GG.pin(`<svg width="7" height="8" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/></svg>`, x, y, {}); gsap.set(el, { autoAlpha: 0 }); return el; });
tl.to(LOD, { autoAlpha: 1, duration: 0.4, stagger: 0.03 }, T_VIL + 0.05);
const RV = { dk: [1164, 1012], lw: [1158, 1052], r3: [1166, 1092] };
UNIT("dk", "british", RV.dk, "cavalry", { ech: "", t: T_DK - 0.05, name: "DULL KNIFE", nameAt: T_DK + 0.05 });
UNIT("lw", "british", RV.lw, "cavalry", { ech: "", t: T_LW - 0.05, name: "LITTLE WOLF", nameAt: T_LW + 0.05 });
UNIT("r3", "british", RV.r3, "cavalry", { ech: "", t: T_LW + 0.3 });
TAGOUT("dk", T_DAWN + 0.2); TAGOUT("lw", T_DAWN + 0.2);
PLACE_LABEL("Bighorn Mountains", [1120, 960], T_BHM + 0.05, { size: 28, dy: 0 });
BW.legend(T_BHM + 0.6, T_40 + 0.1, [{ name: "US Army", sub: "Mackenzie's 4th Cavalry", color: "#2c57b7" }, { name: "Northern Cheyenne", sub: "the village", color: "#bc2528" }]);
// "At dawn on the twenty-fifth": the dawn light and the charge (stops ~45 screen px short)
LIGHT("morning", T_DAWN + 0.05, 1.4, 0.4);
const CH = { k1: [1190, 1012], k2: [1192, 1052], k3: [1190, 1092] };
Object.keys(MC).forEach((id, i) => march(id, [MC[id][1], CH[id]], T_DAWN + 0.2 + 0.05 * i, V1 - T_DAWN - 0.55 - 0.05 * i, { trail: false, dustSize: 3.2, dustOp: 0.4 }));
VFRONT([CH.k1, CH.k2, CH.k3], [1166, 1052], V1, S, { seed: 541, shake: ["dk", "lw", "r3"] });
["dk", "lw", "r3"].forEach((id, k) => BW.hit(id, V1 + 0.35 + k * 0.06, { from: CH.k2, at: RV[id], loss: 0.06, marks: 0, shaken: true, until: END + 1 }));
// "his men drove the people out into the snow": the red boxes driven west up the mountain; the cavalry rides into the camp
const UP = { dk: [1128, 1004], lw: [1120, 1046], r3: [1130, 1092] };
Object.entries(UP).forEach(([id, p], i) => march(id, [RV[id], p], T_DROVE + 0.1 + 0.08 * i, 1.8, { trail: false, dustSize: 3, dustOp: 0.35 }));
const IN = { k1: [1182, 1012], k2: [1184, 1052], k3: [1182, 1092] };
Object.entries(IN).forEach(([id, p], i) => march(id, [CH[id], p], T_DROVE + 0.5 + 0.06 * i, 1.2, { trail: false, dustSize: 2.5, dustOp: 0.3 }));
// "and burned all one hundred and seventy-three lodges, with their winter food and robes": the lodges glow, dark smoke, then char
LOD.forEach((el, i) => { tl.to(el, { filter: "brightness(0.55) sepia(0.5)", duration: 1.2 }, T_BURN + 0.4 + 0.05 * i); tl.to(el, { autoAlpha: 0.45, duration: 1.0 }, T_40 + 0.5 + 0.02 * i); });
[[1156, 1036], [1172, 1046], [1162, 1058], [1176, 1034], [1152, 1052], [1170, 1060]].forEach((p, i) => bonfire(p[0], p[1], T_BURN + 0.3 + 0.15 * i, T_NIGHT + 1.5, 6));
[[1160, 1040], [1172, 1054], [1154, 1056]].forEach((p, i) => BW.soot(p, T_BURN + 0.5 + i * 0.3, END + 1, { wind: [14, -6] }));
BW.O.ledger.show(T_173 + 0.05, { title: "RED FORK", sub: "25 NOV. 1876" });
BW.rowParts("red", [["173 lodges burned", T_173 + 0.05]]);
// "About forty Cheyenne were killed": row; one red box fades (restrained)
BW.rowParts("red", [["about 40 Cheyenne killed", T_40 + 0.05]]);
BW.wipe("r3", T_40 + 0.3, { from: IN.k3, at: UP.r3, marks: 0, until: END + 1 });
// "That night, in the bitter cold": night again; the people huddle up the mountain (the soldiers stay in the camp below)
LIGHT("night", T_NIGHT + 0.05, 1.6);
march("dk", [UP.dk, [1114, 1008]], T_COLD, 1.4, { trail: false, dustSize: 2, dustOp: 0.2 }); march("lw", [UP.lw, [1114, 1048]], T_COLD + 0.1, 1.4, { trail: false, dustSize: 2, dustOp: 0.2 });
["dk", "lw"].forEach((id, i) => tl.to(BLK(id), { scale: 0.82, opacity: 0.8, duration: 0.8 }, T_COLD + 0.3 + 0.1 * i));
// "eleven babies froze to death, according to the historian Robert Utley": the row (restrained: no effect, no sound)
BW.rowParts("red", [["11 babies froze to death (Utley)", T_11 + 0.05]]);
// "Some of the soldiers found Seventh Cavalry property in that camp too": a gold ring on the burnt camp, caption
RING([1166, 1046], 30, T_PROP + 0.05, END + 0.5); SFX("tick", T_PROP + 0.1);
B.caption("7TH CAVALRY PROPERTY IN THAT CAMP", T_PROP + 0.1, END - 0.1);
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / S, wind: [40, -14] }) });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32], { show: true });
}
