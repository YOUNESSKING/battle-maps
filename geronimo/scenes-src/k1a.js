// K1A (ch1-1, ch1-2), Battle 29 "Geronimo Was Never Caught", CHAPTER 1 THE LAST BREAKOUT: Goyahkla's birth country (the head of the Gila);
// Janos, March 1851 (Sonoran troops attack the camp while the men trade in town; his mother, wife, three children among the dead; "I had no
// purpose left"); the old war (Sonora's scalp bounty 1835, raids both ways on both sides of the border); San Carlos in the 1870s (red hatching
// FORM 1 = the Chiricahua confined); John Clum's arrest of Geronimo at Ojo Caliente, 1877 (the only capture). Style W borrow look (LOCK v2 =
// r22), content only. No gunfire (no smoke preset; BW.gl not called). Deaths = marks fading, no shake.
// Build (from geronimo/): python3 kit/build_scene.py k1a apacheria ch1-1 ch1-2 --borrow
// Map `apacheria` (z7, 0.97 px/km). Map px (kit/PLACES.md): San Carlos 1268,715, Fort Apache 1314,649, Ojo Caliente 1532,672, Santa Rita 1489,757,
//   Janos 1478,962 (painted town, unlabelled), Fronteras 1353,960, the dashed border ~y 885-900 at x 1380-1480.
// FACTS (FACT_NOTES_part1 A): Janos 5 March 1851, Sonoran troops (Carrasco) attacked the camp while many men were in town trading (plaque MARCH
//   1851: no day spoken); AUTO quote "I had no purpose left" (as spoken); Sonora's bounty since 1835, 100 pesos for a man; San Carlos 1870s;
//   Clum arrested Geronimo at Ojo Caliente 1877 (the one capture).
// Beats (voice pauses, scene s: 1.67-1.98, 3.08-3.60, 7.44-7.73, 10.07-10.66, 12.63-13.10, 15.06-15.52, 17.19-17.55, 23.02-23.38, 25.30-26.03,
//   27.01-27.44, 31.68-32.33, 33.58-34.03, 35.51-36.25 | ch1-2 36.20: 37.76-38.31, 39.89-40.15, 42.98-43.33, 45.51-46.28, 49.40-49.80, 55.04-55.31,
//   57.95-58.28, 63.79-64.12, 65.38-65.75, 66.89-67.63, 69.16-69.55, 74.81-75.33, 78.18-78.81, 81.44-end 82.13):
//   frame 0: title card CHAPTER 1 / THE LAST BREAKOUT alone over the theatre (to the pause 3.08); "He was born": the camera to the head of the
//   Gila, a small red family mark + tag GOYAHKLA; "eighteen twenties": plaque 1820s; "Gila River": carved GILA; "a medicine man": caption
//   MEDICINE MAN · WAR LEADER; "In March eighteen fifty-one": plaque MAR. 1851, camera to Janos; "soldiers from the Mexican state": grey box
//   MEXICAN TROOPS in the west + THE ARMIES (Chiricahua + Mexican troops); "camp": the camp marks beside Janos; "Janos": label; "away trading":
//   two red boxes ride into the town; "attacked" beat: the grey boxes close on the camp; "among the dead": the marks fade (no shake); "I had no
//   purpose left": the parchment note.
//   ch1-2 "That war was already old": pull out; "Since eighteen thirty-five": plaque 1835; "a hundred pesos": parchment note 100 PESOS · SONORA,
//   1835; "Apache bands raided": red raid arrows south; "Mexican troops and bounty hunters": grey arrows back at the camps; "on both sides of
//   the border": red arrows north into Arizona / New Mexico; "By the eighteen seventies": plaque 1870s; "the United States": THE ARMIES with the
//   US Army row; "San Carlos": label + red hatching (the Chiricahua confined), red family marks move in; "malaria": caption; "In eighteen
//   seventy-seven": plaque 1877; "John Clum": blue mark + tag at Ojo Caliente; "arrested Geronimo": red box GERONIMO beside it; "in chains": both
//   to San Carlos (ink trace); "the only time": caption THE ONLY CAPTURE · 1877; "Remember that": the light on the red box.
{
const P = "ch1-1", Q = "ch1-2";
const T_BORN = at(P, "He was born"), T_20S = at(P, "eighteen twenties"), T_GILA = at(P, "the head of the Gila River"), T_MED = at(P, "a medicine man"),
  T_1851 = at(P, "In March eighteen fifty-one"), T_SOLD = at(P, "soldiers from the Mexican state"), T_CAMP = at(P, "attacked his people's camp"),
  T_JAN = at(P, "Janos"), T_TRADE = at(P, "away trading"), T_ACC = at(P, "By his own account"), T_DEAD = at(P, "among the dead"),
  T_SAID = at(P, "He said, years later"), T_NOP = at(P, "I had no purpose left");
const T_OLD = at(Q, "That war was already old"), T_1835 = at(Q, "Since eighteen thirty-five"), T_100 = at(Q, "a hundred pesos"),
  T_RAID = at(Q, "Apache bands raided"), T_MEXR = at(Q, "Mexican troops and bounty hunters"), T_BOTH = at(Q, "on both sides of the border"),
  T_70S = at(Q, "By the eighteen seventies"), T_US = at(Q, "the United States"), T_MOVE = at(Q, "moving the Chiricahua"), T_SC = at(Q, "San Carlos"), T_HOT = at(Q, "hot, low, and full of malaria"),
  T_1877 = at(Q, "In eighteen seventy-seven"), T_CLUM = at(Q, "John Clum"), T_ARR = at(Q, "arrested Geronimo"), T_CHAIN = at(Q, "in chains"),
  T_ONLY = at(Q, "the only time"), T_REM = at(Q, "Remember that");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const GILA = LYT(33.2, -108.25), JAN = [1478, 962], SC = [1268, 715], OJO = [1532, 672];
camera([[0, 1400, 830, 1.5], [T_BORN, 1400, 830, 1.5], [T_BORN + 2.2, 1470, 735, 2.3, "power2.inOut"], [T_MED + 1.0, 1475, 745, 2.35],
  [T_1851 + 0.2, 1470, 760, 2.3], [T_SOLD + 1.6, 1455, 975, 2.6, "power2.inOut"], [T_NOP + 1.5, 1460, 980, 2.7, "sine.inOut"],
  [T_OLD + 0.2, 1460, 980, 2.7], [T_1835 + 2.2, 1420, 965, 2.1, "power2.inOut"], [T_70S, 1415, 955, 2.1], [T_SC + 1.2, 1320, 750, 2.3, "power2.inOut"],
  [T_1877, 1320, 750, 2.3], [T_CLUM + 1.4, 1410, 705, 2.2, "power2.inOut"], [END, 1395, 712, 2.28, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) { g.style.background = "#6f6c66"; g.style.filter = "none"; } };
const DUST = { trail: false, dustSize: 16, dustOp: 0.35 };
// small family mark (red) / person mark (blue) with an optional tag
const MARK = (p, t, col = "#bc2528", tag = null, tagSide = "r") => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-8px;top:-8px;width:16px;height:16px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div>
  ${tag ? `<div class="tg" style="position:absolute;${tagSide === "l" ? "right:14px" : "left:14px"};top:-34px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.88);padding:2px 9px;border-left:3px solid ${col}">${tag}</div>` : ""}</div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "sine.inOut" }, t + (k - 1) * dur / (pts.length - 1)); };
const NOTE = (kicker, line, t, until, top = 640) => { const el = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">${kicker}</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:50px;color:#2a2014;margin-top:8px;letter-spacing:.01em">${line}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t - 0.05);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("tick", t); return el; };
// ---------------------------------------------------------------------------------------------------------------------------------
// the chapter title card, alone on the opening words (to the pause after "the one who yawns")
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(40,33,26);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE LAST BREAKOUT</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: T_BORN - 0.35 });   // r2: 0.9 s of silence now precedes the first word: the card holds through the first sentence
// "He was born ... in the mountains near the head of the Gila River": a small red family mark + tag GOYAHKLA; plaque 1820s; carved GILA
const GY = MARK(GILA, T_BORN + 0.3, "#bc2528", "GOYAHKLA");
tl.to(GY.querySelector(".tg"), { autoAlpha: 0, duration: 0.4 }, T_BORN + 4.2);
focus(GILA, 70, T_BORN + 1.2, T_GILA + 1.6);
BW.date("1820s", T_20S + 0.2); SFX("tick", T_20S + 0.3);
RIVER("gila_a", "Gila", T_GILA + 0.6, { near: [GILA[0] - 60, GILA[1] + 20], side: "below", size: 40 });
B.caption("MEDICINE MAN &middot; WAR LEADER", T_MED + 0.1, T_1851 - 0.1);
tl.to(GY, { autoAlpha: 0, duration: 0.6 }, T_1851 + 0.3);
// "In March eighteen fifty-one": the plaque; the camera to Janos
BW.date("MAR. 1851", T_1851 + 0.3); SFX("tick", T_1851 + 0.4);
// "soldiers from the Mexican state of Sonora": grey boxes in the west (Sonora) + their tag; THE ARMIES (no US row yet)
UNIT("mx1", "allies", [1352, 990], "infantry", { ech: "", t: T_SOLD + 0.1, name: "MEXICAN TROOPS", nameAt: T_SOLD + 0.15 }); GREY("mx1");
UNIT("mx2", "allies", [1330, 1050], "cavalry", { ech: "", t: T_SOLD + 0.3 }); GREY("mx2");
TAGOUT("mx1", T_SOLD + 3.4);
BW.legend(T_SOLD + 0.8, T_70S + 1.0, [{ name: "Chiricahua Apache", sub: "", color: "#bc2528" }, { name: "Mexican troops", sub: "", color: "#8d8a82" }]);
// "attacked his people's camp": the camp marks east of the town
const CAMP = [[1503, 982], [1520, 992], [1508, 1003], [1528, 1010], [1495, 1000], [1516, 975]];
const CAMP_EL = CAMP.map((p, i) => MARK(p, T_CAMP + 0.1 + i * 0.06));
PLACE_LABEL("Janos", [JAN[0] - 6, JAN[1] - 22], T_JAN + 0.05, { size: 30 });
// "while many of the men were away trading": two small red boxes ride from the camp into the town
UNIT("tr1", "british", [1540, 992], "cavalry", { ech: "", t: T_CAMP + 0.6 }); SMALL("tr1");
UNIT("tr2", "british", [1546, 1040], "cavalry", { ech: "", t: T_CAMP + 0.7 }); SMALL("tr2");
march("tr1", [[1540, 992], [1530, 950], [1508, 932]], T_TRADE + 0.1, 2.0, DUST);
march("tr2", [[1546, 1040], [1560, 980], [1540, 930]], T_TRADE + 0.2, 2.0, DUST);
// the grey boxes close on the camp (from the west, south of the town), in the pause 23.02-23.38 and after
march("mx1", [[1352, 990], [1420, 996], [1470, 994]], T_TRADE + 1.0, 2.6, DUST);
march("mx2", [[1330, 1050], [1410, 1040], [1474, 1028]], T_TRADE + 1.1, 2.6, DUST);
focus([1505, 995], 70, T_ACC, T_DEAD + 2.6);
// "were among the dead": the camp marks fade (restrained: no shake, no slam)
CAMP_EL.forEach((el, i) => tl.to(el, { autoAlpha: 0, duration: 1.0 }, T_DEAD + 0.2 + i * 0.15));
// the grey boxes withdraw west
march("mx1", [[1470, 994], [1380, 990]], T_SAID, 3.0, DUST); march("mx2", [[1474, 1028], [1370, 1045]], T_SAID + 0.1, 3.0, DUST);
// "That war was already old": the Janos boxes leave the map (no idle units)
["mx1", "mx2", "tr1", "tr2"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_OLD + 0.3 + i * 0.08));
NOTE("GOYAHKLA &middot; YEARS LATER", "&ldquo;I had no purpose left.&rdquo;", T_NOP, Math.min(T_OLD + 1.4, T_1835 - 0.2));
// ---------------------------------------------------------------------------------------------------------------------------------
// ch1-2 "Since eighteen thirty-five, Sonora had paid a bounty ...": plaque 1835; "a hundred pesos": the parchment note
BW.date("1835", T_1835 + 0.3); SFX("tick", T_1835 + 0.4);
NOTE("SONORA&rsquo;S BOUNTY &middot; FROM 1835", "100 pesos for a grown man", T_100, T_RAID - 0.2, 660);
// "Apache bands raided Mexican towns and ranches": red boxes in the mountains + red arrows south into Sonora / Chihuahua
const RB = { ra1: [1440, 1000], ra2: [1410, 950] }; Object.entries(RB).forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "", t: T_RAID - 0.5 + i * 0.1 }); SMALL(id); });
const RF = [MARK([1462, 1018], T_RAID - 0.3), MARK([1424, 978], T_RAID - 0.2)];
[[[1425, 1005], [1365, 1040], [1300, 1060]], [[1455, 1020], [1478, 1060], [1490, 1100]]].forEach((pts, i) =>
  arw({ pts, side: "rome", t: T_RAID + 0.2 + i * 0.2, dur: 0.9, width: AW(2.1, 13) }));
// "and Mexican troops and bounty hunters raided Apache camps": grey arrows back at the red camps
const greyArw = (pts, t) => { const g = arw({ pts, side: "carth", t, dur: 0.9, width: AW(2.1, 13) }), ps = g.querySelectorAll("path"); ps[1].setAttribute("stroke", "#8d8a82"); g.querySelector("polygon").setAttribute("fill", "#8d8a82"); return g; };
greyArw([[1310, 1090], [1360, 1065], [1412, 1030]], T_MEXR + 0.1); greyArw([[1530, 1090], [1500, 1060], [1472, 1036]], T_MEXR + 0.3);
// "on both sides of the border, for decades": red arrows north into Arizona and New Mexico
[[[1405, 940], [1370, 900], [1335, 870]], [[1445, 985], [1465, 930], [1480, 875]]].forEach((pts, i) =>
  arw({ pts, side: "rome", t: T_BOTH + 0.1 + i * 0.2, dur: 0.9, width: AW(2.1, 13) }));
PULSE(BLK("ra1"), T_BOTH + 1.2, 1.15); PULSE(BLK("ra2"), T_BOTH + 1.3, 1.15);
// "By the eighteen seventies": plaque; the raiders fade; "the United States": THE ARMIES with the US row
// r3 (critic A 2): apacheria is baked WITHOUT the 1854 line; it is drawn here as a thin dark dashed overlay (kit/PLACES.md "apacheria border
//   polyline (overlay)"), styled like the painted dashed border, only from a post-1854 beat on
const BORDER_OV = (t, sc) => { const g = document.createElementNS(NSs, "path"), P = [[1629.6, 866.1], [1476.6, 866.1], [1476.6, 914.2], [1215.7, 914.2], [875.5, 790.4]];
  g.setAttribute("d", "M" + P.map((q) => q.join(" ")).join(" L"));
  Object.entries({ fill: "none", stroke: "#342c1e", "stroke-width": (2.2 / sc).toFixed(2), "stroke-dasharray": `${(14 / sc).toFixed(1)} ${(9 / sc).toFixed(1)}`, "stroke-linecap": "butt", opacity: 0 }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = "drop-shadow(0 0 1.5px rgba(214,206,170,.55))"; OVL.appendChild(g);
  if (t > 0) tl.to(g, { opacity: 0.6, duration: 0.8 }, t); else gsap.set(g, { opacity: 0.6 }); return g; };
BW.date("1870s", T_70S + 0.2); SFX("tick", T_70S + 0.3);
BORDER_OV(T_70S + 0.3, 2.2);
["ra1", "ra2"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_70S + 0.4 + i * 0.1)); RF.forEach((el) => tl.to(el, { autoAlpha: 0, duration: 0.6 }, T_70S + 0.5));
BW.legend(T_US + 0.6, END + 1, [{ name: "US Army", sub: "", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "", color: "#bc2528" }]);
// "onto a reservation in Arizona called San Carlos": the label + red hatching (the Chiricahua confined); red family marks walk in
const SCR = LLYT([[33.72, -110.80], [33.78, -110.15], [33.55, -109.85], [33.15, -109.95], [33.02, -110.35], [33.10, -110.78]]);
HATCH([SCR], "british", T_SC + 0.1, { hold: 4.6 });
PLACE_LABEL("San Carlos", [SC[0] - 10, SC[1] + 26], T_SC + 0.05, { size: 30 });
const IN = [[[1430, 800], [1340, 760], [1286, 706]], [[1400, 845], [1330, 790], [1258, 700]], [[1520, 700], [1400, 690], [1300, 684]]];
IN.forEach((pts, i) => { const m = MARK(pts[0], T_70S + 0.5 + i * 0.12); MOVE(m, pts, T_MOVE + 0.2 + i * 0.15, T_SC + 2.0 - T_MOVE); tl.to(m, { autoAlpha: 0, duration: 0.8 }, T_CLUM + 0.8); });
B.caption("HOT &middot; LOW &middot; MALARIA", T_HOT + 0.4, T_1877 - 0.1);
// "In eighteen seventy-seven, an Indian agent named John Clum arrested Geronimo": plaque; blue mark + tag at Ojo Caliente; the red box GERONIMO
BW.date("1877", T_1877 + 0.2); SFX("tick", T_1877 + 0.3);
const CL = MARK([OJO[0] - 22, OJO[1] + 6], T_CLUM + 0.05, "#2c57b7", "JOHN CLUM &middot; 1877", "l");
UNIT("ger", "british", [OJO[0] + 26, OJO[1] + 18], "cavalry", { ech: "", t: T_ARR + 0.1, name: "GERONIMO", nameAt: T_ARR + 0.2 }); SMALL("ger");
PLACE_LABEL("Ojo Caliente", [OJO[0] + 10, OJO[1] - 40], T_CLUM + 0.3, { size: 24 });
// "and brought him there in chains": both to San Carlos along an ink trace
const TO_SC = [[OJO[0] - 22, OJO[1] + 6], [1460, 690], [1380, 700], [1300, 712]];
inkTrace(TO_SC, T_CHAIN - 0.2, T_CHAIN + 3.2, 2.4).setAttribute("stroke", "#efe3c8");
MOVE(CL, TO_SC, T_CHAIN, 3.0); tl.to(CL.querySelector(".tg"), { autoAlpha: 0, duration: 0.4 }, T_CHAIN + 3.2);
march("ger", [[OJO[0] + 26, OJO[1] + 18], [1470, 712], [1390, 722], [1318, 736]], T_CHAIN + 0.1, 3.0, DUST);
B.caption("THE ONLY CAPTURE &middot; 1877", T_ONLY + 0.2, T_REM + 0.4);
// "Remember that, because the Army never would": the light on the red box
focus([1318, 736], 60, T_REM + 0.2, END + 1); PULSE(BLK("ger"), T_REM + 0.4, 1.2);
if (GD.var.audit) LABEL_AUDIT([5, 12, 20, 30, 40, 50, 60, 70, 80], { show: true });
}
