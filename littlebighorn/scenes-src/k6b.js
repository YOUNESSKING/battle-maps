// K6B (ch6-3, ch6-4), Battle 27 "After the Little Bighorn", CHAPTER 6 CAMP ROBINSON: 5 September 1877, Crazy Horse brought to the post, walked to
// the guardhouse, sees the cells, pulls a knife; Little Big Man grabs his arms; a soldier's bayonet (most accounts: Pvt. William Gentles); he dies
// about midnight in the adjutant's office, his father beside him; Touch the Clouds' words (Lt. Col. Bradley's journal). RESTRAINED: no gunfire, no
// smoke, no hit-shake, no slam; the mark falls, the light narrows, the quote card. Style W borrow look (LOCK v2 = r22), content only.
// Build (from littlebighorn/): python3 kit/build_scene.py k6b hills ch6-3 ch6-4 --borrow
// Map `hills` (z9, 4.53 px/km). Fix full r1 (critic A 2): the post is a small PAINTED post (the 2e painted-town style: maroon roofs with a pale ridge,
//   soft shadows, on a worn pale clearing): barracks rows east and west, officers' quarters + headquarters on the north row, the adjutant's office
//   and the guardhouse side by side on the south row, the flagstaff, the parade ground. It stands BESIDE the White River (south-east bank, the
//   baked White River runs SW-NE at ~1314 / x 1480 and ~1280 / x 1540, the Niobrara ~1455 to the south; the post sits between them, top buildings >= 24 px off the river), never on it. Post centre PC 1545,1376 (schematic: ~110 px east of the true site 1434,1352, which the baked river crosses)
//   (schematic layout and scale: no 1877 plan in the notes; marks, not unit boxes: an arrest, not a battle: no THE ARMIES).
// FACTS (FACT_NOTES 146-148, 157; FACTCHECK_A ch6-4): arrest 5 Sept 1877; Little Big Man grabbed his arms; bayonet "most accounts name ... Pvt.
//   William Gentles" (hedged as spoken); died "about midnight" in the adjutant's office, his father (Worm) present; about 37; Touch the Clouds,
//   Bradley's journal: "It is good. He has looked for death and it has come." Native people = name TAGS only (CRAZY HORSE, LITTLE BIG MAN, TOUCH
//   THE CLOUDS); Gentles = a name tag (no photograph).
// Voice (faster-whisper small.en on voice_owner.wav, scene s): "fifth of September" 0.3 | "Crazy Horse was brought to the post" 1.7-3.6 |
//   "commanding officer" 5.74 | "Instead" 7.44 | "toward the guardhouse" 8.76-9.9 | "saw the cells" 10.7 | "men in chains" 11.92 | "understood"
//   13.84 | "pulled a knife" 15.08 | "Little Big Man" 17.42 | "grabbed his arms" 19.5 | "In the struggle" 21.18 | "bayonet" 22.84 | "Most accounts"
//   24.72 | "Private William Gentles" 26.24 | "Crazy Horse died" 28.36 | "midnight" 29.7 | "adjutant's office" 30.5 | "his father" 31.64 |
//   "about thirty-seven" 33.44 | "The post commander" 35.14 | "Touch the Clouds" 38.06 | "It is good" 40.5 | "He has looked for death" 41.7 | end 44.23.
// Beats (something new every 2-4 s): frame 0 the painted post beside the river in the afternoon; "fifth of September": plaque; "brought to the
//   post": the red mark (CRAZY HORSE tag, larger) walks in from the agency side between two blue escort marks, over the ford, label CAMP ROBINSON;
//   "commanding officer": they halt before headquarters, its window glows, the officer's mark pulses; "Instead": they turn across the parade;
//   "guardhouse": label, the camera closes in, dusk deepens; "saw the cells": the bars glow; "men in chains": two grey figures behind them;
//   "understood": he stops; "pulled a knife": a small glint, two guards step out of the guardhouse; "Little Big Man": his mark + tag comes from the
//   parade; "grabbed his arms": he holds him from the left; "In the struggle": the marks jostle, a few bystanders gather on the parade; "bayonet":
//   one small blue glint + a short push-in (no shake); "Most accounts name a sentry": the sentry's mark pulses; "Gentles": tag; the red mark sinks
//   and dims; "Crazy Horse died": two marks carry him next door; "midnight": dusk deepens, a lamp in the office window; "adjutant's office": label,
//   the light narrows there; "his father": a red mark beside him; "thirty-seven": caption; "post commander": a blue mark at the office door;
//   "Touch the Clouds": his mark + tag at the door; "It is good": the parchment quote card, the second sentence on its words.
{
const P = "ch6-3", Q = "ch6-4";
const _p = [at(P, "fifth of September"), at(P, "brought to the post"), at(P, "the commanding officer"), at(P, "Instead"), at(P, "toward the guardhouse"), at(P, "saw the cells"),
  at(P, "men in chains"), at(P, "he understood"), at(P, "pulled a knife"), at(Q, "Little Big Man"), at(Q, "grabbed his arms"), at(Q, "In the struggle"), at(Q, "bayonet"),
  at(Q, "most accounts name"), at(Q, "Private William Gentles"), at(Q, "Crazy Horse died"), at(Q, "midnight"), at(Q, "in the adjutant's office"), at(Q, "with his father"),
  at(Q, "He was about thirty-seven"), at(Q, "The post commander"), at(Q, "Touch the Clouds"), at(Q, "It is good"), at(Q, "He has looked for death")];   // (the phrases, checked to exist)
// measured word starts (whisper, scene s)
const T_5 = 0.3, T_POST = 2.52, T_CO = 5.6, T_INST = 7.44, T_GH = 8.76, T_CELLS = 10.7, T_CHAIN = 11.92, T_UND = 13.84, T_KNIFE = 15.08,
  T_LBM = 17.42, T_ARMS = 19.5, T_STR = 21.18, T_BAY = 22.84, T_MOST = 24.72, T_GEN = 26.24, T_DIED = 28.36, T_MID = 29.7, T_ADJ = 30.36, T_FATH = 31.64,
  T_37 = 33.14, T_WROTE = 35.14, T_TTC = 38.06, T_GOOD = 40.5, T_LOOK = 41.7;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.05, light: "afternoon" });
LIGHT("dusk", 0.2, 6.0, 0.45);
const PC = [1545, 1376], A = (dx, dy) => [PC[0] + dx, PC[1] + dy];
const HQ = A(0, -34), GH = A(7, 36), ADJ = A(-12, 36), GHD = A(7, 30.5), ADJD = A(-12, 30.5);   // buildings + their doors (north side, onto the parade)
camera([[0, 1520, 1300, 1.75], [T_POST, 1522, 1302, 1.85, "sine.inOut"], [T_CO - 0.2, 1538, 1341, 2.5, "power2.inOut"], [T_INST, 1540, 1348, 2.6, "sine.inOut"],
  [T_GH + 0.6, 1549, 1386, 3.3, "power2.inOut"], [T_KNIFE, 1550, 1393, 3.45, "sine.inOut"], [T_BAY - 0.1, 1551, 1396, 3.55, "sine.inOut"],
  [T_BAY + 0.8, 1552, 1399, 3.95, "power2.out"], [T_GEN + 0.4, 1548, 1399, 3.6, "sine.inOut"], [T_DIED + 1.6, 1538, 1402, 3.7, "sine.inOut"],
  [T_TTC, 1538, 1398, 3.8, "sine.inOut"], [END, 1538, 1394, 3.9, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
BW.dateNow("6 MAY 1877");
BW.date("5 SEPTEMBER 1877", T_5 + 0.05); SFX("tick", T_5 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// the painted post (map px round PC; 1 svg unit = 1 map px): a worn pale clearing, the parade ground, tan/brown roofs with a pale ridge line (fix full r2, critic A 1: no red: red = the Lakota marks only),
// soft shadows, the flagstaff; the guardhouse roof a shade darker
{ const BLD = (x, y, w, h, roof = "#8e7049") => { const v = w >= h, r = `<rect x="${x - w / 2 + 1.1}" y="${y - h / 2 + 1.2}" width="${w}" height="${h}" rx=".5" fill="rgba(20,14,8,.42)" filter="url(#pbl)"/>`
      + `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx=".4" fill="${roof}" stroke="#2a170f" stroke-width=".35"/>`
      + (v ? `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h / 2}" fill="rgba(0,0,0,.18)"/><line x1="${x - w / 2 + .6}" y1="${y}" x2="${x + w / 2 - .6}" y2="${y}" stroke="#ecd9b4" stroke-width=".7" opacity=".9"/>`
           : `<rect x="${x}" y="${y - h / 2}" width="${w / 2}" height="${h}" fill="rgba(0,0,0,.18)"/><line x1="${x}" y1="${y - h / 2 + .6}" x2="${x}" y2="${y + h / 2 - .6}" stroke="#ecd9b4" stroke-width=".7" opacity=".9"/>`); return r; };
  let g = `<defs><filter id="pbl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".7"/></filter><filter id="pcl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="ppg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
    <ellipse cx="0" cy="2" rx="68" ry="50" fill="#c9b98a" opacity=".55" filter="url(#pcl)"/>
    <rect x="-40" y="-24" width="80" height="47" rx="6" fill="#d9c99c" opacity=".7" filter="url(#ppg)"/>`;
  [-38, -21, 21, 38].forEach((x) => { g += BLD(x, -34, 11, 7); });   // officers' quarters
  g += BLD(0, -34, 16, 8, "#77593a");                                  // headquarters
  [[-55, -10], [-55, 16], [55, -10], [55, 16]].forEach(([x, y]) => { g += BLD(x, y, 9, 22, "#806446"); });   // barracks
  g += BLD(-34, 36, 12, 8); g += BLD(-12, 36, 13, 8); g += BLD(7, 36, 14, 9, "#4f3e2c"); g += BLD(30, 36, 12, 8);   // store, adjutant, guardhouse, bakery
  g += `<line x1="0" y1="-18" x2="0" y2="-8" stroke="#2a1a10" stroke-width=".7"/><circle cx="0" cy="-7.6" r="1" fill="#2a1a10"/><path d="M0 -18 L5 -16.6 L0 -15.2 Z" fill="#c9b48a" stroke="#2a1a10" stroke-width=".25"/>`;
  const el = GG.pin(`<svg width="180" height="140" viewBox="-90 -70 180 140" style="display:block;overflow:visible">${g}</svg>`, PC[0], PC[1], {}); gsap.set(el, { autoAlpha: 1 }); }
// window glows (map px): headquarters, the adjutant's office lamp
const GLOW = (p, t, until, k = 1) => { const el = GG.pin(`<div style="width:${7 * k}px;height:${7 * k}px;border-radius:50%;background:radial-gradient(circle,#fff4c2 0%,#ffc24a 45%,rgba(255,170,40,0) 72%)"></div>`, p[0], p[1], {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.5 }, t); if (until) tl.to(el, { autoAlpha: 0, duration: 0.8 }, until); return el; };
// marks (map px, they scale with the map) + name tags (constant size)
const MARK = (col, p, t, sz = 8) => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div class="mk" style="position:absolute;left:${-sz / 2}px;top:${-sz / 2}px;width:${sz}px;height:${sz}px;border-radius:50%;background:${col};border:1.5px solid #f3e6c8;box-shadow:0 .4px 1.2px rgba(0,0,0,.65)"></div></div>`, p[0], p[1], {});
  el.__p = p; gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.4 }, t); return el; };
const TAG = (txt, p, t, until, col = "#9e1f1a", dy = -34) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:0;top:${dy}px;transform:translateX(-50%);white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f7f3ea;background:${col};padding:2px 10px;border:1.5px solid #f3e6c8;box-shadow:0 2px 6px rgba(0,0,0,.5)">${txt}</div></div>`, p[0], p[1], {}));
  el.__p = p; gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.3 }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
// moves by transform (x/y from the pin's own point: no integer-pixel snapping of left/top at 3-4x zoom)
const MV = (els, pts, t, dur, ease = "sine.inOut") => [].concat(els).forEach((el) => pts.forEach((p, k) => tl.to(el, { x: p[0] - el.__p[0], y: p[1] - el.__p[1], duration: dur / pts.length, ease }, t + k * dur / pts.length)));
const OFF = (pts, dx, dy = 0) => pts.map((p) => [p[0] + dx, p[1] + dy]);
const PULSEM = (el, t, k = 1.7) => tl.fromTo(el.querySelector(".mk"), { scale: 1 }, { scale: k, duration: 0.3, yoyo: true, repeat: 1, immediateRender: false }, t);
// "Crazy Horse was brought to the post": the red mark between two blue escort marks, in from the agency side (north-west), over the ford
const CH0 = [1452, 1262];
const CH = MARK("#bc2528", CH0, T_POST - 0.1, 11), E1 = MARK("#2c57b7", OFF([CH0], -8, -3)[0], T_POST - 0.05), E2 = MARK("#2c57b7", OFF([CH0], 8, -3)[0], T_POST);
const CHT = TAG("CRAZY HORSE", CH0, T_POST + 0.05, T_GH + 0.4);
const WALK1 = [[1466, 1284], [1480, 1306], [1492, 1328], [1496, 1348], [1520, 1356], [1540, 1357]];
MV([CH, CHT], WALK1, T_POST + 0.2, T_CO - T_POST - 0.2); MV(E1, OFF(WALK1, -8, -3), T_POST + 0.2, T_CO - T_POST - 0.2); MV(E2, OFF(WALK1, 8, -3), T_POST + 0.2, T_CO - T_POST - 0.2);
PLACE_LABEL("Camp Robinson", A(0, 58), T_POST + 0.3, { size: 26, dy: 0 });
// "He thought he was going to talk to the commanding officer": headquarters' window glows, the officer's mark at its door pulses
GLOW(A(0, -31), T_CO, T_INST + 0.6, 1.2);
const COM = MARK("#2c57b7", A(0, -27.5), T_CO + 0.05); PULSEM(COM, T_CO + 0.3);
// "Instead, he was walked toward the guardhouse": they turn across the parade to its door; label; the dusk deepens
const WALK2 = [[1544, 1364], [1549, 1380], [1552, 1396]];
MV([CH, CHT], WALK2, T_INST + 0.1, T_CELLS - T_INST - 0.4); MV(E1, OFF(WALK2, -8, -3), T_INST + 0.1, T_CELLS - T_INST - 0.4); MV(E2, OFF(WALK2, 8, -3), T_INST + 0.1, T_CELLS - T_INST - 0.4);
tl.to(COM, { autoAlpha: 0, duration: 0.6 }, T_INST + 0.4);
PLACE_LABEL("Guardhouse", A(7, 46), T_GH + 0.3, { size: 24, dy: 14 });
LIGHT("dusk", T_GH + 0.3, 3.0, 0.7);
// "when he saw the cells, and the men in chains inside": the bars glow in the guardhouse; two grey figures behind them
{ const el = GG.pin(`<svg width="14" height="7" viewBox="-3.5 -1.75 7 3.5" style="display:block;overflow:visible">${[-2.4, -1.2, 0, 1.2, 2.4].map((x) => `<line x1="${x}" y1="-1.5" x2="${x}" y2="1.5" stroke="#f0cf6e" stroke-width=".38"/>`).join("")}</svg>`, GH[0], GH[1], {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.95, duration: 0.5 }, T_CELLS + 0.05); tl.to(el, { autoAlpha: 0.5, duration: 0.6 }, T_UND); tl.to(el, { autoAlpha: 0, duration: 1.0 }, T_DIED); }
[[-2.6, 0.4], [2.4, -0.3]].forEach(([dx, dy], i) => { const el = MARK("#6d675c", [GH[0] + dx, GH[1] + dy], T_CHAIN + 0.05 + i * 0.2, 3.4); tl.to(el, { autoAlpha: 0, duration: 1.0 }, T_DIED); });
focus(A(7, 33), 120, T_CELLS + 0.1, T_KNIFE + 2.0);
// "he understood, and he pulled a knife": he has stopped short of the door; a small glint; two guards step out of the guardhouse
{ const el = GG.pin(`<svg width="10" height="10" viewBox="-2 -2 4 4" style="display:block;overflow:visible"><path d="M-1.6 1.6 L1.6 -1.6" stroke="#fff6d8" stroke-width=".5" stroke-linecap="round"/></svg>`, 1556.5, 1392.5, {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.12 }, T_KNIFE + 0.25); tl.to(el, { autoAlpha: 0, duration: 0.5 }, T_KNIFE + 1.0); }
const G1 = MARK("#2c57b7", GHD, T_KNIFE + 0.5), G2 = MARK("#2c57b7", OFF([GHD], 4)[0], T_KNIFE + 0.6);
MV(G1, [[1546, 1403]], T_KNIFE + 0.6, 0.8); MV(G2, [[1560, 1403]], T_KNIFE + 0.7, 0.8);
// "A Lakota named Little Big Man ... grabbed his arms": his mark (tag) comes in from the parade and holds him from the left
const LB0 = [1526, 1380], LBM = MARK("#bc2528", LB0, T_LBM);
const LBT = TAG("LITTLE BIG MAN", LB0, T_LBM + 0.05, T_BAY + 0.5, "#9e1f1a", 18);
MV(E1, [[1538, 1388]], T_LBM + 0.2, 0.8);   // the escort on the left gives way
MV([LBM, LBT], [[1536, 1386], [1544.5, 1394.5]], T_ARMS - 0.6, 0.9);
// "In the struggle": the marks jostle (no camera shake); a few bystanders gather on the parade
[CH, LBM, E2, G1].forEach((el, i) => tl.to(el.querySelector(".mk"), { keyframes: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => ({ x: (k % 2 ? 1.6 : -1.6) * (i % 2 ? -1 : 1), y: (k % 3 - 1) * 0.8, duration: 0.11 })) }, T_STR + 0.1 + i * 0.03));
const BYS = [[1530, 1370, "#bc2528"], [1538, 1366, "#bc2528"], [1565, 1372, "#bc2528"], [1572, 1382, "#2c57b7"], [1522, 1390, "#2c57b7"]].map(([x, y, c], i) => { const el = MARK(c, [x, y], T_STR + 0.3 + i * 0.18, 6.5);
  MV(el, [[x + (1550 - x) * 0.25, y + (1394 - y) * 0.25]], T_STR + 0.4 + i * 0.18, 1.4); tl.to(el, { autoAlpha: 0.35, duration: 1.0 }, T_DIED + 0.4); tl.to(el, { autoAlpha: 0, duration: 1.0 }, T_MID + 0.6); return el; });
// "a soldier's bayonet went into his side": one small blue glint at the mark + the short push-in (camera); no shake, no slam
{ const el = GG.pin(`<div style="width:13px;height:13px;border-radius:50%;background:radial-gradient(circle,#e6f0ff 0%,#6e9cff 45%,rgba(60,110,255,0) 72%)"></div>`, 1554, 1396, {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.08 }, T_BAY + 0.1); tl.to(el, { autoAlpha: 0, duration: 0.5 }, T_BAY + 0.25); }
focus([1552, 1396], 90, T_BAY + 0.05, T_GEN + 1.0);
// the red mark sinks and dims (restrained)
tl.to(CH.querySelector(".mk"), { scale: 0.72, opacity: 0.55, duration: 1.3, ease: "sine.in" }, T_BAY + 0.9);
// "Most accounts name a sentry, Private William Gentles": the sentry's mark pulses, then its tag
PULSEM(G2, T_MOST + 0.4, 1.6);
TAG("PVT. WILLIAM GENTLES", [1560, 1403], T_GEN + 0.05, T_DIED + 0.6, "#1f3f8f", 18);
// "Crazy Horse died around midnight, in the adjutant's office, with his father beside him": two marks carry him next door
tl.to([LBM, E2, G1, G2], { autoAlpha: 0.45, duration: 1.0 }, T_DIED);
MV(CH, [[1544, 1402], ADJD], T_DIED + 0.1, 1.8); MV(E1, [[1538, 1400], OFF([ADJD], -6, -2)[0]], T_DIED + 0.1, 1.8);
const CAR = MARK("#2c57b7", [1557, 1400], T_DIED); MV(CAR, [[1550, 1404], OFF([ADJD], 6, -2)[0]], T_DIED + 0.1, 1.8);
LIGHT("dusk", T_MID - 0.3, 2.4, 0.86);
GLOW(A(-12, 34), T_MID + 0.1, null, 1.1);
PLACE_LABEL("Adjutant's office", A(-12, 46), T_ADJ + 0.15, { size: 24, dy: 14 });
focus(ADJD, 80, T_ADJ + 0.2, T_37 + 1.0);
const FA = MARK("#bc2528", OFF([ADJD], -11, 1)[0], T_FATH + 0.05);
tl.to([E1, CAR], { autoAlpha: 0.4, duration: 0.8 }, T_FATH + 0.3);
// "He was about thirty-seven.": caption
B.caption("HE WAS ABOUT 37", T_37 + 0.3, T_WROTE - 0.05);
// "The post commander wrote down": a blue mark comes to the office door, pulses
const PCM = MARK("#2c57b7", A(-30, 22), T_WROTE + 0.1); MV(PCM, [OFF([ADJD], 13, -3)[0]], T_WROTE + 0.2, 1.4); PULSEM(PCM, T_WROTE + 1.8, 1.5);
// "the Minneconjou chief Touch the Clouds said over his body": his mark at the door, tag
const TTC = MARK("#bc2528", A(-12, 21), T_TTC - 0.1); MV(TTC, [OFF([ADJD], 0, -6)[0]], T_TTC, 1.0);
TAG("TOUCH THE CLOUDS", OFF([ADJD], 0, -6)[0], T_TTC + 0.3, T_GOOD - 0.1, "#9e1f1a", -38);
focus(ADJD, 70, T_TTC + 0.2, END + 1);
// "It is good. He has looked for death, and it has come.": the parchment quote card
{ const NOTE = scr0(`<div style="padding:22px 54px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1deg)">
    <div style="font-family:Georgia,serif;font-style:italic;font-size:48px;line-height:1.25;color:#2a2014">&ldquo;It is good.<span class="q2"> He has looked for death, and it has come.&rdquo;</span></div>
    <div style="font-family:Oswald;font-weight:700;font-size:20px;letter-spacing:.3em;color:#7a2f1c;margin-top:12px">TOUCH THE CLOUDS &middot; IN LT. COL. BRADLEY'S JOURNAL, 1877</div></div>`,
    "left:0;right:0;top:150px;display:flex;justify-content:center;");
  const Q2 = NOTE.querySelector(".q2"); gsap.set(Q2, { opacity: 0 });
  tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, T_GOOD + 0.05);
  tl.to(Q2, { opacity: 1, duration: 0.6 }, T_LOOK + 0.05); }
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42], { show: true });
}
