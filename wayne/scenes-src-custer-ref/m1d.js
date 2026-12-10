// M1D (m1-5), Custer #23, MOVE 1 THE COUNTERCHARGE: the great mounted column (Hampton + Fitz Lee) at ~3 PM, Custer's guns, the head-on charge of
// the 1st Michigan, the flank attacks, the column breaks back to Cress Ridge. Style W borrow look (lock v2 = r22), smoke preset "cannon" (no volleys).
// Build (from custer/): python3 kit/build_scene.py m1d gettys m1-5 m1-5 --borrow
// FACTS (FACT_NOTES): Hampton + Fitz Lee's mounted column mid-afternoon [H time: "about three"]; Pennington's battery (Custer's own guns) fired
//   into it; Custer led the 1st Michigan (with Col. Town) head on [V]; horses "turned end over end" [V]; Union squadrons into the flanks
//   (3rd Pennsylvania, 1st New Jersey, McIntosh) [S]; the column broke back to Cress Ridge.
// gettys map px: Cress Ridge 1805,493; Hampton monument 1803,530; Michigan monument (where the 1st Michigan met the column) 1845,687; Rummel 1785,594.
// m1-5 (close, s 2.6): frame 0 = the red column (2 wide x 4 deep) on Cress Ridge, the blue Michigan boxes south of the fields, the gun boxes.
//   "about three": the watch 3:00; "Pickett's Charge was going in": caption; "Stuart threw in his best brigades": his banner, the column comes
//   off the ridge (march, dust); "Custer's own guns tore holes": two shots (BW.cannon, in the voice pauses), impacts in the column (hits);
//   "But Custer did not wait": his banner on the 1st Michigan; "Instead": it charges head-on (dust); "crashed together": BW.hit both + shake;
//   "other Union squadrons ... from the sides": two blue boxes ride into both flanks; "It broke": the head routs, the rest streams back to the
//   ridge; "Cress Ridge": FORM 1 blue hatching on the field held.
// Voice pauses (silencedetect, scene s): 2.89-3.22, 5.33-5.67, 7.66-8.44, 11.73-12.31, 14.03-14.59, 15.17-15.39, 18.11-18.59, 23.28-23.88,
//   25.33-25.78, 29.22-29.72, 30.29-30.66, 32.60-.
{
const P = "m1-5";
const T_3 = at(P, "At about three"), T_PC = Math.max(at(P, "Pickett's Charge was going in"), 3.3), T_STU = Math.max(at(P, "Stuart threw in"), 5.7),   // the kit estimate runs early in this long first sentence: floors from the voice pauses (", while" ends 3.22, "going in," 5.67)
  T_COL = at(P, "one great column"),
  T_GUNS = at(P, "Custer's own guns"), T_KEPT = at(P, "kept coming"), T_BUT = at(P, "But Custer did not wait"), T_INST = at(P, "Instead, he led"),
  T_1MI = at(P, "1st Michigan"), T_CRASH = at(P, "crashed together"), T_END = at(P, "end over end"), T_OTHER = at(P, "other Union squadrons"),
  T_SIDES = at(P, "from the sides"), T_BROKE = at(P, "It broke"), T_CR = at(P, "back to Cress Ridge");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.25 });
camera([[0, 1838, 680, 3.0], [1.8, 1824, 600, 2.55, "power2.inOut"], [T_STU, 1824, 604, 2.6], [T_BUT, 1830, 626, 2.7, "power2.inOut"], [T_CRASH + 0.8, 1836, 636, 2.95, "power2.inOut"],
  [T_OTHER, 1834, 630, 2.85], [T_BROKE, 1826, 612, 2.6, "power2.inOut"], [END, 1822, 606, 2.55]]);
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAG0 = (id) => { const tg = B.units[id].el.querySelector(".tag"); if (!tg) return; tl.getTweensOf(tg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(tg, { autoAlpha: 1 }); };   // cut continuity: a tag the previous scene ends with is up at frame 0 (no 0.3 s blink)
BW.dateNow("JULY 1863");
BW.time(0, { hands: "13:00", header: "JULY 1863" });
{ const pc = BW.O.root.querySelector(".pclock"); let w = BW.O.root.querySelector(".hh"); while (w.parentElement !== pc.parentElement) w = w.parentElement;
  [pc, w].forEach((el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, y: 0 }); }); }   // cut continuity (audit): the watch is up at frame 0
BW.time(T_3 + 0.05, { hands: "15:00", header: "JULY 1863" }); SFX("tick", T_3 + 0.15);
BW.legend(0, END + 1, [{ name: "Union", sub: "Gregg + Custer", color: "#2c57b7" }, { name: "Confederates", sub: "Stuart's cavalry", color: "#bc2528" }]);
{ const lg = BW.O.root.querySelector(".legend"); tl.getTweensOf(lg).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(lg, { autoAlpha: 1, y: 0 }); }   // cut continuity (audit): THE ARMIES up at frame 0
B.caption("PICKETT'S CHARGE IS GOING IN", T_PC + 0.05, T_PC + 2.6);
// ---------------------------------------------------------------------------------------------------------------------------------
// the red column: 2 wide x 4 deep on Cress Ridge (head = row 0, south end), moving SSE toward the Michigan line
const DIR = [0.17, 0.985], NRM = [-0.985, 0.17], HEAD0 = [1808, 548], HEADF = [1830, 636];
const SLOT = (h, r, c) => { const lat = 20 * (c ? 1 : -1) + (r % 2 ? 7 : -5), lon = 30 * r + (c ? 9 : 0);   // audit: a staggered column of twos, not a 2 x 4 block (STYLE_LOCK 2f)
  return [h[0] - DIR[0] * lon + NRM[0] * lat, h[1] - DIR[1] * lon + NRM[1] * lat]; };   // audit: boxes >= ~60 px apart (was 25 / 14: 15-20 px gaps)
// cut continuity (audit): frame 0 = m1c's last frame (camera, units, Custer's banner, the light on the empty field); over "At about three" the
// camera pulls back to the ridge, m1c's four red boxes ride up into the head of the column and the rest of the column comes over the ridge
const KS = { k00: [1835, 606], k01: [1791, 616], k11: [1747, 604], k10: [1874, 606] };
const CIDS = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const id = `k${r}${c}`; CIDS.push([id, r, c]);
  if (KS[id]) { UNIT(id, "british", KS[id], "cavalry", { ech: "II", ...(id === "k10" ? { name: "1ST VIRGINIA", nameAt: 0 } : {}) });
    march(id, [KS[id], SLOT(HEAD0, r, c)], 0.25 + r * 0.15, 1.8, { dustSize: 18, dustOp: 0.3, trail: false }); }
  else UNIT(id, "british", SLOT(HEAD0, r, c), "cavalry", { ech: "II", t: 0.8 + (r - 2) * 0.2 + c * 0.1 }); }
TAG0("k10"); { const tg = B.units.k10.el.querySelector(".tag"); if (tg) tl.to(tg, { autoAlpha: 0, duration: 0.4 }, 0.6); }
UNIT("gr", "british", [1846, 530], "artillery", { ech: "" }); hideU(["gr"], 0.4);
UNIT("m7", "allies", [1830, 778], "cavalry", { ech: "II", name: "7TH MICHIGAN", nameAt: 0 }); TAG0("m7"); hideU(["m7"], 0.7);
BANNER("custer", "George A. Custer", "us", "m7", 0, { side: "nw", until: 0.6 });
{ gsap.set(FS, { x: 1866, y: 686, r: 80, k: 1 }); focApply(); tl.fromTo(FS, { k: 1 }, { k: 0, duration: 0.8, onUpdate: focApply, immediateRender: false }, 0.2); }
// Union: the Michigan boxes south of the fields, the 1st Michigan at the monument, the guns, McIntosh's squadrons on the flanks (waiting in the woods' lee)
UNIT("b5", "allies", [1754, 721], "cavalry", { ech: "II" }); UNIT("b7", "allies", [1802, 729], "cavalry", { ech: "II" });
march("b5", [[1754, 721], [1750, 708]], 0.3, 1.2, { dust: false, trail: false }); march("b7", [[1802, 729], [1800, 730]], 0.3, 1.2, { dust: false, trail: false });
const M1 = [1846, 704];
UNIT("m1", "allies", [1850, 739], "cavalry", { ech: "II", name: "1ST MICHIGAN", nameAt: T_1MI + 0.05 }); march("m1", [[1850, 739], M1], 0.4, 1.4, { dust: false, trail: false });
const G1 = [1916, 758], G2 = [1958, 732];   // audit: the guns a little SE, clear of Custer's banner on the 1st Michigan
UNIT("p1", "allies", [1912, 768], "artillery", { ech: "" }); march("p1", [[1912, 768], G1], 0.4, 1.2, { dust: false, trail: false }); UNIT("p2", "allies", G2, "artillery", { ech: "", t: 1.0 });
UNIT("fe", "allies", [1940, 600], "cavalry", { ech: "II", t: T_OTHER - 0.4 }); UNIT("fw", "allies", [1700, 596], "cavalry", { ech: "II", t: T_OTHER - 0.25 });
["b5", "b7"].forEach((id, i) => B.move(id, 2.2 + i * 0.4, 5, ...(i ? [1804, 724] : [1754, 702])));
// "Stuart threw in his best brigades": his banner on the ridge behind the column; it comes off the ridge (two legs: walk, then the charge)
const STU = BANNER("stuart", "Jeb Stuart", "gb", [1768, 512], T_STU + 0.05, { side: "west" });
const MID = [HEAD0[0] + (HEADF[0] - HEAD0[0]) * 0.45, HEAD0[1] + (HEADF[1] - HEAD0[1]) * 0.45];
CIDS.forEach(([id, r, c]) => { march(id, [SLOT(HEAD0, r, c), SLOT(MID, r, c)], T_COL - 0.3, T_BUT - T_COL + 0.3, { dustSize: 22, dustOp: 0.4, trail: false });
  march(id, [SLOT(MID, r, c), SLOT(HEADF, r, c)], T_BUT + 0.05, T_CRASH - T_BUT + 0.3, { dustSize: 26, dustOp: 0.5, trail: false }); });
// "Custer's own guns tore holes in it": two shots in the voice pauses, impacts in the column (hits on the boxes there)
const POS = (r, c, t) => { const k = Math.min(1, Math.max(0, (t - (T_COL - 0.3)) / (T_BUT - T_COL + 0.3))); return SLOT([HEAD0[0] + (MID[0] - HEAD0[0]) * k, HEAD0[1] + (MID[1] - HEAD0[1]) * k], r, c); };
const SHOT = (gun, g, tw, id, r, c, off) => { const t = Math.ceil(tw * 30 - 1e-6) / 30, m = [g[0] - 6, g[1] - 4], tgt = POS(r, c, t + 0.5);
  SFX("fire", t); SFX("impact", t + 0.5); BW.cannon(m, t, tgt, { unit: gun, impact: 0.5, target: tgt, impactOff: off });
  BW.hit(id, t + 0.5, { from: g, at: tgt, loss: 0.18, marks: 2, shaken: true, until: END }); return t; };
const TS1 = SHOT("p1", G1, 7.75, "k11", 1, 1, [16, -6]);
const TS2 = SHOT("p2", G2, 11.75, "k21", 2, 1, [18, 4]);   // audit: fire 11.767, impact 12.267 (pause 11.74-12.31)
// "But Custer did not wait": his banner on the 1st Michigan; "Instead": it charges straight at the head of the column
const CUS = BANNER("custer", "George A. Custer", "us", "m1", T_BUT + 0.05, { side: "se" });
const M1F = [1836, 664];
march("m1", [M1, M1F], T_INST + 0.15, T_CRASH - T_INST + 0.1, { dustSize: 28, dustOp: 0.55, trail: false });
// "crashed together": both hit hard, the screen shakes
const TC = T_CRASH + 0.25;
BW.hit("m1", TC, { from: HEADF, at: M1F, loss: 0.1, marks: 2, until: END });
["k00", "k01"].forEach((id, c) => BW.hit(id, TC + 0.06 + c * 0.06, { from: M1F, at: SLOT(HEADF, 0, c), loss: 0.14, marks: 2, shaken: true, until: END }));
K.shake(TC, 5, 0.35); PULSE(CUS.firstElementChild, TC + 0.1, 1.15);
// "other Union squadrons rode into the column from the sides": both flanks
const FE = SLOT(HEADF, 1, 0), FW = SLOT(HEADF, 1, 1);
march("fe", [[1940, 600], [1900, 606], [FE[0] + 26, FE[1]]], T_OTHER + 0.1, T_SIDES - T_OTHER + 0.5, { dustSize: 26, dustOp: 0.5, trail: false });
march("fw", [[1700, 596], [1740, 604], [FW[0] - 26, FW[1]]], T_OTHER + 0.25, T_SIDES - T_OTHER + 0.45, { dustSize: 26, dustOp: 0.5, trail: false });
BW.hit("k10", 29.3, { from: [FE[0] + 26, FE[1]], at: FE, loss: 0.12, marks: 2, shaken: true, until: END });
BW.hit("k11", 29.36, { from: [FW[0] - 26, FW[1]], at: FW, loss: 0.12, marks: 2, until: END });
// "It broke": the head and the hit middle rout; the rear streams back to the ridge
["k00", "k01", "k10", "k11"].forEach((id, i) => BW.rout(id, T_BROKE + 0.1 + i * 0.12, { dir: [-0.15, -1], n: 4, seed: 40 + i }));
["k20", "k21", "k30", "k31"].forEach((id, i) => { const [, r, c] = CIDS.find((q) => q[0] === id);
  march(id, [SLOT(HEADF, r, c), [1846 - c * 56, 524 - c * 4 + (r - 2) * 42]], T_BROKE + 0.3 + i * 0.1, 2.6, { dustSize: 22, dustOp: 0.4, trail: false }); });
march("m1", [M1F, [1834, 640]], T_BROKE + 0.6, 1.6, { dust: false, trail: false });
// "back to Cress Ridge": FORM 1 blue hatching on the field held (the ground between the ridge and the Hanover Road side)
HATCH([[[1748, 570], [1880, 566], [1912, 640], [1900, 702], [1760, 700], [1730, 640]]], "allies", T_CR + 0.2);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32], { show: true });
// ---------------------------------------------------------------------------------------------------------------------------------
// full r1 (critic A6): at K = 1 / 2.6 (= the camera scale at 7.77 / 11.77, s 2.62 / 2.70) the two clouds live on screen 6-10 s here and
// LOCK: K = 1 / the camera scale at the shots (~2.6); the two clouds live 6-10 s side by side and grow as the locked cloud does (critic A noted 2-3 boxes; owner backlog, decision 23)
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 2.6, cwind: [12, 12],
  capBoxes: [BW.capBox("target", [1760, 520, 1880, 660], TS1 + 0.4, TS2 + 4.0)] }) });
}
