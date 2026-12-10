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
// M3C (m3-4, m3-5), Custer #23, MOVE 3 THE LAST ROAD: across the stage road, dawn 9 April 1865, the infantry behind the cavalry, the truce, the
// surrender, the ledger, method card 3. Style W borrow look (LOCK v2 = r22), smoke preset "musket.day" (the volleys come after dawn).
// Build (from custer/): python3 kit/build_scene.py m3c appo m3-4 m3-5 --borrow ; python3 tools/flag_dates.py m3c (US 35-star)
// Map `appo` (z14). Map px: Appomattox Court House 1603,655 (small painted village, no baked name; units/labels >= 20 px off it); McLean house
//   1588,661; the station 1240,1013; baked `stationrd` station -> N -> the `stage` road at 1325,747; the `stage` road W -> (1290,741) -> (1480,690)
//   -> the Court House -> NE (the last road west, Lynchburg stage road).
// FACTS (FACT_NOTES move 3): cavalry across the Lynchburg stage road near Appomattox Court House; dawn 9 Apr the Confederate attack; the cavalry
//   gave way, Union infantry (Ord, V Corps) behind it after marching through the night; Lee: "nothing left for me to do but to go and see General
//   Grant, and I would rather die a thousand deaths" (the card shows the first part verbatim); white towel truce carried into Custer's lines (Capt.
//   Sims, no name on screen); surrender at the McLean house that afternoon; ~28,000 paroled.
// Beats (spoken words; voice pauses from audio/voice.wav, scene s):
//   frame 0 (m3b's end, night): Custer's boxes by the taken guns NE of the station, the watch 9 PM. "Then Custer pushed on": they ride north up
//   the station road and east along the stage road (camera follows); "stage road": label; "near Appomattox Court House": label, the red army
//   drops in round the Court House to the east; the blue boxes form a line across the road west of it. "At dawn": dawn light; "ninth of April":
//   plaque 9 APRIL 1865. "Lee's men attacked": the red front marches west; red volley in the pause after "through." (11.11-11.69); "The cavalry
//   gave way": the cavalry pulls aside north + south; "the Union infantry": four blue infantry boxes march in across the road (dust); blue volley
//   in the pause 15.00-15.32, the red front is hit and stops; "no way out": it falls back, the blue line pulses; "Lee told his staff": Lee's
//   banner; "nothing left for him to do but go and see General Grant": quote card (kicker LEE TO HIS STAFF).
//   m3-5 "a Confederate officer rode into Custer's lines": one small red rider with a white flag rides into the blue cavalry; "flag of truce":
//   stamp TRUCE; "the McLean house": label + light; "Grant": his banner; archive insert "Sheridan later paid" .. "Libbie." (no cards in 37.4-43.6);
//   "About twenty-eight thousand": the ledger APPOMATTOX (THE ARMIES steps out), "laid down their arms": the red boxes go grey; "That was the third
//   part": method card 3. GET THERE FIRST on "Get there first"; "stand across the enemy's road": the blue line across the road pulses + light.
// Voice pauses (scene s): 3.76-4.02, 5.22-5.52, 7.11-7.70, 9.16-9.44, 11.11-11.69, 15.00-15.32, 17.11-17.68, 18.56-19.22, 23.56-24.05,
//   26.49-27.21, 27.77-27.92, 33.20-33.77, 34.55-34.90, 37.14-37.64, 41.33-41.64, 43.47-44.01, 47.19-47.95, 49.99-50.57, 51.43-51.71, 53.44-.
{
const P4 = "m3-4", P5 = "m3-5";
const T_PUSH = at(P4, "Then Custer pushed on"), T_STOOD = at(P4, "stood his cavalry"), T_STAGE = Math.max(at(P4, "the stage road"), 3.0), T_LAST = Math.max(at(P4, "the last road west"), 4.02),
  T_CH = Math.max(at(P4, "Appomattox Court House"), 5.9), T_DAWN = Math.max(at(P4, "At dawn"), 7.7), T_9 = at(P4, "ninth of April"), T_ATT = Math.max(at(P4, "Lee's men attacked"), 9.44),
  T_GAVE = Math.max(at(P4, "The cavalry gave way"), 11.69), T_INF = at(P4, "the Union infantry"), T_MARCH = Math.max(at(P4, "which had marched all night"), 15.32),
  T_NOWAY = Math.max(at(P4, "There was no way out"), 17.68), T_STAFF = Math.max(at(P4, "Lee told his staff"), 19.22), T_NOTH = at(P4, "nothing left for him"),
  T_RATHER = at(P4, "and that he would rather die");
const T_MORN = at(P5, "That morning"), T_OFF = at(P5, "a Confederate officer rode"), T_TOWEL = at(P5, "white towel"), T_TRUCE = at(P5, "flag of truce"),
  T_AFT = Math.max(at(P5, "That afternoon"), 33.77), T_SURR = at(P5, "Lee surrendered"), T_GRANT = at(P5, "Grant at the McLean"), T_MCL = at(P5, "the McLean house"),
  T_SHER = at(P5, "Sheridan later paid"), T_28 = at(P5, "About twenty-eight thousand"), T_LAID = at(P5, "laid down their arms"), T_THIRD = Math.max(at(P5, "That was the third part"), 47.95),
  T_GET = Math.max(at(P5, "Get there first"), 50.57), T_STAND = Math.max(at(P5, "and stand across"), 51.71);
const T_INS0 = T_SHER - 0.3, T_INS1 = 44.0;   // the archive insert window: no cards in it
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night" });
const _CK = [[0, 1324, 916, 1.74], [T_PUSH + 0.3, 1324, 912, 1.72], [T_STAGE + 1.2, 1460, 760, 1.7, "power2.inOut"], [T_CH + 0.4, 1540, 690, 1.8, "power2.inOut"],
  [T_ATT, 1548, 684, 1.85], [T_NOWAY, 1552, 684, 1.88], [T_STAFF + 1.0, 1560, 680, 1.85], [T_OFF + 0.4, 1550, 700, 1.9, "power2.inOut"], [T_TRUCE + 0.6, 1546, 712, 1.95],
  [T_MCL + 0.6, 1572, 680, 2.05, "power2.inOut"], [T_INS1, 1574, 678, 2.1], [T_THIRD + 1.2, 1530, 690, 1.8, "power2.inOut"], [END, 1528, 690, 1.82]];
camera([_CK[0]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const STAGE = GD.bake.roads.find((r) => r.id === "stage").paths[0];
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
// the watch continues from m3b (9 PM), on screen at frame 0; the date on "ninth of April"
BW.time(0, { hands: "21:00", header: "8 APRIL 1865" });
{ const pc = BW.O.root.querySelector(".pclock"); if (pc) { let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); } }
BW.date("9 APRIL 1865", T_9 + 0.05); SFX("tick", T_9 + 0.15);
const ARMIES = [{ name: "Union", sub: "Custer's cavalry + the infantry", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(T_CH + 0.8, T_28 - 0.3, ARMIES);
// dawn (the night was set at frame 0 by LIVING; LIGHT restores the live layers)
LIGHT("morning", T_DAWN + 0.05, 3.0, 0.4);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (m3b's end): Custer's boxes by the taken guns (grey), his banner
const F0 = { c3: [1372, 940], c1: [1330, 924], c2: [1286, 866], c4: [1278, 806] };
Object.entries(F0).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: "" }));
// fix r1: the six taken guns of m3b's new arc (g1 + g8 ran), grey, no tag (m3b's label is gone by its end)
const GG0 = { g2: [1463, 918], g3: [1417, 918], g4: [1375, 903], g5: [1340, 874], g6: [1318, 834], g7: [1310, 790] };
const CAP0 = (id) => { BW.captured(id, 0, 0.01); [...B.units[id].el.querySelector(".blk").parentElement.children].slice(-2).forEach((d) => gsap.set(d, { opacity: 1 })); };   // audit: grey AT frame 0 (a 0-time tween renders its start value on frame 0)
Object.entries(GG0).forEach(([id, p]) => { UNIT(id, "british", p, "artillery", { ech: "" }); CAP0(id); });
hideU(Object.keys(GG0), T_PUSH + 1.2);
const CUS = BANNER("custer", "George A. Custer", "us", "c1", 0, { side: "sw" });
// "Then Custer pushed on, and stood his cavalry right across the stage road": up the station road, east along the stage road, a line across it
const SR = GD.bake.roads.find((r) => r.id === "stationrd").paths[0].filter((p) => p[1] < 880);
const ST = STAGE.filter((p) => p[0] > 1330 && p[0] < 1450);
const LINE = { c4: [1470, 612], c2: [1476, 657], c1: [1482, 702], c3: [1490, 747] };
Object.entries(LINE).forEach(([id, p], i) => march(id, [F0[id], ...SR, ...ST, p], T_PUSH + 0.2 + i * 0.35, 5.4, { trail: false, dustSize: 20, dustOp: 0.45, n: 40 }));
PLACE_LABEL("Stage Road", [1390, 726], T_STAGE + 0.05, { dx: 0, dy: 22, size: 22, rot: -12 });
arw({ pts: [[1420, 718], [1300, 744], [1140, 726], [1000, 708]], side: "carth", t: T_LAST + 0.05, dur: 1.2, width: AW(1.75, 9) });
PLACE_LABEL("Appomattox Court House", [1603, 655], T_CH + 0.05, { dx: 0, dy: -64, size: 24 });
// the red army round the Court House (east of the line)
const RD = { r1: [1662, 604], r2: [1670, 662], r3: [1652, 716], r4: [1728, 612], r5: [1734, 668], r6: [1720, 724] };
Object.entries(RD).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_CH + 0.3 + i * 0.1 }));
focus([1540, 680], 120, T_LAST + 0.2, T_DAWN - 0.1);
// "Lee's men attacked to break through": the red front marches west; red volley in the pause after "through."
const RA = { r1: [1536, 606], r2: [1532, 660], r3: [1528, 716] };   // audit: the red front halts ~85-115 screen px from the blue line (r22 volley geometry)
Object.entries(RA).forEach(([id, p], i) => march(id, [RD[id], p], T_ATT + 0.1 + i * 0.1, 11.1 - T_ATT - 0.3, { trail: false, dustSize: 22, dustOp: 0.45 }));
VFRONT(Object.values(RA), [1480, 680], 11.15, { seed: 341, shake: ["c2", "c1"] });
["c2", "c1"].forEach((id, i) => BW.hit(id, 11.5 + i * 0.07, { from: [1560, 660], at: LINE[id], loss: 0.06, marks: 1, until: T_MORN }));
// "The cavalry gave way": the cavalry pulls aside north and south; "the Union infantry": four infantry boxes march in across the road
const ASIDE = { c4: [1446, 548], c2: [1488, 560], c1: [1470, 806], c3: [1512, 790] };
Object.entries(ASIDE).forEach(([id, p], i) => march(id, [LINE[id], p], T_GAVE + 0.1 + i * 0.1, 1.6, { trail: false, dustSize: 20, dustOp: 0.45 }));
const INF = { i1: [1474, 612], i2: [1478, 660], i3: [1482, 708], i4: [1488, 756] };
Object.entries(INF).forEach(([id, p], i) => { const p0 = [p[0] - 70, p[1] + 6]; UNIT(id, "allies", p0, "infantry", { ech: "XX", t: T_INF - 0.6 + i * 0.08 });
  march(id, [p0, p], T_INF - 0.3 + i * 0.08, 1.4, { trail: false, dustSize: 24, dustOp: 0.5 }); });
VFRONT(Object.values(INF), [1532, 660], 15.03, { seed: 342, shake: ["r1", "r2", "r3"] });
["r1", "r2", "r3"].forEach((id, i) => BW.hit(id, 15.4 + i * 0.07, { from: INF.i2, at: RA[id], loss: 0.12, marks: 2, shaken: true, until: T_LAID }));
// "There was no way out": the red front falls back to the Court House; the blue line pulses
Object.entries(RA).forEach(([id, p], i) => march(id, [p, [RD[id][0] - 14, RD[id][1]]], T_NOWAY + 0.1 + i * 0.1, 1.8, { trail: false, dustSize: 18, dustOp: 0.35 }));
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_NOWAY + 0.4 + i * 0.08, 1.15));
// "Lee told his staff ... nothing left for him to do but go and see General Grant": Lee's banner, the quote card
const LEE = BANNER("lee", "Robert E. Lee", "gb", "r5", T_STAFF + 0.05, { side: "ne" });
quote("&ldquo;THERE IS NOTHING LEFT FOR ME TO DO BUT TO GO AND SEE GENERAL GRANT&rdquo;", "LEE TO HIS STAFF", T_NOTH + 0.05, T_MORN - 0.3, { col: "#bc2528", size: 44, top: 800, mw: 1400 });
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-5 "a Confederate officer rode into Custer's lines carrying a white towel": one small red rider with a white flag into the cavalry (south)
const RIDER = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;background:#bc2528;border:3px solid #f3eee2;box-shadow:0 0 4px rgba(0,0,0,.85)"></div>
  <div style="position:absolute;left:7px;top:-58px;width:3px;height:52px;background:#3a2a18"></div>
  <div style="position:absolute;left:10px;top:-58px;width:36px;height:24px;background:#f7f4ec;border:1px solid #6a6250;border-radius:0 4px 4px 0;box-shadow:0 0 6px rgba(255,255,255,.6)"></div></div>`, 1652, 690, { t: T_OFF + 0.05 }));
pinAlong(RIDER, [[1652, 690], [1610, 712], [1566, 742], [1530, 770], [1508, 784]], T_OFF + 0.3, T_TRUCE - T_OFF - 0.2);
tl.to(RIDER, { autoAlpha: 0, duration: 0.5 }, T_AFT + 0.4);
wstampL("TRUCE", 1530, 840, T_TRUCE + 0.05, T_AFT + 0.2, null, 34);
// "That afternoon, Lee surrendered to Grant at the McLean house": label + light; Grant's banner
PLACE_LABEL("McLean House", [1588, 661], T_MCL + 0.05, { dx: -40, dy: 26, size: 24 });
focus([1588, 661], 46, T_MCL + 0.1, T_SHER - 0.2);
const GRB = BANNER("grant", "Ulysses Grant", "us", [1530, 612], T_GRANT + 0.05, { side: "nw" });
// "About twenty-eight thousand of Lee's men laid down their arms": the ledger (THE ARMIES steps out); the red boxes go grey
BW.O.ledger.show(T_28 - 0.05, { title: "APPOMATTOX", sub: "9 April 1865" });
BW.rowParts("red", [["ABOUT 28,000 OF LEE'S MEN", T_28 + 0.1], [" LAID DOWN THEIR ARMS", T_LAID + 0.05]]);
// fix r2 (critic B note): the archive insert covers the map until ~45.6 s, so the ledger stays alone >= 4 s (to T_THIRD + 1.85) before the
// method card takes the screen (the card comes ~2 s after "That was the third part", never before it)
const T_MC = T_THIRD + 2.05;
BW.O.ledger.hide(T_MC - 0.2);
Object.keys(RD).forEach((id, i) => BW.captured(id, T_LAID + 0.2 + i * 0.1));
// "That was the third part of Custer's method": method card 3, line 3 on "Get there first"; "stand across the enemy's road": the line pulses + light
GG.METHOD = ["STRIKE TOGETHER", "HIT THE REAR", "GET THERE FIRST"]; GG.METHOD_TITLE = "THE CUSTER METHOD";
const MC = GG.method(3, T_MC, null, [T_MC + 0.2, T_MC + 0.35, Math.max(T_GET + 0.05, T_MC + 0.55)]); MC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; MC.style.top = "150px";
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_STAND + 0.2 + i * 0.08, 1.18));
focus([1470, 684], 90, T_STAND + 0.1, END);
BW.legend(T_GET + 0.6, END + 1, ARMIES);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 50], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(_CK));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.86, wind: [30, -20] }) });
}
