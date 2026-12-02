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
// M3A (m3-1), Longstreet #22, MOVE 3 THE HIDDEN ROAD: Grant crosses the Rapidan, 4 May 1864. Style W borrow look (LOCK v2 = r22), content only.
// Build (from longstreet/): python3 kit/build_scene.py m3a nva m3-1 m3-1 --borrow
// Map `nva` (z10). Map px: Germanna Ford 1140,1319; Ely's Ford 1212,1337 (the Rapidan runs ~1090,1316 -> 1250,1337); Wilderness Tavern 1185,1370;
//   Saunders field 1158,1378; Tapp field 1186,1400; Orange 901,1443 (baked town, box 874-918 x 1419-1463); Gordonsville 845,1544 (baked town,
//   box 822-870 x 1512-1571); Culpeper 986,1232; Spotsylvania 1282,1484. The Orange - Fredericksburg road (baked "fxb_orange") = Lee's way east.
//   No "rapidan" line in GD.rivers (RIVER_LINES is empty for this film): the river name is a PLACE_LABEL beside the fords.
// FACT_NOTES move 3: Grant (general-in-chief since Mar 1864) crossed the Rapidan 4 May into the Wilderness; Lee meant to fight in the thickets
//   where Union numbers and artillery counted for less; Longstreet's corps >30 miles away near Gordonsville ("Gordonsville" is NOT spoken: no label).
// Beats (spoken words):
//   frame 0: title card MOVE 3 · THE HIDDEN ROAD (masks the cut), red Union boxes north of the Rapidan, blue boxes of Lee's army at Orange.
//   (m3-1 re-voiced: "On the fourth of May, eighteen sixty-four, ...") "eighteen sixty-four": plaque 4 MAY 1864. "Ulysses Grant": his banner (red) on the lead box. "crossed the Rapidan River": the red boxes cross at
//   Germanna and Ely's Fords (dust), "Rapidan River": the river name beside the fords.
//   "the Wilderness": label + dark-woods focus light. "before Lee could stop him": Lee's two corps march east (turnpike / plank road).
//   "force him into the open": a thin red arrow south-east out of the woods. "Lee meant to fight him": Lee's banner. "Union numbers and guns":
//   the red boxes pulse. "almost twice his size": card ~120,000 VS ~65,000 (THE ARMIES steps out). "in open country": a red arrow south-east. "old friend was the enemy": Grant's banner pulses. "Longstreet's corps": two blue boxes far west (near Gordonsville)
//   + Longstreet's banner ("when the fighting began": first shots of Ewell against the red column); "more than thirty miles away": a long ink trace from them to the woods + a small "30+ miles" label.
{
const P = "m3-1";
const T_1864 = at(P, "eighteen sixty-four"), T_GRANT = at(P, "Ulysses Grant"), T_CROSS = at(P, "crossed the Rapidan River"), T_RAP = at(P, "Rapidan River"),
  T_4 = at(P, "fourth of May"), T_PLAN = at(P, "He meant to march"), T_WILD = at(P, "the Wilderness"), T_BEFORE = at(P, "before Lee could stop him"),
  T_OPEN = at(P, "force him into the open"), T_LEEM = at(P, "Lee meant to fight him"), T_TREES = at(P, "in the trees"), T_NUM = at(P, "Union numbers and guns"),
  T_OW = at(P, "In other words"), T_TWICE = at(P, "almost twice his size"), T_OC = at(P, "in open country"), T_FRIEND = at(P, "old friend was the enemy"), T_FIGHT = at(P, "when the fighting began"), T_CORPS = at(P, "Longstreet's corps"),
  T_30 = at(P, "more than thirty miles away");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08 });
const _CK = [[0, 1130, 1318, 2.3], [T_GRANT, 1132, 1320, 2.32], [T_RAP + 0.6, 1150, 1345, 2.45, "power2.inOut"], [T_WILD + 1.2, 1165, 1368, 2.6, "power2.inOut"],
  [T_BEFORE + 0.4, 1150, 1370, 2.5], [T_LEEM, 1090, 1365, 2.3, "power2.inOut"], [T_FRIEND, 1080, 1360, 2.28], [T_CORPS + 1.6, 1030, 1355, 2.08, "power2.inOut"],
  [END, 1028, 1356, 2.06]];
camera([_CK[0]]);   // the start view now; the keyed moves (with the volley holds) are added at the end, after every volley is known
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (id, t, k = 1.25) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
// title card (frame 0, masks the cut) + plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE HIDDEN ROAD</div></div>`,
  "left:0;right:0;top:350px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_GRANT - 0.15 });
// m3-1 re-voiced: "On the fourth of May, eighteen sixty-four": the plaque 4 MAY 1864 once the whole date is spoken
BW.date("4 MAY 1864", T_1864 + 0.05); SFX("tick", T_1864 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0: Grant's army (red) north of the Rapidan, two columns heading for Germanna Ford and Ely's Ford; Lee's army (blue) round Orange
const GER = PLACE("germanna_ford"), ELY = PLACE("elys_ford");
const U0 = { u1: [1092, 1282], u2: [1058, 1262], u3: [1190, 1288], u4: [1156, 1270] };
Object.entries(U0).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
SIDEFLAG("gb", [1010, 1250]);
const GBN = BANNER("grant", "Ulysses Grant", "gb", "u1", T_GRANT + 0.05, { side: "nw" });
// "crossed the Rapidan River": the columns cross at the two fords into the woods south of the river
march("u1", [U0.u1, [1118, 1302], GER, [1158, 1341], [1172, 1360]], T_CROSS + 0.05, 3.6, { trail: false, dustOp: 0.4 });
march("u2", [U0.u2, [1092, 1284], [1122, 1306], GER, [1146, 1336], [1132, 1350]], T_CROSS + 0.7, 4.0, { trail: false, dustOp: 0.4 });
march("u3", [U0.u3, [1204, 1314], ELY, [1226, 1354], [1236, 1368]], T_CROSS + 0.3, 3.6, { trail: false, dustOp: 0.4 });
march("u4", [U0.u4, [1176, 1296], [1200, 1318], ELY, [1206, 1352], [1202, 1372]], T_CROSS + 1.0, 4.0, { trail: false, dustOp: 0.4 });
PLACE_LABEL("Rapidan River", [1062, 1322], T_RAP + 0.05, { dx: 0, dy: 6, size: 28, rot: 3 });   // west of Germanna Ford, off the crossing columns
// "the Wilderness": the label + the dark woods (focus light)
PLACE_LABEL("The Wilderness", [1186, 1392], T_WILD + 0.05, { dy: 14, size: 36 });
focus([1186, 1368], 62, T_WILD - 0.05, T_OPEN + 0.6);
// "before Lee could stop him": Lee's two corps march east, Ewell on the turnpike (north), Hill on the plank road (the baked road)
const L0 = { e1: [948, 1398], e2: [962, 1426] };
UNIT("e1", "allies", L0.e1, "infantry", { ech: "XXX" });
UNIT("e2", "allies", L0.e2, "infantry", { ech: "XXX" });
SIDEFLAG("sc", [930, 1385]);
march("e1", [L0.e1, [996, 1384], [1044, 1372], [1084, 1368]], T_BEFORE + 0.05, T_LEEM - T_BEFORE + 0.8, { trail: false, dustOp: 0.4 });
const RD = GD.bake.roads.find((r) => r.id === "fxb_orange").paths[0].slice().sort((a, b) => a[0] - b[0]).filter((q) => q[0] > 965 && q[0] < 1105);
march("e2", [L0.e2, ...RD, [1118, 1402]], T_BEFORE + 0.3, T_LEEM - T_BEFORE + 1.0, { trail: false, dustOp: 0.4 });
// "force him into the open": a thin red arrow south-east out of the woods (Grant's aim: the open ground beyond)
arw({ pts: [[1214, 1390], [1236, 1414], [1256, 1434]], side: "rome", t: T_OPEN + 0.05, dur: 0.9, width: AW(2.5, 9) });
// "Lee meant to fight him right there, in the trees": Lee's banner on Hill's corps; "Union numbers and guns would count for less": red pulse
BANNER("lee", "Robert E. Lee", "sc", "e2", T_LEEM + 0.05, { side: "west", until: T_CORPS - 0.2 });
["u1", "u2", "u3", "u4"].forEach((id, i) => PULSE(id, T_NUM + 0.1 + i * 0.1, 1.2));
["e1", "e2"].forEach((id, i) => PULSE(id, T_TREES + 0.1 + i * 0.12, 1.2));   // "in the trees": Lee's corps waiting at the edge of the woods
// "In other words, this time Longstreet's old friend was the enemy": Grant's banner pulses
// critic B7: "almost twice his size": a small number card (FACT_NOTES: Grant ~118,000-120,000 vs Lee ~61,000-66,000; THE ARMIES steps out)
{ const C = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:12px 46px 14px;background:rgb(18,16,12);border-top:6px solid #c9b48a;color:#f7f3ea;box-shadow:0 20px 44px rgba(0,0,0,.6)">
    <span style="font-size:64px;letter-spacing:.06em;color:#ff8a80">~120,000</span><span style="font-size:40px;letter-spacing:.12em;color:#d8c9a3"> &nbsp;VS&nbsp; </span><span style="font-size:64px;letter-spacing:.06em;color:#9fc0ea">~65,000</span></div>`,
    "left:0;right:0;top:170px;display:flex;justify-content:center;transform-origin:50% 50%;");   // top: clear of the carved "Fredericksburg"
  slam(C, T_TWICE + 0.05, { from: 1.4, shake: 3, until: T_FRIEND - 0.3 }); }
// "in open country": a red arrow out of the Wilderness to the south-east (the open ground Grant was making for)
arw({ pts: [[1196, 1386], [1236, 1424], [1286, 1462]], side: "rome", t: T_OC + 0.05, dur: 1.0, width: AW(2.3, 11) });
{ tl.fromTo(GBN.firstElementChild, { scale: 1 }, { scale: 1.18, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, T_FRIEND + 0.05); }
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
// "when the fighting began": the first shots at the edge of the woods (Ewell on the turnpike against the red column; auto-aim)
VFRONT([[1084, 1368]], [1132, 1350], T_FIGHT + 0.1, { seed: 13, shake: ["u2"] });   // Ewell's box e1 alone (halted since T_LEEM + 0.8): a short line
BW.hit("u2", T_FIGHT + 0.5, { from: [1084, 1368], at: [1132, 1350], marks: 1, until: END + 1 });
// "Longstreet's corps was still more than thirty miles away": two blue boxes far west (near Gordonsville), his banner, the long trace to the woods
UNIT("l1", "allies", [914, 1524], "infantry", { ech: "XX", t: T_CORPS + 0.05 });
UNIT("l2", "allies", [946, 1548], "infantry", { ech: "XX", t: T_CORPS + 0.2 });
BANNER("longstreet", "James Longstreet", "sc", "l1", T_CORPS + 0.1, { side: "nw" });
inkTrace([[964, 1532], [1010, 1500], [1060, 1462], [1100, 1430], [1138, 1408]], T_30 + 0.05, END + 0.5, 4.4).setAttribute("stroke", "#efe3c8");
PLACE_LABEL("30+ miles", [1046, 1478], T_30 + 0.4, { dx: 46, dy: 12, size: 28, rot: -34 });
// ---------------------------------------------------------------------------------------------------------------------------------
{ const AR = [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "Grant's army", color: "#bc2528" }];
  BW.legend(T_GRANT + 1.2, T_TWICE - 0.3, AR); BW.legend(T_FRIEND + 0.2, END + 1, AR); }   // steps out for the number card
camera(_camH(_CK));
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.22, wind: [-30, -12] }) });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
}
