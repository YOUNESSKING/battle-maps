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
// HOOK-D (hook-3b), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-d gettys hook-3b hook-3b --borrow
// Model: scenes-src-longstreet-ref/hook-d.js. Map `gettys` (z14), camera scale 2.0-2.25. 14.85 s.
// Voice (voice.wav, scene s = film s - 28.81): "His best brigades came off the ridge in one great column," 0.05-3.59 | pause 3.59-4.10 |
//   "straight at the Union guns." 4.10-5.81 | pause 5.81-6.38 | "Only one fresh Union regiment was left to meet them." 6.38-9.56 | pause 9.56-10.17 |
//   "And at its head rode a general who had worn his star for four days." 10.17-13.90 | 13.90-14.85 silence.
// Beats: frame 0 = hook-c's LAST frame exactly (camera 1840,470 x2.6 on the red column on Cress Ridge; the same 7 red boxes, Michigan line, Gregg's
//   boxes, flags, Stuart's banner; the gun + its cloud are out of frame at the cut); "came off the ridge in one great column": the column (a
//   staggered column of twos, not a block) trots SSE at the Union gun the whole scene (dust, ~210 px), Stuart's banner STAYS on Cress Ridge
//   (Hampton + Fitz Lee led the charge); the four dismounted Michigan boxes step out to both sides of its path; VOLLEY 1 (west flank) in the
//   pause 3.59-4.10, VOLLEY 2 (east flank) in the pause 5.81-6.38, VOLLEY 3 (both flanks) in the pause 9.56-10.17, auto-aimed into the
//   column's sides; "Only one fresh Union regiment": one blue box marches up from the south (dust) to the gun's side, a gold ring pulse on arrival;
//   "rode a general": the "?" banner on it; "four days": the tag 4 DAYS beside it.
// fix-1 (critics A5 / A F9 / B4): frame-0 continuity, column of twos moving all scene, Stuart's banner off the charge, f0 marches in, banner on "rode a general".
// ONE smoke preset (musket.day). No hero name, no Custer banner (the "?" only).
{
const H = "hook-3b";
const T_OFF = at(H, "came off the ridge"), T_GUNS = at(H, "straight at the Union guns"), T_ONLY = Math.max(at(H, "Only one fresh Union regiment"), 6.38),
  T_RODE = Math.max(at(H, "rode a general"), 10.79), T_4D = (at(H, "four days"), 13.35);   // measured: "rode a general" ~10.79, "four" ~13.35 (critic B word anchors)
const V1 = 3.62, V2 = 5.84, V3 = 9.6;
LIVING({ clouds: 0.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// units = hook-c's end state (gettys px), exactly
// ---------------------------------------------------------------------------------------------------------------------------------
const C0 = [[1735, 492], [1812, 480], [1890, 495], [1772, 438], [1850, 430], [1772, 384], [1850, 376]];
C0.forEach((p, i) => UNIT("r" + i, "british", p, "cavalry", { ech: "X" }));
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => UNIT("m" + i, "allies", p, "cavalry", { ech: "" }));
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => UNIT("g" + i, "allies", p, "cavalry", { ech: "X" }));
const GUN = [1960, 735];                                  // = hook-c's gun (open ground, east end of the Michigan line)
UNIT("gun", "allies", GUN, "artillery", { ech: "" });
SIDEFLAG("us", [1990, 880]);   // (no "gb" side flag: Stuart's banner is the side's flag, as at the end of hook-c)
BANNER("stuart", "Jeb Stuart", "gb", [C0[0][0], C0[0][1] - 7], 0, { side: "west", pop: 1.3, bright: 1.1 });   // pinned to Cress Ridge (r0's frame-0 spot): it does not ride in the charge
// "came off the ridge": one great column of twos (staggered), aimed SSE at the gun, trots the whole scene and halts ~90 px short of it
const DV = [56, 120];
const FORM = [[1811, 501], [1867, 539], [1884, 478], [1785, 454], [1862, 429], [1766, 401], [1839, 378]];   // r1 = the lead box
const DUST = { dustSize: 30, dustOp: 0.45, trail: false };
const T_MV = 12.0;                                        // the drive ends as the general is named
C0.forEach((p, i) => B.move("r" + i, 0.25, Math.max(0.6, T_OFF - 0.3), ...FORM[i]));
FORM.forEach((p, i) => march("r" + i, [p, [p[0] + DV[0], p[1] + DV[1]]], T_OFF + 0.03 * i, T_MV - T_OFF, DUST));
const RAT = (i, t) => { const u = Math.min(1, Math.max(0, (t - T_OFF) / (T_MV - T_OFF))); return [FORM[i][0] + DV[0] * u, FORM[i][1] + DV[1] * u]; };
// the dismounted Michigan boxes step out to the column's flanks (behind fences) and halt >= 0.5 s before their volleys
const MF = [[1630, 560], [1640, 640], [2010, 575], [2020, 655]];
MB.forEach((p, i) => B.move("m" + i, 0.2 + 0.1 * i, 2.4, ...MF[i]));
// VOLLEYS into the column's sides (muzzles ~22 px toward the column, the whole flank front; auto-aim)
const MZW = [[MF[0][0] + 22, MF[0][1] - 10], [MF[1][0] + 22, MF[1][1] + 10]], MZE = [[MF[2][0] - 22, MF[2][1] - 10], [MF[3][0] - 22, MF[3][1] + 10]];
BW.musketVolley(MZW, V1, 0.55, 22, { seed: 13, shake: ["r3", "r5"] });
BW.musketVolley(MZE, V2, 0.55, 22, { seed: 17, shake: ["r2", "r4"] });
BW.musketVolley([MZW[1], MZW[0]], V3, 0.5, 18, { seed: 29, shake: ["r0", "r3"] });
BW.musketVolley([MZE[0], MZE[1]], V3 + 0.3, 0.5, 18, { seed: 31, shake: ["r2"] });
BW.hit("r3", V1 + 0.4, { from: MF[0], at: RAT(3, V1 + 0.4), loss: 0.06 });
BW.hit("r2", V2 + 0.4, { from: MF[2], at: RAT(2, V2 + 0.4), loss: 0.06 });
// "Only one fresh Union regiment": it marches up from the south (dust) to the gun's west side, facing the column's head; a gold ring pulse on arrival
const FR = [1880, 768];
UNIT("f0", "allies", [1800, 915], "cavalry", { ech: "", t: T_ONLY + 0.02 });
march("f0", [[1800, 915], [1812, 832], FR], T_ONLY + 0.1, 1.5, { dustSize: 26, dustOp: 0.45, trail: false });
{ const blk = B.units.f0.el.querySelector(".blk"), d = document.createElement("div");   // a gold ring pulse on arrival (as hook-a's Michigan ring: a child of the box's container)
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 5}px;top:${blk.offsetTop - 5}px;width:${blk.offsetWidth + 10}px;height:${blk.offsetHeight + 10}px;box-sizing:border-box;border:3px solid #f3cf5a;border-radius:3px;box-shadow:0 0 12px 4px rgba(255,212,90,.85),inset 0 0 6px rgba(255,220,120,.6);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d); tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, T_ONLY + 1.6); }
// "rode a general": the "?" banner on it (critic B4: not on "And at its head")
const QB = BANNER("custer", "George Armstrong Custer", "us", "f0", T_RODE, { myst: END + 60, mystName: "?", side: "west", pop: 1.3, bright: 1.12 });
// "four days": the small tag beside it (east, clear of Gregg's boxes and the gun)
wstampL("4 DAYS", 1962, 800, T_4D + 0.05, END + 1, null, 26);
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: frame 0 = hook-c's last framing; it pulls back with the column, then settles on the fresh box, its banner and the tag
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH([[0, 1840, 470, 2.6], [2.6, 1838, 560, 2.2, "sine.inOut"], [V1 - 0.3, 1838, 590, 2.1, "sine.inOut"], [V2 - 0.4, 1840, 640, 2.05, "sine.inOut"],
  [T_ONLY + 1.6, 1845, 690, 2.05, "sine.inOut"], [T_RODE + 0.5, 1850, 715, 2.15, "sine.inOut"], [END, 1855, 730, 2.25, "sine.inOut"]]));
{ const PQ = BW.date("AFTERNOON 1863", 0, null, false, { month: "1863", day: "Afternoon", note: "x" });   // = hook-c's last plaque
  tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.legend(0, END + 1, [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volleys (~2.05-2.1); the wind direction only (north-east, away from the banner)
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.07, wind: [30, -30] }) });
}
