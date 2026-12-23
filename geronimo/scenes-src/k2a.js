// K2A (ch2-1, ch2-2), Battle 29 "Geronimo Was Never Caught", CHAPTER 2 FIVE THOUSAND MEN: the research / subscribe line; Nelson Miles takes
// command (April 1886) with about 5,000 soldiers in Arizona and New Mexico (roughly one in five of the whole Army) for a band of fewer than forty;
// the heliograph chain (mirrors on tripods, Morse from peak to peak about 25 miles apart; 27 stations, 2,000+ messages from the Arizona posts) that
// watched only the American side: it never crossed into Mexico, where the band spent most of its time. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k2a border ch2-1 ch2-2 --borrow
// Map `border` (z9, 3.82 px/km: 25 miles = ~154 map px). Map px: Fort Bowie 1373,385, Fort Huachuca 1041,639, Lordsburg 1637,297, Deming 1984,332,
//   the 1854 line y ~733 west of x 1819 (31.333 N), y ~542 east of it (31.783 N); Sierra Madre SE (1695,1234 LOW).
// FACTS (FACT_NOTES_part1 C): Miles took command April 1886; "about five thousand" = roughly one in five of the 26,049-man Army; the band fewer
//   than forty; heliograph: 27 stations (14 AZ, 13 NM), Arizona posts 2,000+ messages; stations ~25 miles apart; US side only. The stations drawn
//   are schematic (15 on the map's peaks; the chain ran beyond the frame).
// Beats (voice pauses, scene s: 1.89-2.68, 4.67-5.00, 11.26-11.93, 13.35-13.72, 15.97-16.41, 19.00-19.54, 22.28-22.73, 26.82-27.56, 31.58-32.03,
//   35.05-35.83 | ch2-2 35.78: 38.44-39.07, 40.55-40.96, 45.72-46.15, 47.94-48.48, 51.86-52.40, 56.86-57.40, 59.44-59.99, 62.31-62.87, 65.10-65.52,
//   68.08-end 68.86):
//   frame 0: title card CHAPTER 2 / FIVE THOUSAND MEN alone over Fort Bowie (to the pause 1.89-2.68), the "?" banner and the blue boxes as k1d
//   ended, plaque 28 MARCH 1886; "the reports" / "the telegrams" / "the prisoners' own words": a parchment list, each on its word; "subscribing":
//   the locked subscribe overlay; "Nelson Miles": the banner reveals his portrait; "April eighteen eighty-six": plaque APRIL 1886; "five thousand
//   soldiers": the camera pulls out, the boxes spread over Arizona and New Mexico + more step in, card ABOUT 5,000 SOLDIERS; "one in five": card
//   1 IN 5 OF THE WHOLE US ARMY; "fewer than forty": three small red boxes in the Sierra Madre + caption. ch2-2 "a chain of heliographs": gold
//   glints pop from peak to peak, linked by thin gold lines; "Morse code": they flicker; "twenty-five miles apart": a ruler + label; "twenty-seven
//   stations": card; "two thousand messages": card ARIZONA POSTS · 2,000+ MESSAGES; "only the American side": the glints flash together; "never
//   crossed into Mexico": the border glows, the chain stops at it; "where the band spent most of its time": the light on the red boxes.
{
const P = "ch2-1", Q = "ch2-2";
const T_CH = at(P, "This channel works"), T_REP = at(P, "the reports"), T_TEL = at(P, "the telegrams"), T_OWN = at(P, "the prisoners' own words"), T_SUBS = at(P, "subscribing is what"),
  T_NOW = at(P, "Now, the new general"), T_MILES = at(P, "Nelson Miles"), T_APR = at(P, "April eighteen eighty-six"), T_5000 = at(P, "five thousand soldiers"),
  T_ONE5 = at(P, "one in five"), T_FEW = at(P, "fewer than forty");
const T_HELIO = at(Q, "a chain of heliographs"), T_MORSE = at(Q, "in Morse code"), T_25 = at(Q, "about twenty-five miles apart"), T_27 = at(Q, "twenty-seven stations"),
  T_2000 = at(Q, "two thousand messages"), T_ENG = at(Q, "a remarkable piece of engineering"), T_ONLY = at(Q, "it watched only the American side"),
  T_NEVER = at(Q, "The mirrors never crossed into Mexico"), T_BAND = at(Q, "where the band spent most of its time");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const BOWIE = [1373, 385];
camera([[0, 1410, 520, 1.12], [T_REP, 1412, 520, 1.14], [T_NOW, 1400, 500, 1.2, "sine.inOut"], [T_APR, 1400, 495, 1.22], [T_5000 + 1.8, 1600, 700, 0.8, "power2.inOut"],
  [T_FEW + 2.0, 1600, 720, 0.8], [T_HELIO, 1560, 640, 0.86, "sine.inOut"], [T_27, 1560, 640, 0.86], [T_NEVER + 0.4, 1580, 760, 0.8, "sine.inOut"], [END, 1590, 800, 0.82]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const DUST = { trail: false, dustSize: 26, dustOp: 0.3 };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const CARD = (txt, t, until, top = 820) => { const c = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", top, t, until);
  c.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return c; };
const GOLDLINE = (pts, t, dur, until, w = 2.6) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  p.style.filter = "drop-shadow(0 0 2px rgba(240,207,110,.8))"; OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.85, duration: 0.15 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
// a heliograph station: a small gold glint (rays + disc) that pops on, then flashes on cue
const GLINT = (p, t) => { const rays = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, r1 = i % 2 ? 9 : 13; return `<line x1="${(Math.cos(a) * 4).toFixed(1)}" y1="${(Math.sin(a) * 4).toFixed(1)}" x2="${(Math.cos(a) * r1).toFixed(1)}" y2="${(Math.sin(a) * r1).toFixed(1)}" stroke="#fff3c4" stroke-width="2" stroke-linecap="round"/>`; }).join("");
  const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="30" height="30" viewBox="-15 -15 30 30" style="position:absolute;left:-15px;top:-15px;overflow:visible;filter:drop-shadow(0 0 6px rgba(255,214,90,.95))">${rays}<circle r="4.5" fill="#ffd84a" stroke="#fff4c2" stroke-width="1.5"/></svg></div>`, p[0], p[1], {}));
  const g = el.firstElementChild.firstElementChild; gsap.set(el, { autoAlpha: 0 });
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, immediateRender: false }, t);
  tl.fromTo(g, { scale: 2.2 }, { scale: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, t); return { el, g }; };
const FLASH = (G, t, k = 1.9) => tl.fromTo(G.g, { scale: 1 }, { scale: k, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
// ---------------------------------------------------------------------------------------------------------------------------------
// the chapter title card, alone over the map to the first pause
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(40,33,26);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 2</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">FIVE THOUSAND MEN</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: T_CH - 0.3 });   // r2: 0.9 s silence before the first word; the card holds through "one quick thing"
BW.dateNow("28 MARCH 1886");
BW.date("APRIL 1886", T_APR + 0.3); SFX("tick", T_APR + 0.4);
// frame 0: the blue boxes round Fort Bowie and the "?" banner, as k1d ended; "Nelson Miles": the portrait reveals
const B0 = { m0: [1250, 330], m1: [1300, 470], m2: [1470, 330], m3: [1520, 470], m4: [1200, 430], m5: [1580, 380], m6: [1440, 560], cr1: [1360, 430] };
Object.entries(B0).forEach(([id, p], i) => UNIT(id, "allies", p, i % 2 ? "infantry" : "cavalry", { ech: "" }));
BANNER("miles", "Nelson Miles", "us", [1385, 440], T_CH + 0.1, { side: "ne", myst: T_MILES + 0.05 });
SFX("hit", T_MILES + 0.1);
// "the reports, the telegrams and the prisoners' own words": a parchment list, each on its word
const LIST = scr0(`<div style="padding:18px 46px 22px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(-1deg);font-family:Georgia,serif;font-style:italic;font-size:40px;color:#2a2014;line-height:1.35">
  <div class="l1">the reports</div><div class="l2">the telegrams</div><div class="l3">the prisoners&rsquo; own words</div></div>`, "left:110px;top:200px;");
tl.fromTo(LIST, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, T_REP - 0.05);
[[".l2", T_TEL], [".l3", T_OWN]].forEach(([c, t]) => { const e = LIST.querySelector(c); gsap.set(e, { autoAlpha: 0 }); tl.to(e, { autoAlpha: 1, duration: 0.3 }, t); });
tl.to(LIST, { autoAlpha: 0, duration: 0.4 }, T_SUBS - 0.6); SFX("tick", T_REP);
// "subscribing is what lets us keep digging": the locked subscribe overlay
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, T_NOW - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "about five thousand soldiers in Arizona and New Mexico": the boxes spread out over the districts + more step in; the card
const D = { m0: [1060, 640], m1: [1190, 560], m2: [1240, 190], m3: [1460, 640], m4: [1270, 300], m5: [1740, 450], m6: [1600, 600], cr1: [1330, 560] };
Object.keys(D).forEach((id, i) => march(id, [B0[id], D[id]], T_5000 + 0.2 + i * 0.08, 2.4, DUST));
const MORE = [[1890, 495], [2030, 440], [2160, 485], [900, 640], [1580, 335], [2280, 420]];
MORE.forEach((p, i) => UNIT("n" + i, "allies", p, i % 2 ? "infantry" : "cavalry", { ech: "", t: T_5000 + 0.8 + i * 0.16 }));
CARD("ABOUT 5,000 SOLDIERS", T_5000 + 0.1, T_ONE5 - 0.15);
CARD("1 IN 5 OF THE WHOLE US ARMY", T_ONE5 + 0.05, T_FEW - 0.15);
// "for a band that now numbered fewer than forty people": three small red boxes in the Sierra Madre + caption; THE ARMIES
const RB = { r1: [1700, 1150], r2: [1770, 1190], r3: [1690, 1230] };
Object.entries(RB).forEach(([id, p], i) => { UNIT(id, "british", p, "cavalry", { ech: "", t: T_FEW + 0.05 + i * 0.1 }); SMALL(id); });
B.caption("THE BAND: FEWER THAN 40", T_FEW + 0.3, T_FEW + 3.4);
BW.legend(T_FEW + 0.9, END + 1, [{ name: "US Army", sub: "", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "", color: "#bc2528" }]);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch2-2 "a chain of heliographs ... from peak to peak": the stations pop one by one along the chain, linked by thin gold lines (steady speed)
const ST = [[980, 560], [1110, 500], [1220, 440], [1330, 470], [1420, 520], [1530, 470], [1640, 380], [1760, 330], [1880, 400], [2000, 330], [2130, 400], [2260, 320], [1400, 280], [1150, 340], [1660, 240]];
const CHAIN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], BR = [[3, 12], [2, 13], [6, 14]];
const T_G0 = T_HELIO + 0.2, DT = 0.42, GL = [];
CHAIN.forEach((k, i) => GL[k] = GLINT(ST[k], T_G0 + i * DT));
BR.forEach(([a, b], j) => GL[b] = GLINT(ST[b], T_G0 + (CHAIN.indexOf(a) + 1) * DT + 0.2));
const LINE_UNTIL = T_NEVER + 3.0;
GOLDLINE(CHAIN.map((k) => ST[k]), T_G0, (CHAIN.length - 1) * DT, LINE_UNTIL);
BR.forEach(([a, b]) => GOLDLINE([ST[a], ST[b]], T_G0 + (CHAIN.indexOf(a) + 1) * DT, 0.4, LINE_UNTIL));
// "flashed sunlight in Morse code": the glints flicker in turn
[0, 0.25, 0.5, 0.9, 1.15].forEach((d, j) => CHAIN.forEach((k, i) => { if ((i + j) % 2 === 0) FLASH(GL[k], T_MORSE + d + i * 0.03); }));
// "about twenty-five miles apart": a ruler between two stations + label
GOLDLINE([[ST[6][0], ST[6][1] + 40], [ST[7][0], ST[7][1] + 40]], T_25 + 0.1, 0.5, T_25 + 3.2, 4.0);
PLACE_LABEL("25 miles", [(ST[6][0] + ST[7][0]) / 2, (ST[6][1] + ST[7][1]) / 2 + 40], T_25 + 0.4, { size: 30, dy: 16 });
// "There were twenty-seven stations": card; "the Arizona posts alone sent more than two thousand messages": card (each alone)
CARD("27 STATIONS", T_27 + 0.05, T_2000 - 0.3, 150);
CARD("ARIZONA POSTS &middot; 2,000+ MESSAGES", T_2000 + 0.05, T_ENG - 0.1, 150);
// "a remarkable piece of engineering": every station flashes together
ST.forEach((_, k) => FLASH(GL[k], T_ENG + 0.3 + (k % 3) * 0.05, 2.2));
// "But it watched only the American side": the light over the US side; the glints flash again
ST.forEach((_, k) => FLASH(GL[k], T_ONLY + 0.6, 1.8));
// "The mirrors never crossed into Mexico": the border glows (gold, left to right); the chain stops at it; the stations fade after
// r2 (critic B 1): the highlight is the painted 1854 line itself (places.py BORDER, the same points draw_border_ge.py baked), drawn DASHED like
//   the baked dashes so it reads as the border glowing, not as a UI line; it fades in and pulses twice
{ const BL = LLYT([[31.3333, -111.0747], [31.3333, -108.2083], [31.7833, -108.2083], [31.7833, -106.5283]]), g = document.createElementNS(NSs, "path");
  g.setAttribute("d", "M" + BL.map((q) => q.join(" ")).join(" L")); Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linecap": "butt", opacity: 0, "stroke-width": 4.0, "stroke-dasharray": "18 11" }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = "drop-shadow(0 0 3px #f0cf6e)"; OVL.appendChild(g);
  tl.to(g, { opacity: 0.95, duration: 0.4 }, T_NEVER); tl.to(g, { opacity: 0.45, duration: 0.35, yoyo: true, repeat: 3 }, T_NEVER + 0.6); tl.to(g, { opacity: 0, duration: 0.8 }, END - 0.6); SFX("tick", T_NEVER); }
ST.forEach((_, k) => tl.to(GL[k].el, { autoAlpha: 0, duration: 0.8 }, T_BAND + 1.6 + (k % 4) * 0.08));
// "and that was where the band spent most of its time": the light on the red boxes in the Sierra Madre; they shift
focus([1720, 1190], 120, T_BAND + 0.1, END + 1);
Object.keys(RB).forEach((id, i) => PULSE(BLK(id), T_BAND + 0.4 + i * 0.08, 1.2));
march("r1", [RB.r1, [1740, 1120]], T_BAND + 0.8, 1.8, { trail: false, dustSize: 18, dustOp: 0.3 });
if (GD.var.audit) LABEL_AUDIT([3, 9, 15, 21, 27, 33, 39, 45, 51, 57, 63, 68], { show: true });
}
