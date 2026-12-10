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
// M2C (m2-4, m2-5), Custer #23, MOVE 2 THE SWEEP: the 4 PM counterattack, Custer's sweep round the Confederate left, the rout, the bridge south of
// Strasburg, the result. Style W borrow look (LOCK v2 = r22), content only.
// Build (from custer/): python3 kit/build_scene.py m2c cedar m2-4 m2-5 --borrow ; python3 tools/flag_dates.py m2c
// Map `cedar` (z13). Map px: Belle Grove 1244,1030; Middletown 1379,979 (name box 1388-1523 x 965-987); Cedar Creek pike bridge 1155,1139;
//   Strasburg 903,1270 (town box 891-920 x 1261-1286, name box 916-1027 x 1245-1269); the pike's crossing south-west of Strasburg 789,1288 (the
//   "small bridge south of Strasburg": FACTCHECK_B, name not confirmed, so no name on screen).
// FACTS (FACT_NOTES / FACTCHECK_B / OWNER_DECISIONS 3): ~4 PM the whole army attacked; Custer left three regiments facing Rosser and took the rest
//   of his division "sweeping in beyond the Confederate left" (NPS) toward the rear: shown as a wide ride round the WEST end of the red line that
//   comes in BEHIND it, at the same time as the infantry attack (never a frontal blow on Gordon's flank); the left crumbled, the retreat became a
//   stampede; Devin held the bridge, so Custer's men FORDED the creek and chased south up the pike toward Strasburg; near dark a small bridge south
//   of Strasburg broke down, guns and wagons trapped; Union ~5,700 / Confederates ~3,000; ~40 guns (incl. the ~20 retaken) + ~300 wagons for the
//   whole army; Ramseur mortally wounded, captured by the 1st Vermont (Custer's division).
// Frame 0 = m2b2's last frame (camera 1240,930 x1.65): the blue line (y ~850), Sheridan's box behind it, Custer's six boxes + banner (west), Rosser's
//   three + banner, the red line halted north of Middletown (y 912-952), three looters in the camps by the two captured gun boxes.
// Beats (spoken words):
//   "four in the afternoon": the watch 4:00 PM; "the whole Union army attacked": the blue line marches south, volley in the pause after
//   "attacked."; "Custer left three regiments to hold off Rosser": his three west boxes pulse, the red line answers in the next pause; "sweeping
//   around": his other three boxes (banner) ride wide round the WEST end of the red line, over the creek, behind it (thin blue arrow);
//   "beyond the Confederate left": m2b2's choice comes back ~1.9 s and B lights blue; the three regiments fire on Rosser; "came riding in behind
//   them": they fire into the red rear in the pause after "them,"; "the Confederate left crumbled": the red line routs from its left (west) to its
//   right; FORM 1 blue hatching on the ground retaken; "stampede": the looters and the fugitives stream south down the pike to the Cedar Creek
//   bridge (thin red arrow), Rosser pulls out; "forded Cedar Creek": Custer's boxes ford south of the bridge; "chased the fugitives south, up the
//   pike toward Strasburg": the chase along the pike, the camera follows; "Strasburg": a focus light on the town.
//   m2-5: "Near dark": night; "a small bridge south of Strasburg": the bridge (ink) + focus; "broke down": the lead wagon on it goes down (wipe),
//   an ink cross on the bridge; "the guns and wagons behind it were trapped": Custer's boxes ride up, the jam goes grey (captured); the ledger
//   CEDAR CREEK (THE ARMIES steps out) each number on its words; "forty guns": card ~40 GUNS, "three hundred wagons": · ~300 WAGONS; "Stephen
//   Ramseur": a red box tagged RAMSEUR (no portrait), "mortally wounded": hit, "captured": grey; "Custer's Vermont troopers": the 1ST VERMONT tag;
//   "Early's army was broken in the Valley.": the archive insert covers it (no card); the method card 2. HIT THE REAR, line 2 on "hit him from
//   behind"; "By the spring": the camera pulls back wide, THE ARMIES back, Custer's banner pulses (no date spoken: the plaque stays).
{
const P4 = "m2-4", P5 = "m2-5";
const T_FOUR = at(P4, "four in the afternoon"), T_WHOLE = at(P4, "the whole Union army attacked"), T_LEFT3 = at(P4, "Custer left three regiments"),
  T_HOLDOFF = at(P4, "hold off Rosser"), T_THEN = at(P4, "Then he took"), T_SWEEP = at(P4, "sweeping around"), T_BEYOND = at(P4, "beyond the Confederate left"),
  T_CAV = at(P4, "his cavalry came riding in"), T_BEHIND = at(P4, "behind them"), T_CRUMB = at(P4, "the Confederate left crumbled"), T_RETREAT = at(P4, "the retreat became"),
  T_STAMP = at(P4, "stampede"), T_FORDED = at(P4, "forded Cedar Creek"), T_CHASED = at(P4, "chased the fugitives"), T_PIKE = at(P4, "up the pike"),
  T_STRAS = at(P4, "toward Strasburg");
const T_NEAR = at(P5, "Near dark"), T_BRIDGE = at(P5, "a small bridge"), T_BROKE = at(P5, "broke down"), T_GW = at(P5, "the guns and wagons"),
  T_TRAP = at(P5, "were trapped"), T_TRAPW = at(P5, "trapped"), T_UL = at(P5, "The Union lost"), T_5700 = at(P5, "five thousand seven hundred"), T_CL = at(P5, "the Confederates about"),
  T_3000 = at(P5, "three thousand"), T_BUT = at(P5, "But Early also lost"), T_40 = at(P5, "forty guns"), T_300 = at(P5, "three hundred wagons"),
  T_ONE = at(P5, "One of his generals"), T_RAM = at(P5, "Stephen Ramseur"), T_MORT = at(P5, "mortally wounded"), T_CAPT = at(P5, "captured by"),
  T_VT = at(P5, "Vermont troopers"), T_BROKEN = at(P5, "Early's army was broken"), T_SECOND = at(P5, "That was the second part"), T_HIT = at(P5, "hit him from behind"),
  T_SPRING = at(P5, "By the spring"), T_LEE = at(P5, "Robert E. Lee's"), T_RUN = at(P5, "running");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.25 });
const _CK = [[0, 1240, 930, 1.65], [T_LEFT3, 1236, 934, 1.65], [T_THEN + 1.4, 1150, 975, 1.6, "power2.inOut"], [T_CRUMB, 1170, 985, 1.62],
  [T_STAMP + 1.0, 1180, 1030, 1.66, "sine.inOut"], [T_FORDED + 0.4, 1130, 1100, 1.72, "power2.inOut"], [T_PIKE + 0.6, 950, 1220, 2.0, "power2.inOut"],
  [T_BRIDGE + 0.4, 832, 1274, 3.2, "power2.inOut"], [T_TRAP + 0.4, 840, 1272, 3.15],   // fix r2 (critic B R4): closer on the break (was 2.65)
  [T_BUT, 872, 1258, 2.3], [T_RAM + 0.2, 876, 1258, 2.3],
  [T_SECOND, 880, 1255, 2.25], [T_SPRING + 2.6, 1120, 1080, 1.4, "power2.inOut"], [END, 1124, 1076, 1.42]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const PIKE = GD.bake.roads.find((r) => r.id === "pike").paths[0];
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, rev: _rv, ...oo } = o;
  if (_rv) pts.reverse(); BW.musketVolley(pts, t0, span, n, oo); };   // fix r1: rev = the ripple opens at the other end of the front
// the watch continues from m2b2 (10:30), on screen at frame 0; 4 PM on its words
BW.time(0, { hands: "10:30", header: "19 OCTOBER 1864" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
BW.time(T_FOUR + 0.05, { hands: "16:00", header: "19 OCTOBER 1864" }); SFX("tick", T_FOUR + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2b2 ends)
const BL0 = { s1: [1232, 858], s2: [1306, 850], u1: [1380, 846], u2: [1454, 850] };
Object.entries(BL0).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XXX" }));
UNIT("sh", "allies", [1236, 822], "cavalry", { ech: "" });
tl.to(B.units.sh.el, { autoAlpha: 0, duration: 0.6 }, T_WHOLE);
const CAV = { c1: [930, 880], c2: [965, 925], c3: [1000, 970], c4: [985, 860], c5: [1020, 905], c6: [1055, 950] };
Object.entries(CAV).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "", name: id === "c6" ? "1ST VERMONT" : "", nameAt: T_VT + 0.05 }));
const CUS = BANNER("custer", "George A. Custer", "us", "c5", 0, { side: "nw" });
const RO = { ro1: [846, 942], ro2: [880, 992], ro3: [914, 1040] };
Object.entries(RO).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "" }));
const ROS = BANNER("rosser", "Thomas Rosser", "gb", "ro2", 0, { side: "sw", until: T_STAMP + 1.6 });
const GUN = { gA: [1292, 1058], gB: [1200, 1112] };
const CAP0 = (id) => { BW.captured(id, 0, 0.01); [...B.units[id].el.querySelector(".blk").parentElement.children].slice(-2).forEach((d) => gsap.set(d, { opacity: 1 })); };   // audit: grey AT frame 0 (a 0-time tween renders its start value on frame 0)
Object.entries(GUN).forEach(([id, p]) => { UNIT(id, "allies", p, "artillery", { ech: "" }); CAP0(id);
  B.units[id].el.querySelector(".blk").parentElement.lastElementChild.style.boxShadow = "0 0 0 3px #bc2528"; });   // fix r1: captured, red edge (as m2b)
const RL = { k1: [1218, 952], g3: [1284, 936], g2: [1348, 924], g1: [1412, 912] };   // west (the Confederate left) -> east
Object.entries(RL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
const LO = { l1: [1232, 1120], l2: [1322, 1098], k2: [1266, 1094] };
Object.entries(LO).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: id === "k2" ? "XX" : "" }));
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-4 "the whole Union army attacked": the blue line marches south; volley in the pause after "attacked." (3.41-3.95)
const BL1 = { s1: [1234, 884], s2: [1306, 874], u1: [1380, 870], u2: [1452, 872] };
Object.keys(BL1).forEach((id, i) => march(id, [BL0[id], BL1[id]], T_WHOLE + 0.05 + i * 0.08, 1.2, { trail: false, dustSize: 14, dustOp: 0.35 }));
const V1 = 3.45, VR = 6.6, VC = 9.62, V3 = 14.47, V4 = 16.26;
VFRONT(Object.values(BL1), [1316, 935], V1, { seed: 411, shake: ["k1", "g3", "g2", "g1"] });
Object.keys(RL).forEach((id, i) => BW.hit(id, V1 + 0.4 + i * 0.07, { from: BL1.s2, at: RL[id], loss: 0.1, marks: 1, until: T_STAMP + 3 }));
// "Custer left three regiments to hold off Rosser": his three west boxes pulse (they stay); the red line answers in the next pause (6.56-7.10)
["c1", "c2", "c3"].forEach((id, i) => PULSE(BLK(id), T_LEFT3 + 0.4 + i * 0.1));
["ro1", "ro2", "ro3"].forEach((id, i) => PULSE(BLK(id), T_HOLDOFF + 0.2 + i * 0.1, 1.12));
// audit: Rosser presses in to ~90 screen px of the three regiments before their volley (r22 volley geometry)
const RO2 = Object.fromEntries(Object.entries(RO).map(([id, p]) => [id, [p[0] + 40, p[1] - 30]]));
Object.keys(RO).forEach((id, i) => march(id, [RO[id], RO2[id]], T_HOLDOFF + 0.5 + i * 0.12, 2.0, { trail: false, dustSize: 16, dustOp: 0.4 }));
VFRONT(Object.values(RL), [1340, 874], VR, { seed: 412, shake: ["s1", "s2", "u1", "u2"] });
["s2", "u1"].forEach((id, i) => BW.hit(id, VR + 0.4 + i * 0.1, { from: RL.g2, at: BL1[id], loss: 0.06, marks: 1, until: T_STAMP + 3 }));
// "Then he took the rest of his division sweeping around, beyond the Confederate left": a wide ride round the WEST end of the red line, over the
// creek, in behind it (at the same time as the infantry attack)
const SW = { c6: [[1055, 950], [1085, 1015], [1150, 1052], [1225, 1056], [1290, 1022], [1330, 990]],
  c5: [[1020, 905], [1050, 985], [1100, 1040], [1160, 1062], [1215, 1046], [1262, 1000]],
  c4: [[985, 860], [1015, 960], [1070, 1030], [1140, 1062], [1176, 1040], [1200, 1008]] };
const SWE = { c6: [1330, 990], c5: [1262, 1000], c4: [1200, 1008] };
Object.entries(SW).forEach(([id, pts], i) => march(id, pts, T_SWEEP - 0.4 + i * 0.25, 4.6, { trail: false, dustSize: 22, dustOp: 0.5, n: 36 }));
arw({ pts: [[1040, 930], [1068, 1000], [1120, 1048], [1190, 1062], [1250, 1036]], side: "carth", t: T_SWEEP - 0.2, dur: 2.6, width: AW(1.6, 10) });
// "beyond the Confederate left": m2b2's choice comes back for ~1.9 s and B (RIDE AROUND TO HIS REAR) lights blue (the kit's decide reveal)
BW.O.engage.decide({ sub: "CEDAR CREEK · 19 OCTOBER 1864", a: "CHARGE THE ENEMY'S FRONT", b: "RIDE AROUND TO HIS REAR", real: 1, t: T_BEYOND - 0.05, instant: true,
  tReveal: T_BEYOND + 0.25, until: T_BEYOND + 1.9, dim: 0.45 });
{ const DC = [...BW.O.root.querySelectorAll(".eng-dec")].pop(), DM = [...BW.O.root.querySelectorAll(".dim")].pop();
  tl.set(DC.querySelector(".cm"), { autoAlpha: 0 }, T_BEYOND - 0.05);   // no comments line / ticks on the reveal
  tl.fromTo(DC, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_BEYOND - 0.05);
  tl.fromTo(DM, { autoAlpha: 0 }, { autoAlpha: 0.45, duration: 0.3, immediateRender: false }, T_BEYOND - 0.05); }
SFX("tick", T_BEYOND + 0.3);
// the three regiments keep Rosser busy (pause 9.58-9.88)
VFRONT([CAV.c1, CAV.c2, CAV.c3], RO2.ro2, VC, { seed: 413, shake: ["ro1", "ro2", "ro3"] });
["ro1", "ro2", "ro3"].forEach((id, i) => BW.hit(id, VC + 0.4 + i * 0.07, { from: CAV.c2, at: RO2[id], loss: 0.08, marks: 1, until: T_FORDED + 2 }));
// "came riding in behind them": they fire into the red rear in the pause after "them," (14.44-14.73)
// fix r1 (flash-sync gate, film frame 12580): the ripple opens at the east end, away from Custer's banner (its gold rail sways within 90 px of the west end)
VFRONT([SWE.c4, SWE.c5, SWE.c6], [1300, 940], V3, { seed: 414, shake: ["k1", "g3", "g2"], rev: true });
// "the Confederate left crumbled, and the retreat became a stampede": the red line routs from its left (west) to its right
BW.rout("k1", T_CRUMB + 0.25, { dir: [-0.55, 0.85], n: 4 });
BW.rout("g3", T_CRUMB + 0.7, { dir: [-0.3, 0.95], n: 4 });
VFRONT(Object.values(BL1), [1380, 920], V4, { seed: 415, shake: ["g2", "g1"] });   // the blue line into the right of the red line (16.23-16.60)
BW.rout("g2", T_RETREAT + 0.1, { dir: [-0.2, 1], n: 4 });
BW.rout("g1", T_RETREAT + 0.5, { dir: [-0.2, 1], n: 4 });
HATCH([[1186, 900], [1470, 886], [1460, 1000], [1340, 1080], [1236, 1096], [1180, 1010]], "allies", T_RETREAT + 0.7, { hold: 2.6 });
// the blue line follows up (south, past the old red line); the Middletown name stays clear
const BL2 = { s1: [1236, 972], s2: [1310, 962], u1: [1372, 934], u2: [1446, 924] };
Object.keys(BL2).forEach((id, i) => march(id, [BL1[id], BL2[id]], T_RETREAT + 0.2 + i * 0.1, 2.0, { trail: false, dustSize: 14, dustOp: 0.35 }));
// "stampede": the looters and two more fugitive boxes stream south down the pike over the Cedar Creek bridge toward Strasburg; Rosser pulls out
const PS = PIKE.filter((q) => q[1] > 1000 && q[0] > 900 && q[0] < 1320).reverse();   // north-east -> south-west, Middletown side -> Strasburg
const PSN = (x) => PS.filter((q) => q[0] <= x);
const FUG = { f1: [1350, 1050] };   // audit: one fugitive box, clear of Custer's boxes (f2 spawned on c6)
Object.entries(FUG).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "", t: T_STAMP - 0.3 + i * 0.15 }));
const LENP = (pts) => pts.reduce((a, q, i) => (i ? a + Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) : 0), 0);
// fix r1 (critic B F6): the fugitives keep streaming down the pike toward Strasburg through "chased the fugitives south, up the pike toward
// Strasburg" (spaced ~40 px along the road, north of Custer's ford route), and fade into the town on "Near dark" (the jam rolls out of it)
[["l1", LO.l1, 0.0, 975], ["k2", LO.k2, 0.4, 1008], ["f1", FUG.f1, 0.8, 1040], ["l2", LO.l2, 1.2, 1072]].forEach(([id, p, dt, x1], i) => {
  const pts = [p, ...PSN(p[0] - 10).filter((q) => q[0] >= x1)];
  march(id, pts, T_STAMP - 0.2 + dt, T_NEAR - (T_STAMP - 0.2 + dt), { trail: false, dustSize: 18, dustOp: 0.45, n: 50 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.5 }, T_NEAR + 0.15 + i * 0.1); });
arw({ pts: [[1290, 1050], ...PSN(1250).filter((q) => q[0] > 1080)], side: "rome", t: T_STAMP + 0.1, dur: 1.6, width: AW(1.66, 9) });
Object.entries(RO2).forEach(([id, p], i) => { march(id, [p, [p[0] - 130, p[1] + 100]], T_STAMP + 0.3 + i * 0.12, 2.0, { trail: false, dustSize: 16, dustOp: 0.4 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_STAMP + 1.8 + i * 0.12); });
// "Custer's men forded Cedar Creek and chased the fugitives south, up the pike toward Strasburg": they ford south of the bridge (Devin had the bridge)
const RF = [[1236, 1166], [1170, 1190], [1110, 1205], [1040, 1222], [960, 1222], [880, 1224]];   // audit: one ford route clear of the captured guns and the pike fugitives
const CH = { c6: [SWE.c6, [1340, 1060], [1290, 1120], ...RF],
  c5: [SWE.c5, [1250, 1060], [1262, 1120], ...RF.slice(0, 4), [934, 1212]],
  c4: [SWE.c4, [1248, 1080], ...RF.slice(0, 3)] };
march("c6", CH.c6, T_FORDED + 0.9, 7.2, { trail: false, dustSize: 22, dustOp: 0.5, n: 40 });
march("c5", CH.c5, T_FORDED + 2.1, 7.2, { trail: false, dustSize: 22, dustOp: 0.5, n: 40 });
march("c4", CH.c4, T_FORDED + 3.0, 4.8, { trail: false, dustSize: 22, dustOp: 0.5, n: 30 });
focus([903, 1268], 46, T_STRAS + 0.1, T_NEAR + 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-5 "Near dark": night (start value set: no black snap)
gsap.set(["pins", "overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });
LIGHT("night", T_NEAR + 0.05, 2.0, 0.7);
// fix r2 (critics A 6 / B R3): the watch rolls on to dusk on "Near dark" (no clock time is spoken: the hands move on, the plaque reads DUSK)
BW.time(T_NEAR + 0.1, { hands: "17:30", header: "19 OCTOBER 1864", label: "Dusk" }); SFX("tick", T_NEAR + 0.2);
// the jam: a lead wagon, a gun and a wagon come out of Strasburg onto the pike toward the bridge
const BR = [789, 1288];
const JAM = { w1: [[872, 1270], [832, 1280], [796, 1286]], ga: [[878, 1276], [832, 1280]], w2: [[884, 1272], [864, 1272]] };
UNIT("w1", "british", JAM.w1[0], "supply", { ech: "", t: T_NEAR + 0.2 });
UNIT("ga", "british", JAM.ga[0], "artillery", { ech: "", t: T_NEAR + 0.4 });
UNIT("w2", "british", JAM.w2[0], "supply", { ech: "", t: T_NEAR + 0.6 });
march("w1", JAM.w1, T_NEAR + 0.3, 2.6, { trail: false, dustSize: 12, dustOp: 0.3 });
march("ga", JAM.ga, T_NEAR + 0.6, 2.4, { trail: false, dustSize: 12, dustOp: 0.3 });
march("w2", JAM.w2, T_NEAR + 0.9, 2.0, { trail: false, dustSize: 12, dustOp: 0.3 });
// "a small bridge south of Strasburg": the bridge (ink, across the stream on the pike) + focus; "broke down": the lead wagon goes down with it
// fix r1 (critic B F6): a bigger bridge; on "broke down" it snaps (two bent stubs), a big ink cross, the lead wagon goes down with it
// fix r2 (critic B R4): a longer bridge, a wider break (gap ~20 map px = ~64 screen px at the closer camera), a bigger cross
{ const a = -27.67 * Math.PI / 180, d = [Math.cos(a), Math.sin(a)], n = [-d[1], d[0]], L = 26;
  inkTrace([[BR[0] - d[0] * L, BR[1] - d[1] * L], [BR[0] + d[0] * L, BR[1] + d[1] * L]], T_BRIDGE + 0.05, T_BROKE + 0.1, 6).setAttribute("stroke", "#efe3c8");
  [-1, 1].forEach((k) => inkTrace([[BR[0] + k * d[0] * L, BR[1] + k * d[1] * L], [BR[0] + k * d[0] * 10 + n[0] * 11, BR[1] + k * d[1] * 10 + n[1] * 11]], T_BROKE + 0.1, T_UL, 6).setAttribute("stroke", "#efe3c8")); }
focus(BR, 34, T_BRIDGE + 0.05, T_GW + 0.6);
BW.wipe("w1", T_BROKE + 0.05, { from: [820, 1270], at: [796, 1286], marks: 2, until: T_UL });
pinS(GG.pin(`<svg width="72" height="72" viewBox="-36 -36 72 72" style="display:block;overflow:visible"><path d="M-25 -25 L25 25 M25 -25 L-25 25" stroke="#1a1410" stroke-width="15" stroke-linecap="round"/>
  <path d="M-25 -25 L25 25 M25 -25 L-25 25" stroke="#d3242b" stroke-width="9" stroke-linecap="round"/></svg>`, BR[0], BR[1], { t: T_BROKE + 0.15, until: T_UL - 0.2 }));   // the m3a "not there" X
SFX("hit", T_BROKE + 0.1);
// "the guns and wagons behind it were trapped": they pulse, Custer's boxes ride up, the jam goes grey (captured)
["ga", "w2"].forEach((id, i) => PULSE(BLK(id), T_GW + 0.1 + i * 0.1, 1.15));
["ga", "w2"].forEach((id, i) => BW.captured(id, T_TRAPW + 0.05 + i * 0.1));   // fix r2 (critic B R4): grey on the word "trapped"
// ---------------------------------------------------------------------------------------------------------------------------------
// the ledger (THE ARMIES steps out), each number on its words
BW.O.ledger.show(T_UL - 0.05, { title: "CEDAR CREEK", sub: "killed, wounded and missing" });
BW.rowParts("blue", [["Union: ", T_UL + 0.1], ["about 5,700", T_5700 + 0.05]]);
BW.rowParts("red", [["Confederates: ", T_CL + 0.1], ["about 3,000", T_3000 + 0.05]]);
BW.O.ledger.hide(T_BUT - 0.15);
// "forty guns ... three hundred wagons": one card, the second part on its words
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:58px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap">ABOUT 40 GUNS<span class="w300" style="color:#c9b48a"> &#183; ABOUT 300 WAGONS</span></div>`, "", 850, T_40 + 0.05, T_RAM - 0.1);   // fix r2 (critic A 4): lower third, clear of the banner and the jam
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)";
  const w = GC.querySelector(".w300"); gsap.set(w, { autoAlpha: 0 }); tl.to(w, { autoAlpha: 1, duration: 0.35 }, T_300 + 0.05); SFX("tick", T_300 + 0.1); }
["ga", "w2"].forEach((id, i) => PULSE(BLK(id), T_40 + 0.4 + i * 0.12, 1.15));
// "One of his generals, Stephen Ramseur, was mortally wounded and captured by Custer's Vermont troopers"
UNIT("ra", "british", [834, 1240], "infantry", { ech: "", t: T_RAM - 0.15, name: "RAMSEUR", nameAt: T_RAM + 0.05 });
BW.hit("ra", T_MORT + 0.15, { from: [880, 1224], at: [834, 1240], loss: 0.12, marks: 2, until: T_SECOND });
BW.captured("ra", T_CAPT + 0.1);
{ const tg = [B.units.ra.el.querySelector(".tag"), B.units.c6.el.querySelector(".tag")].filter(Boolean); tl.to(tg, { autoAlpha: 0, duration: 0.5 }, T_BROKEN - 0.3); }
PULSE(BLK("c6"), T_VT + 0.1, 1.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// the method card, line 2 on "hit him from behind" (after the archive insert); Custer's banner pulses
GG.METHOD = ["STRIKE TOGETHER", "HIT THE REAR", "GET THERE FIRST"]; GG.METHOD_TITLE = "THE CUSTER METHOD";
const MC = GG.method(2, T_SECOND + 0.25, T_SPRING - 0.1, [T_SECOND + 0.7, T_HIT + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px";
// "By the spring, it would be Robert E. Lee's whole army that was running": the camera pulls back wide; the blue boxes and Custer's banner pulse
PULSE(CUS.firstElementChild, T_LEE + 0.05, 1.15);
// fix r1 (critic B F4, A R5): the cliffhanger rolls the plaque to APRIL 1865 on "spring"; on "running" a small red retreat arrow runs off
// south-west down the pike from Strasburg (the beaten army's road) and pulses (no new place names)
BW.date("APRIL 1865", T_SPRING + 0.45); SFX("tick", T_SPRING + 0.55);
{ const SWP = PIKE.filter((q) => q[0] > 735 && q[0] < 880).sort((a, b) => b[0] - a[0]).filter((q, i, A) => i % 6 === 0 || i === A.length - 1);
  const RA = arw({ pts: SWP, side: "rome", t: T_RUN - 0.4, dur: 0.8, width: AW(1.42, 10) });   // fix r2 (critic B R5): drawn on "running", its head ~90 px clear of THE ARMIES
  if (RA && RA.nodeType) tl.fromTo(RA, { opacity: 1 }, { opacity: 0.45, duration: 0.3, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, T_RUN + 0.5); }
["c4", "c5", "c6", "s1", "s2", "u1", "u2"].forEach((id, i) => PULSE(BLK(id), T_SPRING + 0.4 + i * 0.08, 1.12));
// ---------------------------------------------------------------------------------------------------------------------------------
const ARMIES = [{ name: "Union", sub: "Sheridan's army", color: "#2c57b7" }, { name: "Confederates", sub: "Early's army", color: "#bc2528" }];
BW.legend(T_CRUMB, T_UL - 0.25, ARMIES);
BW.legend(T_SPRING + 0.3, END + 1, ARMIES);
if (GD.var.audit) LABEL_AUDIT([2, 10, 16, 22, 28, 34, 44, 50, 60, 68], { show: true });
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.64, wind: [30, -30] }) });
}
