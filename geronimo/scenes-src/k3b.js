// K3B (ch3-4, ch3-5), Battle 29 "Geronimo Was Never Caught", CHAPTER 3: Gatewood tells the band their families at Fort Apache have already been
// sent to Florida (not yet true: the trains left weeks later); no reservation left to go back to; that night they talk it over, the families weigh
// most; the next day Geronimo agrees to meet Miles on the American side; for about a week the band rides north beside Lawton's column, armed,
// camping apart; Mexican troops catch up (within a breath of a fight, NO firing); officers talk of killing Geronimo, Gatewood stands in their
// path; by early September they reach Skeleton Canyon in the Peloncillo Mountains. Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k3b border ch3-4 ch3-5 --borrow
// Map `border` (z9, 3.82 px/km). Map px: Gatewood's meeting place 1469,934 (LOW), Skeleton Canyon surrender site 1505,619, Peloncillo Mountains
//   1520,576 (LOW), Fort Bowie 1373,385, Fronteras 1326,918 (painted town). Fort Apache (33.79 N) is north of this map: the families are drawn at
//   the north edge under a tag "FORT APACHE, FARTHER NORTH" (k2c's convention). The route north is schematic (the Bavispe / San Bernardino valley).
// FACTS (FACT_NOTES_part1 D-F, FACTCHECK_A): Gatewood's news not yet true (382 left for Holbrook 7 Sept); set out 28 Aug, at Skeleton Canyon by
//   ~2 Sept ("For about a week", "By early September", as spoken); Mexican troops threatened the band on the march (no number, no shots);
//   officers' talk of killing Geronimo "it was said". Plaque AUG. 1886 (no day spoken here), SEPT. 1886 on "By early September".
// Beats (voice pauses, scene s: 1.90-2.33, 6.11-6.61, 8.56-9.00, 11.04-11.57, 14.86-15.48, 17.74-18.39, 20.67-21.14, 22.44-22.74, 24.14-24.88 |
//   ch3-5 24.86: 28.59-29.00, 30.13-30.87, 34.38-34.86, 36.89-37.71, 38.44-38.83, 42.49-42.98, 45.10-45.53, 48.46-48.84, 50.45-51.14, 53.63-54.05,
//   57.87-58.28, 59.58-60.27, 61.09-61.41, 64.46-end 65.93):
//   frame 0: the meeting by the Bavispe: Gatewood's box + banner, the band's boxes, the light on them; "Their families at Fort Apache": the camera
//   pulls out north, red family marks at the north edge + tag; "already been sent to Florida": a thin red arrow east off the map + label "to
//   Florida"; "not yet true": caption NOT YET TRUE, the families pulse (still there); "weeks yet": caption; "no way of knowing": the camera back
//   on the camp; "no reservation left": an ink line from the camp north stops short and fades; "That night": night light, a camp fire, the boxes
//   draw in; "the families weighed most": the light warms, the family marks pulse. ch3-5 "The next day": morning; "General Miles": his banner at
//   Fort Bowie; "the American side": the line glows; "Lawton's column": three blue boxes + tag CAPT. HENRY LAWTON; "rode north beside": both
//   columns march north ~130 px apart (never crossing); "camping apart": two camp fires; "Mexican troops": grey boxes close behind the band +
//   tag + THE ARMIES third row, the band's rear boxes turn to face them, the grey boxes halt (no fire); "within a breath of a fight": the light;
//   "killing Geronimo": GERONIMO tag, Lawton's boxes pulse; "Gatewood stood in their path": his box moves into the gap + banner; "By early
//   September": plaque, the march ends at the canyon; "Peloncillo Mountains" / "Skeleton Canyon": labels on their words; "argued over": a gold
//   ring breathes on the canyon, the camera pushes in.
{
const P = "ch3-4", Q = "ch3-5";
const T_ELSE = at(P, "something else"), T_FA = at(P, "Their families at Fort Apache"), T_FLA = at(P, "sent to Florida"), T_NYT = at(P, "not yet true"),
  T_WKS = at(P, "The trains would not leave"), T_SOON = at(P, "But it soon would be"), T_KNOW = at(P, "no way of knowing"), T_NORES = at(P, "There was no reservation"),
  T_NIGHT = at(P, "That night"), T_FAMW = at(P, "the families weighed most");
const T_NEXT = at(Q, "The next day"), T_MILES = at(Q, "General Miles"), T_AMS = at(Q, "on the American side"), T_WEEK = at(Q, "For about a week"),
  T_LAW = at(Q, "Lawton's column"), T_CAMP = at(Q, "camping apart"), T_MEX = at(Q, "Mexican troops caught up"), T_BREATH = at(Q, "within a breath of a fight"),
  T_OFFI = at(Q, "Some American officers"), T_KILL = at(Q, "killing Geronimo"), T_GWP = at(Q, "Gatewood stood in their path"), T_SEPT = at(Q, "By early September"),
  T_GULCH = at(Q, "a long, dry gulch"), T_PEL = at(Q, "Peloncillo Mountains"), T_SKEL = at(Q, "called Skeleton Canyon"), T_ARG = at(Q, "argued over");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const SKEL = [1505, 619], BOWIE = [1373, 385];
camera([[0, 1485, 960, 1.8], [T_FA - 0.1, 1485, 955, 1.82], [T_FA + 2.6, 1430, 560, 1.0, "power2.inOut"], [T_SOON + 0.4, 1470, 600, 1.05, "sine.inOut"],
  [T_KNOW + 1.4, 1485, 950, 1.75, "power2.inOut"], [T_NIGHT, 1490, 960, 1.85, "sine.inOut"], [T_NEXT + 0.2, 1490, 960, 1.85],
  [T_MILES + 1.2, 1440, 640, 1.05, "power2.inOut"], [T_LAW, 1440, 700, 1.08], [T_CAMP + 1.0, 1440, 840, 1.3, "sine.inOut"], [T_BREATH + 1.0, 1460, 860, 1.4, "sine.inOut"],
  [T_GWP + 1.2, 1450, 790, 1.35, "sine.inOut"], [T_SEPT + 2.8, 1480, 680, 1.4, "sine.inOut"], [END, 1495, 650, 1.6, "sine.inOut"]]);
// helpers (shared by agent C's scenes)
const PULSE = (el, t, k = 1.2) => { const s0 = +gsap.getProperty(el, "scale") || 1; return tl.fromTo(el, { scale: s0 }, { scale: s0 * k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t); };
const BLK = (id) => B.units[id].el.querySelector(".blk");
const SMALL = (id, k = 0.74) => gsap.set(BLK(id), { scale: k });
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const MARK = (p, t, col = "#bc2528", tag = null, r = 7, tagSide = "r") => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div class="dot" style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div>
  ${tag ? `<div class="tg" style="position:absolute;${tagSide === "l" ? "right:14px" : "left:14px"};top:-34px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.88);padding:2px 9px;border-left:3px solid ${col}">${tag}</div>` : ""}</div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); if (t <= 0) gsap.set(el, { autoAlpha: 1 }); else tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); return el; };
const TAGAT = (el, t, until) => { const g = el.querySelector(".tg"); gsap.set(g, { autoAlpha: 0 }); tl.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); tl.to(g, { autoAlpha: 0, duration: 0.4 }, until); };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "none" }, t + (k - 1) * dur / (pts.length - 1)); };
const ROUTE_T = (pts, t, dur, until, col = "#2c57b7", w = 3.6) => { const p = document.createElementNS(NSs, "path"); p.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); p.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }).forEach(([k, v]) => p.setAttribute(k, v));
  OVL.appendChild(p); INKS.push(p); const L = p.getTotalLength(); gsap.set(p, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(p, { opacity: 0.75, duration: 0.2 }, t); tl.to(p, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "none" }, t); tl.to(p, { opacity: 0, duration: 0.8 }, until); return p; };
const RINGP = (p, t, r0 = 12, r1 = 30) => { const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); c.setAttribute("r", r0);
  Object.entries({ fill: "none", stroke: "#f3cf5a", "stroke-width": 2.2, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v));
  c.style.filter = "drop-shadow(0 0 3px rgba(255,212,90,.8))"; OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.9 }, duration: 0.35 }, t); tl.fromTo(c, { attr: { r: r0 } }, { attr: { r: r1 }, duration: 1.4, ease: "sine.out", immediateRender: false }, t);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.8 }, t + 1.2); return c; };
const DUST = { trail: false, dustSize: 16, dustOp: 0.3 };
const CARD = (txt, t, until, top = 820) => { const c = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", top, t, until);
  c.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return c; };
const NOTE = (kicker, line, t, until, top = 640, fs = 50) => { const el = scr0(`<div style="max-width:1400px;padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">${kicker}</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:${fs}px;color:#2a2014;margin-top:8px;letter-spacing:.01em;line-height:1.3">${line}</div></div>`, `left:0;right:0;top:${top}px;display:flex;justify-content:center;`);
  tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t - 0.05);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("tick", t); return el; };
// parts of a card / note that appear on their own words: el.querySelector(sel) hidden until t
const PART = (el, sel, t) => { const e = el.querySelector(sel); gsap.set(e, { autoAlpha: 0 }); tl.fromTo(e, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); return e; };
const CHTITLE = (n, name, until) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(40,33,26);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER ${n}</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">${name}</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
  slam(el, 0.02, { from: 1.6, shake: 4, until }); return el; };
const SEALP = (word, sub, t, until, css = "left:0;right:0;top:250px;", extra = "") => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">1886</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:30px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 18px;border:2px solid #efe6cc">${word}</div>
    ${sub ? `<div style="font-family:Oswald;font-weight:700;font-size:19px;letter-spacing:.24em;color:#efe6cc;background:rgba(27,25,20,.85);padding:2px 12px">${sub}</div>` : ""}${extra}</div>`, css + "display:flex;justify-content:center;");
  tl.fromTo(el, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("hit", t + 0.32); return el; };
const TAGP = (txt, p, t, until, col = "#bc2528", dx = 22, dy = -40) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:${dx}px;top:${dy}px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f4eedd;background:${col};padding:2px 9px">${txt}</div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); return el; };
const GLOWLINE = (pts, t, dur, until, col = "#f0cf6e", w = 3.6) => { const g = document.createElementNS(NSs, "path"); g.setAttribute("d", "M" + pts.map((q) => q.join(" ")).join(" L")); g.__w = w;
  Object.entries({ fill: "none", stroke: col, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0, "stroke-width": w }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = `drop-shadow(0 0 3px ${col})`; OVL.appendChild(g); INKS.push(g); const L = g.getTotalLength(); gsap.set(g, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(g, { opacity: 0.9, duration: 0.2 }, t); tl.to(g, { attr: { "stroke-dashoffset": 0 }, duration: dur, ease: "sine.inOut" }, t); tl.to(g, { opacity: 0, duration: 0.8 }, until); return g; };
const FIRE = (p, t, until) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#ffe7a0 0%,#ff9a3c 45%,rgba(255,120,40,0) 75%);filter:blur(.5px)"></div></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t);
  tl.fromTo(el.firstElementChild.firstElementChild, { scale: 0.85 }, { scale: 1.15, duration: 0.35, yoyo: true, repeat: Math.max(1, Math.round((until - t) / 0.35)), ease: "sine.inOut", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.6 }, until); return el; };
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const GREY = (id) => { BLK(id).style.filter = "grayscale(1) brightness(1.12)"; const g = B.units[id].el.querySelector(".tag"); if (g) g.style.background = "#6f6c66"; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("AUG. 1886");
BW.date("SEPT. 1886", T_SEPT + 0.3); SFX("tick", T_SEPT + 0.4);
const A2 = [{ name: "US Army", sub: "Gatewood + Lawton's column", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band", color: "#bc2528" }];
BW.legend(0, T_MEX - 0.1, A2); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_MEX + 0.8, END + 1, [...A2, { name: "Mexican troops", sub: "Sonora", color: "#8d8a82" }]);
// frame 0: the meeting by the river: Gatewood (banner up from frame 0: named in ch3-1) and the band; the light on them
const R0 = { r1: [1505, 975], r2: [1565, 985], r3: [1530, 1040] };
Object.entries(R0).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
const CFAM = [[1555, 1030], [1585, 1040], [1478, 1020]].map((p) => MARK(p, 0, "#bc2528", null, 6));
const GW0 = [1452, 930];
UNIT("gw", "allies", GW0, "cavalry", { ech: "" }); SMALL("gw");
BANNER("gatewood", "Charles Gatewood", "us", "gw", 0, { side: "nw", until: T_FA + 0.6 });
focus([1500, 965], 95, 0.2, T_FA + 0.4);
PULSE(BLK("gw"), T_ELSE + 0.1, 1.25);
// "Their families at Fort Apache": the camera north; family marks at the north edge + tag
const FAM = [[1310, 92], [1338, 108], [1366, 90], [1394, 110], [1322, 128], [1352, 134], [1384, 136], [1410, 94]].map((p, i) => MARK(p, T_FA + 0.7 + i * 0.07, "#bc2528", null, 7));
TAGP("&uarr; FORT APACHE, FARTHER NORTH", [1360, 150], T_FA + 1.0, T_KNOW + 0.6, "rgba(27,25,20,.9)", -150, 6);
// "had already been sent to Florida": a thin red arrow east off the map + label
arw({ pts: [[1440, 115], [1900, 120], [2400, 140], [2860, 150]], side: "rome", t: T_FLA + 0.1, dur: 1.4, width: AW(1.0, 9) });
PLACE_LABEL("to Florida", [2150, 132], T_FLA + 0.9, { size: 30, dy: -46, hold: 2.6 });
// "For most of them, that was not yet true": caption; the families pulse (still there)
B.caption("NOT YET TRUE", T_NYT + 0.05, T_WKS - 0.1);
tl.fromTo(FAM, { scale: 1 }, { scale: 1.4, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.04, immediateRender: false }, T_NYT + 0.2);
// "The trains would not leave for weeks yet": caption
B.caption("THE TRAINS: STILL WEEKS AWAY", T_WKS + 0.1, T_SOON - 0.1);
// "But it soon would be": a faint red arrow redraws east (what was coming)
arw({ pts: [[1440, 160], [1900, 170], [2400, 190], [2860, 200]], side: "rome", t: T_SOON + 0.1, dur: 1.6, width: AW(1.0, 6) });
FAM.forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.6 }, T_KNOW + 1.2));
// "the men in that camp had no way of knowing": the camera back on the camp, the light on it
focus([1520, 990], 95, T_KNOW + 1.0, T_NIGHT + 0.2);
// "There was no reservation left to go back to": an ink line from the camp north stops short and fades
inkTrace([[1500, 950], [1490, 880], [1482, 810]], T_NORES + 0.1, T_NORES + 2.6, 2.4);
// "That night they talked it over among themselves": night light; a camp fire; the boxes draw in round it
LIGHT("night", T_NIGHT + 0.1, 1.6, 0.55);
FIRE([1530, 1000], T_NIGHT + 0.5, T_NEXT + 0.4);
march("r1", [R0.r1, [1495, 985]], T_NIGHT + 0.6, 1.4, DUST); march("r2", [R0.r2, [1575, 990]], T_NIGHT + 0.7, 1.4, DUST); march("r3", [R0.r3, [1535, 1050]], T_NIGHT + 0.8, 1.4, DUST);
// "In the end, it was said, the families weighed most": the light on the camp; the family marks pulse
focus([1530, 1015], 70, T_FAMW - 0.3, T_NEXT + 0.6);
tl.fromTo(CFAM, { scale: 1 }, { scale: 1.45, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.08, immediateRender: false }, T_FAMW + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch3-5 "The next day": morning; "General Miles in person": his banner at Fort Bowie; "on the American side": the line glows
LIGHT("morning", T_NEXT + 0.1, 1.8, 0.4);
LIGHT("day", T_MILES + 2.5, 2.0);
UNIT("mil", "allies", [BOWIE[0] + 30, BOWIE[1] + 40], "cavalry", { ech: "", t: T_MILES - 0.2 });
BANNER("miles", "Nelson Miles", "us", "mil", T_MILES + 0.05, { side: "west", until: T_LAW + 3.0 });
GLOWLINE(LLYT([[31.3333, -111.0747], [31.3333, -108.2083], [31.7833, -108.2083], [31.7833, -106.5283]]), T_AMS + 0.05, 1.4, T_AMS + 3.2);
PLACE_LABEL("the American side", [1440, 726], T_AMS + 0.3, { size: 28 });
tl.to(B.units.mil.el, { autoAlpha: 0, duration: 0.6 }, T_LAW + 3.2);
// "For about a week the band rode north beside Lawton's column, still armed, camping apart": two columns ~130 px apart (never crossing)
const RP = [[1505, 980], [1492, 890], [1474, 800], [1470, 742], [1492, 684], [1512, 640]];
const BP = RP.map(([x, y]) => [x - 130, y]);
const SH = (pts, dy) => pts.map(([x, y]) => [x, y + dy]);
const LW = ["lw1", "lw2", "lw3"], RD = ["r1", "r2", "r3"];
UNIT("lw1", "allies", BP[0], "cavalry", { ech: "", t: T_LAW - 0.1 });
const TL1 = TAGP("CAPT. HENRY LAWTON", BP[0], T_LAW + 0.05, T_LAW + 3.4, "#2c57b7", -232, -14);
UNIT("lw2", "allies", SH(BP, 62)[0], "infantry", { ech: "", t: T_LAW + 0.05 });
UNIT("lw3", "allies", SH(BP, 124)[0], "infantry", { ech: "", t: T_LAW + 0.2 });
const TL3 = TAGP("APACHE SCOUTS", SH(BP, 124)[0], T_LAW + 0.4, T_LAW + 3.4, "#2c57b7", -178, -14);
SMALL("lw3");
// the band forms up in file (r2 leads), Gatewood rides at the rear of Lawton's column
const RPOS = { r2: 0, r1: 62, r3: 124 };
const RN = { r1: [1495, 985], r2: [1575, 990], r3: [1535, 1050] };
Object.entries(RPOS).forEach(([id, dy], i) => march(id, [RN[id], SH(RP, dy)[0]], T_WEEK - 0.6 + i * 0.1, 1.0, DUST));
march("gw", [GW0, SH(BP, 186)[0]], T_WEEK - 0.6, 1.0, DUST);
CFAM.forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.6 }, T_WEEK - 0.5));
const SEG = (pts, a, b) => pts.slice(a, b + 1);
// stage 1: to the first camp
const S1 = T_WEEK + 0.6, D1 = Math.max(1.2, T_CAMP - S1 - 0.2);
Object.entries(RPOS).forEach(([id, dy]) => march(id, SEG(SH(RP, dy), 0, 1), S1, D1, DUST));
LW.forEach((id, i) => march(id, SEG(SH(BP, 62 * i), 0, 1), S1 + 0.05, D1, DUST));
march("gw", SEG(SH(BP, 186), 0, 1), S1 + 0.1, D1, DUST);
MOVE(TL1, SEG(BP, 0, 1), S1 + 0.05, D1); MOVE(TL3, SEG(SH(BP, 124), 0, 1), S1 + 0.05, D1);
// "camping apart": two camp fires, one per column
FIRE([RP[1][0] + 34, RP[1][1] + 30], T_CAMP + 0.1, T_CAMP + 2.4); FIRE([BP[1][0] - 34, BP[1][1] + 30], T_CAMP + 0.2, T_CAMP + 2.4);
// stage 2: on north to the third camp, where the Mexican troops catch up
const S2 = T_CAMP + 1.2, D2 = Math.max(1.2, T_MEX - S2 - 0.3);
Object.entries(RPOS).forEach(([id, dy]) => march(id, SEG(SH(RP, dy), 1, 2), S2, D2, DUST));
LW.forEach((id, i) => march(id, SEG(SH(BP, 62 * i), 1, 2), S2 + 0.05, D2, DUST));
march("gw", SEG(SH(BP, 186), 1, 2), S2 + 0.1, D2, DUST);
// "At one point, Mexican troops caught up": grey boxes close behind the band from the south-east + tag; the rear red boxes turn to face them;
// the grey boxes halt (no fire)
const MX0 = { mx1: [1600, 1060], mx2: [1660, 1010], mx3: [1700, 1080] }, MX1 = { mx1: [1560, 1000], mx2: [1620, 960], mx3: [1650, 1030] };
Object.entries(MX0).forEach(([id, p], i) => { UNIT(id, "allies", p, i === 1 ? "cavalry" : "infantry", { ech: "", t: T_MEX + 0.05 + i * 0.12, ...(i === 0 ? { name: "MEXICAN TROOPS", nameAt: T_MEX + 0.15 } : {}) }); GREY(id); });
Object.keys(MX0).forEach((id, i) => march(id, [MX0[id], MX1[id]], T_MEX + 0.4 + i * 0.1, 2.0, DUST));
TAGOUT("mx1", T_MEX + 3.4);
march("r3", [SH(RP, 124)[2], [RP[2][0] + 30, RP[2][1] + 150]], T_MEX + 0.6, 1.2, DUST);
march("r1", [SH(RP, 62)[2], [RP[2][0] + 40, RP[2][1] + 82]], T_MEX + 0.7, 1.2, DUST);
// "the two sides came within a breath of a fight": the light between them; the boxes pulse
focus([1560, 940], 110, T_BREATH + 0.1, T_OFFI + 0.3);
["r1", "r3", "mx1", "mx2"].forEach((id, i) => PULSE(BLK(id), T_BREATH + 0.3 + i * 0.08, 1.2));
// the Mexican troops fall back and leave
Object.keys(MX1).forEach((id, i) => { march(id, [MX1[id], MX0[id]], T_OFFI + 0.2 + i * 0.1, 2.0, DUST); tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.7 }, T_OFFI + 1.8 + i * 0.1); });
march("r3", [[RP[2][0] + 30, RP[2][1] + 150], SH(RP, 124)[2]], T_OFFI + 0.4, 1.2, DUST);
march("r1", [[RP[2][0] + 40, RP[2][1] + 82], SH(RP, 62)[2]], T_OFFI + 0.5, 1.2, DUST);
// "Some American officers, it was said, talked openly about killing Geronimo": Lawton's boxes pulse; GERONIMO tag on the lead red box
LW.forEach((id, i) => PULSE(BLK(id), T_OFFI + 0.3 + i * 0.1, 1.15));
TAGP("GERONIMO", RP[2], T_KILL + 0.05, T_GWP + 0.2);
// "and Gatewood stood in their path": his box moves into the gap between the columns; his banner
march("gw", [SH(BP, 186)[2], [RP[2][0] - 65, RP[2][1] + 150], [RP[2][0] - 65, RP[2][1] - 70]], T_GWP - 0.6, 1.8, DUST);
BANNER("gatewood", "Charles Gatewood", "us", "gw", T_GWP + 0.1, { side: "up", until: T_SEPT + 0.6 });
// "By early September they had reached the meeting place": stage 3, everyone on to the canyon (Gatewood between, behind)
const S3 = T_GWP + 1.6, D3 = Math.max(2.0, T_SKEL - S3 - 0.2);
Object.entries(RPOS).forEach(([id, dy]) => march(id, SEG(SH(RP, dy), 2, 5), S3, D3, DUST));
LW.forEach((id, i) => march(id, SEG(SH(BP, 62 * i), 2, 5), S3 + 0.05, D3, DUST));
march("gw", [[RP[2][0] - 65, RP[2][1] - 70], [RP[3][0] - 65, RP[3][1] + 20], [RP[5][0] - 65, RP[5][1] + 150]], S3 + 0.1, D3, DUST);
// "a long, dry gulch in the Peloncillo Mountains of Arizona, called Skeleton Canyon": labels on their words
PLACE_LABEL("Peloncillo Mountains", [1650, 515], T_PEL + 0.05, { size: 26 });
PLACE_LABEL("Skeleton Canyon", [SKEL[0] + 40, SKEL[1] - 40], T_SKEL + 0.1, { size: 32, hold: 3.8 });
focus(SKEL, 80, T_GULCH, END + 1);
// "And what was said there would be argued over for the next twenty-seven years": a gold ring breathes on the canyon
RINGP(SKEL, T_ARG + 0.1, 14, 40);
if (GD.var.audit) LABEL_AUDIT([3, 9, 15, 21, 27, 33, 39, 45, 51, 57, 63], { show: true });
}
