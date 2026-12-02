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
// M2C (m2-4, m2-5), Longstreet #22, MOVE 2 THE GAP: the breakthrough at Chickamauga, Thomas's stand, the result. Style W borrow look
// (LOCK v2 = r22), content only. Build (from longstreet/): python3 kit/build_scene.py m2c chicka m2-4 m2-5 --borrow
// Map `chicka` (z13). Map px: Brotherton 1289,720; Dyer house 1236,718; Widow Glenn 1234,770; Snodgrass hill 1233,648 (house 1246,639);
//   Horseshoe Ridge 1210,656; Kelly field 1283,643; McFarland's Gap 1070,484; Rossville Gap 1137,242; Chattanooga off the north edge.
// Frame 0 = m2b's last frame: the blue column in the gap at Brotherton, the red line on both sides (Thomas at Kelly field, Rosecrans at Glenn).
// FACTCHECK_B 3-4 + the Thomas film: Bushrod Johnson's division first through the gap, Hood's men behind; the Union right broke (about a third of
//   the army) and fled toward Chattanooga (McFarland's Gap), Rosecrans carried along; Hood badly wounded (leg amputated); Thomas held Snodgrass
//   Hill / Horseshoe Ridge until dark, then withdrew to Rossville and Chattanooga; Union 16,170 / Confederates 18,454; bloodiest battle in the West.
// Beats (spoken words):
//   m2-4 "Bushrod Johnson's men": tag JOHNSON, the lead boxes pour through the gap (dust, volleys, auto-aim); "Hood's men": Hood banner on the next
//   box (Longstreet's banner steps aside); "The Union right fell apart": hits, rout, FORM 1 blue hatching on the ground taken; "streamed back toward
//   Chattanooga": red boxes run north-west, a thin red arrow + the name at the edge; "Rosecrans himself swept along": his banner rides off;
//   "lost his leg": Hood's banner dips and fades; "George Thomas": his box to the ridge, "a hill by the Snodgrass farm": label Snodgrass Hill +
//   focus; volleys on the ridge, it holds; "until dark": dusk.
//   m2-5 (wide): the ledger CHICKAMAUGA (each number on its words); "bloodiest battle": caption; "the second part of Longstreet's method": the
//   method card, line 2 on "Hit one point"; "Bragg did not follow it up": the red boxes march north to Rossville; "held on in Chattanooga": the
//   name at the north edge + a red ring.
{
const P4 = "m2-4", P5 = "m2-5";
const T_JOHN = at(P4, "Bushrod Johnson's men"), T_THRU = at(P4, "through the gap first"), T_HOODM = at(P4, "Hood's men"), T_APART = at(P4, "The Union right fell apart"),
  T_THIRD = at(P4, "About a third"), T_BROKE = at(P4, "broke and streamed back"), T_CHAT = at(P4, "toward Chattanooga"), T_ROS = at(P4, "with Rosecrans himself"),
  T_SWEPT = at(P4, "swept along"), T_HOODF = at(P4, "Hood fell badly wounded"), T_LEG = at(P4, "lost his leg"), T_THOM = at(P4, "George Thomas"),
  T_SNOD = at(P4, "a hill by the Snodgrass farm"), T_HELD = at(P4, "held on until dark"), T_DARK = at(P4, "until dark");
const T_UL = at(P5, "The Union lost"), T_16 = at(P5, "sixteen thousand"), T_CL = at(P5, "The Confederates lost"), T_18 = at(P5, "eighteen thousand"),
  T_BLOODY = at(P5, "bloodiest battle"), T_VIC = at(P5, "greatest victory"), T_METH = at(P5, "the second part of Longstreet's method"), T_LS = at(P5, "Longstreet's method"),
  T_HIT1 = at(P5, "Hit one point"), T_DOOR = at(P5, "opens a door"), T_BUT = at(P5, "But Bragg did not follow it up"), T_HELDC = at(P5, "held on in Chattanooga"),
  T_CHATT = at(P5, "Chattanooga"), T_NEXT = at(P5, "Longstreet's next great fight");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "morning", lightK: 0.3 });
const SNOD = PLACE("snodgrass_hill"), GLENN = PLACE("widow_glenn");
const _CK = [[0, 1300, 722, 3.1], [T_HOODM, 1290, 722, 3.0], [T_APART + 1.0, 1268, 716, 2.8, "power2.inOut"], [T_BROKE, 1262, 706, 2.7],
  [T_CHAT + 0.4, 1200, 640, 2.0, "power2.inOut"], [T_SWEPT + 0.6, 1196, 646, 2.05], [T_HOODF + 0.6, 1252, 696, 2.6, "power2.inOut"],
  [T_THOM + 0.6, 1244, 672, 3.0, "power2.inOut"], [T_DARK + 0.4, 1240, 668, 3.05], [T_UL + 2.0, 1236, 640, 1.7, "power2.inOut"],
  [T_BUT, 1232, 630, 1.72], [T_BUT + 2.6, 1190, 470, 1.25, "power2.inOut"], [END, 1184, 462, 1.28]];
camera([_CK[0]]);   // the start view now; the keyed moves (with the volley holds) are added at the end, after every volley is known
// the watch continues from m2b (11:10), on screen at frame 0
BW.time(0, { hands: "11:10", header: "20 SEPTEMBER 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (id, t, k = 1.25) => tl.fromTo(B.units[id].el.querySelector(".blk"), { scale: 1 }, { scale: k, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const RING = (p, r0, r1, t, dur, until, col = "#e0473f") => { const c = document.createElementNS(NS, "circle");
  Object.entries({ cx: p[0], cy: p[1], r: r0, fill: "none", stroke: col, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(0,0,0,.8))"; OVL.appendChild(c); onCam((s) => c.setAttribute("stroke-width", (3.2 / s).toFixed(3)));
  tl.to(c, { opacity: 0.95, duration: 0.3 }, t); tl.fromTo(c, { attr: { r: r0 } }, { attr: { r: r1 }, duration: dur, ease: "power2.inOut", immediateRender: false }, t);
  if (until != null) tl.to(c, { opacity: 0, duration: 0.5 }, until); return c; };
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
// frame 0 (as m2b ends): the Union line, Rosecrans's HQ, the blue column in the gap
const UL = { th1: [1309, 617], th2: [1313, 640], th3: [1309, 663], rey: [1301, 685], wood: [1266, 684], bra: [1296, 705], dav: [1286, 751], she: [1270, 778] };
Object.entries(UL).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XX" }));
["bra", "dav"].forEach((id) => gsap.set(B.units[id].el.querySelector(".blk"), { filter: "brightness(.92) saturate(.9)" }));   // hit at the end of m2b
UNIT("ros", "british", [GLENN[0] + 4, GLENN[1] + 14], "cavalry", { ech: "" });
const RB = BANNER("rosecrans", "William Rosecrans", "gb", "ros", 0, { side: "sw", until: T_SWEPT + 2.0 });
BANNER("thomas", "George Thomas", "gb", "th2", 0, { side: "nw" });
// R1 A9: m2b ends with the deep column 2 wide x 4 deep (COL(k) in m2b.js, 38 px west): keep CY / DX / DY in step with m2b.js
const CY = 726, DX = 21, DY = 15, CIDS = ["c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"], C0 = (k) => [1296 + DX * Math.floor(k / 2), CY + (k % 2 ? 1 : -1) * DY / 2];
CIDS.forEach((id, k) => UNIT(id, "allies", C0(k), "infantry", { ech: "X", name: k === 0 ? "JOHNSON" : "", nameAt: T_JOHN + 0.15 }));
BANNER("longstreet", "James Longstreet", "sc", [1506, 712], 0, { side: "up", until: T_HOODM - 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-4: "Bushrod Johnson's men went through the gap first"
march("c1", [C0(0), [1280, 724]], T_JOHN + 0.1, 1.5, { trail: false, dustOp: 0.45 });   // volley fix: the head halts in the gap, fires both ways, goes on
march("c1", [[1280, 724], [1240, 724]], T_THRU + 0.85, 1.6, { trail: false, dustOp: 0.45 });
march("c2", [C0(1), [1288, 736], [1270, 742], [1258, 750]], T_JOHN + 0.4, 3.4, { trail: false, dustOp: 0.45 });
VFRONT([[1280, 724]], [1240, 724], T_THRU + 0.2, { seed: 61, shake: ["dav", "bra"] });   // c1 alone (one box: a short line across it, auto-aim at Davis / Brannan)
BW.hit("dav", T_THRU + 0.55, { from: [1286, 728], at: UL.dav, loss: 0.12, marks: 2, until: T_BROKE });
BW.hit("bra", T_THRU + 0.7, { from: [1286, 720], at: UL.bra, loss: 0.1, marks: 2, until: T_BROKE });
tl.to(B.units.c1.el.querySelector(".tag"), { autoAlpha: 0, duration: 0.4 }, T_APART + 0.6);
// "with Hood's men right behind them": Hood's banner on the next box (Longstreet's steps aside; Hood led the column)
const HB = BANNER("hood", "John Bell Hood", "sc", "c4", T_HOODM + 0.05, { side: "se" });
march("c3", [C0(2), [1300, 722], [1272, 708]], T_HOODM + 0.1, 3.0, { trail: false, dustOp: 0.45 });
march("c4", [C0(3), [1310, 736], [1298, 748]], T_HOODM + 0.4, 3.2, { trail: false, dustOp: 0.45 });
[4, 5, 6, 7].forEach((k) => march(CIDS[k], [C0(k), [C0(k)[0] - 40, C0(k)[1]]], T_HOODM + 0.8 + (k - 4) * 0.15, 3.4, { trail: false, dustOp: 0.35 }));
VFRONT([[1258, 750]], [1280, 770], T_APART - 0.1, { seed: 73, shake: ["she", "dav"] });   // c2 alone, halted at [1258, 750] since T_JOHN + 3.8
// "The Union right fell apart": Davis breaks (rout), Sheridan is hit; the ground taken (FORM 1)
BW.hit("she", T_APART + 0.3, { from: [1250, 750], at: UL.she, loss: 0.12, marks: 2, until: T_BROKE + 1 });
BW.rout("dav", T_APART + 0.6, { dir: [-0.75, -0.65], n: 4 });
HATCH([[1304, 700], [1306, 760], [1284, 794], [1232, 802], [1212, 772], [1218, 714], [1252, 700], [1286, 696]], "allies", T_APART + 1.2, { hold: 2.6 });
// "About a third of the Union army broke and streamed back toward Chattanooga": Sheridan, Wood and Brannan go; Wood + Brannan fall back to the ridge
march("she", [UL.she, [1226, 796], [1182, 762], [1130, 650], [1088, 530]], T_BROKE - 0.2, 3.6, { trail: false, dustOp: 0.4 });
tl.to(B.units.she.el, { autoAlpha: 0, duration: 0.6 }, T_BROKE + 3.2);
march("bra", [UL.bra, [1282, 690], [1250, 674], [1214, 662]], T_THIRD, 3.2, { trail: false, dustOp: 0.35 });
march("wood", [UL.wood, [1252, 668], [1238, 654]], T_THIRD + 0.3, 2.6, { trail: false, dustOp: 0.35 });
arw({ pts: [[1214, 778], [1170, 712], [1132, 630], [1098, 540]], side: "rome", t: T_CHAT + 0.05, dur: 1.2, width: AW(2.0, 10) });
PLACE_LABEL("&#9650; Chattanooga", [1086, 500], T_CHAT + 0.15, { dy: -34, size: 28 });
// "with Rosecrans himself swept along": his HQ rides off north-west with the rout
march("ros", [[GLENN[0] + 4, GLENN[1] + 14], [1200, 770], [1150, 680], [1100, 560]], T_SWEPT - 0.3, 2.6, { trail: false, dustOp: 0.45 });
tl.to(B.units.ros.el, { autoAlpha: 0, duration: 0.5 }, T_SWEPT + 2.0);
// "Hood fell badly wounded and lost his leg": a small mark at his box, the banner dips and fades
BW.hit("c4", T_HOODF + 0.5, { from: [1270, 700], at: [1298, 748], marks: 1, until: T_UL });
BW.dip(HB, T_LEG + 0.05); tl.to(HB, { autoAlpha: 0, duration: 0.8 }, T_LEG + 1.3);
// "Only George Thomas, on a hill by the Snodgrass farm, held on until dark": Thomas's box to the ridge; label + focus; the attacks on the ridge
march("th2", [UL.th2, [1290, 640], [1262, 638]], T_HOODF, 2.4, { trail: false, dustOp: 0.3 });
PLACE_LABEL("Snodgrass Hill", SNOD, T_SNOD + 0.05, { dx: -205, dy: -30, size: 26 });
focus([SNOD[0] - 2, SNOD[1] + 2], 36, T_SNOD, T_DARK + 1.0);
march("c1", [[1240, 724], [1224, 692]], T_THOM - 0.4, 1.6, { trail: false, dustOp: 0.35 });
march("c3", [[1272, 708], [1252, 688]], T_THOM - 0.2, 1.6, { trail: false, dustOp: 0.35 });
VFRONT([[1224, 692], [1252, 688]], [1226, 656], T_SNOD + 0.6, { seed: 83, shake: ["bra", "wood"] });   // c1 + c3 (halted since T_THOM + 1.4) fire up the ridge
BW.hit("bra", T_SNOD + 1.0, { from: [1224, 690], at: [1214, 662], loss: 0.08, marks: 2, until: T_UL + 1 });
BW.hit("wood", T_SNOD + 1.2, { from: [1252, 688], at: [1238, 654], loss: 0.08, marks: 2, until: T_UL + 1 });
march("c1", [[1224, 692], [1218, 708]], T_HELD + 0.3, 1.2, { trail: false, dust: false });   // the attack falls back: the ridge holds
march("c3", [[1252, 688], [1268, 712]], T_HELD + 0.4, 1.2, { trail: false, dust: false });
LIGHT("dusk", T_DARK - 0.1, 1.0, 0.5);
LIGHT("day", T_UL - 0.55, 1.2);   // R1 A4: the dusk ends before the ledger: the ledger, the archive and the method recap sit on the normal green grade
BW.date("20 SEPTEMBER 1863", T_DARK + 0.1);   // no clock time spoken after 11:10: back to the date plate at dusk
// the wide shot (m2-5): the rear brigades and the crowded Union boxes close up (fade) so the boxes stay >= ~50 px apart at s 1.7
tl.to(["c5", "c6", "c7", "c8"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.8, stagger: 0.08 }, T_UL - 0.6);
tl.to(["wood", "th3"].map((id) => B.units[id].el), { autoAlpha: 0, duration: 0.8 }, T_UL - 0.4);
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-5: the ledger (THE ARMIES steps out), each number on its words
BW.O.ledger.show(T_UL - 0.05, { title: "CHICKAMAUGA", sub: "killed, wounded and missing" });
BW.rowParts("red", [["Union: ", T_UL + 0.1], ["16,170", T_16 + 0.05]]);
BW.rowParts("blue", [["Confederates: ", T_CL + 0.1], ["18,454", T_18 + 0.05]]);
BW.O.ledger.hide(T_BLOODY - 0.3);
B.caption("BLOODIEST BATTLE IN THE WEST", T_BLOODY + 0.05, at(P5, "and the South's") - 0.1);   // R1 B14: fully up on its words, out before the archive insert ("and the South's greatest victory")
// the method card, line 2 on "Hit one point"; Longstreet's banner back on the column
GG.METHOD = ["WAIT FOR THE MISTAKE", "HIT ONE POINT", "FIND THE HIDDEN ROAD"]; GG.METHOD_TITLE = "THE LONGSTREET METHOD";
const MC = GG.method(2, T_METH + 0.3, T_BUT - 0.1, [T_METH + 0.7, T_HIT1 + 0.05]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "210px";
BANNER("longstreet", "James Longstreet", "sc", "c2", T_LS + 0.05, { side: "sw" });
// "But Bragg did not follow it up, and the Union army held on in Chattanooga": Thomas's men march north to Rossville; the name + a red ring
const RV = PLACE("rossville_gap");
march("th2", [[1262, 638], [1240, 600], [1200, 480], [RV[0] - 44, RV[1] + 44]], T_BUT + 0.2, 3.4, { trail: false, dustOp: 0.35 });
march("bra", [[1214, 662], [1150, 600], [1100, 480], [RV[0] + 44, RV[1] + 44]], T_BUT + 0.3, 3.6, { trail: false, dustOp: 0.35 });
march("rey", [UL.rey, [1298, 590], [1300, 456], [1270, 370], [RV[0], RV[1] - 8]], T_BUT + 0.1, 3.8, { trail: false, dustOp: 0.35 });
tl.to(B.units.th1.el, { autoAlpha: 0, duration: 0.8 }, T_BUT + 0.2);
PLACE_LABEL("&#9650; Chattanooga", [RV[0], RV[1] - 90], T_CHATT + 0.05, { dx: 190, dy: -10, size: 30 });
RING([RV[0], RV[1] + 20], 160, 92, T_HELDC + 0.1, 1.4, END + 1);
["c1", "c2", "c3", "c4"].forEach((id, i) => PULSE(id, T_BUT + 0.2 + i * 0.08, 1.15));
// ---------------------------------------------------------------------------------------------------------------------------------
const ARMIES = [{ name: "Confederates", sub: "Longstreet's wing", color: "#2c57b7" }, { name: "Union", sub: "Rosecrans's army", color: "#bc2528" }];
BW.legend(0, T_UL - 0.2, ARMIES);
BW.legend(T_BUT + 0.4, END + 1, ARMIES);
camera(_camH(_CK));
// BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.0, wind: [-40, -14] }) });
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 30, 50], { show: true });
}
