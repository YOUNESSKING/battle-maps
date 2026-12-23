// K1B (ch1-3), Battle 29 "Geronimo Was Never Caught", CHAPTER 1: the last breakout, 17 May 1885, from Turkey Creek near Fort Apache (about 140
// people, Naiche, Geronimo); the flight to Mexico (settlers killed along the way: grey marks fade, restrained); Ulzana's raid over the winter
// (about 1,200 miles through Arizona and New Mexico, 38 killed, settlers and reservation Apaches alike); more than 400 Chiricahua stayed home.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k1b apacheria ch1-3 ch1-3 --borrow
// Map `apacheria` (z7). Map px (kit/PLACES.md): Fort Apache 1314,649, Turkey Creek 1327,655 (LOW), San Carlos 1268,715, Fort Bowie 1365,827,
//   Ojo Caliente 1532,672, the dashed border ~y 885-900, Sierra Madre 1446,1039 (LOW).
// FACTS (FACT_NOTES_part1 A): breakout 17 May 1885 from Turkey Creek (about 140, as spoken); Ulzana's raid Nov-Dec 1885: ~1,200 miles, 38 killed,
//   the dead included Apaches on the reservation (route drawn schematically: NM, the Black Range, the Fort Apache reservation, back to Mexico).
// Beats (voice pauses, scene s: 1.55-2.10, 4.45-4.79, 8.03-8.55, 10.23-10.62, 11.77-12.07, 14.96-15.59, 19.56-19.99, 21.38-21.71, 23.78-24.47,
//   25.28-25.70, 32.43-32.87, 34.50-34.99, 38.11-38.77, 39.85-40.22, 42.39-end 43.17):
//   frame 0: the Fort Apache country, the blue garrison box, the red camp marks at Turkey Creek, plaque 1877 (from k1a), THE ARMIES;
//   "He broke out more than once": two short red arrows out of the reservation (earlier breakouts); "the seventeenth of May, eighteen
//   eighty-five": plaque 17 MAY 1885; "Turkey Creek" / "Fort Apache": labels; "about a hundred and forty people": card + red boxes drop in;
//   "Naiche" / "Geronimo": tags on the lead boxes; "about to be arrested": the blue box pulses; "fled for Mexico": the red boxes ride south-east
//   to the border and into the Sierra Madre (ink trace), the camera pulls out; "killed settlers": grey marks fade along the route; "Over that
//   winter": plaque NOV. 1885 (Ulzana rode Nov-Dec 1885; "WINTER 1885" does not fit the plaque); "Ulzana": a small red box + tag; "twelve hundred miles": its loop north and back (red ink) + caption;
//   "thirty-eight": card ULZANA'S RAID · 38 KILLED, grey marks fade on the loop; "Most Chiricahua": the camera back to Fort Apache, red family
//   marks round Turkey Creek + caption MORE THAN 400 STAYED HOME.
{
const P = "ch1-3";
const T_ONCE = at(P, "He broke out more than once"), T_MAY = at(P, "the seventeenth of May"), T_TC = at(P, "Turkey Creek"), T_FA = at(P, "Fort Apache"),
  T_140 = at(P, "a hundred and forty"), T_NAI = at(P, "Naiche"), T_GER = at(P, "Geronimo as a war leader"), T_ARR = at(P, "about to be arrested"),
  T_FLED = at(P, "As they fled for Mexico"), T_KILL = at(P, "raiders killed settlers"), T_WIN = at(P, "Over that winter"), T_ULZ = at(P, "Ulzana"),
  T_1200 = at(P, "twelve hundred miles"), T_38 = at(P, "thirty-eight"), T_ALIKE = at(P, "Apaches on the reservation alike"),
  T_MOST = at(P, "Most Chiricahua"), T_400 = at(P, "more than four hundred");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const FA = [1314, 649], TC = [1342, 664];
camera([[0, 1345, 720, 2.3], [T_140, 1345, 725, 2.35], [T_FLED + 0.2, 1350, 740, 2.3], [T_FLED + 3.6, 1385, 850, 1.75, "power2.inOut"],
  [T_WIN, 1390, 850, 1.72], [T_1200 + 0.6, 1395, 820, 1.62, "sine.inOut"], [T_ALIKE, 1390, 815, 1.62], [T_MOST + 1.4, 1335, 700, 2.4, "power2.inOut"],
  [END, 1335, 698, 2.45]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const DUST = { trail: false, dustSize: 16, dustOp: 0.35 };
const MARK = (p, t, col = "#bc2528", r = 8) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div></div>`, p[0], p[1], {}));
  if (t > 0) { gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); } else gsap.set(el, { autoAlpha: 1 }); return el; };
// a route line drawn at the unit's own steady speed (t .. t+dur), held, then faded at until (inkTrace caps its life at 3.5 s)
const ROUTE_T = (pts, t, dur, until, col = "#bc2528", w = 4.2) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
const CARD = (txt, t, until) => { const c = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 820, t, until);
  c.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return c; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1877");
// r3 (critic A 2): apacheria is baked WITHOUT the 1854 line; it is drawn here as a thin dark dashed overlay (kit/PLACES.md "apacheria border
//   polyline (overlay)"), styled like the painted dashed border, only from a post-1854 beat on
const BORDER_OV = (t, sc) => { const g = document.createElementNS(NSs, "path"), P = [[1629.6, 866.1], [1476.6, 866.1], [1476.6, 914.2], [1215.7, 914.2], [875.5, 790.4]];
  g.setAttribute("d", "M" + P.map((q) => q.join(" ")).join(" L"));
  Object.entries({ fill: "none", stroke: "#342c1e", "stroke-width": (2.2 / sc).toFixed(2), "stroke-dasharray": `${(14 / sc).toFixed(1)} ${(9 / sc).toFixed(1)}`, "stroke-linecap": "butt", opacity: 0 }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = "drop-shadow(0 0 1.5px rgba(214,206,170,.55))"; OVL.appendChild(g);
  if (t > 0) tl.to(g, { opacity: 0.6, duration: 0.8 }, t); else gsap.set(g, { opacity: 0.6 }); return g; };
BORDER_OV(0, 2.0);
const ARMIES = [{ name: "US Army", sub: "", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "", color: "#bc2528" }];
BW.legend(0, T_38 - 0.2, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_38 + 3.6, END + 1, ARMIES);
// frame 0: the garrison at Fort Apache, the Chiricahua camp marks at Turkey Creek
UNIT("fa1", "allies", [FA[0] - 40, FA[1] - 14], "infantry", { ech: "" });
const HOME = [[1352, 650], [1368, 662], [1356, 676], [1372, 682], [1340, 684]].map((p) => MARK(p, 0));
// "He broke out more than once": two short red arrows out of the reservation (earlier breakouts), quick
[[[1290, 728], [1320, 790], [1350, 840]], [[1330, 700], [1400, 760], [1440, 820]]].forEach((pts, i) =>
  arw({ pts, side: "rome", t: T_ONCE + 0.2 + i * 0.35, dur: 0.8, width: AW(2.3, 11) }));
// "the seventeenth of May, eighteen eighty-five": plaque; the labels
BW.date("17 MAY 1885", T_MAY + 0.3); SFX("tick", T_MAY + 0.4);
PLACE_LABEL("Turkey Creek", [1412, 640], T_TC + 0.05, { size: 24, dy: -10 });
PLACE_LABEL("Fort Apache", [FA[0] - 40, FA[1] - 42], T_FA + 0.05, { size: 24 });
// "about a hundred and forty people": the card + the band's small red boxes (mounted) drop in by the camp
const RB0 = { r1: [1396, 690], r2: [1376, 712], r3: [1346, 728], r4: [1408, 736] };
Object.entries(RB0).forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "", t: T_140 + 0.1 + i * 0.1 }); SMALL(id); });
CARD("ABOUT 140 PEOPLE", T_140 + 0.1, T_NAI - 0.15);
// "among them Naiche, the son of Cochise, and Geronimo as a war leader": tags on the two lead boxes
UNIT("nai", "british", [1442, 702], "cavalry", { ech: "", t: T_NAI - 0.05, name: "NAICHE", nameAt: T_NAI + 0.05 }); SMALL("nai");
UNIT("ger", "british", [1386, 752], "cavalry", { ech: "", t: T_GER - 0.05, name: "GERONIMO", nameAt: T_GER + 0.05 }); SMALL("ger");
TAGOUT("nai", T_FLED + 2.8); TAGOUT("ger", T_FLED + 2.8);
// "They feared they were about to be arrested": the garrison pulses
PULSE(BLK("fa1"), T_ARR + 0.2, 1.22); PULSE(BLK("fa1"), T_ARR + 1.6, 1.15);
// "As they fled for Mexico": the band rides south-east to the border and into the Sierra Madre (ink trace, steady speed)
const ROUTE = [[1400, 740], [1420, 800], [1430, 860], [1432, 920], [1440, 980]];
ROUTE_T(ROUTE, T_FLED + 0.3, 4.6, T_WIN + 0.5);
const OFF = { nai: [24, -40], r1: [-30, -60], r2: [30, -10], r3: [-40, 10], r4: [40, 40], ger: [-20, 60] };
Object.keys(OFF).forEach((id, i) => { const [dx, dy] = OFF[id], st = id === "nai" ? [1442, 702] : id === "ger" ? [1386, 752] : RB0[id];
  march(id, [st, [1425 + dx * 0.5, 830 + dy * 0.5], [1440 + dx, 985 + dy]], T_FLED + 0.3 + i * 0.12, 4.6, DUST); });
// "raiders killed settlers along the way": grey marks fade along the route (restrained)
const SET = [[1450, 790], [1395, 830], [1460, 860]].map((p, i) => { const m = MARK(p, T_KILL + 0.1 + i * 0.25, "#8d8a82", 6);
  tl.to(m, { autoAlpha: 0, duration: 1.0 }, T_KILL + 1.8 + i * 0.25); return m; });
// "Over that winter": plaque; "a smaller party under Chihuahua's brother Ulzana": one small red box + tag at the border
BW.date("NOV. 1885", T_WIN + 0.2); SFX("tick", T_WIN + 0.3);
UNIT("ulz", "british", [1478, 930], "cavalry", { ech: "", t: T_ULZ - 0.05, name: "ULZANA", nameAt: T_ULZ + 0.05 }); SMALL("ulz");
// "rode some twelve hundred miles through Arizona and New Mexico": the loop (red ink) north through New Mexico, the reservation, back south
const LOOP = [[1478, 930], [1510, 850], [1520, 770], [1470, 700], [1380, 670], [1330, 700], [1310, 780], [1350, 860], [1420, 900], [1470, 935]];
ROUTE_T(LOOP, T_1200 - 0.4, 6.4, T_ALIKE + 1.2);
march("ulz", LOOP, T_1200 - 0.4, 6.4, DUST);
B.caption("ABOUT 1,200 MILES", T_1200 + 0.2, T_38 - 0.2);
// "and killed thirty-eight people": the card (THE ARMIES out); grey marks fade along the loop; "Apaches on the reservation alike": marks at the
//   reservation edge (red) fade too
CARD("ULZANA&rsquo;S RAID &middot; 38 KILLED", T_38 + 0.05, T_38 + 3.4);
[[1525, 800], [1470, 690], [1316, 760]].forEach((p, i) => { const m = MARK(p, T_38 + 0.3 + i * 0.2, "#8d8a82", 6); tl.to(m, { autoAlpha: 0, duration: 1.0 }, T_38 + 2.2 + i * 0.2); });
[[1362, 690], [1340, 702]].forEach((p, i) => { const m = MARK(p, T_ALIKE + 0.1 + i * 0.15, "#bc2528", 6); tl.to(m, { autoAlpha: 0, duration: 1.0 }, T_ALIKE + 1.6 + i * 0.15); });
TAGOUT("ulz", T_ALIKE + 1.0);
// the band waits in the Sierra Madre; Ulzana back in Mexico fades at the end of the loop
tl.to(B.units.ulz.el, { autoAlpha: 0, duration: 0.6 }, T_MOST + 0.4);
// "Most Chiricahua, more than four hundred of them, had stayed home": the camera back to Fort Apache; the home marks pulse + more marks
const MORE = [[1384, 646], [1394, 672], [1330, 694], [1384, 698], [1360, 640], [1398, 690]].map((p, i) => MARK(p, T_MOST + 0.6 + i * 0.08));
tl.fromTo(HOME.concat(MORE), { scale: 1 }, { scale: 1.35, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.03, immediateRender: false }, T_400 + 0.2);
focus([1365, 670], 60, T_MOST + 1.0, END + 1);
B.caption("MORE THAN 400 STAYED HOME", T_400 + 0.2, END + 1);
if (GD.var.audit) LABEL_AUDIT([3, 8, 14, 20, 26, 32, 38, 42], { show: true });
}
