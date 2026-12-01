// HOOK-C (hook-3), James Longstreet #22. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-c manassas hook-3 hook-3 --borrow
// Map `manassas` (z13). Back INTO the danger, 29 August 1862 (STYLE_LOCK 1a): Jackson pinned behind the unfinished railroad, Union attacks
// wave after wave, ONE visible Union cannon shot; the unnamed general on Jackson's right refuses to attack ("?" banner, no name: 1c).
// Beats (spoken words):
//   "the twenty-ninth of August"  plaque rolls AUGUST 1862 -> 29 AUGUST 1862
//   "it looked like Lee had gambled and lost"  the red Union boxes press in from the east, the first wave forms
//   "Stonewall Jackson"  Jackson banner (blue, portrait) on his centre box behind the grade
//   "pinned"  the red gun east of the line fires ONCE at Jackson's line (BW.cannon, smoke preset "cannon"; fire + impact sounds)
//   "an unfinished railroad"  an ink trace runs along the baked grade (GD.bake.rails "unfinished")
//   "wave after wave"  wave 1 hits the line and recoils (BW.hit both sides); wave 2 on "Union troops", wave 3 on "all day" (afternoon light)
//   "Next to Jackson"  the dimmed blue boxes (the hidden wing) on Jackson's right, across the pike
//   "the general who had just arrived"  the "?" banner on a pole by them (revealed only in hook-b, on "James Longstreet")
//   "was told to attack"  a thin blue arrow starts east from the hidden wing ... "He said no."  it stops and fades, the "?" banner shakes once
// No hero name, no Longstreet banner here (1c). One smoke preset (cannon); the infantry fight is shown with BW.hit (no musket smoke).
{
const H3 = "hook-3";
const T_29 = at(H3, "twenty-ninth of August"), T_LOST = at(H3, "gambled and lost"), T_SJ = at(H3, "Stonewall Jackson"), T_PIN = at(H3, "pinned"),
  T_RR = at(H3, "an unfinished railroad"), T_WAVE = at(H3, "wave after wave"), T_UT = at(H3, "Union troops"), T_DAY = at(H3, "all day"),
  T_NEXT = at(H3, "Next to Jackson"), T_GEN = at(H3, "the general who had just arrived", 0.3), T_TOLD = at(H3, "was told to attack"), T_NO = at(H3, "He said no");
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the whole line (Sudley .. Brawner) + the Union side east; a slow push onto the grade, then a drift south-west to the hidden wing
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [1640, 735, 1.62], C1 = [1630, 728, 1.78], C2 = [1585, 770, 1.86], C3 = [1570, 790, 1.9];
camera([[0, ...C0], [T_SJ - 0.3, ...C1, "sine.inOut"], [T_NEXT - 0.4, 1622, 732, 1.8, "sine.inOut"], [T_GEN + 0.6, ...C2, "power2.inOut"], [END, ...C3, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque: AUGUST 1862 (said in hook-1) -> 29 AUGUST 1862 on its words; THE ARMIES
// ---------------------------------------------------------------------------------------------------------------------------------
{ const PQ = BW.date("AUGUST 1862", 0, null, false, { month: "1862", day: "August", note: "x" });   // the plaque as "August / 1862" (one line "AUGUST 1862" overflows the plaque)
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.date("29 AUGUST 1862", T_29 + 0.05); SFX("tick", T_29 + 0.15);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "the bigger army", color: "#bc2528" }]);
BW.tilt([[0, 6, 1.05], [END, 7, 1.06]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// Jackson's line behind the unfinished railroad (baked grade): 4 blue boxes NW of the bank (he faced south-east)
// ---------------------------------------------------------------------------------------------------------------------------------
const RR = GD.bake.rails.find((r) => r.id === "unfinished").path;   // NE (Sudley) -> SW (toward Brawner)
const NW = [-0.62, -0.79], SE = [0.62, 0.79];
const off = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k];
const JF = [0.14, 0.38, 0.62, 0.86], JP = JF.map((f) => off(posOn(RR, f), NW, 22));
JP.forEach((p, i) => UNIT("j" + i, "allies", p, "infantry", { ech: i === 1 ? "XX" : "X" }));
// ---------------------------------------------------------------------------------------------------------------------------------
// the Union side: three attack waves from the south-east + a gun east of the line
// ---------------------------------------------------------------------------------------------------------------------------------
const WAVEF = [0.2, 0.45, 0.7];                                   // where each wave strikes the grade (fraction of the RR)
const start = (f, k) => off(posOn(RR, f), SE, k);
const RW = WAVEF.map((f, i) => { const id = "u" + i; UNIT(id, "british", start(f, 175), "infantry", { ech: "X", t: i === 0 ? 0 : T_LOST + 0.2 + 0.15 * i }); return id; });
UNIT("u3", "british", [1905, 742], "infantry", { ech: "XX" });    // Union reserve by the Stone House road (east)
UNIT("rgun", "british", [1780, 640], "artillery", { ech: "", t: T_LOST + 0.6 });   // the Union battery on the ridge east of the line
SIDEFLAG("gb", [1960, 690]); SIDEFLAG("sc", [1500, 640]);
// "gambled and lost": the first wave closes up to its start line
RW.forEach((id, i) => B.move(id, T_LOST + 0.4 + 0.1 * i, 1.4, ...start(WAVEF[i], 120)));
// "Stonewall Jackson": his banner at the centre of the line
BANNER("jackson", "Stonewall Jackson", "sc", "j1", T_SJ + 0.05, { side: "nw", pop: 1.3, bright: 1.1 });
// "pinned": ONE visible Union cannon shot at Jackson's line (fire on the flash frame, impact 0.5 s later on open ground in front of the box)
const TGF = Math.ceil((T_PIN + 0.1) * 30 - 1e-6) / 30, GUN = [1780, 640], TGT = JP[1];
SFX("fire", TGF); SFX("impact", TGF + 0.5);
BW.cannon([GUN[0] - 12, GUN[1] + 2], TGF, TGT, { unit: "rgun", impact: 0.5, target: TGT, impactOff: [34, 26] });
BW.hit("j1", TGF + 0.5, { from: GUN, at: TGT, loss: 0.05 });
// "an unfinished railroad": a thin parchment ink trace along the grade (fades)
const TRACE = (pts, t, until, w = 4, draw = 1.0) => { const g = document.createElementNS(NS, "g"), d = "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(20,16,8,.6)" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f3e6b8" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const [a, b] = g.querySelectorAll("path"), L = b.getTotalLength();
  onCam((s) => { a.setAttribute("stroke-width", ((w + 3) / s).toFixed(3)); b.setAttribute("stroke-width", (w / s).toFixed(3)); });
  [a, b].forEach((p) => gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L } })); gsap.set(g, { autoAlpha: 0 });
  tl.to(g, { autoAlpha: 0.9, duration: 0.2 }, t); tl.to([a, b], { attr: { "stroke-dashoffset": 0 }, duration: draw, ease: "sine.inOut" }, t);
  tl.to(g, { autoAlpha: 0, duration: 0.6 }, until); return g; };
TRACE(RR, T_RR, T_RR + 2.6, 4, 1.0);
// "wave after wave of Union troops hit them all day": each wave runs at the grade, both sides are hit, the wave recoils to its start line
const wave = (t, ids, fr) => ids.forEach((id, i) => { const f = fr[i], hitP = start(f, 46), back = start(f, 130), J = JP[Math.min(3, Math.round(f * 4 - 0.4))];
  B.move(id, t + 0.06 * i, 0.6, ...hitP);
  BW.hit(id, t + 0.62 + 0.06 * i, { from: J, at: hitP, loss: 0.08, shaken: i === 1 });
  B.move(id, t + 0.95 + 0.06 * i, 0.75, ...back); });
const TW1 = T_WAVE - 0.3, TW2 = TW1 + 1.95, TW3 = TW2 + 1.95;   // three waves back to back (each ~1.85 s: in, hit, recoil)
wave(TW1, RW, WAVEF);
BW.hit("j0", TW1 + 0.65, { from: start(0.2, 46), at: JP[0], loss: 0.04 }); BW.hit("j2", TW1 + 0.75, { from: start(0.7, 46), at: JP[2], loss: 0.04 });
wave(TW2, RW, [0.24, 0.5, 0.74]);
BW.hit("j1", TW2 + 0.7, { from: start(0.5, 46), at: JP[1], loss: 0.04, shaken: true });
wave(TW3, RW, [0.2, 0.45, 0.7]);
BW.hit("j3", TW3 + 0.75, { from: start(0.7, 46), at: JP[3], loss: 0.04 });
LIGHT("afternoon", T_DAY, 2.0);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Next to Jackson": the newly arrived wing on Jackson's right (south-west, across the pike), dimmed = hidden in the woods
// ---------------------------------------------------------------------------------------------------------------------------------
const HW = [[1452, 846], [1418, 912], [1492, 935], [1386, 978]];
HW.forEach((p, i) => { UNIT("h" + i, "allies", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T_NEXT + 0.1 + 0.12 * i });
  tl.to(B.units["h" + i].el, { opacity: 0.55, duration: 0.5 }, T_NEXT + 0.75 + 0.12 * i); });
// "the general who had just arrived": the "?" banner on a pole beside them (the name comes only with the slam in hook-b)
const QB = BANNER("longstreet", "James Longstreet", "sc", [1352, 880], T_GEN + 0.05, { myst: END + 60, mystName: "?", side: "nw", pop: 1.3, bright: 1.12 });
// "was told to attack": a thin blue arrow starts east from the wing ... "He said no": it stops short and fades; the "?" banner shakes once
arw({ pts: [[1470, 900], [1540, 880], [1600, 862]], side: "carth", t: T_TOLD + 0.1, dur: Math.max(0.6, T_NO - T_TOLD - 0.4), width: 18 / C2[2], until: T_NO + 0.25 });
tl.fromTo(QB.firstElementChild, { rotation: 0 }, { rotation: 5, transformOrigin: "50% 100%", duration: 0.08, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, T_NO + 0.05);
SFX("hit", T_NO + 0.1);
// ---------------------------------------------------------------------------------------------------------------------------------
// gun smoke: ONE preset for the scene (the Union cannon); K = 1 / the camera scale at the shot; the cloud drifts away from the target (east)
// ---------------------------------------------------------------------------------------------------------------------------------
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.78, cwind: [16, -5], capBoxes: [BW.capBox("target", [TGT[0] - 18, TGT[1] - 14, TGT[0] + 18, TGT[1] + 14], TGF + 1.0, TGF + 5.0)] }) });
}
