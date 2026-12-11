// HOOK-A (hook-1, hook-2), Jeb Stuart #25. Style W borrow look (LOCK v2 = r22). Build (from stuart/):
//   python3 kit/build_scene.py hook-a penwide hook-1 hook-2 --borrow --inset rich
// Models: scenes-src-custer-ref/hook-a.js + scenes-src-wayne-ref/hook-a.js. The film's first ~9 s are the DIVE BLOCK (dive/films/stuart.json:
// the v6 3D world + clouds + dive over `penwide`, landing on `rich` on the ground between the two armies east of Richmond), composited over
// this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s, so this scene's camera is the r22 path (wide -> fall -> land) and HOLDS
// the landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// SW = 7.4: landing SW + 1.4 = 8.8 s, 3.8 s before "Richmond" (12.58).
// Voice (voice.wav pauses + syllable timing, scene s = film s): "In June eighteen sixty-two," 0.04-1.89 ("eighteen" ~0.57) | pause |
//   "the Confederacy was close to losing its capital." 2.30-4.97 ("its capital" ~4.44) | pause | "A Union army of more than a hundred thousand
//   men stood so near" 5.68-9.82 ("more than a hundred thousand" ~7.14, "stood so near" ~9.1) | "that its soldiers could hear the church bells of
//   Richmond." 10.10-13.07 ("Richmond" ~12.58) || hook-2: "The new Confederate commander, Robert E. Lee," 13.95-16.60 ("Robert E. Lee" ~15.79) |
//   pause | "did not know where that army was weak." 17.00-18.92 | pause 18.92-19.55 (THE CANNON SHOT 19.0) | "So he sent his cavalry to find
//   out." 19.55-21.49 ("cavalry" ~20.33) | pause | "About twelve hundred riders went all the way around the Union army," 22.14-25.98 ("twelve
//   hundred" ~22.57, "all the way around" ~23.85) | "more than a hundred miles in three days," 26.41-28.83 ("three days" ~28.29) | "and came back
//   with the answer." 29.02-30.43 | "They lost one man." 31.09-32.15 | silence to 32.94.
// Beats: under the dive (dive/films/stuart.json): the Union army in red (corps boxes astride the Chickahominy, the White House depot), the thin blue
//   line before Richmond, both flags, from frame 0; plaque JUNE 1862 on "eighteen sixty-two" (0.62); the Union advance traced up the Peninsula
//   (Yorktown -> Williamsburg -> the Chickahominy) on "close to losing" (2.4); stamp LOSING ITS CAPITAL (the narrator's words, STYLE_LOCK 1c) by Richmond on "losing its capital" (3.9; the dive
//   has no ring pin, so the stake is a stamp there and the gold ring pulses on Richmond in 2D on its word); one more red corps drops on "A Union
//   army" (5.75); deck, white-out, landing (8.8) between the lines east of Richmond.
//   2D (rich close look from the hand-off): the four red corps south of the Chickahominy + the thin blue line fade in after the seam (9.0);
//   card 100,000+ / UNION SOLDIERS (9.3, after "more than a hundred thousand"); "Richmond": the camera has slid west onto the city and a gold ring
//   pulses round it (12.6); hook-2: widen (Porter's corps north of the river at Beaver Dam Creek); "Robert E. Lee": Lee's banner (blue) on the
//   line; "where that army was weak": a red gun unlimbers on the Union line; THE CANNON SHOT in the pause (19.0, auto-aim = target the blue box
//   B1; no impact boom, it would land on "So"); "So he sent his cavalry": three blue cavalry boxes ride north out of Richmond (dust);
//   "twelve hundred riders": card 1,200 RIDERS; "all the way around": the camera pulls out to the whole Peninsula (penwide), one blue rider
//   rides the real route (Brook Turnpike, Hanover CH, Haw's Shop, Old Church, Tunstall's, Talleysville, Forge Bridge, Charles City, the River
//   Road) round the red army, a thin blue trail behind it; "a hundred miles": card 100+ MILES, IN 3 DAYS on its words; "came back": the rider
//   reaches Richmond; "They lost one man": card 1 / MAN LOST. No hero name, no Stuart banner (hook-d's "?" / hook-b's slam).
const H1 = "hook-1", H2 = "hook-2";
// every phrase checked to exist (at() throws on a missing phrase); the measured onsets in voice.wav win where at()'s estimate differs
const _p = [at(H1, "eighteen sixty-two"), at(H1, "its capital"), at(H1, "A Union army"), at(H1, "more than a hundred thousand"), at(H1, "Richmond."),
  at(H2, "Robert E. Lee"), at(H2, "was weak"), at(H2, "So he sent his cavalry"), at(H2, "twelve hundred riders"), at(H2, "all the way around"),
  at(H2, "more than a hundred miles"), at(H2, "three days"), at(H2, "came back"), at(H2, "They lost one man")];
const W_ = { date: 0.62, cap: 4.45, union: 5.75, k100: 7.14, rich: 12.58, lee: 15.79, weak: 18.3, shot: 19.0, sent: 19.55, cav: 20.33, r1200: 22.57,
  around: 23.85, miles: 26.95, days: 28.9, back: 29.2, lost: 31.65 };   // pilot critic B8: 100+ on "a hundred", IN 3 DAYS on "three days", 1 on "one man"
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `penwide`; the rich map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1 });
const RI = INSET("rich", { s0: 2.2, s1: 2.8, close: true });   // the CLOSE look from the landing on (one woods style across the cuts)
const PP = (x, y) => [RI.box[0] + x * RI.k, RI.box[1] + y * RI.k];          // rich map px -> penwide map px
const SP = (s) => s / RI.k;                                                  // rich camera scale -> penwide camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut") => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease) }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (dive/films/stuart.json): target TGT = the landed centre, swap SW = 7.4, landing SW + 1.4 = 8.8; CEND (= landKey) held SW + 0.75 .. SW + 1.8
const SW = 7.4, LC = [1450, 940], TGT = PP(...LC);
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...TGT, SP(2.6)];                          // landed: the blue line (left third) .. the open ground .. the red corps (right third)
const CRI = [...PP(967, 1092), SP(1.25)];   // pilot A3 / B9: Richmond whole at ~25 % / 62 % of the frame, its name clear of THE ARMIES                // "Richmond": the city (left) .. the blue line .. the red corps (right edge)
const CW = [...PP(1200, 840), SP(0.9)];   // pilot A4: Porter whole above the swamp band, Richmond + its name clear of the key                 // hook-2: the whole front, Porter north of the Chickahominy (top)
const CW2 = [...PP(1195, 845), SP(0.95)];                // a slow push through "did not know where that army was weak" (held at the shot)
const CCV = [...PP(1000, 800), SP(1.05)];                 // "So he sent his cavalry": follow the column north out of the city
const CLOOP = [1405, 745, 1.02], CLOOP2 = [1408, 748, 1.06];   // "all the way around": the whole Peninsula (penwide), the loop + the red army
{ const A0 = [TGT[0] + 70, TGT[1] + 60, 1.05], A1 = [TGT[0] + 35, TGT[1] + 30, 1.15], AD = [TGT[0], TGT[1] - 1, 16.0];
  seg(0, 5.6, A0, A1, "sine.inOut");
  SEGS.push({ t0: 5.6, t1: SW, a: A1, b: AD, e: gsap.parseEase("power2.in"), path: true }); SEGS.sort((p, q) => p.t0 - q.t0);
  seg(SW, TZ1, [AD[0], AD[1], 18.5], CEND, "power2.out"); }
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, W_.rich - 0.05, CEND, CRI, "sine.inOut");
seg(13.9, 15.6, CRI, CW, "sine.inOut");
seg(15.62, 18.55, CW, CW2, "sine.inOut");
seg(18.57, 19.5, CW2, CW2, "none");                      // the cannon flash frames: the camera stands still
seg(19.55, 22.9, CW2, CCV, "sine.inOut");
seg(22.95, 24.85, CCV, CLOOP, "power2.inOut");
seg(24.87, END, CLOOP, CLOOP2, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen sixty-two" -> JUNE 1862 lands with a hit + shake (the stamp of the first second) = the dive's plaque
// ---------------------------------------------------------------------------------------------------------------------------------
{ const TP = W_.date, d = B.date("June 1862", TP);
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the wide layout (penwide px) = films/stuart.json pins: under the dive from frame 0, hidden before the swap; back for the loop (hook-2 end)
// ---------------------------------------------------------------------------------------------------------------------------------
const WR = { wa: [1310, 785], wb: [1370, 805], wc: [1275, 620], wd: [1430, 795] };   // pilot A2: the Union corps east of the city toward Fair Oaks / Bottom's Bridge; Porter (wc) north of the Chickahominy
const WB = { wx: [1205, 770], wy: [1200, 830] };                                       // the thin blue line before Richmond
const WDEP = [1726, 682];                                                              // the White House depot (the Union base on the Pamunkey)
Object.entries(WR).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "XXX" }));
Object.entries(WB).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
UNIT("wdep", "british", WDEP, "supply", { ech: "" });
const WIDE = [...Object.keys(WR), ...Object.keys(WB), "wdep"];
gsap.set(B.units.wd.el, { autoAlpha: 0 }); tl.to(B.units.wd.el, { autoAlpha: 1, duration: 0.3 }, W_.union);   // "A Union army" (= the dive's drop pin)
SIDEFLAG("gb", [1470, 735], 0, SW - 0.3);   // (no 2D sc flag here: the kit re-shows a side flag when that side's banner leaves, so Lee's banner is the blue side's flag until the loop shot; the dive carries its own flag pins)
hideU(WIDE, SW - 0.8);
// the loop shot: the whole army again, cross-fading with the close units at TOUT (full r1 B6: no empty map on "the Union army"). Own boxes (the
//   frame-0 boxes above stay as they are under the dive): full r1 A8: a clear gap (>= 1.5 box widths) between the blue box before Richmond and the
//   red corps east of it (staggered, not one touching row); Porter's box further north-east, across the Chickahominy (Beaver Dam Creek / Gaines' Mill)
const TLOOP = 23.9;
const LR = { la: [1354, 770], lb: [1414, 808], ld: [1472, 776], lc: [1288, 606] }, LB = { lx: [1192, 772] };
Object.entries(LR).forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "XXX" }); gsap.set(B.units[id].el, { autoAlpha: 0 }); tl.to(B.units[id].el, { autoAlpha: 1, duration: 0.4 }, TLOOP + 0.04 * i); });
Object.entries(LB).forEach(([id, p]) => { UNIT(id, "allies", p, "infantry", { ech: "XX" }); gsap.set(B.units[id].el, { autoAlpha: 0 }); tl.to(B.units[id].el, { autoAlpha: 1, duration: 0.4 }, TLOOP); });
tl.to(B.units.wdep.el, { autoAlpha: 1, duration: 0.4 }, TLOOP + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed on the ground east of Richmond (inset, rich px): the four red corps south of the Chickahominy, Porter north of it, the blue line
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.35 }, o.until); return id; };
const TOUT = 23.9;   // full r1 B6 (was 23.5): the close army stays through "around the Union army"; pilot B2: the close units cross-fade with the wide army (no empty map)                                        // the close units leave as the camera pulls out to the Peninsula
// coordinator fix 2: McClellan's army as it stood, 11 division boxes in a long arc astride the Chickahominy (>= 60 rich px apart = >= 60 screen px
//   at the widest hook-2 framing): eight south of the river facing Richmond round Seven Pines / Fair Oaks (Sumner, Franklin, Keyes, Heintzelman),
//   three north of it (Porter, Mechanicsville / Beaver Dam Creek .. Gaines' Mill)
// pilot A4: four corps of two divisions each, staggered in depth with gaps between them (Sumner by the river, Franklin, Keyes, Heintzelman toward
//   Seven Pines), Porter's three boxes clearly north of the river and swamp band (river ~y 455-585 there) and inside the hook-2 frame
const RC = { r1: [1640, 720], r2: [1700, 790], r3: [1610, 880], r4: [1690, 935], r5: [1670, 1065], r6: [1750, 1110], r7: [1720, 1235], r8: [1805, 1260],
  p1: [1380, 330], p2: [1470, 400], p3: [1560, 480] };
Object.entries(RC).forEach(([id, p], i) => UNITF(id, "british", PP(...p), "infantry", { ech: "XX", t: SW + 0.9 + 0.03 * i,   /* pilot A1 / B10: under the last stratus */ fade: 0.3, until: TOUT }));
const BC = { b0: [1150, 600], b1: [1190, 790], b2: [1210, 980], b3: [1235, 1170] };    // the thin Confederate line before the city
Object.entries(BC).forEach(([id, p], i) => UNITF(id, "allies", PP(...p), "infantry", { ech: "XX", t: SW + 0.95 + 0.04 * i, fade: 0.3, until: TOUT }));
SIDEFLAG("gb", PP(1930, 1010), SW + 0.9, TOUT);
// card: 100,000+ / UNION SOLDIERS (after "more than a hundred thousand", which the dive covered)
const CARD = (big, l1) => `<div style="box-sizing:border-box;width:330px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div></div>`;
const CARDAT = (big, l1, t, tl1, until, css = "right:58px;top:63px;") => { const el = scr(CARD(big, l1), css + "display:flex;justify-content:center;transform-origin:50% 30%;", t, null, { autoAlpha: 0 });
  slam(el, t, { from: 1.35, shake: false, until }); const q = el.querySelector(".l1"); gsap.set(q, { autoAlpha: 0 });
  tl.fromTo(q, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, tl1); return el; };
CARDAT("100,000+", "UNION SOLDIERS", THOLD + 0.1, THOLD + 0.4, 12.2, "right:480px;bottom:64px;");   // lower third, right of centre: open ground between the lines (no box under or beside it)
// "Richmond": a gold ring pulses round the city (the capital at stake)
{ const C = PP(583, 1180), c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", C[0]); c.setAttribute("cy", C[1]); c.setAttribute("r", 5);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 0.55, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 1.2px rgba(255,212,90,.9))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 1 }, duration: 0.25 }, W_.rich + 0.02);
  tl.fromTo(c, { attr: { r: 5 } }, { attr: { r: 8.5 }, duration: 0.55, ease: "sine.out", immediateRender: false }, W_.rich + 0.02);
  tl.to(c, { attr: { r: 7 }, duration: 0.4, ease: "sine.inOut" }, W_.rich + 0.6);
  tl.to(c, { attr: { r: 8.5 }, duration: 0.4, ease: "sine.inOut" }, W_.rich + 1.0);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.5 }, W_.rich + 1.6); SFX("hit", W_.rich + 0.05); }
// THE ARMIES (both sides named by now: the Confederacy 2.3, the Union army 5.7); steps out for the loop + its cards
const ENT = [{ name: "Confederates", sub: "defending Richmond", color: "#2c57b7" }, { name: "Union", sub: "100,000+ men", color: "#bc2528" }];
BW.legend(THOLD - 0.3, 22.4, ENT);
// "Robert E. Lee": his banner on the blue line
BANNER("lee", "Robert E. Lee", "sc", "b2", W_.lee + 0.06, { side: "west", pop: 1.3, bright: 1.1, until: TOUT });
// "did not know where that army was weak": a red gun unlimbers on the Union line; ONE shot in the pause after "was weak"
const GUN = PP(1565, 815), TB = PP(...BC.b1);
UNITF("gun", "british", GUN, "artillery", { ech: "", t: 17.55, fade: 0.3, until: TOUT });
const TGF = Math.ceil(W_.shot * 30 - 1e-6) / 30;
SFX("fire", TGF);   // (no impact boom: +0.5 s would land on "So he sent")
BW.cannon([GUN[0] - 1.6, GUN[1] - 0.6], TGF, TB, { unit: "gun", impact: 0.5, target: TB, impactOff: [4.5, 3.2] });   // dust on open ground in front of the blue box
// "So he sent his cavalry": three blue cavalry boxes ride north out of the city up the Brook Turnpike (rich px)
const CP = [[700, 1110], [600, 1040], [520, 1000], [470, 900], [420, 760], [395, 640], [380, 520]].map((q) => PP(...q));
const Lc = (a) => a.slice(1).reduce((s, q, j) => s + Math.hypot(q[0] - a[j][0], q[1] - a[j][1]), 0);
const subP = (a, d0, d1) => { const out = []; let acc = 0; const at_ = (d) => { let s = 0; for (let j = 1; j < a.length; j++) { const L = Math.hypot(a[j][0] - a[j - 1][0], a[j][1] - a[j - 1][1]);
    if (s + L >= d) { const f = (d - s) / L; return [a[j - 1][0] + (a[j][0] - a[j - 1][0]) * f, a[j - 1][1] + (a[j][1] - a[j - 1][1]) * f]; } s += L; } return a[a.length - 1]; };
  out.push(at_(d0)); for (let j = 1; j < a.length; j++) { acc += Math.hypot(a[j][0] - a[j - 1][0], a[j][1] - a[j - 1][1]); if (acc > d0 && acc < d1) out.push(a[j]); } out.push(at_(d1)); return out; };
const CSP = 70 / 8, CRUN = Lc(CP) - 2 * CSP - 0.5;       // 70 rich px between boxes; the head stops at the path's end
["c0", "c1", "c2"].forEach((id, i) => { const d0 = (2 - i) * CSP; const st = subP(CP, d0, d0 + 0.01)[0];
  UNITF(id, "allies", st, "cavalry", { ech: "X", t: W_.sent + 0.05 + 0.1 * i, fade: 0.3, until: TOUT });
  march(id, subP(CP, d0, d0 + CRUN), W_.cav - 0.2, 22.7 - W_.cav, { dustSize: 2.2, dustOp: 0.45, trail: false }); });
// "twelve hundred riders": card 1,200 RIDERS
CARDAT("1,200", "RIDERS", W_.r1200, W_.r1200 + 0.45, 25.85);
// "all the way around the Union army": the whole Peninsula, one blue rider on the real route, a thin blue trail behind it
const LOOP = [[1129, 758], [1118, 732], [1107, 706], [1099, 643], [1090, 569], [1088, 495], [1085, 465], [1075, 410], [1074, 354], [1114, 379], [1170, 349], [1221, 339],
  [1228, 373], [1236, 424], [1254, 470], [1270, 513], [1300, 508], [1340, 507], [1376, 517], [1391, 550], [1407, 563], [1451, 566], [1483, 578], [1513, 594],
  [1551, 596], [1578, 624], [1601, 645], [1621, 659], [1627, 695], [1651, 737], [1666, 752], [1668, 786], [1706, 918], [1705, 942], [1703, 968], [1689, 1019],
  [1651, 1081], [1650, 1120], [1611, 1137], [1571, 1134], [1538, 1133], [1495, 1139], [1463, 1128], [1427, 1109], [1435, 1058], [1405, 1036], [1382, 1006],
  [1346, 994], [1323, 965], [1284, 951], [1234, 924], [1195, 883], [1173, 848], [1157, 810], [1150, 778], [1129, 758]];   // ride px -> penwide (x/2 + 734.5, y/2 + 304)
const TR0 = 24.2, TR1 = W_.back;
UNITF("rider", "allies", LOOP[0], "cavalry", { ech: "X", t: 23.95, fade: 0.3 });
along("rider", LOOP, TR0, TR1 - TR0, 60);
trail(LOOP, "#2c57b7", 2.6, TR0, TR1 - TR0, END + 2);
SIDEFLAG("gb", [1480, 700], 24.0); SIDEFLAG("sc", [1060, 870], 24.0);
// "a hundred miles in three days": card 100+ MILES, IN 3 DAYS on its words
CARDAT("100+", "MILES", W_.miles + 0.03, W_.miles + 0.6, 30.55);
{ const el = [...SCN.children].filter((e) => e.querySelector && e.querySelector(".l1")).pop(), q = document.createElement("div");
  q.style.cssText = "font-family:'GM Cinzel',serif;font-weight:700;font-size:20px;letter-spacing:.2em;color:#1E180E;margin-top:4px;opacity:0"; q.textContent = "IN 3 DAYS";
  el.firstElementChild.appendChild(q); tl.fromTo(q, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, W_.days + 0.05); }
// "They lost one man": card 1 / MAN LOST
CARDAT("1", "MAN LOST", W_.lost + 0.03, W_.lost + 0.4, END + 1);
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/stuart.json landKey
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot (penwide scale); the cloud drifts east, away from the blue target
BW.gl({ mpu: 64, volley: BW.smoke("cannon", { K: 1 / CW2[2], cwind: [16, -5], capBoxes: [BW.capBox("target", [TB[0] - 4.5, TB[1] - 3.5, TB[0] + 4.5, TB[1] + 3.5], TGF + 0.4, END + 1)] }) });
