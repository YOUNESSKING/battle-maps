// K7B (ch7-4), Battle 27 "After the Little Bighorn", CHAPTER 7 THE MEDICINE LINE: Sitting Bull surrenders at Fort Buford, 19-20 July 1881.
// Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset; BW.gl not called).
// Build (from littlebighorn/): python3 kit/build_scene.py k7b plains ch7-4 ch7-4 --borrow
// Map `plains` (z7, 1.17 px/km; the camera ~2.6x, HD-lifted art). Map px (kit/PLACES.md): Fort Buford 1441,493 (the Missouri-Yellowstone
//   confluence); the 49th parallel y 354 (baked dashes). No painted town here.
// FACTS (FACT_NOTES part2 Sitting Bull, the script): 19 July 1881 Sitting Bull rode into Fort Buford with 187 people (men, women and children),
//   hungry and ragged; the next morning his son Crow Foot handed his rifle to the commanding officer (Maj. David Brotherton, not named on screen);
//   the quote as spoken (the card = the spoken words). The garrison = one blue infantry box + one cavalry box at the fort; Sitting Bull = TAG only.
// Voice (scene s; pauses 2.44-2.77, 6.07-6.34, 7.55-8.06, 9.72-10.20, 11.19-11.43, 12.82-13.41, 17.39-17.77, 18.28-18.88, 23.44-24.16, 25.76-26.22, 28.47-).
// Beats: frame 0 a small red column already coming south over the border toward the fort (the blue garrison at the fort); "nineteenth of July":
//   plaque 19 JULY 1881; "Sitting Bull rode into Fort Buford": SITTING BULL tag, label Fort Buford + ring, the column reaches the fort; "Dakota
//   Territory": the region name; "one hundred and eighty-seven": card 187 PEOPLE; "hungry and in rags": the red boxes dim; "The next morning":
//   plaque 20 JULY 1881; "hand his rifle": a small gold rifle mark passes from the red box to the blue box; "I wish it to be remembered": the parchment
//   note (line 1); "This boy has given it to you": line 2; "make a living": the focus light closes on the two boxes.
{
const P = "ch7-4";
const T_19 = at(P, "nineteenth of July"), T_SB = at(P, "Sitting Bull rode into"), T_FB = at(P, "Fort Buford"), T_DT = at(P, "Dakota Territory"),
  T_LAST = at(P, "the last of his people"), T_187 = at(P, "one hundred and eighty-seven"), T_HUN = at(P, "hungry and in rags"), T_NEXT = at(P, "The next morning"),
  T_RIF = at(P, "hand his rifle"), T_CO = at(P, "commanding officer"), T_WISH = at(P, "I wish it to be remembered") + 1.15, T_BOY = at(P, "This boy has given it") + 1.0,   // r1 critic B: the char estimate ran 1.2 s early (measured "I wish" film 1218.6)
  T_LIV = at(P, "make a living");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.08, light: "day" });
const FB = [1441, 493];
camera([[0, 1405, 420, 2.4], [T_SB, 1418, 440, 2.55, "sine.inOut"], [T_187, 1430, 462, 2.7, "sine.inOut"], [T_NEXT, 1432, 470, 2.8, "sine.inOut"],
  [T_WISH, 1436, 452, 3.0, "sine.inOut"], [END, 1438, 456, 3.15, "sine.inOut"]]);
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const BLK = (id) => B.units[id].el.querySelector(".blk");
const DUST = { trail: false, dustSize: 12, dustOp: 0.3 };
const RING = (p, r, t, until, col = "#e9c46a") => { const el = GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-${r}px;top:-${r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:4px solid ${col};box-shadow:0 0 14px ${col}, inset 0 0 8px ${col}"></div></div>`, p[0], p[1], {});
  pinS(el); gsap.set(el, { autoAlpha: 0 }); tl.fromTo(el, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
  tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
BW.dateNow("1881");
BW.date("19 JULY 1881", T_19 + 0.1); SFX("tick", T_19 + 0.2);
BW.date("20 JULY 1881", T_NEXT + 0.1); SFX("tick", T_NEXT + 0.2);
// ---------------------------------------------------------------------------------------------------------------------------------
// the garrison at the fort (blue) and the small red column coming south over the border from frame 0
UNIT("g1", "allies", [1486, 512], "infantry", { ech: "" }); UNIT("g2", "allies", [1478, 466], "cavalry", { ech: "" });
B.move("g1", 0.2, 3.0, 1482, 508); B.move("g2", 0.3, 3.0, 1474, 470);   // they turn out (not idle)
const RC = { sb: [[1392, 318], [1405, 400], [1420, 484]], c2: [[1376, 282], [1390, 366], [1400, 446]], c3: [[1362, 246], [1376, 330], [1384, 410]] };
UNIT("sb", "british", RC.sb[0], "cavalry", { ech: "", name: "SITTING BULL", nameAt: T_SB + 0.05 }); UNIT("c2", "british", RC.c2[0], "cavalry", { ech: "" }); UNIT("c3", "british", RC.c3[0], "cavalry", { ech: "" });
Object.entries(RC).forEach(([id, r], i) => march(id, r, 0.1 + 0.1 * i, T_FB - 0.1 + 1.6, DUST));
BW.legend(0.6, END + 1, [{ name: "US Army", sub: "Fort Buford", color: "#2c57b7" }, { name: "Lakota", sub: "Sitting Bull's people", color: "#bc2528" }]);
// "Sitting Bull rode into Fort Buford": the tag (on the unit), the fort's label + ring
PLACE_LABEL("Fort Buford", FB, T_FB + 0.1, { size: 26, dy: 52 }); RING(FB, 30, T_FB + 0.05, T_187); SFX("tick", T_FB + 0.1);
PLACE_LABEL("Dakota Territory", [1500, 600], T_DT + 0.1, { size: 30, dy: 0 });
// "one hundred and eighty-seven men, women and children": the card; "hungry and in rags": the red boxes dim
{ const C = GG.card(`<div style="font-family:Oswald;font-weight:700;font-size:80px;letter-spacing:0.06em;color:#f7f3ea;white-space:nowrap">187 PEOPLE</div>`, "", 850, T_187 + 0.05, T_NEXT - 0.2);
  C.querySelector(".inner").style.background = "rgba(18,16,12,0.97)"; SFX("tick", T_187 + 0.1); }
["sb", "c2", "c3"].forEach((id, i) => tl.to(BLK(id), { opacity: 0.55, duration: 1.2 }, T_HUN + 0.1 + i * 0.1));
// "he had his young son hand his rifle to the commanding officer": a small gold rifle mark passes from the red box to the blue box
{ const RF = pinS(GG.pin(`<svg width="64" height="19" viewBox="0 0 34 10" style="overflow:visible;filter:drop-shadow(0 0 4px rgba(255,214,120,.9))"><path d="M1 6 L24 6 L30 3 L33 5 L27 8 L1 8 Z" fill="#f0cf6e" stroke="#5c4316" stroke-width="0.8"/></svg>`, 1428, 474, {}));
  gsap.set(RF, { autoAlpha: 0 }); tl.to(RF, { autoAlpha: 1, duration: 0.3 }, T_RIF); tl.to(RF, { left: 1468, top: 470, duration: T_CO - T_RIF + 0.6, ease: "sine.inOut" }, T_RIF + 0.2);
  tl.to(RF, { autoAlpha: 0, duration: 0.5 }, T_LIV + 0.8); SFX("tick", T_CO + 0.6); }
PULSE(BLK("g2"), T_CO + 0.7, 1.18);
// the words: the parchment note, line by line on the voice
const NOTE = scr0(`<div style="padding:20px 46px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.1deg);max-width:1300px">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">SITTING BULL &middot; FORT BUFORD, 20 JULY 1881</div>
  ${["&ldquo;I wish it to be remembered that I was the last man of my tribe to surrender my rifle.", "This boy has given it to you, and he wants to know how he is going to make a living.&rdquo;"].map((s) => `<div class="ql" style="font-family:Georgia,serif;font-style:italic;font-size:40px;line-height:1.25;color:#2a2014;margin-top:8px">${s}</div>`).join("")}</div>`,
  "left:0;right:0;top:160px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_WISH - 0.1);
[...NOTE.querySelectorAll(".ql")].forEach((q, i) => { gsap.set(q, { autoAlpha: 0 }); tl.fromTo(q, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, immediateRender: false }, [T_WISH, T_BOY][i] - 0.05); });
tl.to(NOTE, { autoAlpha: 0, duration: 0.5 }, END - 0.3); SFX("tick", T_WISH);
// "how he is going to make a living": the focus light closes on the two boxes
focus([1448, 478], 60, T_LIV - 0.4, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 5, 8, 11, 14, 17, 20, 23, 26, 28], { show: true });
}
