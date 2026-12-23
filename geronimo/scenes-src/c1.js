// C1 (c-1), Battle 29 "Geronimo Was Never Caught" (In The Margins). Style W borrow look (LOCK v2 = r22), content only. No fire (no smoke preset).
// Build (from geronimo/): python3 kit/build_scene.py c1 border c-1 c-1 --borrow --inset skel
// Model: scenes-src-lb-ref/c1.js (dive scene + camera segments + the hand-off hold).
// The film's first ~10.5 s are the DIVE BLOCK (dive/films/geronimo.json: the v6 3D world + clouds + dive over `border`, landing on `skel` at the
// Skeleton Canyon surrender bluff), composited over this scene; the seam hands off to THIS scene at SW + 1.0 .. + 1.6 s, so this scene's camera is the
// r22 path (wide -> fall -> land) and HOLDS the landed framing CEND from SW + 0.75 to SW + 1.8 (= the dive's landKey).
// SW = 9.1: landing SW + 1.4 = 10.5 = the voice pause 10.49-11.24 right after "and they were about to fail." (brief); v6's first camera key is held to
//   ~1.75 s. Under the dive (json pins): plaque 1886 on "eighteen" (0.23); 5 blue column flags on the US side and over the line (static); the band = 3 red
//   boxes in the Mexican mountains south of the line, stepped south-east (0 / 2.45 / 4.95); the pursuit route traced 2.3-3.4 on "five thousand American
//   soldiers"; stamp FEWER THAN 40 on "fewer than forty" (5.0-6.9); the push / deck from ~7 s, white-out, landing 10.5.
// Voice (voice_kokoro.wav silences + char timing, scene s = film s): "In eighteen eighty-six," 0.04-1.48 ("eighteen" ~0.23) | pause | "about five
//   thousand American soldiers were hunting fewer than forty Chiricahua Apaches along the Mexican border," 1.80-8.81 ("fewer than forty" ~5.0) | pause |
//   "and they were about to fail." 9.26-10.49 | pause 10.49-11.24 | "That army never caught Geronimo." 11.24-13.10 ("never caught" ~11.8, "Geronimo"
//   ~12.58) | pause | "And yet he died a prisoner of war," 13.70-15.70 ("prisoner" ~14.76) | pause | "more than twenty-two years later." 16.08-17.73 |
//   silence to 18.46 (then c2).
// Beats (2D, skel close look from the hand-off): Skeleton Canyon: the band (3 small red mounted boxes) in the canyon east of the surrender bluff, a blue
//   cavalry column (3 boxes) in the San Bernardino valley to the west; THE ARMIES (US Army / Chiricahua Apache); "That army never caught": the blue column
//   rides up the valley toward the canyon mouth while the band slips away east up the canyon (they never meet: >= ~250 skel px apart); "Geronimo": the
//   name tag GERONIMO on the middle red box; "prisoner of war": that box greys (BW.captured: no slam, no shake; the band's other boxes stay red);
//   "prisoner of war": stamp PRISONER OF WAR; "more than twenty-two years later": stamp MORE THAN 22 YEARS, a slow push onto the grey box, the units stay to the cut (fix pilot r1).
//   No carved SKELETON CANYON name (it comes on its word in c-3). No banner (no US officer named), no fire.
{
const P = "c-1";
const _p = [at(P, "eighteen eighty-six"), at(P, "fewer than forty"), at(P, "about to fail"), at(P, "never caught Geronimo"), at(P, "Geronimo"),
  at(P, "a prisoner of war"), at(P, "twenty-two years later")];   // (the phrases, checked to exist)
const W_ = { date: 0.23, fewer: 5.0, fail: 9.26, never: 11.24, ger: 12.58, yet: 13.7, pris: 14.76, later: 16.08 };   // measured onsets
// ---------------------------------------------------------------------------------------------------------------------------------
// maps + camera (one camera over `border`; the skel map sits in its true place inside it, 8x)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "afternoon", lightK: 0.15 });
const SK = INSET("skel", { s0: 2.2, s1: 2.8, close: true });
const PP = (x, y) => [SK.box[0] + x * SK.k, SK.box[1] + y * SK.k];          // skel map px -> border map px
const SP = (s) => s / SK.k;                                                  // skel camera scale -> border camera scale
const SEGS = [], seg = (t0, t1, a, b, ease = "sine.inOut", path = false) => { SEGS.push({ t0, t1, a, b, e: gsap.parseEase(ease), path }); SEGS.sort((p, q) => p.t0 - q.t0); };
const camAt = (t) => { let c = SEGS[0].a;
  for (const g of SEGS) { if (t < g.t0) break; const u = g.e(Math.min(1, (t - g.t0) / Math.max(g.t1 - g.t0, 1e-3))), a = g.a, b = g.b;
    if (g.path) { const s = a[2] * (b[2] / a[2]) ** u, v = (1 / a[2] - 1 / s) / (1 / a[2] - 1 / b[2]); c = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, s]; }
    else c = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  return c; };
const camKeys = () => { const ts = new Set(); for (let t = 0; t <= END + 1e-6; t += 0.05) ts.add(+t.toFixed(3));
  SEGS.forEach((g) => { ts.add(g.t0); if (g.t0 > 0.003) ts.add(+(g.t0 - 0.002).toFixed(4)); ts.add(Math.min(END, g.t1)); });
  return [...ts].filter((t) => t >= 0 && t <= END).sort((a, b) => a - b).map((t) => [t, ...camAt(t), "none"]); };
// the dive (films/geronimo.json): target TGT = skel (1460, 675) = border (1504.62, 619.0) = the landed centre (the surrender bluff at the canyon mouth),
//   SW = 9.1, landing SW + 1.4 = 10.5 (the pause 10.49-11.24); CEND (= landKey) held SW + 0.75 .. SW + 1.8 (skel x3.0 = border x24)
const SW = 9.1, LAND = [1460, 675], TGT = PP(...LAND);
const TZ1 = SW + 0.75, THOLD = SW + 1.8;
const CEND = [TGT[0] + 0.42, TGT[1] + 0.75, SP(3.15)];   // landed (= the dive's landed view, measured: ECC fit of pilot dive frames 309-318 vs c1.mp4 = the dive is 1.05x closer and its centre sits +10,+18 screen px from TGT; was TGT x SP(3.0): a ~55-75 px seam warp that doubled the plaque)
const CRUN = [...PP(1520, 690), SP(2.35)];         // "never caught": ease back and east (both the valley column and the canyon in frame)
const CPRI = [...PP(1560, 690), SP(2.25)];         // "prisoner of war": settle on the band
const CFIN = [...PP(1600, 700), SP(2.7)];          // "twenty-two years later": a slow push onto the greyed GERONIMO box (fix pilot r1: no soft pull-back, the units stay)
{ const A0 = [TGT[0] - 60, TGT[1] - 110, 1.05], A1 = [TGT[0] - 30, TGT[1] - 55, 1.15], AD = [TGT[0], TGT[1] - 1, SP(3.0) * 0.77];
  seg(0, SW - 1.4, A0, A1, "sine.inOut");
  seg(SW - 1.4, SW, A1, AD, "power2.in", true);
  seg(SW, TZ1, [AD[0], AD[1], SP(3.0) * 0.89], CEND, "power2.out"); }
seg(TZ1 + 0.02, THOLD, CEND, CEND, "none");             // the hand-off hold (the seam warps the dive onto this framing)
seg(THOLD + 0.02, W_.ger, CEND, CRUN, "sine.inOut");
seg(W_.ger + 0.02, W_.later, CRUN, CPRI, "sine.inOut");
seg(W_.later + 0.02, END, CPRI, CFIN, "sine.inOut");
// ---------------------------------------------------------------------------------------------------------------------------------
// the plaque: "eighteen eighty-six" -> 1886 (= the dive's plaque; year only until a day is spoken)
// ---------------------------------------------------------------------------------------------------------------------------------
{ const TP = W_.date, d = B.date("1886", TP);
  tl.fromTo(d, { scale: 1.7, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.22, ease: "power4.in", immediateRender: false }, TP);
  SFX("hit", TP + 0.24); K.shake(TP + 0.24, 3, 0.25); }
// ---------------------------------------------------------------------------------------------------------------------------------
// landed (inset, skel px): the band in the canyon, a blue cavalry column in the valley
// ---------------------------------------------------------------------------------------------------------------------------------
const UNITF = (id, side, p, type, o = {}) => { UNIT(id, side, p, type, { ...o, t: 0 }); const el = B.units[id].el; gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: o.op ?? 1, duration: o.fade ?? 0.4 }, o.t); return id; };
const BLK = (id) => B.units[id].el.querySelector(".blk");
const DUST = { dustSize: 2.4, dustOp: 0.42, trail: false };   // border px: ~40 screen px at the landed scale
const TIN = SW + 0.9;    // under the last stratus
// the band (red, mounted, small): in Skeleton Canyon east of the bluff (the canyon floor runs east from the canyon point skel 1568,708)
const RB = { r0: [1560, 702], r1: [1620, 716], r2: [1680, 700] };   // landed frame (skel x3.0 at 1460,675) = x 1140..1780, y 495..855
const RT = { r0: [1700, 694], r1: [1760, 708], r2: [1820, 692] };            // up the canyon, east (spacing kept, no box passes another)
Object.entries(RB).forEach(([id, p], i) => UNITF(id, "british", PP(...p), "cavalry", { ech: "", t: TIN + 0.04 * i, fade: 0.3,
  ...(id === "r1" ? { name: "GERONIMO", nameAt: W_.ger + 0.02 } : {}) }));
gsap.set(Object.keys(RB).map(BLK), { scale: 0.82 });
B.units.r1.el.querySelector(".tag").style.fontSize = "25px";   // fix pilot r1 (critic B 7): phone size
// the blue column (cavalry) in the San Bernardino valley, west of the canyon mouth
const BB = { b0: [1304, 744], b1: [1248, 772], b2: [1194, 800] };
const BT = { b0: [1400, 722], b1: [1340, 752], b2: [1280, 782] };            // up the valley to the canyon mouth (the band has gone east: >= ~300 skel px apart)
Object.entries(BB).forEach(([id, p], i) => UNITF(id, "allies", PP(...p), "cavalry", { ech: "", t: TIN + 0.02 + 0.04 * i, fade: 0.3 }));
// "That army never caught Geronimo": the column rides up the valley, the band slips away east up the canyon
const TR = THOLD + 0.05;
Object.keys(BB).forEach((id, i) => march(id, [BB[id], BT[id]].map((q) => PP(...q)), TR + 0.1 * i, 3.4, DUST));
Object.keys(RB).forEach((id, i) => march(id, [RB[id], RT[id]].map((q) => PP(...q)), W_.never - 0.1 + 0.08 * (2 - i), 3.2, DUST));
// "a prisoner of war": the GERONIMO box greys (no slam, no shake)
BW.captured("r1", W_.pris + 0.05, 0.5);
// "more than twenty-two years later": the boxes leave as the camera pulls back out of the canyon
// fix pilot r1 (critics A 6 / B 1): the paradox line gets its picture: stamp PRISONER OF WAR on "prisoner", then MORE THAN 22 YEARS on "twenty-two years later"; the units stay to the cut
wstampL("PRISONER OF WAR", ...PP(1712, 646), W_.pris + 0.05, W_.later - 0.15, null, 56);
wstampL("MORE THAN 22 YEARS", ...PP(1712, 646), W_.later + 0.3, END + 0.5, null, 56);
// THE ARMIES (both sides on screen from the landing; the plaque + key are the borrow HUD); out with the boxes
BW.legend(THOLD - 0.3, END + 1, [{ name: "US Army", color: "#2c57b7" }, { name: "Chiricahua Apache", color: "#bc2528" }]);   // fix pilot r1 (critic B 5): no subtitles
// ---------------------------------------------------------------------------------------------------------------------------------
camera(camKeys());
document.documentElement.setAttribute("data-landkey", JSON.stringify({ t: SW + 1.5, cam: camAt(SW + 1.5), tgt: TGT }));   // for films/geronimo.json landKey
if (GD.var.audit) LABEL_AUDIT([11, 13, 15, 17], { show: true });
}
