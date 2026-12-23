// K1A (ch1-1, ch1-2), Battle 27 "After the Little Bighorn", CHAPTER 1 THE GREASY GRASS: June 1876, the great village on the Little Bighorn;
// the Rosebud (Crook fought to a standstill, pulls back); the Army's plan: three columns (Crook S, Gibbon W, Terry + the 7th Cavalry E), Custer
// sent ahead; "In other words": the routes close like a noose; the worry: the Lakota would scatter. Style W borrow look (LOCK v2 = r22), content
// only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k1a lbwide ch1-1 ch1-2 --borrow
// Map `lbwide` (z11, 18.6 px/km). Map px (kit/PLACES.md): village south 1246,583 / centre 1218,554 / north 1202,509 (W bank), Last Stand Hill
//   1183,457, Reno Hill 1256,560, Crow's Nest 1602,715 (LOW), Davis/Reno divide 1557,655 (LOW), Rosebud battlefield 1840,1183, LBH mouth 977,106.
//   Rosebud Creek ~x 1810-1860 (y 600-1200); the Bighorn NW; no baked names / towns.
// FACTS (FACT_NOTES A): ~1,000 lodges, 7,000-8,000 people, 1,500-1,800 warriors (spoken as estimates); Rosebud 17 June 1876 (no day spoken:
//   plaque JUNE 1876 only); three columns Crook (S, from Fort Fetterman), Gibbon (W, Montana column down the Yellowstone), Terry (E, Dakota
//   column, Fort Lincoln) with the 7th Cavalry; Custer sent ahead up the Rosebud (22 June) to find the village.
// Beats (voice pauses, scene s: 2.56-3.13, 5.02-5.38, 9.69-10.30, 11.10-11.50, 12.26-12.54, 14.70-15.08, 17.51-17.93, 20.10-20.52,
//   22.20-22.62, 25.89-26.62, 28.71-29.13, 33.57-34.06, 36.40-37.16 | ch1-2 37.14: 39.0-39.56, 42.33-42.73, 43.77-44.06, 45.13-45.41,
//   47.68-48.27, 50.78-51.03, 55.61-56.18, 56.94-57.13, 59.46-60.04, 63.47-end 64.17):
//   frame 0: title card CHAPTER 1 / THE GREASY GRASS alone over the valley (to the first pause); then the carved name GREASY GRASS on the river.
//   "In June eighteen seventy-six": plaque JUNE 1876; "the biggest gathering": the lodge marks spread along the west bank; band boxes drop in on
//   their names ("Hunkpapa", "Oglala", "Minneconjou", "Northern Cheyenne", "Arapaho": tags); "seven or eight thousand people" / "a thousand
//   lodges" / "fifteen hundred to eighteen hundred fighting men": captions on the words. "A week earlier, on Rosebud Creek": camera SE, carved
//   ROSEBUD; Crook's column + banner on "George Crook"; red mounted boxes ride in from the NW; "to a standstill": a thin red arrow, the blue boxes
//   stop and pulse; "pulled back": they fall back south.
//   ch1-2 "The Army's plan": the camera pulls out over the whole region; "Crook from the south" (pulse + ink route), "Gibbon from the west"
//   (column in from the NW + banner), "Alfred Terry from the east" (column in from the NE + banner); "the Seventh Cavalry": three cavalry boxes
//   beside Terry; "Custer was sent ahead": Custer's banner, the 7th rides up the Rosebud and over the divide; "to find the village": the light on
//   it; "In other words": the three routes close in (ink traces) + a shrinking ring; "scatter": small red arrows outward, the red boxes pulse.
{
const P = "ch1-1", Q = "ch1-2";
const T_JUNE = at(P, "In June eighteen seventy-six"), T_BIG = at(P, "the biggest gathering"), T_HUNK = at(P, "Hunkpapa"), T_OGL = at(P, "Oglala"),
  T_MIN = at(P, "Minneconjou"), T_CHEY = at(P, "Northern Cheyenne"), T_ARA = at(P, "a few Arapaho"), T_7K = at(P, "seven or eight thousand"),
  T_LODGE = at(P, "a thousand lodges"), T_FIGHT = at(P, "fifteen hundred"), T_WEEK = at(P, "A week earlier"), T_ROSE = at(P, "Rosebud Creek"),
  T_FOUGHT = at(P, "had fought"), T_CROOK = at(P, "George Crook"), T_STAND = at(P, "to a standstill"), T_PULL = at(P, "Crook had pulled back");
const T_PLAN = at(Q, "The Army's plan"), T_THREE = at(Q, "Three columns"), T_CS = at(Q, "Crook from the south"), T_GW = at(Q, "Gibbon from the west"),
  T_TE = at(Q, "General Alfred Terry"), T_7TH = at(Q, "the Seventh Cavalry"), T_CUS = at(Q, "Custer was sent ahead"), T_FIND = at(Q, "to find the village"),
  T_HOLD = at(Q, "hold it until"), T_OW = at(Q, "In other words"), T_WORRY = at(Q, "the Army's worry"), T_SCAT = at(Q, "would scatter");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const VIL = [1222, 548];
camera([[0, 1290, 640, 1.25], [T_BIG, 1280, 620, 1.3], [T_7K + 0.4, 1260, 590, 1.55, "sine.inOut"], [T_WEEK, 1270, 610, 1.5],
  [T_CROOK + 0.4, 1640, 1000, 1.2, "power2.inOut"], [T_PULL + 2.4, 1660, 1040, 1.15], [T_PLAN + 1.6, 1520, 760, 0.74, "power2.inOut"],
  [T_CUS, 1520, 760, 0.74], [T_FIND + 0.6, 1420, 680, 0.86, "sine.inOut"], [T_OW, 1410, 680, 0.86], [T_SCAT + 0.4, 1300, 620, 1.0, "sine.inOut"],
  [END, 1290, 615, 1.02]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const LEN = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// title card (alone on the opening words), then the carved river name in the first pause
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 1</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE GREASY GRASS</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 2.6 });
RIVER("little_bighorn_w", "Greasy Grass", 2.75, { near: [1255, 650], side: "right", size: 40 });
BW.date("JUNE 1876", T_JUNE + 0.3); SFX("tick", T_JUNE + 0.4);
// ---------------------------------------------------------------------------------------------------------------------------------
// the village: lodge marks along the WEST bank (village south 1246,583 .. north 1202,509), spreading S -> N on "the biggest gathering"
const VL = [[1252, 600], [1244, 582], [1232, 566], [1218, 553], [1210, 536], [1204, 520], [1198, 506], [1194, 494]];
const LODGES = []; { const tot = LEN(VL), n = 9;
  for (let k = 0; k <= n; k++) { let d = tot * k / n, i = 1; while (i < VL.length - 1 && d > Math.hypot(VL[i][0] - VL[i - 1][0], VL[i][1] - VL[i - 1][1])) { d -= Math.hypot(VL[i][0] - VL[i - 1][0], VL[i][1] - VL[i - 1][1]); i++; }
    const a = VL[i - 1], b = VL[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = Math.min(1, d / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    [1].forEach((r) => { const h = Math.sin((k * 7 + r * 3) * 12.9898) * 43758.5453, j = h - Math.floor(h);
      LODGES.push([a[0] + (b[0] - a[0]) * q - nx * (8 + 4 * j), a[1] + (b[1] - a[1]) * q - ny * (8 + 4 * j)]); }); } }
const LODGE_EL = LODGES.map(([x, y], i) => { const el = GG.pin(`<svg width="19" height="21" viewBox="-5 -9 10 11" style="display:block;overflow:visible"><path d="M0 -8 L4.6 1.6 L-4.6 1.6 Z" fill="#e9dfc6" stroke="#6b2a1e" stroke-width="0.9"/>
  <path d="M0 -8 L1.6 1.6 L-1.6 1.6 Z" fill="#bc2528" opacity=".85"/></svg>`, x, y, {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.3 }, T_BIG + 0.1 + i * 0.05); return el; });
// the bands: red mounted boxes drop in west of the lodges on their names (tags), pulled together into the camp
const BANDS = [["hk", [1196, 640], "HUNKPAPA", T_HUNK], ["og", [1150, 590], "OGLALA", T_OGL], ["mn", [1128, 528], "MINNECONJOU", T_MIN], ["ch", [1140, 462], "CHEYENNE", T_CHEY], ["ar", [1196, 420], "ARAPAHO", T_ARA]];
focus(VIL, 80, T_BIG + 0.3, T_HUNK - 0.1);
BANDS.forEach(([id, p, nm, t]) => { UNIT(id, "british", p, "cavalry", { ech: "", t: t + 0.02, name: nm, nameAt: t + 0.08 }); TAGOUT(id, t + 3.3); });
BW.legend(T_ARA + 1.2, T_PLAN - 0.2, [{ name: "US Army", sub: "the columns", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", color: "#bc2528" }]);
// the numbers, each on its words
B.caption("7,000 &ndash; 8,000 PEOPLE", T_7K + 0.1, T_LODGE - 0.1);
B.caption("ABOUT 1,000 LODGES", T_LODGE + 0.1, T_FIGHT - 0.1);
B.caption("1,500 &ndash; 1,800 FIGHTING MEN", T_FIGHT + 0.1, T_WEEK - 0.05);
BANDS.forEach(([id], i) => PULSE(BLK(id), T_FIGHT + 0.3 + i * 0.08, 1.18));
tl.fromTo(LODGE_EL, { scale: 1 }, { scale: 1.3, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.01, immediateRender: false }, T_LODGE + 0.3);
// ---------------------------------------------------------------------------------------------------------------------------------
// "A week earlier, on Rosebud Creek": the carved name; Crook's column on the creek; warriors ride in from the north-west
RIVER("rosebud_w", "Rosebud", T_ROSE + 0.05, { near: [1840, 900], side: "right", size: 40 });
const CRK = { cr1: [1850, 1190], cr2: [1910, 1220], cr3: [1870, 1260] };
UNIT("cr1", "allies", CRK.cr1, "cavalry", { ech: "", t: T_ROSE + 0.3 });
UNIT("cr2", "allies", CRK.cr2, "infantry", { ech: "", t: T_ROSE + 0.4 });
UNIT("cr3", "allies", CRK.cr3, "infantry", { ech: "", t: T_ROSE + 0.5 });
const CB = BANNER("crook", "George Crook", "us", "cr2", T_CROOK + 0.05, { side: "se", until: T_GW + 0.2 });
const RW0 = { rw1: [1620, 1010], rw2: [1680, 970], rw3: [1580, 1080] }, RW1 = { rw1: [1780, 1150], rw2: [1830, 1110], rw3: [1760, 1210] };
Object.entries(RW0).forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "", t: T_FOUGHT - 0.3 + i * 0.1 });
  march(id, [p, RW1[id]], T_FOUGHT + 0.1 + i * 0.1, T_STAND - T_FOUGHT + 0.4, { trail: false, dustSize: 22, dustOp: 0.45 }); });
arw({ pts: [[1720, 1110], [1790, 1170], [1850, 1215]], side: "rome", t: T_STAND + 0.1, dur: 0.9, width: AW(1.2, 9) });
Object.keys(CRK).forEach((id, i) => PULSE(BLK(id), T_STAND + 0.4 + i * 0.08, 1.15));
// "Crook had pulled back to wait for more men": the column falls back south; the warriors ride back toward the village and fade
const CRB = { cr1: [1930, 1330], cr2: [1990, 1350], cr3: [1950, 1400] };
Object.keys(CRK).forEach((id, i) => march(id, [CRK[id], CRB[id]], T_PULL + 0.2 + i * 0.1, 2.6, { trail: false, dustSize: 22, dustOp: 0.45 }));
Object.entries(RW1).forEach(([id, p], i) => { march(id, [p, [p[0] - 150, p[1] - 160]], T_PULL + 1.0 + i * 0.1, 3.0, { trail: false, dustSize: 20, dustOp: 0.4 });
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.6 }, T_PULL + 3.4 + i * 0.1); });
// ---------------------------------------------------------------------------------------------------------------------------------
// ch1-2 "The Army's plan was to trap them": the camera pulls out; "Crook from the south": his boxes pulse + his route north (ink)
const ROUTE_C = [[1960, 1300], [1880, 1100], [1760, 900], [1560, 760], [1330, 640]];
const ROUTE_G = [[680, 430], [860, 420], [1000, 440], [1100, 470], [1170, 500]];
const ROUTE_T = [[2560, 260], [2200, 300], [1900, 420], [1820, 600], [1600, 700], [1330, 620]];
// "Three columns were closing in from three directions": three thin blue arrows in from the south, west and east edges
[[[1900, 1480], [1760, 1260], [1600, 1060]], [[260, 560], [520, 560], [780, 560]], [[2700, 520], [2440, 560], [2180, 600]]].forEach((pts, i) =>
  arw({ pts, side: "carth", t: T_THREE + 0.1 + i * 0.25, dur: 1.0, width: AW(0.74, 10) }));
Object.keys(CRB).forEach((id, i) => PULSE(BLK(id), T_CS + 0.1 + i * 0.08, 1.2));
inkTrace(ROUTE_C, T_CS + 0.2, T_CS + 1.8, 6).setAttribute("stroke", "#2c57b7");
// "Gibbon from the west": his column in from the north-west (down the Yellowstone side), banner
const GB0 = { gb1: [380, 440], gb2: [300, 452], gb3: [220, 464] }, GB1 = { gb1: [660, 430], gb2: [580, 442], gb3: [500, 454] };
UNIT("gb1", "allies", GB0.gb1, "cavalry", { ech: "", t: T_GW - 0.1 }); UNIT("gb2", "allies", GB0.gb2, "infantry", { ech: "", t: T_GW }); UNIT("gb3", "allies", GB0.gb3, "infantry", { ech: "", t: T_GW + 0.1 });
Object.keys(GB0).forEach((id, i) => march(id, [GB0[id], GB1[id]], T_GW + 0.3 + i * 0.05, 3.2, { trail: false, dustSize: 24, dustOp: 0.4 }));
const GBN = BANNER("gibbon", "John Gibbon", "us", "gb1", T_GW + 0.1, { side: "se", until: T_CUS + 0.2 });
inkTrace(ROUTE_G, T_GW + 0.6, T_GW + 2.2, 6).setAttribute("stroke", "#2c57b7");
// "and General Alfred Terry from the east": his column in from the north-east, banner; "the Seventh Cavalry": three cavalry boxes beside him
const TR0 = { tr1: [2780, 250], tr2: [2850, 270] }, TR1 = { tr1: [2520, 270], tr2: [2590, 290] };
UNIT("tr1", "allies", TR0.tr1, "infantry", { ech: "", t: T_TE - 0.1 }); UNIT("tr2", "allies", TR0.tr2, "infantry", { ech: "", t: T_TE });
Object.keys(TR0).forEach((id, i) => march(id, [TR0[id], TR1[id]], T_TE + 0.3 + i * 0.05, 2.6, { trail: false, dustSize: 24, dustOp: 0.4 }));
const TBN = BANNER("terry", "Alfred Terry", "us", "tr1", T_TE + 0.15, { side: "sw", until: T_CUS - 0.1 });
inkTrace(ROUTE_T, T_TE + 0.6, T_TE + 2.4, 6).setAttribute("stroke", "#2c57b7");
const SV0 = { s1: [2560, 340], s2: [2640, 360], s3: [2720, 380] };
Object.entries(SV0).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: "", t: T_7TH + 0.05 + i * 0.12 }));
// "and Custer was sent ahead with it": Custer's banner; the 7th rides up the Rosebud and over the divide toward the Crow's Nest
const RIDE = [[2480, 360], [2200, 400], [1960, 440], [1840, 520], [1820, 620], [1740, 680], [1660, 710]];
Object.keys(SV0).forEach((id, i) => march(id, [SV0[id], ...RIDE.slice(0, RIDE.length - i).map((p) => [p[0] + i * 4, p[1] + i * 40])], T_CUS + 0.2 + i * 0.15, T_OW - T_CUS - 0.4, { trail: false, dustSize: 24, dustOp: 0.45 }));
const CUB = BANNER("custer", "George A. Custer", "us", "s1", T_CUS + 0.1, { side: "ne" });
// "to find the village and hold it until the others came up": the light on the village; Gibbon and Crook edge in
focus(VIL, 110, T_FIND + 0.1, T_HOLD + 2.0);
Object.keys(GB1).forEach((id, i) => march(id, [GB1[id], [GB1[id][0] + 180, GB1[id][1] + 10]], T_HOLD + 0.2 + i * 0.05, 3.0, { trail: false, dustSize: 22, dustOp: 0.35 }));
Object.keys(CRB).forEach((id, i) => march(id, [CRB[id], [CRB[id][0] - 60, CRB[id][1] - 110]], T_HOLD + 0.3 + i * 0.05, 3.0, { trail: false, dustSize: 22, dustOp: 0.35 }));
Object.keys(TR1).forEach((id, i) => march(id, [TR1[id], [TR1[id][0] - 220, TR1[id][1] + 10]], T_HOLD + 0.3 + i * 0.05, 3.0, { trail: false, dustSize: 22, dustOp: 0.35 }));
// "In other words": the three routes close on the valley (ink again) + a ring that shrinks round the village like a noose
inkTrace(ROUTE_C.slice(1), T_OW + 0.1, T_OW + 1.4, 6).setAttribute("stroke", "#2c57b7");
inkTrace(ROUTE_G.slice(1), T_OW + 0.2, T_OW + 1.5, 6).setAttribute("stroke", "#2c57b7");
inkTrace(ROUTE_T.slice(3), T_OW + 0.3, T_OW + 1.6, 6).setAttribute("stroke", "#2c57b7");
const NOOSE = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-300px;top:-300px;width:600px;height:600px;border-radius:50%;border:5px solid #2c57b7;box-shadow:0 0 10px rgba(20,40,120,.5)"></div></div>`, VIL[0], VIL[1], {});
gsap.set(NOOSE, { autoAlpha: 0 });
tl.fromTo(NOOSE, { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.4, immediateRender: false }, T_OW + 0.5);
tl.fromTo(NOOSE.firstElementChild, { scale: 1 }, { scale: 0.32, duration: 3.2, ease: "power2.inOut", immediateRender: false }, T_OW + 0.5);
tl.to(NOOSE, { autoAlpha: 0, duration: 0.6 }, T_SCAT + 0.2);
// "that the Lakota would scatter before anyone could catch them": small red arrows out of the village, the bands pulse
[[[1180, 460], [1110, 380]], [[1150, 560], [1050, 580]], [[1250, 640], [1300, 730]], [[1260, 520], [1350, 470]]].forEach((pts, i) =>
  arw({ pts, side: "rome", t: T_SCAT + 0.15 + i * 0.12, dur: 0.6, width: AW(1.0, 8) }));
BANDS.forEach(([id], i) => PULSE(BLK(id), T_SCAT + 0.2 + i * 0.06, 1.18));
if (GD.var.audit) LABEL_AUDIT([4, 10, 16, 22, 28, 34, 40, 46, 52, 58, 63], { show: true });
}
