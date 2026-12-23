// K5D (ch5-5), Battle 29 "Geronimo Was Never Caught", CHAPTER 5: for the men at Fort Pickens the promise of five days is partly kept, about six
// months late: in April 1887 their wives and children are brought to the island; She-gha, one of Geronimo's wives, dies there that autumn; the
// Army has already begun moving the rest out of Florida into Alabama; but first it takes their children (teaser for ch6). Style W borrow look
// (LOCK v2 = r22), content only. No gunfire. Her death = her mark fading (restrained, no slam).
// Build (from geronimo/): python3 kit/build_scene.py k5d gulf ch5-5 ch5-5 --borrow
// Map `gulf` (z9, 3.81 px/km). Map px: Pensacola 1598,950 (painted town), Fort Pickens 1572,989, Mount Vernon Barracks 1310,666, Mobile 1299,834
//   (painted town); St. Augustine is ~500 km east, off the map (3748,1170): the move from Florida comes in at the east edge (the route is schematic).
// FACTS (FACT_NOTES_part2 H, J; FACTCHECK_A): families joined the men at Pickens 27-28 April 1887 (about six months after 25 Oct); She-gha died 28
//   Sept 1887; the main group left Fort Marion 27 April 1887 for Mount Vernon Barracks, Alabama; children taken to Carlisle (Nov 1886, April 1887:
//   ch6). Plaque 1887 at frame 0, APRIL 1887 on "In April eighteen eighty-seven" (no day spoken; the tag's 27 April is not said).
// Beats (voice pauses, scene s: 3.95-4.28, 5.38-6.09, 10.95-11.43, 15.43-16.13, 21.26-21.85, 24.61-25.15, 25.78-end 27.36):
//   frame 0: Fort Pickens close, the men's marks, the guards; "Fort Pickens": label; "five days": card 5 DAYS, "six months late": its second part
//   ABOUT 6 MONTHS LATE; "In April": plaque; "wives and children": a boat brings red marks from Pensacola to the fort; they join the men, a gold
//   ring; "She-gha": tag on one mark; "died there that autumn": it fades; "moving the rest": the camera pulls out; "out of Florida": red marks come
//   in at the east edge + tag OUT OF FLORIDA, route north-west to Mount Vernon; "into Alabama": label; "something else away from them": the light on the
//   column; "their children": three small marks leave the column north, off the map edge.
{
const P = "ch5-5";
const T_FP = at(P, "Fort Pickens"), T_5D = at(P, "five days"), T_6M = at(P, "six months late"), T_APR = at(P, "In April"), T_WIV = at(P, "wives and children were finally"),
  T_ISL = at(P, "brought to the island"), T_SHE = at(P, "She-gha"), T_DIED = at(P, "died there that autumn"), T_REST = at(P, "moving the rest"),
  T_OUT = at(P, "out of Florida"), T_AL = at(P, "into Alabama"), T_ELSE = at(P, "something else away"), T_KIDS = at(P, "their children.");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const PEN = [1598, 950], FP = [1572, 989], MV = [1310, 666], LAND = [1606, 960];
camera([[0, 1590, 982, 4.4], [T_5D, 1591, 982, 4.5], [T_WIV, 1592, 978, 4.4, "sine.inOut"], [T_DIED + 0.6, 1592, 986, 5.0, "sine.inOut"],
  [T_REST + 1.6, 1720, 830, 0.72, "power2.inOut"], [T_AL + 0.4, 1640, 800, 0.8, "sine.inOut"], [T_ELSE + 0.4, 1480, 760, 1.0, "sine.inOut"], [END, 1460, 740, 1.1, "sine.inOut"]]);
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
BW.dateNow("1887");
BW.date("APRIL 1887", T_APR + 0.3); SFX("tick", T_APR + 0.4);
BW.legend(0, T_5D - 0.1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "prisoners", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_6M + 3.0, END + 1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "prisoners", color: "#bc2528" }]);
// frame 0: the men at the fort, the guards across the channel
const M0 = [[1574, 989], [1580, 991], [1586, 992], [1592, 992]], MEN = M0.map((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("gd", "allies", [1612, 985], "infantry", { ech: "" }); SMALL("gd", 0.55);
PLACE_LABEL("Fort Pickens", [FP[0] - 10, FP[1] - 6], T_FP + 0.05, { size: 26 });
// "the promise of five days was partly kept, about six months late": the card, each part on its words
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:60px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap"><span class="a">5 DAYS</span><span class="b"> &rarr; ABOUT 6 MONTHS LATE</span></div>`, "", 820, T_5D + 0.05, T_6M + 2.8);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; PART(C, ".b", T_6M + 0.05); }
// "In April eighteen eighty-seven, their wives and children were finally brought to the island": a boat from Pensacola; red marks join the men
BOAT([LAND, [1600, 970], [1592, 980], [1588, 988]], T_WIV + 0.1, 2.4, { until: T_SHE, px: 10 });
const F0 = [[1596, 991], [1600, 990], [1604, 990], [1598, 993], [1590, 993]];
const FAM = F0.map((p, i) => MARK([1590, 990], T_ISL + 0.6 + i * 0.1, "#bc2528", null, 4));
FAM.forEach((m, i) => MOVE(m, [null, F0[i]], T_ISL + 0.7 + i * 0.1, 0.8));
RINGP([1590, 991], T_ISL + 1.4, 6, 18);
// "One of Geronimo's own wives, She-gha, died there that autumn": tag on one mark; it fades (restrained)
TAGP("SHE-GHA", F0[2], T_SHE + 0.05, T_DIED + 2.2, "#bc2528", 14, 6);
tl.to(FAM[2], { autoAlpha: 0, duration: 1.4, ease: "sine.inOut" }, T_DIED + 0.6);
// "And by then the Army had already begun moving the rest, out of Florida and into Alabama": the camera pulls out; red marks come in at the
// east edge (tag) and travel the route north-west to Mount Vernon (red route, steady); label Alabama
const RT = [[2870, 900], [2500, 860], [2100, 820], [1750, 790], [1450, 720], [MV[0] + 24, MV[1] + 10]];
TAGP("OUT OF FLORIDA", [2700, 860], T_OUT + 0.05, T_OUT + 3.2, "rgba(27,25,20,.9)", -120, -44);
const COL = [0, 1, 2, 3, 4, 5].map((i) => MARK(RT[0], T_OUT - 0.2 + i * 0.1, "#bc2528", null, 6));
const TV0 = T_OUT, TVD = (T_ELSE + 0.6) - TV0;
ROUTE_T(RT, TV0, TVD, END + 1, "#bc2528", 3.0);
COL.forEach((m, i) => MOVE(m, [null, ...RT.slice(1).map(([x, y], k) => k === RT.length - 2 ? [x + (i % 3) * 16 - 16, y + Math.floor(i / 3) * 16] : [x + i * 4, y + (i % 2) * 8])], TV0 + i * 0.25, TVD - 0.3));
PLACE_LABEL("Alabama", [MV[0] + 10, MV[1] - 24], T_AL + 0.1, { size: 30 });
// "But before it did, it took something else away from them": the light on the column; "their children": three small marks leave north
focus([MV[0] + 30, MV[1] + 20], 90, T_ELSE, END + 1);
const KIDS = [0, 1, 2].map((i) => MARK([MV[0] + 40 + i * 10, MV[1] + 4], T_KIDS - 0.1 + i * 0.08, "#bc2528", null, 4));
KIDS.forEach((m, i) => MOVE(m, [null, [MV[0] + 120 + i * 18, MV[1] - 200], [MV[0] + 200 + i * 18, MV[1] - 480]], T_KIDS + 0.3 + i * 0.1, 3.0));
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26], { show: true });
}
