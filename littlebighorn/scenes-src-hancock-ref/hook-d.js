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
// HOOK-D (hook-3, hook-3b), Winfield Scott Hancock #26. Style W borrow look (LOCK v2 = r22). Build (from hancock/):
//   python3 kit/build_scene.py hook-d gettys hook-3 hook-3b --borrow
// Models: scenes-src-stuart-ref/hook-c.js (volley wrapper + camera holds), hook-d.js (the "?" banner). Map `gettys` (z14). 26.01 s.
// Voice (voice.wav silences + syllable timing, scene s = film s - 31.32): "But on that first afternoon," 0.04-1.48 | "the Confederates were right
//   behind the running men," 1.68-4.06 | pause 4.06-4.56 (RED VOLLEY 4.10) | "and the army's new commander," 4.56-6.08 | "George Meade," 6.14-6.99 |
//   "was miles away." 7.38-8.44 | pause | "So he sent one general ahead," 9.16-10.93 ("one general ahead" ~9.75) | "with orders to take command of the
//   troops on the field," 11.34-14.22 ("the troops on the field" ~13.0) | "over the head of a more senior general." 14.64-16.77 ("a more senior
//   general" ~15.6) || hook-3b: "The general rode up the hill," 17.53-19.14 ("up the hill" ~18.4) | "rallied the broken regiments," 19.51-20.75 |
//   "and looked at the ground." 20.90-22.27 ("looked" ~21.08) | pause | "Then he wrote to Meade that they could fight here." 22.97-25.26
//   ("fight here" ~24.8) | silence to 26.01.
// Beats: frame 0 (white flash: back to 1 July) = the last blue boxes running onto Cemetery Hill (one reserve box already on the hill), red boxes in
//   the north of the town; the plaque rolls to 1 JULY 1863 on "first afternoon"; "the Confederates were right behind the running men": the red boxes
//   push through the town to its south edge; RED SKIRMISH VOLLEY in the pause (auto-aim at the rear blue boxes); "George Meade": Meade's banner
//   (blue) far south on the Taneytown Road (the camera opens south); "was miles away": stamp MILES AWAY; "one general ahead": a blue rider with the
//   "?" banner sets off north up the road (Meade's banner steps out); "the troops on the field": the blue boxes on the hill pulse; "a more senior
//   general": a gold ring on the reserve box on the hill; "rode up the hill": the rider reaches the hill (hit); "rallied": the loose boxes step into
//   one line on the hill, one by one; "looked at the ground": the camera pulls back so the ridge south of the hill shows, an ink trace draws the
//   fish-hook; "fight here": parchment card WE CAN FIGHT HERE (his dispatch, FACT_NOTES OR27 p.366). ONE smoke preset (musket.day). No hero name.
// FIX1 (pilot critics A+B): Meade's banner at the bottom edge with an off-map arrow (Taneytown) on "miles away" (not among the units); the "?" rider
//   starts there, waits below the hill, climbs on "rode up the hill" and ends ON Cemetery Hill in the gap of the line; the loose boxes sit lower and
//   spread, and step into the line one by one on "rallied"; the fish-hook is a smooth curve (Spangler's Spring, Culp's Hill, round Cemetery Hill, down
//   Cemetery Ridge, the Round Tops) on "looked at the ground"; the note card = spoken words only: TO MEADE on "Meade" (23.85), COULD FIGHT HERE on
//   "could" (24.5), out by 25.96 (before hook-b); red box r3 off the baked "Gettysburg"; tag 36 px.
{
const H3 = "hook-3", H3B = "hook-3b";
const _p = [at(H3, "first afternoon"), at(H3, "right behind the running men"), at(H3, "George Meade"), at(H3, "was miles away"), at(H3, "one general ahead"),
  at(H3, "the troops on the field"), at(H3, "a more senior general"), at(H3B, "rode up the hill"), at(H3B, "rallied the broken regiments"),
  at(H3B, "looked at the ground"), at(H3B, "wrote to Meade"), at(H3B, "could fight here"), at(H3B, "fight here")];
const W_ = { first: 0.45, behind: 1.68, meade: 6.14, miles: 7.38, ahead: 9.75, troops: 13.0, senior: 15.6, rode: 17.53, uphill: 18.4, rally: 19.51, looked: 21.08, meade2: 23.85, could: 24.5, fight: 24.8 };
W_.uphill = 18.7;   // fix1: the rider climbs on "rode up the hill" (17.9) and arrives on "hill" (18.7)
const V1 = 4.10;     // the pause 4.06-4.56
LIVING({ clouds: 0.1 });
const crPath = (P) => { let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)];
  d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`; } return d; };   // fix1: a smooth curve
const goldTrace = (pts, t, until, w = 2.2) => { const d = crPath(pts), g = document.createElementNS(NSs, "g");
  g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.75)" stroke-width="${w * 2.1}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#e8c463" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  OVL.appendChild(g); const ps = [...g.querySelectorAll("path")], L = ps[0].getTotalLength();
  gsap.set(ps, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } }); gsap.set(g, { opacity: 0 });
  tl.to(g, { opacity: 1, duration: 0.15 }, t); tl.to(ps, { attr: { "stroke-dashoffset": 0 }, duration: 1.1, ease: "sine.inOut" }, t); tl.to(g, { opacity: 0, duration: 0.5 }, until); return g; };
const DUST = { dustSize: 7, dustOp: 0.45, trail: false };
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.35 }, o.t); if (o.until != null) tl.to(el, { autoAlpha: 0, duration: 0.35 }, o.until); return id; };
// ---------------------------------------------------------------------------------------------------------------------------------
// 1 July afternoon (gettys px): the last running blue boxes, the reserve on the hill, the red boxes behind them in the town
// ---------------------------------------------------------------------------------------------------------------------------------
UNIT("v0", "allies", [1140, 800], "infantry", { ech: "XX" });                       // the reserve on Cemetery Hill (its general outranked the rider)
const BL0 = { b0: [1060, 650], b1: [1088, 668], b2: [1118, 655], b3: [1148, 690] };  // running (frame 0)
const BLS = { b0: [1022, 712], b1: [1060, 705], b2: [1138, 712], b3: [1180, 730] };  // loose, scattered on the north slope (after the run)
const BLL = { b0: [1042, 748], b1: [1068, 742], b2: [1126, 744], b3: [1154, 752] };  // "rallied": one line on the crest of Cemetery Hill (1097,753), the rider in the gap
Object.entries(BL0).forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "XX" }); march(id, [p, BLS[id]], 0.05 + 0.15 * i, 2.6 + 0.15 * i, DUST); });
const RD0 = { r0: [1066, 560], r1: [1098, 545], r2: [1140, 565] }, RD1 = { r0: [1045, 664], r1: [1084, 656], r2: [1124, 668] };
Object.entries(RD0).forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "XX" });
  march(id, i === 0 ? [p, [1064, 605], RD1[id]] : [p, RD1[id]], W_.behind + 0.1 + 0.12 * i, V1 - 0.35 - (W_.behind + 0.1 + 0.12 * i), DUST); });
UNITF("r3", "british", [915, 668], "infantry", { ech: "XX", t: W_.behind + 0.3 });   // Hill's men west of the town (they stay)
// RED SKIRMISH VOLLEY along the whole front of the three red boxes at the town's south edge (muzzles ~14 px ahead), auto-aim at the blue boxes
BW.musketVolley([[1032, 678], [1070, 672], [1110, 680], [1138, 684]], V1, 0.3, 20, { seed: 29, shake: ["b0", "b1", "b2"] });
SIDEFLAG("gb", [905, 560], 0); SIDEFLAG("us", [1200, 830], 0);
// ---------------------------------------------------------------------------------------------------------------------------------
// "George Meade ... was miles away": his banner far south on the Taneytown Road; MILES AWAY on its words
// ---------------------------------------------------------------------------------------------------------------------------------
// fix1: Meade NOT among the units: his banner stands at the bottom edge of the frame (camera CS: bottom edge y ~1197), an arrow runs off the map
//   toward Taneytown on "miles away"
const MP = [1074, 1182];
BANNER("meade", "George Meade", "us", MP, W_.meade + 0.05, { side: "left", pop: 1.3, bright: 1.1, until: W_.ahead - 0.15 });   // gone as the rider sets off from his edge
SFX("hit", W_.meade + 0.1);
arw({ pts: [[1096, 1112], [1096, 1150], [1096, 1190]], side: "carth", t: W_.miles + 0.05, dur: 0.7, width: 9, until: W_.ahead + 0.1 });
wstampL("MILES AWAY", 1225, 1150, W_.miles + 0.05, W_.ahead - 0.2, null, 54);   // fix r1 (critic B 9): 1.5x for phone readability
// "So he sent one general ahead": a blue rider with the "?" banner rides north up the Taneytown Road to the hill
// fix r1 (critic B 3): the rider waits lower on the road and makes his last approach ON "rode up the hill" (17.6 -> 19.0), so 48-50 s moves
const RIDE = [[1084, 1110], [1080, 1100], [1078, 1040], [1080, 990], [1083, 930], [1085, 900]], CLIMB = [[1085, 900], [1086, 870], [1090, 832], [1093, 800], [1097, 772]];
UNITF("rider", "allies", RIDE[0], "cavalry", { ech: "", t: W_.ahead + 0.2, fade: 0.3 });
march("rider", RIDE, W_.ahead + 0.4, W_.senior - W_.ahead - 0.2, { ...DUST, dustSize: 6 });
march("rider", CLIMB, W_.rode + 0.07, 19.0 - W_.rode - 0.07, { ...DUST, dustSize: 6 });
BANNER("hancock", "Winfield Scott Hancock", "us", "rider", W_.ahead + 0.25, { myst: END + 60, mystName: "?", side: [-70, 200], pop: 1.3, bright: 1.12 });   // fix1: stake below-left, clear of the line on the hill
SFX("hit", W_.ahead + 0.3);
// "the troops on the field": the blue boxes on the hill pulse; "a more senior general": a gold ring on the reserve box
const RING = (id, t, hold = 1.0) => { const blk = B.units[id].el.querySelector(".blk"), d = document.createElement("div");
  d.style.cssText = `position:absolute;left:${blk.offsetLeft - 9}px;top:${blk.offsetTop - 9}px;width:${blk.offsetWidth + 18}px;height:${blk.offsetHeight + 18}px;box-sizing:border-box;border:6px solid #f3cf5a;border-radius:4px;box-shadow:0 0 22px 9px rgba(255,212,90,.85),inset 0 0 8px rgba(255,220,120,.6);pointer-events:none;opacity:0`;
  blk.parentElement.appendChild(d);
  tl.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "sine.out", immediateRender: false }, t); tl.to(d, { opacity: 0, duration: 0.4, ease: "sine.in" }, t + hold); };
["b0", "b1", "b2", "b3", "v0"].forEach((id, i) => RING(id, W_.troops + 0.05 * i, 0.8));
RING("v0", W_.senior + 0.05, 1.3);
// hook-3b: "rode up the hill" (the rider arrives: hit); "rallied the broken regiments": the loose boxes step into one line, one by one
SFX("hit", 19.05);
// fix r1 (critic B 3): one by one on "rallied the broken regiments" (19.51-20.75), each box flashes a gold ring as it takes its place in the line
Object.keys(BLL).forEach((id, i) => { const t0 = W_.rally + 0.05 + 0.3 * i; march(id, [BLS[id], BLL[id]], t0, 0.5, { ...DUST, dustOp: 0.35 }); RING(id, t0 + 0.45, 0.45); });
// "looked at the ground": the fish-hook he saw (Culp's Hill, Cemetery Hill, Cemetery Ridge, the Round Tops) traced in ink
goldTrace([[1232, 850], [1214, 806], [1192, 778], [1160, 752], [1118, 742], [1080, 752], [1058, 790], [1044, 840], [1028, 888], [1021, 960], [1020, 1040], [1022, 1130], [1026, 1215]], W_.looked + 0.25, END + 1, 2.0);
// "fight here": the parchment note card (fix r1: held to ~0.3 s before the cut) (his 5:25 pm dispatch: "... if not, we can fight here")
{ const el = scr(`<div style="box-sizing:border-box;min-width:560px;padding:18px 34px 16px;background:linear-gradient(170deg,#E9E1C8,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 12px 28px rgba(0,0,0,.5);text-align:center;color:#1E180E">
    <div style="font-family:'GM Cinzel',serif;font-weight:700;font-size:22px;letter-spacing:.32em;color:#5D5640">TO MEADE</div>
    <div class="q" style="font-family:'GM Cinzel',serif;font-weight:700;font-size:54px;letter-spacing:.06em;line-height:1.15;margin-top:4px">COULD FIGHT HERE</div></div>`,
    "left:0;right:0;bottom:120px;display:flex;justify-content:center;transform-origin:50% 50%;", W_.meade2, null, { autoAlpha: 0 });
  slam(el, W_.meade2, { from: 1.3, shake: false, until: END - 0.3 }); const q = el.querySelector(".q"); gsap.set(q, { autoAlpha: 0 });
  tl.fromTo(q, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.3, immediateRender: false }, W_.could); }
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: the town + the hill; south to Meade; up the road with the rider; the hill; pulled back over the whole fish-hook
// ---------------------------------------------------------------------------------------------------------------------------------
const CA = [1090, 700, 2.5], CA2 = [1092, 712, 2.6], CS = [1098, 880, 1.7], CR = [1092, 830, 2.0], CH = [1095, 742, 2.55], CG = [1078, 905, 1.65];
camera(_camH([[0, ...CA], [V1 - 0.6, ...CA2, "sine.inOut"], [W_.meade - 0.25, ...CA2, "sine.inOut"], [W_.meade + 0.9, ...CS, "power2.inOut"],
  [W_.ahead + 0.4, ...CS, "sine.inOut"], [W_.senior - 0.4, ...CR, "sine.inOut"], [W_.uphill + 0.3, ...CH, "sine.inOut"], [W_.looked, ...CH, "sine.inOut"],
  [W_.looked + 1.6, ...CG, "power2.inOut"], [END, CG[0], CG[1] + 8, CG[2] * 1.02, "sine.inOut"]]));
// ---------------------------------------------------------------------------------------------------------------------------------
// white flash (back to 1 July), plaque 1 JULY 1863 on "first afternoon", THE ARMIES (steps out for the card)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const fl = document.createElement("div"); fl.style.cssText = "position:absolute;inset:0;background:#fffaf0;pointer-events:none"; SCN.insertBefore(fl, document.getElementById("credit"));
  gsap.set(fl, { autoAlpha: 0.85 }); tl.to(fl, { autoAlpha: 0, duration: 0.3, ease: "power2.out" }, 0.02); SFX("whoosh", 0); }
{ const PQ = BW.date("3 JULY 1863", 0, null, false); tl.getTweensOf(PQ).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(PQ, { autoAlpha: 1, y: 0 }); }
BW.date("1 JULY 1863", W_.first + 0.05); SFX("tick", W_.first + 0.15);
BW.legend(0, W_.meade2 - 0.2, [{ name: "Union", sub: "broken corps", color: "#2c57b7" }, { name: "Confederates", sub: "right behind", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// gun smoke: ONE preset (musket day); K = 1 / the camera scale at the volley; wind north-west, away from the blue boxes
BW.gl({ mpu: 8, volley: BW.smoke("musket.day", { K: 1 / 2.6, wind: [-30, -30] }) });
}
