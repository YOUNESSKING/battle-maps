// K8A (ch8-1), Battle 29 "Geronimo Was Never Caught", CHAPTER 8 STILL A PRISONER: February 1909, Geronimo rides into Lawton to sell bows and
// arrows and gets hold of whiskey; riding home in the dark he falls from his horse and lies out all night in the cold; pneumonia; he dies in the
// post hospital at Fort Sill on the morning of 17 February 1909, about eighty, still a prisoner of war. Shown with restraint: no shake, no slam on
// the death, the box fades slowly. NIGHT: LIGHT with a start value (LIVING dusk at frame 0 -> night on "in the dark" -> morning on "morning").
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from geronimo/): python3 kit/build_scene.py k8a sill ch8-1 ch8-1 --borrow
// Map `sill` (z12, 31.8 px/km). Map px (kit/PLACES.md): old post 1586,966; Lawton (1901, not baked) 1598,1152; Geronimo's village 1717,757 (LOW);
//   Apache villages 1644,740 (LOW); East Cache Creek runs N-S just east of the post (LYT on the creek line at 34.665N). Where he fell is not
//   known exactly ("in a creek", FACT_NOTES_part2 M): the stop on East Cache Creek between Lawton and his village is schematic.
// FACTS (FACT_NOTES_part2 M; FACTCHECK_A): about 11 Feb rode to Lawton, sold bows/arrows, whiskey; fell riding home at night, lay out in the cold
//   until morning; pneumonia; died 17 Feb 1909 at Fort Sill (post hospital); "somewhere around eighty" (as spoken); still a prisoner of war.
//   Plaque FEBRUARY 1909 at frame 0 (spoken at once), 17 FEBRUARY 1909 on "the seventeenth of February".
// r2 (full_r1): +0.9 s retime (0.9 s silence before the first word), title card held to 3.1 s with its panel lifted to rgb(40,33,26) (gate), camera
//   kept at s <= 1.6 (r3: native scale, no soft up-scale; villages, Lawton and the post stay in frame). Voice (measured word starts (r1 timings; add 0.9), faster-whisper base.en on voice_kokoro.wav, scene s; pauses 1.50-1.76, 7.04-7.68, 9.04-9.42, 12.28-12.80,
//   13.92-14.62, 19.24-19.58, 20.38-21.10, 23.22-23.48, 25.20-end 25.97):
//   frame 0: the title card CHAPTER 8 / STILL A PRISONER alone over Fort Sill at dusk (to the pause 1.50): the garrison box at the post, the red
//   family marks at the villages; a small red mounted box leaves the villages; "Geronimo" 1.66: its tag GERONIMO; "Lawton" 3.34: label, the box
//   reaches the town; "bows and arrows" 4.38: tag BOWS AND ARROWS; "Riding home in the dark" 7.84: night falls, the box rides north; "fell" 9.46:
//   it stops at the creek and dims; "lay out all night in the cold" 10.54: a cold pale halo; "Pneumonia" 12.84: it is carried slowly to the post;
//   "post hospital" 15.3: tag; "Fort Sill" 16.36: label; "morning" 17.28: dawn light; "seventeenth of February" 17.88: plaque; the box fades
//   slowly (19.6-21.8); "eighty years old" 21.94: caption ABOUT 80 YEARS OLD; "still a prisoner of war" 23.72: card; the family marks pulse.
{
const P = "ch8-1";
const _p = [at(P, "In February nineteen oh nine"), at(P, "Geronimo rode into"), at(P, "Lawton"), at(P, "bows and arrows"), at(P, "got hold of whiskey"),
  at(P, "Riding home in the dark"), at(P, "he fell from his horse"), at(P, "lay out all night in the cold"), at(P, "Pneumonia set in"),
  at(P, "post hospital at Fort Sill"), at(P, "morning"), at(P, "seventeenth of February"), at(P, "around eighty years old"), at(P, "still a prisoner of war")];   // (phrases checked)
const T_GER = 2.56, T_LAW = 4.24, T_BOWS = 5.28, T_RIDE = 8.74, T_FELL = 10.36, T_LAY = 11.44, T_PNEU = 13.74, T_HOSP = 16.20, T_FS = 17.26, T_MORN = 18.18,
  T_17 = 18.78, T_FEB = 19.46, T_80 = 22.84, T_STILL = 24.62;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.07, light: "dusk", lightK: 0.35 });
["pins", "overlay"].forEach((id) => gsap.set(document.getElementById(id), { filter: "brightness(1) saturate(1)" }));   // r2: a start value for the NIGHT_DIM filter tween (no black flash on the marks)
LIGHT("night", T_RIDE - 0.2, 2.2, 0.6);
LIGHT("morning", T_MORN, 2.2, 0.4);
const POST = [1586, 966], LAW = [1598, 1152], CREEK = LYT(34.665, -98.3725), VIL = [1712, 772];
camera([[0, 1650, 950, 1.5], [T_LAW, 1645, 950, 1.52, "sine.inOut"], [T_FELL + 0.3, 1648, 945, 1.56, "sine.inOut"], [T_PNEU, 1646, 942, 1.57, "none"],
  [T_FS, 1640, 935, 1.6, "sine.inOut"], [T_80, 1650, 922, 1.58, "sine.inOut"], [END, 1650, 920, 1.6, "none"]]);
// helpers (copied from agent C's scenes; SEALP year = SEAL_YR)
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
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">${SEAL_YR}</text></svg>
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
let SEAL_YR = "1909";
CHTITLE(8, "STILL A PRISONER", 3.1).firstElementChild.style.background = "rgb(40,33,26)";   // r2: panel lifted off the gate dark (26,20,16)
BW.dateNow("FEB. 1909");
BW.date("17 FEBRUARY 1909", T_FEB + 0.25); SFX("tick", T_FEB + 0.35);
const ARMIES = [{ name: "US Army", sub: "the Fort Sill garrison", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "prisoners of war at Fort Sill", color: "#bc2528" }];
BW.legend(0, T_STILL - 0.2, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// frame 0: the garrison at the post, the families at the villages (prisoners since 1894)
UNIT("gar", "allies", [POST[0] - 70, POST[1] + 10], "infantry", { ech: "" });
const FAM = [[1640, 742], [1662, 728], [1622, 726], [1700, 748], [1726, 740], [1736, 764]].map((p) => MARK(p, 0, "#bc2528", null, 8));
// Geronimo: one small mounted red box rides from the villages into Lawton (tag on his name)
UNIT("ger", "british", VIL, "cavalry", { ech: "", name: "GERONIMO", nameAt: T_GER + 0.05 }); SMALL("ger", 0.7);
const R_IN = [VIL, [1700, 840], [CREEK[0] + 4, CREEK[1]], [1640, 1040], [LAW[0] + 18, LAW[1] - 30]];
march("ger", R_IN, 0.4, 3.0, DUST);
PLACE_LABEL("Lawton", [LAW[0], LAW[1] + 34], T_LAW + 0.05, { size: 26, dy: 0 });
TAGP("BOWS AND ARROWS", [LAW[0] + 18, LAW[1] - 30], T_BOWS + 0.05, T_BOWS + 2.8, "#6f5a3a", 20, -52);
// "Riding home in the dark, he fell from his horse": north again (no dust at night), stops at the creek on "fell" and dims
const R_OUT = [[LAW[0] + 18, LAW[1] - 30], [1640, 1040], [CREEK[0] - 2, CREEK[1] + 6]];
B.move("ger", T_RIDE + 0.05, 0.85, R_OUT[1][0], R_OUT[1][1]); B.move("ger", T_RIDE + 0.9, 0.7, R_OUT[2][0], R_OUT[2][1]);
tl.fromTo(BLK("ger"), { opacity: 1 }, { opacity: 0.62, duration: 0.9, ease: "sine.out", immediateRender: false }, T_FELL + 0.05);
TAGOUT("ger", T_FELL + 1.2);
// "lay out all night in the cold": a cold pale halo round him (no shake)
{ const c = document.createElementNS(NSs, "circle"); c.setAttribute("cx", CREEK[0] - 2); c.setAttribute("cy", CREEK[1] + 6); c.setAttribute("r", 16);
  Object.entries({ fill: "rgba(190,215,240,.16)", stroke: "#cfe2f4", "stroke-width": 1.6, opacity: 0 }).forEach(([k, v]) => c.setAttribute(k, v)); OVL.appendChild(c);
  tl.to(c, { attr: { opacity: 0.85 }, duration: 0.8 }, T_LAY + 0.05); tl.fromTo(c, { attr: { r: 14 } }, { attr: { r: 24 }, duration: 2.2, ease: "sine.inOut", immediateRender: false }, T_LAY + 0.05);
  tl.to(c, { attr: { opacity: 0 }, duration: 0.7 }, T_PNEU + 0.2); }
// "Pneumonia set in. He died in the post hospital at Fort Sill": carried slowly to the post (no dust); tag + label
B.move("ger", T_PNEU + 0.2, 1.6, POST[0] + 16, POST[1] - 6);
TAGP("POST HOSPITAL", [POST[0] + 16, POST[1] - 6], T_HOSP + 0.05, T_17 + 0.6, "rgba(27,25,20,.88)", 22, -44);
PLACE_LABEL("Fort Sill", [POST[0] - 10, POST[1] + 40], T_FS + 0.05, { size: 28, dy: 0 });
// "on the morning of the seventeenth of February, nineteen oh nine": dawn (LIGHT above), plaque; the box fades slowly (restrained)
tl.to(B.units.ger.el, { autoAlpha: 0, duration: 2.2, ease: "sine.inOut" }, T_FEB + 0.9);
B.caption("ABOUT 80 YEARS OLD", T_80 + 0.05, T_STILL - 0.15);
CARD("STILL A PRISONER OF WAR", T_STILL + 0.05, END + 1);
tl.fromTo(FAM.map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.4, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.06, immediateRender: false }, T_STILL + 0.3);
if (GD.var.audit) LABEL_AUDIT([2, 4, 6, 8.5, 10.5, 13, 15.5, 17.5, 20, 22.5, 25], { show: true });
}
