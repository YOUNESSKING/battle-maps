// K1D (ch1-6), Battle 29 "Geronimo Was Never Caught", CHAPTER 1: the talks last two nights; the trader Robert Tribolet sells mescal; on the night
// of the 28th Geronimo and Naiche slip away into the mountains with about forty people; Chihuahua's people go on to Fort Bowie and on to Florida;
// President Cleveland rejects Crook's terms (unconditional surrender); Crook asks to be relieved; teaser: a general of soldiers, thousands of them.
// NIGHT scene (LIGHT with a start value: LIVING dusk at frame 0 -> night). Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from geronimo/): python3 kit/build_scene.py k1d border ch1-6 ch1-6 --borrow
// Map `border` (z9). Map px: Embudos 1451,845 (LOW), Fort Bowie 1373,385, Fronteras 1326,918 (painted town), the 1854 line at y ~733 here.
// FACTS (FACT_NOTES_part1 B): night of 27-28 March 1886 (script: "the twenty-eighth"; NPS says 30 March [H]); Tribolet sold mescal ("it was said");
//   Geronimo + Naiche with a small group ("about forty", as spoken); Chihuahua's 77 reached Fort Bowie 2 April, left for Fort Marion, Florida 7 April;
//   Cleveland wanted an unconditional surrender; Crook asked to be relieved (Miles took command in April: ch2-1).
// Beats (voice pauses, scene s: 1.31-1.77, 4.59-4.90, 6.15-6.45, 8.64-9.35, 15.32-15.96, 18.13-18.50, 19.87-20.28, 21.12-21.43, 24.69-25.23,
//   27.46-28.08, 29.65-30.14, 32.77-33.10, 36.54-36.89, 37.87-end 39.38):
//   frame 0: the Embudos camp at dusk (Crook's banner, the blue boxes, the red boxes + family marks), plaque 25 MARCH 1886; "two nights": the light
//   goes to night; "Robert Tribolet": a tan wagon mark + tag beside the red camp; "mescal": it pulses; "across the border": the line glows;
//   "the night of the twenty-eighth": plaque 28 MARCH 1886; "slipped away into the mountains": Geronimo's and Naiche's boxes + marks run south-east
//   into the dark mountains (fast, dust); "about forty people": card; "Chihuahua's people": three red boxes + tag CHIHUAHUA ride north with a blue
//   escort to Fort Bowie (camera pulls out, dawn); "to Florida": a thin red arrow off the east edge + label; "rejected": wax seal TERMS REJECTED;
//   "unconditional surrender": caption; "Crook asked to be relieved": his banner fades; "thousands of them": blue boxes step in round Fort Bowie.
{
const P = "ch1-6";
const T_TWO = at(P, "It lasted two nights"), T_TRI = at(P, "Robert Tribolet"), T_MES = at(P, "mescal"), T_ACROSS = at(P, "across the border"),
  T_28 = at(P, "the night of the twenty-eighth"), T_SLIP = at(P, "slipped away into the mountains"), T_40 = at(P, "about forty people"),
  T_CHI = at(P, "Chihuahua's people"), T_FLA = at(P, "from there to Florida"), T_WASH = at(P, "In Washington"), T_REJ = at(P, "rejected Crook's terms"),
  T_UNC = at(P, "an unconditional surrender"), T_REL = at(P, "Crook asked to be relieved"), T_DIFF = at(P, "a very different kind of general"),
  T_THOU = at(P, "thousands of them");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "dusk", lightK: 0.4 });
LIGHT("night", 0.6, 2.6, 0.6);
LIGHT("morning", T_CHI + 1.2, 3.0, 0.4);
LIGHT("day", T_REJ + 0.5, 2.5);
const BOWIE = [1373, 385];
camera([[0, 1460, 860, 1.7], [T_28, 1475, 870, 1.72], [T_SLIP + 1.2, 1530, 930, 1.5, "power2.inOut"], [T_CHI + 0.2, 1525, 925, 1.5],
  [T_CHI + 4.2, 1430, 640, 1.0, "power2.inOut"], [T_THOU, 1420, 600, 1.05, "sine.inOut"], [END, 1410, 560, 1.12, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const SMALL = (id) => gsap.set(BLK(id), { scale: 0.74 });
const DUST = { trail: false, dustSize: 18, dustOp: 0.35 };
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const MARK = (p, t, col = "#bc2528", r = 8) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0">
  <div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${col};border:2px solid #f2ecdc;box-shadow:0 2px 4px rgba(0,0,0,.55)"></div></div>`, p[0], p[1], {}));
  if (t > 0) { gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, t); } else gsap.set(el, { autoAlpha: 1 }); return el; };
const MOVE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "sine.inOut" }, t + (k - 1) * dur / (pts.length - 1)); };
const CARD = (txt, t, until) => { const c = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:64px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">${txt}</div>`, "", 820, t, until);
  c.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; return c; };
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("25 MARCH 1886");
const ARMIES = [{ name: "US Army", sub: "Crook's column + scouts", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "the band", color: "#bc2528" }];
BW.legend(0, T_40 - 0.2, ARMIES); { const LG = [...BW.O.root.querySelectorAll(".legend")].pop(); tl.getTweensOf(LG).filter((tw) => tw.startTime() < 0.05).forEach((tw) => tw.kill()); gsap.set(LG, { autoAlpha: 1, opacity: 1, y: 0 }); }
BW.legend(T_40 + 3.2, END + 1, ARMIES);
// frame 0: the Embudos camp (as k1c ended): Crook's column north-west, the band south-east
const BL0 = { cr1: [1405, 805], cr2: [1360, 755], sc1: [1330, 830], sc2: [1300, 770], sc3: [1360, 880] };
UNIT("cr1", "allies", BL0.cr1, "cavalry", { ech: "" }); UNIT("cr2", "allies", BL0.cr2, "cavalry", { ech: "" });
["sc1", "sc2", "sc3"].forEach((id) => UNIT(id, "allies", BL0[id], "infantry", { ech: "" }));
const CB = BANNER("crook", "George Crook", "us", "cr1", 0, { side: "nw", until: T_REL + 0.6, pop: 1.4, bright: 1.18 });
const RD0 = { ger: [1500, 885], nai: [1530, 840], rb4: [1560, 920] };
Object.entries(RD0).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "", ...(id === "ger" ? { name: "GERONIMO", nameAt: T_SLIP - 0.6 } : id === "nai" ? { name: "NAICHE", nameAt: T_SLIP - 0.3 } : {}) }); SMALL(id); });
const CH0 = { ch1: [1480, 950], ch2: [1520, 975], ch3: [1450, 1000] };
Object.entries(CH0).forEach(([id, p]) => { UNIT(id, "british", p, "cavalry", { ech: "" }); SMALL(id); });
const FAM = [[1585, 868], [1600, 892], [1578, 900], [1550, 960], [1572, 980]].map((p) => MARK(p, 0));
// "A trader named Robert Tribolet sold them mescal": a tan wagon mark + tag beside the red camp; "mescal": it pulses
UNIT("tri", "allies", [1620, 940], "supply", { ech: "", t: T_TRI - 0.05, name: "ROBERT TRIBOLET &middot; TRADER", nameAt: T_TRI + 0.05 });
BLK("tri").style.filter = "grayscale(1) sepia(0.7) brightness(1.2)"; { const g = B.units.tri.el.querySelector(".tag"); g.style.background = "#7a6a4c"; }
PULSE(BLK("tri"), T_MES + 0.1, 1.25); TAGOUT("tri", T_TRI + 3.6);
// "about what would happen to them across the border": the line glows gold
{ const BL = LLYT([[31.333, -110.6], [31.333, -108.208], [31.783, -108.208]]), g = document.createElementNS(NSs, "path");
  g.setAttribute("d", "M" + BL.map((q) => q.join(" ")).join(" L")); Object.entries({ fill: "none", stroke: "#f0cf6e", "stroke-linecap": "round", opacity: 0, "stroke-width": 3 / 1.7 }).forEach(([k, v]) => g.setAttribute(k, v));
  g.style.filter = "drop-shadow(0 0 3px #f0cf6e)"; OVL.appendChild(g); const L = g.getTotalLength(); gsap.set(g, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(g, { opacity: 0.85, duration: 0.2 }, T_ACROSS); tl.to(g, { attr: { "stroke-dashoffset": 0 }, duration: 1.4, ease: "sine.inOut" }, T_ACROSS); tl.to(g, { opacity: 0, duration: 0.8 }, T_ACROSS + 3.0); }
// "On the night of the twenty-eighth": plaque; "Geronimo and Naiche slipped away into the mountains": their boxes + the family marks run
//   south-east into the dark mountains (fast, dust); tags on their names
BW.date("28 MARCH 1886", T_28 + 0.3); SFX("tick", T_28 + 0.4);
const RD1 = { ger: [1640, 1080], nai: [1690, 1030], rb4: [1720, 1110] };
Object.keys(RD0).forEach((id, i) => march(id, [RD0[id], [RD0[id][0] + 60, RD0[id][1] + 80], RD1[id]], T_SLIP + 0.1 + i * 0.1, 2.6, { trail: false, dustSize: 24, dustOp: 0.5 }));
FAM.forEach((m, i) => MOVE(m, [null, [1655 + i * 14, 1065 + (i % 3) * 22]], T_SLIP + 0.3 + i * 0.08, 2.6));
TAGOUT("ger", T_SLIP + 3.2); TAGOUT("nai", T_SLIP + 3.2);
CARD("ABOUT 40 PEOPLE", T_40 + 0.05, T_CHI - 0.2);
tl.to([B.units.ger.el, B.units.nai.el, B.units.rb4.el], { autoAlpha: 0, duration: 0.8 }, T_CHI + 3.0);
FAM.forEach((m) => tl.to(m, { autoAlpha: 0, duration: 0.8 }, T_CHI + 3.0));
// "Chihuahua's people went on to Fort Bowie": tag CHIHUAHUA; they ride north with a blue escort (cr2); dawn
const CHN = (() => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div class="tg" style="position:absolute;left:26px;top:-14px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:18px;letter-spacing:.12em;color:#f4eedd;background:#bc2528;padding:2px 9px">CHIHUAHUA&rsquo;S PEOPLE</div></div>`, CH0.ch1[0], CH0.ch1[1], {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_CHI + 0.05); return el; })();
const NB = { ch1: [1395, 470], ch2: [1430, 500], ch3: [1360, 505] };
Object.keys(CH0).forEach((id, i) => march(id, [CH0[id], [1440 + (i - 1) * 40, 800], [1420 + (i - 1) * 40, 650], NB[id]], T_CHI + 0.3 + i * 0.12, 5.0, DUST));
MOVE(CHN, [CH0.ch1, [1440, 800], [1420, 650], NB.ch1], T_CHI + 0.3, 5.0); tl.to(CHN, { autoAlpha: 0, duration: 0.4 }, T_CHI + 3.6);
march("cr2", [BL0.cr2, [1350, 650], [1320, 470]], T_CHI + 0.5, 4.8, DUST);
// "and from there to Florida": a thin red arrow east off the map + label
arw({ pts: [[1460, 470], [1900, 440], [2400, 430], [2860, 420]], side: "rome", t: T_FLA + 0.1, dur: 1.6, width: AW(1.0, 9) });
PLACE_LABEL("to Florida", [2120, 432], T_FLA + 1.0, { size: 30, dy: -46 });
// "In Washington, President Grover Cleveland rejected Crook's terms": the wax seal (screen), alone
{ let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const SEAL = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">1886</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:30px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 18px;border:2px solid #efe6cc">TERMS REJECTED</div>
    <div style="font-family:Oswald;font-weight:700;font-size:19px;letter-spacing:.24em;color:#efe6cc;background:rgba(27,25,20,.85);padding:2px 12px">PRESIDENT CLEVELAND &middot; WASHINGTON</div>
    <div class="unc" style="font-family:Oswald;font-weight:700;font-size:34px;letter-spacing:.14em;color:#f7f3ea;background:rgb(18,16,12);padding:6px 22px;border-top:4px solid #c9b48a;margin-top:8px">UNCONDITIONAL SURRENDER</div></div>`,
    "left:1150px;top:250px;display:flex;justify-content:center;");
  tl.fromTo(SEAL, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, T_REJ + 0.05);
  const U = SEAL.querySelector(".unc"); gsap.set(U, { autoAlpha: 0 }); tl.fromTo(U, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, immediateRender: false }, T_UNC + 0.1);
  tl.to(SEAL, { autoAlpha: 0, duration: 0.4 }, T_REL - 0.05); SFX("hit", T_REJ + 0.37); }
// "Crook asked to be relieved": his banner fades (BANNER until); the scouts leave the frame edge-wise
PULSE(BLK("cr1"), T_REL + 0.1, 1.15);
["sc1", "sc2", "sc3"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.8 }, T_DIFF + 0.4 + i * 0.12));
// "And the Army sent a very different kind of general": the "?" banner at Fort Bowie (his name comes in ch2-1, Miles)
BANNER("miles", "Nelson Miles", "us", [1385, 440], T_DIFF + 0.05, { side: "ne", myst: END + 30 });
// the trader leaves (no idle marks)
tl.to(B.units.tri.el, { autoAlpha: 0, duration: 0.6 }, T_CHI + 0.4);
// "less in scouts than in soldiers, thousands of them": blue boxes step in round Fort Bowie (a teaser for ch2)
const MANY = [[1250, 330], [1300, 470], [1470, 330], [1520, 470], [1200, 430], [1580, 380], [1440, 560]];
MANY.forEach((p, i) => UNIT("m" + i, "allies", p, i % 2 ? "infantry" : "cavalry", { ech: "", t: T_THOU + 0.05 + i * 0.12 }));
["ch1", "ch2", "ch3"].forEach((id, i) => tl.to(B.units[id].el, { autoAlpha: 0, duration: 0.8 }, T_REJ + 0.2 + i * 0.1));
march("cr1", [BL0.cr1, [1400, 600], [1360, 430]], T_REL + 0.6, 4.0, DUST);
if (GD.var.audit) LABEL_AUDIT([2, 8, 14, 20, 26, 32, 38], { show: true });
}
