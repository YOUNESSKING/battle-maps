// K6C (ch6-4), Battle 29 "Geronimo Was Never Caught", CHAPTER 6: April 1887, the rest of the prisoners at Fort Marion (about 350 people) are moved
// to Mount Vernon Barracks, Alabama, thirty miles north of Mobile; Geronimo's group joins them from Fort Pickens the next May (1888); meant to be
// an improvement: low, damp, pine-forest country, wet in every season, thick with mosquitoes and malaria. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k6c gulf ch6-4 ch6-4 --borrow
// Map `gulf` (z9, 3.81 px/km: 30 miles = ~184 map px). Map px: Mount Vernon Barracks 1310,666, Mobile 1299,834 (painted town), Pensacola 1598,950
//   (painted town), Fort Pickens 1572,989. St. Augustine is off the map to the east: the move from Florida comes in at the east edge (k5d's route,
//   schematic). The May 1888 move: boat Pickens -> Pensacola, then the railway north-west to Mount Vernon (schematic, via Flomaton).
// FACTS (FACT_NOTES_part2 J; FACTCHECK_A): main group left Fort Marion 27 April 1887 (about 350); Mount Vernon Barracks 30 miles N of Mobile; the
//   Pickens group arrived 13 May 1888. Plaque APRIL 1887 on "in April eighteen eighty-seven", MAY 1888 on "the next May" (no days spoken).
// Beats (voice pauses, scene s: 4.07-4.53, 8.76-9.13, 10.69-11.40, 14.53-15.15, 16.71-17.23, 20.12-20.58, 21.82-22.15, 24.30-end 25.01):
//   frame 0: the Gulf coast wide, plaque 1889 (k6b's last); "The rest of the prisoners": red marks come in at the east edge + tag FROM FORT MARION;
//   "three hundred and fifty": card ABOUT 350 PEOPLE; "in April": plaque; the marks travel the route north-west (red ink, steady); "Mount Vernon
//   Barracks": label + gold ring; "thirty miles north of Mobile": a thin ruler to Mobile + label 30 MILES, label Mobile; "Geronimo's group": tag
//   on the men at Fort Pickens; "Fort Pickens": label; a boat to Pensacola, then the marks go north-west by rail; "the next May": plaque;
//   "an improvement": the camera closes on the post; "low, damp": the wet ground shimmers round the post; "wet in every season": stronger;
//   "mosquitoes and malaria": caption + the soft light.
{
const P = "ch6-4";
const T_REST = at(P, "The rest of the prisoners"), T_350 = at(P, "about three hundred and fifty"), T_APR = at(P, "in April eighteen eighty-seven"),
  T_MVB = at(P, "Mount Vernon Barracks"), T_30 = at(P, "thirty miles north of Mobile"), T_MOB = at(P, "Mobile."), T_GER = at(P, "Geronimo's group"),
  T_FP = at(P, "Fort Pickens"), T_MAY = at(P, "the next May"), T_IMP = at(P, "meant to be an improvement"), T_LOW = at(P, "low, damp"),
  T_WET = at(P, "wet in every season"), T_MAL = at(P, "mosquitoes and malaria");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const MV = [1310, 666], MOB = [1299, 834], PEN = [1598, 950], FP = [1572, 989];
camera([[0, 1700, 820, 0.78], [T_350, 1690, 815, 0.8], [T_MVB + 0.4, 1500, 800, 0.95, "sine.inOut"], [T_GER, 1490, 800, 0.95], [T_GER + 1.6, 1460, 820, 1.05, "sine.inOut"],
  [T_IMP + 0.6, 1440, 790, 1.05], [T_LOW + 0.6, 1320, 690, 2.5, "power2.inOut"], [END, 1318, 688, 2.6]]);   // r1: kept <= 2.6 (soft beyond)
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
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("1889");
BW.date("APRIL 1887", T_APR + 0.3); SFX("tick", T_APR + 0.4);
BW.date("MAY 1888", T_MAY + 0.2); SFX("tick", T_MAY + 0.3);
BW.legend(T_350 + 3.4, END + 1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners", color: "#bc2528" }]);
// frame 0: the men at Fort Pickens (k5d's) + the guard box across the channel
const M0 = [[1566, 988], [1574, 991], [1582, 988], [1570, 994]], MEN = M0.map((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("gd", "allies", [1500, 960], "infantry", { ech: "" }); SMALL("gd", 0.62);
// "The rest of the prisoners at Fort Marion, about three hundred and fifty people": marks at the east edge + tag; the card
const RT = [[2870, 900], [2500, 860], [2100, 820], [1750, 790], [1450, 720], [MV[0] + 24, MV[1] + 10]];
TAGP("FROM FORT MARION", [2760, 890], T_REST + 0.05, T_REST + 3.4, "rgba(27,25,20,.9)", -190, -50);
const COL = [0, 1, 2, 3, 4, 5, 6].map((i) => MARK([2800 + i * 12, 892 + (i % 2) * 10], T_REST - 0.1 + i * 0.07, "#bc2528", null, 6));
CARD("ABOUT 350 PEOPLE", T_350 + 0.05, T_350 + 3.3);
const TV0 = T_350 + 0.3, TVD = (T_MVB + 0.9) - TV0;
ROUTE_T(RT, TV0, TVD, END + 1, "#bc2528", 3.0);
const MVS = [[1296, 690], [1312, 694], [1328, 688], [1302, 706], [1320, 708], [1338, 702], [1288, 676]];
COL.forEach((m, i) => MOVE(m, [null, ...RT.slice(1, -1).map(([x, y]) => [x + i * 5, y + (i % 2) * 8]), MVS[i]], TV0 + i * 0.2, TVD - 0.3));
// "Mount Vernon Barracks in Alabama": label + gold ring; "thirty miles north of Mobile": ruler + labels
PLACE_LABEL("Mount Vernon Barracks", [MV[0] + 10, MV[1] - 28], T_MVB + 0.05, { size: 30 });
RINGP([1312, 694], T_MVB + 0.4, 10, 34);
inkTrace([[MV[0] + 40, MV[1] + 40], [MOB[0] + 40, MOB[1] - 16]], T_30 + 0.1, T_30 + 3.2, 2.0);
TAGP("30 MILES", [MV[0] + 46, MV[1] + 110], T_30 + 0.3, T_30 + 3.2, "rgba(27,25,20,.9)", 12, -14);
PLACE_LABEL("Mobile", [MOB[0] - 70, MOB[1] + 10], T_MOB - 0.1, { size: 26 });
// "Geronimo's group joined them from Fort Pickens the next May": tag, label, boat to Pensacola, then by rail north-west
TAGP("GERONIMO'S GROUP", M0[2], T_GER + 0.05, T_GER + 3.0, "#bc2528", 10, -44);
PLACE_LABEL("Fort Pickens", [FP[0] - 90, FP[1] + 40], T_FP + 0.05, { size: 26 });
const LAND = [1606, 960];
BOAT([[1580, 984], [1592, 974], LAND], T_GER + 0.3, 1.2, { until: T_MAY + 1.6, px: 14 });
const RR = [[PEN[0] - 10, PEN[1] - 16], ...LLYT([[31.0, -87.25], [31.12, -87.62]]), [MV[0] + 46, MV[1] + 12]];
const R0 = T_GER + 1.4, RD = (T_IMP + 1.4) - R0;
ROUTE_T(RR, R0, RD, END + 1, "#463a1e", 2.6);
MEN.forEach((m, i) => { tl.set(m, { left: RR[0][0] + i * 6, top: RR[0][1] }, R0 - 0.05); MOVE(m, [null, ...RR.slice(1, -1).map(([x, y]) => [x + i * 6, y]), [1344 + (i % 2) * 14, 676 + Math.floor(i / 2) * 14]], R0 + i * 0.15, RD - 0.3); });
// "It was low, damp, pine-forest country, wet in every season": the wet ground shimmers round the post (soft blue-grey pools)
const WET = [[1250, 640, 70], [1370, 620, 60], [1260, 740, 80], [1380, 730, 60], [1230, 690, 50], [1330, 770, 55]].map(([x, y, r]) => {
  const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r * 0.6}px;width:${2 * r}px;height:${1.2 * r}px;border-radius:50%;background:radial-gradient(ellipse,rgba(70,110,120,.7) 0%,rgba(70,110,120,.35) 50%,rgba(70,110,120,0) 75%);filter:blur(2px)"></div></div>`, x, y, {}));
  gsap.set(el, { autoAlpha: 0 }); return el; });
WET.forEach((el, i) => { tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 1.0, immediateRender: false }, T_LOW + 0.1 + i * 0.12);
  tl.to(el, { autoAlpha: 1, duration: 0.8 }, T_WET + 0.1 + i * 0.08); tl.to(el, { autoAlpha: 0.7, duration: 0.9, yoyo: true, repeat: 3, ease: "sine.inOut" }, T_WET + 1.0 + i * 0.1); });
// "thick with mosquitoes and malaria": caption + the soft light on the post
B.caption("MOSQUITOES · MALARIA", T_MAL + 0.1, END + 1);
focus([1318, 694], 46, T_MAL + 0.2, END + 1);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
