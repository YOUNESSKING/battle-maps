// K7A (ch7-1), Battle 29 "Geronimo Was Never Caught", CHAPTER 7 THE MOST FAMOUS PRISONER IN AMERICA: the second subscribe ask ("If you've come this
// far" = their whole route so far, traced in faint red); October 1894: 296 Chiricahua come off the train and the wagons at Fort Sill, Oklahoma
// Territory; Arizona still closed to them, its leaders would not have them back. Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k7a usa ch7-1 ch7-1 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: Skeleton Canyon 848,968, Bowie Station 827,929, San Antonio 1327,1083, Pensacola 1841,1030, St. Augustine
//   2109,1058, Mount Vernon Barracks 1805,995, Mobile 1803,1016 (painted town), Fort Sill 1332,802. The 1894 train by LLYT (Mobile, New Orleans,
//   Shreveport, Dallas, Fort Worth, Rush Springs: schematic), wagons Rush Springs -> Fort Sill.
// FACTS (FACT_NOTES_part2 L): left Mount Vernon 2 Oct 1894, train via Fort Worth to Rush Springs, wagons to Fort Sill, arrived early October;
//   296 people. Plaque 1894 at frame 0 (spoken in ch6-6), OCT. 1894 on "in October eighteen ninety-four" (no day spoken).
// Beats (voice pauses of the r1 audio, add 0.9 s after the retime; scene s: 2.55-3.08, 6.57-7.10, 10.30-10.84, 13.17-13.54, 18.36-18.68, 20.33-20.98, 22.79-23.25, 25.00-end 25.68):
//   frame 0: the title card CHAPTER 7 / THE MOST FAMOUS PRISONER IN AMERICA alone over the South (0.9 s chapter silence + the first sentence, to 3.45 s; panel rgb(40,33,26)); the prisoners at Mount Vernon;
//   "If you've come this far": their route since Skeleton Canyon traced in faint red (west to east); "A subscribe": the locked subscribe overlay
//   (k2a pattern); "in October eighteen ninety-four": plaque; the train leaves Mount Vernon west (sepia ink, steady); "two hundred and ninety-six":
//   card 296 PEOPLE; "the wagons": the last leg from Rush Springs, tag WAGONS; "Fort Sill": label + gold ring; "Oklahoma Territory": label;
//   "Arizona": label + a faint line on west toward it that stops short at a bar; "would not have them back": the bar pulses, caption.
{
const P = "ch7-1";
const T_FAR = at(P, "If you've come this far"), T_SUBS = at(P, "A subscribe is what"), T_NOW = at(P, "Now, in October"), T_OCT = at(P, "in October eighteen ninety-four"),
  T_296 = at(P, "two hundred and ninety-six"), T_WAG = at(P, "the wagons"), T_FS = at(P, "at Fort Sill"), T_OK = at(P, "Oklahoma Territory"),
  T_AZ = at(P, "Arizona was still closed"), T_CLOSED = at(P, "still closed to them"), T_BACK = at(P, "would not have them back");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const MV = [1805, 995], FS = [1332, 802];
camera([[0, 1500, 900, 1.05], [T_FAR, 1500, 900, 1.05], [T_SUBS, 1480, 905, 1.0, "sine.inOut"], [T_NOW, 1480, 905, 1.0], [T_296 + 0.6, 1560, 900, 1.25, "sine.inOut"],
  [T_FS + 0.6, 1440, 860, 1.4, "sine.inOut"], [T_AZ + 0.2, 1440, 860, 1.4], [T_AZ + 1.8, 1140, 880, 1.25, "sine.inOut"], [END, 1130, 880, 1.25]]);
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
const CHTITLE = (n, name, until, fs = 96) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(40,33,26);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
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
// ---------------------------------------------------------------------------------------------------------------------------------
CHTITLE(7, "THE MOST FAMOUS PRISONER IN AMERICA", 3.45, 72);   // r1: held >= 3 s
BW.dateNow("1894");
BW.date("OCT. 1894", T_OCT + 0.3); SFX("tick", T_OCT + 0.4);
BW.legend(T_NOW + 0.2, END + 1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners", color: "#bc2528" }]);
// frame 0: the prisoners at Mount Vernon (marks north of Mobile) + the guard box
const M0 = [[1790, 978], [1804, 972], [1818, 978], [1796, 990], [1812, 990], [1826, 986]];
const PV = M0.map((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("gd", "allies", [1858, 960], "infantry", { ech: "" }); SMALL("gd", 0.62);
// "If you've come this far": their route since 1886, faint red (Skeleton Canyon -> Bowie Station -> San Antonio -> Pensacola + St. Augustine -> Mount Vernon)
const PAST = [[848, 968], [827, 929], ...LLYT([[31.8, -106.4], [30.3, -101.0]]), [1327, 1083], ...LLYT([[29.76, -95.37], [29.95, -90.07]]), [1841, 1030], ...LLYT([[30.44, -84.28]]), [2109, 1058]];
const PST = ROUTE_T(PAST, T_FAR + 0.05, 3.2, T_SUBS + 2.6, "#bc2528", 2.2);
ROUTE_T([[2109, 1058], ...LLYT([[30.44, -84.28]]), [1841, 1030], [MV[0] + 6, MV[1] - 4]], T_FAR + 3.0, 1.0, T_SUBS + 2.6, "#bc2528", 2.2);
// "A subscribe is what pays for the next stack of reports": the locked subscribe overlay
{ const t = T_SUBS - 0.35; BW.O.engage.subscribe(t, T_NOW - 0.1); [1.28, 1.6, 1.85].forEach((d) => SFX("tick", t + d)); }
// "Now, in October eighteen ninety-four": the train leaves Mount Vernon west (sepia ink, steady), the wagons from Rush Springs
const RAIL = [[MV[0] - 10, MV[1] - 4], ...LLYT([[30.69, -88.6], [29.95, -90.07], [32.5, -93.75], [32.78, -96.8], [32.75, -97.33], [34.78, -97.96]])];
const RS = RAIL[RAIL.length - 1];
UNIT("trn", "british", RAIL[0], "supply", { ech: "", t: T_NOW + 0.05 }); SMALL("trn", 0.8);
PV.forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.4 }, T_NOW + 0.3));
tl.to(B.units.gd.el, { autoAlpha: 0, duration: 0.6 }, T_NOW + 0.6);
TAGP("TRAIN", RAIL[0], T_NOW + 0.3, T_NOW + 3.0, "rgba(27,25,20,.9)", 16, 8);
const TR0 = T_NOW + 0.5, TRD = (T_WAG + 0.1) - TR0;
march("trn", RAIL, TR0, TRD, { trail: false, dust: false });
ROUTE_T(RAIL, TR0, TRD, END + 1, "#463a1e", 2.6);
CARD("296 PEOPLE", T_296 + 0.05, T_296 + 3.2);
const WAG = [RS, [FS[0] + 14, FS[1] + 4]];
TAGP("WAGONS", RS, T_WAG + 0.05, T_WAG + 2.8, "rgba(27,25,20,.9)", 14, 6);
march("trn", WAG, T_WAG + 0.3, (T_FS + 0.4) - (T_WAG + 0.3), { trail: false, dust: false });
ROUTE_T(WAG, T_WAG + 0.3, (T_FS + 0.4) - (T_WAG + 0.3), END + 1, "#463a1e", 2.0);
// "at Fort Sill, in Oklahoma Territory": label + gold ring, the territory name
PLACE_LABEL("Fort Sill", [FS[0] - 20, FS[1] - 14], T_FS + 0.1, { size: 28 });
RINGP([FS[0] + 10, FS[1] + 4], T_FS + 0.4, 8, 26);
PLACE_LABEL("Oklahoma Territory", [FS[0] + 40, FS[1] - 110], T_OK + 0.05, { size: 32 });
// "Arizona was still closed to them. Its leaders would not have them back": a faint line on west that stops short at a bar
PLACE_LABEL("Arizona", [790, 880], T_AZ + 0.1, { size: 32 });
const AZL = ROUTE_T([[FS[0] - 14, FS[1] + 4], [1150, 830], [1000, 860]], T_AZ + 0.3, 1.6, END + 1, "#bc2528", 2.2);
const BAR = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-3px;top:-20px;width:6px;height:40px;background:#2a2014;box-shadow:0 0 0 2px rgba(242,236,220,.8)"></div></div>`, 990, 862, {}));
gsap.set(BAR, { autoAlpha: 0 }); tl.fromTo(BAR, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_AZ + 1.9);
B.caption("STILL CLOSED TO THEM", T_CLOSED + 0.1, T_BACK - 0.1);
PULSE(BAR.firstElementChild.firstElementChild, T_BACK + 0.1, 1.3);
B.caption("ITS LEADERS WOULD NOT HAVE THEM BACK", T_BACK + 0.1, END + 1);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22, 25], { show: true });
}
