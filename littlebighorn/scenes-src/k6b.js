// K6B (ch6-3, ch6-4), Battle 27 "After the Little Bighorn", CHAPTER 6 CAMP ROBINSON: 5 September 1877, Crazy Horse brought to the post, walked to
// the guardhouse, sees the cells, pulls a knife; Little Big Man grabs his arms; a soldier's bayonet (most accounts: Pvt. William Gentles); he dies
// about midnight in the adjutant's office, his father beside him; Touch the Clouds' words (Lt. Col. Bradley's journal). RESTRAINED: no gunfire, no
// smoke, no hit-shake, no slam; the mark falls, the light narrows, the quote card. Style W borrow look (LOCK v2 = r22), content only.
// Build (from littlebighorn/): python3 kit/build_scene.py k6b hills ch6-3 ch6-4 --borrow
// Map `hills` (z9, 4.53 px/km), camera ~4.4x on Camp Robinson 1434,1352. The post plan (parade ground, buildings, the guardhouse and the
//   adjutant's office side by side on the south row) is a SCHEMATIC drawing (no 1877 plan in the notes): marks, not unit boxes (an arrest, not a
//   battle: no THE ARMIES).
// FACTS (FACT_NOTES 146-148, 157; FACTCHECK_A ch6-4): arrest 5 Sept 1877; Little Big Man grabbed his arms; bayonet "most accounts name ... Pvt.
//   William Gentles" (hedged as spoken); died "about midnight" in the adjutant's office, his father (Worm) present; about 37; Touch the Clouds,
//   Bradley's journal: "It is good. He has looked for death and it has come." Native people = name TAGS only (CRAZY HORSE, LITTLE BIG MAN, TOUCH
//   THE CLOUDS); Gentles = a name tag (no photograph).
// Voice (voice silences, scene s): ch6-3 pauses 1.30-1.54, 3.60-4.22, 6.82-7.48, 8.02-8.26, 9.96-10.36, 14.48-14.82, 15.66-16.60 | ch6-4 (16.58)
//   19.50-19.70, 20.46-21.26, 24.16-24.70, 27.76-28.34, 32.72-33.28, 34.56-35.20, 40.10-40.52, 41.06-41.72, 42.58-42.84, 43.44-end 44.23.
// Beats: frame 0 the post at dusk (plaque 6 MAY 1877 from k6a); "fifth of September": plaque 5 SEPTEMBER 1877; "brought to the post": the red mark
//   (CRAZY HORSE tag) walks in between two blue marks, label CAMP ROBINSON; "the commanding officer": a blue mark at headquarters pulses;
//   "walked toward the guardhouse": they turn to it, label GUARDHOUSE, the camera closes in, the dusk deepens; "the cells, and the men in chains":
//   cell bars glow in the guardhouse; "pulled a knife": a small glint; "Little Big Man": his mark (tag) seizes him; "bayonet": one small blue
//   flash; "Private William Gentles": tag; the red mark falls and dims; "died around midnight, in the adjutant's office": he is carried next
//   door, label, the light narrows on the office; "his father beside him": a red mark beside; "about thirty-seven": caption; "Touch the Clouds":
//   tag on a mark at the door; "It is good": the parchment quote card.
{
const P = "ch6-3", Q = "ch6-4";
const T_5 = at(P, "fifth of September"), T_POST = at(P, "brought to the post"), T_CO = at(P, "the commanding officer"), T_INST = at(P, "Instead"),
  T_GH = at(P, "toward the guardhouse"), T_CELLS = at(P, "saw the cells"), T_CHAIN = at(P, "men in chains"), T_UND = at(P, "he understood"), T_KNIFE = at(P, "pulled a knife");
const T_LBM = at(Q, "Little Big Man"), T_ARMS = at(Q, "grabbed his arms"), T_STR = at(Q, "In the struggle"), T_BAY = at(Q, "bayonet"), T_GEN = at(Q, "Private William Gentles"),
  T_DIED = at(Q, "Crazy Horse died"), T_ADJ = at(Q, "in the adjutant's office"), T_FATH = at(Q, "with his father"), T_37 = at(Q, "He was about thirty-seven"),
  T_WROTE = at(Q, "The post commander"), T_TTC = at(Q, "Touch the Clouds"), T_GOOD = at(Q, "It is good"), T_LOOK = at(Q, "He has looked for death");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.05, light: "afternoon" });
LIGHT("dusk", 0.2, 6.0, 0.45);
const C = [1434, 1318], GH = [1454, 1368], ADJ = [1426.5, 1368], HQ = [1434, 1268];
camera([[0, 1434, 1308, 1.5], [T_POST, 1434, 1313, 1.7, "sine.inOut"], [T_GH + 0.4, 1442, 1348, 3.0, "power2.inOut"], [T_STR, 1449, 1358, 3.2, "sine.inOut"],
  [T_DIED + 0.3, 1434, 1358, 3.2, "sine.inOut"], [T_37, 1432, 1358, 3.4, "sine.inOut"], [END, 1432, 1358, 3.45, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
BW.dateNow("6 MAY 1877");
BW.date("5 SEPTEMBER 1877", T_5 + 0.05); SFX("tick", T_5 + 0.15);
// ---------------------------------------------------------------------------------------------------------------------------------
// the post (schematic plan, drawn in map px round C): parade ground, building rows; the guardhouse + the adjutant's office on the south row
{ const R = (x, y, w, h, f = "#5b4632") => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${f}" stroke="#efe3c8" stroke-width="0.45"/>`;
  let g = `<rect x="-22" y="-13" width="44" height="26" fill="#cdbf98" opacity=".55" stroke="#efe3c8" stroke-width=".35" stroke-dasharray="0"/>`;
  [-16, -8, 0, 8, 16].forEach((x) => { g += R(x, -19, 6, 4); });
  [-9, 0, 9].forEach((y) => { g += R(-28, y, 4, 6); g += R(28, y, 4, 6); });
  g += R(-14, 20, 7, 4); g += R(-3, 20, 7, 4, "#4e3b2a"); g += R(8, 20, 7, 4, "#4a3626"); g += R(18, 20, 6, 4);
  g += `<line x1="0" y1="-13" x2="0" y2="-9" stroke="#3a2a18" stroke-width=".5"/><circle cx="0" cy="-8.6" r=".6" fill="#3a2a18"/>`;   // flagstaff
  const el = GG.pin(`<svg width="160" height="120" viewBox="-32 -24 64 48" style="display:block;overflow:visible">${g}</svg>`, C[0], C[1], {}); gsap.set(el, { autoAlpha: 1 }); }
// marks (map px, they scale with the map) + name tags (constant size)
const MARK = (col, p, t) => { const el = GG.pin(`<div style="width:8px;height:8px;border-radius:50%;background:${col};border:1.5px solid #f3e6c8;box-shadow:0 .4px 1px rgba(0,0,0,.6)"></div>`, p[0], p[1], {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.4 }, t); return el; };
const TAG = (txt, p, t, until, col = "#9e1f1a", dy = -32) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:0;top:${dy}px;transform:translateX(-50%);white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f7f3ea;background:${col};padding:2px 10px;border:1.5px solid #f3e6c8;box-shadow:0 2px 6px rgba(0,0,0,.5)">${txt}</div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.3 }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
const MOVE = (el, from, pts, t, dur) => tl.to(el, { keyframes: pts.map((p) => ({ x: p[0] - from[0], y: p[1] - from[1], duration: dur / pts.length, ease: "sine.inOut" })) }, t);
// "Crazy Horse was brought to the post": the red mark between two blue marks, in from the north
const CH0 = [1439, 1193], B10 = [1432, 1298], B20 = [1440, 1298];
const CH = MARK("#bc2528", CH0, T_POST - 0.1), E1 = MARK("#2c57b7", B10, T_POST - 0.05), E2 = MARK("#2c57b7", B20, T_POST);
const CHT = TAG("CRAZY HORSE", CH0, T_POST + 0.05, T_GH + 0.3);
const WALK1 = [[1439, 1233], [1439, 1283]], OFF = (pts, dx) => pts.map((p) => [p[0] + dx, p[1] - 3.75]);
MOVE(CH, CH0, WALK1, T_POST + 0.2, T_CO - T_POST); MOVE(CHT, CH0, WALK1, T_POST + 0.2, T_CO - T_POST); MOVE(E1, B10, OFF(WALK1, -8.75), T_POST + 0.2, T_CO - T_POST); MOVE(E2, B20, OFF(WALK1, 8.75), T_POST + 0.2, T_CO - T_POST);
PLACE_LABEL("Camp Robinson", [1434, 1396], T_POST + 0.1, { size: 26, dy: 0 });
// "He thought he was going to talk to the commanding officer": a blue mark at headquarters (north row) pulses
const COM = MARK("#2c57b7", [1434, 1263], T_CO); tl.fromTo(COM, { scale: 1 }, { scale: 1.8, duration: 0.3, yoyo: true, repeat: 1, immediateRender: false }, T_CO + 0.2);
// "Instead, he was walked toward the guardhouse": they turn south-east to it; label; night falls
const WALK2 = [[1444, 1318], [1454, 1353]];
MOVE(CH, CH0, WALK2, T_INST + 0.1, T_CELLS - T_INST - 0.2); MOVE(CHT, CH0, WALK2, T_INST + 0.1, T_CELLS - T_INST - 0.2); MOVE(E1, B10, OFF(WALK2, -8.75), T_INST + 0.1, T_CELLS - T_INST - 0.2); MOVE(E2, B20, OFF(WALK2, 8.75), T_INST + 0.1, T_CELLS - T_INST - 0.2);
tl.to(COM, { autoAlpha: 0, duration: 0.6 }, T_INST + 0.3);
PLACE_LABEL("Guardhouse", [1454, 1378], T_GH + 0.25, { size: 24, dy: 22 });
LIGHT("dusk", T_GH + 0.3, 3.0, 0.7);   // deepening dusk (a night switch flashed the post black mid-ramp)
// "when he saw the cells, and the men in chains inside": cell bars glow inside the guardhouse
{ const el = GG.pin(`<svg width="17.5" height="10" viewBox="-3.5 -2 7 4" style="display:block;overflow:visible">${[-2.4, -1.2, 0, 1.2, 2.4].map((x) => `<line x1="${x}" y1="-1.6" x2="${x}" y2="1.6" stroke="#f0cf6e" stroke-width=".35"/>`).join("")}</svg>`, GH[0], GH[1], {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.95, duration: 0.5 }, T_CELLS + 0.05); tl.to(el, { autoAlpha: 0.5, duration: 0.6 }, T_UND); tl.to(el, { autoAlpha: 0, duration: 1.0 }, T_DIED); }
focus([1454, 1363], 110, T_CELLS + 0.1, T_DIED + 0.2);
// "he understood, and he pulled a knife": he stops short of the door; a small glint
const DOOR = [1454, 1358];
{ const el = GG.pin(`<svg width="10" height="10" viewBox="-2 -2 4 4" style="display:block;overflow:visible"><path d="M-1.6 1.6 L1.6 -1.6" stroke="#fff6d8" stroke-width=".5" stroke-linecap="round"/></svg>`, DOOR[0] - 2.4, DOOR[1] - 2.6, {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.12 }, T_KNIFE + 0.2); tl.to(el, { autoAlpha: 0, duration: 0.5 }, T_KNIFE + 0.9); }
// "A Lakota named Little Big Man ... grabbed his arms": his mark (tag) comes in from the west and holds him; the marks jostle (no camera shake)
const LB0 = [1424, 1348], LBM = MARK("#bc2528", LB0, T_LBM);
const LBT = TAG("LITTLE BIG MAN", LB0, T_LBM + 0.05, T_BAY + 0.4, "#9e1f1a", 20);
MOVE(LBM, LB0, [[1447.8, 1351.8]], T_ARMS - 0.2, 0.6); MOVE(LBT, LB0, [[1447.8, 1351.8]], T_ARMS - 0.2, 0.6);
[CH, LBM].forEach((el, i) => tl.to(el, { keyframes: [0, 1, 2, 3, 4, 5].map((k) => ({ x: `+=${(k % 2 ? 2 : -2) * (i ? -1 : 1)}`, duration: 0.12 })) }, T_STR + 0.1));
// "a soldier's bayonet went into his side": one small blue flash at the mark; "Private William Gentles": tag on the sentry's mark
{ const el = GG.pin(`<div style="width:15px;height:15px;border-radius:50%;background:radial-gradient(circle,#e6f0ff 0%,#6e9cff 45%,rgba(60,110,255,0) 72%)"></div>`, DOOR[0] + 1.8, DOOR[1] + 0.6, {});
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 1, duration: 0.08 }, T_BAY + 0.1); tl.to(el, { autoAlpha: 0, duration: 0.5 }, T_BAY + 0.25); }
TAG("PVT. WILLIAM GENTLES", [1462.8, 1355.5], T_GEN + 0.05, T_DIED + 0.6, "#1f3f8f", 20);
// the red mark falls and dims (restrained: no slam, no shake)
tl.to(CH, { scale: 0.75, opacity: 0.55, duration: 1.2, ease: "sine.in" }, T_GEN - 0.3);
tl.to([LBM, E1, E2], { autoAlpha: 0.5, duration: 1.0 }, T_DIED);
// "Crazy Horse died around midnight, in the adjutant's office, with his father beside him": carried next door; label; the light narrows there
MOVE(CH, CH0, [[1439, 1360.5], [1426.5, 1365.5]], T_DIED + 0.1, 1.6);
PLACE_LABEL("Adjutant's office", [1426.5, 1378], T_ADJ + 0.1, { size: 24, dy: 22 });
focus([1426.5, 1365.5], 75, T_ADJ + 0.2, END + 1);
const FA = MARK("#bc2528", [1419, 1360.5], T_FATH + 0.05);
// "He was about thirty-seven.": caption
B.caption("HE WAS ABOUT 37", T_37 + 0.05, T_WROTE - 0.05);
// "the Minneconjou chief Touch the Clouds said over his body": his mark at the door, tag
const TTC = MARK("#bc2528", [1434, 1359.2], T_TTC);
TAG("TOUCH THE CLOUDS", [1434, 1359.2], T_TTC + 0.05, T_GOOD - 0.1, "#9e1f1a", -36);
// "It is good. He has looked for death, and it has come.": the parchment quote card
{ const NOTE = scr0(`<div style="padding:22px 54px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1deg)">
    <div style="font-family:Georgia,serif;font-style:italic;font-size:48px;line-height:1.25;color:#2a2014">&ldquo;It is good.<span class="q2"> He has looked for death, and it has come.&rdquo;</span></div>
    <div style="font-family:Oswald;font-weight:700;font-size:20px;letter-spacing:.3em;color:#7a2f1c;margin-top:12px">TOUCH THE CLOUDS &middot; IN LT. COL. BRADLEY'S JOURNAL, 1877</div></div>`,
    "left:0;right:0;top:150px;display:flex;justify-content:center;");
  const Q2 = NOTE.querySelector(".q2"); gsap.set(Q2, { opacity: 0 });
  tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, T_GOOD - 0.05);
  tl.to(Q2, { opacity: 1, duration: 0.6 }, T_LOOK - 0.05); }
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42], { show: true });
}
