// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-custer-ref/m3c.js.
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
// M3D (m3-6), Jeb Stuart #25, MOVE 3 THE HILL: the fight for Fleetwood Hill. Style W borrow look (LOCK v2 = r22), smoke preset "musket.day"
// (pistol / carbine volleys). Build (from stuart/): python3 kit/build_scene.py m3d brandy m3-6 m3-6 --borrow
// Map `brandy` (z13). Map px: Fleetwood (house) 1365,729; the crest ~1360-1440 x 670-715; Brandy Station 1303,797; the creek ~1380,767.
// FACTS (FACT_NOTES move 3): Jones's brigade reached the crest with the Federals ~50 yards from it; Hampton's brigade charged and swept the hill
//   [V ABT]; charges and counter-charges for hours, the largest cavalry battle of the war [S]; Stuart held the hill.
// ARCHIVE INSERT (archive_inserts.json): "For hours, the two sides charged" .. "the largest cavalry battle of the war." (~10.0-19.9 s): Stuart's
//   1863 photograph covers the map: no cards, labels or shots in that window (the boxes keep moving under it).
// Beats (spoken words, scene s):
//   frame 0 = m3c's last frame (Jones's and Hampton's boxes galloping back, Stuart's HQ west of the hill, McClellan + the gun on the crest, Gregg's
//   line below the hill). "Grumble Jones's brigade": tag JONES; "reached the crest": Jones's box rides onto the crest (dust), McClellan's box
//   steps back; "the Union troopers were only about fifty yards from the top": Gregg's line climbs to ~50 px of the crest; red carbine volley in
//   the pause after "top." (5.98), Jones is hit. "Wade Hampton's brigade": his banner; "charged across the hill": two Hampton boxes charge down both
//   sides of the crest (dust, no flashes), stopping ~40 px short; the red flank box routs; blue pistol volley in the pause after "hill." (9.56),
//   the red line is thrown back down the slope. (Archive insert.) "When it was over": the red line pulls back east (dust);
//   "Stuart still held": FORM 1 blue hatching of the hill; the camera pulls back (= m3e frame 0).
// Voice pauses (scene s): 5.96-6.70, 9.54-10.11, 10.91-11.25, 14.78-15.14, 16.62-16.95, 19.26-19.98, 20.71-21.03, 22.36-.
{
const P = "m3-6";
const T_JONES = at(P, "Grumble Jones"), T_CREST = at(P, "reached the crest"), T_UNION = at(P, "the Union troopers"), T_FIFTY = at(P, "fifty yards"),
  T_HAMP = at(P, "Wade Hampton"), T_CHG = at(P, "charged across"), T_HOURS = at(P, "For hours"), T_OVER = at(P, "When it was over"), T_HELD = at(P, "Stuart still held");
const V1 = 5.98, V2 = 9.56;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.03 });   // F2 r1: cloud shadows halved (critic A 3)
// F2 r1 (critic A 2): Fleetwood Hill as a painted relief ridge (tools/make_fleetwood_ridge.py: the 2e painted-relief manner, NW-lit crest,
//   soft SE shade, no hachures; spine from the GEO line GNIS summit 1314,611 -> Fleetwood Heights Rd 1385,740, set on the crest the units hold)
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const RIDGE = (t = 0, until) => MAPLAYER("assets/media/fleetwood_ridge.png", 1020.5, 308.5, 679, 731, t, until);
RIDGE(0);

const C0 = [1402, 688, 1.95], CEND = [1390, 720, 1.75];   // C0 = m3c's last framing; CEND = m3e frame 0
const _CK = [[0, ...C0], [2.6, 1405, 700, 2.6, "power2.inOut"], [T_HOURS, 1405, 702, 2.62], [T_OVER - 0.3, 1405, 712, 2.2, "power2.inOut"], [END - 0.2, ...CEND, "power2.inOut"], [END, ...CEND, "none"]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
NOW0(PLACE_LABEL("Fleetwood Hill", [1365, 729], 0, { dx: -150, dy: -30, size: 28, hold: 1e3, until: END - 0.3 }));   // F2 r1: carried from m3c, kept through the fight
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (m3c's "Late morning"), THE ARMIES
{ const PQ = BW.time(0, { header: "9 JUNE 1863", label: "Late morning" }); }
NOW0(BW.O.root.querySelector(".pdate"));
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry", color: "#2c57b7" }, { name: "Union", sub: "Pleasonton's cavalry", color: "#bc2528" }];
BW.legend(0, END + 1, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3c's end
const BL = { cL: [1402, 568], cJ: [1440, 640], cH: [1392, 628], hq: [1318, 640], mc: [1345, 688] };   // F2 r1: mc 15 px west (its longer H. B. McCLELLAN tag clear of the gun)
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: ["hq", "mc"].includes(id) ? "" : "X", name: id === "cJ" ? "JONES" : id === "mc" ? "H. B. McCLELLAN" : undefined, nameAt: id === "cJ" ? T_JONES + 0.05 : 0 }));
UNIT("a1", "allies", [1348, 578], "artillery", { ech: "" }); UNIT("a2", "allies", [1546, 562], "artillery", { ech: "" });
UNIT("gn", "allies", [1405, 712], "artillery", { ech: "" });
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", 0, { side: "up" });
const RB = { bi: [1438, 508, "infantry"], b1: [1490, 494, "cavalry"], b2: [1542, 484, "cavalry"] };
Object.entries(RB).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: "X", name: id === "b1" ? "BUFORD" : undefined, nameAt: 0 }));
const PLB = BANNER("pleasonton", "Alfred Pleasonton", "gb", "b2", 0, { side: "se" });
const RL = { g1: [1348, 780, "cavalry"], g2: [1408, 762, "cavalry"], gi: [1471, 750, "infantry"], rg1: [1290, 745, "artillery"], rg2: [1515, 705, "artillery"] };
Object.entries(RL).forEach(([id, [x, y, ty]]) => UNIT(id, "british", [x, y], ty, { ech: ty === "artillery" ? "" : "X" }));
// (Gregg's banner left in m3c on "Above the station": the hill reads clean)
// "Grumble Jones's brigade reached the crest": Jones onto the crest (dust); McClellan's box steps back behind it
const CR = { cJ: [1430, 680] };
march("cJ", [BL.cJ, [1436, 660], CR.cJ], T_JONES + 0.2, T_CREST - T_JONES + 0.6, { trail: false, dustSize: 22, dustOp: 0.5 });
march("mc", [BL.mc, [1325, 690], [1298, 690]], T_CREST, 1.2, { trail: false, dust: false });
tl.to(B.units.mc.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_CREST + 1.3);   // F2 r1: its tag would sit on the hill name
// "the Union troopers were only about fifty yards from the top": Gregg's line climbs to ~50 px of the crest (ends >= 0.3 s before V1)
const UP = { g1: [1352, 742], g2: [1414, 734], gi: [1470, 722] };   // F2 r1: up the slope of the ridge
Object.entries(UP).forEach(([id, p], i) => march(id, [RL[id].slice(0, 2), p], T_UNION + i * 0.12, Math.min(2.0, V1 - 0.35 - T_UNION - i * 0.12), { trail: false, dustSize: 20, dustOp: 0.45 }));
// red carbine volley in the pause after "top.": Jones and the gun crew are hit
VFRONT([UP.g1, UP.g2, UP.gi], [1420, 690], V1, { seed: 361, shake: ["cJ", "gn"] });
BW.hit("cJ", V1 + 0.4, { from: UP.gi, at: CR.cJ, loss: 0.06, marks: 1, until: END });
BW.hit("gn", V1 + 0.5, { from: UP.g2, at: [1405, 712], loss: 0.05, marks: 1, until: END });
// "Then Wade Hampton's brigade charged across the hill": his banner; two boxes charge down both sides of the crest (dust, no flashes)
UNIT("cH2", "allies", [1482, 628], "cavalry", { ech: "X", t: T_HAMP - 0.15 });
const HB = BANNER("hampton", "Wade Hampton", "sc", "cH2", T_HAMP + 0.05, { side: "ne" });
const CHS = { cH: [1340, 716], cH2: [1478, 690] };
march("cH", [BL.cH, [1362, 660], [1346, 690], CHS.cH], T_CHG - 0.1, Math.min(1.6, V2 - 0.4 - T_CHG), { trail: true, dustSize: 26, dustOp: 0.55 });
march("cH2", [[1482, 628], [1484, 660], CHS.cH2], T_CHG, Math.min(1.5, V2 - 0.4 - T_CHG), { trail: true, dustSize: 26, dustOp: 0.55 });
// the red flank box is broken, the others are hit
BW.rout("gi", T_CHG + 1.45, { dir: [0.5, 0.86], n: 4 });
// blue pistol volley in the pause after "hill.": the red line is thrown back down the slope
VFRONT([CHS.cH, CR.cJ, CHS.cH2], [1390, 755], V2, { seed: 362, shake: ["g1", "g2"] });
BW.hit("g1", V2 + 0.35, { from: CHS.cH, at: UP.g1, loss: 0.1, marks: 2, shaken: true, until: END });
BW.hit("g2", V2 + 0.45, { from: CR.cJ, at: UP.g2, loss: 0.1, marks: 2, shaken: true, until: END });
const DN = { g1: [1345, 800], g2: [1440, 790], rg1: [1270, 790], rg2: [1540, 730] };
Object.entries(DN).forEach(([id, p], i) => march(id, [id in UP ? UP[id] : RL[id].slice(0, 2), p], V2 + 0.8 + i * 0.12, 1.8, { trail: false, dustSize: 20, dustOp: 0.4 }));
// (archive insert ~10.0-19.9 s: charges and counter-charges; no cards or shots)
march("cH", [CHS.cH, [1352, 732], CHS.cH], 12.5, 4.0, { trail: false, dust: false });
march("cH2", [CHS.cH2, [1470, 708], CHS.cH2], 13.0, 4.0, { trail: false, dust: false });
// "When it was over": the red line pulls back east (dust); "Stuart still held the hill": FORM 1 blue hatching of the hill
const OUT = { g1: [1430, 820], g2: [1530, 790], rg1: [1360, 820], rg2: [1600, 740] };
Object.entries(OUT).forEach(([id, p], i) => march(id, [DN[id], p], T_OVER + i * 0.1, 2.0, { trail: false, dustSize: 20, dustOp: 0.4 }));
tl.to(B.units.cJ.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_OVER);   // F2 r1: the JONES tag steps out (under the gun box at the wide frame)
HATCH([[[1318, 640], [1372, 620], [1448, 640], [1500, 676], [1498, 720], [1440, 735], [1380, 745], [1330, 735], [1306, 700]]], "allies", T_HELD + 0.05);
SFX("hit", T_HELD + 0.2);
Object.keys(CHS).concat(["cJ"]).forEach((id, i) => PULSE(BLK(id), T_HELD + 0.3 + i * 0.08, 1.15));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 21, 22.5], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.6, wind: [34, -25] }) });
}
