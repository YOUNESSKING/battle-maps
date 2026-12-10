// M3A (m3-1, m3-2), Jeb Stuart #25, MOVE 3 THE HILL: Lee gathers at Culpeper, Stuart's camps on the Rappahannock, Pleasonton's pincer plan.
// Style W borrow look (LOCK v2 = r22), content only, no gunfire (no smoke preset).
// Build (from stuart/): python3 kit/build_scene.py m3a brandy m3-1 m3-2 --borrow
// Map `brandy` (z13). Map px: Culpeper 706,1009 (baked name NE of it, box 714-820 x 986-1006); Brandy Station 1303,797 (painted, no name);
//   Fleetwood (house) 1365,729; St. James Church 1465,649; Beverly's Ford 1597,491; Rappahannock Station 1801,560; Kelly's Ford 1965,980.
//   The Rappahannock (rappahannock_b) runs 1517,380 -> Beverly's -> 1780,611 -> 1844,721 -> Kelly's -> 2029,1097: the Union side is N / E of it.
// FACTS (FACT_NOTES move 3): Lee's infantry concentrating at Culpeper for the march north; Stuart ~9,500 camped along the Rappahannock to screen
//   it; Pleasonton ~11,000 incl. ~3,000 infantry ("horse and foot"); Hooker's order "disperse and destroy"; the plan: Buford across Beverly's Ford at
//   dawn, Gregg across Kelly's Ford (~6 mi downstream) round to Brandy Station; Fleetwood Hill = Stuart's HQ.
// Beats (spoken words, scene s):
//   frame 0: title card MOVE 3 / THE HILL alone on the wide map; plaque JUNE 1863 (no day spoken). "Lee was ready to march north": Lee's banner
//   over Culpeper + a thin blue arrow north ("into Pennsylvania"). "His infantry was gathering around Culpeper": five blue infantry boxes drop in
//   round the town (baked name). "Stuart's cavalry": four blue cavalry camp boxes along the river side + Stuart's banner on his HQ box at
//   Fleetwood; "nine and a half thousand": stamp ~9,500; "the Rappahannock River": carved river name; "to screen it": ink trace along the camps.
//   "Across the river": six red boxes (cavalry + infantry) east of the river; "Alfred Pleasonton": his banner (red); "eleven thousand": stamp
//   ~11,000; "horse and foot": the red infantry boxes pulse; "to destroy": a short ink trace red -> the camps. "In other words": the light on
//   Culpeper; "found out": the infantry boxes pulse.
//   m3-2 "a pincer": the red boxes split into two wings (north to Beverly's Ford, south to Kelly's Ford; camera pans east); "John Buford": tag
//   BUFORD; "Beverly's Ford": label; "straight into Stuart's camps": thin red arrow; "David Gregg": his banner; "Kelly's Ford": label; "six miles
//   downstream": ink trace along the river; "come round behind him": thin red arrow up the Kelly's Ford road; "Brandy Station": label;
//   "a long ridge": ink trace on the ridge; "Fleetwood Hill": label + gold ring; the camera closes on the camps (= m3b frame 0).
// Voice pauses (scene s): 1.53-1.89, 4.29-4.92, 7.17-7.63, 10.75-11.16, 13.44-14.19, 14.96-15.27, 17.79-18.20, 19.89-20.10, 20.99-21.39,
//   22.99-23.67, 25.73-26.11, 28.75-29.54 | m3-2: 31.30-32.02, 35.77-36.19, 37.88-38.47, 40.13-40.39, 41.85-42.12, 45.05-45.50, 48.85-.
{
const P1 = "m3-1", P2 = "m3-2";
const T_LEE = at(P1, "Lee was ready"), T_NORTH = at(P1, "into Pennsylvania"), T_HIS = at(P1, "His infantry"), T_CULP = at(P1, "around Culpeper"),
  T_STU = at(P1, "Stuart's cavalry, about"), T_95 = at(P1, "nine and a half"), T_RAPP = at(P1, "the Rappahannock River"), T_SCREEN = at(P1, "to screen it"),
  T_ACROSS = at(P1, "Across the river"), T_HOOK = at(P1, "Hooker sent"), T_PLEAS = at(P1, "Alfred Pleasonton"), T_11 = at(P1, "eleven thousand"),
  T_HF = at(P1, "horse and foot"), T_DESTROY = at(P1, "to destroy"), T_OW = at(P1, "In other words"), T_BROKE = at(P1, "broke through"),
  T_FOUND = at(P1, "found out");
const T_PLAN = at(P2, "Pleasonton's plan"), T_PINCER = at(P2, "a pincer"), T_BUF = at(P2, "John Buford"), T_BEV = at(P2, "Beverly's Ford"),
  T_STRAIGHT = at(P2, "straight into"), T_GREGG = at(P2, "David Gregg"), T_KELLY = at(P2, "Kelly's Ford"), T_SIX = at(P2, "six miles downstream"),
  T_ROUND = at(P2, "come round behind"), T_BS = at(P2, "Brandy Station"), T_RIDGE = at(P2, "a long ridge"), T_FW = at(P2, "Fleetwood Hill");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.04 });   // F2 r1: cloud shadows halved (critic A 3)
// F2 r1 (critic A 2): Fleetwood Hill as a painted relief ridge (tools/make_fleetwood_ridge.py: the 2e painted-relief manner, NW-lit crest,
//   soft SE shade, no hachures; spine from the GEO line GNIS summit 1314,611 -> Fleetwood Heights Rd 1385,740, set on the crest the units hold)
const MAPLAYER = (src, x, y, w, h, t = 0, until) => { const d = document.createElement("img"); d.src = src;
  d.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  const r2 = document.getElementById("relief2"); WORLD.insertBefore(d, r2 ? r2.nextSibling : OVL);
  if (t > 0.05) { gsap.set(d, { autoAlpha: 0 }); tl.to(d, { autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, t); }
  if (until != null) tl.to(d, { autoAlpha: 0, duration: 0.8 }, until); return d; };
const RIDGE = (t = 0, until) => MAPLAYER("assets/media/fleetwood_ridge.png", 1020.5, 308.5, 679, 731, t, until);

const CEND = [1450, 615, 1.8];   // = m3b frame 0
camera([[0, 1220, 850, 1.4], [T_HIS, 1215, 852, 1.42], [T_ACROSS - 0.2, 1240, 845, 1.42], [T_ACROSS + 1.6, 1340, 770, 1.42, "power2.inOut"],
  [T_OW - 0.1, 1340, 770, 1.42], [T_OW + 1.4, 1160, 880, 1.5, "power2.inOut"], [T_PLAN + 0.2, 1170, 875, 1.5], [T_PINCER + 1.0, 1520, 740, 1.45, "power2.inOut"],
  [T_ROUND, 1530, 745, 1.45], [T_BS + 0.6, 1490, 730, 1.5, "power2.inOut"], [T_FW - 0.6, 1490, 720, 1.52], [END - 0.2, ...CEND, "power2.inOut"], [END, ...CEND, "none"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const GRING = (p, t, until, r = 46) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, p[0], p[1], {}));
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
// ---------------------------------------------------------------------------------------------------------------------------------
// title card alone on the opening words; the plaque (no day spoken: month + year)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">MOVE 3</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE HILL</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.15, { from: 1.6, shake: 4, until: T_LEE - 0.3 });
BW.dateNow("JUNE 1863");
const ARMIES = [{ name: "Confederates", sub: "Stuart's cavalry, Lee's infantry", color: "#2c57b7" }, { name: "Union", sub: "Pleasonton's cavalry", color: "#bc2528" }];
BW.legend(T_HIS + 0.4, END + 1, ARMIES);
// ---------------------------------------------------------------------------------------------------------------------------------
// "Lee was ready to march north, into Pennsylvania": Lee's banner over Culpeper (pinned on the town), a thin blue arrow north
const INF = { i1: [650, 940], i2: [770, 920], i3: [880, 1000], i4: [790, 1075], i5: [660, 1080] };
const LEEB = BANNER("lee", "Robert E. Lee", "sc", [742, 958], T_LEE + 0.05, { side: "nw", until: T_ACROSS + 0.6 });
arw({ pts: [[800, 900], [820, 800], [860, 690], [900, 560]], side: "carth", t: T_NORTH - 0.1, dur: 1.3, width: AW(1.4, 9) });
// "His infantry was gathering around Culpeper": five infantry boxes drop in round the town
Object.entries(INF).forEach(([id, p], i) => UNIT(id, "allies", p, "infantry", { ech: "XX", t: T_HIS + 0.15 + i * 0.22 }));
focus([745, 1005], 90, T_CULP, T_CULP + 2.4);
// "Stuart's cavalry, about nine and a half thousand men, camped along the Rappahannock River to screen it": four camp boxes + his HQ at Fleetwood
const CAMP = { cL: [1390, 520], cJ: [1520, 548], cH: [1300, 690], hq: [1372, 700] };
Object.entries(CAMP).forEach(([id, p], i) => UNIT(id, "allies", p, "cavalry", { ech: id === "hq" ? "" : "X", t: T_STU + 0.05 + i * 0.18 }));
const STU = BANNER("stuart", "Jeb Stuart", "sc", "hq", T_STU + 0.2, { side: "up" });
wstampL("~9,500", 1215, 600, T_95 + 0.1, T_95 + 2.6, null, 30);
RIVER("rappahannock_b", "Rappahannock", T_RAPP + 0.1, { s: 1.42, near: [1680, 545], side: "below", size: 30 });
inkTrace([[1300, 650], [1350, 590], [1420, 550], [1500, 515], [1560, 505]], T_SCREEN + 0.05, T_SCREEN + 2.4, 2.4);
// "Across the river, Hooker sent his cavalry chief, Alfred Pleasonton, with about eleven thousand men, horse and foot": six red boxes east of it
const RED = { b1: [1700, 470, "cavalry"], b2: [1760, 520, "cavalry"], bi: [1830, 470, "infantry"], g1: [1870, 560, "cavalry"], g2: [1910, 625, "cavalry"], gi: [1945, 545, "infantry"] };
Object.entries(RED).forEach(([id, [x, y, ty]], i) => UNIT(id, "british", [x, y], ty, { ech: "X", t: T_ACROSS + 0.1 + i * 0.15, name: id === "b1" ? "BUFORD" : undefined, nameAt: T_BUF + 0.05 }));
const PLB = BANNER("pleasonton", "Alfred Pleasonton", "gb", "b2", T_PLEAS + 0.05, { side: "se" });
wstampL("~11,000", 1830, 720, T_11 + 0.1, T_11 + 2.4, null, 30);
["bi", "gi"].forEach((id, i) => PULSE(BLK(id), T_HF + 0.4 + i * 0.12, 1.25));
inkTrace([[1735, 545], [1660, 575], [1590, 580], [1545, 575]], T_DESTROY + 0.1, T_OW - 0.1, 2.6).setAttribute("stroke", "#7a1d1d");
// "In other words, if Pleasonton broke through, Lee's march north would be found out": the light on Culpeper, the infantry pulses
focus([760, 1000], 120, T_OW + 0.4, T_PLAN - 0.2);
Object.keys(INF).forEach((id, i) => PULSE(BLK(id), T_FOUND + 0.2 + i * 0.08, 1.18));
// ---------------------------------------------------------------------------------------------------------------------------------
// m3-2 "a pincer": the two wings split (camera pans east)
const NW = { b1: [1655, 465], b2: [1712, 498], bi: [1700, 432] };
march("b1", [RED.b1.slice(0, 2), NW.b1], T_PINCER - 0.2, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 });
march("b2", [RED.b2.slice(0, 2), NW.b2], T_PINCER - 0.1, 1.6, { trail: false, dustSize: 18, dustOp: 0.4 });
march("bi", [RED.bi.slice(0, 2), [1760, 440], NW.bi], T_PINCER, 1.8, { trail: false, dustSize: 16, dustOp: 0.3 });
const SW = { g1: [2010, 950], g2: [2055, 1000], gi: [2025, 893] };
march("gi", [RED.gi.slice(0, 2), [1960, 640], [1975, 760], [2000, 840], SW.gi], T_PINCER - 0.3, 3.2, { trail: false, dustSize: 16, dustOp: 0.3 });
march("g1", [RED.g1.slice(0, 2), [1905, 690], [1925, 800], [1975, 880], SW.g1], T_PINCER - 0.1, 3.4, { trail: false, dustSize: 18, dustOp: 0.4 });
march("g2", [RED.g2.slice(0, 2), [1950, 720], [1985, 840], [2040, 930], SW.g2], T_PINCER + 0.1, 3.4, { trail: false, dustSize: 18, dustOp: 0.4 });
// "John Buford" (tag on b1) / "Beverly's Ford" / "straight into Stuart's camps"
PLACE_LABEL("Beverly's Ford", [1597, 491], T_BEV + 0.05, { dx: -110, dy: -40, size: 26 });
arw({ pts: [[1630, 482], [1580, 515], [1545, 560], [1500, 600], [1455, 618]], side: "rome", t: T_STRAIGHT + 0.05, dur: 1.2, width: AW(1.45, 9) });
// "David Gregg": his banner on the south wing; "Kelly's Ford": label; "six miles downstream": ink trace down the river
const GRB = BANNER("gregg", "David Gregg", "gb", "g1", T_GREGG + 0.05, { side: "ne" });
PLACE_LABEL("Kelly's Ford", [1965, 980], T_KELLY + 0.05, { dx: -120, dy: 6, size: 26 });
inkTrace(GD.rivers.rappahannock_b.filter((p) => p[1] > 480 && p[1] < 990), T_SIX + 0.05, T_ROUND + 0.6, 2.6);
// "and come round behind him, to Brandy Station": thin red arrow up the Kelly's Ford road to the station
const KR = GD.bake.roads.find((r) => r.id === "kelly").paths[0].slice().reverse();
arw({ pts: KR.filter((p, i, a) => p[0] < 1955 && p[0] > 1330 && i % 2 === 0), side: "rome", t: T_ROUND + 0.05, dur: 1.8, width: AW(1.48, 9) });
PLACE_LABEL("Brandy Station", [1303, 797], T_BS + 0.05, { dx: -20, dy: 30, size: 26 });
// "a long ridge called Fleetwood Hill": an ink trace along the ridge (N-S above the station), the label + a gold ring
RIDGE(T_RIDGE - 0.2);   // the ridge rises on "a long ridge" and stays (m3b-m3e keep it)
inkTrace([[1398, 738], [1392, 712], [1383, 684], [1364, 654], [1340, 628], [1320, 608]], T_RIDGE + 0.05, END - 0.1, 3.2);
const FWL = PLACE_LABEL("Fleetwood Hill", [1365, 729], T_FW + 0.05, { dx: -120, dy: -20, size: 28 });
tl.to(FWL, { autoAlpha: 0, duration: 0.3 }, END - 0.4);   // m3b starts clean on the same framing (new day)
GRING([1370, 712], T_FW + 0.15, END - 0.4, 50);
SFX("hit", T_FW + 0.3);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38, 44, 48], { show: true });
}
