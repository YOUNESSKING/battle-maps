// K7B (ch7-2), Battle 29 "Geronimo Was Never Caught", CHAPTER 7: at Fort Sill they can see mountains for the first time in eight years; the Kiowa
// and Comanche agree to share the land; the Army settles the Chiricahua in a dozen small villages, each with its headman; cattle, melons, hay,
// houses; but still prisoners of war, unable to sell their own cattle; and Geronimo discovers that he is famous. Style W borrow look (LOCK v2 =
// r22), content only. No gunfire. No fields drawn (STYLE_LOCK 2f: no farms/fields): the villages, the herds and the houses carry the beat.
// Build (from geronimo/): python3 kit/build_scene.py k7b sill ch7-2 ch7-2 --borrow
// Map `sill` (z12, 31.8 px/km). Map px: Fort Sill 1586,966 (painted post), Medicine Bluffs 1545,910, Mount Scott 1202,645, the Wichita Mountains
//   771,598 (LOW, W/NW), Geronimo's village 1717,757 (LOW), the Apache villages 1644,740 (LOW). The twelve villages are SCHEMATIC (spread along
//   the creeks north and east of the post; the real sites are only roughly known).
// FACTS (FACT_NOTES_part2 L): Kiowa-Comanche consent; about a dozen villages each under a headman; cattle herd, melons, hay, houses (1897);
//   still POWs, could not sell their own cattle. Plaque OCT. 1894 (k7a's; no new date spoken: the tag's 1895 is not said).
// Beats (voice pauses, scene s: 2.93-3.48, 6.19-6.49, 10.22-10.57, 11.55-12.19, 15.76-16.26, 17.98-18.27, 20.13-20.68, 23.21-end 23.88):
//   frame 0: the reservation wide, the people's marks at the post, the guard box; "they could see mountains": the light on the Wichita Mountains;
//   "The Kiowa and Comanche": caption; "a dozen small villages": the marks go out, the 12 village marks appear one by one along the creeks;
//   "each with its headman": caption; "cattle": small herd marks by the villages; "built houses": the villages pulse; "still prisoners of
//   war": card + the guard boxes pulse; "could not sell their own cattle": the herds pulse; "Geronimo": tag GERONIMO on his
//   village, the soft light, the camera closes in.
{
const P = "ch7-2";
const T_MTN = at(P, "they could see mountains"), T_KC = at(P, "The Kiowa and Comanche"), T_DOZ = at(P, "a dozen small villages"), T_HEAD = at(P, "each with its headman"),
  T_CAT = at(P, "They raised cattle"), T_HOU = at(P, "built houses"), T_POW = at(P, "still prisoners of war"), T_SELL = at(P, "could not sell their own cattle"),
  T_GER = at(P, "And Geronimo discovered"), T_FAM = at(P, "he was famous");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.1, light: "day" });
const FS = [1586, 966], GV = [1717, 757];
camera([[0, 1400, 800, 1.1], [T_MTN, 1390, 790, 1.12], [T_KC + 0.4, 1360, 780, 1.08, "sine.inOut"], [T_DOZ, 1420, 790, 1.12, "sine.inOut"], [T_HEAD, 1700, 780, 1.3, "sine.inOut"],
  [T_POW, 1700, 790, 1.3], [T_GER + 0.3, 1700, 790, 1.3], [T_GER + 2.2, 1712, 770, 2.4, "power2.inOut"], [END, 1714, 768, 2.5]]);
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
BW.dateNow("OCT. 1894");
BW.legend(T_KC + 0.2, END + 1, [{ name: "US Army", sub: "the post", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners' villages", color: "#bc2528" }]);
// frame 0: the people's marks just north-east of the post, the guard boxes west of it
const A0 = [[1640, 930], [1656, 920], [1672, 934], [1648, 946], [1664, 950], [1680, 920], [1690, 942], [1634, 914]];
const AM = A0.map((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("g1", "allies", [1500, 1000], "infantry", { ech: "" }); SMALL("g1", 0.7);
UNIT("g2", "allies", [1500, 1064], "cavalry", { ech: "" }); SMALL("g2", 0.7);
// "For the first time in eight years, they could see mountains": the soft light on the Wichita Mountains
focus([1010, 610], 170, T_MTN + 0.1, T_KC + 0.6);
// "The Kiowa and Comanche agreed to share the land": caption
B.caption("KIOWA + COMANCHE LAND, SHARED", T_KC + 0.1, T_DOZ - 0.2);
// "a dozen small villages": the people go out, twelve village marks appear one by one along the creeks
const VIL = [[1600, 560], [1660, 640], GV, [1630, 820], [1760, 880], [1840, 700], [1980, 620], [2060, 780], [2000, 940], [1480, 830], [1380, 740], [1780, 1030]];
const VM = VIL.map((p, i) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="26" height="24" viewBox="-13 -14 26 24" style="position:absolute;left:-13px;top:-14px;overflow:visible;filter:drop-shadow(0 2px 3px rgba(0,0,0,.55))">
    <path d="M-10 8 L-10 -2 L0 -11 L10 -2 L10 8 Z" fill="#bc2528" stroke="#f2ecdc" stroke-width="2" stroke-linejoin="round"/></svg></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)", immediateRender: false }, T_DOZ + 0.3 + i * 0.25); return el; });
AM.forEach((m, i) => { MOVE(m, [null, VIL[i % 12]], T_DOZ + 0.1 + i * 0.12, 1.6); tl.to(m, { autoAlpha: 0, duration: 0.4 }, T_DOZ + 1.6 + i * 0.12); });
B.caption("A DOZEN VILLAGES, EACH WITH ITS HEADMAN", T_HEAD + 0.05, T_CAT + 2.4);
// "They raised cattle and melons and hay": small herd marks by the villages
const HERD = (p, t) => { const dots = [[-12, 0], [-4, -5], [5, 1], [12, -4], [0, 7], [-9, 9], [9, 8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#6b4a2a" stroke="#efe6cc" stroke-width="1"/>`).join("");
  const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="40" height="30" viewBox="-20 -15 40 30" style="position:absolute;left:-20px;top:-15px;overflow:visible">${dots}</svg></div>`, p[0], p[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, immediateRender: false }, t); return el; };
const HP = [[1700, 600], [1560, 860], [1900, 760], [2040, 860], [1830, 960], [1450, 760]];
const HD = HP.map((p, i) => HERD(p, T_CAT + 0.4 + i * 0.18));
HD.forEach((h, i) => MOVE(h, [null, [HP[i][0] + 24, HP[i][1] + (i % 2 ? 10 : -8)]], T_CAT + 1.0, 5.0));
// "and built houses": the villages pulse
VM.forEach((v, i) => PULSE(v.firstElementChild.firstElementChild, T_HOU + 0.1 + i * 0.06, 1.3));
// "But they were still prisoners of war": card + the guard boxes pulse
CARD("STILL PRISONERS OF WAR", T_POW + 0.05, T_GER - 0.1);
PULSE(BLK("g1"), T_POW + 0.3, 1.3); PULSE(BLK("g2"), T_POW + 0.45, 1.3);
// "they could not sell their own cattle": the herds pulse (the card stays)
HD.forEach((h, i) => PULSE(h.firstElementChild.firstElementChild, T_SELL + 0.2 + i * 0.07, 1.35));
// "And Geronimo discovered that he was famous": tag on his village, the soft light, the camera closes in
TAGP("GERONIMO", GV, T_GER + 0.4, END + 1, "#bc2528", 18, -46);
focus(GV, 50, T_GER + 0.6, END + 1);
RINGP(GV, T_FAM + 0.1, 12, 34);
if (GD.var.audit) LABEL_AUDIT([1, 4, 7, 10, 13, 16, 19, 22], { show: true });
}
