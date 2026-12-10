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
// M2D (m2-5), Stuart #25, MOVE 2 THE GUNS: dawn 3 May. Hooker orders Sickles off Hazel Grove, Stuart's men take it, Alexander sees the gun
// platform, Stuart gives him the hill, ~30 guns roll in. Style W borrow look (LOCK v2 = r22), content only. NO fire in this scene (the
// charges at the works are shown as moves + hits only; no smoke preset needed: none set).
// Build (from stuart/): python3 kit/build_scene.py m2d chanc m2-5 m2-5 --borrow
// Map `chanc` (z14). Map px: Hazel Grove 1189,1024 (painted hamlet, no name); Fairview 1288,971; the Union works (m2c) x 1232-1246, y 828-990;
//   Catharine Furnace 1229,1245 (the guns come up from the south-west).
// FACTS (FACT_NOTES move 2): before first light on 3 May Hooker ordered Sickles off Hazel Grove; Archer's brigade took it; Col. Edward Porter
//   Alexander massed about 30 guns there (NPS 30-31); Union ~34 guns on Fairview. Gun boxes: 7 boxes = the ~30 guns (each box a battery).
// Voice (voice.wav, scene s; pauses + syllable timing): "Then Hooker made a mistake." 0-1.31 | "Early on the third, he ordered Daniel Sickles
//   to pull his men back from a clearing called Hazel Grove." 1.95-7.10 ("Daniel Sickles" ~3.6, "pull his men back" ~4.6, "Hazel Grove" ~6.45) |
//   "Stuart's men took it at once." 7.83-9.44 | "And a young artillery colonel," 9.91-11.49 | "Edward Porter Alexander," 11.85-13.25 | "saw what
//   it was:" 13.55-14.44 | "the best gun platform on the whole field." 14.86-17.07 | "Stuart did not keep throwing his infantry at the log works
//   alone." 17.76-21.37 | "Instead, he gave Alexander the hill," 22.01-24.14 | "and Alexander brought up about thirty guns." 24.50-26.72 | to 27.69.
// Beats: frame 0 = m2c's last frame (1220,970 x1.9, morning): the blue lines, Stuart's banner, the red works, Fairview's guns, Sickles' box at
//   Hazel Grove, Hooker's banner. "Hooker made a mistake": his banner pulses; "Daniel Sickles": his banner on the Hazel Grove box; "pull his men
//   back": it withdraws north-east (arrow); "Hazel Grove": label + focus; "Stuart's men took it at once": a blue box takes the clearing, FORM 1
//   blue hatching; "artillery colonel": a blue gun box on the clearing; "Edward Porter Alexander": tag ALEXANDER; "the best gun platform": focus
//   + a thin ink line of fire from the clearing to Fairview; "throwing his infantry at the log works": two blue boxes lunge at the works, are hit,
//   fall back; "Instead": Stuart's banner pulses; "gave Alexander the hill": his box pulses; "brought up about thirty guns": six more gun boxes
//   roll in from the south-west in rows. Last frame (1215,1000 x1.8) = m2e's frame 0.
{
const P = "m2-5";
const _ph = [at(P, "Hooker made a mistake"), at(P, "Daniel Sickles"), at(P, "pull his men back"), at(P, "Hazel Grove"), at(P, "took it at once"),
  at(P, "artillery colonel"), at(P, "Edward Porter Alexander"), at(P, "gun platform"), at(P, "throwing his infantry"), at(P, "log works"),
  at(P, "Instead"), at(P, "gave Alexander the hill"), at(P, "brought up"), at(P, "thirty guns")];   // phrases (checked to exist)
const W_ = { mistake: 0.3, sick: 3.6, pull: 4.6, hg: 6.45, took: 7.9, col: 10.4, alex: 11.9, plat: 15.3, throw: 18.6, logw: 20.5, inst: 22.02,
  gave: 22.7, brought: 24.9, thirty: 25.7 };
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "morning", lightK: 0.4 });
// F2 r1 (critic A 5): Hazel Grove as an open clearing (tools/make_hazel_clearing.py: a soft sunlit meadow patch painted over the scrub round the
//   Hazel Grove house, roads and the house kept on top), under the living layers
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const CLEARING = (t = 0, until) => MAPLAYER("assets/media/hazel_grove_clearing.png", 992, 910, 300, 260, t, until);
const _CK = [[0, 1220, 970, 1.9], [W_.sick - 0.4, 1222, 975, 1.9], [W_.hg + 0.4, 1215, 1015, 1.95, "power2.inOut"], [W_.took + 1.6, 1205, 1022, 2.0],
  [W_.col + 0.8, 1190, 1030, 2.15, "power2.inOut"], [W_.alex + 1.6, 1192, 1032, 2.15], [W_.plat + 0.4, 1222, 990, 1.75, "power2.inOut"],
  [W_.inst, 1220, 994, 1.76], [END, 1215, 1000, 1.8, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("3 MAY 1863");
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Stuart, Jackson's corps", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2c ends)
const RED = { v: [1318, 862], ii: [1480, 962], xii: [1322, 1042], iii: [1196, 1056], f1: [1272, 860] };
Object.entries(RED).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: id === "f1" ? "XX" : "XXX" }));
const FG = { fg1: [1306, 922], fg2: [1332, 990], fg3: [1272, 1012], fg4: [1362, 900] };
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
const HK = BANNER("hooker", "Joseph Hooker", "gb", "ii", 0, { side: "ne" });
TRENCH([[1232, 828], [1240, 880], [1246, 932], [1238, 990]], 0, { side: "british", enemy: [1120, 900] });
const BL = { j3: [1110, 850], j2: [1114, 906], j1: [1112, 962], r1: [1052, 870], r2: [1050, 948] };   // = m2c end (F2 r1)
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
UNIT("st", "allies", [1000, 906], "cavalry", { ech: "" });
const ST = BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "nw" });
// "Then Hooker made a mistake": his banner pulses
PULSE(HK.firstElementChild, W_.mistake + 0.1, 1.12);
// "he ordered Daniel Sickles to pull his men back from a clearing called Hazel Grove": his banner; the box withdraws north-east (arrow)
const SK = BANNER("sickles", "Daniel Sickles", "gb", "iii", W_.sick + 0.05, { side: "sw", until: W_.took + 2.2 });
march("iii", [RED.iii, [1240, 1082], [1300, 1096], [1352, 1102]], W_.pull + 0.2, 2.6, { trail: false, dustSize: 18, dustOp: 0.45 });
arw({ pts: [[1210, 1068], [1270, 1092], [1330, 1104]], side: "rome", t: W_.pull + 0.3, dur: 1.2, width: AW(1.95, 9) });
CLEARING(W_.hg - 0.6);   // the clearing opens on its words ("a clearing called Hazel Grove") and stays
PLACE_LABEL("Hazel Grove", [1189, 1024], W_.hg + 0.05, { dx: -30, dy: -60, size: 28, hold: 4.5 });
focus([1180, 1030], 70, W_.hg + 0.1, W_.took + 1.0);
// "Stuart's men took it at once": a blue box takes the clearing; FORM 1 blue hatching of the clearing
march("j1", [BL.j1, [1150, 1010], [1185, 1060], [1194, 1112], [1192, 1162]], W_.took + 0.05, 1.9,   // F2 r1: holds the south edge of the clearing, west of the red line (no interleave)
  { trail: false, dustSize: 20, dustOp: 0.5 });
HATCH([[1100, 980], [1228, 962], [1262, 1092], [1150, 1124], [1086, 1062]], "allies", W_.took + 0.8, { hold: 2.2 });
// "And a young artillery colonel, Edward Porter Alexander": a blue gun box on the clearing, tag ALEXANDER on his name
UNIT("ga", "allies", [1185, 1032], "artillery", { ech: "", t: W_.col + 0.05, name: "ALEXANDER", nameAt: W_.alex + 0.05 });
// "the best gun platform on the whole field": focus + a thin ink line of fire to Fairview
focus([1185, 1032], 60, W_.plat - 0.3, W_.plat + 2.6);
{ const g = inkTrace([[1200, 1022], [1250, 996], [1300, 968]], W_.plat + 0.1, W_.throw - 0.3, 3); if (g && g.setAttribute) g.setAttribute("stroke", "#efe3c8"); }
// "Stuart did not keep throwing his infantry at the log works alone": two blue boxes lunge at the works (stop ~40 px short), are hit, fall back
const LUNGE = (id, t, to) => { const p = BL[id]; march(id, [p, to], t, 0.8, { trail: false, dustSize: 24, dustOp: 0.55 });
  BW.hit(id, t + 0.85, { from: [1262, to[1]], at: to, loss: 0.06, marks: 1, until: END + 1 });
  march(id, [to, p], t + 1.1, 1.0, { trail: false, dustSize: 16, dustOp: 0.35 }); };
LUNGE("j3", W_.throw - 0.4, [1194, 852]);
LUNGE("j2", W_.throw + 0.4, [1198, 908]);
// "Instead, he gave Alexander the hill": Stuart's banner pulses, then the gun box
PULSE(ST.firstElementChild, W_.inst + 0.1, 1.12);
PULSE(BLK("ga"), W_.gave + 0.6, 1.25);
tl.to(B.units.ga.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.5 }, W_.brought + 0.4);
// "and Alexander brought up about thirty guns": six more gun boxes roll in from the south-west, in rows facing Fairview
const GP = { g2: [1162, 990], g3: [1120, 1013], g4: [1143, 1055], g5: [1166, 1097], g6: [1098, 1060], g7: [1078, 1012] };
Object.entries(GP).forEach(([id, p], i) => { const s0 = [1040 + i * 12, 1196 - i * 4];
  UNIT(id, "allies", s0, "artillery", { ech: "", t: W_.brought + 0.05 + i * 0.16 });
  march(id, [s0, [(s0[0] + p[0]) / 2 - 10, (s0[1] + p[1]) / 2 + 10], p], W_.brought + 0.2 + i * 0.16, 1.9, { trail: false, dustSize: 16, dustOp: 0.4 }); });
if (GD.var.audit) LABEL_AUDIT([1, 5, 9, 13, 17, 21, 25, 27], { show: true });
camera(_camH(_CK));
}
