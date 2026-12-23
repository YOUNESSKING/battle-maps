// K7C (ch7-4), Battle 29 "Geronimo Was Never Caught", CHAPTER 7: 4 March 1905, Geronimo rides down Pennsylvania Avenue in Theodore Roosevelt's
// inaugural parade with five other chiefs (Quanah Parker, American Horse, Hollow Horn Bear, Little Plume, Buckskin Charlie); asked why he would
// honour a man like Geronimo, Roosevelt is said to have replied: I wanted to give the people a good show. Style W borrow look (LOCK v2 = r22),
// content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k7c usa ch7-4 ch7-4 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: Fort Sill 1332,802, St. Louis 1705,576 (painted town), Washington 2304,561 (painted town). The trip east
//   = schematic (sepia ink by LLYT). r1 FIX: no street drawn (a street line at this scale ran 100 km into the Bay): one gold ping at Washington, the
//   chiefs in a list card off the map, each row on its name; camera <= 2.2. ARCHIVE: the parade photo covers "I wanted to give" .. "a good show." Roosevelt = a small blue box with a name tag (no banner portrait: not an officer).
// FACTS (FACT_NOTES_part2 M; FACTCHECK_A): 4 March 1905 inaugural parade, six chiefs on horseback incl. Geronimo; the five names + nations as spoken;
//   the "good show" reply is reported ("is said to have", spoken) and shown as the spoken words. Plaque 4 MARCH 1905 on "the fourth of March".
// Beats (voice pauses, scene s: 2.42-2.82, 7.27-7.69, 8.96-9.46, 11.02-11.37, 13.72-14.21, 19.49-20.15, 24.09-24.52, 25.82-26.34, 27.99-end 28.74):
//   frame 0: the country from Fort Sill to the east coast, his red mark at Fort Sill, plaque 1904; "the fourth of March": plaque; his mark
//   travels east (sepia ink, steady), the camera eases in on the capital (s <= 2.2); "Pennsylvania Avenue": one gold ping at Washington + label;
//   "Theodore Roosevelt's": a small blue box + tag; "inaugural parade": a second ping; "five other chiefs": five marks join his at the ring + the
//   list card WITH FIVE OTHER CHIEFS (right, off the map), each row on its name; "When someone asked Roosevelt": his box pulses; "a man like
//   Geronimo": tag GERONIMO; then the parade photo (archive) on "I wanted to give the people a good show".
{
const P = "ch7-4";
const T_4M = at(P, "the fourth of March"), T_RODE = at(P, "he rode down"), T_PA = at(P, "Pennsylvania Avenue"), T_TR = at(P, "Theodore Roosevelt's"), T_PAR = at(P, "inaugural parade"),
  T_FIVE = at(P, "five other chiefs"), T_QP = at(P, "Quanah Parker"), T_AH = at(P, "American Horse"), T_HHB = at(P, "Hollow Horn Bear"), T_LP = at(P, "Little Plume"),
  T_BC = at(P, "Buckskin Charlie"), T_ASK = at(P, "When someone asked Roosevelt"), T_GER = at(P, "a man like Geronimo"), T_SHOW = at(P, "I wanted to give the people");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const FS = [1332, 802], WASH = [2304, 561];
camera([[0, 1800, 700, 1.25], [T_RODE, 1810, 695, 1.27], [T_PA + 0.8, 2290, 600, 2.0, "power2.inOut"], [T_ASK, 2292, 600, 2.1], [END, 2294, 600, 2.2]]);   // r1: <= 2.2 (the usa base is soft beyond)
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
BW.dateNow("1904");
BW.date("4 MARCH 1905", T_4M + 0.3); SFX("tick", T_4M + 0.4);
BW.legend(T_TR + 0.8, END + 1, [{ name: "US Army", sub: "the capital", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "Geronimo, a prisoner", color: "#bc2528" }]);
// frame 0: his mark at Fort Sill; "he rode": it travels east to the capital (sepia ink, steady) and stops at the ring (no street drawn: r1 fix)
const RT = [[FS[0] + 10, FS[1] - 6], ...LLYT([[38.6, -90.2], [39.1, -84.5], [39.3, -79.9]]), [WASH[0] - 26, WASH[1] + 4]];
const GM = MARK(RT[0], 0, "#bc2528", null, 6);
const G0 = T_4M + 0.4, GD_ = (T_PA + 0.4) - G0;
ROUTE_T(RT, G0, GD_, END + 1, "#463a1e", 2.6);
MOVE(GM, [null, ...RT.slice(1)], G0, GD_);
// "Pennsylvania Avenue": a single gold ping at Washington + the label (the city is a point at this scale)
RINGP(WASH, T_PA + 0.1, 10, 34);
RINGP(WASH, T_PAR + 0.1, 10, 30);
PLACE_LABEL("Pennsylvania Avenue · Washington", [WASH[0] - 40, WASH[1] + 46], T_PA + 0.1, { size: 24 });
// "Theodore Roosevelt's inaugural parade": his box + tag (north of the town, off its art)
UNIT("tr", "allies", [WASH[0] - 10, WASH[1] - 56], "infantry", { ech: "", t: T_TR + 0.05 }); SMALL("tr", 0.6);
TAGP("THEODORE ROOSEVELT", [WASH[0] - 10, WASH[1] - 56], T_TR + 0.2, T_FIVE - 0.1, "#2c57b7", 16, -14);
// "with five other chiefs": five red marks join his beside the ring; the chiefs' names in a list card off the map, each row on its name
const CH = [0, 1, 2, 3, 4].map((k) => MARK([WASH[0] - 40 - (k % 3) * 12, WASH[1] + 10 + Math.floor(k / 3) * 12], T_FIVE + 0.1 + k * 0.1, "#bc2528", null, 5));
MOVE(GM, [null, [WASH[0] - 28, WASH[1] - 4]], T_FIVE, 0.6);
{ const rows = [["QUANAH PARKER", "COMANCHE"], ["AMERICAN HORSE", "OGLALA LAKOTA"], ["HOLLOW HORN BEAR", "BRUL&Eacute;"], ["LITTLE PLUME", "BLACKFEET"], ["BUCKSKIN CHARLIE", "UTE"]];
  const el = scr0(`<div style="padding:16px 30px 18px;background:rgba(18,16,12,0.94);border-top:5px solid #c9b48a;box-shadow:0 20px 40px rgba(0,0,0,.55);font-family:Oswald;font-weight:700;color:#f4eedd">
    <div style="font-size:20px;letter-spacing:.32em;color:#c9b48a;margin-bottom:8px">WITH FIVE OTHER CHIEFS</div>
    ${rows.map(([n, t], k) => `<div class="r${k}" style="font-size:30px;letter-spacing:.06em;line-height:1.45;white-space:nowrap"><span style="display:inline-block;width:14px;height:14px;background:#bc2528;border:2px solid #f2ecdc;margin-right:14px;vertical-align:2px"></span>${n} <span style="color:#d9cba8;font-size:22px;letter-spacing:.12em">&middot; ${t}</span></div>`).join("")}</div>`,
    "right:70px;top:240px;");
  tl.fromTo(el, { autoAlpha: 0, x: 30 }, { autoAlpha: 1, x: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, T_FIVE + 0.05); tl.to(el, { autoAlpha: 0, duration: 0.4 }, T_ASK + 1.6);
  [T_QP, T_AH, T_HHB, T_LP, T_BC].forEach((t, k) => PART(el, ".r" + k, t + 0.05)); SFX("tick", T_FIVE + 0.1); }
// "When someone asked Roosevelt": his box pulses; "a man like Geronimo": tag on his mark (before the archive photo on "I wanted to give")
PULSE(BLK("tr"), T_ASK + 0.2, 1.35);
TAGP("GERONIMO", [WASH[0] - 28, WASH[1] - 4], T_GER + 0.1, END + 1, "#bc2528", -110, -44);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22, 25, 28], { show: true });
}
