// M2F (m2-7, m2-8), Stuart #25, MOVE 2 THE GUNS: ~10 AM the Union army falls back from the crossroads, the two halves of Lee's army meet at the
// burning Chancellor house, the ledger, method row 2; Jackson's death, Stuart back to the cavalry, the cliffhanger. Style W borrow look
// (LOCK v2 = r22), content only. No fire (no smoke preset needed: none set).
// Build (from stuart/): python3 kit/build_scene.py m2f chanc m2-7 m2-8 --borrow
// Map `chanc` (z14). Map px: Chancellorsville 1386,948; Fairview 1288,971; Hazel Grove 1189,1024; Bullock house 1355,822; the Rapidan /
//   Rappahannock run along the top of the map (north-west).
// FACTS (FACT_NOTES move 2): Fairview abandoned and the wings reunited at the burning Chancellor house shortly after 10 AM; losses Union ~17,304,
//   Confederate ~13,460 (whole battle, 30 Apr - 6 May); Jackson died 10 May 1863; Stuart back to the cavalry (Ewell / A. P. Hill got the corps:
//   not named, no tag); Brandy Station 9 June 1863 (the next move: not named here).
// ARCHIVE INSERT (archive_inserts.json): m2-7 "Stuart's men met Lee's" (~4.5) .. "one again." (~11.2): the coordinator splices the Chancellor
//   house ruins photograph over it; the map keeps moving underneath (the meeting holds after it, both banners up).
// Voice (voice.wav, scene s; pauses + syllable timing): "By about ten o'clock," 0-1.14 | "the Union army fell back from the crossroads."
//   1.46-3.72 | "Stuart's men met Lee's in the clearing around the burning Chancellor house," 4.50-8.51 | "and the two halves of Lee's army were
//   one again." 8.88-11.17 | "The battle cost the Union about seventeen thousand men," 11.87-15.10 ("seventeen thousand" ~13.4) | "and Lee about
//   thirteen thousand." 15.28-16.95 ("thirteen thousand" ~15.9) | "Rule two:" 17.66-18.35 | "find the high ground, and mass the guns."
//   18.89-21.02 ("mass the guns" ~20.1) || m2-8: "Jackson died on the tenth of May." 22.02-23.86 | "Lee gave his corps to another general,"
//   24.56-26.55 | "and Stuart went back to his cavalry." 26.77-28.68 | "A month later," 29.36-30.13 | "he would be surprised at dawn," 30.35-31.88 |
//   "in the largest cavalry battle of the war." 32.33-34.63 | to 36.19.
// Beats: frame 0 = m2e's last frame (1300,970 x1.9): the house burning, Hooker's banner dipped. "ten o'clock": the watch 10:00; "fell back
//   from the crossroads": the red boxes and guns withdraw north (arrows), Hooker's banner leaves; FORM 1 blue hatching of Fairview + the
//   crossroads; Stuart's boxes come up to Fairview, his banner to the crossroads; "met Lee's": Lee's boxes come in from the east, his banner;
//   "two halves of Lee's army": both banners pulse (under the archive insert, held after it); "The battle cost": the ledger CHANCELLORSVILLE
//   (THE ARMIES steps out), each number on its words; "Rule two": method card 2 (line 1 lit, slot 2 a placeholder), MASS THE GUNS on its words,
//   the Hazel Grove guns pulse; "Jackson died": evening light, the camera pulls wide, Jackson's banner small and grey (no movement), plaque
//   10 MAY 1863 on "tenth of May"; "another general": it fades; "Stuart went back to his cavalry": his box rides off north-west; "A month later":
//   plaque JUNE 1863; the camera drifts north-west toward the Rappahannock (no text on "dawn").
{
const P7 = "m2-7", P8 = "m2-8";
const _ph = [at(P7, "By about ten o'clock"), at(P7, "fell back from the crossroads"), at(P7, "Stuart's men met Lee's"), at(P7, "the two halves of Lee's army"),
  at(P7, "The battle cost"), at(P7, "seventeen thousand"), at(P7, "and Lee about"), at(P7, "thirteen thousand"), at(P7, "Rule two"), at(P7, "find the high ground"),
  at(P7, "mass the guns"), at(P8, "Jackson died"), at(P8, "tenth of May"), at(P8, "another general"), at(P8, "Stuart went back"), at(P8, "A month later"),
  at(P8, "surprised at dawn"), at(P8, "the largest cavalry battle")];   // phrases (checked to exist)
const W_ = { ten: 0.1, fell: 2.2, met: 4.55, lees: 5.3, halves: 9.3, cost: 11.9, u17: 13.4, lee: 15.3, c13: 15.9, rule: 17.68, high: 18.9, mass: 20.1,
  died: 22.05, may10: 23.0, another: 25.5, back: 26.8, month: 29.4, dawn: 30.4, largest: 32.4 };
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
LIGHT("dusk", W_.died + 0.1, 3.0, 0.25);   // full r2 A5: capped at 0.25 (0.4 went brown and speckled)
camera([[0, 1300, 970, 1.9], [W_.fell, 1305, 960, 1.9], [W_.met, 1350, 905, 1.6, "power2.inOut"], [W_.rule, 1355, 905, 1.6],
  [W_.high + 0.6, 1230, 960, 1.75, "power2.inOut"], [W_.died, 1225, 965, 1.75], [W_.another, 1250, 860, 1.2, "power2.inOut"],
  [W_.month, 1180, 780, 1.15, "sine.inOut"], [END, 1080, 680, 1.12, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// the watch continues from m2e (9:00), on screen at frame 0; 10:00 on its words
BW.time(0, { hands: "09:00", header: "3 MAY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w && w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].filter(Boolean).forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }
BW.time(W_.ten + 0.05, { hands: "10:00", header: "3 MAY 1863" }); SFX("tick", W_.ten + 0.15);
BW.date("10 MAY 1863", W_.may10 + 0.05); SFX("tick", W_.may10 + 0.15);
BW.date("JUNE 1863", W_.month + 0.1); SFX("tick", W_.month + 0.2);
const ARMIES = [{ name: "Confederates", sub: "Lee's army", color: "#2c57b7" }, { name: "Union", sub: "Hooker's army", color: "#bc2528" }];
BW.legend(0, W_.cost - 0.25, [{ name: "Confederates", sub: "Stuart, Jackson's corps", color: "#2c57b7" }, ARMIES[1]]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }
BW.legend(W_.died + 0.6, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 (as m2e ends)
const RED = { v: [1318, 862], ii: [1480, 962], xii: [1322, 1042], iii: [1352, 1102], f1: [1272, 860] };
Object.entries(RED).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: id === "f1" ? "XX" : "XXX" }));
const FG = { fg1: [1306, 922], fg2: [1332, 990], fg4: [1362, 900] };
Object.entries(FG).forEach(([id, p]) => UNIT(id, "british", p, "artillery", { ech: "" }));
const HK = BANNER("hooker", "Joseph Hooker", "gb", "ii", 0, { side: "ne", until: W_.fell + 1.6 });
gsap.set(HK, { rotation: -32, transformOrigin: "0% 100%", opacity: 0.6 });   // dipped (m2e "knocked him senseless")
const TR = TRENCH([[1232, 828], [1240, 880], [1246, 932], [1238, 990]], 0, { side: "british", enemy: [1120, 900] });
tl.to(TR, { opacity: 0, duration: 1.2 }, W_.fell + 1.0);   // the works abandoned
const BL = { j3: [1110, 850], j2: [1114, 906], j1: [1192, 1162], r1: [1052, 870], r2: [1050, 948] };   // = m2e end (F2 r1)
Object.entries(BL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
UNIT("st", "allies", [1000, 906], "cavalry", { ech: "" });
const ST = BANNER("stuart", "Jeb Stuart", "sc", "st", 0, { side: "nw" });
const HG = { ga: [1185, 1032], g2: [1162, 990], g3: [1120, 1013], g4: [1143, 1055], g5: [1166, 1097], g6: [1098, 1060], g7: [1078, 1012] };
Object.entries(HG).forEach(([id, p]) => UNIT(id, "allies", p, "artillery", { ech: "" }));
bonfire(1386, 944, 0, END + 1, 18);
// ---------------------------------------------------------------------------------------------------------------------------------
// "the Union army fell back from the crossroads": the red boxes and guns withdraw north (arrows); FORM 1 blue hatching of Fairview + crossroads
const RN = { f1: [1236, 772], v: [1296, 764], fg1: [1336, 716], xii: [1372, 792], fg2: [1410, 730], ii: [1452, 796], fg4: [1480, 740], iii: [1520, 810] };
Object.entries(RN).forEach(([id, p], i) => { const p0 = RED[id] || FG[id]; march(id, [p0, p], W_.fell + 0.1 + i * 0.12, 2.4, { trail: false, dustSize: 20, dustOp: 0.45 }); });
arw({ pts: [[1310, 960], [1312, 890], [1310, 820]], side: "rome", t: W_.fell + 0.2, dur: 1.2, width: AW(1.9, 9) });
arw({ pts: [[1420, 1000], [1440, 920], [1450, 840]], side: "rome", t: W_.fell + 0.4, dur: 1.2, width: AW(1.9, 9) });
HATCH([[1216, 846], [1440, 872], [1462, 1010], [1330, 1084], [1212, 1034]], "allies", W_.fell + 1.4, { hold: 2.4 });
// Stuart's boxes come up onto Fairview; his banner rides to the crossroads
march("j3", [BL.j3, [1200, 870], [1262, 900]], W_.fell + 0.9, 2.2, { trail: false, dustSize: 20, dustOp: 0.45 });
march("j2", [BL.j2, [1220, 950], [1296, 984]], W_.fell + 1.1, 2.2, { trail: false, dustSize: 20, dustOp: 0.45 });
march("j1", [BL.j1, [1290, 1080], [1336, 1056]], W_.fell + 1.3, 2.0, { trail: false, dustSize: 20, dustOp: 0.45 });
march("st", [[1000, 906], [1120, 912], [1210, 920], [1290, 934], [1356, 1000]], W_.met - 0.3, 3.4, { trail: false, dustSize: 16, dustOp: 0.4 });
// "Stuart's men met Lee's ... the two halves of Lee's army were one again": Lee's boxes come in from the east, his banner; both banners pulse
const LE = { l1: [[1780, 1066], [1470, 1036]], l2: [[1800, 1000], [1478, 968]] };
Object.entries(LE).forEach(([id, pts], i) => { UNIT(id, "allies", pts[0], "infantry", { ech: "XX", t: W_.met + 0.05 + i * 0.12 });
  march(id, pts, W_.met + 0.3 + i * 0.15, 3.0, { trail: false, dustSize: 20, dustOp: 0.45 }); });
const LEE = BANNER("lee", "Robert E. Lee", "sc", "l2", W_.lees + 0.05, { side: "ne" });
PULSE(LEE.firstElementChild, W_.halves + 0.1, 1.12); PULSE(ST.firstElementChild, W_.halves + 0.25, 1.12);
["l1", "l2", "j1", "j2", "j3"].forEach((id, i) => PULSE(BLK(id), W_.halves + 1.0 + i * 0.07, 1.15));
// the ledger (THE ARMIES stepped out), each number on its words
BW.O.ledger.show(W_.cost - 0.05, { title: "CHANCELLORSVILLE", sub: "30 April - 6 May 1863 · killed, wounded and missing" });
BW.rowParts("red", [["Union: ", W_.cost + 0.1], ["about 17,000", W_.u17 + 0.05]]);
BW.rowParts("blue", [["Confederates: ", W_.lee + 0.05], ["about 13,000", W_.c13 + 0.05]]);
BW.O.ledger.hide(W_.rule - 0.2);
// "Rule two: find the high ground, and mass the guns": method card 2 (line 1 lit, slot 2 a dim placeholder until its words); the guns pulse
GG.METHOD = ["KEEP GOING", "MASS THE GUNS", "HOLD THE HILL"]; GG.METHOD_TITLE = "THE STUART METHOD";
const MC = GG.method(2, W_.rule + 0.1, W_.died + 1.4, [W_.rule + 0.3, W_.mass + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "150px";
{ const R2 = MC.querySelectorAll(".row.lit")[1], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">2</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R2.offsetLeft}px;top:${R2.offsetTop}px`;
  R2.parentNode.insertBefore(PH, R2); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, W_.mass + 0.05); }
focus([1140, 1040], 90, W_.high + 0.1, W_.mass + 1.8);
Object.keys(HG).forEach((id, i) => PULSE(BLK(id), W_.mass + 0.15 + i * 0.06, 1.2));
// "Jackson died on the tenth of May": his banner small and grey, still (no movement); "another general": it fades
const JK = BANNER("jackson", "Stonewall Jackson", "sc", [1090, 880], W_.died + 0.3, { side: "up", until: W_.another + 0.6 });
gsap.set(JK, { filter: "grayscale(1) brightness(0.85)", scale: 0.8, transformOrigin: "50% 100%" });
// "and Stuart went back to his cavalry": his box rides off north-west (toward the Rappahannock); the camera drifts after it
march("st", [[1356, 1000], [1290, 934], [1200, 900], [1080, 820], [960, 700], [860, 600]], W_.back + 0.1, 7.6, { trail: false, dustSize: 18, dustOp: 0.4, n: 40 });
if (GD.var.audit) LABEL_AUDIT([1, 4, 8, 12, 18, 23, 27, 31, 35], { show: true });
}
