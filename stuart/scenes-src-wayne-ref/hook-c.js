// HOOK-C (hook-3 only), Anthony Wayne #24. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-c stony hook-3 hook-3 --borrow
// Model: scenes-src-custer-ref/hook-c.js. Map `stony` (z15) CLOSE look (= hook-a's landed look), NIGHT from frame 0. 11.35 s.
// Voice (voice.wav, scene s = film s - 25.82): "But at midnight," 0.04-0.69 | pause 0.69-1.0 | "it looked like the attack would die in the water."
//   1.0-3.27 | pause 3.27-4.02 | "The southern column" 4.02-~5.1 | "had to wade through a flooded marsh," ~5.1-6.98 | pause 6.98-7.38 |
//   "waist-deep and worse," 7.38-8.69 | pause 8.69-9.01 | "straight under the British guns." 9.01-10.35 | 10.35-11.35 silence.
// Beats: frame 0 lifts out of hook-a's dip to black (the rewind): the fort again before the attack, at night (red works, the three gun boxes,
//   the two abatis rows), the southern column (3 blue boxes) at the west end of the south marsh, the northern column by the north cove, the
//   centre party on the causeway road; "midnight": the plaque turns Night -> Midnight (tick); "it looked like the attack would die in the water":
//   the southern column wades into the marsh water (slow march, water rings round each box), the camera pushes onto the marsh;
//   "waist-deep": the stamp WAIST-DEEP (cream on dark) beside the column; ONE British cannon from the works (the gun box on the south face)
//   toward the marsh in the pause after "worse," (8.72), the camera HELD on the gun, its cloud and the column; "straight under the British guns":
//   the column wades on beneath the cloud. ONE smoke preset (cannon). No hero name. hook-d starts on this exact end framing and these units.
{
const H3 = "hook-3";
const _p = [at(H3, "But at midnight"), at(H3, "die in the water"), at(H3, "The southern column"), at(H3, "flooded marsh"), at(H3, "waist-deep"), at(H3, "straight under the British guns")];
const W_ = { mid: 0.3, water: 1.0, south: 4.02, wade: 5.1, marsh: 5.6, waist: 7.38, guns: 9.01 };   // marsh = "flooded marsh" (~5.6, critic B)
const T_SHOT = 8.72;                                     // the pause 8.69-9.01 after "worse,": the cloud lives ~2.6 s on screen
LIVING({ clouds: 0.1, light: "night" });
// ---------------------------------------------------------------------------------------------------------------------------------
// the works + the garrison (= hook-a's stony px), before the attack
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
const WORKS = FORT(0);   // = hook-a after the landing, hook-d, hook-b
Object.entries({ r0: [1662, 690], r1: [1700, 712], r2: [1640, 730], p0: [1588, 700], p1: [1592, 738] }).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
Object.entries({ g0: [1646, 672], g1: [1688, 742], g2: [1716, 686] }).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
SIDEFLAG("gb", "r0", 0);   // the British pole flag on the works (= hook-a; critic A F8)
// the attackers at their start: the southern column (west end of the south marsh), the northern column, the centre party
const SC = [[1440, 770], [1414, 774], [1388, 780]], NC = [[1478, 640], [1450, 628]], CP = [1430, 730];
SC.forEach((p, i) => UNIT("s" + i, "allies", p, "infantry", { ech: "" }));
NC.forEach((p, i) => UNIT("n" + i, "allies", p, "infantry", { ech: "" }));
UNIT("c0", "allies", CP, "infantry", { ech: "" });
// "die in the water": the southern column wades into the marsh water (slow), halted on the frames round the shot, then on under the guns
const SA = [[1490, 770], [1464, 771], [1440, 772]], SB = [[1535, 773], [1509, 771], [1483, 771]], SE = [[1568, 776], [1542, 774], [1516, 772]];
const DUST = { dust: false, trail: false };
SC.forEach((p, i) => march("s" + i, [p, SA[i]], W_.water + 0.2 + 0.1 * i, 3.0, DUST));
SA.forEach((p, i) => march("s" + i, [p, SB[i]], W_.south + 0.3 + 0.1 * i, 3.6, DUST));        // ends <= 8.2 (>= 0.5 s before the shot)
SB.forEach((p, i) => march("s" + i, [p, SE[i]], 9.3 + 0.1 * i, 1.9, DUST));
// water rings round each wading box (thin pale ellipses spreading on the marsh water), one every ~0.45 s while it moves
const POSAT = (legs, t) => { let q = legs[0][1][0]; for (const [t0, [a, b], d] of legs) { if (t < t0) break; const u = Math.min(1, (t - t0) / d); q = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; } return q; };
SC.forEach((p, i) => { const legs = [[W_.water + 0.2 + 0.1 * i, [p, SA[i]], 3.0], [W_.south + 0.3 + 0.1 * i, [SA[i], SB[i]], 3.6], [9.3 + 0.1 * i, [SB[i], SE[i]], 1.9]];
  for (let t = W_.water + 0.3 + 0.13 * i; t < END - 0.4; t += 0.45) { if (t > 8.3 && t < 9.25) continue; const q = POSAT(legs, t), e = document.createElementNS(NSs, "ellipse");
    const big = t >= W_.marsh && t < W_.marsh + 1.3;   // "flooded marsh": bigger, brighter rings for ~1 s (critic B fix 2)
    Object.entries({ cx: q[0].toFixed(1), cy: (q[1] + 4).toFixed(1), rx: 3, ry: 1.3, fill: "none", stroke: big ? "#e4f0f4" : "#cfe0e8", "stroke-width": big ? 1.0 : 0.6, opacity: 0 }).forEach(([k, v]) => e.setAttribute(k, v));
    OVL.insertBefore(e, OVL.firstChild);
    tl.fromTo(e, { attr: { rx: 3, ry: 1.3 }, opacity: big ? 0.9 : 0.55 }, { attr: { rx: big ? 24 : 13, ry: big ? 9 : 5 }, opacity: 0, duration: big ? 1.6 : 1.3, ease: "sine.out", immediateRender: false }, t);
    tl.set(e, { opacity: 0 }, 0); } });
// "The southern column": a focus light on the three wading boxes (critic B fix 2: a beat in the 27.0-33.3 s gap)
focus([1468, 772], 46, W_.south + 0.05, W_.marsh - 0.1);
// fix agent r1 (critic B 4: the 0:26-0:33 gap still read empty): the live labels on their words, one new beat every ~1.5-2 s:
//   "The southern column" (4.02): the name over the wading boxes; "flooded marsh" (5.6): the carved name on the marsh water below them
wstampL("SOUTHERN COLUMN", 1488, 754, W_.south + 0.08, W_.marsh - 0.05, null, 34);   // cream on dark: the carved style read too faint at night
PLACE_LABEL("flooded marsh", [1530, 780], W_.marsh + 0.05, { dx: 0, dy: 24, size: 38, hold: 1.65 });
// "waist-deep": the stamp beside the column (cream on dark; ~50 px so it reads on a phone, critic B fix 4)
wstampL("WAIST-DEEP", 1480, 815, W_.waist + 0.05, T_SHOT - 0.15, null, 50);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: frame 0 (out of the black) on the neck + both coves; push onto the marsh; then the held frame: gun + cloud + column
// ---------------------------------------------------------------------------------------------------------------------------------
const CC0 = [1590, 735, 2.9], CC1 = [1545, 770, 3.35], CCS = [1600, 762, 3.1];
camera([[0, ...CC0], [W_.wade, ...CC1, "sine.inOut"], [T_SHOT - 0.35, ...CCS, "power2.inOut"], [END, ...CCS, "none"]]);
// out of hook-a's dip to black
{ const el = document.createElement("div"); el.style.cssText = "position:absolute;inset:0;background:#030406;"; SCN.insertBefore(el, document.getElementById("credit"));
  gsap.set(el, { autoAlpha: 1 }); tl.to(el, { autoAlpha: 0, duration: 0.35, ease: "sine.out" }, 0.02); }
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque + THE ARMIES (full opacity across the cut)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("NIGHT 1779", 0, null, false, { month: "1779", day: "Night", note: "x" });   // = hook-a's last plaque
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.time(W_.mid + 0.15, { header: "1779", label: "Midnight" }); SFX("tick", W_.mid + 0.25);
BW.legend(0, END + 1, [{ name: "Americans", sub: "the light infantry", color: "#2c57b7" }, { name: "British", sub: "the Stony Point garrison", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// the ONE British cannon, from the south face of the works toward the marsh, in the pause after "worse,"
// ---------------------------------------------------------------------------------------------------------------------------------
const GUN = [1688, 742], AIM = [1548, 772];
const TGF = Math.ceil(T_SHOT * 30 - 1e-6) / 30;
SFX("fire", TGF);   // no impact boom (it would land on "straight"); the impact dust stays visual
BW.cannon([GUN[0] - 10, GUN[1] + 4], TGF, AIM, { unit: "g1", impact: 0.5, target: AIM, impactOff: [10, -30] });   // dust on the shore just above the wading column
// gun smoke: ONE preset (cannon); K = 1 / the camera scale at the shot; the cloud drifts away from the target (east, over the point and the river)
BW.gl({ mpu: 8, volley: BW.smoke("cannon", { K: 1 / 3.1, cwind: [15, -6], capBoxes: [BW.capBox("target", [AIM[0] - 40, AIM[1] - 16, AIM[0] + 26, AIM[1] + 22], TGF + 0.4, END + 1)] }) });
}
