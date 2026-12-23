// K4C (ch4-4), Battle 29 "Geronimo Was Never Caught", CHAPTER 4: the ride from Skeleton Canyon to Fort Bowie (65 miles); three men and three women
// slip away on the way; at the fort Geronimo is said to have told Miles "This is the fourth time I have surrendered" (Miles: the last time); on
// the afternoon of 8 September 1886, at Bowie Station, the prisoners are put aboard a train. Style W borrow look (LOCK v2 = r22), content only.
// No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k4c border ch4-4 ch4-4 --borrow
// Map `border` (z9). Map px: Skeleton Canyon surrender site 1505,619, Fort Bowie 1373,385, Bowie Station 1353,310; the Southern Pacific east (c3's
//   points) 1353,310 / 1640,296 / 1736,372 / Deming 1984,332 / 2320,430 / El Paso 2446,551. The ride is drawn as one column in two lanes
//   (schematic: Miles went ahead on 5 Sept, Lawton brought the rest on 8 Sept, FACT_NOTES_part1 F); the six who slipped away go off to the east
//   (where they went is not drawn as a fact).
// FACTS (FACT_NOTES_part1 F + quotes): Bowie 65 miles; 3 men + 3 women slipped away the night before Fort Bowie; "This is the fourth time I have
//   surrendered" (Utley / Fort Bowie handbook, "is said"); train 8 Sept 2:55 pm from Bowie Station. Plaque SEPT. 1886, 8 SEPTEMBER 1886 on
//   "eighth of September". No "Auld Lang Syne" (fact-check).
// Beats (voice pauses, scene s: 1.36-1.91, 4.54-5.15, 5.71-6.14, 8.44-8.86, 11.09-11.53, 15.34-16.13, 19.46-19.87, 21.72-end 22.56):
//   frame 0: the column (Miles's box, the band's small boxes, Lawton's boxes) setting out from Skeleton Canyon; "Fort Bowie": label, the column
//   rides north-west (steady, blue and red routes in two lanes); "Three men and three women slipped away": six small red marks break off east and
//   fade + caption; "At the fort": the column arrives; "told Miles": his banner; "this is the fourth time": the parchment note (Geronimo's words,
//   "it is said"); "Miles answered": the banner pulses; "eighth of September": plaque; "Bowie Station": label on the railroad, the band's boxes
//   ride to it; "aboard a train": a train mark + tag TRAIN at the station, the red boxes fade into it, it pulls out east along the rail (ink trace).
{
const P = "ch4-4";
const T_BOW = at(P, "Fort Bowie"), T_SLIP = at(P, "Three men and three women"), T_FORT = at(P, "At the fort"), T_TOLD = at(P, "told Miles"),
  T_4TH = at(P, "this is the fourth time"), T_ANS = at(P, "And Miles answered"), T_LAST = at(P, "the last time"), T_8 = at(P, "eighth of September"),
  T_STN = at(P, "at Bowie Station"), T_TRAIN = at(P, "aboard a train");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const SKEL = [1505, 619], BOWIE = [1373, 385], STN = [1353, 310];
camera([[0, 1450, 540, 1.35], [T_BOW, 1448, 535, 1.36], [T_FORT + 0.6, 1400, 440, 1.5, "sine.inOut"], [T_8, 1395, 420, 1.5], [T_TRAIN + 0.2, 1450, 380, 1.4, "sine.inOut"],
  [END, 1520, 370, 1.35, "sine.inOut"]]);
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
BW.dateNow("SEPT. 1886");
BW.date("8 SEPTEMBER 1886", T_8 + 0.3); SFX("tick", T_8 + 0.4);
BW.legend(0, END + 1, [{ name: "US Army", sub: "Miles + Lawton's column", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// the column: two lanes ~90 px apart (blue west, red east), units 1.0 s apart in each lane; each ends at its own place round the fort
const BASE = [[1505, 619], [1480, 540], [1440, 470], [1400, 425]], BK = [0.5, 0.85];
const LANE = (dx, dy) => BASE.map(([x, y]) => [x + dx, y + dy]);
const BL = LANE(-38, 22), RL = LANE(38, -22);
const COL = [["mil", "allies", "cavalry", BL, 0, [1330, 400]], ["lw1", "allies", "cavalry", BL, 1, [1290, 450]], ["lw2", "allies", "infantry", BL, 2, [1318, 505]],
  ["r1", "british", "cavalry", RL, 0, [1430, 395]], ["r2", "british", "cavalry", RL, 1, [1450, 450]], ["r3", "british", "cavalry", RL, 2, [1420, 500]]];
const RIDE0 = 0.3, RIDE = (T_FORT + 0.4) - RIDE0;
COL.forEach(([id, side, type, lane, k, end]) => { const s = [lane[0][0] + BK[0] * 62 * k, lane[0][1] + BK[1] * 62 * k];
  UNIT(id, side, s, type, { ech: "" }); if (side === "british") SMALL(id);
  const off = (q) => [q[0] + BK[0] * 62 * k, q[1] + BK[1] * 62 * k];
  march(id, [s, off(lane[1]), off(lane[2]), end], RIDE0, RIDE, DUST); });
ROUTE_T(BL, RIDE0 + 0.2, RIDE - 1.0, T_8, "#2c57b7", 3.0); ROUTE_T(RL, RIDE0 + 0.2, RIDE - 1.0, T_8, "#bc2528", 3.0);
PLACE_LABEL("Fort Bowie", [BOWIE[0] + 10, BOWIE[1] - 30], T_BOW + 0.05, { size: 28 });
// "Three men and three women slipped away on the way": six small red marks break off east and fade
const SL = [[1520, 520], [1538, 538], [1556, 522], [1532, 556], [1552, 560], [1570, 540]].map((p, i) => MARK(p, T_SLIP + 0.05 + i * 0.06, "#bc2528", null, 6));
SL.forEach((m, i) => { MOVE(m, [null, [1640 + (i % 3) * 18, 470 + Math.floor(i / 3) * 22]], T_SLIP + 0.6, 2.2); tl.to(m, { autoAlpha: 0, duration: 0.7 }, T_SLIP + 2.4 + i * 0.05); });
B.caption("3 MEN AND 3 WOMEN SLIPPED AWAY", T_SLIP + 0.3, T_FORT - 0.1);
// "Geronimo is said to have told Miles": his banner on his box at the fort; "this is the fourth time I have surrendered": the parchment note
BANNER("miles", "Nelson Miles", "us", "mil", T_TOLD + 0.05, { side: "nw", until: T_STN + 0.2 });
SFX("hit", T_TOLD + 0.1);
TAGP("GERONIMO", [1430, 395], T_FORT + 0.3, T_4TH - 0.2);
NOTE("GERONIMO &middot; AT FORT BOWIE, IT IS SAID", "&ldquo;This is the fourth time I have surrendered.&rdquo;", T_4TH + 0.05, T_LAST - 0.15, 700);
B.caption("MILES: THE LAST TIME HE WOULD EVER HAVE TO", T_LAST + 0.05, T_8 - 0.2);
// "And Miles answered that he thought it was the last time": the box pulses, the light on the two
focus([1380, 400], 80, T_ANS + 0.1, T_8);
PULSE(BLK("mil"), T_LAST + 0.1, 1.25);
// "at Bowie Station": label on the railroad; the band's boxes ride up to it with their guards
PLACE_LABEL("Bowie Station", [STN[0] - 10, STN[1] - 30], T_STN + 0.05, { size: 28 });
// "the prisoners were put aboard a train": the train mark + tag at the station; the red boxes ride to it and fade in; it pulls out east
UNIT("trn", "british", [STN[0] + 30, STN[1] - 4], "supply", { ech: "", t: T_STN + 0.1, name: "TRAIN", nameAt: T_TRAIN + 0.05 });
[["r1", [1430, 395]], ["r2", [1450, 450]], ["r3", [1420, 500]]].forEach(([id, p], i) => { march(id, [p, [STN[0] + 60 + i * 30, STN[1] + 30]], T_STN + 0.2 + i * 0.15, 1.6, DUST);
  tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.5 }, T_STN + 1.9 + i * 0.15); });
const RAIL = LLYT([[32.32, -109.49], [32.35, -108.709], [32.269, -107.758]]); RAIL[0] = [RAIL[0][0] + 30, RAIL[0][1] - 4];   // = c3 / GEO sp_railroad straight runs
inkTrace(RAIL, T_TRAIN + 0.1, END + 1, 2.6);
march("trn", RAIL, T_TRAIN + 0.4, 6.0, { trail: false, dust: false });
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 22], { show: true });
}
