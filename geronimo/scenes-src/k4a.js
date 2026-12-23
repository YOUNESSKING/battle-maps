// K4A (ch4-1), Battle 29 "Geronimo Was Never Caught", CHAPTER 4 SKELETON CANYON: Miles rides in on the evening of 3 September 1886; Geronimo comes
// to his camp and agrees to surrender; Naiche comes down from the hills the next day, the fourth, in heavy rain, and formally gives himself up;
// what Miles said is the dispute. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Weather: heavy rain on 4 Sept is sourced (FACT_NOTES_part1 F: SENATE; CHRONO): RAIN from "in heavy rain" (screen rain only: no skel weather
// assets are baked). Evening light at frame 0 (LIVING dusk), day + rain grade on "the next day".
// Build (from geronimo/): python3 kit/build_scene.py k4a skel ch4-1 ch4-1 --borrow
// Map `skel` (z12, 30.7 px/km). Map px: surrender bluff 1460,675 (the W mouth of the canyon), canyon point 1568,708; the canyon runs east into the
//   Peloncillo hills. Miles's camp at the mouth, Lawton's column beside it, the band up the canyon (schematic placements).
// FACTS: Miles arrived the evening of 3 Sept; Geronimo agreed; 4 Sept Naiche came in and formally surrendered; heavy rain. Plaque SEPT. 1886 at
//   frame 0, 3 SEPTEMBER 1886 on "third of September", 4 SEPTEMBER 1886 on "the fourth".
// Beats (voice pauses, scene s: 3.21-3.78, 6.47-7.07, 9.48-9.79, 10.41-10.73, 13.62-14.19, 15.75-16.20, 18.66-end 19.44):
//   frame 0: the title card CHAPTER 4 / SKELETON CANYON alone over the canyon (to the pause 3.21); Lawton's column at the mouth, the band up the
//   canyon, Miles's small escort riding in from the west, evening light; after the card: Miles's banner on the escort (named in the first words);
//   "Geronimo came to his camp": the lead red box rides down to the camp, tag GERONIMO; "agreed to surrender": both pulse, a gold ring;
//   "Naiche came down from the hills": a red box comes down from the north-east hills, tag NAICHE; "the next day, the fourth": plaque, day light;
//   "in heavy rain": rain; "formally gave himself up": it stops beside the camp, a gold ring; "No one disputes that much": the light on the camp;
//   "what Miles said to them": the light narrows on Miles's banner.
{
const P = "ch4-1";
const T_3 = at(P, "third of September"), T_GER = at(P, "Geronimo came to his camp"), T_AGREE = at(P, "agreed to surrender"), T_NAI = at(P, "Naiche came down"),
  T_NEXT = at(P, "the next day"), T_4 = at(P, "the fourth"), T_RAIN = at(P, "in heavy rain"), T_GAVE = at(P, "formally gave himself up"),
  T_NOONE = at(P, "No one disputes"), T_WHAT = at(P, "what Miles said");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "dusk", lightK: 0.35 });
camera([[0, 1490, 670, 1.95], [4.2, 1488, 672, 2.0], [T_GER + 0.4, 1480, 675, 2.1, "sine.inOut"], [T_NAI + 0.2, 1510, 660, 1.95, "sine.inOut"],
  [T_GAVE + 1.4, 1500, 670, 2.05, "sine.inOut"], [T_WHAT, 1460, 670, 2.15, "sine.inOut"], [END, 1450, 670, 2.2]]);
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
CHTITLE(4, "SKELETON CANYON", 4.05);
BW.dateNow("SEPT. 1886");
BW.date("3 SEPTEMBER 1886", Math.max(T_3 + 0.3, 4.2)); SFX("tick", Math.max(T_3 + 0.4, 4.3));
BW.date("4 SEPTEMBER 1886", T_4 + 0.3); SFX("tick", T_4 + 0.4);
LIGHT("day", T_NEXT + 0.1, 2.0);
RAIN(T_RAIN + 0.1, END + 1, 0.6);
BW.legend(4.4, END + 1, [{ name: "US Army", sub: "Miles + Lawton's column", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band", color: "#bc2528" }]);
// frame 0: Lawton's column at the mouth (west of the bluff), the band up the canyon; Miles's escort rides in from the west
const LW = { lw1: [1330, 610], lw2: [1318, 690], lw3: [1345, 765] };
Object.entries(LW).forEach(([id, p], i) => UNIT(id, "allies", p, i === 1 ? "infantry" : "cavalry", { ech: "" }));
const RB = { r1: [1560, 680], r2: [1625, 712], r3: [1600, 770] };
Object.entries(RB).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
const FAM = [[1660, 745], [1690, 728], [1650, 790]].map((p) => MARK(p, 0, "#bc2528", null, 6));
const MIL = [1400, 660];
UNIT("mil", "allies", [1000, 650], "cavalry", { ech: "" });
march("mil", [[1000, 650], [1200, 655], MIL], 0.6, 3.4, DUST);
BANNER("miles", "Nelson Miles", "us", "mil", 4.25, { side: "nw" });
SFX("hit", 4.3);
// "Geronimo came to his camp": the lead red box rides down the canyon to the camp (stops short), tag GERONIMO
march("r1", [RB.r1, [1520, 690], [1470, 676]], T_GER + 0.1, 1.8, DUST);
TAGP("GERONIMO", [1470, 676], T_GER + 0.4, T_GER + 3.6);
// "and agreed to surrender": both pulse; a gold ring between them
PULSE(BLK("r1"), T_AGREE + 0.1, 1.25); PULSE(BLK("mil"), T_AGREE + 0.2, 1.25);
RINGP([1435, 668], T_AGREE + 0.2, 12, 32);
// "Naiche came down from the hills the next day": a red box comes down from the north-east hills, tag NAICHE
UNIT("nai", "british", [1740, 560], "cavalry", { ech: "", t: T_NAI - 0.1 }); SMALL("nai");
TAGP("NAICHE", [1740, 560], T_NAI + 0.05, T_NAI + 2.4);
march("nai", [[1740, 560], [1680, 610], [1610, 650], [1545, 650]], T_NAI + 0.6, (T_GAVE + 0.3) - (T_NAI + 0.6), DUST);
// "and formally gave himself up": he stops by the camp; a gold ring; the band comes down behind him
RINGP([1545, 650], T_GAVE + 0.4, 12, 32);
PULSE(BLK("nai"), T_GAVE + 0.4, 1.25);
march("r2", [RB.r2, [1590, 700]], T_GAVE + 0.2, 1.4, DUST); march("r3", [RB.r3, [1570, 740]], T_GAVE + 0.3, 1.4, DUST);
// "No one disputes that much": the light on the camp; "What people dispute is what Miles said to them": the light narrows on Miles
focus([1480, 672], 110, T_NOONE, T_WHAT + 0.1);
focus(MIL, 55, T_WHAT + 0.2, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17], { show: true });
}
