// K7D (ch7-6), Battle 29 "Geronimo Was Never Caught", CHAPTER 7: autumn 1905 he begins his life story with S. M. Barrett, Asa Daklugie translating;
// published in 1906, dedicated to Roosevelt; in its last pages he asks again: "It is my land, my home, my fathers' land, to which I now ask to be
// allowed to return. I want to spend my last days there, and be buried among those mountains." He would have just three more winters (teaser).
// Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k7d sill ch7-6 ch7-6 --borrow
// Map `sill` (z12). Map px: Geronimo's village 1717,757 (LOW), the Apache villages 1644,740 (LOW), Mount Scott 1202,645, the Wichita Mountains
//   771,598 (LOW). The villages = k7b's schematic marks. "Those mountains" in his words are his homeland's: the faint line runs west off the map
//   (toward Arizona, k7a's motif); the evening light on the Wichitas at the end is the plan's teaser light, not his mountains.
// ARCHIVE: archive_inserts.json covers the map with the Barrett photo from "to a local school superintendent" to "translating." (~2.0-7.1 s):
//   no key beat in that window.
// FACTS (FACT_NOTES_part2 M; FACTCHECK_A): Barrett, Daklugie interpreting, 1905-06; published 1906, dedicated to Theodore Roosevelt; the words are
//   the spoken quote from the book's last chapter. Plaque 1905 at frame 0 (k7c's year; "That autumn"), 1906 on "nineteen oh six".
// Beats (voice pauses, scene s: 4.96-5.31, 7.12-7.78, 9.51-9.80, 11.52-12.18, 14.20-14.77, 17.89-18.20, 20.42-21.11, 24.70-25.17, 27.00-end 28.47):
//   frame 0: the villages (k7b), tag GERONIMO on his, the soft light; (Barrett photo); "published in nineteen oh six": plaque + the wax seal
//   GERONIMO'S STORY OF HIS LIFE · 1906; "dedicated it to Roosevelt": its third line; "he asked again": the camera eases west; "It is my land":
//   the parchment note, each part on its words; "to which I now ask to be allowed to return": a faint red line runs west from his village off the
//   map edge; "I want to spend my last days there": the second note; "three more winters": the evening light falls, caption.
{
const P = "ch7-6";
const T_AUT = at(P, "That autumn"), T_PUB = at(P, "It was published"), T_1906 = at(P, "nineteen oh six"), T_DED = at(P, "dedicated it to Roosevelt"),
  T_ASKED = at(P, "he asked again"), T_LAND = at(P, "It is my land"), T_HOME = at(P, "my home, my fathers' land"), T_RET = at(P, "to which I now ask"),
  T_LAST = at(P, "I want to spend my last days"), T_BUR = at(P, "and be buried"), T_WIN = at(P, "He would have just three more winters");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const GV = [1717, 757];
camera([[0, 1700, 790, 2.2], [T_PUB, 1702, 788, 2.25], [T_ASKED + 0.2, 1700, 790, 2.25], [T_LAND + 2.0, 1560, 760, 1.6, "sine.inOut"], [T_LAST, 1520, 760, 1.5, "sine.inOut"],
  [T_WIN + 0.2, 1400, 740, 1.25, "sine.inOut"], [END, 1380, 735, 1.22]]);
// helpers (agent C's shared set)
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
const CHTITLE = (n, name, until, fs = 96) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER ${n}</div><div style="font-size:${fs}px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">${name}</div></div>`,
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
// the wax seal with its year (SEALP draws 1886; this one takes the year)
const SEALY = (word, sub, yr, t, until, css, extra = "") => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">${yr}</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:30px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 18px;border:2px solid #efe6cc">${word}</div>
    ${sub ? `<div style="font-family:Oswald;font-weight:700;font-size:19px;letter-spacing:.24em;color:#efe6cc;background:rgba(27,25,20,.85);padding:2px 12px">${sub}</div>` : ""}${extra}</div>`, css + "display:flex;justify-content:center;");
  tl.fromTo(el, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("hit", t + 0.32); return el; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1905");
BW.date("1906", T_1906 + 0.2); SFX("tick", T_1906 + 0.3);
BW.legend(0, END + 1, [{ name: "US Army", sub: "the post", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners' villages", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// frame 0: the villages as k7b left them, his tag, the soft light
const VIL = [[1600, 560], [1660, 640], GV, [1630, 820], [1760, 880], [1840, 700], [1980, 620], [2060, 780], [2000, 940], [1480, 830], [1380, 740], [1780, 1030]];
VIL.forEach((p) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="26" height="24" viewBox="-13 -14 26 24" style="position:absolute;left:-13px;top:-14px;overflow:visible;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55))">
    <path d="M-10 8 L-10 -2 L0 -11 L10 -2 L10 8 Z" fill="#bc2528" stroke="#f2ecdc" stroke-width="2" stroke-linejoin="round"/></svg></div>`, p[0], p[1], {})); gsap.set(el, { autoAlpha: 1, opacity: 1 }); });
UNIT("g1", "allies", [1500, 1000], "infantry", { ech: "" }); SMALL("g1", 0.7);
const GT = TAGP("GERONIMO", GV, 0, END + 1, "#bc2528", 18, -46); gsap.set(GT, { autoAlpha: 1 });
focus(GV, 50, 0.1, T_AUT + 2.0);
// "It was published in nineteen oh six, and he dedicated it to Roosevelt": the wax seal, its last line on its words
{ const S = SEALY("GERONIMO'S STORY OF HIS LIFE", "", "1906", T_PUB + 0.1, T_ASKED - 0.1, "left:0;right:0;top:250px;",
    `<div class="ded" style="font-family:Oswald;font-weight:700;font-size:19px;letter-spacing:.24em;color:#efe6cc;background:rgba(27,25,20,.85);padding:2px 12px">DEDICATED TO THEODORE ROOSEVELT</div>`);
  PART(S, ".ded", T_DED + 0.05); }
// "It is my land, he said, my home, my fathers' land, to which I now ask to be allowed to return": the note, each part on its words
{ const N = NOTE("GERONIMO, 1906", `<span class="a">&ldquo;It is my land,</span><span class="b"> my home, my fathers' land,</span><span class="c"> to which I now ask to be allowed to return.&rdquo;</span>`, T_LAND + 0.05, T_LAST - 0.15, 760, 42);
  PART(N, ".b", T_HOME + 0.05); PART(N, ".c", T_RET + 0.05); }
// a faint red line runs west from his village off the map edge (toward his own country; it never arrives on this map)
ROUTE_T([[GV[0] - 14, GV[1]], [1400, 700], [1000, 640], [500, 620], [0, 600]], T_RET + 0.2, 3.6, END + 1, "#bc2528", 2.2);
// "I want to spend my last days there, and be buried among those mountains": the second note
{ const N = NOTE("GERONIMO, 1906", `<span class="a">&ldquo;I want to spend my last days there,</span><span class="b"> and be buried among those mountains.&rdquo;</span>`, T_LAST + 0.05, T_WIN - 0.1, 760, 42);
  PART(N, ".b", T_BUR + 0.05); }
// "He would have just three more winters": the evening light falls over the Wichita Mountains, caption
LIGHT("dusk", T_WIN + 0.1, 2.4, 0.45);
B.caption("THREE MORE WINTERS", T_WIN + 0.3, END + 1);
if (GD.var.audit) LABEL_AUDIT([1, 8, 10, 13, 16, 19, 22, 25, 28], { show: true });
}
