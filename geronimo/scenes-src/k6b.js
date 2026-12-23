// K6B (ch6-3), Battle 29 "Geronimo Was Never Caught", CHAPTER 6: tuberculosis at Carlisle; by the end of 1889 some thirty of the Chiricahua children
// had died there; others were sent home only when already dying; an Army officer who visited the prisoners that year: all were constantly fearful
// of losing the rest. Style W borrow look (LOCK v2 = r22), content only. No gunfire. Deaths = marks fading (restrained, no slam, no shake).
// Build (from geronimo/): python3 kit/build_scene.py k6b usa ch6-3 ch6-3 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: Carlisle 2297,484, Washington 2304,561 (painted town), Mount Vernon Barracks 1805,995, Mobile 1803,1016
//   (painted town). The route home = schematic (sepia ink by LLYT).
// FACTS (FACT_NOTES_part2 J; FACTCHECK_A): about 110 sent (spoken in ch6-1); some thirty dead at Carlisle by the end of 1889 (spoken); the officer's
//   words are the spoken quote. Plaque APRIL 1887 at frame 0 (k6a's last), 1889 on "By the end of eighteen eighty-nine" (no day spoken).
// Beats (voice pauses, scene s: 2.61-3.21, 4.78-5.17, 8.65-9.13, 11.23-11.53, 13.23-14.02, 16.89-17.33, 23.82-end 24.49):
//   frame 0: close on Carlisle, the students' marks as k6a ended, THE ARMIES; "Tuberculosis": caption + the soft light; "eighteen eighty-nine":
//   plaque; "some thirty": the ledger CARLISLE · CHIRICAHUA STUDENTS (THE ARMIES out), rows ABOUT 110 SENT / ABOUT 30 DEAD BY END OF 1889;
//   "had died at Carlisle": four marks fade, one by one; "sent home": the camera pulls out, two marks travel the sepia route south to Mount
//   Vernon; "already dying": they dim; "An Army officer": a small blue box at Mount Vernon, the prisoners' marks there; "so many of their
//   children": the parchment note with his words.
{
const P = "ch6-3";
const T_TB = at(P, "Tuberculosis"), T_1889 = at(P, "By the end of eighteen eighty-nine"), T_30 = at(P, "some thirty"), T_DIED = at(P, "had died at Carlisle"),
  T_HOME = at(P, "sent home to their families"), T_DYING = at(P, "already dying"), T_OFF = at(P, "An Army officer"), T_SOMANY = at(P, "so many of their children");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const CARL = [2297, 484], MV = [1805, 995];
camera([[0, 2252, 556, 2.3], [T_TB + 0.4, 2276, 506, 2.4, "sine.inOut"], [T_HOME, 2278, 506, 2.45], [T_HOME + 2.2, 2040, 760, 1.3, "power2.inOut"], [T_OFF, 2010, 780, 1.3],
  [T_SOMANY + 0.5, 1836, 930, 2.0, "sine.inOut"], [END, 1830, 934, 2.1]]);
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
BW.dateNow("APRIL 1887");
BW.date("1889", T_1889 + 0.3); SFX("tick", T_1889 + 0.4);
const ARMIES = [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners + their children", color: "#bc2528" }];
BW.legend(0, T_30 - 0.3, ARMIES);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_HOME + 0.8, END + 1, ARMIES);
// frame 0: the students' marks at Carlisle (k6a's end positions)
const S0 = [[2290, 470], [2304, 466], [2296, 456], [2310, 478], [2282, 486], [2318, 462], [2284, 458], [2316, 490], [2300, 496]];
const ST = S0.map((p) => MARK(p, 0, "#bc2528", null, 4));
// "Tuberculosis spread through the dormitories": caption + the soft light
B.caption("TUBERCULOSIS IN THE DORMITORIES", T_TB + 0.1, T_TB + 2.5);
focus([2300, 476], 40, T_TB + 0.3, T_30);
// "some thirty of those Chiricahua children had died at Carlisle": the ledger (alone), the marks fade one by one
BW.O.ledger.show(T_30 - 0.05, { title: "CARLISLE", sub: "Chiricahua students" });
BW.rowParts("red", [["about 110 sent", T_30 + 0.05]]);
BW.rowParts("red", [["~30 ", T_30 + 0.2], ["dead by end of 1889", T_DIED + 0.05]]);
BW.O.ledger.hide(T_HOME + 0.6);
[1, 4, 6, 8].forEach((k, i) => tl.to(ST[k], { autoAlpha: 0, duration: 1.4, ease: "sine.inOut" }, T_DIED + 0.2 + i * 0.5));
// "others were sent home to their families only when they were already dying": the camera pulls out; two marks travel the route south (sepia)
const RT = [[2296, 500], ...LLYT([[39.6, -78.6], [37.3, -81.0], [35.0, -84.3], [32.8, -86.8]]), [MV[0] + 14, MV[1] - 10]];
const H0 = T_HOME + 0.2, HD = (T_DYING + 1.2) - H0;
ROUTE_T(RT, H0, HD, END + 1, "#463a1e", 2.6);
const HOME = [0, 1].map((i) => MARK(RT[0], H0 - 0.1 + i * 0.1, "#bc2528", null, 5));
HOME.forEach((m, i) => MOVE(m, [null, ...RT.slice(1, -1).map(([x, y]) => [x + i * 8, y]), [MV[0] + 14 + i * 14, MV[1] - 12]], H0 + i * 0.25, HD - 0.3));
HOME.forEach((m, i) => tl.to(m, { autoAlpha: 0.45, duration: 1.2, ease: "sine.inOut" }, T_DYING + 0.9 + i * 0.3));
// "An Army officer who visited the prisoners that year": the prisoners at Mount Vernon + a small blue box
const PV = [[1790, 975], [1804, 971], [1818, 977], [1796, 987], [1828, 987], [1782, 990]];
PV.forEach((p, i) => MARK(p, T_OFF - 0.2 + i * 0.06, "#bc2528", null, 5));
UNIT("off", "allies", [1752, 955], "infantry", { ech: "", t: T_OFF + 0.05 }); SMALL("off", 0.62);
TAGP("AN ARMY OFFICER, 1889", [1752, 955], T_OFF + 0.2, T_SOMANY - 0.1, "#2c57b7", -120, -54);
// "so many of their children had died away at school ...": the note with his words
NOTE("AN ARMY OFFICER, 1889", "&ldquo;so many of their children had died away at school that all were constantly fearful of losing the rest&rdquo;", T_SOMANY + 0.05, END + 1, 230, 44);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
