// HOOK-B (hook-4), Jeb Stuart #25. Style W borrow look (LOCK v2 = r22). Build (from stuart/):
//   python3 kit/build_scene.py hook-b ride hook-4 hook-4 --borrow --inset chanc --inset brandy
//   (the insets only feed the full-frame layers of snap cuts 2 and 3: Chancellorsville and Brandy Station, each on its own real map)
// Model: scenes-src-custer-ref/hook-b.js (hard cuts behind a black frame, name slam, three snap cuts, gold title). No cloud calls (lock v2).
// NOTE: hook-b crashes in the local snapshot ("Target closed", LOCK.md 2): judge it from earlier frames / the code; the gold title from an mp4.
// Voice (voice.wav pauses + syllable timing, scene s = film s - 55.69): "His name was Jeb Stuart." 0.07-1.56 ("Jeb Stuart" ~0.82) | pause |
//   "He would ride all the way around the Union army." 2.18-4.66 ("ride" ~2.6) | pause | "At Chancellorsville," 5.27-6.25 | "he would take over
//   a wounded general's corps in the night," 6.52-9.21 ("take over" ~6.88, "in the night" ~8.67) | "and win the morning with his guns." 9.53-11.07
//   ("the morning" ~9.87, "his guns" ~10.73) | pause 11.07-11.89 | "And at Brandy Station," 11.89-13.06 | "surprised at dawn in the largest cavalry
//   battle of the war," 13.31-16.97 ("dawn" ~14.0, "the largest cavalry battle" ~14.68) | "he would hold the hill." 17.40-18.31 ("the hill"
//   ~17.95) | pause | "These are his three greatest tactical moves." 19.07-21.51 ("three greatest tactical moves" ~19.7) | silence to 23.25.
// Beats: frame 0 = hook-d's last frame (Forge Bridge: the column at the flooded river, the "?" banner at its head, Cooke's boxes behind);
//   "Jeb Stuart": the "?" banner reveals Stuart (BN.reveal, hit) + BW.goldSlam JEB STUART (map dimmed). Three snap cuts (black frame, whoosh +
//   hit), each on the real map:
//   1 "He would ride all the way around the Union army" (ride, whole map): the blue rider runs the whole loop round the red army (thin blue
//     trail), Stuart's banner riding with it; stamp THE RIDE on "ride"
//   2 "At Chancellorsville ..." (chanc layer): night: Jackson's corps (3 blue boxes) west of Hazel Grove, Stuart's banner on it on "take over";
//     "win the morning": day comes, three blue gun boxes roll onto the Hazel Grove clearing, the corps advances; the guns fire on Fairview in
//     the pause after "his guns" (ONE smoke preset: cannon); stamp THE GUNS on "his guns"
//   3 "And at Brandy Station ..." (brandy layer): dawn: Stuart's boxes at St. James Church + the single gun on Fleetwood Hill; "surprised":
//     red boxes come up from the south toward the hill (Gregg) and down from the north (Buford); "hold the hill": the blue boxes charge back onto
//     the hill (dust), the red boxes are hit and rout south; stamp THE HILL on "the hill"
//   gold title JEB STUART / THREE GREATEST TACTICAL MOVES on "These are his three greatest tactical moves".
{
const H4 = "hook-4";
const _p = [at(H4, "His name was Jeb Stuart"), at(H4, "He would ride all the way around"), at(H4, "At Chancellorsville"), at(H4, "take over a wounded general's corps"),
  at(H4, "win the morning with his guns"), at(H4, "And at Brandy Station"), at(H4, "surprised at dawn"), at(H4, "the largest cavalry battle"), at(H4, "hold the hill"),
  at(H4, "These are his three greatest tactical moves")];
const W_ = { jeb: 0.82, ride: 2.6, take: 6.88, night: 8.67, morn: 9.87, guns: 10.73, dawn: 14.0, large: 14.68, hold: 17.4, hill: 17.95, these: 19.07, moves: 19.7 };
const T1 = 2.14, T2 = 5.23, T3 = 11.85, T4 = W_.these;      // snap-cut times (each a hair before its sentence)
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (one timeline-driven path; every jump hidden by a black cut frame). ride px until T2, then layer px (chanc / brandy)
// ---------------------------------------------------------------------------------------------------------------------------------
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
const CF0 = [1932, 1190, 2.36], CF1 = [1930, 1235, 2.7];   // = hook-d's end (pilot fixes), a push onto the banner through the slam                 // = hook-d's end, a push onto the banner through the slam
const C1 = [1440, 830, 0.667], C2 = [1205, 1000, 2.7], C3 = [1400, 715, 2.5];   // ride (whole map) / chanc / brandy px
seg(0, T1 - 0.05, CF0, CF1);
const cseg = (t, c, until, d) => seg(t, until, c, [c[0] + d[0], c[1] + d[1], c[2] * d[2]], "sine.out");
cseg(T1, C1, T2 - 0.05, [10, 0, 1.06]); cseg(T2, C2, T3 - 0.05, [25, 0, 1.06]); cseg(T3, C3, END + 1, [-15, 10, 1.07]);
camera(camKeys());
// ---------------------------------------------------------------------------------------------------------------------------------
// the hard cuts (a black frame hides each camera jump) + the full-frame layers of the other maps
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const CUTB = scr0("", "inset:0;background:#030406;");
const cut = (t, o = {}) => { tl.fromTo(CUTB, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05, immediateRender: false }, t - 0.06); tl.to(CUTB, { autoAlpha: 0, duration: o.slow || 0.16 }, t + 0.04);
  if (o.whoosh !== false) SFX("whoosh", t - 0.25); SFX("hit", t + 0.02); K.shake(t + 0.02, 3, 0.25); };
const layer = (map) => { const im = document.createElement("img"); im.src = `assets/inset_${map}.jpg`; im.alt = "";
  im.style.cssText = "position:absolute;left:0;top:0;width:2880px;height:1620px;max-width:none;pointer-events:none"; WORLD.insertBefore(im, document.querySelector(".lv-water") || OVL); gsap.set(im, { autoAlpha: 0 }); return im; };
// ride's living layers (water shimmer, cloud shadows, dust) use ride's masks: hidden while a layer is up
onCam(() => { const k = tl.time() >= T2 - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.set(el, { autoAlpha: 1 }, o.t); if (o.until != null) tl.set(el, { autoAlpha: 0 }, o.until); return id; };
const stampAt = (txt, t, until) => { const st = scr0(stampHTML(txt, "#f0e6c8", 54, -5), "left:0;right:0;top:830px;display:flex;justify-content:center;"); slam(st, t, { from: 2.0, shake: 3, until }); return st; };
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: = hook-d's (1862 / 14 June); off at cut 2 (Chancellorsville / Brandy Station: no date spoken)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("14 JUNE 1862", 0, null, false, { month: "1862", day: "14 June", note: "x" }); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); tl.to(PQ, { autoAlpha: 0, duration: 0.12 }, T2 - 0.06); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = hook-d's end: Forge Bridge (ride px), the flood, the broken bridge, the column, Cooke's boxes; the "?" banner reveals Stuart
// ---------------------------------------------------------------------------------------------------------------------------------
const FG = [];
const HF = { h0: [1935, 1266], h1: [1940, 1232], h2: [1950, 1199], h3: [1957, 1166] };
Object.entries(HF).forEach(([id, p]) => FG.push(UNITF(id, "allies", p, "cavalry", { ech: "X", t: 0, until: T1 - 0.01 })));
FG.push(UNITF("k0", "british", [1987, 1060], "cavalry", { ech: "X", t: 0, until: T1 - 0.01, name: "COOKE", nameAt: 0 }));
FG.push(UNITF("k1", "british", [2001, 1025], "cavalry", { ech: "X", t: 0, until: T1 - 0.01 }));
FG.push(UNITF("k2", "british", [2019, 980], "cavalry", { ech: "X", t: 0, until: T1 - 0.01 }));
{ const RV = [[1707, 1195], [1714, 1217], [1737, 1227], [1759, 1244], [1774, 1268], [1801, 1266], [1824, 1270], [1849, 1272], [1873, 1283], [1879, 1304],
    [1896, 1301], [1912, 1302], [1934, 1309], [1954, 1314], [1970, 1310], [1981, 1331], [1982, 1340], [2000, 1372]];
  const d = "M" + RV.map((q) => q.join(" ")).join(" L"), mk = (w, col, op) => { const p = document.createElementNS(NSs, "path");
    Object.entries({ d, fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
    OVL.insertBefore(p, OVL.firstChild); tl.set(p, { attr: { opacity: 0 } }, T1 - 0.01); return p; };
  mk(26, "#4f7f8e", 0.42).style.filter = "blur(3px)"; mk(15, "#6f9fac", 0.55).style.filter = "blur(1.5px)"; mk(5, "#cfe3e6", 0.25);
  const q = [1942, 1309], a = 7, dd = `M${q[0] - a} ${q[1] - a} L${q[0] + a} ${q[1] + a} M${q[0] + a} ${q[1] - a} L${q[0] - a} ${q[1] + a}`;
  [["#efe6cc", 3.0, 0.85], ["#2a2312", 1.6, 1]].forEach(([c, w, op]) => { const g = document.createElementNS(NSs, "path");
    Object.entries({ d: dd, stroke: c, "stroke-width": w, "stroke-linecap": "round", fill: "none", opacity: op }).forEach(([k, v]) => g.setAttribute(k, v)); OVL.appendChild(g); tl.set(g, { attr: { opacity: 0 } }, T1 - 0.01); }); }
BANNER("stuart", "Jeb Stuart", "sc", "h0", 0, { myst: W_.jeb, mystName: "?", side: "west", pop: 1.4, bright: 1.18, until: T1 - 0.02 });
SFX("hit", W_.jeb + 0.05);
const TG1 = W_.jeb + 1.2;
BW.goldSlam("JEB STUART", W_.jeb, TG1, { y: 850, w: 1240, tGrow: W_.jeb + 0.45 });
{ const st = document.createElement("style"); st.textContent = '[data-bwslam="1"] .bn-name,[data-bwslam="1"] .bn-name ~ div{opacity:0 !important}'; document.head.appendChild(st);
  tl.set(SCN, { attr: { "data-bwslam": "1" } }, W_.jeb - 0.05); tl.set(SCN, { attr: { "data-bwslam": "0" } }, W_.jeb + 1.4); }
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 1 (ride, the whole map): "He would ride all the way around the Union army" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
cut(T1);
const RR = [[1150, 960], [1250, 935], [1185, 735], [1335, 1010]];      // the Union corps astride the Chickahominy (ride px)
RR.forEach((p, i) => UNITF("u" + i, "british", p, "infantry", { ech: "XXX", t: T1 - 0.02, until: T2 - 0.01 }));
UNITF("ud", "british", [1983, 790], "supply", { ech: "", t: T1 - 0.02, until: T2 - 0.01 });   // White House depot
[[880, 870], [890, 960]].forEach((p, i) => UNITF("b" + i, "allies", p, "infantry", { ech: "XX", t: T1 - 0.02, until: T2 - 0.01 }));
const LOOPP = [[1129, 758], [1107, 706], [1099, 643], [1090, 569], [1088, 495], [1075, 410], [1074, 354], [1114, 379], [1170, 349], [1221, 339], [1236, 424],
  [1270, 513], [1340, 507], [1391, 550], [1451, 566], [1513, 594], [1578, 624], [1621, 659], [1651, 737], [1668, 786], [1706, 918], [1703, 968], [1689, 1019],
  [1651, 1081], [1650, 1110], [1611, 1125], [1538, 1125], [1463, 1120], [1427, 1105], [1435, 1058], [1382, 1006], [1323, 965], [1234, 924], [1173, 848], [1150, 778], [1129, 758]];
const LOOP = LOOPP.map(([x, y]) => [(x - 734.5) * 2, Math.min(1590, (y - 304) * 2)]);   // penwide (hook-a) -> ride px (kept inside the bottom edge)
UNITF("rider", "allies", LOOP[0], "cavalry", { ech: "X", t: T1 - 0.02, until: T2 - 0.01 });
along("rider", LOOP, T1 + 0.15, 2.65, 48);
{ const p = trail(LOOP, "#2c57b7", 7, T1 + 0.15, 2.65, T2 - 0.2); tl.set(p, { opacity: 0 }, T2 - 0.01); }
BANNER("stuart", "Jeb Stuart", "sc", "rider", T1 + 0.05, { side: "ne", pop: 1.1, bright: 1.1, until: T2 - 0.02 });
SIDEFLAG("gb", [1500, 860], T1 - 0.02, T2 - 0.01);
stampAt("THE RIDE", W_.ride, T2 - 0.12);
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 2 (chanc layer): "At Chancellorsville, he would take over a wounded general's corps in the night, and win the morning with his guns" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
const LCH = layer("chanc"); tl.set(LCH, { autoAlpha: 1 }, T2 - 0.01); tl.set(LCH, { autoAlpha: 0 }, T3 - 0.01);
cut(T2);
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", T2 - 0.03, 0.01); LIGHT("day", W_.morn - 0.1, 0.8);
const JC = [[985, 925], [1010, 985], [1035, 1045]];                       // Jackson's corps west of Hazel Grove (chanc px)
JC.forEach((p, i) => UNITF("j" + i, "allies", p, "infantry", { ech: "XX", t: T2 - 0.02, until: T3 - 0.01 }));
BANNER("stuart", "Jeb Stuart", "sc", "j1", W_.take + 0.05, { side: "sw", pop: 1.2, bright: 1.1, until: T3 - 0.02 });
const FV = { f0: [1300, 958], f1: [1312, 1003], f2: [1290, 912] };       // the Union line at Fairview
Object.entries(FV).forEach(([id, p]) => UNITF(id, "british", p, id === "f1" ? "artillery" : "infantry", { ech: id === "f1" ? "" : "XX", t: T2 - 0.02, until: T3 - 0.01 }));
const HG = { g0: [1172, 985], g1: [1182, 1025], g2: [1166, 1065] };       // Stuart's guns on the Hazel Grove clearing
Object.entries(HG).forEach(([id, p], i) => { const s = [p[0] - 60, p[1] + 10]; UNITF(id, "allies", s, "artillery", { ech: "", t: W_.morn + 0.05 + 0.12 * i, until: T3 - 0.01 });
  march(id, [s, p], W_.morn + 0.1 + 0.12 * i, 0.7, { dustSize: 5, dustOp: 0.4, trail: false }); });
JC.forEach((p, i) => march("j" + i, [p, [p[0] + 55, p[1] + 5]], W_.morn + 0.3 + 0.1 * i, 1.4, { dustSize: 5, dustOp: 0.35, trail: false }));
const TGN = Math.ceil(11.12 * 30 - 1e-6) / 30;                            // the pause after "his guns" (11.07-11.89)
SFX("fire", TGN); BW.cannon([HG.g1[0] + 6, HG.g1[1] - 4], TGN, FV.f0, { unit: "g1", impact: 0.5, target: FV.f0, impactOff: [12, 10] });
BW.hit("f0", TGN + 0.5, { from: HG.g1, at: FV.f0, loss: 0.08 });
stampAt("THE GUNS", W_.guns, T3 - 0.12);
// ---------------------------------------------------------------------------------------------------------------------------------
// ---------- CUT 3 (brandy layer): "And at Brandy Station, surprised at dawn in the largest cavalry battle of the war, he would hold the hill" ----------
// ---------------------------------------------------------------------------------------------------------------------------------
const LBR = layer("brandy"); tl.set(LBR, { autoAlpha: 1 }, T3 - 0.01);
cut(T3);
const SJ = { s0: [1452, 655], s1: [1500, 680], s2: [1415, 690] };         // Stuart's men by St. James Church / Fleetwood's north end (brandy px)
Object.entries(SJ).forEach(([id, p]) => UNITF(id, "allies", p, "cavalry", { ech: "X", t: T3 - 0.02, until: T4 + 0.3 }));
UNITF("a0", "allies", [1362, 724], "artillery", { ech: "", t: T3 - 0.02, until: T4 + 0.3 });   // the single gun on Fleetwood Hill
BANNER("stuart", "Jeb Stuart", "sc", "s0", T3 + 0.05, { side: "ne", pop: 1.2, bright: 1.1, until: T4 + 0.3 });
// "surprised at dawn": Buford from the north (Beverly's Ford road), Gregg from the south (Brandy Station) toward the hill
const GR = { q0: [[1290, 905], [1325, 805]], q1: [[1350, 915], [1385, 815]] }, BU = { n0: [[1520, 520], [1500, 585]], n1: [[1585, 545], [1560, 600]] };
Object.entries(GR).forEach(([id, r], i) => { UNITF(id, "british", r[0], "cavalry", { ech: "X", t: W_.dawn + 0.05 + 0.1 * i, until: T4 + 0.3 });
  march(id, r, W_.dawn + 0.15 + 0.1 * i, 1.9, { dustSize: 5, dustOp: 0.45, trail: false }); });
Object.entries(BU).forEach(([id, r], i) => { UNITF(id, "british", r[0], "cavalry", { ech: "X", t: W_.large + 0.05 + 0.1 * i, until: T4 + 0.3 });
  march(id, r, W_.large + 0.1 + 0.1 * i, 1.5, { dustSize: 5, dustOp: 0.45, trail: false }); });
// "hold the hill": the blue boxes charge back onto the hill (stop ~40 px short), the red boxes are hit and rout south
march("s2", [SJ.s2, [1340, 765]], W_.hold + 0.05, 0.9, { dustSize: 6, dustOp: 0.55, trail: false });
march("s1", [SJ.s1, [1440, 720], [1395, 772]], W_.hold + 0.1, 1.0, { dustSize: 6, dustOp: 0.55, trail: false });
BW.hit("q0", W_.hill, { from: [1340, 765], at: GR.q0[1], loss: 0.08 }); BW.hit("q1", W_.hill + 0.1, { from: [1395, 772], at: GR.q1[1], loss: 0.08 });
BW.rout("q0", W_.hill + 0.35, { dir: [-0.2, 1], n: 4 }); BW.rout("q1", W_.hill + 0.45, { dir: [0.1, 1], n: 4 });
stampAt("THE HILL", W_.hill, T4 - 0.1);
// ---------------------------------------------------------------------------------------------------------------------------------
// the title: the Brandy shot dims, JEB STUART / THREE GREATEST TACTICAL MOVES
// ---------------------------------------------------------------------------------------------------------------------------------
const TDIM = scr0("", "inset:0;background:linear-gradient(0deg,rgba(5,7,13,0.3) 0%,rgba(5,7,13,0.72) 70%);"); SCN.insertBefore(TDIM, document.getElementById("date"));
tl.fromTo(TDIM, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, T4);
SFX("hit", T4 + 0.1);
tl.to([...document.getElementById("pins").children, ...[...OVL.children].filter((e) => !["defs", "style"].includes(e.tagName.toLowerCase()))], { autoAlpha: 0, duration: 0.4 }, T4 - 0.05);   // no units / flags under the letters
BW.goldTitle("JEB STUART", T4 - 0.05, END + 5, { y: 470, w: 1300, tGrow: T4 + 0.4, sub: ["THREE GREATEST TACTICAL MOVES", W_.moves] });
// THE ARMIES: steps out for the name slam and the title (one big thing at a time)
BW.legend(0, W_.jeb - 0.15, [{ name: "Confederates", sub: "Lee's cavalry", color: "#2c57b7" }, { name: "Union", sub: "cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(TG1 + 0.4, T4 - 0.3, [{ name: "Confederates", sub: "Stuart", color: "#2c57b7" }, { name: "Union", sub: "the Union army", color: "#bc2528" }]);
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot; the cloud drifts west, away from Fairview
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / (C2[2] * 1.04), cwind: [-16, -5], capBoxes: [BW.capBox("target", [FV.f0[0] - 14, FV.f0[1] - 10, FV.f0[0] + 14, FV.f0[1] + 10], TGN + 0.4, T3)] }) });
}
