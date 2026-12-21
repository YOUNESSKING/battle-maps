// M3F (m3-11, m3-12), John Buford #28, MOVE 3 THE RIDGES: the afternoon of 1 July 1863 and the result. The fight grows; Buford writes that there
// seems to be no directing person, they need help now; Ewell's corps comes down from the north, the two Union corps break and run back through the
// town; Buford's troopers cover their flanks and fall back with them onto Cemetery Hill. m3-12: the first day a Confederate victory, but the hills
// still in Union hands; through the night the rest of the army comes up; for two days Lee throws his army at that ground and loses; Buford's
// division lost fewer than 150 that day; Rule three: TRADE GROUND FOR TIME. Style W borrow look (LOCK v2 = r22), content only, ONE smoke preset
// "musket.day". Day -> evening light (dusk grade) from m3-12.
// Build (from buford/): python3 kit/build_scene.py m3f gettys m3-11 m3-12 --borrow
// Map `gettys` (z14), wide. PLACES: town 1077,616 (baked name box 916-1057 x 612-640: keep off), Cemetery Hill 1097,753, Culp's Hill 1194,783,
//   Cemetery Ridge 1033,913; the Carlisle Road (live ink) N from the square; the baked Harrisburg road NNE; Oak Hill 921,410 (NOT spoken: no label).
//   Cemetery Hill positions as Hancock #26 m2a (HILL).
// FACTS (FACT_NOTES / FACTS_B 24, 26, 29): "In my opinion there seems to be no directing person" / "We need help now" (OR); Ewell from the north,
//   the I and XI Corps broke, back through the town, the cavalry covered the flanks, onto Cemetery Hill; Buford's division lost fewer than 150 on
//   1 July (131-139). The ledger shows only spoken facts (the script note's "HELD ABOUT 2 HOURS" / "2,700" are not spoken here: left out).
// Voice pauses (scene s): 1.22-1.89, 3.37-3.67, 6.37-6.77, 7.99-8.75, 9.66-9.85, 11.94-12.37 (RED VOLLEYS 11.97 / 12.07), 15.43-16.21,
//   19.78-20.25 (CAVALRY VOLLEYS 19.81 / 19.90), 22.39-22.66, 23.50-24.30 (para gap), 26.29-26.86, 29.87-30.21, 33.23-33.80,
//   34.55-34.80, 37.23-37.86, 41.48-42.12, 42.90-43.42, 45.02-45.60, 48.23-48.45; end 50.02.
// Beats: frame 0 = m3e's last frame (850,545 x1.85): the I Corps on McPherson's Ridge, Reynolds fallen, the cavalry on the flanks, Heth's line.
//   "The fight grew all day": the camera pulls back wide, Reynolds's banner leaves, the XI Corps comes up north of the town, two more red boxes
//   join Heth; "no directing person": the parchment note (+ "We need help now" on "needed help now"); "Ewell's corps came down from the north":
//   four red boxes come down the Carlisle Road, the Harrisburg road and from the north-west onto the XI Corps (stop ~45 map px short); red volleys
//   in the pause; "broke": the blue boxes are hit and shaken; "ran back through the town": they stream back through the town onto the hill, red
//   hatching spreads over the ridges and the town; "covered their flanks": the cavalry holds W and NE of the town, carbine volleys in the pauses,
//   then "fell back with them" to the hill's flanks; "Cemetery Hill": gold ring + label. m3-12 (evening light): "The first day": the ledger
//   GETTYSBURG; rows CONFEDERATE VICTORY, THE HILLS STILL UNION; "through the night": four more blue boxes come up from the south-east; "For two
//   days": plaque 3 JULY 1863, red arrows at the hill, "and lost": the blue line pulses; "fewer than a hundred and fifty": row FEWER THAN 150 LOST
//   (Buford's division); "Rule three": the ledger leaves, method card row 3 TRADE GROUND FOR TIME on its words (alone ~7 s to the cut).
{
const P = "m3-11", Q = "m3-12";
const T_GREW = at(P, "The fight grew all day"), T_WROTE = at(P, "Buford wrote to his chief"), T_NDP = at(P, "no directing person"), T_HELP = at(P, "needed help now"),
  T_AFT = at(P, "In the afternoon"), T_EWELL = at(P, "Ewell's corps"), T_BROKE = at(P, "two Union corps broke"), T_RAN = at(P, "ran back through the town"),
  T_COV = at(P, "covered their flanks"), T_FELL = at(P, "fell back with them"), T_HIGH = at(P, "the high ground south of the town"), T_CH = at(P, "Cemetery Hill"),
  T_FIRST = at(Q, "The first day"), T_VIC = at(Q, "a Confederate victory"), T_HILLS = at(Q, "still in Union hands"), T_NIGHT = at(Q, "through the night"),
  T_TWO = at(Q, "For two days"), T_THREW = at(Q, "Lee threw his army"), T_LOST = at(Q, "and lost"), T_150 = at(Q, "fewer than a hundred and fifty"),
  T_RULE = at(Q, "Rule three"), T_WIN = at(Q, "you don't always need to win"), T_TRADE = at(Q, "Trade ground for time"), T_ARR = at(Q, "until your army arrives");
const FR = (t) => Math.round(t * 30) / 30;
// full r1 (critic B #2): two volleys in the 0.41 s gap after "from the north," ran under "and the two Union corps": Heth's (VR2) moves to the 0.64 s
//   pause after "needed help now." (film 664.13-664.77: the fight growing); Ewell's (VR1) stays on its words but short (span 0.12)
const VR1 = FR(11.97), VR2 = FR(8.12), VC1 = FR(19.81);   // red: the pause after "came down from the north," (11.94-12.37); cavalry: after "to the end," (19.78-20.25)
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
LIGHT("dusk", T_FIRST - 0.2, 3.0, 0.45);   // evening of 1 July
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
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.6).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const INKL = (pts, col, w = 3.0, op = 0.9) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); return p; };
const VFRONT = (boxes, foe, t0, s, o = {}) => { const m = boxes.length, c = boxes.reduce((a, p) => [a[0] + p[0] / m, a[1] + p[1] / m], [0, 0]);
  const l = Math.hypot(foe[0] - c[0], foe[1] - c[1]) || 1, d = [(foe[0] - c[0]) / l, (foe[1] - c[1]) / l], q = [-d[1], d[0]], e = 26 / s;
  const pts = boxes.slice().sort((a, b) => a[0] * q[0] + a[1] * q[1] - b[0] * q[0] - b[1] * q[1]).map((p) => [p[0] + d[0] * 22 / s, p[1] + d[1] * 22 / s]);
  const a = pts[0], b = pts[pts.length - 1]; pts.splice(0, 1, [a[0] - q[0] * e, a[1] - q[1] * e]);
  if (m > 1) pts.splice(pts.length - 1, 1, [b[0] + q[0] * e, b[1] + q[1] * e]); else pts.push([b[0] + q[0] * e, b[1] + q[1] * e]);
  let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const n = Math.max(8, Math.min(26, Math.round(28 * L * s / 300))), span = o.span ?? Math.max(0.2, n / 70); const { span: _sp, ...oo } = o;
  BW.musketVolley(pts, t0, span, n, { ...oo, aim: (x, y) => [x + d[0] * 60, y + d[1] * 60] }); };
const CAM_K = [[0, 850, 545, 1.85], [T_WROTE + 0.4, 1000, 560, 1.22, "power2.inOut"], [T_EWELL + 0.3, 1030, 540, 1.3, "sine.inOut"], [T_RAN + 0.8, 1050, 620, 1.25, "sine.inOut"],
  [T_CH + 0.4, 1070, 680, 1.32, "sine.inOut"], [T_NIGHT + 0.3, 1080, 760, 1.18, "power2.inOut"], [T_RULE, 1085, 760, 1.18, "sine.inOut"], [END, 1090, 750, 1.24, "sine.inOut"]];
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1 JULY 1863");
{ BW.time(0, { hands: "10:10", header: "1 JULY 1863" }); const pc = [...BW.O.root.querySelectorAll(".pclock")].pop(); let w = [...BW.O.root.querySelectorAll(".hh")].pop();
  while (w && pc && w.parentElement !== pc.parentElement) w = w.parentElement; [pc, w].filter(Boolean).forEach((el) => { NOW0(el); tl.to(el, { autoAlpha: 0, duration: 0.5 }, T_GREW + 0.6); }); }
BW.date("1 JULY 1863", T_GREW + 0.8);   // the plaque back to the date only ("The fight grew all day": no clock time)
BW.date("3 JULY 1863", T_TWO + 0.3); SFX("tick", T_TWO + 0.4);
const ARMIES = [{ name: "Union", sub: "Meade's army", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(0, T_NDP - 0.2, [{ name: "Union", sub: "Buford + Reynolds's corps", color: "#2c57b7" }, { name: "Confederates", sub: "Heth's division", color: "#bc2528" }]);
NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_AFT + 0.3, T_RULE - 0.3, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3e's end
const HERR = [[701, 325], [707, 385], [713, 443], [706, 490], [699, 528], [695, 553], [680, 605], [660, 659]];
const MCP = [[860, 360], [866, 410], [872, 466], [878, 520], [882, 570], [884, 600], [892, 670]];   // r3: the McPherson crest = hook-c's line (the creek in front), was PLACES x (~43 px W)
const INK = [INKL(HERR, "#4a3b22", 5.0, 0.75), INKL(MCP, "#4a3b22", 5.0, 0.75)];
INK.forEach((p) => tl.to(p, { opacity: 0, duration: 0.8 }, T_RAN + 0.5));
const IL = { i1: [866, 400], i2: [872, 458], i3: [877, 515], i4: [883, 580], i5: [892, 652] };   // r3: = m3e end (the crest)
Object.entries(IL).forEach(([id, p]) => UNIT(id, "allies", p, "infantry", { ech: "XX" }));
const CV = { h1: [846, 315], c2: [900, 336], h2: [946, 386], h3: [866, 738], c1: [918, 772] };
Object.entries(CV).forEach(([id, p]) => UNIT(id, "allies", p, "cavalry", { ech: id[0] === "c" ? "X" : "" }));
UNIT("g1", "allies", [916, 528], "artillery", { ech: "" });
UNIT("ry", "allies", [918, 578], "cavalry", { ech: "" }); gsap.set(BLK("ry"), { scale: 0.7 });
const HIT0 = (id, o) => { BW.hit(id, 0, o); const blk = BLK(id), fl = blk.parentElement.lastElementChild;
  if (fl !== blk) { tl.getTweensOf(fl).forEach((tw) => tw.kill()); gsap.set(fl, { opacity: 0 }); }
  tl.getTweensOf(blk).filter((tw) => tw.startTime() < 0.6).forEach((tw) => { tw.startTime(0); tw.duration(0.001); }); };
HIT0("ry", { loss: 0.1, until: END + 1 });
const REY = BANNER("reynolds", "John Reynolds", "us", "ry", 0, { side: "ne", until: T_GREW + 0.8 });
BANNER("buford", "John Buford", "us", [934, 586], T_WROTE + 0.05, { side: "ne", until: T_RAN + 0.2 });   // back at the seminary on "Buford wrote"
gsap.set(REY.firstElementChild, { rotation: 62, transformOrigin: "50% 100%", opacity: 0.85, filter: "grayscale(1) brightness(0.85)" });
tl.to(B.units.ry.el, { autoAlpha: 0, duration: 0.5 }, T_GREW + 0.8);
const RN = { rc6: [762, 334], rc4: [776, 392], rc2: [786, 455], rc1: [792, 510], rc3: [800, 572], rc5: [808, 648], rc7: [790, 712] };
Object.entries(RN).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
HIT0("rc1", { loss: 0.1, until: END + 1 }); HIT0("rc2", { loss: 0.08, until: END + 1 }); HIT0("rc3", { loss: 0.05, until: END + 1 });
// ---------------------------------------------------------------------------------------------------------------------------------
// "The fight grew all day": the XI Corps comes up north of the town; two more red boxes join Heth's line from the west
const XI = { x1: [1010, 478], x2: [1092, 462], x3: [1176, 486] };
Object.entries(XI).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_GREW + 0.3 + i * 0.12 }));
UNIT("rc8", "british", [640, 420], "infantry", { ech: "X", t: T_GREW + 0.6 }); UNIT("rc9", "british", [650, 600], "infantry", { ech: "X", t: T_GREW + 0.75 });
march("rc8", [[640, 420], [720, 420]], T_GREW + 1.0, 2.0, { trail: false, dustSize: 12, dustOp: 0.4 });
march("rc9", [[650, 600], [738, 600]], T_GREW + 1.1, 2.0, { trail: false, dustSize: 12, dustOp: 0.4 });
// "there seemed to be no directing person ... and that they needed help now": the parchment note (out before "In the afternoon")
{ const el = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg);max-width:1400px">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">BUFORD'S DISPATCH &middot; 1 JULY 1863</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;There seems to be no directing person&rdquo;</div>
  <div class="l2" style="font-family:Georgia,serif;font-style:italic;font-size:40px;color:#7a2f1c;margin-top:6px">&ldquo;We need help now&rdquo;</div></div>`, "right:90px;top:700px;display:flex;");
  // full r2 (critic A #4): the card sat over the north end of the line (one blue box under it, Heth's VR2 volley firing under its edge) -> lower
  //   right, over the empty ground SE of the town (no units there until the retreat, which starts after the card has gone)
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_NDP + 0.03); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_AFT - 0.2);
  const l2 = el.querySelector(".l2"); gsap.set(l2, { autoAlpha: 0 }); tl.to(l2, { autoAlpha: 1, duration: 0.3 }, T_HELP + 0.1); SFX("tick", T_NDP + 0.1); SFX("tick", T_HELP + 0.15); }
// "In the afternoon, Ewell's corps came down from the north": the Carlisle Road (live ink), four red boxes onto the XI Corps / the I Corps' right
const CARL = INKL([[1078, 612], [1078, 474], [1077, 325], [1077, 160]], "#3e3324", 2.6, 0.85); gsap.set(CARL, { opacity: 0 }); tl.to(CARL, { opacity: 0.85, duration: 0.5 }, T_EWELL - 0.2);
tl.to(CARL, { opacity: 0, duration: 0.8 }, T_FIRST);
// Devin's brigade (north-west of the town at frame 0) shifts to the north-east flank while the fight grows (out of Ewell's path)
const DV = { h1: [1236, 520], c2: [1290, 560], h2: [1250, 625] };
Object.entries(DV).forEach(([id, p], i) => march(id, [CV[id], [CV[id][0] + 90, 300 + i * 20], [p[0] - 40, p[1] - 70], p], T_GREW + 0.8 + i * 0.25, 5.5, { trail: false, dust: i === 1, dustSize: 10, dustOp: 0.35 }));
const EW0 = { e2: [1077, 190], e3: [1188, 250], e4: [1260, 300] };
const EW1 = { e2: [1040, 420], e3: [1120, 410], e4: [1196, 440] };
Object.entries(EW0).forEach(([id, p], i) => { UNIT(id, "british", p, "infantry", { ech: "XX", t: T_EWELL + 0.05 + i * 0.12 });
  march(id, [p, EW1[id]], T_EWELL + 0.3 + i * 0.12, VR1 - 0.35 - (T_EWELL + 0.3 + i * 0.12), { trail: false, dust: i !== 1, dustSize: 12, dustOp: 0.4 }); });
arw({ pts: [[1060, 160], [1060, 250], [1058, 330]], side: "rome", t: T_EWELL + 0.3, dur: 1.2, width: AW(1.3, 12) });
// red volleys in the pause (Ewell on the XI Corps; Heth on the I Corps)
VFRONT(Object.values(EW1), [1092, 470], VR1, 1.3, { seed: 601, shake: ["x1", "x2", "x3"], span: 0.12 });
VFRONT([RN.rc4, RN.rc2, RN.rc1, RN.rc3, RN.rc5], [876, 520], VR2, 1.3, { seed: 602, shake: ["i1", "i2", "i3", "i4"] });
// "and the two Union corps broke, and ran back through the town": hit, then back onto Cemetery Hill, one corridor per corps, staggered
//   (no two boxes on the same stretch; the I Corps passes SOUTH of the baked town name, the XI Corps through the square EAST of it)
["x1", "x2", "x3", "i1", "i2", "i3", "i4", "i5"].forEach((id, k) => BW.hit(id, T_BROKE + 0.2 + k * 0.05, { loss: 0.08, marks: 1, shaken: true, until: END + 1 }));
const HILL = { x1: [1098, 734], x2: [1160, 748], x3: [1124, 806], i1: [1036, 742], i2: [996, 792], i3: [1058, 806], i4: [1004, 688], i5: [1180, 812] };
const TR = T_RAN - 0.4;
const ICOR = [[905, 700], [960, 712]], XCOR = [[1100, 560], [1100, 650]];
const ORDI = ["i5", "i4", "i3", "i2", "i1"], ORDX = ["x2", "x1", "x3"];
ORDI.forEach((id, k) => march(id, [IL[id], ...(id === "i4" ? [ICOR[0]] : ICOR), HILL[id]], TR + k * 0.55, 3.0, { trail: false, dust: k % 2 === 0, dustSize: 14, dustOp: 0.4 }));
ORDX.forEach((id, k) => march(id, [XI[id], ...XCOR, HILL[id]], TR + 0.1 + k * 0.95, 2.6, { trail: false, dust: k === 1, dustSize: 14, dustOp: 0.4 }));
march("g1", [[884, 545], [905, 700], [960, 712], [1060, 700]], TR + 3.0, 2.4, { trail: false, dust: false });
// the red boxes follow to the edges of the town and over the ridges (after the blue boxes are gone); red hatching on the ground lost
const RF = { rc6: [860, 330], rc4: [905, 445], rc2: [915, 520], rc8: [870, 590], rc1: [930, 690], rc9: [850, 700], e2: [1040, 500], e3: [1160, 500], e4: [1186, 560] };
const RF0 = (id) => id in RN ? RN[id] : id in EW1 ? EW1[id] : id === "rc8" ? [720, 420] : [738, 600];
Object.entries(RF).forEach(([id, p], i) => march(id, [RF0(id), p], TR + 2.4 + i * 0.1, 2.6, { trail: false, dust: i % 3 === 0, dustSize: 10, dustOp: 0.35 }));
["rc3", "rc5", "rc7"].forEach((id, i) => PULSE(BLK(id), TR + 2.6 + i * 0.1, 1.15));   // they hold on the ridge (the boxes ahead of them take the ground)
HATCH([[740, 300], [900, 266], [1100, 296], [1262, 380], [1282, 500], [1190, 585], [1110, 650], [1000, 690], [930, 716], [860, 756], [760, 740], [720, 560]], "british", T_RAN + 3.3, { hold: END });
// "Buford's troopers covered their flanks to the end": Gamble W / SW of the town, Devin NE; carbine volleys in the pause after "to the end,"
// full r2 (critic A #3): Devin's three boxes no longer fire at Early from the NE edge (that volley is gone) and no longer end on Rock Creek east
//   of the hill: on "fell back with them" they ride round the east and south of Cemetery Hill to the Union left, beside Gamble (south-west of
//   the hill), where Buford's division was that evening
const CF = { h3: [920, 760], c1: [930, 830], h1: [1236, 520], c2: [1290, 560], h2: [1250, 625] };
["h3", "c1"].forEach((id, i) => march(id, [CV[id], CF[id]], T_RAN + 0.3 + i * 0.1, VC1 - 0.4 - (T_RAN + 0.3 + i * 0.1), { trail: false, dust: false }));
VFRONT([CF.h3, CF.c1], [870, 700], VC1, 1.25, { seed: 603 });
["h1", "c2", "h2"].forEach((id, i) => PULSE(BLK(id), T_COV + 0.3 + i * 0.08, 1.15));   // they hold the XI Corps' flank (no fire: the NE smoke is gone)
// "and fell back with them, onto the high ground south of the town": to the hill's flanks
const CH = { h3: [950, 870], c1: [960, 950], h1: [935, 1030], c2: [870, 960], h2: [862, 1045] };
const T_FB = Math.max(T_FELL + 0.1, VC1 + 0.55);
["h3", "c1"].forEach((id, i) => march(id, [CF[id], CH[id]], T_FB + i * 0.1, 2.2, { trail: false, dust: i === 0, dustSize: 12, dustOp: 0.4 }));
// Devin: east of the hill (clear of the XI Corps boxes on it), south behind it, then west along the back of Cemetery Ridge (before the night arrivals)
const DVW = { h1: [[1300, 640], [1320, 780], [1260, 960], [1120, 1060], [1000, 1075]], c2: [[1330, 660], [1345, 800], [1285, 985], [1130, 1095], [960, 1060]],
  h2: [[1290, 700], [1300, 820], [1240, 990], [1090, 1110], [940, 1100]] };
["h1", "c2", "h2"].forEach((id, i) => march(id, [CF[id], ...DVW[id], CH[id]], T_FB + 0.1 + i * 0.18, 4.6, { trail: false, dust: i === 1, dustSize: 12, dustOp: 0.4 }));
// "Cemetery Hill": the gold ring + the carved label; the boxes on the hill pulse
const RING = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-64px;top:-64px;width:128px;height:128px;border-radius:50%;border:5px solid #e8c25a;box-shadow:0 0 18px 4px rgba(232,194,90,.55)"></div></div>`, 1090, 768, {});
gsap.set(RING, { autoAlpha: 0 }); tl.fromTo(RING, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_CH - 0.05);
tl.fromTo(RING.firstElementChild, { scale: 0.6 }, { scale: 1, duration: 0.5, ease: "back.out(2)", immediateRender: false }, T_CH - 0.05); tl.to(RING, { autoAlpha: 0, duration: 0.5 }, T_CH + 3.2);
PLACE_LABEL("Cemetery Hill", [1097, 753], T_CH + 0.05, { dx: 0, dy: 112, size: 30 });
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-12 "The first day was a Confederate victory. But the hills south of Gettysburg were still in Union hands": the ledger
BW.O.ledger.show(T_FIRST + 0.2, { title: "GETTYSBURG", sub: "1 July 1863 · the first day" });
BW.rowParts("red", [["Confederate victory", T_VIC + 0.3]]);
BW.rowParts("blue", [["the hills still Union", T_HILLS + 0.3]]);
Object.keys(HILL).forEach((id, i) => PULSE(BLK(id), T_HILLS + 0.5 + i * 0.06, 1.15));
// "and through the night the rest of the Union army came up onto them": four more blue boxes from the south-east (Baltimore Pike / Taneytown Road)
const NA0 = { n1: [1197, 913], n2: [1222, 945], n3: [1070, 1000], n4: [1068, 1060] };
const NA1 = { n1: [1220, 770], n2: [1150, 880], n3: [1040, 910], n4: [1030, 990] };
Object.entries(NA0).forEach(([id, p], i) => { UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_NIGHT + 0.1 + i * 0.15 });
  march(id, [p, NA1[id]], T_NIGHT + 0.4 + i * 0.15, 2.6, { trail: false, dustSize: 14, dustOp: 0.4 }); });
// "For two days, Lee threw his army at that ground, and lost": red arrows at the hill and the ridge; "and lost": the blue line pulses
BANNER("lee", "Robert E. Lee", "gb", [820, 640], T_THREW + 0.05, { side: "sw" });
arw({ pts: [[880, 860], [960, 880], [1000, 900]], side: "rome", t: T_THREW + 0.3, dur: 1.0, width: AW(1.2, 12) });
arw({ pts: [[1000, 560], [1060, 640], [1080, 690]], side: "rome", t: T_THREW + 0.5, dur: 1.0, width: AW(1.2, 12) });
arw({ pts: [[1290, 690], [1240, 740], [1210, 770]], side: "rome", t: T_THREW + 0.7, dur: 1.0, width: AW(1.2, 12) });
Object.keys(HILL).concat(Object.keys(NA1)).forEach((id, i) => PULSE(BLK(id), T_LOST + 0.2 + i * 0.04, 1.15));
// "Buford's division lost fewer than a hundred and fifty men that day": the row; the cavalry boxes pulse
BW.rowParts("blue", [["Buford: fewer than 150 lost", T_150 + 0.3]]);
Object.keys(CH).forEach((id, i) => PULSE(BLK(id), T_150 + 0.5 + i * 0.08, 1.2));
BW.O.ledger.hide(T_RULE - 0.2);
// "Rule three": the method card (rows 1-2 lit, slot 3 a placeholder until "Trade ground for time")
GG.METHOD = ["COUNT, DON'T GUESS", "HIT THEM IN CAMP", "TRADE GROUND FOR TIME"]; GG.METHOD_TITLE = "THE BUFORD METHOD";
const MC = GG.method(3, T_RULE + 0.05, END + 1, [T_RULE + 0.3, T_RULE + 0.45, T_TRADE + 0.05]); { const IN = MC.querySelector(".inner"); IN.style.background = "rgba(18,16,12,0.97)"; IN.style.position = "relative"; }
MC.style.top = "150px";
{ const R3 = MC.querySelectorAll(".row.lit")[2], PH = document.createElement("div"); PH.className = "row off";
  PH.innerHTML = `<div class="n">3</div><div class="bar"></div>`; PH.style.cssText = `position:absolute;left:${R3.offsetLeft}px;top:${R3.offsetTop}px;width:${R3.offsetWidth}px;overflow:hidden`;
  R3.parentNode.insertBefore(PH, R3); tl.to(PH, { autoAlpha: 0, duration: 0.3 }, T_TRADE + 0.05); }
SFX("tick", T_RULE + 0.1); SFX("tick", T_TRADE + 0.1);
if (GD.var.audit) LABEL_AUDIT([3, 8, 13, 17, 21, 24, 28, 33, 38, 44, 49], { show: true });
camera(_camH(CAM_K));
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 1.28, wind: [42, -6] }) });
}
