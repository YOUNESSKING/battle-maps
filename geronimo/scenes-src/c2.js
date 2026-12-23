// coordinator (pilot v2 gate, = littlebighorn c2 / hancock m2e): every volley opens with ONE shot on a frame start, the ripple follows 2 frames later;
// flash-sync camera holds (the camera stands still from 0.13 s before each volley start to 0.03 s after it).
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
// C2 (c-2), Battle 29 "Geronimo Was Never Caught". Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset (musket.day: carbines).
// Build (from geronimo/): python3 kit/build_scene.py c2 border c-2 c-2 --borrow
// Map `border` (z9, 3.82 px/km). Map px (kit/PLACES.md): Fort Huachuca 1041,639; Tombstone 1142,570 / Bisbee 1193,684 / Fronteras 1326,918 / Bavispe 1553,1095
//   (painted towns: boxes >= 20 px off); Fort Bowie 1373,385; Chiricahua Mtns 1425,514; Dragoons 1160,503; Peloncillos 1520,576; the border y ~733;
//   Sierra de Teras 1501,973; the May fights (LYT estimates, FACT_NOTES part1 C): Santa Cruz, Sonora ~949,772 (Hatfield, 15 May) and the Pinito Mountains
//   ~877,832 (Lebo, 3 May), both in northern Sonora west of the band's usual ground.
// FACTS (FACT_NOTES part1 C; OWNER_DECISIONS 5): the band = fewer than forty, about half women and children; five months (Apr-Sept 1886); two May fights
//   in Sonora in which soldiers were killed; Miles's heliograph chain (27 stations, ch2-2: here only "a chain of mirrors", no number); Mexican troops on the
//   band's trail (NO number); Lawton's column reported 3,041 miles (spoken here: "more than three thousand miles" -> the card says what is spoken).
// Voice (voice_kokoro.wav silences + char timing, scene s = film s - 18.46): "About half of that band were women and children." 0.08-2.51 ("women" ~1.5) |
//   "For five months, the Army chased them through the Sierra Madre." 3.11-6.49 ("Sierra Madre" ~5.74) | "Twice that May," 7.11-7.91 ("May" ~7.6) |
//   "cavalry caught up with them in Sonora," 8.22-10.25 ("Sonora" ~9.88) | "and soldiers died in the shooting." 10.47-12.31 | pause 12.31-12.97 (THE
//   FIGHTS) | "Then the band was gone again." 12.97-14.46 | "The Army kept after them," 14.93-16.25 | "with a chain of mirrors flashing signals from
//   mountaintop to mountaintop," 16.68-20.78 ("mirrors" ~17.7, "mountaintop" ~19.0) | "while Mexican troops hunted them from the south." 21.34-23.69
//   ("Mexican troops" ~21.63, "from the south" ~22.97) | "One column alone reported more than three thousand miles of marching and scouting." 24.54-29.50
//   ("three thousand miles" ~26.75) | "It never managed to catch them." 30.09-31.57 | silence to 32.33.
// Beats: frame 0 = c1's last framing (border x1.55 at 1478,712); the band (3 small red mounted boxes) in the mountains south of the line, a blue column
//   (2 cavalry boxes + a pack-train wagon) near Fort Huachuca; "women and children": small red family marks pop beside the band; "the Army chased them":
//   the band runs west across Sonora, the blue column follows south over the line; label SIERRA MADRE on its word; "Twice that May": plaque MAY 1886;
//   "Sonora": label; two blue cavalry boxes catch the band at two places (Santa Cruz, the Pinito Mountains); THE FIGHTS in the pause after "shooting":
//   short carbine exchanges (blue, red reply, blue; auto-aim, no hit shake, no deaths shown); "gone again": the band slips away south-east into the
//   mountains; "kept after them": the column follows; "mirrors": the camera pulls back north and six heliograph glints flash from peak to peak on the US
//   side (gold sparkles, linked by thin ink lines, a focus pulse); "Mexican troops": three GREY boxes close from the south, tag MEXICAN TROOPS, THE ARMIES
//   gains its grey row; "One column alone": an ink trace of one column's long snaking route from Fort Huachuca deep into Sonora; card MORE THAN 3,000
//   MILES on "three thousand miles" (alone: THE ARMIES out); "It never managed to catch them": the band slips away east, THE ARMIES back.
{
const P = "c-2";
const _p = [at(P, "women and children"), at(P, "For five months"), at(P, "Sierra Madre"), at(P, "Twice that May"), at(P, "Sonora"), at(P, "died in the shooting"),
  at(P, "gone again"), at(P, "kept after them"), at(P, "mirrors"), at(P, "mountaintop to mountaintop"), at(P, "Mexican troops"), at(P, "from the south"),
  at(P, "One column alone"), at(P, "three thousand miles"), at(P, "never managed to catch them")];   // (the phrases, checked to exist)
const W_ = { women: 1.5, five: 3.11, chased: 4.4, sm: 5.74, twice: 7.11, may: 7.6, cav: 8.22, sonora: 9.88, died: 10.47, gone: 12.97, kept: 14.93,
  mirrors: 17.69, peaks: 19.04, mex: 21.63, south: 22.97, col: 24.54, miles: 26.75, never: 30.09 };   // measured onsets
const VA = 12.36;   // the voice pause 12.31-12.97 (the fights)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "afternoon", lightK: 0.15 });
const KEYS = [[0, 1478, 712, 1.55], [2.9, 1420, 850, 1.47, "sine.inOut"], [W_.cav, 1020, 815, 1.55, "power1.inOut"], [VA - 0.3, 950, 800, 1.62, "sine.inOut"],
  [W_.kept, 1130, 880, 1.45, "sine.inOut"], [W_.mirrors - 0.3, 1270, 610, 1.15, "power2.inOut"], [20.9, 1280, 640, 1.16, "sine.inOut"],
  [W_.mex - 0.1, 1380, 960, 1.36, "power2.inOut"], [W_.col - 0.1, 1385, 965, 1.37, "sine.inOut"], [W_.col + 1.0, 1230, 960, 1.2, "power2.inOut"],
  [W_.never - 0.2, 1250, 975, 1.22, "sine.inOut"], [END, 1440, 980, 1.3, "sine.inOut"]];
CAM_KEYS = KEYS;   // CAM_AT (VFRONT) reads the path before camera() at the end (after the volleys fill _VT)
// ---------------------------------------------------------------------------------------------------------------------------------
const VFRONT = (boxes, foe, t0, o = {}) => { const s = CAM_AT(t0)[2], m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = (o.wide ?? 26) / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(6, Math.min(14, Math.round(14 * L * s / 320))), span = o.span ?? Math.max(0.14, n / 80); const { span: _sp, wide: _wd, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, oo); };
const BLK = (id) => B.units[id].el.querySelector(".blk");
// Mexican troops = a third, neutral side: grey box + grey tag (the film's shared GREY pattern, as k1a/k2c/k3b)
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) { g.style.background = "#6f6c66"; g.style.filter = "none"; } };
const DUST = { trail: false, dustSize: 8, dustOp: 0.4 };
// a small pin moved along waypoints (the family marks travel with the band)
const MOVEP = (el, pts, t, dur) => { let L = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(l); L += l; }
  let tt = t; ls.forEach((l, i) => { const d = dur * l / (L || 1); tl.to(el, { left: pts[i + 1][0], top: pts[i + 1][1], duration: d, ease: "none" }, tt); tt += d; }); };
// plaque: 1886 (c1's year); "Twice that May": MAY 1886 (no day spoken)
BW.dateNow("1886");
BW.date("MAY 1886", W_.may); SFX("tick", W_.may + 0.1);
// THE ARMIES: two rows until the Mexican troops are named; then three; out for the card; back on the last line
const A2 = [{ name: "US Army", color: "#2c57b7" }, { name: "Chiricahua Apache", color: "#bc2528" }];   // fix pilot r1 (critic B 5): no subtitles
const A3 = [...A2, { name: "Mexican troops", color: "#8d8a82" }];
BW.legend(0, W_.mex - 0.2, A2); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(W_.mex + 0.35, W_.miles - 0.45, A3);
BW.legend(W_.never + 0.1, END + 1, A3);
// ---------------------------------------------------------------------------------------------------------------------------------
// the band (red, mounted, small) in the mountains south of the line; its route west across Sonora, then away south-east, then east
const RS = { r0: [1452, 892], r1: [1510, 916], r2: [1480, 962] };
const RF = { r0: [960, 792], r1: [880, 852], r2: [936, 890] };                         // the two fight places (Santa Cruz / the Pinito Mountains)
const RVIA = { r0: [[1250, 850], [1060, 800]], r1: [[1300, 872], [1000, 850]], r2: [[1270, 910], [1040, 900]] };   // north of Fronteras (>= 50 px off it)
const RG = { r0: [1420, 960], r1: [1478, 990], r2: [1442, 1030] };                    // "gone again": back into the mountains (Sierra de Teras)
const RGV = { r0: [[1120, 880], [1300, 940]], r1: [[1060, 930], [1320, 975]], r2: [[1100, 950], [1290, 1010]] };
const RE = { r0: [1600, 952], r1: [1664, 982], r2: [1628, 1026] };                    // "never managed to catch them": away east (off Bavispe)
Object.entries(RS).forEach(([id, p]) => UNIT(id, "british", p, "cavalry", { ech: "", t: 0 }));   // fix pilot r1 (critic B 9): on screen from the first frame
gsap.set(Object.keys(RS).map(BLK), { scale: 0.82 });
Object.keys(RS).forEach((id, i) => march(id, [RS[id], ...RVIA[id], RF[id]], W_.five + 0.1 + 0.1 * i, W_.died - W_.five - 0.6 - 0.1 * i, DUST));
Object.keys(RS).forEach((id, i) => march(id, [RF[id], ...RGV[id], RG[id]], W_.gone + 0.1 + 0.08 * i, 4.6, { ...DUST, dustOp: 0.5 }));
Object.keys(RS).forEach((id, i) => march(id, [RG[id], RE[id]], W_.never + 0.15 + 0.08 * i, 2.2, DUST));
// "women and children": the family marks beside the band (small red marks, no boxes), travelling with it
const FAM = [[1470, 942], [1500, 948], [1530, 948], [1515, 985]];
const FAMV = [[[1280, 878], [1000, 822]], [[1300, 890], [1020, 838]], [[1310, 905], [990, 866]], [[1290, 930], [1010, 905]]];
const FAMG = [[1400, 1000], [1460, 1020], [1502, 1006], [1470, 1060]];
const FAME = [[1580, 990], [1640, 1018], [1690, 1004], [1660, 1060]];
const FAM_EL = FAM.map(([x, y], i) => { const el = pinS(GG.pin(`<div style="width:11px;height:11px;border-radius:50%;background:#bc2528;border:2px solid #15130f;box-shadow:0 1px 3px rgba(0,0,0,.5)"></div>`, x, y, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, W_.women + 0.08 * i); return el; });
FAM_EL.forEach((el, i) => { MOVEP(el, [FAM[i], ...FAMV[i]], W_.five + 0.3, W_.died - W_.five - 0.6);
  MOVEP(el, [FAMV[i][1], [FAMV[i][1][0] + 120, FAMV[i][1][1] + 90], FAMG[i]], W_.gone + 0.05, 4.5);
  MOVEP(el, [FAMG[i], FAME[i]], W_.never + 0.1, 2.2); });
// the blue column near Fort Huachuca: 2 cavalry boxes + the pack train (wagon); it follows the band south over the line
const BS = { b0: [1086, 628], b1: [1030, 660], w0: [1112, 690] };   // fix pilot r1 (critic A 10): ~40 px north of the line, so the crossing reads as a move
const BF = { b0: [952, 734], b1: [836, 806], w0: [1006, 712] };                       // the fights: b0 north of r0, b1 north-west of r1 (~57-60 map px = ~95 screen px)
const BK = { b0: [1236, 908], b1: [1176, 940], w0: [1104, 900] };                    // "kept after them": south-east on the band's trail
const BL = { b0: [1318, 944], b1: [1256, 972], w0: [1180, 930] };                    // "One column alone": on, slowly (stops >= 90 px off the band)
UNIT("b0", "allies", BS.b0, "cavalry", { ech: "", t: 0 }); UNIT("b1", "allies", BS.b1, "cavalry", { ech: "", t: 0 }); UNIT("w0", "allies", BS.w0, "supply", { ech: "", t: 0 });
gsap.set(BLK("w0"), { scale: 0.82 });
march("b0", [BS.b0, [1040, 700], BF.b0], W_.chased, W_.died - W_.chased - 0.2, DUST);
march("b1", [BS.b1, [960, 740], BF.b1], W_.chased + 0.15, W_.died - W_.chased - 0.2, DUST);
march("w0", [BS.w0, [1060, 700], BF.w0], W_.chased + 0.3, W_.died - W_.chased, { ...DUST, dustOp: 0.3 });
march("b0", [BF.b0, [1060, 830], BK.b0], W_.kept - 0.4, 2.6, DUST);
march("b1", [BF.b1, [1000, 880], BK.b1], W_.kept - 0.3, 2.7, DUST);
march("w0", [BF.w0, [1020, 820], BK.w0], W_.kept - 0.2, 2.8, { ...DUST, dustOp: 0.3 });
["b0", "b1", "w0"].forEach((id, i) => march(id, [BK[id], BL[id]], W_.col + 0.2 + 0.1 * i, 4.4, { ...DUST, dustOp: 0.3 }));
// labels on their words (~3.5 s)
PLACE_LABEL("Sierra Madre", [1500, 1060], W_.sm, { size: 38 });
PLACE_LABEL("Sonora", [1110, 800], W_.sonora, { size: 38 });
// THE FIGHTS (the pause after "died in the shooting"): blue at Santa Cruz, the band's reply at the Pinito Mountains, blue there (auto-aim, no shake)
VFRONT([BF.b0], RF.r0, VA, { seed: 291, span: 0.14 });
VFRONT([RF.r1, RF.r2], BF.b1, VA + 0.17, { seed: 292, span: 0.14 });
VFRONT([BF.b1], RF.r1, VA + 0.34, { seed: 293, span: 0.14 });
// "a chain of mirrors": heliograph glints from peak to peak on the US side (gold sparkles), linked by thin ink lines; a focus pulse on the chain
const HS = { H: [1041, 618], M: [1222, 660], D: [1158, 498], C: [1428, 512], B: [1380, 372], P: [1532, 566] };
const HT = { H: W_.mirrors, M: W_.mirrors + 0.45, D: W_.mirrors + 0.9, C: W_.peaks, B: W_.peaks + 0.45, P: W_.peaks + 0.9 };
const GLINT = `<svg width="34" height="34" viewBox="-17 -17 34 34" style="display:block;overflow:visible;filter:drop-shadow(0 0 5px rgba(255,214,110,.95))">
  <path d="M0 -15 L2.6 -2.6 L15 0 L2.6 2.6 L0 15 L-2.6 2.6 L-15 0 L-2.6 -2.6 Z" fill="#fff4c8"/><circle r="4.2" fill="#ffe08a" stroke="#7a5a12" stroke-width="1"/></svg>`;
Object.entries(HS).forEach(([k, p]) => { const el = pinS(GG.pin(GLINT, p[0], p[1], {})); const sv = el.querySelector("svg"); gsap.set(el, { autoAlpha: 0 });
  tl.to(el, { autoAlpha: 1, duration: 0.12 }, HT[k]);
  tl.fromTo(sv, { scale: 0.2, rotation: -30 }, { scale: 1.35, rotation: 0, duration: 0.18, ease: "power2.out", immediateRender: false }, HT[k]);
  [0.25, 0.85, 1.45].forEach((d, j) => tl.fromTo(sv, { scale: 1.35 - 0.25 * (j > 0) }, { scale: 0.7, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, HT[k] + d));
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, W_.mex - 0.4); });
[["H", "M"], ["M", "C"], ["D", "B"], ["B", "C"], ["C", "P"]].forEach(([a, b]) => inkTrace([HS[a], HS[b]], Math.max(HT[a], HT[b]) + 0.05, W_.mex - 0.1, 2.8));
focus([1300, 520], 330, W_.mirrors + 0.1, W_.mirrors + 3.0);
// "Mexican troops hunted them from the south": three GREY boxes (a third, neutral side; never the US flag) close from the south, tag on its word
const MS = { m0: [1318, 1250], m1: [1428, 1268], m2: [1534, 1262] };
const MF = { m0: [1330, 1110], m1: [1432, 1130], m2: [1530, 1160] };                  // ~100 map px apart (the tag fits); stop >= 90 px off the band (Bavispe 1553,1095: m2 >= 65 px off)
Object.entries(MS).forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "", t: W_.mex + 0.05 + 0.1 * i, ...(id === "m1" ? { name: "MEXICAN TROOPS", nameAt: W_.mex + 0.1 } : {}) });
  GREY(id); });
B.units.m1.el.querySelector(".tag").style.fontSize = "24px";   // fix pilot r1 (critic B 7): phone size
Object.keys(MS).forEach((id, i) => march(id, [MS[id], MF[id]], W_.south - 0.4 + 0.1 * i, 2.4, { ...DUST, dustOp: 0.3 }));
// "One column alone reported more than three thousand miles": the long snaking route of one column (Fort Huachuca, south into Sonora and back and forth)
{ const LT = inkTrace([[1041, 639], [1000, 740], [930, 830], [990, 930], [1100, 990], [1200, 1060], [1330, 1180], [1440, 1220], [1560, 1180], [1640, 1100], [1610, 1030],
  [1540, 1010], [1470, 1060], [1360, 1050], [1250, 1000], [1170, 930], [1230, 880]], W_.col + 0.1, W_.never - 0.3, 6.5);   // fix pilot r1 (critic A 3): wide + dark, visible; the card moved to the top
  tl.to(LT, { opacity: 1, duration: 0.3 }, W_.col + 0.35); }
{ const GC = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:68px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">MORE THAN 3,000 MILES</div>`, "", 120, W_.miles + 0.05, W_.never - 0.3);
  GC.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; }
// gun smoke: ONE preset (musket day = carbines); K = 1 / the camera scale at the fights
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.62, wind: [36, -18] }) });
camera(_camH(KEYS));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30], { show: true });
}
