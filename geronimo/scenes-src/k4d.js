// K4D (ch4-5), Battle 29 "Geronimo Was Never Caught", CHAPTER 4: the train stops at San Antonio on 10 September 1886 and stays six weeks; the
// prisoners camp under guard on a hill at the Army post while Washington argues; Arizona wants Geronimo tried and hanged, the President wants
// him tried too; then a telegram from the War Department to Miles. Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k4d usa ch4-5 ch4-5 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: Bowie Station 827,929, San Antonio 1327,1083 (Fort Sam Houston 1330,1081), Washington 2304,561. The railway
//   = the Southern Pacific "Sunset" line by LLYT: Lordsburg, Deming, El Paso, Sierra Blanca, Sanderson, Del Rio, Uvalde, San Antonio (the line of
//   1883; the train's exact stops are not drawn as facts). Miles = in Arizona (schematic place for his banner).
// FACTS (FACT_NOTES_part1 F, part2 H, P): San Antonio 10 Sept; held on Government Hill (the post, today Fort Sam Houston) about six weeks while
//   Washington argued; Arizona wanted a trial; Cleveland wanted him tried; the War Department telegram (25 Sept) follows in ch4-6.
//   Plaque 8 SEPTEMBER 1886 (frame 0: the train left Bowie Station on the 8th, spoken in ch4-4), 10 SEPTEMBER 1886 on "tenth of September".
// Beats (voice pauses, scene s: 2.71-3.10, 5.50-5.87, 6.82-7.40, 10.55-10.91, 12.19-12.88, 16.27-17.00, 18.64-19.25, 24.46-end 25.19):
//   frame 0: the train mark runs east along the railway (ink trace, steady) from Arizona into Texas; "San Antonio": it stops, label + gold ring,
//   the camera closes in; "tenth of September": plaque; "six weeks": card SIX WEEKS; "camped under guard on a hill": small red marks beside the
//   train, blue boxes round them; "while Washington argued": the camera pulls out, label Washington, a gold line pulses between Washington and
//   San Antonio; "Arizona wanted Geronimo": label Arizona + the wax seal TRIED AND HANGED · ARIZONA; "The President wanted him tried too": its
//   second line; "a telegram from the War Department": a gold telegraph line runs from Washington west to Miles's banner in Arizona.
{
const P = "ch4-5";
const T_SA = at(P, "San Antonio, Texas"), T_10 = at(P, "tenth of September"), T_6W = at(P, "for six weeks"), T_CAMP = at(P, "camped under guard"),
  T_WASH = at(P, "while Washington argued"), T_AZ = at(P, "Arizona wanted Geronimo"), T_HANG = at(P, "tried and hanged"), T_PRES = at(P, "The President wanted him tried"),
  T_TEL = at(P, "a telegram from the War Department"), T_MILES = at(P, "to Miles"), T_LOUD = at(P, "said out loud");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const SA = [1327, 1083], WASH = [2304, 561], AZ = [800, 905];
camera([[0, 1075, 1005, 2.3], [T_SA + 0.2, 1080, 1005, 2.3], [T_10 + 0.8, 1310, 1070, 3.4, "power2.inOut"], [T_WASH, 1315, 1070, 3.3, "sine.inOut"],
  [T_WASH + 1.8, 1640, 820, 1.08, "power2.inOut"], [T_AZ - 0.4, 1630, 822, 1.08], [T_AZ + 0.8, 1530, 830, 1.08, "sine.inOut"], [END, 1540, 835, 1.12]]);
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
BW.dateNow("8 SEPTEMBER 1886");
BW.date("10 SEPTEMBER 1886", T_10 + 0.3); SFX("tick", T_10 + 0.4);
BW.legend(T_CAMP + 0.6, END + 1, [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners", color: "#bc2528" }]);
// frame 0: the train runs east along the railway (ink trace, steady speed) and stops at San Antonio
const RAIL = LLYT([[32.32, -109.49], [32.35, -108.71], [32.27, -107.76], [31.76, -106.49], [31.17, -105.36], [30.14, -102.39], [29.36, -100.90], [29.21, -99.79], [29.4241, -98.4936]]);
RAIL[RAIL.length - 1] = [SA[0] - 34, SA[1] + 8];
UNIT("trn", "british", RAIL[0], "supply", { ech: "", name: "TRAIN", nameAt: 0.3 }); SMALL("trn", 0.8);
TAGOUT("trn", 3.0);
march("trn", RAIL, 0.1, T_SA + 0.3, { trail: false, dust: false });
ROUTE_T(RAIL, 0.1, T_SA + 0.3, END + 1, "#463a1e", 2.6);
// "San Antonio, Texas": label + gold ring
PLACE_LABEL("San Antonio", [SA[0] + 4, SA[1] - 14], T_SA + 0.05, { size: 28 });
RINGP(SA, T_SA + 0.5, 6, 18);
// "and there it stayed, for six weeks": card
CARD("SIX WEEKS", T_6W + 0.05, T_6W + 3.0);
// "The prisoners camped under guard on a hill at the Army post": small red marks beside the train, blue boxes round them
const PR = [[1362, 1058], [1370, 1066], [1378, 1056], [1366, 1072], [1382, 1070]].map((p, i) => MARK(p, T_CAMP + 0.1 + i * 0.06, "#bc2528", null, 5));
const GU = { g1: [1352, 1032], g2: [1404, 1046], g3: [1392, 1092] };
Object.entries(GU).forEach(([id, p], i) => { UNIT(id, "allies", p, i === 1 ? "cavalry" : "infantry", { ech: "", t: T_CAMP + 0.5 + i * 0.12 }); SMALL(id, 0.62); });
TAGP("ON A HILL AT THE ARMY POST", [1372, 1062], T_CAMP + 0.6, T_WASH - 0.1, "rgba(27,25,20,.9)", 30, 26);
// "while Washington argued": the camera pulls out; label Washington; a gold line pulses between Washington and San Antonio
PLACE_LABEL("Washington", [WASH[0], WASH[1] - 10], T_WASH + 1.0, { size: 30 });
GLOWLINE([WASH, [1900, 760], SA], T_WASH + 1.2, 1.2, T_AZ + 0.2, "#f0cf6e", 3.0);
RINGP(WASH, T_WASH + 1.2, 8, 26);
// "Arizona wanted Geronimo handed over to be tried and hanged": label + the wax seal; "The President wanted him tried too": its second line
PLACE_LABEL("Arizona", AZ, T_AZ + 0.05, { size: 32 });
{ const S = SEALP("TRIED AND HANGED", "ARIZONA", T_HANG + 0.05, T_TEL - 0.2, "left:360px;top:250px;",
    `<div class="pr" style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.2em;color:#f7f3ea;background:rgb(18,16,12);padding:5px 18px;border-top:4px solid #c9b48a;margin-top:8px">THE PRESIDENT: TRIED TOO</div>`);
  PART(S, ".pr", T_PRES + 0.1); }
// "And then a telegram from the War Department to Miles": tag at Washington; a gold telegraph line runs west to Miles's banner in Arizona
TAGP("WAR DEPARTMENT", WASH, T_TEL + 0.1, END + 1, "rgba(27,25,20,.9)", -190, 10);
UNIT("mil", "allies", [AZ[0] + 20, AZ[1] + 30], "cavalry", { ech: "", t: T_MILES - 0.3 }); SMALL("mil", 0.8);
BANNER("miles", "Nelson Miles", "us", "mil", T_MILES + 0.05, { side: "ne" });
GLOWLINE([WASH, [1700, 640], [1200, 760], [AZ[0] + 40, AZ[1] + 20]], T_TEL + 0.4, 1.6, END + 1, "#f0cf6e", 3.0);
// "said out loud the thing nobody had expected": the light on Miles
focus([AZ[0] + 20, AZ[1] + 30], 70, T_LOUD + 0.1, END + 1);
PULSE(BLK("mil"), T_LOUD + 0.4, 1.3);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23], { show: true });
}
