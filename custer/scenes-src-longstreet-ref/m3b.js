// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later. The locked engine draws a
// priming-pan spark 2 frames before each shot; with a dense ripple the 2nd shot's pan lit the frame before the 1st flash (flash-sync gate).
// flash-sync camera holds: every volley start is recorded (_VT) and camera(_camH(keys)) holds the camera still from 0.13 s before it to 0.03 s after
// (the frames before a ripple-first shot must not light new warm px near it: a moving camera shifts the red boxes' pink X).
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
// M3B (m3-2), Longstreet #22, MOVE 3 THE HIDDEN ROAD: dawn 6 May 1864 on the Orange Plank Road, Hancock's attack and Longstreet's arrival.
// Style W borrow look (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m3b wilderness m3-2 m3-2 --borrow
// Map `wilderness` (z14, ~7.5 m per map px; the dense woods ARE the Wilderness). Map px: Widow Tapp farm 1595,855 (on the road); Brock / Plank
//   junction 1739,722; Longstreet wounded 1681,766; Parker's Store 1182,1106. Plank Road (baked "plank") runs SW -> NE here (Tapp -> Brock Road
//   at about -43 deg), then east. Brock Road (baked "brock") runs N-S through the junction, then south-east.
// FACT_NOTES / FACTCHECK_C move 3: ~5 AM Hancock's II Corps attack up the Plank Road broke Hill's corps back to Tapp field, where Lee was with
//   Poague's guns; ~6 AM Longstreet's two divisions (Field north of the road, Kershaw south) came up at the double-quick after a night march;
//   the Texas Brigade would not advance until Lee, who had started to lead them, went to the rear; the Union advance was stopped in the woods.
// Beats (spoken words):
//   frame 0: dawn; Hill's three blue boxes across the road, Hancock's four red boxes on the Brock Road; plaque 4 MAY 1864 (as m3a ends).
//   "sixth of May": the watch 5 AM, 6 MAY 1864. "Winfield Hancock": his banner (red). "struck the tired Confederate lines": the red boxes
//   advance west up the road, a volley (auto-aim), Hill's boxes are hit. "Orange Plank Road": ink trace on the road + label. "They broke":
//   Hill's boxes fall back to the Tapp farm; the red line follows. "Widow Tapp's field": label. "where Lee himself stood": Lee's banner (his HQ
//   box); "a few guns": a blue artillery box. "Lee's army was breaking": a second red volley. "at about six": the watch 6 AM. "Longstreet's men
//   came up the road": his banner + two blue columns from the west at the double-quick (dust), deploying both sides of the road; Hill's boxes
//   pass behind them (fade). "The Texans": tag TEXANS on the lead box. "who had tried to lead them himself": Lee rides to the front; "went back":
//   Lee rides back west. "they stopped Hancock": the blue volley, every red box hit, the red line stops and gives a step.
{
const P = "m3-2";
const T_FIVE = at(P, "At about five"), T_SIXTH = at(P, "sixth of May"), T_HANC = at(P, "Winfield Hancock"), T_STRUCK = at(P, "struck the tired Confederate lines"),
  T_OPR = at(P, "Orange Plank Road"), T_BROKE = at(P, "They broke, and ran back"), T_TAPP = at(P, "Widow Tapp's field"), T_LEE = at(P, "where Lee himself stood"),
  T_GUNS = at(P, "a few guns"), T_BREAK = at(P, "Lee's army was breaking"), T_SIX = at(P, "at about six"), T_CAME = at(P, "Longstreet's men came up the road"),
  T_DQ = at(P, "at the double-quick"), T_NIGHT = at(P, "after marching through the night"), T_TEX = at(P, "The Texans in front"), T_REF = at(P, "refused to charge"),
  T_LEAD = at(P, "who had tried to lead them himself"), T_BACK = at(P, "went back"), T_STOP = at(P, "they stopped Hancock"), T_WOODS = at(P, "in the woods");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "morning", lightK: 0.5 });
LIGHT("morning", T_SIX, 3.0, 0.28);   // full daylight comes up after six
const _CK = [[0, 1690, 772, 2.7], [T_STRUCK, 1684, 776, 2.7], [T_BROKE + 0.2, 1650, 800, 2.66, "power2.inOut"], [T_BREAK, 1640, 806, 2.66],
  [T_CAME + 0.2, 1600, 862, 2.5, "power2.inOut"], [T_TEX, 1608, 848, 2.54], [T_STOP - 0.2, 1640, 812, 2.72, "power2.inOut"], [END, 1644, 810, 2.74]];
camera([_CK[0]]);   // the start view now; the keyed moves (with the volley holds) are added at the end, after every volley is known
BW.dateNow("4 MAY 1864");
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (id, t, k = 1.25) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
// the Plank Road as a function of x (the baked OSM path, zigzags removed): R(x) on the road, LP(x, k) = k map px across it (+ = south side)
const PR = (() => { const P0 = GD.bake.roads.find((r) => r.id === "plank").paths[0], i0 = P0.findIndex((q) => q[0] > 1395 && q[1] < 1040), out = [];
  for (let i = i0; i < P0.length; i++) if (!out.length || P0[i][0] > out[out.length - 1][0] + 0.5) out.push(P0[i]); return out; })();
const R = (x) => { for (let i = 1; i < PR.length; i++) if (PR[i][0] >= x) { const a = PR[i - 1], b = PR[i], k = (x - a[0]) / (b[0] - a[0]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } return PR[PR.length - 1]; };
const NV = [0.678, 0.735];   // across the road (south) on the Tapp - Brock stretch
const LP = (x, k) => { const p = R(x); return [p[0] + NV[0] * k, p[1] + NV[1] * k]; };
const RSEG = (x0, x1, k = 0) => { const pts = [R(x0), ...PR.filter((q) => q[0] > x0 && q[0] < x1), R(x1)]; return pts.map((p) => [p[0] + NV[0] * k, p[1] + NV[1] * k]); };
// VOLLEY FRONT (critic A on the pilot: our smoke read 4-5x r22's size): every volley runs along the WHOLE front of the boxes that fire it,
//   from where they stand at the shot time: the line joins their muzzle edges (the side facing `foe`, ~22 screen px ahead of the box
//   centres) and runs out to the outer box edges (26 screen px); r22 density = 28 shots per ~320 screen px (8 min for one box); the span keeps
//   ~50 shots/s so the flashes stay <= 2 frames apart (flash-sync gate). Content only (positions, times, counts).
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(33, Math.round(28 * L * s / 320))), span = n >= 26 ? 0.55 : Math.max(0.2, n / 50);
  BW.musketVolley(pts, t0, span, n, o); };
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (dawn): Hill's corps across the road (tired, not entrenched), Hancock's corps on the Brock Road
const H0 = { h1: LP(1700, -30), h2: LP(1700, 0), h3: LP(1700, 30) };
Object.entries(H0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const R0 = { r1: [1745, 648], r2: [1740, 690], r3: [1750, 737], r4: [1765, 777] };
Object.entries(R0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
SIDEFLAG("gb", [1800, 700]); SIDEFLAG("sc", [1640, 712]);
BW.time(T_SIXTH + 0.05, { hands: "05:00", header: "6 MAY 1864" }); SFX("tick", T_SIXTH + 0.15);
BANNER("hancock", "Winfield Hancock", "gb", "r2", T_HANC + 0.05, { side: "ne" });
// "struck the tired Confederate lines on the Orange Plank Road": the red line advances west, fires, Hill's boxes are hit
const RA = [-45, -15, 15, 45], RIDS = ["r1", "r2", "r3", "r4"];
RIDS.forEach((id, i) => march(id, [R0[id], LP(1726, RA[i])], T_STRUCK + 0.05 + i * 0.08, 1.45, { trail: false, dustOp: 0.35 }));   // volley fix: halted before they fire
const T_V1 = Math.max(T_STRUCK + 1.75, T_BROKE - 0.55);   // critic B12: the volley in the pause after "...Orange Plank Road." (not on "ORANGE")
VFRONT(RIDS.map((id, i) => LP(1726, RA[i])), LP(1700, 0), T_V1, { seed: 31, shake: ["h1", "h2", "h3"] });   // the whole red front r1-r4
["h1", "h2", "h3"].forEach((id, i) => BW.hit(id, T_V1 + 0.25 + i * 0.12, { from: R(1720), at: H0[id], loss: 0.1, marks: 2, until: T_CAME + 2 }));
inkTrace(RSEG(1450, 1745), T_OPR + 0.05, T_TAPP - 0.2, 2.8);
PLACE_LABEL("Orange Plank Road", R(1572), T_OPR + 0.1, { dx: -30, dy: -44, size: 30, rot: -43 });
// "They broke, and ran back toward the Widow Tapp's field": Hill's boxes fall back to the farm; the red line follows up the road
const HB = { h1: [1606, 790], h2: [1626, 826], h3: [1644, 866] };
["h1", "h2", "h3"].forEach((id, i) => march(id, [H0[id], HB[id]], T_BROKE + 0.1 + i * 0.1, 1.6, { trail: false, dustOp: 0.35 }));
RIDS.forEach((id, i) => march(id, [LP(1726, RA[i]), LP(1672, RA[i])], T_BROKE + 0.5 + i * 0.08, T_BREAK - T_BROKE - 0.8, { trail: false, dustOp: 0.3 }));   // volley fix: halted before the farm volley
PLACE_LABEL("Widow Tapp's field", PLACE("tapp_field"), T_TAPP + 0.05, { dx: -110, dy: 20, size: 28 });
// "where Lee himself stood with a few guns": Lee's HQ box + banner; a blue artillery box by the farm
const LEE0 = [1556, 800];
UNIT("lee", "allies", LEE0, "cavalry", { ech: "", t: T_LEE - 0.1 });
const LB = BANNER("lee", "Robert E. Lee", "sc", "lee", T_LEE + 0.05, { side: "nw", until: T_WOODS + 0.6 });
UNIT("gn", "allies", [1550, 846], "artillery", { ech: "", t: T_GUNS + 0.05 });
// "Lee's army was breaking": a second red volley at the farm
VFRONT(RIDS.map((id, i) => LP(1672, RA[i])), [1626, 826], T_BREAK + 0.1, { seed: 43, shake: ["h1", "h2", "h3"] });   // the whole red front r1-r4 at the farm
["h1", "h2", "h3"].forEach((id, i) => BW.hit(id, T_BREAK + 0.4 + i * 0.1, { from: R(1664), at: HB[id], loss: 0.08, until: T_CAME + 2 }));
// ---------------------------------------------------------------------------------------------------------------------------------
// "at about six": the watch; "Longstreet's men came up the road at the double-quick": two columns from the west, both sides of the road
BW.time(T_SIX + 0.05, { hands: "06:00", header: "6 MAY 1864" }); SFX("tick", T_SIX + 0.15);
const CS = { f1: [1526, -15], f2: [1474, -15], k1: [1526, 15], k2: [1474, 15] }, CE = { f1: -22, f2: -62, k1: 22, k2: 62 };
Object.entries(CS).forEach(([id, [x, k]], i) => { UNIT(id, "allies", LP(x, k), "infantry", { ech: "XX", t: T_CAME - 0.1 + i * 0.08, name: id === "f1" ? "TEXANS" : "", nameAt: T_TEX + 0.05 });
  march(id, [...RSEG(x, 1610, k), LP(1630, CE[id])], T_CAME + 0.2 + (i % 2) * 0.1, T_TEX - T_CAME - 0.5, { trail: false, dustOp: 0.5 }); });
UNIT("ls", "allies", LP(1470, 16), "cavalry", { ech: "", t: T_CAME - 0.1 });
march("ls", [...RSEG(1470, 1560, 16), [1574, 930]], T_CAME + 0.3, T_TEX - T_CAME - 0.6, { trail: false, dustOp: 0.4 });
BANNER("longstreet", "James Longstreet", "sc", "ls", T_CAME + 0.05, { side: "sw" });
// Hill's men rally behind the new line (they pass behind it and leave the field)
tl.to(["h1", "h2", "h3"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.8, stagger: 0.15 }, T_DQ + 0.6);
// "The Texans in front refused to charge until Lee, who had tried to lead them himself, went back"
PULSE("f1", T_REF + 0.05, 1.22);
march("lee", [LEE0, [1594, 786], [1624, 780]], T_LEAD - 0.1, 1.4, { trail: false, dustOp: 0.35 });
march("lee", [[1624, 780], [1594, 786], LEE0], T_BACK + 0.05, Math.min(1.2, T_STOP - T_BACK - 0.4), { trail: false, dustOp: 0.35 });   // flash sync: Lee and his banner are back and still before the volley
// "Then they stopped Hancock in the woods": the blue line fires, every red box is hit and gives a step back east
march("f1", [LP(1630, -22), LP(1640, -22)], T_STOP - 0.6, 0.5, { trail: false, dust: false });   // volley fix: the step ends before the volley
VFRONT([LP(1640, -22), ...["f2", "k1", "k2"].map((id) => LP(1630, CE[id]))], LP(1672, 0), T_STOP + 0.05, { seed: 57, shake: RIDS });   // the whole blue front f1, f2, k1, k2
RIDS.forEach((id, i) => { BW.hit(id, T_STOP + 0.35 + i * 0.1, { from: R(1640), at: LP(1672, RA[i]), loss: 0.1, marks: 2, until: END + 1 });
  B.move(id, T_STOP + 0.6 + i * 0.08, 0.8, ...LP(1684, RA[i])); });
// ---------------------------------------------------------------------------------------------------------------------------------
BW.legend(0.8, END + 1, [{ name: "Confederates", sub: "Hill's and Longstreet's corps", color: "#2c57b7" }, { name: "Union", sub: "Hancock's II Corps", color: "#bc2528" }]);
camera(_camH(_CK));
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.66, wind: [-34, -16] }) });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
}
