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
// HOOK-D (hook-3b), James Longstreet #22. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-d manassas hook-3b hook-3b --borrow
// Map `manassas` (z13) at camera scale <= 1.5 (the wide ink art, as hook-a's inset and hook-c). 14.66 s.
// Voice (scene s, pauses in voice.wav): "Stonewall Jackson's men were pinned behind an unfinished railroad," 0.05-4.13 | pause 4.13-4.47 |
//   "and wave after wave of Union troops hit them all day." 4.47-8.07 | pause 8.07-8.73 | "The general who had just arrived beside Jackson was
//   urged to attack." 8.73-12.75 | pause 12.75-13.25 | "He said no." 13.25-13.94 | 13.94-14.66 silence.
// Beats: "Stonewall Jackson": his banner on the centre of the line (all his boxes WEST of the grade); "pinned": wave 1 (3 red boxes) forms east;
//   "an unfinished railroad": the carved label along the grade on its words; wave 1 marches ~150 screen px, HALTS, fires its volley in the pause
//   4.13-4.47 (the whole front), Jackson answers along his line, wave 1 recoils; "wave after wave": wave 2 marches in, halts, fires, Jackson
//   answers in the pause 8.07-8.73, wave 2 recoils; "The general who had just arrived beside Jackson": the camera pans to his wing on Jackson's
//   right (dimmed: hidden) and the "?" banner; "He said no.": the "?" banner shakes once (+ hit) AFTER "no" (13.95).
// ONE smoke preset (musket.day). Camera always moving (pushes / pulls / pans). No hero name, no Longstreet banner (the "?" only).
{
const H = "hook-3b";
const T_SJ = at(H, "Stonewall Jackson"), T_PIN = at(H, "pinned"), T_RR = at(H, "an unfinished railroad"), T_WAVE = at(H, "wave after wave"),
  T_GEN = at(H, "The general who had just arrived"), T_URGED = at(H, "urged to attack"), T_NO = at(H, "He said no");
const P1 = 4.15, P2 = 8.14, T_NO_END = 14.0;             // the pauses after "railroad," and "all day." and the end of "no."
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// the line: Jackson's five boxes WEST of the unfinished railroad (facing south-east)
// ---------------------------------------------------------------------------------------------------------------------------------
const RR = GD.bake.rails.find((r) => r.id === "unfinished").path;   // NE (Sudley) -> SW
const NW = [-0.62, -0.79], SE = [0.62, 0.79];
const off = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k];
const JF = [0.12, 0.32, 0.5, 0.7, 0.88];
const JP = JF.map((f, i) => off(posOn(RR, f), NW, i === 2 ? 9 : 30));   // = hook-c (the centre box on the cut)
JP.forEach((p, i) => UNIT("j" + i, "allies", p, "infantry", { ech: i === 2 ? "XX" : "X" }));
SIDEFLAG("gb", [1905, 760]); SIDEFLAG("sc", [1480, 640]);   // = hook-c
BANNER("jackson", "Stonewall Jackson", "sc", "j2", T_SJ + 0.05, { side: "nw", pop: 1.3, bright: 1.1 });
// "an unfinished railroad": the carved label along the grade, on its words
{ const a = posOn(RR, 0.55), b = posOn(RR, 0.75), ang0 = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, ang = ang0 > 90 ? ang0 - 180 : ang0 < -90 ? ang0 + 180 : ang0;   // N1: always upright
  PLACE_LABEL("Unfinished Railroad", off(posOn(RR, 0.62), SE, 16), T_RR + 0.1, { dy: -14, size: 30, rot: ang, hold: 3.3 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// two Union waves: march ~105 map px (~150 screen px), halt, volley (the whole 3-box front), Jackson answers, recoil
// ---------------------------------------------------------------------------------------------------------------------------------
const W1F = [0.12, 0.32, 0.52], W2F = [0.36, 0.56, 0.76];
const wpos = (f, k) => off(posOn(RR, f), SE, k);
// wave 1 = hook-c's three red boxes where hook-c left them (nothing vanishes at the cut); hook-c's gun too, until "wave after wave"
[[1735, 640], [1775, 712], [1655, 830]].forEach((p, i) => UNIT("a" + i, "british", p, "infantry", { ech: "X" }));
UNIT("rgun", "british", [1760, 800], "artillery", { ech: "" }); tl.to(B.units.rgun.el, { autoAlpha: 0, duration: 0.5 }, T_WAVE);
W2F.forEach((f, i) => UNIT("b" + i, "british", wpos(f, 190), "infantry", { ech: "X", t: T_WAVE + 0.1 * i }));
UNIT("r9", "british", [1905, 800], "infantry", { ech: "XX", t: T_WAVE + 0.3 });   // the Union reserve, east
const wave = (ids, fr, tIn, tFire, tBack, kBack) => {
  ids.forEach((id, i) => B.move(id, tIn + 0.06 * i, tFire - tIn - 0.4, ...wpos(fr[i], 70)));   // march in and HALT >= 0.28 s before the volley (flash sync)
  BW.musketVolley([off(wpos(fr[0], 70), NW, 18), off(wpos(fr[2], 70), NW, 18)], tFire, 0.55, 28, { seed: Math.round(tFire * 10) });   // muzzles ~18 px ahead of the halted boxes
  ids.forEach((id, i) => B.move(id, tBack + 0.06 * i, 0.9, ...wpos(fr[i], kBack))); };   // the two waves recoil to different depths (no box on another)                          // recoil
wave(["a0", "a1", "a2"], W1F, T_PIN + 0.6, P1, P1 + 1.55, 235);
hideU(["a0", "a1", "a2"], P1 + 2.3);   // wave 1 leaves (fades on its recoil) before wave 2 arrives
wave(["b0", "b1", "b2"], W2F, T_WAVE + 0.75, P2 - 0.95, P2 + 0.75, 135);
// Jackson's answering volleys: from the boxes' front at the grade (they stand still), aimed by auto-aim at the halted wave
BW.musketVolley([off(JP[0], SE, 18), off(JP[2], SE, 18)], P1 + 0.85, 0.55, 28, { seed: 71, shake: ["a0", "a1", "a2"] });
BW.musketVolley([off(JP[1], SE, 18), off(JP[3], SE, 18)], P2, 0.55, 28, { seed: 83, shake: ["b0", "b1", "b2"] });
["a0", "a1", "a2"].forEach((id, i) => BW.hit(id, P1 + 1.1 + 0.08 * i, { from: JP[i], at: wpos(W1F[i], 70), loss: 0.08, shaken: i === 1 }));
["b0", "b1", "b2"].forEach((id, i) => BW.hit(id, P2 + 0.25 + 0.08 * i, { from: JP[i + 1], at: wpos(W2F[i], 70), loss: 0.08, shaken: i === 1 }));
BW.hit("j1", P1 + 0.3, { from: wpos(0.32, 70), at: JP[1], loss: 0.04 }); BW.hit("j3", P2 - 0.6, { from: wpos(0.66, 70), at: JP[3], loss: 0.04 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The general who had just arrived beside Jackson": his wing on Jackson's right (dimmed = hidden) + the "?" banner; "He said no."
// ---------------------------------------------------------------------------------------------------------------------------------
const HW = [[1455, 850], [1432, 908], [1409, 966], [1386, 1024]];   // south of Jackson's right end, clear of the Union waves
HW.forEach((p, i) => { UNIT("h" + i, "allies", p, "infantry", { ech: i === 0 ? "XX" : "X", t: T_GEN + 0.1 * i });
  tl.to(B.units["h" + i].el, { opacity: 0.55, duration: 0.5 }, T_GEN + 0.7 + 0.1 * i); });
const QB = BANNER("longstreet", "James Longstreet", "sc", [1345, 905], T_GEN + 0.25, { myst: END + 60, mystName: "?", side: "nw", pop: 1.3, bright: 1.12 });
tl.fromTo(QB.firstElementChild, { rotation: 0 }, { rotation: 5, transformOrigin: "50% 100%", duration: 0.08, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, T_NO_END);
SFX("hit", T_NO_END + 0.02);
// "urged to attack": a short thin blue arrow stub from the wing toward the red line, stopping well short; it fades on "no", before the shake
arw({ pts: [[1478, 846], [1505, 843], [1532, 838]], side: "carth", t: T_URGED + 0.05, dur: 0.7, width: 10 / 1.46, until: T_NO_END - 0.55 });
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (always moving, scale <= 1.5): push onto the line for wave 1, pull back for "all day", pan to the wing and the "?" banner
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1688, 762, 1.5],   // frame 0 = hook-c's last framing
  [P1 - 0.6, 1640, 735, 1.45, "sine.inOut"], [P2 - 1.2, 1660, 765, 1.36, "sine.inOut"], [P2 + 0.4, 1640, 780, 1.34, "sine.inOut"],
  [T_GEN + 1.6, 1480, 880, 1.46, "power2.inOut"], [END, 1460, 895, 1.5, "sine.inOut"]]));
BW.dateNow("29 AUGUST 1862");
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "the bigger army", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }   // N6: full opacity across the cut
// BW.tilt([[0, 7, 1.06], [END, 7, 1.06]]);   // = hook-c's last tilt   // OFF (owner 2026-12-02: the 3D tilt blurs every frame; sharp without it)
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~1.4); the wind direction only (north-east, away from the banner)
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.42, wind: [30, -30] }) });
}
