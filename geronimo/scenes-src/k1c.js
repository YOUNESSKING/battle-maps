// K1C (ch1-4), Battle 29 "Geronimo Was Never Caught", CHAPTER 1: General George Crook and his Apache scouts; January 1886, the scouts find the
// band's camp deep in Mexico, Mexican irregulars attack the scouts (by mistake, Mexico said) and shoot Captain Emmet Crawford (he dies a week
// later); March 1886, the talks at the Cañón de los Embudos, about 25 miles south of the border. Style W borrow look (LOCK v2 = r22), content
// only. NO gunfire (the brief: fire only where told; Crawford's death = his box fading, no shots, no shake).
// Build (from geronimo/): python3 kit/build_scene.py k1c border ch1-4 ch1-4 --borrow
// Map `border` (z9, 3.82 px/km). Map px (kit/PLACES.md): Fort Bowie 1373,385, Embudos 1451,845 (LOW), San Bernardino Ranch 1434,732, Fronteras
//   1326,918 (painted town), Sierra Madre 1695,1234 (LOW); the 1854 line = LLYT([[31.333,-111.07],[31.333,-108.208],[31.783,-108.208],[31.783,-106.53]]).
//   The January camp (Crawford, near the Aros, ~29.8N) is drawn schematically at the south edge ("deep in Mexico").
// FACTS (FACT_NOTES_part1 B): 10-11 Jan 1886 Crawford's scouts surprised the camp; next day Mexican irregulars attacked and shot Crawford; he died
//   a week later; 25-27 March 1886 Cañón de los Embudos, about 25 miles south of the line (plaque 25 MARCH 1886: the day spoken).
// Beats (voice pauses, scene s: 3.05-3.71, 6.00-6.38, 7.56-7.88, 9.89-10.30, 14.00-14.66, 17.53-18.02, 19.68-20.01, 22.69-23.16, 26.71-27.10,
//   30.35-30.98, 32.00-32.54, 34.41-35.09, 38.47-38.86, 42.29-42.64, 46.49-end 47.21):
//   frame 0: Fort Bowie, two blue cavalry boxes, plaque 1885, THE ARMIES; "General George Crook": his banner; "Apache scouts": three blue scout
//   boxes + tag APACHE SCOUTS; "the Sierra Madre": label in the south-east; "both sides of the line": the border glows gold; "In January
//   eighteen eighty-six": plaque JAN. 1886, the scouts march south deep into Mexico, the camera follows; "found the band's camp": red marks +
//   small red boxes; "Mexican irregulars": grey boxes from the east + tag + THE ARMIES third row; "Captain Emmet Crawford": tag on the lead scout
//   box; "He died a week later": his box fades (BW.wipe, no shake); the band slips away; "by March": plaque MARCH 1886, the scouts come north,
//   Crook rides south; "the twenty-fifth of March": plaque 25 MARCH 1886; "Geronimo and Naiche came to talk": red boxes + tags come in and stop
//   facing the blue boxes; "Cañón de los Embudos": label; "twenty-five miles south": an ink line to the border + label 25 miles.
{
const P = "ch1-4";
const T_CROOK = at(P, "General George Crook"), T_SCOUT = at(P, "Apache scouts"), T_SM = at(P, "the Sierra Madre"), T_LINE = at(P, "on both sides of the line"),
  T_JAN = at(P, "In January eighteen eighty-six"), T_FOUND = at(P, "found the band's camp"), T_MEX = at(P, "Mexican irregulars"),
  T_CRAW = at(P, "Captain Emmet Crawford"), T_WEEK = at(P, "He died a week later"), T_MAR = at(P, "by March"), T_25 = at(P, "the twenty-fifth of March"),
  T_TALK = at(P, "Geronimo and Naiche came to talk"), T_EMB = at(P, "the Cañón de los Embudos"), T_25M = at(P, "twenty-five miles south");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const BOWIE = [1373, 385], EMB = [1451, 845], CAMP = LYT(29.8, -109.0);
camera([[0, 1420, 560, 1.25], [T_SCOUT, 1420, 560, 1.25], [T_SM + 0.2, 1480, 700, 1.05, "sine.inOut"], [T_JAN + 0.2, 1480, 720, 1.05],
  [T_FOUND + 0.6, 1520, 1080, 1.2, "power2.inOut"], [T_WEEK + 1.2, 1530, 1120, 1.25], [T_MAR + 2.2, 1440, 760, 1.4, "power2.inOut"],
  [T_TALK + 1.0, 1445, 790, 1.65, "sine.inOut"], [END, 1445, 795, 1.7]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) g.style.background = "#6f6c66"; };
const DUST = { trail: false, dustSize: 18, dustOp: 0.35 };
const MARK = (p, t, col = "#bc2528", r = 8) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const ROUTE_T = (pts, t, dur, until, col = "#2c57b7", w = 4.0) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1885");
const A2 = [{ name: "US Army", sub: "Crook's column + scouts", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band", color: "#bc2528" }];
BW.legend(0, T_MEX - 0.1, A2); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_MEX + 0.7, END + 1, [...A2, { name: "Mexican troops", sub: "irregulars", color: "#8d8a82" }]);
// frame 0: the column at Fort Bowie; "General George Crook": his banner
UNIT("cr1", "allies", [BOWIE[0] - 40, BOWIE[1] + 30], "cavalry", { ech: "" });
UNIT("cr2", "allies", [BOWIE[0] + 40, BOWIE[1] + 40], "cavalry", { ech: "" });
BANNER("crook", "George Crook", "us", "cr1", T_CROOK + 0.05, { side: "nw" });
// "Apache scouts, many of them Chiricahua themselves": three blue scout boxes + tag
const SC0 = { sc1: [1300, 500], sc2: [1380, 520], sc3: [1460, 500] };
UNIT("sc1", "allies", SC0.sc1, "infantry", { ech: "", t: T_SCOUT + 0.05 });
UNIT("sc2", "allies", SC0.sc2, "infantry", { ech: "", t: T_SCOUT + 0.15, name: "APACHE SCOUTS", nameAt: T_SCOUT + 0.2 });
UNIT("sc3", "allies", SC0.sc3, "infantry", { ech: "", t: T_SCOUT + 0.25 });
TAGOUT("sc2", T_SCOUT + 3.4);
PLACE_LABEL("Sierra Madre", [1700, 1150], T_SM + 0.1, { size: 30 });
// "It was dangerous work on both sides of the line": the 1854 line glows gold, left to right
{ const BL = LLYT([[31.333, -111.07], [31.333, -108.208], [31.783, -108.208], [31.783, -106.53]]), g = document.createElementNS(NSs, "path");
  g.setAttribute("d", "M" + BL.map((q) => q.join(" ")).join(" L")); Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linecap": "round", opacity: 0, "stroke-width": 3 / 1.05 }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = "drop-shadow(0 0 3px #f0cf6e)"; OVL.appendChild(g); const L = g.getTotalLength(); gsap.set(g, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(g, { opacity: 0.9, duration: 0.2 }, T_LINE); tl.to(g, { attr: { "stroke-dashoffset": 0 }, duration: 1.6, ease: "sine.inOut" }, T_LINE); tl.to(g, { opacity: 0, duration: 0.8 }, T_LINE + 3.2); SFX("tick", T_LINE); }
// "In January eighteen eighty-six, Crook's scouts found the band's camp deep in Mexico": plaque; the scouts march south (route line)
BW.date("JAN. 1886", T_JAN + 0.3); SFX("tick", T_JAN + 0.4);
const SC1 = { sc1: [CAMP[0] - 120, CAMP[1] - 70], sc2: [CAMP[0] - 50, CAMP[1] - 120], sc3: [CAMP[0] - 150, CAMP[1] + 10] };
const SROUTE = [[1380, 540], [1420, 733], [1460, 950], [1490, 1150], [CAMP[0] - 60, CAMP[1] - 110]];
ROUTE_T(SROUTE, T_JAN + 0.5, 4.6, T_MEX + 1.0);
Object.keys(SC0).forEach((id, i) => march(id, [SC0[id], [1420 + (i - 1) * 50, 733], [1470 + (i - 1) * 50, 1000], SC1[id]], T_JAN + 0.5 + i * 0.15, 4.6, DUST));
// the band's camp (red marks + small red boxes)
const CM = [[CAMP[0] + 40, CAMP[1] + 6], [CAMP[0] + 62, CAMP[1] + 22], [CAMP[0] + 44, CAMP[1] + 34], [CAMP[0] + 70, CAMP[1] - 6]].map((p, i) => MARK(p, T_FOUND + 0.2 + i * 0.06));
const RB0 = { rb1: [CAMP[0] + 110, CAMP[1] - 30], rb2: [CAMP[0] + 120, CAMP[1] + 50], rb3: [CAMP[0] + 20, CAMP[1] + 80] };
Object.entries(RB0).forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "", t: T_FOUND + 0.4 + i * 0.1 }); SMALL(id); });
// "and the next morning Mexican irregulars attacked the scouts": grey boxes from the east + tag (no shots)
const MX0 = { mx1: [CAMP[0] + 380, CAMP[1] - 120], mx2: [CAMP[0] + 400, CAMP[1] - 20] }, MX1 = { mx1: [CAMP[0] + 60, CAMP[1] - 150], mx2: [CAMP[0] + 90, CAMP[1] - 90] };
UNIT("mx1", "allies", MX0.mx1, "infantry", { ech: "", t: T_MEX + 0.05, name: "MEXICAN IRREGULARS", nameAt: T_MEX + 0.1 }); GREY("mx1");
UNIT("mx2", "allies", MX0.mx2, "cavalry", { ech: "", t: T_MEX + 0.15 }); GREY("mx2");
Object.keys(MX0).forEach((id, i) => march(id, [MX0[id], MX1[id]], T_MEX + 0.4 + i * 0.1, 2.4, DUST));
TAGOUT("mx1", T_MEX + 3.4);
// the band slips away south-east while the two sides face each other
CM.forEach((el, i) => tl.to(el, { autoAlpha: 0, duration: 0.8 }, T_MEX + 1.2 + i * 0.1));
Object.keys(RB0).forEach((id, i) => { march(id, [RB0[id], [RB0[id][0] + 160, RB0[id][1] + 70]], T_MEX + 1.0 + i * 0.1, 2.4, DUST); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_MEX + 3.0 + i * 0.1); });
// "and shot their commander, Captain Emmet Crawford": his tag on the lead scout box; "He died a week later": his box fades (no shake)
UNIT("cw", "allies", [CAMP[0] - 130, CAMP[1] - 165], "infantry", { ech: "", t: T_CRAW - 0.1, name: "CAPT. EMMET CRAWFORD", nameAt: T_CRAW }); SMALL("cw");
focus([CAMP[0] - 130, CAMP[1] - 165], 70, T_CRAW + 0.1, T_WEEK + 1.8);
BW.wipe("cw", T_WEEK + 0.4, { from: MX1.mx1, at: [CAMP[0] - 130, CAMP[1] - 165], marks: 0, until: END + 1 });
// "Still, by March, the pressure worked": plaque; the grey boxes withdraw east; the scouts come north toward the line; Crook rides south
BW.date("MARCH 1886", T_MAR + 0.2); SFX("tick", T_MAR + 0.3);
Object.keys(MX1).forEach((id, i) => { march(id, [MX1[id], [MX1[id][0] + 260, MX1[id][1] + 20]], T_MAR + 0.1 + i * 0.1, 2.2, DUST); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.5 }, T_MAR + 2.2 + i * 0.1); });
const SC2 = { sc1: [1330, 830], sc2: [1300, 770], sc3: [1360, 880] };
Object.keys(SC1).forEach((id, i) => march(id, [SC1[id], [1450 + (i - 1) * 50, 1050], SC2[id]], T_MAR + 0.3 + i * 0.12, 3.6, DUST));
march("cr1", [[BOWIE[0] - 40, BOWIE[1] + 30], [1400, 560], [1418, 700], [1405, 805]], T_MAR + 0.4, 3.6, DUST);
march("cr2", [[BOWIE[0] + 40, BOWIE[1] + 40], [1440, 560], [1400, 690], [1360, 755]], T_MAR + 0.5, 3.6, DUST);
// "On the twenty-fifth of March": plaque; "Geronimo and Naiche came to talk": red boxes + tags come in from the south-east and stop
BW.date("25 MARCH 1886", T_25 + 0.2); SFX("tick", T_25 + 0.3);
UNIT("ger", "british", [1590, 960], "cavalry", { ech: "", t: T_TALK - 0.1, name: "GERONIMO", nameAt: T_TALK + 0.05 }); SMALL("ger");
UNIT("nai", "british", [1620, 900], "cavalry", { ech: "", t: T_TALK + 0.1, name: "NAICHE", nameAt: T_TALK + 0.6 }); SMALL("nai");
UNIT("rb4", "british", [1640, 990], "cavalry", { ech: "", t: T_TALK + 0.2 }); SMALL("rb4");
march("ger", [[1590, 960], [1500, 885]], T_TALK + 0.3, 2.4, DUST); march("nai", [[1620, 900], [1530, 840]], T_TALK + 0.4, 2.4, DUST);
march("rb4", [[1640, 990], [1560, 920]], T_TALK + 0.5, 2.4, DUST);
// "at a place in Sonora called the Cañón de los Embudos": the label; "about twenty-five miles south of the border": ink line + 25 miles
PLACE_LABEL("Cañón de los Embudos", [EMB[0] - 5, EMB[1] + 82], T_EMB + 0.05, { size: 26, dy: 0 });
focus([1460, 845], 90, T_EMB + 0.2, END + 1);
inkTrace([[1440, 835], [1436, 785], [1432, 735]], T_25M + 0.05, END + 1, 3.0).setAttribute("stroke", "#efe3c8");
PLACE_LABEL("25 miles", [1500, 770], T_25M + 0.4, { size: 26, dy: -14 });
if (GD.var.audit) LABEL_AUDIT([3, 8, 14, 20, 26, 32, 38, 44], { show: true });
}
