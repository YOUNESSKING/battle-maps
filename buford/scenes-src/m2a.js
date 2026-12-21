// M2A (m2-1, m2-2), John Buford #28, MOVE 2 THE FORD: Lee gathers at Culpeper, Stuart's camps on the Rappahannock, Pleasonton's pincer plan.
// Style W borrow look (LOCK v2 = r22), content only, no gunfire (no smoke preset).
// Build (from buford/): python3 kit/build_scene.py m2a blackmingo m2-1 m2-2 --borrow
// Map `brandy` (z13) = Stuart #25 m3a's map and coordinates with the colours SWAPPED (Union BLUE "allies"/"us", Confederates RED "british"/"gb").
//   Map px: Culpeper 706,1009 (baked name NE of it, box 714-820 x 986-1006); Brandy Station 1303,797 (painted, no name); Fleetwood 1365,729;
//   St. James Church 1465,649; Beverly's Ford 1603,491; Kelly's Ford 1965,980; the Rappahannock (rappahannock_b): the Union bank is N / E of it.
// FACTS (FACT_NOTES move 2 = Stuart #25): Lee's infantry gathering at Culpeper for the march north; Stuart ~9,500 along the Rappahannock near
//   Brandy Station to screen it; Pleasonton ~11,000 horse and foot, orders to break up Stuart's cavalry; pincer: Gregg at Kelly's Ford (6 mi
//   downstream), Buford's wing ~6,000 at Beverly's Ford, straight into the camps.
// Beats (spoken words, scene s; voice pauses 1.64-2.07, 4.84-5.50, 7.87-8.37, 9.81-10.11, 12.05-12.46, 14.37-14.86, 17.34-17.85, 18.95-19.55,
//   22.32-22.67, 25.79-26.75 | m2-2 from 26.67: 27.55-27.83, 30.20-30.58, 32.14-32.57, 33.42-33.78, 35.89-36.54, 37.85-38.52, 42.52-43.23,
//   47.47-47.80, end 50.12):
//   frame 0: title card MOVE 2 / THE FORD alone on the wide map (plaque 1863). "June eighteen sixty-three": plaque JUNE 1863. "Lee was getting
//   ready": Lee's banner over Culpeper; "into Pennsylvania": a thin red arrow north. "His infantry was gathering": five red infantry boxes drop in
//   round the town (baked name); "around Culpeper": the light on the town. "Jeb Stuart's cavalry": four red cavalry camp boxes along the river +
//   Stuart's banner on his HQ at Fleetwood; "nine and a half thousand": stamp ~9,500; "the Rappahannock River": carved name; "Brandy Station":
//   label; "to screen the march": an ink trace along the camps. "In other words": the light on Culpeper; "see Lee's army leave": the infantry pulses.
//   m2-2 "Across the river": six blue boxes east of the river; "Alfred Pleasonton": his banner (blue); "eleven thousand": stamp ~11,000; "horse and
//   foot": the infantry boxes pulse; "break up Stuart's cavalry": a short blue ink trace to the camps. "a pincer": the two wings split (camera east);
//   "David Gregg's wing": tag GREGG; "Kelly's Ford": label; "six miles downstream": ink trace down the river; a thin blue arrow up to Brandy Station;
//   "Buford's wing": Buford's banner on the north wing; "about six thousand": stamp ~6,000; "Beverly's Ford": label; "straight into Stuart's
//   camps": a thin blue arrow; the camera closes on the ford (= m2b frame 0).
{
const P1 = "m2-1", P2 = "m2-2";
const T_JUNE = at(P1, "In June"), T_LEE = at(P1, "Lee was getting ready"), T_NORTH = at(P1, "into Pennsylvania"), T_HIS = at(P1, "His infantry"),
  T_CULP = at(P1, "around Culpeper"), T_STU = at(P1, "Jeb Stuart's cavalry"), T_95 = at(P1, "nine and a half"), T_RAPP = at(P1, "the Rappahannock River"),
  T_BS = at(P1, "Brandy Station"), T_SCREEN = at(P1, "to screen the march"), T_OW = at(P1, "In other words"), T_SEE = at(P1, "see Lee's army leave");
const T_ACROSS = at(P2, "Across the river"), T_PLEAS = at(P2, "Alfred Pleasonton"), T_11 = at(P2, "eleven thousand"), T_HF = at(P2, "horse and foot"),
  T_BREAK = at(P2, "break up Stuart's cavalry"), T_PINCER = at(P2, "a pincer"), T_GREGG = at(P2, "David Gregg"), T_SIX = at(P2, "six miles downstream"),
  T_KELLY = at(P2, "Kelly's Ford"), T_BUF = at(P2, "Buford's wing"), T_6K = at(P2, "about six thousand"), T_BEV = at(P2, "Beverly's Ford"),
  T_STRAIGHT = at(P2, "straight into Stuart's camps");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.04 });
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
MAPLAYER("assets/media/fleetwood_ridge.png", 1230, 520, 240, 280);   // Fleetwood Hill as painted relief (Stuart #25, tools/make_fleetwood_ridge.py)

const CEND = [1560, 545, 1.8];   // = m2b frame 0 (the ford and the camps)
camera([[0, 1220, 850, 1.4], [T_HIS, 1215, 852, 1.42], [T_STU - 0.2, 1225, 845, 1.42], [T_STU + 1.6, 1330, 760, 1.42, "power2.inOut"],
  [T_OW - 0.1, 1335, 765, 1.42], [T_OW + 1.4, 1160, 880, 1.5, "power2.inOut"], [T_ACROSS - 0.3, 1170, 875, 1.5], [T_ACROSS + 1.6, 1500, 760, 1.42, "power2.inOut"],
  [T_PINCER + 0.2, 1510, 760, 1.42], [T_GREGG + 1.0, 1560, 770, 1.42, "power2.inOut"], [T_BUF - 0.2, 1565, 765, 1.42],
  [T_BEV + 0.4, 1560, 600, 1.6, "power2.inOut"], [END - 1.6, 1560, 570, 1.7], [END - 0.1, ...CEND, "power2.inOut"], [END, ...CEND, "none"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
// ---------------------------------------------------------------------------------------------------------------------------------
// title card alone on the opening words; the plaque 1863 -> JUNE 1863 on "June eighteen sixty-three"
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE FORD</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_LEE - 0.3 });
BW.dateNow("1862");   // = sub's end (full r1)
BW.date("June", T_JUNE + 0.3, null, true, { month: "1863", day: "June", note: "x" }); SFX("tick", T_JUNE + 0.4);   // full r1 (critic A nice 4 / B nice): "1863 / June" on "In June eighteen sixty-three"
const ARMIES = [{ name: "Union", sub: "Pleasonton's cavalry", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army, Stuart's cavalry", color: "#bc2528" }];
BW.legend(T_HIS + 0.4, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Lee was getting ready to march north, into Pennsylvania": Lee's banner over Culpeper, a thin red arrow north
const INF = { i1: [650, 940], i2: [770, 920], i3: [880, 1000], i4: [790, 1075], i5: [660, 1080] };
BANNER("lee", "Robert E. Lee", "gb", [742, 958], T_LEE + 0.05, { side: "nw", until: T_ACROSS + 0.6 });
arw({ pts: [[800, 900], [820, 800], [860, 690], [900, 560]], side: "rome", t: T_NORTH - 0.1, dur: 1.3, width: AW(1.4, 9) });
// "His infantry was gathering around Culpeper": five red infantry boxes drop in round the town
Object.entries(INF).forEach(([id, p], i) => UNIT(id, "british", p, "infantry", { ech: "XX", t: T_HIS + 0.15 + i * 0.22 }));
focus([745, 1005], 90, T_CULP, T_CULP + 2.4);
// "Jeb Stuart's cavalry, about nine and a half thousand men, was camped along the Rappahannock River": four camp boxes + his HQ at Fleetwood
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: id === "hq" ? "" : "X", t: T_STU + 0.05 + i * 0.18 }));
BANNER("stuart", "Jeb Stuart", "gb", "hq", T_STU + 0.25, { side: "up" });
wstampL("~9,500", 1215, 600, T_95 + 0.1, T_95 + 2.6, null, 30);
RIVER("rappahannock_b", "Rappahannock", T_RAPP + 0.1, { s: 1.42, near: [1680, 545], side: "below", size: 30 });
PLACE_LABEL("Brandy Station", [1303, 797], T_BS + 0.05, { dx: -20, dy: 30, size: 26 });
inkTrace([[1300, 650], [1350, 590], [1420, 550], [1500, 515], [1560, 505]], T_SCREEN + 0.05, T_SCREEN + 2.4, 2.4).setAttribute("stroke", "#7a1d1d");
// "In other words, as long as Stuart's screen held, nobody on the Union side would see Lee's army leave": the light on Culpeper, the infantry pulses
focus([760, 1000], 120, T_OW + 0.4, T_ACROSS - 0.3);
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_SEE + 0.2 + i * 0.08, 1.18));
// ---------------------------------------------------------------------------------------------------------------------------------
// m2-2 "Across the river, the Union cavalry chief, Alfred Pleasonton, had about eleven thousand men, horse and foot": six blue boxes east of it
const BLUE = { dv: [1700, 470, "cavalry"], b3: [1760, 520, "cavalry"], bi: [1830, 470, "infantry"], bu: [1640, 430, "cavalry"],
  g1: [1880, 580, "cavalry"], g2: [1925, 650, "cavalry"], gi: [1960, 560, "infantry"] };
Object.entries(BLUE).forEach(([id, [x, y, ty]], i) => UNIT(id, "allies", [x, y], ty, { ech: id === "bu" ? "" : "X", t: T_ACROSS + 0.1 + i * 0.13,
  name: id === "g1" ? "GREGG" : undefined, nameAt: T_GREGG + 0.05 }));
BANNER("pleasonton", "Alfred Pleasonton", "us", "b3", T_PLEAS + 0.05, { side: "se", until: T_PINCER + 0.2 });
wstampL("~11,000", 1830, 720, T_11 + 0.1, T_11 + 2.4, null, 30);
["bi", "gi"].forEach((id, i) => PULSE(BLK(id), T_HF + 0.4 + i * 0.12, 1.25));
inkTrace([[1735, 545], [1660, 575], [1590, 580], [1545, 575]], T_BREAK + 0.1, T_PINCER + 0.6, 2.6).setAttribute("stroke", "#2c57b7");
// "His plan was a pincer": the wings split (north to Beverly's Ford, south to Kelly's Ford)
const NW = { bu: [1660, 420], dv: [1668, 478], b3: [1730, 500], bi: [1735, 440] };
Object.entries(NW).forEach(([id, p], i) => march(id, [BLUE[id].slice(0, 2), p], T_PINCER - 0.2 + i * 0.1, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 }));
const SWg = { g1: [2010, 950], g2: [2055, 1000], gi: [2025, 893] };
march("gi", [BLUE.gi.slice(0, 2), [1965, 650], [1980, 770], [2005, 845], SWg.gi], T_PINCER - 0.3, 3.2, { trail: false, dustSize: 16, dustOp: 0.3 });
march("g1", [BLUE.g1.slice(0, 2), [1910, 690], [1930, 800], [1975, 880], SWg.g1], T_PINCER - 0.1, 3.4, { trail: false, dustSize: 18, dustOp: 0.4 });
march("g2", [BLUE.g2.slice(0, 2), [1955, 730], [1990, 845], [2040, 930], SWg.g2], T_PINCER + 0.1, 3.4, { trail: false, dustSize: 18, dustOp: 0.4 });
// "David Gregg's wing would cross six miles downstream, at Kelly's Ford": tag GREGG, ink trace down the river, label, a thin arrow to Brandy Station
inkTrace(GD.rivers.rappahannock_b.filter((p) => p[1] > 480 && p[1] < 990), T_SIX + 0.05, T_KELLY + 1.4, 2.6);
PLACE_LABEL("Kelly's Ford", [1965, 980], T_KELLY + 0.05, { dx: -120, dy: 6, size: 26 });
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();
arw({ pts: KR.filter((p, i) => p[0] < 1955 && p[0] > 1330 && i % 2 === 0), side: "carth", t: T_KELLY + 0.7, dur: 1.8, width: AW(1.45, 9) });
// "Buford's wing, about six thousand men, would cross at Beverly's Ford, straight into Stuart's camps"
BANNER("buford", "John Buford", "us", "bu", T_BUF + 0.05, { side: "ne" }); SFX("hit", T_BUF + 0.1);
wstampL("~6,000", 1760, 380, T_6K + 0.1, T_6K + 2.4, null, 28);
PLACE_LABEL("Beverly's Ford", [1603, 491], T_BEV + 0.05, { dx: -110, dy: -40, size: 26 });
arw({ pts: [[1640, 482], [1590, 512], [1555, 545], [1525, 572]], side: "carth", t: T_STRAIGHT + 0.05, dur: 1.2, width: AW(1.6, 9) });
Object.keys(NW).forEach((id, i) => PULSE(BLK(id), T_STRAIGHT + 0.5 + i * 0.08, 1.15));
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 48], { show: true });
}
