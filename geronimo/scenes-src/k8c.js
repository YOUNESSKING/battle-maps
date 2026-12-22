// K8C (ch8-4), Battle 29 "Geronimo Was Never Caught", CHAPTER 8: 2 April 1913 the survivors split in two: about 180 by train to the Mescalero
// Apache reservation in New Mexico (Naiche and Chatto among them); about 80 stay in Oklahoma on small scattered farms, the last released March
// 1914; Naiche at Mescalero until 1919, Chatto until 1934; about 500 sent east in 1886, about 260 (some born since) came out; 27 years; some born
// prisoners. Style W borrow look (LOCK v2 = r22), content only. No gunfire, no smoke preset.
// Build (from geronimo/): python3 kit/build_scene.py k8c usa ch8-4 ch8-4 --borrow
// Map `usa` (z6, 0.50 px/km). Map px: Fort Sill 1332,802; Mescalero 996,884. The train is ONE schematic arc (the line is not drawn as a fact).
// FACTS (FACT_NOTES_part2 N; FACTCHECK_A ch8-4): 2 April 1913 "the Parting"; about 180 to Mescalero / about 80 stayed (sources 163-190 / 67-81:
//   the safe round numbers, as spoken); last released 7 March 1914 (plaque MARCH 1914: no day spoken); Naiche d. 1919, Chatto d. 1934 (both at
//   Mescalero); about 500 sent east, about 260 at release incl. births (as spoken); 27 years. Chatto (an 1886 scout) is tagged on a RED mark here:
//   in 1913 he was one of the released prisoners.
// ARCHIVE INSERT (archive_inserts.json ch8-4): Naiche's photo covers the map from "Naiche lived at Mescalero" to "until nineteen nineteen,"
//   (~22.1-25.0 s): no beat inside that window (the map only drifts).
// Voice (measured word starts, scene s; pauses 2.34-2.68, 4.06-4.78, 10.26-10.68, 12.38-13.08, 15.50-15.96, 17.72-18.14, 21.80-22.28,
//   27.60-28.20, 31.94-32.42, 34.06-34.40, 35.92-36.56, 39.44-39.88, 41.82-end 42.49):
//   frame 0: the red marks at Fort Sill, plaque 1913; "second of April, nineteen thirteen" 1.36: plaque 2 APRIL 1913; "split in two" 3.06: the marks
//   part into two groups; "About a hundred and eighty" 4.9: card ABOUT 180; "boarded a train" 5.44: the west group rides the arc west (red ink trace,
//   steady); "Mescalero" 7.22: label; "Naiche" 10.48 / "Chatto" 11.26: tags; "About eighty" 13.22: card ABOUT 80, the east group pulses; "Oklahoma"
//   14.62: label; "small, scattered farms" 16.06: the east marks spread out; "March nineteen fourteen" 20.18: plaque MARCH 1914, they pulse;
//   [insert 22.1-25.0]; "Chatto until nineteen thirty-four" 25.6: caption; "About five hundred" 27.7: THE ARMIES out, the ledger THE CHIRICAHUA
//   PRISONERS OF WAR / 1886 - 1914, rows on "five hundred ... sent east", "two hundred and sixty ... came out", "twenty-seven years", "born prisoners".
{
const P = "ch8-4";
const _p = [at(P, "second of April"), at(P, "split in two"), at(P, "About a hundred and eighty"), at(P, "boarded a train"), at(P, "Mescalero Apache reservation"),
  at(P, "Naiche and Chatto among them"), at(P, "About eighty chose to stay in Oklahoma"), at(P, "small scattered farms"), at(P, "March nineteen fourteen"),
  at(P, "Chatto until nineteen thirty-four"), at(P, "About five hundred had been sent east"), at(P, "About two hundred and sixty, some born since, came out"),
  at(P, "twenty-seven years"), at(P, "born prisoners")];   // (phrases checked)
const T_1913 = 1.36, T_SPLIT = 3.06, T_180 = 4.9, T_TRAIN = 5.44, T_MES = 7.22, T_NAI = 10.48, T_CHA = 11.26, T_80 = 13.22, T_OK = 14.62, T_FARM = 16.06,
  T_REL = 19.3, T_1914 = 20.18, T_INS0 = 22.1, T_INS1 = 25.1, T_CHA2 = 25.6, T_500 = 27.7, T_SENT = 29.6, T_260 = 32.56, T_CAME = 34.28, T_27 = 38.14,
  T_YRS = 38.46, T_SOME = 39.84, T_BORN = 40.66;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const FS = [1332, 802], MES = [996, 884];
camera([[0, 1270, 830, 2.6], [T_SPLIT, 1262, 832, 2.55, "none"], [T_TRAIN + 0.4, 1165, 850, 2.0, "power2.inOut"], [T_CHA + 1.0, 1170, 848, 2.05, "none"],
  [T_80 + 0.4, 1290, 820, 2.6, "power2.inOut"], [T_INS0, 1285, 822, 2.65, "none"], [T_CHA2 - 0.3, 1170, 850, 1.95, "sine.inOut"], [T_500 + 0.4, 1175, 855, 1.6, "sine.inOut"],
  [END, 1180, 860, 1.5, "none"]]);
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
BW.dateNow("1913");
BW.date("2 APRIL 1913", T_1913 + 0.4); SFX("tick", T_1913 + 0.5);
BW.date("MARCH 1914", T_1914 + 0.4); SFX("tick", T_1914 + 0.5);
BW.legend(0, T_500 - 0.3, [{ name: "Chiricahua Apache", sub: "the prisoners of war, 1913", color: "#bc2528" }]);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
// frame 0: the survivors at Fort Sill
const OW = [[-14, -6], [-20, 4], [-10, 8], [-24, -2], [-16, 14], [-6, -2]], OE = [[8, -6], [14, 4], [6, 8], [18, -4]];
const GW = OW.map(([dx, dy]) => MARK([FS[0] + dx * 0.7, FS[1] + dy * 0.7], 0, "#bc2528", null, 7));
const GE = OE.map(([dx, dy]) => MARK([FS[0] + dx * 0.7, FS[1] + dy * 0.7], 0, "#bc2528", null, 7));
// "the survivors split in two": the groups part
GW.forEach((m, i) => tl.to(m, { left: FS[0] + OW[i][0] - 14, top: FS[1] + OW[i][1], duration: 1.0, ease: "sine.inOut" }, T_SPLIT + 0.1));
GE.forEach((m, i) => tl.to(m, { left: FS[0] + OE[i][0] + 8, top: FS[1] + OE[i][1], duration: 1.0, ease: "sine.inOut" }, T_SPLIT + 0.1));
// "About a hundred and eighty boarded a train for the Mescalero Apache reservation in New Mexico": card; the west group rides the arc west
CARD("ABOUT 180", T_180 + 0.05, T_MES + 2.4);
const ARC = []; { const a = [FS[0] - 24, FS[1]], b = [MES[0] + 6, MES[1]], c = [1180, 930]; for (let k = 0; k <= 18; k++) { const u = k / 18; ARC.push([(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]); } }
const TV0 = T_TRAIN + 0.2, TVD = 3.6;
ROUTE_T(ARC, TV0, TVD, T_80 + 0.5, "#bc2528", 3.0);
GW.forEach((m, i) => MOVE(m, [null, ...ARC.slice(1).map(([x, y]) => [x + OW[i][0] * 0.5 + 10, y + OW[i][1] * 0.5])], TV0 + i * 0.1, TVD - 0.1));
PLACE_LABEL("Mescalero", [MES[0] + 4, MES[1] - 22], T_MES + 0.05, { size: 28, dy: 0, hold: 4.5 });
TAGP("NAICHE", [MES[0] - 2, MES[1] - 3], T_NAI + 0.05, T_80 - 0.1, "#bc2528", -110, 12);
TAGP("CHATTO", [MES[0] + 8, MES[1] + 7], T_CHA + 0.05, T_80 - 0.1, "#bc2528", 20, 12);
// "About eighty chose to stay in Oklahoma, on small scattered farms": card; label; the east marks spread out
CARD("ABOUT 80", T_80 + 0.05, T_FARM + 2.2);
tl.fromTo(GE.map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.4, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.05, immediateRender: false }, T_80 + 0.3);
PLACE_LABEL("Oklahoma", [FS[0] + 10, FS[1] - 30], T_OK + 0.05, { size: 28, dy: 0 });
const SPREAD = [[30, -24], [44, 18], [10, 30], [52, -6]];
GE.forEach((m, i) => tl.to(m, { left: FS[0] + SPREAD[i][0], top: FS[1] + SPREAD[i][1], duration: 1.6, ease: "sine.inOut" }, T_FARM + 0.1));
// "the last of them were not released until March nineteen fourteen": plaque (above), they pulse
tl.fromTo(GE.map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.45, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.06, immediateRender: false }, T_1914 + 0.4);
// [archive insert ~22.1-25.0: Naiche's photo] "Chatto until nineteen thirty-four": caption after the insert
B.caption("AT MESCALERO: NAICHE UNTIL 1919 &middot; CHATTO UNTIL 1934", T_CHA2 + 0.05, T_500 - 0.2);
tl.fromTo(GW.map((m) => m.querySelector(".dot")), { scale: 1 }, { scale: 1.4, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", stagger: 0.05, immediateRender: false }, T_CHA2 + 0.3);
// "About five hundred had been sent east in eighteen eighty-six ... twenty-seven years. Some of them had been born prisoners.": the ledger
BW.O.ledger.show(T_500 - 0.05, { title: "THE CHIRICAHUA PRISONERS OF WAR", sub: "1886 \u2013 1914" });
BW.rowParts("red", [["about 500 ", T_500 + 0.6], ["sent east in 1886", T_SENT + 0.05]]);
BW.rowParts("red", [["about 260 ", T_260 + 0.1], ["came out, some born since", T_CAME + 0.05]]);
BW.rowParts("red", [["27 years ", T_27 + 0.1], ["prisoners of war", T_YRS + 0.3]]);
BW.rowParts("red", [["some ", T_SOME + 0.1], ["born prisoners", T_BORN + 0.05]]);
if (GD.var.audit) LABEL_AUDIT([2, 4.5, 7, 9.5, 12, 14.5, 17, 19.5, 21.5, 26, 29, 33, 36, 39, 41.5], { show: true });
}
