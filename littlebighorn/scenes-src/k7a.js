// K7A (ch7-1, ch7-2), Battle 27 "After the Little Bighorn", CHAPTER 7 THE MEDICINE LINE: Sitting Bull crosses into Canada (spring 1877), Wood
// Mountain, James Walsh of the North-West Mounted Police; the Terry commission at Fort Walsh (17 Oct 1877) and the answer. Style W borrow look
// (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k7a plains ch7-1 ch7-2 --borrow
// Map `plains` (z7, 1.17 px/km). Map px (kit/PLACES.md): the 49th parallel (dashed, baked) y 354; Wood Mountain 1224,310 (LOW); Fort Walsh 905,274;
//   Fort Benton (47.82N 110.67W, LYT) = where Terry's column came up from (the Missouri). Painted towns on plains = Bismarck, Deadwood only (far).
// FACTS (FACT_NOTES part2 Sitting Bull in Canada + the script): May 1877 Sitting Bull crossed to the Wood Mountain country (other Lakota already
//   there); ~5,000 Lakota by the end of 1877 (one Canadian count, "around five thousand" = card ABOUT 5,000 LAKOTA); Supt. James M. Walsh, NWMP,
//   rode into the camp with a handful of men: stay if they keep the Queen's law, no raids across the line. 17 Oct 1877 the Terry commission at
//   Fort Walsh (its US cavalry escort stopped at the border; the Mounted Police brought the commissioners on to the fort): a pardon for their guns
//   and horses; the reply as reported (the card = the spoken words). The NWMP = a small grey-blue rider mark (no flag); native leader = TAG only.
//   Plaque: SPRING 1877 (spoken "spring"), OCT. 1877 (spoken "That October"; the day is not spoken).
// Voice (scene s; pauses 2.48-2.92, 5.94-6.59, 8.73-9.10, 11.28-11.74, 13.86-14.31, 16.39-16.76, 17.78-18.09, 19.51-20.04, 23.29-23.94, 27.89-28.21,
//   30.54-30.99, 32.33-32.86, 36.88-37.73 | ch7-2 37.69: 38.48-38.74, 40.95-41.34, 43.89-44.26, 47.18-47.85, 51.86-52.40, 53.07-53.27, 54.95-55.43,
//   58.05-58.51, 60.10-60.56, 61.97-62.48, 69.46-70.13, 71.64-).
// Beats: frame 0 the title card CHAPTER 7 / THE MEDICINE LINE alone over the border country (to the pause at 2.5); "because soldiers stopped at
//   it": three blue boxes ride north and halt at the dashed line, a gold trace runs along it + caption THE MEDICINE LINE; "spring of eighteen
//   seventy-seven": plaque; "Sitting Bull crossed it": red boxes cross the line north (SITTING BULL tag), the soldiers fade; "Wood Mountain": label;
//   "southern Saskatchewan": the region name; "already camped": more red boxes at the camp; "five thousand": card ABOUT 5,000 LAKOTA; "James Walsh":
//   the grey rider mark + tag; "rode into the camp": it rides in, a gold ring round the camp; "the Queen's law": caption; "no raids across the
//   line": the line pulses red. ch7-2 "That October": plaque; "General Terry": blue column up from the south-west, Terry's banner; "to Fort Walsh":
//   label + ring, the escort halts at the line, Terry's box goes on with the grey rider; "to talk Sitting Bull": the SITTING BULL box rides west to
//   the fort; "a pardon": caption A PARDON · FOR THEIR GUNS AND HORSES; "This part of the country": the parchment note, line by line; "Walsh
//   reported": the grey mark pulses, caption; "Terry went home with nothing": Terry's column rides back south over the line.
{
const P = "ch7-1", Q = "ch7-2";
const T_BORD = at(P, "called the border"), T_STOP = at(P, "soldiers stopped at it"), T_MAGIC = at(P, "as if by magic"), T_SPR = at(P, "spring of eighteen"),
  T_SB = at(P, "Sitting Bull crossed"), T_WM = at(P, "Wood Mountain"), T_SASK = at(P, "southern Saskatchewan"), T_CAMP = at(P, "already camped"),
  T_YEAR = at(P, "By the end of that year"), T_5K = at(P, "five thousand"), T_POST = at(P, "near the post"), T_NWMP = at(P, "North-West Mounted Police"),
  T_JW = at(P, "James Walsh"), T_RODE = at(P, "rode into the camp"), T_STAY = at(P, "they could stay"), T_QL = at(P, "Queen's law"), T_RAID = at(P, "no raids across the line");
const T_OCT = at(Q, "That October"), T_TER = at(Q, "General Terry"), T_SAME = at(Q, "the same Terry"), T_FW = at(Q, "to Fort Walsh"), T_TALK = at(Q, "talk Sitting Bull"),
  T_PARD = at(Q, "a pardon"), T_GUNS = at(Q, "their guns and their horses"), T_ANS = at(Q, "The answer"), T_Q1 = at(Q, "This part of the country"),
  T_Q2 = at(Q, "You belong on the other side"), T_Q3 = at(Q, "This side is ours"), T_WR = at(Q, "Walsh reported"), T_LIED = at(Q, "lied to them so often"),
  T_HOME = at(Q, "Terry went home");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const BY = 354, WM = [1224, 310], FW = [905, 274], FBEN = LYT(47.82, -110.67);
camera([[0, 1190, 440, 1.5], [T_STOP, 1195, 436, 1.55, "sine.inOut"], [T_SB + 0.4, 1230, 400, 1.75, "power2.inOut"], [T_YEAR, 1225, 380, 1.85, "sine.inOut"],
  [T_NWMP, 1170, 380, 1.7, "power2.inOut"], [T_RAID, 1175, 385, 1.62, "sine.inOut"], [T_OCT + 0.2, 1080, 410, 1.42, "power2.inOut"], [T_FW + 0.5, 1020, 380, 1.55, "power2.inOut"],
  [T_Q1, 1010, 372, 1.62, "sine.inOut"], [T_HOME, 1015, 380, 1.6, "sine.inOut"], [END, 1000, 420, 1.45, "power2.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const DUST = { trail: false, dustSize: 14, dustOp: 0.35 };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
// the grey-blue Mounted Police rider mark (no flag): a small box with the cavalry slash, moved along map px
const MOUNTIE = (p0, t) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div class="mb" style="position:absolute;left:-15px;top:-11px;width:30px;height:22px;box-sizing:border-box;background:#7d8a99;border:2px solid #f2ecdc;box-shadow:0 2px 5px rgba(0,0,0,.55)">
  <svg width="26" height="18" viewBox="0 0 26 18" style="position:absolute;left:0;top:0"><path d="M2 16 L24 2" stroke="#f2ecdc" stroke-width="2.4"/></svg></div>
  <div class="tg" style="position:absolute;right:20px;top:-30px;white-space:nowrap;font-family:Oswald;font-weight:700;font-size:17px;letter-spacing:.12em;color:#f4eedd;background:rgba(27,25,20,.88);padding:2px 9px;border-left:3px solid #9fb0c4">JAMES WALSH &middot; N.W.M.P.</div></div>`, p0[0], p0[1], {}));
  gsap.set(el, { autoAlpha: 0 }); gsap.set(el.querySelector(".tg"), { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, immediateRender: false }, t); return el; };
const RIDE = (el, pts, t, dur) => { for (let k = 1; k < pts.length; k++) tl.to(el, { left: pts[k][0], top: pts[k][1], duration: dur / (pts.length - 1), ease: "sine.inOut" }, t + (k - 1) * dur / (pts.length - 1)); };
// the border as a live line over the baked dashes (gold trace / red pulse)
const BLINE = (col, w) => { const L = document.createElementNS(NSs, "path"); L.setAttribute("d", `M560 ${BY} L1880 ${BY}`);
  Object.entries({ fill: "none", stroke: col, "stroke-linecap": "round", opacity: 0, "stroke-width": 2 }).forEach(([k, v]) => L.setAttribute(k, v));
  L.style.filter = `drop-shadow(0 0 3px ${col})`; OVL.appendChild(L); onCam((s) => L.setAttribute("stroke-width", (w / s).toFixed(3))); return L; };
BW.dateNow("1877");
BW.date("SPRING 1877", T_SPR + 0.1); SFX("tick", T_SPR + 0.2);
BW.date("OCT. 1877", T_OCT + 0.1); SFX("tick", T_OCT + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// the chapter title card (alone from frame 0 to the first pause)
const TITLE = scr0(`<div style="text-align:center;font-family:Oswald;font-weight:700;padding:16px 64px 22px;background:rgb(14,12,10);border-top:7px solid #c9b48a;box-shadow:0 24px 50px rgba(0,0,0,.6)">
  <div style="font-size:30px;letter-spacing:0.42em;color:#c9b48a">CHAPTER 7</div><div style="font-size:96px;letter-spacing:0.08em;line-height:1.05;color:#f7f3ea">THE MEDICINE LINE</div></div>`,
  "left:0;right:0;top:300px;display:flex;justify-content:center;transform-origin:50% 40%;");
slam(TITLE, 0.02, { from: 1.6, shake: 4, until: 2.55 });
// "because soldiers stopped at it as if by magic": three blue boxes ride north and halt at the line; a gold trace runs along it
const BS = { s1: [[1060, 610], [1070, 392]], s2: [[1180, 640], [1185, 394]], s3: [[1300, 610], [1300, 392]] };
Object.entries(BS).forEach(([id, r], i) => { UNIT(id, "allies", r[0], "cavalry", { ech: "", t: 2.6 + i * 0.1 }); march(id, r, 2.75 + i * 0.1, T_MAGIC - 2.6, DUST); });
{ const G = BLINE("#f0cf6e", 3.2), L = 1320; gsap.set(G, { attr: { "stroke-dasharray": L, "stroke-dashoffset": L } });
  tl.to(G, { opacity: 0.95, duration: 0.2 }, T_MAGIC - 0.1); tl.to(G, { attr: { "stroke-dashoffset": 0 }, duration: 1.6, ease: "sine.inOut" }, T_MAGIC - 0.1);
  tl.to(G, { opacity: 0, duration: 0.8 }, T_SB + 1.5); SFX("tick", T_MAGIC); }
const CAPML = scr0(`<div style="font-family:Oswald;font-weight:700;font-size:30px;letter-spacing:.3em;color:#f4eedd;background:rgba(27,25,20,.9);padding:6px 22px;border-top:3px solid #e9c46a">THE MEDICINE LINE &middot; 49TH PARALLEL</div>`,
  "left:0;right:0;top:590px;display:flex;justify-content:center;");
tl.fromTo(CAPML, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, immediateRender: false }, T_MAGIC + 0.2); tl.to(CAPML, { autoAlpha: 0, duration: 0.4 }, T_SB - 0.1);
Object.keys(BS).forEach((id, i) => PULSE(BLK(id), T_MAGIC + 0.5 + i * 0.08, 1.15));
hideU(Object.keys(BS), T_SB + 1.2);
// "Sitting Bull crossed it to Wood Mountain": red boxes cross the line north to the camp (tag on the lead box)
// fix full r1 (critic A 10): the camp boxes sit ~40 px south of the carved "Wood Mountain" name (name above the post, boxes on the row below it,
//   north of the dashed line): nothing covers the name
const RC = { sb: [[1250, 560], [1236, 334]], r2: [[1330, 600], [1304, 310]], r3: [[1170, 600], [1168, 310]] };
UNIT("sb", "british", RC.sb[0], "cavalry", { ech: "", t: T_SB - 0.1, name: "SITTING BULL", nameAt: T_SB + 0.05 });
UNIT("r2", "british", RC.r2[0], "cavalry", { ech: "", t: T_SB + 0.1 }); UNIT("r3", "british", RC.r3[0], "cavalry", { ech: "", t: T_SB + 0.2 });
Object.entries(RC).forEach(([id, r], i) => march(id, r, T_SB + 0.2 + i * 0.15, T_WM - T_SB + 1.0, DUST));
PLACE_LABEL("Wood Mountain", WM, T_WM + 0.1, { size: 28, dy: -66 }); SFX("tick", T_WM + 0.1);
// "southern Saskatchewan": a region name (spaced ink capitals over the land, not a river name), fades after ~3.5 s
{ const RG = pinS(GG.pin(`<div style="font-family:'GM Cinzel',Georgia,serif;font-weight:700;font-size:34px;letter-spacing:.55em;color:rgba(46,34,18,.78);text-shadow:0 0 6px rgba(240,228,196,.55);white-space:nowrap">SASKATCHEWAN</div>`, 1236, 200, {}));
  gsap.set(RG, { autoAlpha: 0 }); tl.to(RG, { autoAlpha: 1, duration: 0.5 }, T_SASK + 0.15); tl.to(RG, { autoAlpha: 0, duration: 0.6 }, T_SASK + 3.6); }
// "where other Lakota were already camped": more red boxes at the camp
const RO = { r4: [1372, 330], r5: [1100, 330], r6: [1440, 308] };
Object.entries(RO).forEach(([id, p], i) => UNIT(id, "british", p, "cavalry", { ech: "", t: T_CAMP + 0.05 + i * 0.12 }));
BW.legend(T_CAMP + 0.6, END + 1, [{ name: "US Army", sub: "stopped at the line", color: "#2c57b7" }, { name: "Lakota", sub: "Sitting Bull's people", color: "#bc2528" },
  { name: "North-West Mounted Police", sub: "Canada", color: "#7d8a99" }]);
// "around five thousand Lakota were living near the post": the card; the camp boxes pulse
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:76px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">ABOUT 5,000 LAKOTA</div>`, "", 840, T_5K + 0.05, T_NWMP - 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("tick", T_5K + 0.1); }
["sb", "r2", "r3", "r4", "r5", "r6"].forEach((id, i) => PULSE(BLK(id), T_POST + 0.1 + i * 0.06, 1.15));
// "James Walsh rode into the camp with a handful of men": the grey rider mark from the west, its tag on the name
const MT = MOUNTIE([905, 300], T_NWMP + 0.1);
tl.fromTo(MT.querySelector(".tg"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, T_JW + 0.05);
RIDE(MT, [[905, 300], [1010, 318], [1100, 334], [1166, 348]], T_RODE - 0.6, 2.6); SFX("whoosh", T_RODE - 0.4);
RING([1270, 320], 140, T_STAY, T_RAID - 0.1);
B.caption("THE QUEEN'S LAW", T_QL + 0.02, T_RAID + 1.6);
// "and made no raids across the line": the line pulses red
{ const R = BLINE("#d8443c", 3.4); tl.to(R, { opacity: 0.9, duration: 0.25 }, T_RAID + 0.3); tl.to(R, { opacity: 0.3, duration: 0.45, yoyo: true, repeat: 3, ease: "sine.inOut" }, T_RAID + 0.6);
  tl.to(R, { opacity: 0, duration: 0.5 }, T_OCT); }
tl.to(MT.querySelector(".tg"), { autoAlpha: 0, duration: 0.4 }, T_OCT);
// ---------------------------------------------------------------------------------------------------------------------------------
// ch7-2 "the United States sent General Terry": a blue column up from the south-west (the Missouri / Fort Benton road), Terry's banner
const TC = { tr: [[FBEN[0] + 40, 600], [960, 470], [925, 396]], te1: [[FBEN[0] - 30, 640], [880, 500], [860, 398]], te2: [[FBEN[0] + 110, 650], [1040, 500], [995, 398]] };
UNIT("tr", "allies", TC.tr[0], "cavalry", { ech: "", t: T_OCT + 0.6 });
UNIT("te1", "allies", TC.te1[0], "cavalry", { ech: "", t: T_OCT + 0.75 }); UNIT("te2", "allies", TC.te2[0], "cavalry", { ech: "", t: T_OCT + 0.9 });
Object.entries(TC).forEach(([id, r], i) => march(id, r, T_OCT + 1.0 + i * 0.1, T_FW - T_OCT - 0.6, DUST));
const TB = BANNER("terry", "Alfred Terry", "us", "tr", T_TER + 0.1, { side: "sw" });
// "to Fort Walsh": label + ring; the escort stays at the line, Terry's box goes on with the grey rider (it rides out from the camp to meet him)
PLACE_LABEL("Fort Walsh", FW, T_FW + 0.1, { size: 28, dy: -40 }); RING(FW, 26, T_FW + 0.05, T_PARD);
RIDE(MT, [[1166, 348], [1060, 356], [940, 372]], T_SAME - 0.2, T_FW - T_SAME);
march("tr", [TC.tr[2], [930, 340], [920, 306]], T_FW + 0.5, 1.8, DUST); RIDE(MT, [[940, 372], [962, 330], [968, 300]], T_FW + 0.5, 1.8);
PULSE(BLK("te1"), T_FW + 0.8, 1.15); PULSE(BLK("te2"), T_FW + 0.9, 1.15);
// "to talk Sitting Bull into coming home": the SITTING BULL box rides west to the fort
march("sb", [RC.sb[1], [1140, 338], [1070, 336], [1022, 330]], T_TALK, 2.8, DUST);
// "He offered a pardon, if the Lakota gave up their guns and their horses": the caption
B.caption("A PARDON &middot; FOR THEIR GUNS AND HORSES", T_PARD + 0.02, T_ANS - 0.1);
// "The answer, as it was reported, was short.": the SITTING BULL box pulses; the parchment note line by line
PULSE(BLK("sb"), T_ANS + 0.4, 1.22);
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.1deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">THE ANSWER, AS REPORTED &middot; FORT WALSH, 1877</div>
  ${["&ldquo;This part of the country does not belong to your people.", "You belong on the other side.", "This side is ours.&rdquo;"].map((s) => `<div class="ql" style="font-family:Georgia,serif;font-style:italic;font-size:42px;color:#2a2014;margin-top:6px">${s}</div>`).join("")}</div>`,
  "left:0;right:0;top:640px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_Q1 - 0.1);
[...NOTE.querySelectorAll(".ql")].forEach((q, i) => { gsap.set(q, { autoAlpha: 0 }); tl.fromTo(q, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, [T_Q1, T_Q2, T_Q3][i] - 0.05); });
tl.to(NOTE, { autoAlpha: 0, duration: 0.4 }, T_WR - 0.2); SFX("tick", T_Q1);
// "Walsh reported afterwards that the chiefs told him the Americans had lied to them so often": the grey mark pulses; the caption
tl.fromTo(MT.querySelector(".mb"), { scale: 1 }, { scale: 1.3, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, T_WR + 0.1);
B.caption("&ldquo;LIED TO THEM SO OFTEN&rdquo;", T_LIED + 0.02, T_HOME - 0.15);
// "Terry went home with nothing.": Terry's column rides back south over the line
Object.entries({ tr: [[920, 306], [930, 420], [900, 560]], te1: [[860, 398], [850, 520], [820, 610]], te2: [[995, 398], [990, 520], [975, 620]] }).forEach(([id, r], i) =>
  march(id, r, T_HOME + 0.1 + i * 0.1, END - T_HOME - 0.3, DUST));
SFX("whoosh", T_HOME + 0.2);
if (GD.var.audit) LABEL_AUDIT([3, 7, 11, 15, 19, 23, 27, 31, 35, 40, 45, 50, 55, 60, 65, 70], { show: true });
}
