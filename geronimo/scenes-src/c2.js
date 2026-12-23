// coordinator (pilot v2 gate, = littlebighorn c2 / hancock m2e): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later;
// flash-sync camera holds (the camera stands still from 0.13 s before each volley start to 0.03 s after it).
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
// C2 (c-2), Battle 29 "Geronimo Was Never Caught". Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day: carbines).
// Build (from geronimo/): python3 kit/build_scene.py c2 border c-2 c-2 --borrow
// r2 (full r1 critic B 8: the cold open re-voiced shorter, 17.4 s): no heliographs, no 3,000-mile route/card here (both only in chapter 2).
// Map `border` (z9). Map px (kit/PLACES.md): Fort Huachuca 1041,639; Bisbee 1193,684 / Fronteras 1326,918 / Bavispe 1553,1095 (painted towns: boxes
//   >= 20 px off); the border y ~733; Sierra de Teras 1501,973; the May fights (LYT estimates, FACT_NOTES part1 C): Santa Cruz, Sonora ~949,772 (15 May)
//   and the Pinito Mountains ~877,832 (3 May), northern Sonora.
// FACTS (FACT_NOTES part1 C; OWNER_DECISIONS 5): the band = fewer than forty, about half women and children; five months (Apr-Sept 1886); Mexican troops on
//   the band's trail (NO number); two May fights in Sonora in which soldiers were killed; each time the band got away.
// Voice (voice_kokoro.wav r2 silences + char timing, scene s = film s - 18.46): "About half of that band were women and children." 0.11-2.49 ("women"
//   ~1.5) | "For five months, the Army chased them through the Sierra Madre," 3.11-6.56 ("chased" ~4.5, "Sierra Madre" ~5.79) | "while Mexican troops
//   hunted them from the south." 6.92-9.21 ("Mexican troops" ~7.2, "from the south" ~8.5) | "Twice that May," 10.01-10.81 ("May" ~10.5) | "cavalry caught
//   up with them," 11.15-12.46 | "and soldiers died in the shooting." 12.66-14.59 | pause 14.59-15.21 (THE FIGHTS) | "Each time, the band was gone again."
//   15.21-17.19 ("gone again" ~16.45) | silence to 17.99.
// Beats: frame 0 = the band (3 small red mounted boxes) in the mountains south of the line, a blue column (2 cavalry + a pack train) near Fort Huachuca;
//   "women and children": small red family marks pop beside the band; "the Army chased them": the band runs west across northern Sonora, the column
//   follows south over the line; label SIERRA MADRE on its word; "Mexican troops": three GREY boxes (grey tag) close from the south, THE ARMIES gains its
//   grey row; "Twice that May": plaque MAY 1886; "cavalry caught up": the two blue cavalry boxes close on the band at two places; THE FIGHTS in the pause
//   after "shooting": short carbine exchanges (blue, the band's reply, blue; auto-aim, no shake, no deaths shown); "Each time, the band was gone again":
//   the band and the families slip away south-east into the mountains, the column follows a little.
{
const P = "c-2";
const _p = [at(P, "women and children"), at(P, "For five months"), at(P, "Sierra Madre"), at(P, "Mexican troops"), at(P, "from the south"), at(P, "Twice that May"),
  at(P, "cavalry caught up"), at(P, "died in the shooting"), at(P, "Each time"), at(P, "gone again")];   // (the phrases, checked to exist)
const W_ = { women: 1.5, five: 3.11, chased: 4.5, sm: 5.79, mex: 7.2, south: 8.5, twice: 10.01, may: 10.5, cav: 11.15, died: 12.66, each: 15.21, gone: 16.45 };   // measured onsets
const VA = 14.63;   // the voice pause 14.59-15.21 (the fights)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1270, 800, 1.4], [3.0, 1250, 805, 1.42, "sine.inOut"], [W_.mex + 0.4, 1080, 850, 1.42, "power1.inOut"], [W_.cav, 990, 840, 1.52, "sine.inOut"],
  [VA - 0.3, 960, 830, 1.58, "sine.inOut"], [END, 1110, 880, 1.45, "sine.inOut"]];
CAM_KEYS = KEYS;   // CAM_AT (VFRONT) reads the path before camera() at the end (after the volleys fill _VT)
// ---------------------------------------------------------------------------------------------------------------------------------
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = (o.wide ?? 26) / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(6, Math.min(14, Math.round(14 * L * s / 320))), span = o.span ?? Math.max(0.14, n / 80); const { span: _sp, wide: _wd, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const BLK = (id) => B.units[id].el.querySelector(".blk");
// Mexican troops = a third, neutral side: grey box + grey tag (the film's shared GREY pattern, as k1a/k2c/k3b)
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) { g.style.background = "#6f6c66"; g.style.filter = "none"; } };
const DUST = { trail: false, dustSize: 8, dustOp: 0.4 };
// a small pin moved along waypoints (the family marks travel with the band)
const MOVEP = (el, pts, t, dur) => { let L = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(l); L += l; }
  let tt = t; ls.forEach((l, i) => { const d = dur * l / (L || 1); tl.to(el, { left: pts[i + 1][0], top: pts[i + 1][1], duration: d, ease: "none" }, tt); tt += d; }); };
// plaque: 1886 (c1's year); "Twice that May": MAY 1886 (no day spoken)
BW.dateNow("1886");
BW.date("MAY 1886", W_.may); SFX("tick", W_.may + 0.1);
// THE ARMIES (no subtitles): two rows until the Mexican troops are named, then three
const A2 = [{ name: "US Army", color: "#2c57b7" }, { name: "Chiricahua Apache", color: "#bc2528" }];
const A3 = [...A2, { name: "Mexican troops", color: "#8d8a82" }];
BW.legend(0, W_.mex - 0.2, A2); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(W_.mex + 0.35, END + 1, A3);
// ---------------------------------------------------------------------------------------------------------------------------------
// the band (red, mounted, small) in the mountains south of the line; west across northern Sonora to the fight places; then away south-east
const RS = { r0: [1452, 892], r1: [1510, 916], r2: [1480, 962] };
const RF = { r0: [960, 792], r1: [880, 852], r2: [936, 890] };                         // the two fight places (Santa Cruz / the Pinito Mountains)
const RVIA = { r0: [[1250, 850], [1060, 800]], r1: [[1300, 872], [1000, 850]], r2: [[1270, 910], [1040, 900]] };   // north of Fronteras (>= 50 px off it)
const RG = { r0: [1250, 900], r1: [1306, 928], r2: [1268, 968] };                    // "gone again": south-east toward the mountains (off Fronteras)
const RGV = { r0: [[1080, 846]], r1: [[1040, 900]], r2: [[1060, 930]] };
const TARR = VA - 0.45;                                                               // every move ends >= 0.3 s before the first shot
Object.entries(RS).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "", t: 0 }));
gsap.set(Object.keys(RS).map(BLK), { scale: 0.82 });
Object.keys(RS).forEach((id, i) => march(id, [RS[id], ...RVIA[id], RF[id]], W_.five + 0.1 + 0.1 * i, W_.died - W_.five - 0.3 - 0.1 * i, DUST));
Object.keys(RS).forEach((id, i) => march(id, [RF[id], ...RGV[id], RG[id]], W_.each + 0.1 + 0.08 * i, END - W_.each - 0.3 - 0.08 * i, { ...DUST, dustOp: 0.5 }));
// "women and children": the family marks beside the band (small red marks, no boxes), travelling with it
const FAM = [[1470, 942], [1500, 948], [1530, 948], [1515, 985]];
const FAMF = [[1000, 822], [1020, 838], [990, 866], [1010, 905]];
const FAMG = [[1180, 900], [1210, 920], [1196, 950], [1226, 960]];
const FAM_EL = FAM.map(([x, y], i) => { const el = pinS(GG.pin(`<div style="width:11px;height:11px;border-radius:50%;background:#bc2528;border:2px solid #15130f;box-shadow:0 1px 3px rgba(0,0,0,.5)"></div>`, x, y, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, W_.women + 0.08 * i); return el; });
FAM_EL.forEach((el, i) => { MOVEP(el, [FAM[i], [1290, 885 + 10 * i], FAMF[i]], W_.five + 0.3, W_.died - W_.five - 0.5);
  MOVEP(el, [FAMF[i], FAMG[i]], W_.each + 0.05, END - W_.each - 0.3); });
// the blue column near Fort Huachuca: 2 cavalry boxes + the pack train (wagon); it follows south over the line, the cavalry close in on "caught up"
const BS = { b0: [1086, 628], b1: [1030, 660], w0: [1112, 690] };                    // ~40 px north of the line, so the crossing reads as a move
const BM = { b0: [1010, 700], b1: [930, 752], w0: [1090, 700] };                     // over the line by "Twice that May"
const BF = { b0: [952, 734], b1: [836, 806], w0: [1060, 712] };                      // the fights: b0 north of r0, b1 north-west of r1 (~57-60 map px = ~95 screen px)
const BK = { b0: [1010, 790], b1: [930, 850], w0: [1090, 760] };                     // "gone again": the column follows a little
UNIT("b0", "allies", BS.b0, "cavalry", { ech: "", t: 0 }); UNIT("b1", "allies", BS.b1, "cavalry", { ech: "", t: 0 }); UNIT("w0", "allies", BS.w0, "supply", { ech: "", t: 0 });
gsap.set(BLK("w0"), { scale: 0.82 });
["b0", "b1", "w0"].forEach((id, i) => march(id, [BS[id], BM[id]], W_.chased + 0.15 * i, W_.twice - W_.chased - 0.2, { ...DUST, dustOp: id === "w0" ? 0.3 : 0.4 }));
["b0", "b1"].forEach((id, i) => march(id, [BM[id], BF[id]], W_.cav + 0.1 + 0.15 * i, TARR - W_.cav - 0.25 - 0.15 * i, DUST));
march("w0", [BM.w0, BF.w0], W_.cav + 0.3, 1.6, { ...DUST, dustOp: 0.3 });
["b0", "b1", "w0"].forEach((id, i) => march(id, [BF[id], BK[id]], W_.gone - 0.2 + 0.1 * i, END - W_.gone - 0.1, { ...DUST, dustOp: 0.3 }));
// "Sierra Madre": the place name on its word (~3.5 s)
PLACE_LABEL("Sierra Madre", [1500, 1060], W_.sm, { size: 38 });
// "Mexican troops hunted them from the south": three GREY boxes (a third, neutral side; never the US flag; grey tag) close from the south
const MS = { m0: [930, 1200], m1: [1030, 1222], m2: [1130, 1206] };
const MF = { m0: [910, 1020], m1: [1010, 1042], m2: [1110, 1034] };                   // ~100 map px apart (the tag fits); >= 110 px south of the band
Object.entries(MS).forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "", t: W_.mex + 0.05 + 0.1 * i, ...(id === "m1" ? { name: "MEXICAN TROOPS", nameAt: W_.mex + 0.1 } : {}) });
  GREY(id); });
B.units.m1.el.querySelector(".tag").style.fontSize = "24px";   // phone size
Object.keys(MS).forEach((id, i) => march(id, [MS[id], MF[id]], W_.mex + 0.4 + 0.1 * i, W_.twice - W_.mex - 0.2, { ...DUST, dustOp: 0.3 }));
// THE FIGHTS (the pause after "died in the shooting"): blue at Santa Cruz, the band's reply at the Pinito Mountains, blue there (auto-aim, no shake)
VFRONT([BF.b0], RF.r0, VA, { seed: 291, span: 0.12 });
VFRONT([RF.r1, RF.r2], BF.b1, VA + 0.14, { seed: 292, span: 0.1 });
VFRONT([BF.b1], RF.r1, VA + 0.27, { seed: 293, span: 0.1 });   // fix full r2 (critic B 11): more room before "Each"
// gun smoke: ONE preset (musket day = carbines); K = 1 / the camera scale at the fights
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.58, wind: [36, -18] }) });
camera(_camH(KEYS));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17], { show: true });
}
