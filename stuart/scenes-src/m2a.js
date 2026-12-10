// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds
// (the camera stands still from 0.13 s before each volley start to 0.03 s after it). Pattern: scenes-src-custer-ref/m2b.js.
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
// M2A (m2-1), Stuart #25, MOVE 2 THE GUNS: Hooker's turning march to Chancellorsville, his plan, Lee caught between two Union forces.
// Style W borrow look (LOCK v2 = r22), content only. No fire in this scene (no smoke preset needed; none set).
// Build (from stuart/): python3 kit/build_scene.py m2a chanc m2-1 m2-1 --borrow
// Map `chanc` (z14, 7.5 m / map px). Map px (PLACES): Chancellorsville 1386,948 (painted, no baked name); Fairview 1288,971; Hazel Grove 1189,1024;
//   Wilderness Church 967,904; Dowdall's 1062,902; Bullock house 1355,822; McLaws' line 1578,1103; first-day site 1729,1100; US Ford 1715,500
//   (top); Ely's Ford 798,201. Fredericksburg (38.30,-77.46) lies ~1950 map px OFF the east edge: shown as an arrow + label at the edge.
//   Baked roads: turnpike (W -> chv -> E), elys (chv -> Ely's Ford), usford (Bullock -> US Ford), plank_east, furnace, hazel. No baked names.
// FACTS (FACT_NOTES move 2): Hooker ~133,000 vs Lee ~60,000 ("more than two to one"); Hooker crossed the Rappahannock / Rapidan upstream and
//   came round Lee's left to Chancellorsville (30 Apr); Sedgwick stayed at Fredericksburg behind Lee ("another Union force"); the Wilderness.
// Voice (voice.wav pauses, scene s): "In the spring of eighteen sixty-three," 0-1.84 | "General Joseph Hooker took his Union army around
//   Lee's flank," 2.24-5.64 | "to a crossroads called Chancellorsville," 6.20-8.35 | "in a dense forest known as the Wilderness." 8.85-11.15 |
//   "His plan was to make Lee retreat," 11.85-13.77 | "or fight on Hooker's ground," 14.36-15.64 | "with another Union force behind Lee at
//   Fredericksburg." 16.15-19.22 | "In other words, Lee was outnumbered more than two to one," 19.99-23.06 | "and caught between two Union
//   forces." 23.23-25.25 | silence to 26.13.
// Beats: frame 0 the title card MOVE 2 / THE GUNS alone over the wide map (the rivers at the top); "eighteen sixty-three": plaque SPRING 1863;
//   "Joseph Hooker": the red corps drop in at the fords / the turnpike's west end and his banner; "around Lee's flank": the columns march down
//   the Ely's Ford, US Ford roads and the turnpike to the crossroads (trails, dust); "Chancellorsville": label + camera in; "the Wilderness":
//   label over the woods; "His plan": camera east, Lee's thin blue line east of the crossroads, Lee's banner; "or fight on Hooker's ground":
//   the red corps pulse; "another Union force": a red box at the east edge, "Fredericksburg": label + a red arrow west behind Lee; "In other
//   words": focus on the blue line, a red arrow from the crossroads; "outnumbered": caption; "caught between": both red arrows again, the blue
//   boxes pulse. Last frame (1680,1030 x1.15) = m2b's frame 0.
{
const P = "m2-1";
const W_ = { y1863: 0.9, hook: 2.95, flank: 4.6, chanc: 7.2, wild: 10.3, plan: 11.85, lee: 12.8, fight: 14.36, hground: 15.0, another: 16.15,
  fred: 18.05, ow: 19.99, outn: 21.0, caught: 23.25, two: 24.3 };
const _ph = [at(P, "eighteen sixty-three"), at(P, "Joseph Hooker"), at(P, "around Lee's flank"), at(P, "Chancellorsville"), at(P, "the Wilderness"),
  at(P, "His plan"), at(P, "make Lee retreat"), at(P, "or fight on Hooker's ground"), at(P, "another Union force"), at(P, "Fredericksburg"),
  at(P, "In other words"), at(P, "outnumbered"), at(P, "caught between"), at(P, "two Union forces")];   // the phrases (checked to exist)
const T_1863 = Math.max(_ph[0], W_.y1863), T_HOOK = _ph[1], T_FLANK = _ph[2], T_CHANC = _ph[3], T_WILD = _ph[4], T_PLAN = Math.max(_ph[5], W_.plan),
  T_LEE = _ph[6], T_FIGHT = Math.max(_ph[7], W_.fight), T_ANOTHER = Math.max(_ph[8], W_.another), T_FRED = _ph[9], T_OW = Math.max(_ph[10], W_.ow),
  T_OUTN = _ph[11], T_CAUGHT = Math.max(_ph[12], W_.caught), T_TWO = _ph[13];
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const _CK = [[0, 1300, 700, 0.95], [T_HOOK, 1300, 705, 0.95], [T_CHANC + 1.6, 1300, 900, 1.3, "power2.inOut"], [T_WILD + 0.4, 1290, 880, 1.32],
  [T_PLAN + 1.8, 1690, 1020, 1.12, "power2.inOut"], [T_FRED, 1695, 1024, 1.12], [T_OW + 0.4, 1680, 1030, 1.15, "sine.inOut"], [END, 1680, 1030, 1.15]];
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const ROAD = (id) => GD.bake.roads.find((r) => r.id === id).paths[0];
const NEAR = (pts, p) => pts.reduce((b, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(pts[b][0] - p[0], pts[b][1] - p[1]) ? i : b), 0);
const SEG = (id, a, b, every = 6) => { const R = ROAD(id), i = NEAR(R, a), j = NEAR(R, b), S = i <= j ? R.slice(i, j + 1) : R.slice(j, i + 1).reverse();
  return S.filter((q, k) => k % every === 0 || k === S.length - 1); };
// ---------------------------------------------------------------------------------------------------------------------------------
// title card (alone on the opening words), plaque
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE GUNS</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_HOOK - 0.1 });
BW.date("SPRING 1863", T_1863 + 0.05); SFX("tick", T_1863 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// "General Joseph Hooker took his Union army around Lee's flank, to a crossroads called Chancellorsville": the corps come over the fords and
// down the turnpike from the west (they crossed upstream), and close on the crossroads
const FIN = { x1: [930, 864], x2: [1012, 862], v: [1318, 862], ii: [1480, 962], xii: [1322, 1042], iii: [1196, 1056] };
const ROUTES = {
  x1: [...SEG("turnpike", [330, 705], [905, 880]), FIN.x1],
  x2: [...SEG("turnpike", [250, 690], [990, 890]), FIN.x2],
  v: [...SEG("elys", [810, 230], [1330, 880]), FIN.v],
  ii: [...SEG("usford", [1690, 515], [1360, 822]), [1420, 900], FIN.ii],
  xii: [...SEG("usford", [1650, 545], [1360, 822]), [1352, 900], [1350, 990], FIN.xii],
  iii: [...SEG("usford", [1610, 575], [1360, 822]), [1340, 880], [1300, 960], [1240, 1010], FIN.iii] };
const START = { x1: 0.10, x2: 0.0, v: 0.25, ii: 0.15, xii: 0.55, iii: 0.95 };
Object.entries(ROUTES).forEach(([id, pts]) => { UNIT(id, "british", pts[0], "infantry", { ech: "XXX", t: T_HOOK + START[id] });
  march(id, pts, T_HOOK + 0.55 + START[id], T_CHANC + 1.3 - T_HOOK + (id === "iii" ? 0.6 : 0), { trail: true, dustSize: 22, dustOp: 0.45, n: 40 }); });
const HK = BANNER("hooker", "Joseph Hooker", "gb", "ii", T_HOOK + 0.05, { side: "ne" });
PLACE_LABEL("Chancellorsville", [1386, 948], T_CHANC + 0.05, { dx: 0, dy: 26, size: 28 });
focus([1386, 948], 70, T_CHANC + 0.1, T_CHANC + 2.4);
PLACE_LABEL("The Wilderness", [1150, 760], T_WILD + 0.05, { dx: 0, dy: 0, size: 30 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "His plan was to make Lee retreat": Lee's thin blue line east of the crossroads (facing west), Lee's banner
const LB = { l1: [1548, 1132], l2: [1624, 1110], l3: [1702, 1102], l4: [1780, 1112], l5: [1664, 1180] };
Object.entries(LB).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_PLAN + 0.2 + i * 0.12 }));
const LEE = BANNER("lee", "Robert E. Lee", "sc", "l2", T_LEE + 0.05, { side: "up" });
// full r2 B2: "make Lee retreat": Hooker's push, a short red arrow from his corps down onto Lee's left (west of Lee's banner; stops ~45 px short)
arw({ pts: [[1478, 986], [1500, 1040], [1522, 1092]], side: "rome", t: at(P, "make Lee retreat") + 0.15, dur: 1.0, width: AW(1.05, 9) });
// "or fight on Hooker's ground": the red corps around the crossroads pulse (they dig in where they stand)
["ii", "xii", "iii", "v"].forEach((id, i) => PULSE(BLK(id), T_FIGHT + 0.1 + i * 0.08, 1.15));
PULSE(HK.firstElementChild, T_FIGHT + 0.3, 1.12);
// "with another Union force behind Lee at Fredericksburg": a red box at the east edge (Sedgwick), the label, a red arrow west behind Lee
// full r2 B2: on the exact phrase; it rides in from the east edge (dust) and pulses on arrival, so the beat reads
const T_SD = at(P, "another Union force behind Lee at Fredericksburg");
UNIT("sd", "british", [2515, 1088], "infantry", { ech: "XXX", t: T_SD + 0.05 });
march("sd", [[2515, 1088], [2478, 1090], [2440, 1092]], T_SD + 0.15, 1.3, { trail: false, dustSize: 20, dustOp: 0.45 });
PULSE(BLK("sd"), T_SD + 1.5, 1.18);
PLACE_LABEL("Fredericksburg &#9654;", [2440, 1092], T_FRED + 0.05, { dx: -120, dy: 36, size: 28 });
arw({ pts: [[2405, 1098], [2200, 1112], [2020, 1118], [1860, 1120]], side: "rome", t: T_FRED + 0.2, dur: 1.4, width: AW(1.05, 9) });
// "In other words": focus on the thin blue line, a red arrow from the crossroads; "outnumbered more than two to one": caption
focus([1664, 1128], 150, T_OW + 0.05, T_CAUGHT);
arw({ pts: [[1440, 990], [1480, 1060], [1500, 1110]], side: "rome", t: T_OW + 0.25, dur: 1.0, width: AW(1.05, 9) });
B.caption("OUTNUMBERED MORE THAN 2 TO 1", T_OUTN + 0.1, T_CAUGHT + 0.2);
// "and caught between two Union forces": both red arrows again (both sides), the blue boxes pulse
arw({ pts: [[2405, 1098], [2120, 1114], [1860, 1124]], side: "rome", t: T_CAUGHT + 0.1, dur: 0.9, width: AW(1.05, 9) });
arw({ pts: [[1440, 990], [1480, 1060], [1500, 1110]], side: "rome", t: T_CAUGHT + 0.1, dur: 0.7, width: AW(1.05, 9) });
Object.keys(LB).forEach((id, i) => PULSE(BLK(id), T_TWO + 0.1 + i * 0.07, 1.15));
PULSE(BLK("sd"), T_TWO + 0.2, 1.15);
// THE ARMIES (after both sides are on the map); stays to the cut (m2b opens with it up)
BW.legend(T_PLAN + 0.9, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }]);
if (GD.var.audit) LABEL_AUDIT([3, 6, 9, 12, 16, 20, 24], { show: true });
camera(_camH(_CK));
}
