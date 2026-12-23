// K6A (ch6-1), Battle 29 "Geronimo Was Never Caught", CHAPTER 6 CARLISLE AND MOUNT VERNON: November 1886, the first Chiricahua children are taken
// from Fort Marion to the Carlisle Indian Industrial School in Pennsylvania, more than seven hundred miles to the north (spoken text, fact-check);
// more follow in April 1887; about a hundred and ten children and young people in all, some married, some in their twenties, almost none by
// choice. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k6a usa ch6-1 ch6-1 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: St. Augustine / Fort Marion 2109,1058 (painted town), Carlisle 2297,484, Washington 2304,561 (painted town).
//   The route north = the railway by LLYT (Jacksonville, Savannah, Charleston, Wilmington, Richmond, Washington, Baltimore, Harrisburg): schematic.
// FACTS (FACT_NOTES_part2 J; FACTCHECK_A): first group to Carlisle Nov 1886, more April 1887; about 110 children and young people in all (some
//   married, some in their twenties). Plaque NOVEMBER 1886 on "In November eighteen eighty-six", APRIL 1887 on "More followed in April".
// Beats (voice pauses of the r1 audio, add 0.9 s after the retime; scene s: 2.01-2.39, 9.12-9.59, 11.90-12.51, 13.84-14.43, 14.88-15.14, 18.22-18.61, 19.60-19.93, 21.24-21.57, 23.36-end 24.03):
//   frame 0: the title card CHAPTER 6 / CARLISLE AND MOUNT VERNON alone over the south-east (0.9 s chapter silence + the first clause, to 3.0 s; panel rgb(40,33,26), off the gate dark-detector colour); the prisoners' marks at St. Augustine
//   + the guard box; "Fort Marion": label + gold ring; "were taken": four small red marks travel the route north (sepia ink, steady); "Carlisle":
//   label + gold ring as they arrive; "Pennsylvania": label; "seven hundred miles to the north": caption; "More followed in April": plaque, a
//   second wave of marks runs the route; "about a hundred and ten": card ABOUT 110 SENT, its second line on its words (SOME MARRIED · SOME IN THEIR
//   TWENTIES); "almost none of them by choice": caption + the light on the marks at Carlisle, the camera closes in.
{
const P = "ch6-1";
const T_NOV = at(P, "In November eighteen eighty-six"), T_TAKEN = at(P, "were taken from Fort Marion"), T_FM = at(P, "Fort Marion"), T_CARL = at(P, "the Carlisle Indian"),
  T_PA = at(P, "in Pennsylvania"), T_700 = at(P, "more than seven hundred miles"), T_APR = at(P, "More followed in April"), T_110 = at(P, "about a hundred and ten"),
  T_MAR = at(P, "some of them married"), T_20S = at(P, "some of them in their twenties"), T_NONE = at(P, "almost none of them by choice");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const STA = [2109, 1058], CARL = [2297, 484], WASH = [2304, 561];
camera([[0, 2060, 830, 1.3], [T_TAKEN, 2062, 828, 1.32], [T_APR, 2120, 760, 1.42, "sine.inOut"], [T_110, 2120, 760, 1.42], [T_NONE + 0.2, 2250, 560, 2.2, "power2.inOut"], [END, 2252, 556, 2.3]]);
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
CHTITLE(6, "CARLISLE AND MOUNT VERNON", 3.0, 84);   // r1: held >= 3 s (0.9 s chapter silence + first clause)
BW.dateNow("1887");
BW.date("NOV. 1886", T_NOV + 0.3); SFX("tick", T_NOV + 0.4);
BW.date("APRIL 1887", T_APR + 0.2); SFX("tick", T_APR + 0.3);
BW.legend(3.4, END + 1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners + their children", color: "#bc2528" }]);
// frame 0: the prisoners at Fort Marion (marks west of the town) + the guard box
const P0 = [[2058, 1052], [2072, 1060], [2086, 1052], [2064, 1068], [2080, 1074], [2094, 1066]];
P0.forEach((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("gd", "allies", [1990, 1070], "infantry", { ech: "" }); SMALL("gd", 0.62);
PLACE_LABEL("Fort Marion", [2074, 1010], T_FM + 0.05, { size: 26 });
RINGP([2076, 1062], T_FM + 0.3, 8, 24);
// "the first Chiricahua children were taken ... to the Carlisle Indian Industrial School": the route north (sepia ink, steady), four marks travel it
const RT = [[2080, 1050], ...LLYT([[30.33, -81.66], [32.08, -81.09], [32.78, -79.93], [34.23, -77.94], [37.54, -77.43], [38.90, -77.04], [39.29, -76.61], [40.27, -76.88]]), [CARL[0] + 4, CARL[1] + 6]];
const W1 = T_TAKEN - 0.2, W1D = (T_700 - 0.1) - W1;
ROUTE_T(RT, W1, W1D, END + 1, "#463a1e", 2.6);
const KIDS1 = [0, 1, 2, 3].map((i) => MARK(RT[0], W1 - 0.1 + i * 0.08, "#bc2528", null, 4));
const C1 = [[2290, 470], [2304, 466], [2296, 456], [2310, 478]];
KIDS1.forEach((m, i) => MOVE(m, [null, ...RT.slice(1, -1).map(([x, y]) => [x + (i % 2) * 6, y + i * 3]), C1[i]], W1 + i * 0.22, W1D - 0.3));
PLACE_LABEL("Carlisle", [CARL[0] - 64, CARL[1] - 8], T_CARL + 0.1, { size: 26 });
RINGP([2300, 470], T_CARL + 0.4, 8, 26);
PLACE_LABEL("Pennsylvania", [CARL[0] + 120, CARL[1] - 46], T_PA + 0.1, { size: 30 });
B.caption("MORE THAN 700 MILES TO THE NORTH", T_700 + 0.1, T_APR - 0.1);
// "More followed in April": the route glows again, a second wave runs it
const W2 = T_APR + 0.1, W2D = (T_110 + 0.4) - W2;
ROUTE_T(RT, W2, W2D, END + 1, "#bc2528", 2.2);
const KIDS2 = [0, 1, 2, 3, 4].map((i) => MARK(RT[0], W2 - 0.1 + i * 0.07, "#bc2528", null, 4));
const C2 = [[2282, 486], [2318, 462], [2284, 458], [2316, 490], [2300, 496]];
KIDS2.forEach((m, i) => MOVE(m, [null, ...RT.slice(1, -1).map(([x, y]) => [x - (i % 2) * 6, y + i * 3]), C2[i]], W2 + i * 0.16, W2D - 0.2));
// "about a hundred and ten children and young people": the card, the second line on its words
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;color:#f7f3ea;white-space:nowrap;text-align:center;line-height:1.3">
    <div style="font-size:64px;letter-spacing:0.06em">ABOUT 110 SENT</div>
    <div style="font-size:36px;letter-spacing:0.08em;color:#e8dcc0"><span class="a">SOME MARRIED</span><span class="b"> &middot; SOME IN THEIR TWENTIES</span></div></div>`, "", 800, T_110 + 0.05, T_NONE - 0.75);   // r1: out before the caption comes in
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; PART(C, ".a", T_MAR + 0.05); PART(C, ".b", T_20S + 0.05); }
// "almost none of them by choice": caption + the light on the marks at Carlisle
B.caption("ALMOST NONE BY CHOICE", T_NONE + 0.15, END + 1);
focus([2300, 476], 50, T_NONE + 0.3, END + 1);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
