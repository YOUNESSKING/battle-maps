// K4C (ch4-5, ch4-6), Battle 27 "After the Little Bighorn", CHAPTER 4: "sell or starve" (the Act of 15 Aug 1876) and the September 1876
// commission that went from agency to agency; about ten percent signed. Style W borrow look (LOCK v2 = r22), content only. No gunfire.
// Build (from littlebighorn/): python3 kit/build_scene.py k4c plains ch4-5 ch4-6 --borrow
// Map `plains` (z7, 1.17 px/km). Map px (kit/PLACES.md): Red Cloud Agency 1492,1182, Spotted Tail Agency 1555,1160, Standing Rock 1747,747,
//   Cheyenne River Agency (44.75N 100.45W, LYT) 1764,921, Black Hills ~1480,1010. Sitting Bull (Sept 1876, north of the Yellowstone) ~1360,560 and
//   Crazy Horse (the Powder River country) ~1170,940: schematic positions, tags only.
// FACTS (FACT_NOTES 93-97, 243): Act of 15 Aug 1876 (19 Stat. 192): "hereafter there shall be no appropriation made for the subsistence of the
//   Sioux" unless they cede the Black Hills (card = the spoken words "no appropriation made for the subsistence of the Sioux"); passed AFTER Little
//   Bighorn (the script says "after the battle", OK). Manypenny commission Sept 1876 visited the agencies (Red Cloud, Spotted Tail, then the
//   Missouri agencies); many chiefs signed by mark; SCOTUS (1980): only about 10% of adult males signed; the treaty needed three-fourths.
//   Plaque: AUG. 1876 / SEPT. 1876 (short forms: the long month names overflow the plaque).
// Voice (scene s; pauses 2.49-3.19, 5.10-5.41, 8.77-9.29, 14.05-14.35, 16.16-16.78, 21.19-21.37, 22.87-23.54, 26.18-26.61, 27.93-28.78 | ch4-6
//   28.76: 29.53-29.75, 34.00-34.61, 36.57-37.12, 37.71-38.03, 39.70-40.34, 42.24-42.54, 43.96-44.25, 45.15-45.65, 47.56-48.08, 52.44-52.65, 54.15-).
// Beats: "Congress": wax seal CONGRESS 1876; "August": plaque; "Indian rations": blue ration wagons at the agencies; "no appropriation made for
//   the subsistence of the Sioux": the parchment note (the law's words); "the Black Hills": label + light; "most Lakota lived at the agencies":
//   red boxes at the agencies, rings; "rations to eat": the wagons pulse; "the buffalo were going": a herd of dark marks in the west fades away;
//   "Sell or starve": the card. ch4-6 "September": plaque; "a new commission went from agency to agency": a blue box (tag COMMISSION) rides from
//   agency to agency, a ring on each arrival; "a document already written": the parchment sheet; "Many did": ink marks beside the red boxes;
//   "Sitting Bull and Crazy Horse": red boxes far to the west with their tags; "never asked": they pulse; "the treaty's three-fourths": the
//   ledger THE BLACK HILLS AGREEMENT 1876, row "needed: 75% of adult men"; "The Supreme Court": wax seal SUPREME COURT; "about ten percent":
//   row "signed: about 10%", the agency boxes pulse.
{
const P = "ch4-5", Q = "ch4-6";
const T_CONG = at(P, "Congress made"), T_AUG = at(P, "In August"), T_BILL = at(P, "condition into the bill"), T_RAT = at(P, "Indian rations"),
  T_NOAP = at(P, "no appropriation"), T_BH = at(P, "Black Hills"), T_MOST = at(P, "most Lakota lived"), T_AGEN = at(P, "at the agencies"),
  T_EAT = at(P, "those rations to eat"), T_BUFF = at(P, "the buffalo were going"), T_HIST = at(P, "Historians"), T_SOS = at(P, "Sell or starve");
const T_SEPT = at(Q, "In September"), T_COMM = at(Q, "a new commission"), T_A2A = at(Q, "from agency to agency"), T_DOC = at(Q, "a document already written"),
  T_CHIEF = at(Q, "Chiefs and headmen"), T_TOLD = at(Q, "told to sign it"), T_MANY = at(Q, "Many did"), T_SB = at(Q, "Sitting Bull"), T_CH = at(Q, "Crazy Horse"), T_STILL_ = at(Q, "still out on the plains"),
  T_NEVER_ = at(Q, "never asked"), T_REM_ = at(Q, "Remember the treaty's"), T_34_ = at(Q, "three-fourths"), T_SC = at(Q, "The Supreme Court"), T_10 = at(Q, "about ten percent");
// fix full r1 (critic B 8, ~12:24): the end of ch4-6 on MEASURED word starts (faster-whisper on voice_owner.wav); the estimate ran 0.6-1.5 s early
const T_STILL = 42.52, T_NEVER = 44.32, T_REM = 45.64, T_34 = 46.7;
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const BH = [1480, 1010], AG = { rc: [1492, 1182], st: [1555, 1160], cr: [1764, 921], sr: [1747, 747] };
camera([[0, 1610, 965, 1.42], [T_BH - 0.4, 1600, 975, 1.45, "sine.inOut"], [T_MOST + 0.4, 1615, 960, 1.42, "sine.inOut"], [T_BUFF - 0.3, 1520, 950, 1.36, "power2.inOut"],
  [T_SOS, 1540, 955, 1.36, "sine.inOut"], [T_COMM, 1625, 960, 1.42, "power2.inOut"], [T_SB - 0.3, 1610, 950, 1.4, "sine.inOut"], [T_SB + 1.4, 1420, 820, 1.12, "power2.inOut"],
  [T_REM, 1430, 830, 1.12, "sine.inOut"], [END, 1450, 850, 1.16, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const TAGOUT = (id, t) => { const g = B.units[id].el.querySelector(".tag"); if (g) tl.to(g, { autoAlpha: 0, duration: 0.4 }, t); };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
const SEAL = (year, txt, css, t, until) => { let p = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, h = Math.sin(i * 12.9898) * 43758.5453, rr = 52 * (0.94 + 0.09 * (h - Math.floor(h))); p += `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`; }
  const el = scr0(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px">
    <svg width="132" height="132" viewBox="-66 -66 132 132" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.55))"><path d="${p}Z" fill="#9e1f1a" stroke="#6e130f" stroke-width="2"/>
      <circle r="36" fill="none" stroke="#c9483d" stroke-width="3" opacity=".8"/><circle r="30" fill="none" stroke="#5e100c" stroke-width="1.5" opacity=".7"/>
      <text y="9" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="26" fill="#e3b0a4" opacity=".9" letter-spacing="1">${year}</text></svg>
    <div style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.28em;color:#f4eedd;background:rgba(27,25,20,.92);padding:4px 16px;border:2px solid #efe6cc;white-space:nowrap">${txt}</div></div>`, css);
  tl.fromTo(el, { autoAlpha: 0, scale: 1.9, rotation: -14 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.32, ease: "power4.in", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.4 }, until); SFX("hit", t + 0.32); K.shake(t + 0.32, 3, 0.25); return el; };
BW.dateNow("1876");
BW.date("AUG. 1876", T_AUG + 0.1); SFX("tick", T_AUG + 0.2);
BW.date("SEPT. 1876", T_SEPT + 0.1); SFX("tick", T_SEPT + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch4-5 "Congress made its move": the wax seal
SEAL("1876", "CONGRESS", "left:1380px;top:220px;", T_CONG + 0.05, T_RAT - 0.2);
// "the bill that paid for Indian rations": the government's ration wagons at the agencies
const WG = { w1: [1446, 1218], w2: [1612, 1190], w3: [1810, 740] };
Object.entries(WG).forEach(([id, p], i) => UNIT(id, "allies", p, "supply", { ech: "", t: T_RAT + 0.1 + i * 0.15 }));
BW.legend(T_RAT + 0.5, T_REM - 0.2, [{ name: "US Army", sub: "rations, the commission", color: "#2c57b7" }, { name: "Lakota", sub: "at the agencies", color: "#bc2528" }]);
// "no appropriation made for the subsistence of the Sioux": the parchment note (the law's words)
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">ACT OF CONGRESS &middot; AUGUST 1876</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:46px;color:#2a2014;margin-top:8px;letter-spacing:.01em">&ldquo;no appropriation made for the subsistence of the Sioux&rdquo;</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_NOAP - 0.05);
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_MOST - 0.3); SFX("tick", T_NOAP);
// "unless they gave up the Black Hills": label + light
PLACE_LABEL("Black Hills", BH, T_BH + 0.05, { size: 28, dy: -14 });
focus(BH, 90, T_BH + 0.1, T_AGEN + 0.4);
// "most Lakota lived at the agencies": red boxes at the agencies, rings
const RD = { a1: [1486, 1138], a2: [1574, 1124], a3: [1722, 902], a4: [1716, 722] };
Object.entries(RD).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_AGEN + 0.05 + i * 0.12 }));
Object.values(AG).forEach((p, i) => RING(p, 22, T_AGEN + 0.1 + i * 0.12, T_BUFF));
// "depended on those rations to eat": the wagons pulse
Object.keys(WG).forEach((id, i) => PULSE(BLK(id), T_EAT + 0.1 + i * 0.08, 1.2));
// "because the buffalo were going": a herd of dark marks in the west, fading away
for (let k = 0; k < 16; k++) { const h = (n) => { const v = Math.sin((k * 7 + n) * 12.9898) * 43758.5453; return v - Math.floor(v); };
  const el = pinS(GG.pin(`<div style="width:17px;height:11px;border-radius:50%;background:#4a321c;border:1.5px solid #e6d7b0;box-shadow:0 1px 3px rgba(0,0,0,.5)"></div>`, 1180 + 230 * h(1), 860 + 170 * h(2), {}));
  gsap.set(el, { autoAlpha: 0 }); tl.to(el, { autoAlpha: 0.9, duration: 0.3 }, T_BUFF + 0.05 + 0.02 * k);
  tl.to(el, { autoAlpha: 0, x: -20, duration: 1.4, ease: "sine.in" }, T_BUFF + 1.0 + 0.08 * k); }
// "Sell or starve.": the card
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:84px;letter-spacing:0.08em;color:#f7f3ea;white-space:nowrap">SELL OR STARVE</div>`, "", 840, T_SOS + 0.02, T_SEPT + 0.6);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("hit", T_SOS + 0.1); }
// ---------------------------------------------------------------------------------------------------------------------------------
// ch4-6 "a new commission went from agency to agency": the commission rides from agency to agency (ring on each arrival)
const CROUTE = [[1420, 1262], [1520, 1240], [1580, 1250], [1690, 1090], [1822, 962], [1818, 862], [1772, 802]];
UNIT("cm", "allies", CROUTE[0], "cavalry", { ech: "", t: T_COMM + 0.05, name: "COMMISSION", nameAt: T_COMM + 0.2 });
march("cm", CROUTE, T_A2A - 0.1, T_SB - T_A2A - 0.4, { trail: false, dustSize: 14, dustOp: 0.35 });
const ARRV = [0.14, 0.24, 0.6, 1.0].map((f) => T_A2A - 0.1 + f * (T_SB - T_A2A - 0.4));
[AG.rc, AG.st, AG.cr, AG.sr].forEach((p, i) => { RING(p, 24, ARRV[i], ARRV[i] + 1.6); SFX("tick", ARRV[i]); });
// "a document already written": the parchment sheet (screen, right)
const DOC = scr0(`<div style="width:340px;height:190px;padding:22px 30px;box-sizing:border-box;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);transform:rotate(1.4deg);position:relative">
  <div style="font-family:Georgia,serif;font-style:italic;font-size:34px;line-height:1.15;color:#2a2014;text-align:center">a document<br>already written</div>
  <div style="position:absolute;left:30px;right:30px;bottom:34px;border-bottom:2px solid rgba(60,48,24,.7)"></div>
  <svg width="260" height="50" viewBox="0 0 280 60" style="position:absolute;left:30px;bottom:28px;overflow:visible"><path class="sig" d="M6 40 C30 10 44 52 66 30 S100 8 112 34 S150 50 168 22 S212 26 236 30" fill="none" stroke="#2a2014" stroke-width="3.2" stroke-linecap="round"/></svg></div>`, "left:1420px;top:250px;");
tl.fromTo(DOC, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", immediateRender: false }, T_DOC + 0.05);
{ const sg = DOC.querySelector(".sig"); gsap.set(sg, { attr: { "stroke-dasharray": 300, "stroke-dashoffset": 300 } });
  tl.to(sg, { attr: { "stroke-dashoffset": 0 }, duration: 0.9, ease: "sine.inOut" }, T_TOLD + 0.05); SFX("tick", T_TOLD + 0.1); }
tl.to(DOC, { autoAlpha: 0, duration: 0.4 }, T_SB - 0.2);
// "Many did": an ink mark beside each red box at the agencies the commission has reached
Object.values(RD).forEach((p, i) => { const el = pinS(GG.pin(`<svg width="22" height="22" viewBox="-11 -11 22 22" style="overflow:visible"><path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke="#1d160c" stroke-width="3.2" stroke-linecap="round"/></svg>`, p[0] + 34, p[1] - 4, {}));
  gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, immediateRender: false }, T_MANY + 0.1 + i * 0.18); tl.to(el, { autoAlpha: 0, duration: 0.5 }, T_REM + 0.4); });
// "Sitting Bull and Crazy Horse, still out on the plains, were never asked": red boxes far to the west, tags on their names
UNIT("sb", "british", [1360, 560], "cavalry", { ech: "", t: T_SB + 0.02, name: "SITTING BULL", nameAt: T_SB + 0.05 });
UNIT("chx", "british", [1170, 940], "cavalry", { ech: "", t: T_CH + 0.02, name: "CRAZY HORSE", nameAt: T_CH + 0.05 });
PULSE(BLK("sb"), T_STILL + 0.1, 1.18); PULSE(BLK("chx"), T_STILL + 0.2, 1.18);
PULSE(BLK("sb"), T_NEVER + 0.1, 1.22); PULSE(BLK("chx"), T_NEVER + 0.15, 1.22);
TAGOUT("sb", T_REM + 1.0); TAGOUT("chx", T_REM + 1.0);
// "Remember the treaty's three-fourths? ... only about ten percent": the ledger (THE ARMIES steps out)
BW.O.ledger.show(T_REM + 0.05, { title: "THE BLACK HILLS AGREEMENT", sub: "1876" });
BW.rowParts("red", [["needed: 75% of adult men", T_34 + 0.05]]);
BW.rowParts("red", [["signed: about 10%", T_10 + 0.05]]);
SEAL("U.S.", "SUPREME COURT", "left:180px;top:360px;", T_SC + 0.05, END + 1);
Object.keys(RD).forEach((id, i) => PULSE(BLK(id), T_10 + 0.2 + i * 0.07, 1.18));
if (GD.var.audit) LABEL_AUDIT([2, 6, 10, 14, 18, 22, 27, 31, 35, 39, 43, 47, 51, 54], { show: true });
}
