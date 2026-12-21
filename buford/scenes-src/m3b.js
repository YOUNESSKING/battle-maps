// M3B (m3-3, m3-4), John Buford #28, MOVE 3 THE RIDGES: the night of 30 June 1863. Buford's patrols find Lee's army on road after road; this
// time he sends it straight to Reynolds (the nearest infantry general) and to his own chief: Hill's corps massed just back of Cashtown, ~9 miles,
// Ewell crossing the mountains from Carlisle. m3-4: "put yourself in Buford's place": the decision card (E.decide) FALL BACK / STAND AND FIGHT.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (BW.gl not called). Night (LIGHT ramp from the day of m3a: start value set).
// Build (from buford/): python3 kit/build_scene.py m3b gettys m3-3 m3-4 --borrow
// Map `gettys` (z14). The west map edge is only ~8 km from the town: Cashtown (9 miles) is OFF the map: a camp glow + red arrow at the west
//   edge on the baked pike, the label "Cashtown" on its word, "about 9 miles" beside the arrow. Carlisle road (N) live ink (not baked).
// FACTS (FACT_NOTES / FACTS_B 5): dispatches ~10:30 / 10:40 pm to Reynolds and Pleasonton (his chief; not named: no banner); "Hill's corps is
//   massed just back of Cashtown, about nine miles from this place" (OR 27(1) 923-24); Ewell crossing the mountains from Carlisle. Reynolds's
//   I Corps near Marsh Creek / Emmitsburg (S-SW, off the map's south edge: shown at the south end of the Emmitsburg Road).
// Voice pauses (scene s): 4.00-4.79, 5.54-5.97, 9.52-9.92, 10.76-11.20, 12.28-12.92, 15.37-15.79, 17.42-17.91, 20.97-21.82 (para gap),
//   23.95-24.45, 27.32-27.76, 31.65-32.33, 34.30-34.97, 38.65-39.30; end 42.09.
// Beats: frame 0 = m3a's end (red spokes, Heth's column W, Lee, Buford's boxes). "That night": night falls, the red spokes fade, Heth's column
//   draws back west; "patrols": four small blue riders ride out on the roads W, NW, N, NE; "road after road": a red mark at the end of each road,
//   one by one; "straight to the infantry general": two couriers ride south (Emmitsburg Road / Taneytown Road); "John Reynolds": his banner + two
//   I Corps boxes at the south end of the Emmitsburg Road; "Hill's corps": the parchment dispatch note; "Cashtown": camp glow + red arrow at the
//   west edge + label; "nine miles": "about 9 miles"; "Ewell's corps": two red boxes on the Carlisle Road at the north edge (live road ink),
//   "from Carlisle": they come south (red arrow). m3-4 "put yourself in Buford's place": Buford's banner pulses; "Most of a Confederate corps":
//   the camp glow pulses; "nearest Union infantry": Reynolds's boxes pulse; "Do you fall back": the decision card (A on "fall back", B on "stand on
//   the ridges", the comments line + ticks on "Tell us"); it stays to the cut (m3c brings it back and lights B).
{
const P = "m3-3", Q = "m3-4";
const T_NIGHT = at(P, "That night"), T_PAT = at(P, "Buford's patrols"), T_RAR = at(P, "road after road"), T_THIS = at(P, "And this time"), T_STR = at(P, "straight to the infantry general"),
  T_REY = at(P, "John Reynolds"), T_CHIEF = at(P, "his own chief"), T_HILL = at(P, "Hill's corps"), T_CASH = at(P, "Cashtown"), T_9 = at(P, "nine miles away"),
  T_EWELL = at(P, "Ewell's corps"), T_CARL = at(P, "from Carlisle"),
  T_PUT = at(Q, "Now put yourself"), T_MOST = at(Q, "Most of a Confederate corps"), T_NEAR = at(Q, "the nearest Union infantry"), T_DO = at(Q, "Do you fall back"),
  T_FALL = at(Q, "fall back"), T_STAND = at(Q, "stand on the ridges"), T_TELL = at(Q, "Tell us");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "night" });   // start value: the cut to night lands on "That night" (a ramp from day turns the boxes black mid-way)
LIGHT("night", 0, 0.01, 0.7);
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2, b = 1) => tl.fromTo(el, { scale: b }, { scale: b * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const NOW0 = (el) => { tl.getTweensOf(el).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(el, { autoAlpha: 1, opacity: 1, y: 0 }); };
const SPOKE = (pts, col, t, dur, until, w = 3.0) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w / 1.5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.92 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength();
  if (dur > 0) { gsap.set(p, { attr: { "stroke-dasharray": L + 1, "stroke-dashoffset": L + 1 } }); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "sine.out" }, t); }
  if (until != null) tl.to(p, { opacity: 0, duration: 0.6 }, until); return p; };
const NOTE = (head, txt, t, until, top = 150) => { const el = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg);max-width:1300px">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">${head}</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">${txt}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("tick", t + 0.05); return el; };
// ---------------------------------------------------------------------------------------------------------------------------------
// camera: m3a's end -> wide over the whole field (W edge .. the south end of the Emmitsburg Road) -> north (Ewell) -> wide for the decision
const C0 = [790, 560, 1.38];   // = m3a END
camera([[0, ...C0], [T_NIGHT + 0.3, 800, 565, 1.38], [T_PAT + 1.8, 900, 560, 1.22, "sine.inOut"], [T_STR + 0.2, 900, 600, 1.2, "sine.inOut"],
  [T_REY + 1.0, 960, 780, 1.12, "power2.inOut"], [T_HILL + 0.2, 900, 690, 1.08, "power2.inOut"], [T_CASH + 1.4, 885, 650, 1.1, "sine.inOut"],
  [T_EWELL + 0.3, 960, 560, 1.15, "power2.inOut"], [T_CARL + 1.6, 960, 560, 1.15, "sine.inOut"], [T_PUT + 0.6, 960, 720, 1.0, "power2.inOut"], [END, 970, 720, 1.02, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque (30 JUNE 1863 from m3a; no time spoken), THE ARMIES (out for the dispatch note and the decision card)
BW.dateNow("30 JUNE 1863");
const ARMIES = [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }];
BW.legend(0, T_HILL - 0.2, ARMIES); NOW0([...BW.O.root.querySelectorAll(".legend")].pop());
BW.legend(T_EWELL + 0.4, T_DO - 0.5, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// frame 0 = m3a's end
const BU = { c1: [985, 552], c2: [1112, 515], g1: [1000, 712] };
UNIT("c1", "allies", BU.c1, "cavalry", { ech: "X" }); UNIT("c2", "allies", BU.c2, "cavalry", { ech: "X" }); UNIT("g1", "allies", BU.g1, "artillery", { ech: "" });
const BUF = BANNER("buford", "John Buford", "us", "c1", 0, { side: "west", pop: 1.4, bright: 1.18 });
const HC2 = { r1: [150, 352], r2: [236, 376], r3: [322, 400], r4: [410, 424], r5: [196, 430], r6: [292, 456] };
Object.entries(HC2).forEach(([id, p]) => UNIT(id, "british", p, "infantry", { ech: "X" }));
BANNER("lee", "Robert E. Lee", "gb", [120, 650], 0, { side: "up", until: T_NIGHT + 0.6 });
BANNER("heth", "Henry Heth", "gb", "r4", 0, { side: "se", until: T_NIGHT + 0.6 });
const SP = {
  chamb: [[1077, 616], [1036, 607], [994, 598], [954, 590], [914, 583], [874, 575], [834, 564], [794, 552], [754, 542], [715, 531]],
  mumm: [[1077, 617], [1055, 550], [1025, 499], [960, 427], [905, 366]],
  carl: [[1078, 612], [1078, 540], [1078, 474], [1078, 400], [1077, 325], [1077, 265]],
  harris: [[1077, 616], [1093, 579], [1107, 539], [1119, 501], [1132, 462], [1147, 425], [1160, 387], [1173, 349], [1188, 311], [1203, 273]],
  york: [[1084, 614], [1126, 616], [1160, 594], [1195, 572], [1229, 550], [1262, 527], [1295, 502], [1326, 477], [1360, 454], [1395, 432]],
  hanover: [[1077, 616], [1129, 614], [1171, 612], [1212, 612], [1246, 615], [1285, 632], [1321, 650], [1358, 669], [1395, 685], [1433, 700]],
  balt: [[1077, 616], [1081, 657], [1084, 697], [1091, 736], [1104, 775], [1124, 812], [1147, 847], [1172, 880], [1197, 913]],
  taney: [[1077, 616], [1074, 658], [1073, 700], [1072, 743], [1070, 785], [1070, 826], [1070, 867], [1070, 908], [1069, 949]],
  emm: [[1077, 616], [1060, 654], [1039, 692], [1019, 727], [1000, 764], [981, 800], [960, 835], [941, 871], [923, 908], [906, 944]],
  ffld: [[1078, 633], [1000, 655], [920, 677], [840, 700], [760, 722]] };
Object.values(SP).forEach((pts) => SPOKE(pts, "#bc2528", 0, 0, T_NIGHT + 0.1, 3.6));
// "That night": Heth's column draws back west toward Cashtown (off the map)
Object.entries(HC2).forEach(([id, p], i) => { march(id, [p, [p[0] - 200, p[1] - 50]], T_NIGHT + 0.2 + i * 0.05, 2.2, { trail: false, dust: false }); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_NIGHT + 1.7 + i * 0.05); });
// "Buford's patrols found Lee's army on road after road": four small riders ride out W / NW / N / NE; a red mark at each road's end
const PAT = [["pw", SP.chamb.concat([[675, 518], [636, 507], [596, 498], [556, 489], [516, 478]]), [436, 460]], ["pnw", SP.mumm.concat([[860, 318]]), [818, 272]],
  ["pn", SP.carl.concat([[1077, 230]]), [1077, 180]], ["pne", SP.harris.concat([[1216, 234]]), [1236, 180]]];
PAT.forEach(([id, pts, foe], i) => { UNIT(id, "allies", pts[0], "cavalry", { ech: "", t: T_PAT + 0.05 + i * 0.12 }); gsap.set(BLK(id), { scale: 0.72 });
  march(id, pts, T_PAT + 0.3 + i * 0.12, T_RAR - T_PAT + 0.4, { trail: false, dustSize: 9, dustOp: 0.35 });
  UNIT("f" + id, "british", foe, "infantry", { ech: "", t: T_RAR + 0.25 + i * 0.35 }); gsap.set(BLK("f" + id), { scale: 0.8 }); });
// "And this time, he sent what he found straight to the infantry general closest to him, John Reynolds, and to his own chief"
const EMS = [[1060, 654], [1039, 692], [1019, 727], [1000, 764], [981, 800], [960, 835], [941, 871], [923, 908], [906, 944], [887, 980], [869, 1017]];
UNIT("cr1", "allies", [1060, 654], "cavalry", { ech: "", t: T_THIS + 0.4 }); gsap.set(BLK("cr1"), { scale: 0.7 });
march("cr1", EMS, T_STR + 0.1, T_REY - T_STR + 0.6, { trail: false, dustSize: 9, dustOp: 0.35 });
const TNS = [[1074, 658], [1073, 700], [1072, 743], [1070, 785], [1070, 826], [1070, 867], [1070, 908], [1069, 949], [1066, 990], [1062, 1031], [1057, 1073], [1052, 1113]];
UNIT("cr2", "allies", [1074, 658], "cavalry", { ech: "", t: T_CHIEF - 0.2 }); gsap.set(BLK("cr2"), { scale: 0.7 });
march("cr2", TNS, T_CHIEF + 0.05, 2.6, { trail: false, dustSize: 9, dustOp: 0.35 });
tl.to(B.units.cr2.el, { autoAlpha: 0, duration: 0.5 }, T_CHIEF + 2.7);
// "John Reynolds": his banner + two I Corps boxes at the south end of the Emmitsburg Road
UNIT("i1", "allies", [833, 1093], "infantry", { ech: "XX", t: T_REY + 0.05 });
UNIT("i2", "allies", [795, 1165], "infantry", { ech: "XX", t: T_REY + 0.2 });
const REY = BANNER("reynolds", "John Reynolds", "us", "i1", T_REY + 0.1, { side: "east", pop: 1.4, bright: 1.18 });
// "Hill's corps was massed just back of Cashtown, about nine miles away": the dispatch; camp glow + red arrow at the W edge + label
NOTE("BUFORD'S DISPATCH &middot; 30 JUNE 1863", "Hill's corps is massed just back of Cashtown", T_HILL + 0.05, T_EWELL - 0.25, 150);
const GLOW = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-70px;top:-70px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(255,150,60,.75) 0%,rgba(230,80,30,.4) 38%,rgba(200,40,20,0) 70%)"></div></div>`, 40, 352, {});
gsap.set(GLOW, { autoAlpha: 0 }); tl.to(GLOW, { autoAlpha: 1, duration: 0.6 }, T_CASH + 0.05);
tl.to(GLOW.firstElementChild.firstElementChild, { opacity: 0.6, duration: 0.6, yoyo: true, repeat: 9, ease: "sine.inOut" }, T_CASH + 0.7);
arw({ pts: [[300, 423], [237, 405], [157, 383], [75, 363], [10, 347]], side: "rome", t: T_CASH + 0.1, dur: 1.0, width: AW(1.1, 12) });
PLACE_LABEL("Cashtown", [190, 395], T_CASH + 0.15, { dy: 34, size: 30 });
PLACE_LABEL("about 9 miles", [330, 430], T_9 + 0.05, { dy: 30, size: 24, rot: 14 });
// "and Ewell's corps was crossing the mountains from Carlisle": the live Carlisle Road at the north edge, two red boxes, they come south
SPOKE([[1077, 325], [1077, 250], [1077, 160], [1076, 60]], "#3e3324", T_EWELL - 0.1, 0.6, null, 2.6);
UNIT("e1", "british", [1077, 215], "infantry", { ech: "XX", t: T_EWELL + 0.05 });
UNIT("e2", "british", [1077, 150], "infantry", { ech: "XX", t: T_EWELL + 0.2 });
tl.to(B.units.fpn.el, { autoAlpha: 0, duration: 0.3 }, T_EWELL);   // the N patrol rides back down the road ahead of Ewell
march("pn", [[1077, 230], [1077, 300], [1077, 345]], T_EWELL - 0.3, 1.0, { trail: false, dustSize: 9, dustOp: 0.35 });
march("e1", [[1077, 215], [1077, 275]], T_CARL + 0.1, 1.8, { trail: false, dustSize: 12, dustOp: 0.35 });
march("e2", [[1077, 150], [1077, 210]], T_CARL + 0.1, 1.8, { trail: false, dustSize: 12, dustOp: 0.35 });
arw({ pts: [[1110, 150], [1110, 230], [1108, 300]], side: "rome", t: T_CARL + 0.2, dur: 1.0, width: AW(1.15, 12) });
// m3-4 "Now put yourself in Buford's place": his banner pulses; "Most of a Confederate corps is nine miles away": the camp glow flares;
//   "and the nearest Union infantry is a long morning's march behind you": Reynolds's boxes pulse
PULSE(BUF.firstElementChild, T_PUT + 0.3, 1.12);
["c1", "c2", "g1"].forEach((id, i) => PULSE(BLK(id), T_PUT + 0.6 + i * 0.1, 1.15));
tl.fromTo(GLOW.firstElementChild, { scale: 1 }, { scale: 1.5, duration: 0.4, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, T_MOST + 0.2);
arw({ pts: [[10, 347], [75, 363], [157, 383], [237, 405], [316, 427], [396, 450]], side: "rome", t: T_MOST + 0.3, dur: 1.2, width: AW(1.0, 12) });
["i1", "i2"].forEach((id, i) => PULSE(BLK(id), T_NEAR + 0.3 + i * 0.12, 1.25));
PULSE(REY.firstElementChild, T_NEAR + 0.5, 1.1);
// the decision card: A on "Do you fall back", B on "stand on the ridges", the comments line + 3 ticks on "Tell us"; stays to the cut
BW.O.engage.decide({ sub: "GETTYSBURG · 30 JUNE 1863", a: "FALL BACK", b: "STAND AND FIGHT", real: 1, t: T_DO - 0.25,
  tA: T_FALL + 0.1, tB: T_STAND + 0.1, tNote: T_TELL + 0.02, tCount: T_TELL + 0.2, until: null, dim: 0.7 });
SFX("hit", T_DO - 0.2); SFX("tick", T_FALL + 0.15); SFX("tick", T_STAND + 0.15); [0, 1, 2].forEach((k) => SFX("tick", T_TELL + 0.2 + k * 0.8));
// under the card: the patrols keep watch (small shuffles: no idle units)
["pw", "pnw", "pn", "pne"].forEach((id, i) => { const p = id === "pn" ? [1077, 345] : PAT[i][1][PAT[i][1].length - 1];
  march(id, [p, [p[0] + 6, p[1] + 8], p], T_DO + 0.4 + i * 0.5, 3.0, { trail: false, dust: false }); });
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 24, 30, 38], { show: true });
}
