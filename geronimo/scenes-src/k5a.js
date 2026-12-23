// K5A (ch5-1), Battle 29 "Geronimo Was Never Caught", CHAPTER 5 TWO FORTS IN FLORIDA: Sheridan's order, at the President's direction (19 Oct 1886):
// fifteen men, Geronimo and Naiche among them, to Fort Pickens on an island off Pensacola, in close custody; the eleven women, six children and
// the two scouts on to Fort Marion, St. Augustine; the train reaches Pensacola on 25 October; the men are ferried to the island, their wives and
// children stay on the train. Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k5a usa ch5-1 ch5-1 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: San Antonio 1327,1083, Pensacola 1841,1030 (painted town), Fort Pickens 1837,1035, St. Augustine 2109,1058
//   (painted town), Washington 2304,561 (painted town). The railway by LLYT: Houston, Beaumont, New Orleans, Mobile, Pensacola; the planned line on
//   to St. Augustine via Tallahassee and Jacksonville (schematic). The prisoners' train = a red wagon mark (c3's convention), tag TRAIN.
// FACTS (FACT_NOTES_part2 H): order of 19 Oct (Sheridan, by direction of Cleveland): 15 men to Fort Pickens, close custody; 11 women, 6 children,
//   2 scouts to Fort Marion; left San Antonio 22 Oct; reached Pensacola 25 Oct; men ferried to Pickens, families on to St. Augustine.
//   Plaque 19 OCTOBER 1886 at frame 0 (spoken in ch4-6 just before), 25 OCTOBER 1886 on "twenty-fifth of October".
// Beats (voice pauses, scene s: 3.76-4.51, 5.39-5.68, 7.72-8.12, 9.55-9.90, 11.90-12.20, 13.79-14.23, 17.70-18.11, 21.17-21.93, 25.27-25.80,
//   28.34-28.87, 31.49-end 32.31):
//   frame 0: the title card CHAPTER 5 / TWO FORTS IN FLORIDA alone over the Gulf (to the pause 3.76); the train at San Antonio; after the card:
//   Sheridan's banner on a small blue box at Washington (named in the first words); "Fifteen men": the
//   order card, each part on its words (15 MEN · FORT PICKENS · CLOSE CUSTODY / 11 WOMEN · 6 CHILDREN · 2 SCOUTS · FORT MARION); the train sets out
//   east along the Gulf (ink trace, steady); "Fort Pickens": label + gold ring; "Pensacola": label; "Fort Marion": the planned line forks on east
//   to St. Augustine (sepia ink) + label; "St. Augustine": label; "reached Pensacola": plaque, the train arrives, the camera closes in; "ferried
//   to the island": red marks cross from the train to the fort ring; "stayed on the train": caption, the train pulses.
{
const P = "ch5-1";
const T_SHER = at(P, "Philip Sheridan"), T_PRES = at(P, "the President's direction"), T_15 = at(P, "Fifteen men"), T_GN = at(P, "Geronimo and Naiche"),
  T_FP = at(P, "Fort Pickens"), T_PEN = at(P, "off Pensacola"), T_CC = at(P, "close custody"), T_11 = at(P, "The eleven women"), T_2S = at(P, "the two scouts"),
  T_FM = at(P, "Fort Marion"), T_STA = at(P, "St. Augustine"), T_25 = at(P, "The train reached Pensacola"), T_25D = at(P, "twenty-fifth of October"),
  T_FERRY = at(P, "ferried to the island"), T_STAY = at(P, "stayed on the train");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const SA = [1327, 1083], PEN = [1841, 1030], FP = [1837, 1035], STA = [2109, 1058], WASH = [2304, 561];
camera([[0, 1720, 880, 1.25], [T_15, 1722, 885, 1.26], [T_STA + 1.2, 1700, 960, 1.35, "sine.inOut"], [T_25 + 0.2, 1700, 960, 1.35],
  [T_25D + 1.2, 1828, 1030, 3.8, "power2.inOut"], [END, 1828, 1032, 4.0]]);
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
const CHTITLE = (n, name, until) => { const el = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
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
CHTITLE(5, "TWO FORTS IN FLORIDA", 3.7);
BW.dateNow("19 OCTOBER 1886");
BW.date("25 OCTOBER 1886", T_25D + 0.3); SFX("tick", T_25D + 0.4);
BW.legend(T_15 + 3.5, END + 1, [{ name: "US Army", sub: "the order + the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners", color: "#bc2528" }]);
// the train at San Antonio (k4d's place, west of the town)
const RAIL = LLYT([[29.42, -98.62], [29.76, -95.37], [30.08, -94.10], [29.95, -90.07], [30.69, -88.04], [30.47, -87.30]]);
RAIL[RAIL.length - 1] = [PEN[0] - 28, PEN[1] - 6];
UNIT("trn", "british", RAIL[0], "supply", { ech: "" }); SMALL("trn", 0.8);
// "The order came from General Philip Sheridan, at the President's direction": his banner at Washington (after the card) + the wax seal
UNIT("sh", "allies", [WASH[0] - 30, WASH[1] + 70], "infantry", { ech: "", t: 3.75 }); SMALL("sh", 0.8);
BANNER("sheridan", "Philip Sheridan", "us", "sh", 3.8, { side: "sw", until: T_15 - 0.1 });
tl.to(B.units.sh.el, { autoAlpha: 0, duration: 0.5 }, T_15 + 0.2);
SFX("hit", 3.85);
// "Fifteen men ...": the order card, each part on its words (alone: THE ARMIES waits)
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:44px;letter-spacing:0.05em;color:#f7f3ea;white-space:nowrap;line-height:1.35;text-align:center">
    <div><span class="a">15 MEN</span><span class="b"> &middot; FORT PICKENS</span><span class="c"> &middot; CLOSE CUSTODY</span></div>
    <div><span class="d">11 WOMEN &middot; 6 CHILDREN</span><span class="e"> &middot; 2 SCOUTS</span><span class="f"> &middot; FORT MARION</span></div></div>`, "", 150, T_15 + 0.05, T_25 - 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)";
  PART(C, ".b", T_FP + 0.05); PART(C, ".c", T_CC + 0.05); PART(C, ".d", T_11 + 0.05); PART(C, ".e", T_2S + 0.05); PART(C, ".f", T_FM + 0.05); }
// the train sets out east along the Gulf (ink trace, steady) and reaches Pensacola on its words
const TR0 = T_15 + 0.4, TRD = (T_25 + 0.9) - TR0;
TAGP("TRAIN", RAIL[0], T_15 + 0.3, T_15 + 3.0, "rgba(27,25,20,.9)", 16, 8);
march("trn", RAIL, TR0, TRD, { trail: false, dust: false });
ROUTE_T(RAIL, TR0, TRD, END + 1, "#463a1e", 2.6);
// "Fort Pickens": label + gold ring; "Pensacola": label (above the town)
PLACE_LABEL("Fort Pickens", [FP[0], FP[1] + 50], T_FP + 0.05, { size: 26 });
RINGP(FP, T_FP + 0.3, 6, 18);
PLACE_LABEL("Pensacola", [PEN[0] + 6, PEN[1] - 10], T_PEN + 0.1, { size: 26 });
// "on to Fort Marion": the planned line forks on east to St. Augustine (sepia ink) + labels
inkTrace([[PEN[0] + 10, PEN[1] - 6], ...LLYT([[30.44, -84.28], [30.33, -81.66]]), [STA[0] - 6, STA[1] - 4]], T_FM - 0.2, T_25 + 0.6, 2.4);
PLACE_LABEL("Fort Marion", [STA[0], STA[1] - 12], T_FM + 0.1, { size: 26 });
RINGP(STA, T_FM + 0.4, 6, 18);
PLACE_LABEL("St. Augustine", [STA[0], STA[1] + 52], T_STA + 0.05, { size: 24 });
// "The men were taken off and ferried to the island": red marks cross from the train to the fort ring (thin sepia line)
const MEN = [[1815, 1028], [1819, 1031], [1811, 1032], [1817, 1035]].map((p, i) => MARK(p, T_FERRY - 0.4 + i * 0.06, "#bc2528", null, 4));
inkTrace([[1815, 1031], [1826, 1035], [1836, 1036]], T_FERRY + 0.1, T_FERRY + 3.0, 1.4);
MEN.forEach((m, i) => MOVE(m, [null, [FP[0] - 3 + (i % 2) * 5, FP[1] + 1 + Math.floor(i / 2) * 4]], T_FERRY + 0.3 + i * 0.1, 1.8));
RINGP(FP, T_FERRY + 1.8, 5, 14);
// "Their wives and children stayed on the train": caption; the train pulses
B.caption("THE FAMILIES STAY ON THE TRAIN", T_STAY + 0.1, END + 1);
PULSE(BLK("trn"), T_STAY + 0.3, 1.3);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 26, 30], { show: true });
}
