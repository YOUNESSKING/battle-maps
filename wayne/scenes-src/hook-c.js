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
const W_ = { mid: 0.3, water: 1.0, south: 4.02, wade: 5.1, waist: 7.38, guns: 9.01 };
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
Object.entries({ r0: [1662, 690], r1: [1700, 712], r2: [1640, 730], p0: [1588, 700], p1: [1592, 738] }).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
Object.entries({ g0: [1632, 668], g1: [1688, 742], g2: [1716, 686] }).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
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
    Object.entries({ cx: q[0].toFixed(1), cy: (q[1] + 4).toFixed(1), rx: 3, ry: 1.3, fill: "none", stroke: "#cfe0e8", "stroke-width": 0.6, opacity: 0 }).forEach(([k, v]) => e.setAttribute(k, v));
    OVL.insertBefore(e, OVL.firstChild);
    tl.fromTo(e, { attr: { rx: 3, ry: 1.3 }, opacity: 0.55 }, { attr: { rx: 13, ry: 5 }, opacity: 0, duration: 1.3, ease: "sine.out", immediateRender: false }, t);
    tl.set(e, { opacity: 0 }, 0); } });
// "waist-deep": the stamp beside the column (cream on dark)
wstampL("WAIST-DEEP", 1480, 815, W_.waist + 0.05, T_SHOT - 0.15, null, 32);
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
