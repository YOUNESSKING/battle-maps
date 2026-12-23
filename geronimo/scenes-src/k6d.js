// K6D (ch6-6), Battle 29 "Geronimo Was Never Caught", CHAPTER 6: the Army's count of December 1889: of 498 Chiricahua sent east, 119 dead in three
// and a half years, the Carlisle children included, about one in four; Lozen among the dead (it is said); George Crook visits in 1890 and blames
// home-sickness, change of climate and the dreary monotony of empty lives; 1894, after years of petitions, the government agrees to move them west,
// closer to home, but not home. Style W borrow look (LOCK v2 = r22), content only. No gunfire. Deaths = marks fading (restrained).
// Build (from geronimo/): python3 kit/build_scene.py k6d gulf ch6-6 ch6-6 --borrow
// Map `gulf` (z9). Map px: Mount Vernon Barracks 1310,666, Mobile 1299,834 (painted town). The move west leaves at the west edge (schematic).
// ARCHIVE: archive_inserts.json puts the Lozen photo over the map from "Among the dead, it is said, was Lozen" to "Victorio's sister." (~16.0-21.6 s):
//   no key beat in that window (the ledger hides before it; the LOZEN tag shows right after it, on a mark that fades).
// FACTS (FACT_NOTES_part2 J, K; FACTCHECK_A): Dec 1889 report: 498 sent east (Sept 1886 - Dec 1889), 119 dead, about 1 in 4, Carlisle included;
//   Lozen's death at Mount Vernon is traditional ("it is said", spoken); Crook's visit Jan 1890 + his words (spoken, verbatim); 1894 agreement to
//   move to Fort Sill. Plaque DEC. 1889 on "In December eighteen eighty-nine", 1890 on "in eighteen ninety", 1894 on "In eighteen ninety-four".
// Beats (voice pauses, scene s: 3.85-4.44, 7.76-8.07, 11.33-11.69, 13.61-14.20, 15.33-15.97, 18.32-18.75, 21.65-22.10, 25.19-25.59, 27.08-27.45,
//   31.04-31.65, 34.45-34.83, 38.62-39.21, 39.99-end 41.53):
//   frame 0: close on Mount Vernon, the prisoners' marks as k6c ended, THE ARMIES; "In December": plaque; "an Army report counted the dead": caption;
//   "four hundred and ninety-eight": the ledger THE PRISONERS · SEPT 1886 - DEC 1889 (THE ARMIES out), row 498 sent east; "a hundred and nineteen":
//   row 119 dead; "including the children at Carlisle": a thin sepia line points north-east off the map (toward Carlisle); "About one in four":
//   row + every fourth mark fades; (Lozen photo); after it: tag LOZEN on one mark, which fades; "George Crook": his banner on a small blue box
//   west of the post; "eighteen ninety": plaque; "he blamed": the parchment note with his words, each on its words; "eighteen ninety-four":
//   plaque; "years of petitions": three sepia lines leave the post north-east + tag PETITIONS; "agreed to move them": the camera pulls out;
//   "west": the red route leaves the post west to the map edge, the marks start along it; "But not home": caption BUT NOT HOME.
{
const P = "ch6-6";
const T_DEC = at(P, "In December eighteen eighty-nine"), T_REP = at(P, "an Army report counted the dead"), T_498 = at(P, "four hundred and ninety-eight"),
  T_119 = at(P, "a hundred and nineteen"), T_CARL = at(P, "including the children at Carlisle"), T_ONE4 = at(P, "About one in four"),
  T_AMONG = at(P, "Among the dead"), T_VIC = at(P, "Victorio's sister."), T_CROOK = at(P, "George Crook"), T_1890 = at(P, "in eighteen ninety,"), T_BLAME = at(P, "he blamed home-sickness"),
  T_CLIM = at(P, "change of climate"), T_DREARY = at(P, "the dreary monotony"), T_1894 = at(P, "In eighteen ninety-four"), T_PET = at(P, "years of petitions"),
  T_AGREE = at(P, "agreed to move them"), T_WEST = at(P, "west, closer to home"), T_NOT = at(P, "But not home.");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const MV = [1310, 666];
camera([[0, 1318, 688, 2.6], [T_498, 1320, 690, 2.65], [T_ONE4 + 1.0, 1322, 692, 2.8, "sine.inOut"], [T_CROOK - 0.4, 1300, 680, 2.6, "sine.inOut"], [T_1894, 1300, 682, 2.6],   // r1: <= 2.8 (soft beyond)
  [T_AGREE + 2.4, 1180, 700, 1.4, "power2.inOut"], [END, 1170, 700, 1.4]]);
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
BW.dateNow("MAY 1888");
BW.date("DEC. 1889", T_DEC + 0.3); SFX("tick", T_DEC + 0.4);
BW.date("1890", T_1890 + 0.2); SFX("tick", T_1890 + 0.3);
BW.date("1894", T_1894 + 0.2); SFX("tick", T_1894 + 0.3);
const ARMIES = [{ name: "US Army", sub: "the guards", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the prisoners", color: "#bc2528" }];
BW.legend(0, T_498 - 0.3, ARMIES);
{ const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_CROOK + 0.4, END + 1, ARMIES);
// frame 0: the prisoners' marks at the post (k6c's end: 7 + 4), more of them round it (12 in all)
const V0 = [[1296, 690], [1312, 694], [1328, 688], [1302, 706], [1320, 708], [1338, 702], [1288, 676], [1344, 676], [1358, 676], [1344, 690], [1358, 690], [1330, 720]];
const PV = V0.map((p) => MARK(p, 0, "#bc2528", null, 5));
UNIT("gd", "allies", [1268, 720], "infantry", { ech: "" }); SMALL("gd", 0.62);
// "an Army report counted the dead": caption
B.caption("AN ARMY REPORT COUNTS THE DEAD", T_REP + 0.1, T_498 - 0.2);
// the ledger (alone), each row on its words; "including the children at Carlisle": a thin line north-east toward Carlisle
BW.O.ledger.show(T_498 - 0.05, { title: "THE PRISONERS", sub: "Sept. 1886 - Dec. 1889" });
BW.rowParts("red", [["498 ", T_498 + 0.05], ["sent east", T_498 + 1.6]]);
BW.rowParts("red", [["119 ", T_119 + 0.05], ["dead", T_119 + 1.4]]);
BW.rowParts("red", [["about 1 in 4", T_ONE4 + 0.05]]);
BW.O.ledger.hide(T_AMONG - 0.25);
ROUTE_T([[1352, 668], [1420, 610], [1500, 540]], T_CARL + 0.1, 1.2, T_CARL + 3.0, "#463a1e", 2.2);
TAGP("CARLISLE", [1500, 540], T_CARL + 0.6, T_CARL + 2.6, "rgba(27,25,20,.9)", 10, -30);
[2, 6, 9].forEach((k, i) => tl.to(PV[k], { autoAlpha: 0, duration: 1.4, ease: "sine.inOut" }, T_ONE4 + 0.2 + i * 0.45));
// after the Lozen photo: her tag on one mark, which fades (restrained)
TAGP("LOZEN", V0[11], T_CROOK - 0.45, T_CROOK + 2.4, "#bc2528", 12, 6);
tl.to(PV[11], { autoAlpha: 0, duration: 1.6, ease: "sine.inOut" }, T_CROOK + 0.3);
// "When George Crook came to see the prisoners in eighteen ninety": his banner on a small blue box west of the post
UNIT("cr", "allies", [1236, 664], "cavalry", { ech: "", t: T_CROOK - 0.1 }); SMALL("cr", 0.7);
BANNER("crook", "George Crook", "us", "cr", T_CROOK + 0.05, { side: "nw", until: T_1894 + 0.4 });
SFX("hit", T_CROOK + 0.1);
march("cr", [[1236, 664], [1266, 676]], T_CROOK + 0.8, 1.6, { trail: false, dust: false });
// "he blamed home-sickness, change of climate, and the dreary monotony of empty lives": the note, each part on its words
{ const N = NOTE("GEORGE CROOK, 1890", `<span class="a">&ldquo;home-sickness,</span><span class="b"> change of climate,</span><span class="c"> and the dreary monotony of empty lives&rdquo;</span>`, T_BLAME + 0.4, T_1894 - 0.1, 760, 44);
  PART(N, ".b", T_CLIM + 0.05); PART(N, ".c", T_DREARY + 0.05); }
// "after years of petitions": three sepia lines leave the post north-east + tag
[0, 1, 2].forEach((i) => ROUTE_T([[1346, 660 + i * 8], [1420 + i * 10, 600 + i * 6], [1520 + i * 14, 540 + i * 8]], T_PET + 0.1 + i * 0.3, 1.4, T_PET + 3.4, "#463a1e", 1.8));
TAGP("PETITIONS", [1450, 590], T_PET + 0.4, T_PET + 3.2, "rgba(27,25,20,.9)", 12, -36);
// "the government finally agreed to move them, west": the camera pulls out; the red route leaves west to the map edge; the marks start along it
const WR = [[MV[0] - 30, MV[1] + 4], [1000, 690], [600, 700], [160, 690]];
ROUTE_T(WR, T_WEST - 0.1, 2.2, END + 1, "#bc2528", 3.0);
const LIVE = PV.filter((_, k) => ![2, 6, 9, 11].includes(k));
LIVE.forEach((m, i) => MOVE(m, [null, [1250 - i * 22, 690 + (i % 2) * 12]], T_WEST + 0.2 + i * 0.08, 2.4));
B.caption("BUT NOT HOME", T_NOT + 0.05, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 22, 26, 30, 34, 38, 41], { show: true });
}
