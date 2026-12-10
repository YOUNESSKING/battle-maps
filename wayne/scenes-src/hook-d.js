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
// HOOK-D (hook-3b), Anthony Wayne #24. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-d stony hook-3b hook-3b --borrow
// Model: scenes-src-custer-ref/hook-d.js. Map `stony` (z15) CLOSE look, NIGHT. Camera scale 3.1 (frame 0 = hook-c's end) -> 2.6 -> 3.4. 14.28 s.
// Voice (voice.wav, scene s = film s - 37.17): "In the centre," 0.03-0.67 | "a small party opened fire on purpose," 0.83-3.46 | pause 3.46-3.84 |
//   "to draw every British eye." 3.84-5.25 | pause 5.25-6.07 | "The real attack came in silence," 6.07-6.9 | "from both ends," 7.09-~8.6 |
//   "with the bayonet." ~8.8-9.99 | pause 9.99-10.7 | "And at the head of the southern column" 10.7-12.43 | "waded a general." 12.58-13.4 | silence.
// Beats: frame 0 = hook-c's LAST frame (camera 1600,762 x3.1; the works, the pickets p0 / p1 in the outer works, the southern column in the
//   south marsh, the northern column by the north cove, the centre party on the causeway road; the cannon cloud is not carried over).
//   "In the centre": the camera widens onto the neck; a second box joins the centre party and both march up the causeway road to the outer
//   abatis (halted >= 0.4 s before the volley); VOLLEY 1 = the centre party (Murfree's small feint, two boxes, 13 shots spread along its short
//   front, auto-aimed at the pickets) in the pause 3.46-3.84; "to draw every British eye": the pickets and the works turn west (a nudge toward
//   the causeway); VOLLEY 2 = the British answer from the outer works down at the causeway, in the pause 5.25-6.07; "The real attack came in
//   silence": both columns move round both ends (march + dust, NO flashes), the stamp IN SILENCE on its words; "with the bayonet": the
//   columns lunge on toward the works; "at the head of the southern column": the camera pushes onto its lead box; "a general": the "?" banner
//   on it (no name until hook-b). ONE smoke preset (musket.night).
{
const H = "hook-3b";
const _p = [at(H, "In the centre"), at(H, "opened fire on purpose"), at(H, "to draw every British eye"), at(H, "The real attack came in silence"),
  at(H, "from both ends"), at(H, "with the bayonet"), at(H, "And at the head of the southern column"), at(H, "waded a general")];
const T_SIL = Math.max(at(H, "in silence"), 6.45), T_BAY = Math.max(at(H, "with the bayonet"), 8.75), T_HEAD = 10.7, T_GEN = 13.05;
const V1 = 3.5, V2 = 5.3;                                // volley onsets, in the voice pauses 3.46-3.84 and 5.25-6.07 (volley 1 span 0.16: last shot frame 3.733 = film 40.90, before "to draw" 3.84; critic B fix 1)
LIVING({ clouds: 0.1, light: "night" });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-c's end state (stony px)
// ---------------------------------------------------------------------------------------------------------------------------------
const ABATIS = (pts) => { const g = document.createElementNS(NSs, "g"); let d = "M" + pts.map((q) => q.join(" ")).join(" L"), sp = "";
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 6.8));
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, s = k % 2 ? 4.4 : 6;
      sp += `M${x.toFixed(1)} ${y.toFixed(1)} L${(x - s).toFixed(1)} ${(y - s * 0.45).toFixed(1)} M${x.toFixed(1)} ${y.toFixed(1)} L${(x - s).toFixed(1)} ${(y + s * 0.45).toFixed(1)} `; } }
  g.innerHTML = `<path d="${d}" fill="none" stroke="#2a2114" stroke-width="1.04" stroke-linecap="round" stroke-linejoin="round"/><path d="${sp}" fill="none" stroke="#3b2e1b" stroke-width="0.72" stroke-linecap="round"/>`;
  g.style.opacity = 0.9; OVL.appendChild(g); return g; };
ABATIS([[1566, 636], [1560, 668], [1561, 702], [1565, 736], [1572, 764]]); ABATIS([[1618, 646], [1613, 676], [1615, 708], [1622, 738], [1630, 754]]);
// THE WORKS (pilot critic A F5; the same outline in hook-a/-b/-c/-d, m1c/d/e): the British upper works on the Stony Point summit as an earthwork
//   outline in the r22 Fort Motte ink style (ditch + parapet, a thin side-coloured rim inside; REDOUBT_TAKEN flips the rim blue), round the
//   batteries, east of the inner abatis (stony px; PLACE stony_fort 1662,706). o.tf / o.k: map transform + width scale (hook-a's inset), o.draw: ink draw-on
const FORT_PTS = [[1634, 656], [1648, 664], [1660, 667], [1672, 665], [1684, 669], [1696, 675], [1708, 684], [1718, 693], [1728, 703], [1733, 712], [1728, 721], [1708, 725], [1696, 732], [1684, 737], [1672, 739], [1660, 743], [1648, 747], [1636, 750], [1632, 704]];   // the stony land mask eroded ~5 px (the knob east of the inner abatis)
const FORT = (t = 0, o = {}) => { const tf = o.tf || ((x, y) => [x, y]), k = o.k || 1, n = FORT_PTS.length;
  const c = FORT_PTS.reduce((a, q) => [a[0] + q[0] / n, a[1] + q[1] / n], [0, 0]);
  const ring = (d) => "M" + FORT_PTS.map(([x, y]) => { const dx = x - c[0], dy = y - c[1], L = Math.hypot(dx, dy); return tf(x + dx / L * d, y + dy / L * d).map((v) => v.toFixed(2)).join(" "); }).join(" L") + " Z";
  const col = SIDECOL("british", t), g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "rd-svg");
  g.innerHTML = `<path d="${ring(0)}" fill="rgba(186,164,110,.18)" stroke="none"/>
    <path class="fw" pathLength="100" d="${ring(3.6)}" fill="none" stroke="#2c2412" stroke-width="${(1.3 * k).toFixed(3)}" stroke-linejoin="round" opacity=".85"/>
    <path class="fw" pathLength="100" d="${ring(0)}" fill="none" stroke="#5e4a26" stroke-width="${(2.2 * k).toFixed(3)}" stroke-linejoin="round"/>
    <path class="fw" pathLength="100" d="${ring(0)}" fill="none" stroke="#b39a62" stroke-width="${(1.1 * k).toFixed(3)}" stroke-linejoin="round" transform="translate(0,${(-0.6 * k).toFixed(3)})"/>
    <path class="rd-edge fw" pathLength="100" d="${ring(-2.0)}" fill="${col}" fill-opacity="0" stroke="${col}" stroke-width="${(0.75 * k).toFixed(3)}" stroke-linejoin="round" opacity=".9"/>`;
  OVL.appendChild(g);
  if (t > 0) { gsap.set(g, { opacity: 0 }); tl.to(g, { opacity: 1, duration: 0.25 }, t);
    if (o.draw) { const ps = g.querySelectorAll(".fw"); gsap.set(ps, { strokeDasharray: "100 101", strokeDashoffset: 100 }); tl.to(ps, { strokeDashoffset: 0, duration: o.draw, ease: "power1.inOut", immediateRender: false }, t); } }
  if (o.until != null) tl.set(g, { opacity: 0 }, o.until);
  return g; };
const WORKS = FORT(0);   // = hook-c
const RW = { r0: [1662, 690], r1: [1700, 712], r2: [1640, 730], p0: [1588, 700], p1: [1592, 738] };
Object.entries(RW).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
Object.entries({ g0: [1646, 672], g1: [1688, 742], g2: [1716, 686] }).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
SIDEFLAG("gb", "r0", 0);   // the British pole flag on the works (= hook-a / hook-c; critic A F8)
const SE = [[1568, 776], [1542, 774], [1516, 772]], NC = [[1478, 640], [1450, 628]], CP = [1430, 730];
SE.forEach((p, i) => UNIT("s" + i, "allies", p, "infantry", { ech: "" }));
NC.forEach((p, i) => UNIT("n" + i, "allies", p, "infantry", { ech: "" }));
UNIT("c0", "allies", CP, "infantry", { ech: "" });
// ---------------------------------------------------------------------------------------------------------------------------------
// "In the centre, a small party opened fire on purpose": the centre party (two boxes) up the causeway road to the outer abatis, then VOLLEY 1
// ---------------------------------------------------------------------------------------------------------------------------------
const CF = [[1540, 712], [1542, 744]];                     // halted ~45 px west of the pickets (muzzles ~22 px ahead = ~60-75 screen px off them)
UNIT("c1", "allies", [1414, 744], "infantry", { ech: "", t: 0.25 });
const DUST = { dustSize: 22, dustOp: 0.4, trail: false };
march("c0", [CP, [1490, 724], CF[0]], 0.35, 2.6, DUST);
march("c1", [[1414, 744], [1480, 740], CF[1]], 0.5, 2.5, DUST);              // ends 3.0 (>= 0.4 s before V1)
BW.musketVolley([[CF[0][0] + 20, CF[0][1] - 4], [CF[0][0] + 22, CF[0][1] + 10], [CF[1][0] + 20, CF[1][1] - 6], [CF[1][0] + 22, CF[1][1] + 8]], V1, 0.16, 13, { seed: 11, shake: ["p0", "p1"] });
// "to draw every British eye": the pickets and the works shift a little west, toward the noise (halted >= 0.4 s before V2)
[["p0", [1582, 704]], ["p1", [1584, 740]], ["r2", [1632, 732]], ["r0", [1654, 694]]].forEach(([id, q], i) => B.move(id, 4.0 + 0.08 * i, 0.7, ...q));
// VOLLEY 2: the British answer from the outer works, down at the causeway
BW.musketVolley([[1566, 700], [1568, 712], [1570, 734], [1570, 746]], V2, 0.3, 12, { seed: 23, shake: ["c0", "c1"] });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The real attack came in silence, from both ends, with the bayonet": both columns round both ends (dust, no flashes)
// ---------------------------------------------------------------------------------------------------------------------------------
const TS = 6.15, DUSTC = { dust: false, trail: false };   // wading the coves: no dust off water (critic A F4), water rings instead
const SM = [[1600, 774], [1574, 774], [1548, 774]], NM = [[1532, 632], [1506, 624]];
SE.forEach((p, i) => march("s" + i, [p, SM[i]], TS + 0.08 * i, T_BAY - TS - 0.2, DUSTC));
NC.forEach((p, i) => march("n" + i, [p, NM[i]], TS + 0.1 + 0.08 * i, T_BAY - TS - 0.2, DUSTC));
const SL = [[1622, 764], [1598, 776], [1572, 776]], NL = [[1578, 640], [1552, 632]];   // the lunge (stops short of the works: the storm itself is move 1)
SM.forEach((p, i) => march("s" + i, [p, SL[i]], T_BAY + 0.05 + 0.08 * i, 1.4, DUSTC));
NM.forEach((p, i) => march("n" + i, [p, NL[i]], T_BAY + 0.1 + 0.08 * i, 1.4, DUSTC));
// water rings round each wading box while it is in a cove (south cove x 1447-1602, north cove x 1437-1572), one every ~0.45 s
{ const COVE = (q, south) => south ? q[0] < 1602 && q[1] > 738 : q[0] < 1572 && q[1] < 698;
  const RING = (q, t) => { const e = document.createElementNS(NSs, "ellipse");
    Object.entries({ cx: q[0].toFixed(1), cy: (q[1] + 4).toFixed(1), rx: 3, ry: 1.3, fill: "none", stroke: "#cfe0e8", "stroke-width": 0.6, opacity: 0 }).forEach(([k, v]) => e.setAttribute(k, v));
    OVL.insertBefore(e, OVL.firstChild);
    tl.fromTo(e, { attr: { rx: 3, ry: 1.3 }, opacity: 0.55 }, { attr: { rx: 13, ry: 5 }, opacity: 0, duration: 1.3, ease: "sine.out", immediateRender: false }, t); tl.set(e, { opacity: 0 }, 0); };
  const POS = (a, b, c, t0, d0, t1, d1, t) => { if (t < t0) return a; if (t < t0 + d0) { const u = (t - t0) / d0; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
    if (t < t1) return b; const u = Math.min(1, (t - t1) / d1); return [b[0] + (c[0] - b[0]) * u, b[1] + (c[1] - b[1]) * u]; };
  const DW = T_BAY - TS - 0.2;
  SE.forEach((p, i) => { for (let t = 0.2 + 0.13 * i; t < END - 0.4; t += 0.45) { const q = POS(p, SM[i], SL[i], TS + 0.08 * i, DW, T_BAY + 0.05 + 0.08 * i, 1.4, t); if (COVE(q, true)) RING(q, t); } });
  NC.forEach((p, i) => { for (let t = 0.3 + 0.13 * i; t < END - 0.4; t += 0.45) { const q = POS(p, NM[i], NL[i], TS + 0.1 + 0.08 * i, DW, T_BAY + 0.1 + 0.08 * i, 1.4, t); if (COVE(q, false)) RING(q, t); } }); }
const T_SILW = 6.45;   // "in silence" measured onset (scene s; film 43.62): the stamp on its words (critic B fix 3)
wstampL("IN SILENCE", 1500, 812, T_SILW, T_SILW + 2.5, null, 50);
// "a general": the "?" banner at the head of the southern column
BANNER("wayne", "Anthony Wayne", "us", "s0", T_GEN, { myst: END + 60, mystName: "?", side: [-46, 2], pop: 1.4, bright: 1.18 });   // pole on land just west of the lead box s0 (critic A F6), clear of r2 / p1
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: frame 0 = hook-c's held frame; widen onto the neck for the feint (held at both volleys); push onto the head of the southern column
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1600, 762, 3.1], [2.6, 1565, 726, 2.6, "sine.inOut"], [T_SIL, 1568, 724, 2.6, "sine.inOut"], [T_HEAD, 1585, 735, 2.75, "sine.inOut"],
  [T_GEN - 0.2, 1625, 768, 3.4, "sine.inOut"], [END, 1630, 772, 3.45, "sine.inOut"]]));
// plaque + THE ARMIES (full opacity across the cut)
{ const PQ = BW.date("MIDNIGHT 1779", 0, null, false, { month: "1779", day: "Midnight", note: "x" });   // = hook-c's last plaque
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.legend(0, END + 1, [{ name: "Americans", sub: "the light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// fix agent r1 (critic A 9): the carried-over cannon soot read as a dark grey smudge, not hook-c's white billow; the locked engine draws the
//   white cannon cloud only with a cannon shot + the "cannon" preset (one preset per scene: this one is musket.night), so the carry-over is
//   DROPPED: a clean cut at 37.17 s (hook-c's cloud ends with hook-c).
// gun smoke: ONE preset (musket night); K = 1 / the camera scale at the volleys (2.6); the wind direction only (north-east, off the columns)
BW.gl({ mpu: 8, volley: BW.smoke("musket.night", { K: 1 / 2.6, wind: [36, -22] }) });
}
