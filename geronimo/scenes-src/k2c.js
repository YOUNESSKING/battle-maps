// K2C (ch2-5, ch2-6), Battle 29 "Geronimo Was Never Caught", CHAPTER 2: Mexico closes in (troops may cross the border; Mexican soldiers on the
// band's trail); Miles's other idea: the Fort Apache Chiricahua who never left the reservation, nearly 400 people, men, women and children,
// including the Army's own scouts, would also have to go; Miles chooses Lt. Charles Gatewood and two Chiricahua men, Kayitah and Martine: a few men
// on mules heading into the mountains (teaser: the light narrows on the Sierra de Teras). Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k2c border ch2-5 ch2-6 --borrow
// Map `border` (z9). Map px: Fort Bowie 1373,385, Fronteras 1326,918 (painted town), Bavispe bend 1450,948, Sierra de Teras 1501,973 (LOW),
//   the 1854 line y ~733 here. Fort Apache (33.79 N) is NORTH of this map: the reservation people are drawn at the north edge under a tag
//   "FORT APACHE, FARTHER NORTH" (not at a false place).
// FACTS (FACT_NOTES_part1 C-E): the cross-border agreement let US troops cross; Mexican troops threatened the band (no number: [H]); Miles decided
//   to remove the Fort Apache Chiricahua ("nearly four hundred persons", SENATE; 382), scouts included; Gatewood (6th Cav., known and trusted
//   by Geronimo; ordered 13 July) with Kayitah and Martine (relatives in the band). Plaque JULY 1886 at frame 0 (no date spoken in ch2-5/2-6:
//   Miles's decision and Gatewood's orders were July; the Mexican pressure ran into August, see OWNER_DECISIONS 5).
// Beats (voice pauses, scene s: 2.49-3.02, 8.86-9.46, 11.25-11.65, 13.97-14.54, 18.94-19.23, 20.66-21.01, 22.22-22.89, 24.57-25.04, 27.20-27.98 |
//   ch2-6 27.95: 31.76-32.38, 35.12-35.50, 38.38-38.70, 41.44-42.11, 45.76-46.50, 49.12-49.50, 51.44-end):
//   frame 0: the Sierra Madre, the band (3 small red boxes), Lawton's boxes west, plaque JULY 1886, THE ARMIES; "Mexico was closing in": grey boxes
//   in from the south edge + tag MEXICAN TROOPS + THE ARMIES third row; "Mexico had agreed": the line glows, a thin blue arrow crosses it +
//   caption; "on the band's trail": the grey boxes close, the band turns north toward Fronteras; "And Miles had another idea": his banner at Fort
//   Bowie; "never left the reservation": the camera to the north edge, red family marks + tag FORT APACHE, FARTHER NORTH; "nearly four hundred":
//   card ABOUT 400 PEOPLE; "Men, women and children": the marks pulse + blue boxes ring them; "Including the scouts": two blue scout boxes inside
//   the ring + tag. ch2-6 "find Geronimo": the camera south, the light + tag on the band; "Charles Gatewood": his banner (portrait from
//   arch_gatewood.jpg) on a small blue box at Fort Bowie; "Kayitah" / "Martine": tagged blue marks beside him; "A few men on mules": the party rides
//   south (route line, steady) toward Fronteras; "into the mountains": the light narrows on the Sierra de Teras; "five thousand could not": the
//   other blue boxes dim.
{
const P = "ch2-5", Q = "ch2-6";
const T_CLOSE = at(P, "Mexico was closing in"), T_AGREE = at(P, "Mexico had agreed"), T_TRAIL = at(P, "Mexican soldiers were on the band's trail"),
  T_MIL = at(P, "And Miles had another idea"), T_NEVER = at(P, "never left the reservation"), T_400 = at(P, "nearly four hundred people"),
  T_MWC = at(P, "Men, women and children"), T_SCT = at(P, "Including the scouts");
const T_FIND = at(Q, "actually find Geronimo"), T_GW = at(Q, "Charles Gatewood"), T_KAY = at(Q, "Kayitah"), T_MAR = at(Q, "Martine"),
  T_MULES = at(Q, "A few men on mules"), T_MTN = at(Q, "heading into the mountains"), T_5000 = at(Q, "five thousand could not");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const BOWIE = [1373, 385], TERAS = [1501, 973];
camera([[0, 1470, 1060, 1.0], [T_TRAIL + 2.0, 1450, 1000, 1.0, "sine.inOut"], [T_MIL, 1440, 900, 0.92, "sine.inOut"], [T_NEVER + 1.6, 1360, 420, 0.95, "power2.inOut"],
  [T_SCT + 2.4, 1360, 430, 0.97], [T_FIND + 1.2, 1430, 720, 0.95, "power2.inOut"], [T_MULES, 1430, 720, 0.98], [T_MTN + 2.0, 1450, 860, 1.25, "sine.inOut"],
  [END, 1470, 920, 1.45, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) g.style.background = "#6f6c66"; };
const DUST = { trail: false, dustSize: 24, dustOp: 0.35 };
const MARK = (p, t, col = "#bc2528", tag = null, r = 8) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div>
  ${tag ? `<div class="tg" style="position:absolute;left:14px;top:-12px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.88);padding:2px 9px;border-left:3px solid ${col}">${tag}</div>` : ""}</div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "none" }, t + (k - 1) * dur / (pts.length - 1)); };
const ROUTE_T = (pts, t, dur, until, col = "#2c57b7", w = 4.0) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
const CARD = (txt, t, until, top = 820) => { const c = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", top, t, until);
  c.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return c; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("JULY 1886");
const A2 = [{ name: "US Army", sub: "Miles's command", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band + the reservation", color: "#bc2528" }];
BW.legend(T_CLOSE + 0.8, T_400 - 0.2, [...A2, { name: "Mexican troops", sub: "Sonora", color: "#8d8a82" }]);
BW.legend(T_400 + 3.2, END + 1, [...A2, { name: "Mexican troops", sub: "Sonora", color: "#8d8a82" }]);
// frame 0: the band in the Sierra Madre; Lawton's boxes to the west
const RB0 = { r1: [1600, 1250], r2: [1660, 1290], r3: [1590, 1320] };
Object.entries(RB0).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
const LW = { l1: [1330, 1150], l2: [1290, 1080], l3: [1380, 1215] };
Object.entries(LW).forEach(([id, p], i) => UNIT(id, "allies", p, i === 2 ? "supply" : i ? "infantry" : "cavalry", { ech: "" }));
// "Mexico was closing in from the other side": grey boxes from the south edge + tag
const MX0 = { mx1: [1560, 1580], mx2: [1650, 1590], mx3: [1740, 1570] }, MX1 = { mx1: [1540, 1420], mx2: [1640, 1440], mx3: [1730, 1410] }, MX2 = { mx1: [1520, 1150], mx2: [1600, 1180], mx3: [1690, 1160] };
Object.entries(MX0).forEach(([id, p], i) => { UNIT(id, "allies", p, i === 1 ? "cavalry" : "infantry", { ech: "", t: T_CLOSE + 0.1 + i * 0.12, ...(i === 0 ? { name: "MEXICAN TROOPS", nameAt: T_CLOSE + 0.2 } : {}) }); GREY(id); });
Object.keys(MX0).forEach((id, i) => march(id, [MX0[id], MX1[id]], T_CLOSE + 0.6 + i * 0.1, 2.2, DUST));
TAGOUT("mx1", T_CLOSE + 3.4);
// "Mexico had agreed to let American troops cross the border": the line glows; a thin blue arrow crosses it; caption
{ const BL = LLYT([[31.333, -111.2], [31.333, -108.208], [31.783, -108.208], [31.783, -106.3]]), g = document.createElementNS(NSs, "path");
  g.setAttribute("d", "M" + BL.map((q) => q.join(" ")).join(" L")); Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linecap": "round", opacity: 0, "stroke-width": 3.6 }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = "drop-shadow(0 0 3px #f0cf6e)"; OVL.appendChild(g); const L = g.getTotalLength(); gsap.set(g, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(g, { opacity: 0.9, duration: 0.2 }, T_AGREE); tl.to(g, { attr: { "stroke-dashoffset": 0 }, duration: 1.4, ease: "sine.inOut" }, T_AGREE); tl.to(g, { opacity: 0, duration: 0.8 }, T_AGREE + 3.0); }
arw({ pts: [[1180, 640], [1200, 740], [1230, 850]], side: "carth", t: T_AGREE + 0.6, dur: 0.9, width: AW(1.0, 11) });
B.caption("US TROOPS MAY CROSS INTO MEXICO", T_AGREE + 0.4, T_TRAIL - 0.1);
// "and Mexican soldiers were on the band's trail too": the grey boxes close; the band turns north toward Fronteras / the Sierra de Teras
Object.keys(MX1).forEach((id, i) => march(id, [MX1[id], MX2[id]], T_TRAIL + 0.1 + i * 0.1, 3.0, DUST));
const RB1 = { r1: [1490, 985], r2: [1550, 1010], r3: [1470, 1050] };
Object.keys(RB0).forEach((id, i) => march(id, [RB0[id], [RB0[id][0] - 50, RB0[id][1] - 140], RB1[id]], T_TRAIL + 0.3 + i * 0.1, 3.4, DUST));
// "And Miles had another idea": his banner at Fort Bowie
UNIT("gar", "allies", [BOWIE[0] - 10, BOWIE[1] + 40], "infantry", { ech: "", t: T_MIL - 0.2 });
BANNER("miles", "Nelson Miles", "us", "gar", T_MIL + 0.05, { side: "ne", until: T_NEVER + 0.6 });
// "the Chiricahua who had never left the reservation, at Fort Apache": the camera north; family marks at the north edge + tag
const FAM = [[1310, 92], [1338, 108], [1366, 90], [1394, 110], [1322, 128], [1352, 134], [1384, 136], [1410, 94]].map((p, i) => MARK(p, T_NEVER + 0.6 + i * 0.07));
const FTAG = (() => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-150px;top:-14px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:19px;letter-spacing:.14em;color:#f4eedd;background:rgba(27,25,20,.9);padding:3px 12px;border-left:3px solid #bc2528">&uarr; FORT APACHE, FARTHER NORTH</div></div>`, 1360, 40, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, T_NEVER + 1.0); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_SCT + 2.6); return el; })();
CARD("ABOUT 400 PEOPLE", T_400 + 0.05, T_400 + 3.0);
// "Men, women and children": the marks pulse; blue boxes ring them
tl.fromTo(FAM, { scale: 1 }, { scale: 1.35, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.04, immediateRender: false }, T_MWC + 0.1);
const RING = { g1: [1200, 100], g2: [1520, 100], g3: [1250, 220], g4: [1470, 220], g5: [1360, 250] };
Object.entries(RING).forEach(([id, p], i) => UNIT(id, "allies", p, i % 2 ? "infantry" : "cavalry", { ech: "", t: T_MWC + 0.5 + i * 0.1 }));
// "Including the scouts who had served the Army": two blue scout boxes inside the ring + tag
UNIT("s1", "allies", [1300, 175], "infantry", { ech: "", t: T_SCT + 0.05 }); SMALL("s1");
UNIT("s2", "allies", [1420, 175], "infantry", { ech: "", t: T_SCT + 0.15, name: "APACHE SCOUTS", nameAt: T_SCT + 0.2 }); SMALL("s2");
TAGOUT("s2", T_SCT + 3.4);
// ch2-6 "Miles needed someone who could actually find Geronimo": the camera south; the light + tag on the band
{ const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:22px;top:-40px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f4eedd;background:#bc2528;padding:2px 9px">GERONIMO</div></div>`, RB1.r1[0], RB1.r1[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_FIND + 0.1); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_FIND + 3.4); }
focus([1505, 1010], 90, T_FIND + 0.2, T_GW - 0.2);
// the reservation group leaves the frame story (no clutter round the Gatewood banner)
["g1", "g2", "g3", "g4", "g5", "s1", "s2"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_FIND + 0.2 + i * 0.05));
FAM.forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.6 }, T_FIND + 0.3));
// "He chose a thin, sick lieutenant named Charles Gatewood": his banner on a small blue box at Fort Bowie
UNIT("gw", "allies", [BOWIE[0] + 40, BOWIE[1] + 60], "cavalry", { ech: "", t: T_GW - 0.1 }); SMALL("gw");
BANNER("gatewood", "Charles Gatewood", "us", "gw", T_GW + 0.05, { side: "ne" });
// "two Chiricahua men, Kayitah and Martine": two tagged blue marks beside him
const KY = MARK([1300, 510], T_KAY + 0.02, "#2c57b7", "KAYITAH");
const MT = MARK([1470, 520], T_MAR + 0.02, "#2c57b7", "MARTINE");
// "A few men on mules, heading into the mountains": the party rides south (steady), toward Fronteras and the Sierra de Teras
const GR = [[BOWIE[0] + 40, BOWIE[1] + 60], [1390, 560], [1370, 733], [1350, 860], [1400, 930], [1440, 945]];
ROUTE_T(GR, T_MULES + 0.1, END - T_MULES - 0.4, END + 1);
march("gw", GR, T_MULES + 0.1, END - T_MULES - 0.4, { trail: false, dustSize: 18, dustOp: 0.35 });
MOVE(KY, [null, ...GR.slice(1).map((p) => [p[0] - 34, p[1] - 30])], T_MULES + 0.2, END - T_MULES - 0.5);
MOVE(MT, [null, ...GR.slice(1).map((p) => [p[0] - 10, p[1] - 70])], T_MULES + 0.3, END - T_MULES - 0.6);
[KY, MT].forEach((m) => tl.to(m.querySelector(".tg"), { autoAlpha: 0, duration: 0.4 }, T_MULES + 2.6));
// "into the mountains": the light narrows on the Sierra de Teras; the band waits there
focus(TERAS, 110, T_MTN + 0.4, END + 1);
// "to do what five thousand could not": every other blue box dims
["l1", "l2", "l3", "gar"].forEach((id, i) => tl.to(B.units[id].el, { opacity: 0.35, duration: 0.8 }, T_5000 + 0.1 + (i % 4) * 0.05));
if (GD.var.audit) LABEL_AUDIT([3, 9, 15, 21, 27, 33, 39, 45, 51], { show: true });
}
