// K5C (ch5-3), Battle 29 "Geronimo Was Never Caught", CHAPTER 5: Fort Marion, St. Augustine, filling up: the Fort Apache people (who had stayed on
// the reservation) arrive in September, about 380; with Chihuahua's people and the others about 500 Chiricahua held in Florida, most of them women
// and children; room for perhaps 150; rows of tents on the gun platforms; within six months more than twenty dead, most of them children.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire. Deaths = marks fading (restrained).
// Build (from geronimo/): python3 kit/build_scene.py k5c usa ch5-3 ch5-3 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: Fort Apache 804,849, Holbrook LYT(34.90,-110.16), St. Augustine 2109,1058 (painted town; the fort is drawn on
//   its east, water side). The rail journey Holbrook -> St. Augustine is drawn as ONE schematic arc (the exact line is not drawn as a fact).
// FACTS (FACT_NOTES_part2 H; FACTCHECK_A): the Fort Apache group left via Holbrook, arrived Fort Marion 20 Sept 1886 (381-383, "about three hundred
//   and eighty", as spoken); Chihuahua's 77 there since April; about 500 in all; room for about 150 (fact-check: "had room for"); ~130 Sibley
//   tents on the gun deck; 22-24 deaths in the first six months, most children ("more than twenty", as spoken). Plaque OCT. 1886 at frame 0
//   ("Meanwhile": the train of ch5-1 reached Pensacola on 25 Oct), SEPT. 1886 on "had arrived in September" (a step back, as the narration).
// Beats (voice pauses, scene s: 1.90-2.22, 5.40-6.07, 7.59-8.07, 10.15-10.55, 12.12-12.56, 14.37-14.87, 16.75-17.05, 20.26-20.73, 22.46-23.17,
//   26.14-26.56, 29.83-30.25, 33.31-33.73, 34.79-end 35.56):
//   frame 0: the wide map Arizona .. Florida; Chihuahua's people (red marks) at St. Augustine; "St. Augustine": label; "Fort Marion": label +
//   gold ring; "Fort Apache": label + red family marks there; "stayed on the reservation": they pulse; "arrived in September": plaque, the marks
//   travel the arc east (ink trace, steady) and pour into Fort Marion; "three hundred and eighty": card ABOUT 380; "Chihuahua's people": tag
//   CHIHUAHUA'S PEOPLE on the earlier marks; "about five hundred": card ABOUT 500 HELD IN FLORIDA; "women and children": the marks pulse;
//   "room for perhaps a hundred and fifty": the camera closes on the fort (a small ink square), card ROOM FOR ABOUT 150, the marks crowd it;
//   "rows of tents on the gun platforms": tent marks in rows; "more than twenty of them had died": marks fade one by one (no slam), caption
//   MORE THAN 20 DEAD IN SIX MONTHS.
{
const P = "ch5-3";
const T_STA = at(P, "in St. Augustine"), T_FM = at(P, "Fort Marion was filling up"), T_FA = at(P, "The people from Fort Apache"), T_STAY = at(P, "stayed on the reservation"),
  T_SEPT = at(P, "had arrived in September"), T_380 = at(P, "three hundred and eighty"), T_CHI = at(P, "Chihuahua's people"), T_500 = at(P, "about five hundred Chiricahua"),
  T_WC = at(P, "most of them women and children"), T_150 = at(P, "a hundred and fifty"), T_TENT = at(P, "rows of tents"), T_SIX = at(P, "within six months"),
  T_DIED = at(P, "had died"), T_KIDS = at(P, "most of them children.");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const STA = [2109, 1058], FA = [804, 849], HOL = LYT(34.90, -110.16), FT = [2124, 1044];
camera([[0, 1460, 900, 1.05], [T_FM, 1480, 910, 1.06], [T_FA, 1660, 950, 1.2, "sine.inOut"], [T_FA + 1.6, 1460, 900, 1.05, "sine.inOut"], [T_380 + 0.6, 1500, 930, 1.1], [T_WC + 0.6, 1960, 1030, 1.9, "sine.inOut"], [T_150 - 0.6, 2120, 1048, 5.4, "power2.inOut"],
  [END, 2121, 1048, 5.8, "sine.inOut"]]);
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
BW.date("SEPT. 1886", T_SEPT + 0.3); SFX("tick", T_SEPT + 0.4);
BW.legend(0, T_380 - 0.1, [{ name: "Chiricahua Apache", sub: "prisoners in Florida", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// frame 0: Chihuahua's people at St. Augustine (since April)
const C0 = [[2124, 1040], [2134, 1048], [2126, 1054], [2138, 1038]].map((p) => MARK(p, 0, "#bc2528", null, 5));
// "in St. Augustine": label; "the old Spanish fortress of Fort Marion was filling up": label + gold ring
PLACE_LABEL("St. Augustine", [STA[0] - 10, STA[1] + 54], T_STA + 0.05, { size: 26 });
PLACE_LABEL("Fort Marion", [FT[0] + 4, FT[1] - 16], T_FM + 0.05, { size: 26 });
RINGP(FT, T_FM + 0.3, 8, 24);
// "The people from Fort Apache": label + red family marks there; "stayed on the reservation": they pulse
PLACE_LABEL("Fort Apache", [FA[0], FA[1] - 14], T_FA + 1.0, { size: 26 });
const OFF = [[0, 0], [12, 6], [-10, 8], [6, -10], [-6, -6], [16, -4]];
const G = OFF.map(([dx, dy], i) => MARK([FA[0] + dx, FA[1] + 14 + dy], T_FA + 1.1 + i * 0.06, "#bc2528", null, 5));
tl.fromTo(G.map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.45, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.05, immediateRender: false }, T_STAY + 0.2);
// "had arrived in September": they travel one schematic arc east (via Holbrook) and pour into Fort Marion (ink trace, steady)
const ARC = [FA, HOL]; { const a = HOL, b = [FT[0] - 6, FT[1] - 2], c = [1480, 700]; for (let k = 1; k <= 16; k++) { const u = k / 16; ARC.push([(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]); } }
const TV0 = T_SEPT + 0.1, TVD = (T_CHI - 0.3) - TV0;
ROUTE_T(ARC, TV0, TVD, T_500 + 1.0, "#bc2528", 3.0);
G.forEach((m, i) => MOVE(m, [null, ...ARC.slice(1).map(([x, y]) => [x + OFF[i][0] * 0.6, y + OFF[i][1] * 0.6])], TV0 + i * 0.12, TVD - 0.1));
// "about three hundred and eighty of them": card
CARD("ABOUT 380", T_380 + 0.05, T_CHI - 0.1);
// "With Chihuahua's people and the others": tag on the earlier marks
TAGP("CHIHUAHUA&rsquo;S PEOPLE", [2134, 1048], T_CHI + 0.05, T_CHI + 3.0, "#bc2528", 16, 10);
tl.fromTo(C0.map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.45, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.05, immediateRender: false }, T_CHI + 0.2);
// "about five hundred Chiricahua were now held in Florida": card; "most of them women and children": every mark pulses
CARD("ABOUT 500 HELD IN FLORIDA", T_500 + 0.05, T_150 - 0.9);
// the close view: Fort Marion as a small ink square on the water side; the crowd inside it
{ const sq = document.createElementNS(NSs, "path"), h = 22, [x, y] = FT; sq.setAttribute("d", `M${x - h} ${y - h} L${x + h} ${y - h} L${x + h} ${y + h} L${x - h} ${y + h} Z`); sq.__w = 2.2;
  Object.entries({ fill: "rgba(70,58,30,.12)", stroke: "#463a1e", "stroke-width": 2.2, opacity: 0 }).forEach(([k, v]) => sq.setAttribute(k, v)); OVL.appendChild(sq); INKS.push(sq);
  tl.to(sq, { opacity: 0.85, duration: 0.6 }, T_WC + 0.6); }
const IN = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) IN.push([FT[0] - 13.5 + c * 9, FT[1] - 13.5 + r * 9]);
[...C0, ...G].forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.5 }, T_150 - 0.6));
const CROWD = IN.map((p, i) => MARK(p, T_150 - 0.6 + i * 0.04, "#bc2528", null, 5));
tl.fromTo([...C0, ...G].map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.35, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", stagger: 0.03, immediateRender: false }, T_WC + 0.2);
// "Fort Marion had room for perhaps a hundred and fifty": card
CARD("ROOM FOR ABOUT 150", T_150 + 0.05, T_TENT + 1.4);
// "They lived in rows of tents on the gun platforms": tent marks in rows along the walls
const TENT = (p, t) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="18" height="15" viewBox="-6 -5 12 10" style="position:absolute;left:-9px;top:-7px;overflow:visible;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))"><path d="M-5 4 L0 -4 L5 4 Z" fill="#efe6cc" stroke="#6d6250" stroke-width="1"/></svg></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, t); return el; };
[...Array(5)].forEach((_, i) => { TENT([FT[0] - 18 + i * 9, FT[1] - 27], T_TENT + 0.1 + i * 0.08); TENT([FT[0] - 18 + i * 9, FT[1] + 27], T_TENT + 0.5 + i * 0.08); });
// "within six months more than twenty of them had died, most of them children": marks fade one by one (restrained)
[1, 6, 10, 13, 3].forEach((k, i) => tl.to(CROWD[k], { autoAlpha: 0.12, duration: 0.8 }, T_DIED + 0.1 + i * 0.4));
B.caption("MORE THAN 20 DEAD WITHIN SIX MONTHS", T_DIED + 0.2, END + 1);
focus(FT, 30, T_SIX, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35], { show: true });
}
