// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds.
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
// HOOK-D (hook-3b), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-d gettys hook-3b hook-3b --borrow
// Model: scenes-src-longstreet-ref/hook-d.js. Map `gettys` (z14), camera scale 2.0-2.25. 14.85 s.
// Voice (voice.wav, scene s = film s - 28.81): "His best brigades came off the ridge in one great column," 0.05-3.59 | pause 3.59-4.10 |
//   "straight at the Union guns." 4.10-5.81 | pause 5.81-6.38 | "Only one fresh Union regiment was left to meet them." 6.38-9.56 | pause 9.56-10.17 |
//   "And at its head rode a general who had worn his star for four days." 10.17-13.90 | 13.90-14.85 silence.
// Beats: frame 0 = hook-c's end (the red column on Cress Ridge under Stuart's banner, the Michigan line, the Union gun, Gregg's boxes);
//   "came off the ridge in one great column": the column comes south at the trot (dust) straight at the gun; the four dismounted Michigan boxes
//   step out to both sides of its path (fences); VOLLEY 1 (west flank) in the pause 3.59-4.10, VOLLEY 2 (east flank) in the pause 5.81-6.38,
//   VOLLEY 3 (both flanks) in the pause 9.56-10.17, auto-aimed into the column's sides; "Only one fresh Union regiment": one blue box drops in
//   beside the gun, facing the column's head, the "?" banner on it; "four days": the tag 4 DAYS under the banner.
// ONE smoke preset (musket.day). No hero name, no Custer banner (the "?" only).
{
const H = "hook-3b";
const T_OFF = at(H, "came off the ridge"), T_GUNS = at(H, "straight at the Union guns"), T_ONLY = Math.max(at(H, "Only one fresh Union regiment"), 6.38),
  T_HEAD = Math.max(at(H, "And at its head"), 10.17), T_GEN = at(H, "a general who had worn his star"), T_4D = (at(H, "four days"), 13.35);   // measured: "four" ~13.35 (S3 10.17-13.90)
const V1 = 3.62, V2 = 5.84, V3 = 9.6;
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-c's end state (gettys px)
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [[1735, 492], [1812, 480], [1890, 495], [1772, 438], [1850, 430], [1772, 384], [1850, 376]];
const DV = [20, 175];                                     // the column's drive south (it stops short of the gun, ~60 px off its head)
C0.forEach((p, i) => UNIT("r" + i, "british", p, "cavalry", { ech: "X" }));
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => UNIT("m" + i, "allies", p, "cavalry", { ech: "" }));
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => UNIT("g" + i, "allies", p, "cavalry", { ech: "X" }));
const GUN = [1862, 752];
UNIT("gun", "allies", GUN, "artillery", { ech: "" });
SIDEFLAG("us", [1990, 880]); SIDEFLAG("gb", [1975, 430]);
BANNER("stuart", "Jeb Stuart", "gb", "r0", 0, { side: "west", pop: 1.3, bright: 1.1 });
// "came off the ridge": the column trots south (dust, no trail)
const DUST = { dustSize: 30, dustOp: 0.45, trail: false };
const FORM = [[1790, 490], [1825, 548], [1862, 490], [1790, 432], [1862, 432], [1790, 374], [1862, 374]];   // one great column: 2 wide, the lead box ahead
C0.forEach((p, i) => B.move("r" + i, 0.05, Math.max(0.6, T_OFF - 0.15), ...FORM[i]));
FORM.forEach((p, i) => march("r" + i, [p, [p[0] + DV[0], p[1] + DV[1]]], T_OFF + 0.03 * i, 9.2 - T_OFF, DUST));
// the dismounted Michigan boxes step out to the column's flanks (behind fences) and halt >= 0.5 s before their volleys
const MF = [[1630, 560], [1640, 640], [2010, 575], [2020, 655]];
MB.forEach((p, i) => B.move("m" + i, 0.2 + 0.1 * i, 2.4, ...MF[i]));
// VOLLEYS into the column's sides (muzzles ~22 px toward the column, the whole flank front; auto-aim)
const MZW = [[MF[0][0] + 22, MF[0][1] - 10], [MF[1][0] + 22, MF[1][1] + 10]], MZE = [[MF[2][0] - 22, MF[2][1] - 10], [MF[3][0] - 22, MF[3][1] + 10]];
BW.musketVolley(MZW, V1, 0.55, 22, { seed: 13, shake: ["r0", "r3"] });
BW.musketVolley(MZE, V2, 0.55, 22, { seed: 17, shake: ["r2", "r4"] });
BW.musketVolley([MZW[1], MZW[0]], V3, 0.5, 18, { seed: 29, shake: ["r0", "r1"] });
BW.musketVolley([MZE[0], MZE[1]], V3 + 0.3, 0.5, 18, { seed: 31, shake: ["r2"] });
BW.hit("r0", V1 + 0.4, { from: MF[0], at: [FORM[0][0] + DV[0] * 0.3, FORM[0][1] + DV[1] * 0.3], loss: 0.06 });
BW.hit("r2", V2 + 0.4, { from: MF[2], at: [FORM[2][0] + DV[0] * 0.6, FORM[2][1] + DV[1] * 0.6], loss: 0.06 });
// "Only one fresh Union regiment": it drops in beside the gun, facing the column's head; the "?" banner on it
const FR = [1808, 792];
UNIT("f0", "allies", FR, "cavalry", { ech: "", t: T_ONLY + 0.05 });
const QB = BANNER("custer", "George Armstrong Custer", "us", "f0", T_HEAD + 0.1, { myst: END + 60, mystName: "?", side: "west", pop: 1.3, bright: 1.12 });
// "four days": the small tag under the banner
wstampL("4 DAYS", FR[0] - 95, FR[1] + 48, T_4D + 0.05, END + 1, null, 26);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (always moving, scale 2.0-2.25): follow the column south, then onto the fresh box, its banner and the tag
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1808, 586, 2.11], [V1 - 0.3, 1815, 620, 2.05, "sine.inOut"], [V2 - 0.4, 1825, 650, 2.0, "sine.inOut"],
  [T_HEAD + 1.0, 1790, 700, 2.1, "sine.inOut"], [END, 1770, 720, 2.25, "sine.inOut"]]));
{ const PQ = BW.date("AFTERNOON 1863", 0, null, false, { month: "1863", day: "Afternoon", note: "x" });   // = hook-c's last plaque
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.legend(0, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~2.05); the wind direction only (north-east, away from the banner)
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.05, wind: [30, -30] }) });
}
