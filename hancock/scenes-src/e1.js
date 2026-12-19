// E1 (e-1), Winfield Scott Hancock #26, the ENDING: the wound, Spotsylvania (12 May 1864), 1880, 1886, Grant's verdict. Style W borrow look
// (LOCK v2 = r22), content only. No gunfire (no smoke preset). 1864+: the coordinator runs python3 tools/flag_dates.py e1 (US 35-star).
// Build (from hancock/): python3 kit/build_scene.py e1 east e-1 e-1 --borrow ; python3 tools/flag_dates.py e1
// Map `east` (z8, 477 m / map px). Map px: Gettysburg 1471,557; the Mule Shoe 1404,934 (LYT 38.2195,-77.5995; Spotsylvania CH 1406,938);
//   Fredericksburg 1430,915; Washington 1507,777 (baked name 1187-1483 x 737-787). The salient is ~1 km = 2 map px here: drawn as a schematic
//   red U earthwork round one red box (a symbol, not to scale).
// FACTS (FACT_NOTES ending): out until Dec 1863 / Mar 1864; 12 May 1864 Mule Shoe ~4:30 am in fog, II Corps, ~3,000 prisoners + Generals Johnson
//   and Steuart [S]; 1880 lost to Garfield, "one of the smallest popular margins" [S/H]; died 9 Feb 1886 [S]; Grant, Memoirs: "his name was never
//   mentioned as having committed in battle a blunder for which he was responsible" [V] (the card shows Grant's own words; the narration paraphrases).
// Voice (voice.wav silences, scene s = film s - 653.93): "The wound kept Hancock out of the war for months." 0.00-2.61 | "In May eighteen sixty-four,"
//   3.18-4.88 ("eighteen sixty-four" ~3.75) | "at Spotsylvania," 5.07-6.16 | "his corps stormed a Confederate salient called the Mule Shoe at dawn,"
//   6.58-10.81 ("stormed" ~7.2, "the Mule Shoe" ~9.5, "at dawn" ~10.3) | "in the fog," 11.16-11.91 | "and took about three thousand prisoners and two
//   generals." 12.38-15.41 ("three thousand prisoners" ~13.1, "two generals" ~14.6) | "In eighteen eighty," 15.78-16.69 | "he ran for president,"
//   17.04-18.02 | "and lost to James Garfield by one of the smallest popular margins in American history." 18.58-23.90 ("lost to James Garfield"
//   ~18.7, "the smallest popular margins" ~21.2) | "He died in eighteen eighty-six." 24.58-26.82 ("eighteen eighty-six" ~25.7) | "Ulysses Grant wrote
//   that Hancock's name was never mentioned as having made a blunder in battle for which he was responsible." 27.38-34.38 | silence to 35.11.
// Beats: frame 0: plaque JULY 1863, Hancock's box + banner at Gettysburg; "The wound": the box is hit and greys (out of the war); "eighteen sixty-four":
//   MAY 1864, the camera flies south; "Spotsylvania": the label + the red salient (U earthwork + a red box); "his corps stormed": two blue boxes north
//   of it under Hancock's banner, a blue arrow into the apex; "the Mule Shoe": stamp; "at dawn": a morning light; "in the fog" (no fog drawn: only the
//   words): the blue boxes storm in; "three thousand prisoners": the red box captured + card 3,000 PRISONERS, + 2 GENERALS on its words; "eighteen
//   eighty": 1880, units gone, the banner alone near Washington; "ran for president": stamp; "lost to James Garfield": stamp; "eighteen eighty-six":
//   1886, the banner lowers; "Ulysses Grant wrote": the banner rises again; "never mentioned": Grant's words (exactly as voiced, the Memoirs
//   wording) as the centred quote, two lines ~42 px, over the darkened map while the camera pushes in on the banner (r2).
{
const P = "e-1";
const _p = [at(P, "The wound kept Hancock"), at(P, "eighteen sixty-four"), at(P, "at Spotsylvania"), at(P, "his corps stormed"), at(P, "the Mule Shoe"),
  at(P, "three thousand prisoners"), at(P, "two generals"), at(P, "In eighteen eighty,"), at(P, "he ran for president"), at(P, "lost to James Garfield"),
  at(P, "eighteen eighty-six"), at(P, "Ulysses Grant wrote"), at(P, "never mentioned as having committed in battle a blunder")];
const W_ = { wound: 0.0, d64: 3.75, spot: 5.07, storm: 7.2, mule: 9.5, dawn: 10.3, fog: 11.16, pris: 13.1, gens: 14.6, d80: 15.78, pres: 17.04, garf: 18.7,
  marg: 21.2, d86: 25.7, grant: 27.38, never: 30.1 };   // r2: "never mentioned" ~30.1 (re-voiced Grant line, word-level check)
LIVING({ clouds: 0.08 });
const DUST = { trail: false, dustSize: 6, dustOp: 0.35 };
const MS = [1404, 934];
camera([[0, 1468, 590, 2.4], [W_.d64 - 0.3, 1468, 590, 2.45], [W_.spot + 0.1, 1400, 928, 2.4, "power2.inOut"], [W_.pris, 1402, 928, 2.5, "sine.inOut"],
  [W_.d80 - 0.1, 1402, 928, 2.5], [W_.d80 + 1.3, 1545, 735, 1.6, "power2.inOut"], [W_.grant - 0.6, 1556, 728, 1.7, "sine.inOut"],
  [W_.never - 0.2, 1612, 650, 1.85, "sine.inOut"], [END, 1622, 640, 2.25, "sine.inOut"]]);   // r2: a slow push-in onto Hancock's banner under the quote
// ---------------------------------------------------------------------------------------------------------------------------------
// plaque: JULY 1863 -> MAY 1864 -> 1880 -> 1886
// ---------------------------------------------------------------------------------------------------------------------------------
BW.dateNow("July 1863");
BW.date("May 1864", W_.d64 + 0.05); SFX("tick", W_.d64 + 0.15);
BW.date("1880", W_.d80 + 0.4); SFX("tick", W_.d80 + 0.5);
BW.date("1886", W_.d86 + 0.05); SFX("tick", W_.d86 + 0.15);
// frame 0: Hancock's box at Gettysburg; "The wound": hit, greys out (out of the war for months)
UNIT("hk", "allies", [1478, 575], "infantry", { ech: "XX" });
const HB0 = BANNER("hancock", "Winfield Scott Hancock", "us", "hk", 0, { side: "east", until: W_.d64 + 0.2 });
BW.hit("hk", 0.5, { from: [1450, 560], at: [1478, 575], loss: 0.05, marks: 1 }); SFX("hit", 0.55);
tl.to(B.units.hk.el.querySelector(".blk"), { filter: "grayscale(1) brightness(.8)", duration: 0.8 }, 1.0);
march("hk", [[1478, 575], [1492, 590]], 1.0, 2.0, DUST);
hideU(["hk"], W_.d64 + 0.2);
// "at Spotsylvania": the label + the red salient (a schematic U earthwork round one red box: the Mule Shoe)
PLACE_LABEL("Spotsylvania", [MS[0] + 2, MS[1] + 36], W_.spot + 0.05, { size: 26, dy: 0 });
{ const d = `M${MS[0] - 26} ${MS[1] + 14} C ${MS[0] - 24} ${MS[1] - 20}, ${MS[0] - 6} ${MS[1] - 30}, ${MS[0]} ${MS[1] - 30} C ${MS[0] + 6} ${MS[1] - 30}, ${MS[0] + 24} ${MS[1] - 20}, ${MS[0] + 26} ${MS[1] + 14}`;
  const g = document.createElementNS(NSs, "g"); g.innerHTML = `<path d="${d}" fill="none" stroke="rgba(30,22,8,.7)" stroke-width="3.6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#bc2528" stroke-width="1.9" stroke-linecap="round"/>`;
  OVL.appendChild(g); gsap.set(g, { opacity: 0 }); tl.to(g, { opacity: 1, duration: 0.4 }, W_.spot + 0.1); tl.to(g, { opacity: 0, duration: 0.6 }, W_.d80 + 0.2); }
UNIT("ms", "british", [MS[0], MS[1] + 2], "infantry", { ech: "XX", t: W_.spot + 0.15 });
// "his corps stormed": two blue boxes north of the salient under Hancock's banner, a blue arrow into the apex
UNIT("c0", "allies", [MS[0] - 22, MS[1] - 62], "infantry", { ech: "XX", t: W_.storm - 0.55 });
UNIT("c1", "allies", [MS[0] + 22, MS[1] - 62], "infantry", { ech: "XX", t: W_.storm - 0.45 });
BANNER("hancock", "Winfield Scott Hancock", "us", "c0", W_.storm - 0.4, { side: "west", until: W_.d80 + 0.2 });
arw({ pts: [[MS[0], MS[1] - 56], [MS[0], MS[1] - 30]], side: "allies", t: W_.storm + 0.1, dur: 1.0, width: 5 });
wstampL("THE MULE SHOE", MS[0] + 72, MS[1] - 10, W_.mule + 0.05, W_.pris - 0.3, null, 22);
LIGHT("morning", W_.dawn - 0.1, 1.0); LIGHT("day", W_.d80, 1.2);
// "in the fog": the blue boxes storm into the salient (stop short of the red box); "three thousand prisoners": the red box captured
march("c0", [[MS[0] - 22, MS[1] - 62], [MS[0] - 16, MS[1] - 36]], W_.fog + 0.05, 1.0, { ...DUST, dustOp: 0.5 });
march("c1", [[MS[0] + 22, MS[1] - 62], [MS[0] + 16, MS[1] - 36]], W_.fog + 0.15, 1.0, { ...DUST, dustOp: 0.5 });
BW.captured("ms", W_.pris + 0.1);
hideU(["c0", "c1", "ms"], W_.d80 + 0.2);
const CARD = (big, l1) => `<div style="box-sizing:border-box;width:360px;min-height:130px;padding:12px 18px 12px;background:linear-gradient(170deg,#E6DEC5,#D2C6A3);border:1.5px solid #4E4532;border-radius:3px;box-shadow:inset 0 0 0 4px #DED5BA,inset 0 0 0 5px #7D7158,0 10px 24px rgba(0,0,0,.45);font-family:'GM Cinzel',serif;font-weight:700;color:#1E180E;text-align:center">
  <div class="v" style="font-size:62px;line-height:1;letter-spacing:.04em;font-variant-numeric:lining-nums">${big}</div><div class="l1" style="font-size:20px;letter-spacing:.2em;color:#8e2a2a;margin-top:6px">${l1}</div></div>`;
{ const el = scr(CARD("3,000", "PRISONERS"), "right:58px;top:63px;display:flex;justify-content:center;transform-origin:50% 30%;", W_.pris, null, { autoAlpha: 0 });
  slam(el, W_.pris, { from: 1.35, shake: false, until: W_.d80 - 0.1 });
  const q = document.createElement("div"); q.style.cssText = "font-family:'GM Cinzel',serif;font-weight:700;font-size:20px;letter-spacing:.2em;color:#1E180E;margin-top:4px;opacity:0"; q.textContent = "+ 2 GENERALS";
  el.firstElementChild.appendChild(q); tl.fromTo(q, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, W_.gens + 0.05); }
// THE ARMIES (Spotsylvania only; steps out for the card)
BW.legend(W_.spot + 0.3, W_.pris - 0.2, [{ name: "Union", sub: "Hancock's corps", color: "#2c57b7" }, { name: "Confederates", sub: "the Mule Shoe", color: "#bc2528" }]);
// "In eighteen eighty": the banner alone, east of Washington; "ran for president" / "lost to James Garfield": stamps on the words
const HB = BANNER("hancock", "Winfield Scott Hancock", "us", [1625, 690], W_.d80 + 0.9, { side: "up" });
wstampL("RAN FOR PRESIDENT", 1640, 765, W_.pres + 0.05, W_.garf - 0.15, null, 22);
wstampL("LOST TO GARFIELD", 1640, 765, W_.garf + 0.05, W_.marg - 0.15, null, 22);
wstampL("ONE OF THE SMALLEST MARGINS", 1640, 765, W_.marg + 0.05, W_.d86 - 0.3, null, 22);
// "He died in eighteen eighty-six": the banner lowers and fades
tl.to(HB, { autoAlpha: 0.35, y: 14, duration: 1.2, ease: "sine.inOut" }, W_.d86 + 0.2);
// r2: Grant's verdict: the banner comes back up (his name) and stays under the quote while the camera pushes in (no static hold)
tl.to(HB, { autoAlpha: 1, y: 0, duration: 1.4, ease: "sine.inOut" }, W_.grant + 0.2);
// "Ulysses Grant wrote ...": Grant's own words (Memoirs), the centred quote over the darkened map
// r2: exactly the spoken (Memoirs) words, ~42 px, two balanced lines, attribution ~20 px; on "never mentioned"
BW.O.quote(W_.never, END + 1, { en: "never mentioned as having committed in battle a blunder for which he was responsible.", attr: "ULYSSES S. GRANT, MEMOIRS", y: 210 });
{ const cq = [...BW.O.root.querySelectorAll(".cq")].pop(), q = cq.querySelector(".q"), a = cq.querySelector(".a");
  q.innerHTML = "&ldquo;never mentioned as having committed in battle<br>a blunder for which he was responsible.&rdquo;";
  Object.assign(q.style, { fontSize: "42px", lineHeight: "1.32" }); Object.assign(a.style, { fontSize: "20px", marginTop: "18px" }); }
}
