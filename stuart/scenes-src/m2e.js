// M2E (m2-6), Stuart #25, MOVE 2 THE GUNS: the Hazel Grove guns fire across at Fairview, Stuart's infantry waves, ~9 AM the shell at the
// Chancellor house knocks Hooker senseless. Style W borrow look (LOCK v2 = r22), content only, smoke preset "cannon" (no musket fire).
// Build (from stuart/): python3 kit/build_scene.py m2e chanc m2-6 m2-6 --borrow
// Map `chanc` (z14). Map px: Hazel Grove 1189,1024; Fairview 1288,971; Chancellorsville / the Chancellor house 1386,948 (painted, no name);
//   the Union works x 1232-1246, y 828-990.
// FACTS (FACT_NOTES move 2): ~30 guns at Hazel Grove vs ~34 at Fairview; the attack from ~5:30 AM, bloodiest 6:30-9:30; ~9:15 AM a shell struck
//   the pillar of the Chancellor house Hooker leaned on and stunned him.
// Voice (voice.wav, scene s; pauses + syllable timing): "From Hazel Grove," 0-1.07 | "the guns fired straight across at the Union artillery on
//   Fairview," 1.33-5.28 | "and into the clearing behind it." 5.56-7.04 | "Stuart sent his infantry in again and again," 7.79-10.33 | "wave after
//   wave." 10.76-11.86 | "Around nine o'clock," 12.70-13.88 | "a shell hit a pillar of the Chancellor house," 14.15-16.53 ("Chancellor house"
//   ~15.6) | "where Hooker stood, and knocked him senseless." 16.88-19.34 ("knocked him senseless" ~18.1) | to 20.04.
// Cannon shots, each flash in a voice pause (impact SFX only where the boom lands in a pause): 1.08, 5.30, 7.06 (+impact), 10.36, 11.90
//   (+impact), 13.90 (the Chancellor house shell).
// Beats: frame 0 = m2d's last frame (1215,1000 x1.8): the Hazel Grove guns (7 boxes), the blue infantry, the red works, Fairview's guns,
//   Hooker's banner. Shots 1-2 at the Fairview guns (hits); "the clearing behind it": shot 3 into the clearing behind Fairview; "again and
//   again, wave after wave": four blue lunges at the works, one per beat (hits, no musket fire); shots 4-5 (a Fairview gun is wiped); "Around
//   nine o'clock": the watch 9:00; shot 6 at the Chancellor house, the camera goes in; "Chancellor house": label, the house burns; "knocked him
//   senseless": Hooker's box hit, his banner dips. Last frame (1300,970 x1.9) = m2f's frame 0.
{
const P = "m2-6";
const _ph = [at(P, "From Hazel Grove"), at(P, "the guns fired"), at(P, "the clearing behind it"), at(P, "again and again"), at(P, "wave after wave"),
  at(P, "Around nine o'clock"), at(P, "a shell hit"), at(P, "the Chancellor house"), at(P, "where Hooker stood"), at(P, "knocked him senseless")];   // phrases (checked to exist)
const W_ = { inf: 7.8, again: 9.2, wave: 10.8, nine: 12.72, shell: 14.15, house: 15.6, stood: 16.9, knock: 18.1 };
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "morning", lightK: 0.3 });
// F2 r1 (critic A 5): Hazel Grove as an open clearing (tools/make_hazel_clearing.py: a soft sunlit meadow patch painted over the scrub round the
//   Hazel Grove house, roads and the house kept on top), under the living layers
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const CLEARING = (t = 0, until) => MAPLAYER("assets/media/hazel_grove_clearing.png", 992, 910, 300, 260, t, until);
CLEARING(0);
camera([[0, 1215, 1000, 1.8], [W_.nine, 1225, 995, 1.8], [W_.shell + 0.9, 1320, 965, 2.05, "power2.inOut"], [W_.stood, 1326, 962, 2.05],
  [END, 1300, 970, 1.9, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
BW.dateNow("3 MAY 1863");
BW.time(W_.nine + 0.05, { hands: "09:00", header: "3 MAY 1863" }); SFX("tick", W_.nine + 0.15);
BW.legend(0, END + 1, [{ name: "Confederates", sub: "Stuart, Jackson's corps", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2d ends)
const RED = { v: [1318, 862], ii: [1480, 962], xii: [1322, 1042], iii: [1352, 1102], f1: [1272, 860] };
Object.entries(RED).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: id === "f1" ? "XX" : "XXX" }));
const FG = { fg1: [1306, 922], fg2: [1332, 990], fg3: [1272, 1012], fg4: [1362, 900] };
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
const HK = BANNER("hooker", "Joseph Hooker", "gb", "ii", 0, { side: "ne" });
TRENCH([[1232, 828], [1240, 880], [1246, 932], [1238, 990]], 0, { side: "british", enemy: [1120, 900] });
const BL = { j3: [1110, 850], j2: [1114, 906], j1: [1192, 1162], r1: [1052, 870], r2: [1050, 948] };   // = m2d end (F2 r1)
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
UNIT("st", "allies", [1000, 906], "cavalry", { ech: "" });
BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "nw" });
const HG = { ga: [1185, 1032], g2: [1162, 990], g3: [1120, 1013], g4: [1143, 1055], g5: [1166, 1097], g6: [1098, 1060], g7: [1078, 1012] };
Object.entries(HG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
// ---------------------------------------------------------------------------------------------------------------------------------
// the guns: each flash in a voice pause; imp = false drops the impact boom where it would land on a spoken word
const SHOT = (gun, tw, tgt, off, imp, hitId) => { const g = HG[gun], t = Math.ceil(tw * 30 - 1e-6) / 30, l = Math.hypot(tgt[0] - g[0], tgt[1] - g[1]), m = [g[0] + (tgt[0] - g[0]) / l * 12, g[1] + (tgt[1] - g[1]) / l * 12];
  SFX("fire", t); if (imp) SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  if (hitId) BW.hit(hitId, t + 0.5, { from: g, at: tgt, loss: 0.08, marks: 2, until: END + 1 }); return t; };
const TS1 = SHOT("g2", 1.08, FG.fg1, [-18, 26], false, "fg1");
const TS2 = SHOT("ga", 5.30, FG.fg3, [-22, 22], false, "fg3");
const TS3 = SHOT("g4", 7.06, [1348, 1012], [0, 26], true, "xii");   // "into the clearing behind it"
const TS4 = SHOT("g3", 10.36, FG.fg2, [-24, 20], false, "fg2");
const TS5 = SHOT("g5", 11.90, FG.fg3, [-20, 24], true);
BW.wipe("fg3", TS5 + 0.5, { from: HG.g5, at: FG.fg3, marks: 2, until: END + 1 });
const TS6 = SHOT("g2", 13.90, [1386, 948], [-26, 18], false);   // the Chancellor house shell
// "Stuart sent his infantry in again and again, wave after wave": four blue lunges at the works, one per beat (no musket fire)
const LUNGE = (id, t, from, to, hitRed) => { march(id, [from, to], t, 0.8, { trail: false, dustSize: 24, dustOp: 0.55 });
  BW.hit(id, t + 0.85, { from: [1262, to[1]], at: to, loss: 0.05, marks: 1, until: END + 1 });
  if (hitRed) BW.hit(hitRed, t + 0.8, { from: to, at: RED[hitRed] || FG[hitRed], loss: 0.06, marks: 1, until: END + 1 });
  march(id, [to, from], t + 1.1, 0.9, { trail: false, dustSize: 16, dustOp: 0.35 }); };
LUNGE("j3", W_.inf + 0.1, BL.j3, [1194, 852], "f1");
LUNGE("j2", W_.again + 0.1, BL.j2, [1198, 908]);
LUNGE("j3", W_.wave + 0.1, BL.j3, [1196, 850]);
LUNGE("j2", W_.wave + 1.0, BL.j2, [1200, 910], "f1");
PLACE_LABEL("Hazel Grove", [1189, 1024], 0.1, { dx: -40, dy: -122, size: 28, hold: 3.0 });   // F2 r1: "From Hazel Grove" (frame-0 words)
// "a shell hit a pillar of the Chancellor house": label, the house burns; "where Hooker stood, and knocked him senseless": his box hit, banner dips
PLACE_LABEL("Chancellor house", [1386, 948], W_.house + 0.05, { dx: 0, dy: 24, size: 26 });
bonfire(1386, 944, TS6 + 0.55, END + 1, 18);
focus([1400, 952], 60, W_.stood + 0.05, W_.knock + 1.6);
BW.hit("ii", W_.knock + 0.05, { from: [1386, 948], at: RED.ii, loss: 0.06, marks: 1, until: END + 1 });
BW.dip(HK, W_.knock + 0.1); SFX("hit", W_.knock + 0.1);
if (GD.var.audit) LABEL_AUDIT([1, 5, 9, 13, 17, 19.5], { show: true });
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 1.8, cwind: [-12, 12],
  capBoxes: [BW.capBox("target", [1250, 880, 1390, 1030], TS1 + 0.4, END + 1)] }) });
}
