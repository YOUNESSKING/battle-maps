// coordinator (pilot v2 gate): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later (Longstreet pattern).
// flash-sync camera holds (hook-d pattern): each volley start is recorded (_VT); camera(_camH(keys)) holds the camera still 0.13 s before .. 0.03 s after.
const _VT = [];
const _camH = (keys) => { let K = keys.map((k) => k.slice());
  const pos = (t) => { if (t <= K[0][0]) return K[0].slice(1, 4);
    for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], p = gsap.parseEase(b[4] || "sine.inOut")((t - a[0]) / Math.max(b[0] - a[0], 0.01));
      return [1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * p); }
    return K[K.length - 1].slice(1, 4); };
  [...new Set(_VT)].sort((a, b) => a - b).forEach((tv) => { const h0 = tv - 0.13, h1 = tv + 0.03, p = pos(h0);
    K = K.filter((k) => k[0] < h0 - 0.02 || k[0] > h1 + 0.02); const i = K.findIndex((k) => k[0] > h1);
    const ins = [[h0, ...p, "none"], [h1, ...p, "none"]]; if (i < 0) K.push(...ins); else K.splice(i, 0, ...ins); });
  return K.filter((k, i) => i === 0 || k[0] > 0); };
{ const _mv = BW.musketVolley; BW.musketVolley = (pts, t0, span, n, o = {}) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0);
    BW.musketShot(pts[0], f0, o.aim ? { aim: o.aim(pts[0][0], pts[0][1]) } : {}); return _mv(pts, f0 + 2 / 30, span, Math.max(1, n - 1), o); }; }
// HOOK-A (hook-1, hook-2), George Armstrong Custer #23. Style W borrow look (LOCK v2 = r22). Build:
//   python3 kit/build_scene.py hook-a gwide hook-1 hook-2 --borrow --inset gettys
// Model: scenes-src-longstreet-ref/hook-a.js. The film's first ~8.4 s are the DIVE BLOCK (custer/dive, films/custer.json: the v6 3D world + clouds +
// dive over `gwide`, landing on `gettys` east of the town), composited over this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s, so
// this scene's camera is the r22 path (wide -> fall -> land) and HOLDS the landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// v2 STAKES re-voice (2026-12-06, research/HOOK_STAKES_AUDIT.md; UNBUILT, UNRENDERED): hook-1 is now "In July eighteen sixty-three, the Union army
//   could be broken at Gettysburg: Pickett's Charge hit its front, Lee's cavalry rode for its back, three miles east of the town." (atempo 1.06,
//   0-11.05 s); voice.wav pauses: "In July eighteen sixty-three," 0-1.92 | "the Union army could be broken at Gettysburg:" 2.26-4.73 |
//   "Pickett's Charge hit its front," 5.29-6.86 | "Lee's cavalry rode for its back," 7.18-8.98 | "three miles east of the town." 9.33-10.87. hook-2 unchanged.
//   Everything before the hand-off (SW + 1.0) is covered by the dive: the visible re-timing is in dive/films/custer.json.
// v1 Voice (voice.wav pauses, scene s = film s): "In July" 0-0.64 | "eighteen sixty-three," 0.73-1.90 | "while Pickett's Charge hit the Union front at
//   Gettysburg," 2.43-5.50 | "Lee's cavalry rode around to strike its back," 6.07-8.56 | "three miles east of the town." 9.13-10.77 ||
//   hook-2: "It never got there." 11.67-12.48 | "In one afternoon," 13.17-14.25 | "about three thousand Union troopers," 14.38-16.66 | pause 16.66-17.06 |
//   "the biggest part of them one brigade from Michigan," 17.06-19.57 | pause 19.57-20.09 | "threw back Jeb Stuart's three and a half thousand
//   horsemen." 20.09-23.25 | 23.25-24.05 silence.
// fix-1 (2026-12-05, pilot critics A + B): gwide re-baked (centre 39.78,-77.10; dive K 2.0); plaque "July 1863" on "eighteen sixty-three" (1.36,
//   no roll later); the landed framing and everything after it show the gettys CLOSE look (= hook-c / hook-d); the red boxes slide in from the
//   north; "THREE MILES EAST" caption on its words; CW keeps the whole town label in frame; the red boxes halt ~80 screen px off the Michigan line;
//   MV8 volleys (the locked ripple with its jitter in gettys px, 22 + 18 shots); gold ring pulses on "one brigade from Michigan"; the count runs
//   3,000 -> 3,500; the card leaves after "horsemen" and THE ARMIES returns as "Stuart's cavalry" (= hook-c / hook-d / hook-b).
// polish (pilot-2 critics, 2026-12-05): volley 1 = 29 shots in 0.26 s from the pause start 16.67 (done by ~17.00, B2; volley 2 unchanged); gold rings
//   twice as wide + halo, held ~0.8 s (B3); the landed red boxes ~70 screen px lower (fully in frame, A R2); the red arrow fades in whole with its
//   head drawn (A R2 / F9f); the wide settle-back ~80 screen px west so "Gettysburg" stays whole (A R2); the Michigan boxes carry the X and THE
//   ARMIES reads "Stuart's cavalry" throughout (A R5); 3,500 slams in whole at 21.45 (B6, no count-up / ticks); the last framing at scale 2.2
//   (= hook-c frame 0: the lens vignette is full at both sides of the cut, A R1).
// Beats (pilot): plaque 1863 (hit in the gap after "In July"); under the dive: Lee's army round the town (red XX), the Union fish-hook south of it (blue),
//   Pickett's box drops toward the ridge on "Pickett's Charge" (+ stamp in the dive); landing (8.4) east of the town on the Hanover Road, Stuart's red
//   cavalry already on Cress Ridge; "three miles east of the town": the red arrow south-west toward the Union rear (Baltimore Pike);
//   "It never got there": two blue boxes drop across the Hanover Road ON the arrow, a cross where it stops, the arrow fades;
//   "In one afternoon": the red boxes come south toward the Rummel farm; "three thousand Union troopers": four more blue boxes (the Michigan regiments);
//   VOLLEY 1 in the pause 16.66-17.06 (the whole blue front); "Michigan": the four Michigan boxes glow; VOLLEY 2 in the pause 19.57-20.09;
//   "threw back": the red boxes recoil north to Cress Ridge (dust); "Jeb Stuart's": Stuart's banner (red); "three and a half thousand": the
//   3,500 card (count-up, ticks), HORSEMEN on its word. No hero name, no Custer banner before the name slam (hook-b).
const H1 = "hook-1", H2 = "hook-2";
const T_DATE = at(H1, "eighteen sixty-three"), T_PICK = at(H1, "Pickett's Charge"), T_CAV = at(H1, "Lee's cavalry rode for its back"), T_EAST = Math.max(at(H1, "three miles east of the town"), 9.13);
const _p = [at(H2, "It never got there"), at(H2, "In one afternoon"), at(H2, "about three thousand Union troopers"), at(H2, "one brigade from Michigan"),
  at(H2, "threw back"), at(H2, "Jeb Stuart's"), at(H2, "three and a half thousand"), at(H2, "horsemen")];   // (the phrases, checked to exist)
// at() runs early on the long second sentence: the word onsets measured in voice.wav (pauses + syllable timing) win where they differ
const W_ = { never: 11.67, aft: 13.17, t3000: 14.38, mich: 18.2, threw: 20.09, jeb: 20.73, t35: 21.25, horse: 22.42, east: 9.13 };
const T_NEVER = W_.never, T_AFT = W_.aft, T_3000 = W_.t3000, T_MICH = W_.mich, T_THREW = W_.threw, T_JEB = W_.jeb, T_35 = W_.t35, T_HORSE = W_.horse;
const V1 = 16.68, V2 = 19.62;   // polish (critic B2): volley 1 starts on the pause start, ends by ~17.00   // volley onsets, in the pauses 16.66-17.06 and 19.57-20.09
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `gwide`; the gettys map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1 });
const GT = INSET("gettys", { s0: 2.2, s1: 2.8, close: true });   // fix-1: the CLOSE look (= hook-c / hook-d's gettys look) from the landing on: one woods style across the cuts
const PP = (x, y) => [GT.box[0] + x * GT.k, GT.box[1] + y * GT.k];          // gettys map px -> gwide map px
const SP = (s) => s / GT.k;                                                  // gettys camera scale -> gwide camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = null) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]), q = posOn(g.path, v); c = [q[0], q[1], s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (films/custer.json): target TGT = the landed centre, swap SW = 7.0, landing SW + 1.4; CEND (= landKey) held SW + 0.75 .. SW + 1.8
const SW = 7.0, TGT = PP(1790, 610);
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [...PP(1790, 610), SP(3.38)];               // landed (= landKey): Cress Ridge (top) .. the Rummel and Lott farms .. the Hanover Road (bottom)
const CW = [...PP(1430, 760), SP(1.6)];   // polish (critic A R2): ~80 screen px further west so "Gettysburg" stays whole at the left edge
//                // "three miles east of the town": settle back, the whole town + its label inside the left edge (fix-1 A F9), the arrow to the rear
const CH2 = [...PP(1790, 650), SP(1.95)];               // hook-2: push onto the cavalry field (Cress Ridge .. the Hanover Road)
const CH3 = [...PP(1810, 590), SP(2.2)];                // "threw back": follow the red boxes north, room for Stuart's banner (polish: scale 2.2 = the lens vignette at full, as hook-c frame 0: no grade pop at the cut, critic A R1)
const A0 = [1373, 862, 1.05], A1 = [1348, 822, 1.15], AD = [TGT[0], TGT[1] - 2, 16.0];
seg(0, 5.6, A0, A1, "sine.inOut");
seg(5.6, SW, A1, AD, "power2.in", [[A1[0], A1[1]], [AD[0], AD[1]]]);
seg(SW, TZ1, [AD[0], AD[1], 18.5], CEND, "power2.out");
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, T_NEVER - 0.2, CEND, CW, "sine.inOut");
seg(T_NEVER + 0.6, T_3000 + 1.0, CW, CH2, "sine.inOut");
seg(T_THREW, END, CH2, CH3, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen sixty-three" -> 1863 lands with a hit + shake (the stamp of the first second), in the gap after "In July"
// ---------------------------------------------------------------------------------------------------------------------------------
// fix-1 (critic B5): the plaque lands on "eighteen sixty-three" (1.34) as JULY 1863 (= the dive film's plaque t 1.36, month "July 1863"): no roll later
{ const TP = 1.36, d = B.date("July 1863", TP);
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// hook-1 on `gwide` wide (under the dive; the same layout as the dive pins): Lee's army round the town, the Union fish-hook south of it
// ---------------------------------------------------------------------------------------------------------------------------------
// (gwide re-baked 2026-12-05 with its centre 39.78,-77.10: every gwide px here = the old value + (73, 302))
[[1173, 700], [1223, 670], [1133, 652]].forEach((p, i) => UNIT("l" + i, "british", p, "infantry", { ech: "XX" }));
[[1291, 748], [1245, 788], [1235, 848]].forEach((p, i) => UNIT("u" + i, "allies", p, "infantry", { ech: "XX" }));
UNIT("pk", "british", [1195, 712], "infantry", { ech: "XX", t: T_PICK + 0.05 });   // "Pickett's Charge": the division drops in toward the ridge
B.move("pk", T_PICK + 0.7, 2.0, 1208, 742);
SIDEFLAG("gb", [1088, 694], 0, SW - 0.3); SIDEFLAG("us", [1303, 822], 0, SW - 0.3);   // (critic A F8: the US flag on the Union side, south of the town)
hideU(["l0", "l1", "l2", "u0", "u1", "u2", "pk"], SW - 0.8);
// ---------------------------------------------------------------------------------------------------------------------------------
// landed on East Cavalry Field (inset): Stuart's cavalry on Cress Ridge; the arrow toward the Union rear
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const DUST = { dustSize: 4.5, dustOp: 0.45 };            // gwide px: ~60 screen px at the landed scale
const RC = [[1730, 539], [1806, 527], [1882, 541]];   // polish (critic A R2): ~70 screen px lower, fully in the landed frame
//       // Cress Ridge (gettys px; fix-1 A F7: ~60 screen px lower, fully inside the landed frame)
const RC0 = RC.map((p) => [p[0] + 10, p[1] - 75]);         // the end of the ride (the dive's last red pin was NE of the town): they slide in from the north
const RF = [[1715, 660], [1800, 652], [1885, 664]];       // "In one afternoon": down to the Rummel farm fields, halted ~40 gettys px (~80 screen px) off the Michigan line (fix-1 A2)
const RB = [[1735, 492], [1812, 480], [1890, 495]];       // "threw back": back up onto Cress Ridge
RC0.forEach((p, i) => UNITF("r" + i, "british", PP(...p), "cavalry", { ech: "X", t: SW + 0.3 + 0.05 * i, fade: 0.3 }));
RC0.forEach((p, i) => march("r" + i, [PP(...p), PP(...RC[i])], SW + 0.95 + 0.08 * i, 1.3, { ...DUST, trail: false }));   // (critics A F7 / B2: the ride arrives, no pop)
wstampL("THREE MILES EAST", ...PP(1905, 745), T_EAST + 0.05, T_EAST + 2.6, null, 22);     // on "three miles east of the town" (fix-1 A F7)
SIDEFLAG("gb", PP(1975, 430), SW + 1.65);
// "three miles east of the town": the red arrow from Cress Ridge south-west toward the Baltimore Pike (the Union rear)
const ARP = [[1795, 556], [1760, 640], [1712, 790], [1610, 930], [1505, 1040]].map((q) => PP(...q));
{ const TA = Math.max(T_EAST, SW + 1.65), g = arw({ pts: ARP, side: "rome", t: TA, dur: 1.5, width: 9 / SP(1.6), until: T_NEVER + 0.75 });
  // polish (critic A R2 / F9f): no blob start: the arrow fades in whole, its head already drawn
  const ps = [...g.querySelectorAll("path")], hd = g.querySelector("polygon");
  tl.getTweensOf([...ps, hd]).forEach((tw) => tw.kill()); gsap.set(ps, { strokeDashoffset: 0 }); gsap.set(hd, { scale: 1 });
  tl.getTweensOf(g).filter((tw) => Math.abs(tw.startTime() - TA) < 0.02).forEach((tw) => tw.kill());
  tl.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "sine.out", immediateRender: false }, TA); }
// "It never got there": two blue boxes drop across the Hanover Road, right on the arrow's path; a cross where it stops
const GB = [[1738, 800], [1868, 832]];
GB.forEach((p, i) => UNITF("g" + i, "allies", PP(...p), "cavalry", { ech: "X", t: T_NEVER + 0.05 + 0.12 * i, fade: 0.3 }));
crosses([PP(1712, 772)], T_NEVER + 0.35, T_NEVER + 1.25, 2.4);
SIDEFLAG("us", PP(1990, 880), T_NEVER + 0.4);
// "In one afternoon": the red cavalry comes south toward the Rummel farm (halts >= 0.5 s before volley 1)
RC.forEach((p, i) => march("r" + i, [PP(...p), PP(...RF[i])], T_AFT + 0.1 + 0.08 * i, V1 - T_AFT - 0.75, { ...DUST, trail: false }));
// "about three thousand Union troopers": four more blue boxes (the Michigan regiments) in the fields north of the Hanover Road
const MB = [[1700, 700], [1765, 692], [1830, 696], [1895, 706]];
MB.forEach((p, i) => UNITF("m" + i, "allies", PP(...p), "cavalry", { ech: "X", t: T_3000 + 0.1 + 0.1 * i, fade: 0.3 }));
// "one brigade from Michigan": the four Michigan boxes glow (pulse)
// fix-1 (critic B3: a CSS filter on the unit element does not render): a gold ring element inside each box's own container (the kit's
// flashBox / overlay pattern: a child of the box's parent, so it rides with the box), pulsed twice
const RING = (id, t) => { const blk = B.units[id].el.querySelector(".blk"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85),inset 0 0 8px rgba(255,220,120,.6);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d);   // polish (critic B3): twice the width + a soft halo, held ~0.8 s so all four read at phone size
  tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "sine.out", immediateRender: false }, t); tl.to(d, { opacity: 0, duration: 0.4, ease: "sine.in" }, t + 1.05); };
MB.forEach((p, i) => RING("m" + i, T_MICH + 0.05 * i));
// VOLLEY 1 + 2: the whole Michigan front (muzzles ~16 gettys px ahead = north of the boxes), auto-aim at the red boxes
// fix-1 (critic A2): hook-a runs on `gwide` (8x the gettys map px), so the locked volley jitter (jx 6 / jy 4 MAP px, r22's m3f at camera
// scale 3.1) became 94 / 62 SCREEN px here at scale 15.6 and stacked the shots into towers. MV8 = the same ripple (BW.LOCK.volleyCall:
// 4 clumps, groupW 0.18; the first shot alone on its frame, the ripple 2 frames later, the camera hold) with that jitter in gettys px
// (= / 8): positions only; every shot is the locked BW.musketShot (auto-aim at the red boxes ~40 gettys px ahead).
const MV8 = (pts, t0, span, n, o) => { const f0 = Math.round(t0 * 30) / 30 + 0.001; _VT.push(f0); let sd = o.seed * 7919 + 17;
  const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, G = 4, gw = 0.18, L = pts.length;
  for (let i = 0; i < n; i++) { const gi = Math.min(G - 1, Math.floor(i * G / n)), h = Math.sin(i * 12.9898 + 4.1) * 43758.5453, f = ((gi + 0.5 + (h - Math.floor(h) - 0.5) * gw) / G) * (L - 1);
    const a = pts[Math.floor(f)], b = pts[Math.min(L - 1, Math.floor(f) + 1)], q = f - Math.floor(f), u = Math.min(1, Math.max(0, (i + (R() - 0.5) * 1.6) / Math.max(1, n - 1))) ** (0.85 + 0.45 * R());
    const x = a[0] + (b[0] - a[0]) * q + (R() - 0.5) * 6 / 8, y = a[1] + (b[1] - a[1]) * q + (R() - 0.5) * 4 / 8, ts = i === 0 ? f0 : f0 + 2 / 30 + u * span;
    BW.musketShot([x, y], ts);
    if (i % 2 === 0) (o.shake || []).forEach((id) => { const blk = B.units[id].el.querySelector(".blk"), p = 100 * 2 / (blk.offsetWidth || 54), tq = Math.ceil(ts * 30 - 1e-6) / 30 + 0.05;
      [[p, -p * 0.5], [-p * 0.8, p * 0.4], [0, 0]].forEach(([dx, dy], k) => tl.to(blk, { xPercent: dx, yPercent: dy, duration: 0.033, ease: "none" }, tq + k * 0.033)); }); } };
const MUZ = [PP(MB[0][0] - 6, MB[0][1] - 16), PP(MB[3][0] + 6, MB[3][1] - 16)];
MV8([MUZ[0], MUZ[1]], V1, 0.26, 29, { seed: 31, shake: ["r0", "r1", "r2"] });
MV8([MUZ[1], MUZ[0]], V2, 0.4, 18, { seed: 47, shake: ["r0", "r1", "r2"] });
// (no BW.hit here: at the gwide x15.6 camera its pieces drew as big dark ovals in the local snapshot (tested 2026-12-05); the volleys shake the red boxes instead)
// "threw back": the red boxes recoil north onto Cress Ridge (dust, no trail)
RF.forEach((p, i) => march("r" + i, [PP(...p), PP(...RB[i])], T_THREW + 0.05 + 0.08 * i, 1.4, { ...DUST, trail: false }));
// "Jeb Stuart's": his banner over the centre red box
BANNER("stuart", "Jeb Stuart", "gb", "r0", T_JEB + 0.05, { side: "west", pop: 1.3, bright: 1.1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "three and a half thousand": the number plaque (Longstreet card style), count-up with ticks; HORSEMEN on its word
// ---------------------------------------------------------------------------------------------------------------------------------
const ENT = [{ name: "Union", sub: "cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }];   // polish (critic A R5): one subtitle for the whole hook
const T35C = 21.45, TCOFF = 23.45;                  // the card leaves after "horsemen." (23.25); THE ARMIES returns before the cut (fix-1 A F9)
BW.legend(THOLD - 0.3, T35C - 0.15, ENT);
BW.legend(TCOFF + 0.1, END + 1, [ENT[0], { ...ENT[1], sub: "Stuart's cavalry" }]);   // Stuart now named (20.73): the subtitle hook-c / hook-d / hook-b carry
const CARD = (big, l1) => `<div style="box-sizing:border-box;width:320px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div></div>`;
{ const el = scr(CARD("3,500", "HORSEMEN"), "right:58px;top:63px;display:flex;justify-content:center;transform-origin:50% 30%;", T35C, null, { autoAlpha: 0 });
  slam(el, T35C, { from: 1.35, sfx: false, shake: false, until: TCOFF });
  const l1 = el.querySelector(".l1"); gsap.set(l1, { autoAlpha: 0 }); tl.fromTo(l1, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, T_HORSE);
  }   // polish (critic B6): 3,500 slams in whole on "three and a half" (no count-up, no ticks)
// ---------------------------------------------------------------------------------------------------------------------------------
// camera (after the volleys are declared: the flash-sync holds) + gun smoke (ONE preset: musket day; K = 1 / the camera scale at the volleys)
// ---------------------------------------------------------------------------------------------------------------------------------
camera(_camH(camKeys()));
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/custer.json landKey
BW.gl({ mpu: 64, volley: BW.smoke("musket.day", { K: 1 / SP(1.95), wind: [36, -22] }) });
