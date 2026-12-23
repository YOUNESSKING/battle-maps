// K5B (ch5-2), Battle 29 "Geronimo Was Never Caught", CHAPTER 5: Fort Pickens as a tourist attraction: Pensacola's citizens asked for him; the local
// paper called him an attraction; from February 1887 tourists bought a pass and took a boat out to the fort; one day as many as 459 came; the men
// cleared weeds, planted grass, stacked cannonballs and sold autographs and handiwork to the visitors. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k5b gulf ch5-2 ch5-2 --borrow
// Map `gulf` (z9, 3.81 px/km). Map px: Pensacola 1598,950 (painted town: marks >= 20 px off), Fort Pickens 1572,989 (the west tip of Santa Rosa
//   Island), Fort Barrancas 1569,980 (mainland: the guards' box); the bay channel between the town and the island ~1590-1610 x 960-985.
// FACTS (FACT_NOTES_part2 H): citizens petitioned for Geronimo as an attraction; tourists admitted from Feb 1887 (pass + boat); 459 visitors in one
//   day; seven-hour work days clearing weeds, planting grass, stacking cannonballs; sold autographs / handiwork. Plaque OCT. 1886 (frame 0),
//   FEB. 1887 on "From February eighteen eighty-seven". The local paper's word on the card = "attraction" only (as spoken, in quotes).
// Beats (voice pauses, scene s: 2.23-2.85, 7.25-7.65, 8.23-8.97, 10.72-11.10, 13.74-14.44, 15.07-15.45, 18.81-19.53, 20.89-21.23, 23.49-23.83,
//   26.81-end 27.48):
//   frame 0: Pensacola Bay close; the men (small red marks) at Fort Pickens, the guards' box at Barrancas; "citizens of Pensacola": label, pale
//   marks in the town pulse; "an attraction": the parchment note THE LOCAL PAPER "an attraction"; "and it was right": a gold ring on the fort;
//   "From February eighteen eighty-seven": plaque; "buy a pass": a tag PASS + BOAT TRIP at the town's landing; "take a boat out to the fort":
//   boats cross the bay (steady), Fort Pickens label; "four hundred and fifty-nine": card 459 VISITORS IN ONE DAY + more boats, pale marks crowd
//   the island; "cleared weeds" / "planted grass" / "stacked cannonballs": the red marks move round the fort, one beat each; "sold their
//   autographs": pale and red marks meet and pulse.
{
const P = "ch5-2";
const T_CIT = at(P, "The citizens of Pensacola"), T_ATTR = at(P, "an attraction"), T_RIGHT = at(P, "and it was right"), T_FEB = at(P, "From February"),
  T_PASS = at(P, "buy a pass"), T_BOAT = at(P, "take a boat out to the fort"), T_459 = at(P, "four hundred and fifty-nine"), T_WEED = at(P, "cleared weeds"),
  T_GRASS = at(P, "planted grass"), T_BALLS = at(P, "stacked cannonballs"), T_SOLD = at(P, "sold their autographs");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const PEN = [1598, 950], FP = [1572, 989], LAND = [1612, 962];
camera([[0, 1592, 972, 4.0], [T_CIT, 1594, 970, 4.05], [T_FEB, 1592, 974, 4.15, "sine.inOut"], [T_459 + 0.4, 1592, 980, 4.4, "sine.inOut"], [T_WEED + 0.4, 1590, 984, 5.0, "sine.inOut"],
  [END, 1590, 984, 5.1]]);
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
BW.dateNow("OCT. 1886");
BW.date("FEB. 1887", T_FEB + 0.3); SFX("tick", T_FEB + 0.4);
BW.legend(0, T_ATTR - 0.1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the men at Fort Pickens", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_RIGHT + 1.0, END + 1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the men at Fort Pickens", color: "#bc2528" }]);
// frame 0: the men at the fort (small red marks), the guards across the channel
const M0 = [[1574, 989], [1580, 991], [1586, 992], [1592, 992]], MEN = M0.map((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("gd", "allies", [1602, 986], "infantry", { ech: "" }); SMALL("gd", 0.55);
// "The citizens of Pensacola had asked for him": label; pale marks in the town pulse
PLACE_LABEL("Pensacola", [PEN[0], PEN[1] - 8], T_CIT + 0.3, { size: 26 });
const CIT = [[1618, 944], [1622, 954], [1614, 960], [1626, 948]].map((p, i) => MARK(p, T_CIT + 0.4 + i * 0.07, "#e9e3d3", null, 4));
tl.fromTo(CIT, { scale: 1 }, { scale: 1.5, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.06, immediateRender: false }, T_CIT + 1.2);
// "Geronimo would be an attraction": the parchment note (the paper's word)
NOTE("THE LOCAL PAPER", "&ldquo;an attraction&rdquo;", T_ATTR + 0.05, T_RIGHT + 0.6, 700);
// "and it was right": a gold ring on the fort
RINGP(FP, T_RIGHT + 0.2, 6, 20);
// "tourists could buy a pass": a tag at the town's landing
TAGP("PASS + BOAT TRIP", LAND, T_PASS + 0.05, T_PASS + 3.0, "rgba(27,25,20,.9)", 14, -6);
// "and take a boat out to the fort": boats cross the bay (steady); Fort Pickens label
const CROSS = (t, k) => BOAT([[LAND[0] - 4 + k * 3, LAND[1] + 2], [1600, 970], [1590, 980], [1584, 987]], t, 2.6, { until: t + 3.2, px: 10 });
[0, 0.9, 1.8].forEach((d, k) => CROSS(T_BOAT + 0.1 + d, k));
PLACE_LABEL("Fort Pickens", [FP[0] - 10, FP[1] - 6], T_BOAT + 1.0, { size: 26 });
// "as many as four hundred and fifty-nine people came out to see him": card + more boats; pale marks crowd the island
CARD("459 VISITORS IN ONE DAY", T_459 + 0.05, T_459 + 3.4);
[0.2, 0.7, 1.2, 1.7].forEach((d, k) => CROSS(T_459 + d, k));
const VIS = [[1606, 989], [1610, 988], [1614, 987], [1608, 991], [1612, 990], [1616, 988], [1620, 986]].map((p, i) => MARK(p, T_459 + 2.6 + i * 0.12, "#e9e3d3", null, 3.5));
// "The men cleared weeds, planted grass and stacked cannonballs": the red marks move round the fort, one beat each
MEN.forEach((m, i) => MOVE(m, [null, [M0[i][0] + (i % 2 ? 5 : -4), M0[i][1] + (i < 2 ? -2 : 2)]], T_WEED + 0.1 + i * 0.05, 0.8));
MEN.forEach((m, i) => MOVE(m, [null, [M0[i][0] + (i % 2 ? -3 : 4), M0[i][1] + 1]], T_GRASS + 0.1 + i * 0.05, 0.8));
MEN.forEach((m, i) => MOVE(m, [null, [1578 + i * 4, 991]], T_BALLS + 0.1 + i * 0.05, 0.8));
// "and sold their autographs and handiwork to the visitors": the pale marks come to the men; both pulse
VIS.slice(0, 4).forEach((m, i) => MOVE(m, [null, [1592 + i * 4, 990 + (i % 2) * 2]], T_SOLD + 0.1 + i * 0.08, 1.0));
tl.fromTo([...MEN.map((m) => m.querySelector(".dot")), ...VIS.slice(0, 4).map((m) => m.querySelector(".dot"))], { scale: 1 }, { scale: 1.45, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.05, immediateRender: false }, T_SOLD + 1.2);
focus([1592, 990], 30, T_SOLD + 0.2, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26], { show: true });
}
