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
// M2A (m2-1), Custer #23, MOVE 2 THE SWEEP: Tom's Brook (the set-up), the Union camps on Cedar Creek, Early's plan. Style W borrow look (LOCK v2 = r22),
// content only. Build (from custer/): python3 kit/build_scene.py m2a cedar m2-1 m2-1 --borrow ; python3 tools/flag_dates.py m2a
// Map `cedar` (z13). Map px: Strasburg 903,1270 (baked name NE of it); Middletown 1379,979 (baked name E); Belle Grove 1244,1030 (painted house, no
//   name); Cedar Creek pike bridge 1155,1139; Hupp's Hill 988,1190; Fisher's Hill 597,1264; Tom's Brook 467,1590 (the map's bottom-left edge; the
//   Woodstock road runs on south off the map); creek mouth 1171,1311; Signal Knob 1085,1477; Newtown 1741,562; Winchester off the top edge (2050,-204).
// FACTS (FACT_NOTES / FACTCHECK_B): Tom's Brook 9 Oct 1864, Custer routed Rosser's cavalry, Rosser's boast, "Woodstock Races"; Rosser = West Point
//   friend; Sheridan away in Winchester; Early's dawn flank attack: Gordon's columns crept round the Union LEFT (east) under Massanutten and over the
//   North Fork at night; Kershaw from Hupp's Hill over Cedar Creek. Union camps: VIII Corps east of the pike (the left), XIX at Belle Grove, VI north-
//   west of Middletown; Custer's 3rd Cavalry Division on the far right (west).
// Beats (spoken words):
//   frame 0: title card MOVE 2 / THE SWEEP alone on the opening words. "ninth of October": plaque 9 OCTOBER 1864 (from SEPTEMBER 1864, sub).
//   "Tom's Brook": label at the bottom-left edge, the blue and red cavalry lines drop in; "Custer had faced": his banner; "Thomas Rosser": Rosser's
//   banner (portrait); "Rosser had boasted": the red line presses north, Rosser's banner pulses; pause after "got.": a blue carbine volley;
//   "Instead, Custer chased his men": a chase (full r2): the four red boxes run SW along the bottom edge, Custer's three boxes + banner gallop
//   after them, one red box breaks apart, a thin blue arrow, the camera follows west; "Woodstock Races": caption. "Ten days later": plaque 19 OCTOBER 1864 (implied by the words), camera up to Cedar Creek;
//   "Sheridan's army lay in camp": the blue camps drop in; "Cedar Creek": carved river name; "Sheridan himself": his banner at Belle Grove;
//   "away in Winchester": his HQ box rides north up the pike and fades, a thin arrow + WINCHESTER at the frame top.
//   "The Confederate plan": the red boxes at Fisher's Hill (no label: the place is not spoken); "Early's smaller army": Early's banner;
//   "creep around the Union camps": Gordon's column creeps east under the mountain, over the North Fork, round the Union left; Kershaw along the pike
//   to Hupp's Hill; "in the dark": night; "hit them from the side at dawn": two thin red arrows at the camps' flank; "In other words": the camera
//   pushes onto the camps (focus), "undo everything": the blue camps pulse. m2b opens on this framing (night).
{
const P = "m2-1";
const T_9 = at(P, "ninth of October"), T_TOMS = at(P, "Tom's Brook"), T_CUS = at(P, "Custer had faced"), T_ROSSER = at(P, "Thomas Rosser"),
  T_BOAST = at(P, "Rosser had boasted"), T_GIVE = at(P, "give Custer"), T_GOT = at(P, "ever got"), T_INST = at(P, "Instead, Custer chased"), T_FAR = at(P, "so far"),
  T_WR = at(P, "Woodstock Races"), T_TEN = at(P, "Ten days later"), T_SARMY = at(P, "Sheridan's army"), T_CC = at(P, "Cedar Creek"),
  T_SHIM = at(P, "Sheridan himself"), T_AWAY = at(P, "away in Winchester"), T_WIN = at(P, "Winchester"), T_PLAN = at(P, "The Confederate plan"),
  T_EARLY = at(P, "Early's smaller army"), T_CREEP = at(P, "creep around"), T_DARK = at(P, "in the dark"), T_HIT = at(P, "hit them from the side"),
  T_OW = at(P, "In other words"), T_UNDO = at(P, "undo everything"), T_VALLEY = at(P, "in the Valley");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
// fix r1 (critic A R4): the map ends at y 1620, so Tom's Brook is staged ~110 px north of the edge and the camera sits on the bottom edge
// (cy 1336 = 1620 - 540 / 1.9): the running red boxes stay on screen; the card shows while they run; the move to 19 October after it
// full r2 (critic A fix 3): the frame starts ~90 px east and FOLLOWS the chase south-west along the bottom edge (cy 1336 = the edge limit)
const _CK = [[0, 592, 1306, 1.9], [T_INST + 0.3, 592, 1322, 1.9], [T_WR + 0.6, 512, 1336, 1.9, "sine.inOut"], [T_TEN + 0.35, 510, 1336, 1.9], [T_SARMY + 1.6, 1180, 1060, 1.8, "power2.inOut"],
  [T_SHIM, 1195, 1050, 1.8], [T_AWAY + 0.6, 1300, 1000, 1.7, "power2.inOut"], [T_PLAN, 1300, 1000, 1.7], [T_EARLY + 0.3, 950, 1210, 1.55, "power2.inOut"],
  [T_OW, 980, 1205, 1.6], [T_OW + 2.2, 1220, 1110, 2.1, "power2.inOut"], [END, 1214, 1112, 2.12]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const PIKE = GD.bake.roads.find((r) => r.id === "pike").paths[0];
// VOLLEY FRONT (Longstreet / m1b pattern): the shots run along the WHOLE front of the firing boxes (muzzle edges, out to the outer box edges)
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE SWEEP</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_TOMS - 0.1 });
BW.dateNow("SEPT. 1864");   // audit: "SEPTEMBER 1864" overflowed the plaque; = sub's last plaque
BW.date("9 OCTOBER 1864", T_9 + 0.05); SFX("tick", T_9 + 0.15);
BW.date("19 OCTOBER 1864", T_TEN + 0.45); SFX("tick", T_TEN + 0.55);
BW.legend(T_ROSSER + 0.9, T_INST + 0.2, [   // full r2: steps out before the chase runs into its corner
  { name: "Union", sub: "Custer's division", color: "#2c57b7" }, { name: "Confederates", sub: "Rosser's cavalry", color: "#bc2528" }]);
BW.legend(T_EARLY + 0.6, END + 1, [{ name: "Union", sub: "Sheridan's army", color: "#2c57b7" }, { name: "Confederates", sub: "Early's army", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// TOM'S BROOK (bottom-left edge): the blue line (north) faces Rosser's red line (south); both drop in on "Tom's Brook"
const TB = { b1: [400, 1360], b2: [470, 1352], b3: [540, 1345] }, TR = { r1: [380, 1454], r2: [445, 1450], r3: [510, 1446], r4: [575, 1442] };   // full r2: four red boxes
Object.entries(TB).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: T_TOMS + 0.1 + i * 0.12 }));
Object.entries(TR).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_TOMS + 0.3 + i * 0.12 }));
PLACE_LABEL("Tom's Brook", [650, 1400], T_TOMS + 0.05, { dx: 0, dy: 0, size: 28 });
const CUS0 = BANNER("custer", "George A. Custer", "us", "b1", T_CUS + 0.05, { side: "nw", until: T_TEN + 0.6 });
const ROS0 = BANNER("rosser", "Thomas Rosser", "gb", "r4", T_ROSSER + 0.05, { side: "se" });
// "Rosser had boasted ... the best whipping he ever got": the red line presses north (dust), the banner pulses
const TR2 = Object.fromEntries(Object.entries(TR).map(([id, p]) => [id, [p[0], p[1] - 46]]));   // audit: halts ~85 screen px from the blue line (r22 volley geometry)
Object.keys(TR).forEach((id, i) => march(id, [TR[id], TR2[id]], T_BOAST + 0.3 + i * 0.15, 2.2, { trail: false, dustSize: 16, dustOp: 0.35 }));
PULSE(ROS0.firstElementChild, T_GIVE + 0.05);
// pause after "got.": the blue carbine volley (auto-aim at the red line)
const V1 = 11.52;
VFRONT(Object.values(TB), [478, 1420], V1, { seed: 211, shake: ["r1", "r2", "r3", "r4"] });
["r1", "r2", "r3", "r4"].forEach((id, i) => BW.hit(id, V1 + 0.35 + i * 0.07, { from: TB.b2, at: TR2[id], loss: 0.1, marks: 1, until: T_TEN }));
// "Instead, Custer chased his men so far" (full r2, critic A fix 3: a real chase): the four red boxes break and run SOUTH-WEST down the valley
//   toward the bottom-left edge (dust), Custer's three boxes + his banner gallop after them on the same line ~0.5 s behind (never closer, never
//   crossing), r2 breaks apart mid-run, a thin blue arrow points the chase on; the camera follows them west along the bottom edge
const RUN = [-210, 100];   // ~230 map px = ~440 screen px SW, kept above the lower-third caption (the map ends at y 1620)
Object.keys(TR).forEach((id, i) => march(id, [TR2[id], [TR2[id][0] + RUN[0] * 0.5, TR2[id][1] + RUN[1] * 0.5 + 6], [TR2[id][0] + RUN[0], TR2[id][1] + RUN[1]]],
  T_INST + 0.1 + [0.1, 0, 0.15, 0.05][i], 4.6, { trail: false, dustSize: 22, dustOp: 0.5 }));
BW.rout("r2", T_FAR + 0.35, { dir: [-0.76, 0.65], n: 4 });
tl.to(ROS0, { autoAlpha: 0, duration: 0.6 }, T_FAR + 1.1);   // off before the caption (it would sit on it)
Object.entries(TB).forEach(([id, p], i) => march(id, [p, [p[0] + RUN[0] * 0.5 + 4, p[1] + RUN[1] * 0.5], [p[0] + RUN[0] + 6, p[1] + RUN[1] - 4]],
  T_INST + 0.6 + i * 0.1, 4.6, { trail: false, dustSize: 24, dustOp: 0.55 }));
arw({ pts: [[420, 1410], [350, 1445], [280, 1478]], side: "carth", t: T_FAR + 0.05, dur: 1.0, width: AW(1.95, 10) });
B.caption("THE WOODSTOCK RACES", T_WR - 0.15, T_TEN + 0.3);   // fix r1: on while the red boxes run, off before the move to 19 October
tl.to(["b1", "b2", "b3", "r1", "r3", "r4"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.5 }, T_TEN + 1.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// CEDAR CREEK: "Sheridan's army lay in camp": VIII Corps east of the pike (the left), XIX at Belle Grove, VI north-west of Middletown,
// Custer's cavalry division on the far right (west). Same positions open m2b.
const CAMP = { v1: [1230, 1135], v2: [1285, 1100], x1: [1185, 1075], x2: [1205, 1010], s1: [1270, 950], s2: [1325, 935] };
Object.entries(CAMP).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XXX", t: T_SARMY + 0.1 + i * 0.1 }));
const CAV = { c1: [930, 880], c2: [965, 925], c3: [1000, 970], c4: [985, 860], c5: [1020, 905], c6: [1055, 950] };
Object.entries(CAV).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: T_SARMY + 0.7 + i * 0.08 }));
RIVER("cedar_creek", "Cedar Creek", T_CC + 0.05, { near: [1140, 870], side: "below" });
// "Sheridan himself was away in Winchester": his HQ box at Belle Grove, then it rides north up the pike and fades; arrow + name at the frame top
UNIT("sh", "allies", [1268, 1056], "cavalry", { ech: "", t: T_SHIM - 0.05 });
BANNER("sheridan", "Philip Sheridan", "us", "sh", T_SHIM + 0.05, { side: "right", until: T_AWAY + 1.0 });
{ const P0 = PIKE.filter((q) => q[0] > 1300 && q[0] < 1600 && q[1] < 1040); const path = [[1268, 1056], [1300, 1030], ...P0];
  march("sh", path, T_AWAY + 0.1, 1.9, { trail: false, dustSize: 16, dustOp: 0.4 }); tl.to(B.units.sh.el, { autoAlpha: 0, duration: 0.5 }, T_AWAY + 1.7);
  arw({ pts: [[1400, 950], ...PIKE.filter((q) => q[0] > 1420 && q[0] < 1600 && q[1] < 940)], side: "carth", t: T_AWAY + 0.15, dur: 1.2, width: AW(1.7, 9) }); }
PLACE_LABEL("&#9650; Winchester", [1600, 762], T_WIN + 0.1, { dx: 150, dy: -30, size: 26 });
// ---------------------------------------------------------------------------------------------------------------------------------
// THE PLAN: Early's army at Fisher's Hill (south-west of Strasburg); Gordon's column creeps east under the mountain, over the North Fork,
// round the Union left (east); Kershaw along the pike to Hupp's Hill
const GP = [[690, 1350], [760, 1400], [850, 1430], [980, 1450], [1100, 1420], [1170, 1350], [1240, 1290], [1290, 1250], [1330, 1205]];
const G0 = { g1: [690, 1350], g2: [655, 1318], g3: [620, 1286] }, KER = { k1: [720, 1232], k2: [780, 1264] };
Object.entries(G0).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_PLAN + 0.2 + i * 0.12 }));
Object.entries(KER).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_PLAN + 0.6 + i * 0.12 }));
UNIT("e1", "british", [592, 1240], "cavalry", { ech: "", t: T_PLAN + 0.9 });
const EAR = BANNER("early", "Jubal Early", "gb", "e1", T_EARLY + 0.05, { side: "nw", until: T_OW + 0.2 });
{ const gp = { g1: GP, g2: [G0.g2, ...GP.slice(0, 8)], g3: [G0.g3, G0.g2, ...GP.slice(0, 7)] }, v = LEN(GP) / 5.6, t0 = T_CREEP - 0.1;
  Object.entries(gp).forEach(([id, pts]) => march(id, pts, t0, LEN(pts) / v, { trail: false, dustSize: 14, dustOp: 0.25, n: 40 }));
  arw({ pts: GP.slice(1, 7), side: "rome", t: T_CREEP + 0.1, dur: 3.6, width: AW(1.55, 8), until: T_HIT + 1.2 }); }
march("k1", [KER.k1, [790, 1206], [860, 1168], [930, 1150], [1000, 1170]], T_CREEP + 0.3, 4.4, { trail: false, dustSize: 14, dustOp: 0.25 });
march("k2", [KER.k2, [830, 1236], [900, 1204], [975, 1196], [1030, 1218]], T_CREEP + 0.5, 4.4, { trail: false, dustSize: 14, dustOp: 0.25 });
// "in the dark": night (start value set: no black snap)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", T_DARK, 2.0, 0.7);
// "hit them from the side at dawn": two thin red arrows at the camps' flank (Gordon from the east, Kershaw over the creek from the south)
arw({ pts: [[1345, 1190], [1320, 1150], [1300, 1122]], side: "rome", t: T_HIT + 0.05, dur: 0.9, width: AW(1.6, 9) });
arw({ pts: [[1045, 1205], [1110, 1185], [1190, 1160]], side: "rome", t: T_HIT + 0.35, dur: 0.9, width: AW(1.6, 9) });
// "In other words": the camps (focus), "undo everything": they pulse
focus([1250, 1060], 120, T_OW + 0.4, END);
Object.keys(CAMP).forEach((id, i) => PULSE(BLK(id), T_UNDO + 0.1 + i * 0.07, 1.15));
if (GD.var.audit) LABEL_AUDIT([2, 6, 12, 18, 22, 26, 32, 38], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.95, wind: [30, -30] }) });
}
