// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later; flash-sync camera holds.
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
// M1C (m1-4, m1-5), John Buford #28, MOVE 1 THE WARNING: the note's way up the chain; Pope attacks Jackson all day; Longstreet already in place.
// Style W borrow look (lock v2 = r22), content only. Build (from buford/): python3 kit/build_scene.py m1c manassas m1-4 m1-5 --borrow
// Map `manassas` (z13). Union BLUE ("allies", "us"), Confederates RED ("british", "gb") = SWAPPED from Longstreet #22 (its m1a coordinates).
// FACTS (FACTS_A 12): Buford -> Ricketts -> McDowell (on the road toward Dawkins Branch); McDowell showed it to Porter and held it; Pope saw it only
//   about 7 pm (NOT "Pope ignored it"); Longstreet in place on Jackson's right across the turnpike before noon, hidden in the woods.
// manassas px: the unfinished railroad = GD.bake.rails "unfinished" (Jackson's line); Pope at Buck Hill (NE, by the Stone House); Dawkins Branch
//   1683,996 (Porter + McDowell); Longstreet's slots (Longstreet #22 m1a) 1545,822 / 1597,806 / 1590,856 / 1596,905 / 1604,952.
// Voice (voice.wav silences; scene s): m1-4 "The note went to the nearest general," 0.03-1.82 ("the nearest general" ~0.9) | "then on to Irvin
//   McDowell." 2.00-3.71 ("Irvin McDowell" ~2.7) | pause | "McDowell showed it to Fitz John Porter," 4.33-6.68 ("Fitz John Porter" ~5.6) | "and then
//   held on to it." 6.91-8.12 | pause 8.12-8.79 | "All day long," 8.79-9.69 | "Pope kept attacking Jackson." 9.99-11.62 | pause 11.62-12.17 (RED
//   VOLLEY 11.66) | "He only saw Buford's warning at about seven that evening." 12.17-15.50 ("seven that evening" ~14.5) | pause 15.50-16.24 (BLUE
//   VOLLEY 15.54) || m1-5 (from 16.24) "By then, Longstreet's men had been in place on his flank since about noon," 16.28-20.29 ("Longstreet's men"
//   ~16.9, "since about noon" ~19.4) | "hidden in the woods," 20.80-21.80 | "across the turnpike." 22.11-23.13 | to 23.94.
// Beats: frame 0 = m1b's end: the courier mark on the Manassas-Gainesville road, Longstreet's column on the turnpike (it marches on into its slots on
//   Jackson's right and dims there by ~5 s: in the woods); "the nearest general": the courier reaches a blue box east of Gainesville, tag RICKETTS;
//   "Irvin McDowell": it rides on to McDowell's banner (blue) by Dawkins Branch; "Fitz John Porter": Porter's banner beside him; "held on to it": a
//   small parchment note by McDowell, the courier mark halts and greys, the note greys; "All day long, Pope kept attacking Jackson": camera north,
//   Pope's banner at Buck Hill, a blue wave marches at Jackson's red line on the unfinished railroad (banner Jackson), RED VOLLEY from the grade
//   (auto-aim), the wave hit; "seven that evening": the grey note travels from McDowell to Pope's banner, the watch 7:00; BLUE VOLLEY; m1-5
//   "Longstreet's men": his banner on the dimmed line; "since about noon": the focus light on it; "hidden in the woods": the line dims further;
//   "the turnpike": label. ONE smoke preset (musket.day).
{
const P4 = "m1-4", P5 = "m1-5";
const _p = [at(P4, "the nearest general"), at(P4, "Irvin McDowell"), at(P4, "But instead"), at(P4, "held on to it"), at(P4, "All day long"),
  at(P4, "Pope kept attacking Jackson"), at(P4, "seven that evening"), at(P5, "Longstreet's men"), at(P5, "since about noon"), at(P5, "hidden in the woods"),
  at(P5, "across the turnpike")];
// full r1: m1-4 re-voiced "But instead, McDowell showed it to Fitz John Porter, and held on to it." (film: "But instead" 187.44, "Fitz John Porter"
//   189.40, "held on to it" 190.94; scene s = film s - 183.46); the rest of the paragraph keeps its times
// full r2 (critic B #2a): re-voiced "But instead of sending it on to Pope, McDowell held on to it." (film: "But instead" 187.34, "Pope" 188.70,
//   "McDowell" 189.54, "held on to it" 190.02-191.00, "All day long" 192.08). Porter is no longer named: his banner + box are gone. topo = "Pope"
//   (the gold road to Pope reaches its stop there), mcd2 = the second "McDowell" (the halt pulse), cam = the camera's arrival at Dawkins Branch.
const W_ = { near: 0.9, mcd: 2.7, inst: 3.88, topo: 5.24, mcd2: 6.08, cam: 5.94, held: 6.56, day: 8.79, pope: 10.0, att: 10.9, saw: 12.17, seven: 14.5, lm: 16.9, noon: 19.4, hid: 20.8, pike: 22.4 };
const V1 = 11.66, V2 = 15.54;
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.2 });
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.4 }, o.until); return id; };
const PL = (P) => { const C = [0]; for (let i = 1; i < P.length; i++) C.push(C[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const at_ = (d) => { d = Math.max(0, Math.min(C[C.length - 1], d)); let i = 1; while (i < C.length - 1 && C[i] < d) i++; const f = (d - C[i - 1]) / Math.max(1e-6, C[i] - C[i - 1]);
    return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; };
  return { at: at_, sub: (d0, d1, step = 10) => { const n = Math.max(2, Math.ceil(Math.abs(d1 - d0) / step)); return Array.from({ length: n + 1 }, (_, k) => at_(d0 + (d1 - d0) * k / n)); }, len: C[C.length - 1] }; };
const onLine = (path, d, off = 0) => { let acc = 0; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (acc + L >= d || i === path.length - 1) { const q = Math.min(1, (d - acc) / L), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * L * q - uy * off, a[1] + uy * L * q + ux * off]; } acc += L; } };
const PULSE = (el, t, k = 1.18) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const DUST = { dustSize: 14, dustOp: 0.4, trail: false };
const GRADE = ((p) => (p[0][0] < p[p.length - 1][0] ? p.slice().reverse() : p))(GD.bake.rails.find((r) => r.id === "unfinished").path);   // Sudley (NE) end first
// = m1b's road (the column's end positions) and the courier's road
const ROAD = PL([[690, 700], [740, 708], [800, 712], [860, 715], [900, 716], [934, 716], [967, 717], [997, 720], [1028, 723], [1053, 727], [1081, 742], [1110, 758], [1139, 778], [1167, 794], [1193, 809], [1217, 824], [1239, 844], [1259, 868], [1276, 894], [1278, 900], [1303, 892], [1333, 882], [1361, 873], [1390, 863], [1418, 853], [1448, 841], [1482, 831], [1516, 821], [1546, 810]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the courier's ride (Gainesville road .. Dawkins Branch), then north over Jackson's line + Pope, the whole field for the note's last leg
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [1530, 930, 2.4], CM = [1650, 960, 2.45], CJ = [1680, 760, 2.1], CW = [1690, 810, 1.85], CL = [1610, 860, 2.2];
// VOLLEY FRONT (Longstreet m1a)
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(22, Math.round(18 * L * s / 320))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
camera(_camH([[0, ...C0], [W_.mcd - 0.4, 1560, 910, 2.45, "sine.inOut"], [W_.cam, ...CM, "power2.inOut"], [W_.day - 0.2, CM[0], CM[1] - 6, 2.5, "sine.inOut"],
  [W_.att, ...CJ, "power2.inOut"], [W_.saw, CJ[0], CJ[1] + 6, 2.08, "sine.inOut"], [W_.seven - 0.6, ...CW, "power2.inOut"], [16.4, CW[0], CW[1], 1.87, "sine.inOut"],
  [W_.noon - 0.4, ...CL, "power2.inOut"], [END, CL[0] - 4, CL[1], 2.25, "sine.inOut"]]));
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque, THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("29 AUGUST 1862", 0, null, false); NOW0(PQ); }
BW.time(W_.seven + 0.05, { hands: "19:00", header: "29 AUGUST 1862" }); SFX("tick", W_.seven + 0.15);
BW.legend(0.4, END + 1, [{ name: "Union", sub: "Pope's army", color: "#2c57b7" }, { name: "Confederates", sub: "Jackson and Longstreet", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m1b's end: Longstreet's column on the turnpike marches on into its slots on Jackson's right and dims there (in the woods)
// ---------------------------------------------------------------------------------------------------------------------------------
const COL = ["c0", "c1", "c2", "c3", "c4", "c5"], GAP = 46, DB = 790;
const SLOT = { c0: [1604, 952], c1: [1596, 905], c2: [1590, 856], c3: [1555, 880], c4: [1597, 806], c5: [1545, 822] };
COL.forEach((id, i) => { const p0 = ROAD.at(DB - GAP * i); UNIT(id, "british", p0, "infantry", { ech: "X" });
  march(id, [...ROAD.sub(DB - GAP * i, Math.min(ROAD.len, DB - GAP * i + 60), 10).slice(0, -1), SLOT[id]], 0.05, 4.2 + 0.15 * i, DUST); });
const HIDE = "brightness(.62) saturate(.55) opacity(.6)", HIDE2 = "brightness(.5) saturate(.45) opacity(.45)";
COL.forEach((id, i) => tl.to(B.units[id].el.querySelector(".blk"), { filter: HIDE, duration: 0.6 }, 4.4 + 0.1 * i));
// ---------------------------------------------------------------------------------------------------------------------------------
// the chain: courier (m1b) -> RICKETTS -> McDowell (+ Porter), where it stops
// ---------------------------------------------------------------------------------------------------------------------------------
const CR0 = [1478, 890], RK = [1548, 1010], MCD = [1732, 958], POPE0 = [1846, 708];   // POPE0 = POPE (below)   // Ricketts S of Longstreet's slots (never among them)
UNIT("cr", "allies", CR0, "cavalry", { ech: "" }); gsap.set(B.units.cr.el.querySelector(".blk"), { scale: 0.6, transformOrigin: "50% 50%" });
UNIT("rk", "allies", RK, "infantry", { ech: "XX", name: "RICKETTS", nameAt: W_.near + 0.05 });
{ const tg = B.units.rk.el.querySelector(".tag"); if (tg) tg.style.fontSize = (parseFloat(tg.style.fontSize) * 1.4).toFixed(1) + "px"; }   // full r1 (critic B #8): phone size
UNIT("mcd", "allies", MCD, "infantry", { ech: "XXX" });
march("cr", [CR0, [1490, 940], [1515, 990], [RK[0] - 20, RK[1] - 4]], 0.1, W_.near + 0.6, { dustSize: 8, dustOp: 0.45, trail: false });
march("cr", [[RK[0] - 20, RK[1] - 4], [1590, 1004], [1640, 992], [1690, 972], [MCD[0] - 20, MCD[1] + 2]], W_.near + 1.0, W_.mcd + 0.9 - W_.near - 1.0, { dustSize: 8, dustOp: 0.45, trail: false });
SFX("hit", W_.near + 0.7);
BANNER("mcdowell", "Irvin McDowell", "us", "mcd", W_.mcd + 0.05, { side: "ne", until: W_.saw + 2.6 }); SFX("hit", W_.mcd + 0.1);
// "held on to it": a small parchment note by McDowell; the courier halts and greys, the note greys
const NOTE = document.createElementNS(NSs, "g");
NOTE.innerHTML = `<rect x="-9" y="-6.5" width="18" height="13" rx="0.8" fill="#e8dcb8" stroke="#4e4532" stroke-width="0.9"/><path d="M-6 -3 H6 M-6 0 H6 M-6 3 H3" stroke="#5a4a30" stroke-width="0.8"/>`;
OVL.appendChild(NOTE); const NP0 = [MCD[0] - 2, MCD[1] - 26];
gsap.set(NOTE, { attr: { transform: `translate(${NP0[0]} ${NP0[1]})` }, opacity: 0 });
tl.to(NOTE, { opacity: 1, duration: 0.3 }, W_.mcd + 0.6);
tl.to(NOTE.querySelector("rect"), { attr: { fill: "#a9a59b" }, duration: 0.6 }, W_.held + 0.2);
tl.fromTo(B.units.cr.el.querySelector(".blk"), { filter: "grayscale(0) brightness(1)" }, { filter: "grayscale(1) brightness(.75)", duration: 0.6, immediateRender: false }, W_.held + 0.2);   // full r3 (critic B): no 1-frame black
SFX("tick", W_.held + 0.25);
// full r1 (critic B #5, STYLE_LOCK 1d "But... instead"): "But instead": the note's road on to Pope (NE, off frame) starts to draw in gold and stops
//   short (it fades), the note gives a halt pulse: it is NOT going on up the chain
// full r2: the road draws on "of sending it on to Pope" (reaches its stop on "Pope"), fades; the halt pulse on "McDowell held on to it"
// full r3 (critic A #1): the road no longer spears the portrait: east from the note, clear of the banner, then north to the frame edge toward Pope
{ const A = [NP0[0] + 10, NP0[1] + 2], g = document.createElementNS(NSs, "g"), d = `M${A[0]} ${A[1]} C1790 ${A[1] + 4} 1818 ${A[1] - 4} 1832 900 S1868 800 1888 745`;
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.7)" stroke-width="3.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e8c463" stroke-width="1.6" stroke-linecap="round"/>`;
  OVL.appendChild(g); const ps = [...g.querySelectorAll("path")], L = ps[0].getTotalLength(); gsap.set(ps, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } }); gsap.set(g, { opacity: 0 });
  tl.to(g, { opacity: 1, duration: 0.12 }, W_.inst + 0.45); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: W_.topo - W_.inst - 0.45, ease: "sine.inOut" }, W_.inst + 0.45);
  tl.to(g, { opacity: 0, duration: 0.4 }, W_.mcd2 - 0.3);
  tl.fromTo([...NOTE.children], { scale: 1 }, { scale: 1.35, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", svgOrigin: "0 0", immediateRender: false }, W_.mcd2 + 0.05); }
// ---------------------------------------------------------------------------------------------------------------------------------
// "All day long, Pope kept attacking Jackson": Jackson's red line on the grade, a blue wave at it, Pope at Buck Hill
// ---------------------------------------------------------------------------------------------------------------------------------
const JD = [30, 100, 170, 240], JIDS = ["j1", "j2", "j3", "j4"];
JD.forEach((d, i) => UNIT(JIDS[i], "british", onLine(GRADE, d, 13), "infantry", { ech: "XX" }));
BANNER("jackson", "Stonewall Jackson", "gb", "j3", W_.att + 0.05, { side: "west", until: END + 1 });
const POPE = POPE0;
UNITF("pp", "allies", POPE, "infantry", { ech: "XXX", t: W_.day + 0.1 });
BANNER("pope", "John Pope", "us", "pp", W_.pope + 0.05, { side: "ne", until: END + 1 }); SFX("hit", W_.pope + 0.1);
const AW1 = [[85, "a1"], [155, "a2"], [225, "a3"]], WEND = {};
AW1.forEach(([d, id], i) => { const p0 = onLine(GRADE, d, -118), p1 = onLine(GRADE, d, -42); WEND[id] = p1;
  UNITF(id, "allies", p0, "infantry", { ech: "X", t: W_.day + 0.1 + 0.12 * i }); march(id, [p0, p1], W_.day + 0.4 + 0.15 * i, V1 - 0.35 - W_.day - 0.4 - 0.15 * i, DUST); });
const JB = (ids) => ids.map((id) => onLine(GRADE, JD[JIDS.indexOf(id)], 13));
VFRONT(JB(["j1", "j2", "j3", "j4"]), onLine(GRADE, 155, -42), V1, { seed: 141, shake: ["a1", "a2", "a3"] });
AW1.forEach(([d, id], i) => BW.hit(id, V1 + 0.35 + 0.08 * i, { from: onLine(GRADE, d, 13), at: WEND[id], loss: 0.12, marks: 2, until: END }));
VFRONT(AW1.map(([, id]) => WEND[id]), onLine(GRADE, 155, 13), V2, { seed: 266, shake: ["j2", "j3"] });
// "seven that evening": the grey note travels from McDowell to Pope's banner, where it lights up (too late)
tl.to(NOTE, { attr: { transform: `translate(${POPE[0] - 30} ${POPE[1] + 20})` }, duration: W_.seven - W_.saw - 0.1, ease: "sine.inOut" }, W_.saw + 0.05);
tl.to(NOTE.querySelector("rect"), { attr: { fill: "#f3e3b0" }, duration: 0.3 }, W_.seven);
tl.to(NOTE, { opacity: 0, duration: 0.5 }, W_.lm);
tl.to(B.units.cr.el, { autoAlpha: 0, duration: 0.5 }, W_.saw + 0.3);
// ---------------------------------------------------------------------------------------------------------------------------------
// m1-5: "Longstreet's men": his banner on the dimmed line; "since about noon": the focus light; "hidden in the woods": dimmer; "the turnpike": label
// ---------------------------------------------------------------------------------------------------------------------------------
BANNER("longstreet", "James Longstreet", "gb", "c3", W_.lm + 0.05, { side: "west", until: END + 1 }); SFX("hit", W_.lm + 0.1);
focus([1585, 878], 92, W_.noon + 0.05, END + 1);
COL.forEach((id, i) => tl.to(B.units[id].el.querySelector(".blk"), { filter: HIDE2, duration: 0.6 }, W_.hid + 0.1 + 0.06 * i));
PLACE_LABEL("Turnpike", [1486, 846], W_.pike, { size: 24, dy: 0 });
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~2.1 / 1.85); wind north-west
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 2.0, wind: [30, -30] }) });
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
