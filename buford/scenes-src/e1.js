// E1 (e-1), John Buford #28, the ENDING: typhoid, Washington, Lincoln's promotion ("Does he mean it?"), death 16 Dec 1863 at 37, the statue on
// McPherson's Ridge. Style W borrow look (LOCK v2 = r22), content only. No gunfire (no smoke preset). 1863: US 34-star, no flag_dates swap.
// Build (from buford/): python3 kit/build_scene.py e1 east e-1 e-1 --borrow --inset gettys   (full r1: the gettys layer for the statue cut)
// Map `east` (z8, 477 m / map px). Map px: Rappahannock Station 1366,861 / Culpeper 1332,875 (Buford's division, autumn 1863); Washington 1507,777
//   (BAKED name 1187-1483 x 737-787: no live label, a gold ring only); Gettysburg 1471,557 (McPherson's Ridge ~2 map px W of the town here: one
//   point; the live label on its spoken word); Harrisburg's baked name ~1550-1830 x 410-460 (kept above the frame: top edge >= 465).
// ARCHIVE INSERT (archive_inserts.json): "Buford never got to see" .. "fell sick with typhoid." (~0-7.6 s): the Buford portrait covers the map;
//   only the plaque roll and a slow drift happen under it. The visible beats start at "He was taken to Washington".
// FACTS (FACT_NOTES ending, SOLID): typhoid autumn 1863; Washington, Stoneman's house ("a fellow general": not named on screen); Lincoln's promotion
//   to major general dated 1 July 1863 on his last day; "Does he mean it?"; died 16 Dec 1863 at 37; statue (1895) on McPherson's Ridge among four
//   guns of Calef's battery (Calef not spoken: no name). Late-autumn light (no weather).
// Beats (voice pauses 2.76-3.34, 5.70-6.05, 7.58-8.11, 11.37-12.13, 13.06-13.33, 16.56-16.92, 18.63-18.93, 20.20-20.61, 21.46-21.91, 22.48-23.14,
//   26.53-26.71, 27.57-28.21, 31.09-31.46, end 34.65-35.43):
//   frame 0: plaque 1863; Buford's cavalry box alone in Virginia (his banner). "That autumn": plaque 1863 / Autumn (under the archive).
//   "He was taken to Washington": the box rides NE to Washington (dust), a gold ring on the city; "a fellow general": the ring pulses.
//   "promoted to major general": parchment card LINCOLN / Major general; "dated to the first of July": DATED 1 JULY 1863;
//   "the day of Gettysburg": the card line pulses. "Does he mean it?": the card changes to BUFORD / "Does he mean it?". "sixteenth of December":
//   plaque 16 DECEMBER 1863; "at thirty-seven": the banner lowers slowly and greys. "his statue": the camera slides north to Gettysburg;
//   "McPherson's Ridge": live label + a small gold ring; "four guns of the battery": four short gold ticks round the ring (the guns, a symbol).
{
const P = "e-1";
const T_AUT = at(P, "That autumn"), T_WASH = at(P, "taken to Washington"), T_FELLOW = at(P, "a fellow general"), T_LINC = at(P, "Lincoln sent word"),
  T_MAJ = at(P, "promoted to major general"), T_DATED = at(P, "dated to the first"), T_DAY = at(P, "the day of Gettysburg"), T_MEAN = at(P, "Does he mean it?"),
  T_16 = at(P, "sixteenth of December"), T_37 = at(P, "at thirty-seven"), T_STAT = at(P, "his statue"), T_MCP = at(P, "McPherson's Ridge"),
  T_GUNS = at(P, "four guns"), T_TODAY = at(P, "Today his statue");
// ---------------------------------------------------------------------------------------------------------------------------------
LIVING({ clouds: 0.06, light: "afternoon", lightK: 0.3 });
// full r1 (critic B #9): "Today his statue stands on McPherson's Ridge" played over the Washington map with the December plaque -> a hard cut
//   (3 black frames, = hook-b's snap cut, silent) on "Today" to the gettys map (full-frame layer in these px, as hook-b) on McPherson's Ridge at the
//   Pike, where the statue stands; the plaque rolls to "Today". GBG = the statue in gettys px (the McPherson crest of hook-c at the Pike).
const WASH = [1507, 777], GBG = [880, 574], TC = Math.round((T_TODAY - 0.06) * 30) / 30;
camera([[0, 1420, 820, 3.0], [T_WASH - 0.2, 1430, 815, 3.0], [T_WASH + 1.6, 1470, 800, 3.3, "power2.inOut"], [TC - 0.004, 1474, 798, 3.35],
  [TC, 868, 548, 1.75, "none"], [END, 878, 568, 2.4, "sine.inOut"]]);   // full r2 (critic A nice 4): a real slow push onto the ring
{ const im = document.createElement("img"); im.src = "assets/inset_gettys_close.jpg"; im.alt = "";
  im.style.cssText = "position:absolute;left:0;top:0;width:2880px;height:1620px;max-width:none;pointer-events:none"; WORLD.insertBefore(im, document.querySelector(".lv-water") || OVL);
  gsap.set(im, { autoAlpha: 0 }); tl.set(im, { autoAlpha: 1 }, TC - 0.001);
  const CB = document.createElement("div"); CB.style.cssText = "position:absolute;inset:0;background:#000;z-index:60;pointer-events:none"; SCN.insertBefore(CB, document.getElementById("credit"));
  gsap.set(CB, { autoAlpha: 0 }); tl.set(CB, { autoAlpha: 1 }, TC - 2 / 30 - 0.001); tl.set(CB, { autoAlpha: 0 }, TC + 1 / 30 - 0.001);
  onCam(() => { const k = tl.time() >= TC - 0.01; document.querySelectorAll(".lv-water,.lv-clouds,.lv-dust").forEach((l) => { l.style.visibility = k ? "hidden" : "visible"; }); }); }
// ---------------------------------------------------------------------------------------------------------------------------------
const scr0 = (html, css) => { const el = document.createElement("div"); el.style.cssText = "position:absolute;" + css; el.innerHTML = html; SCN.insertBefore(el, document.getElementById("credit")); gsap.set(el, { autoAlpha: 0 }); return el; };
const PULSE = (el, t, k = 1.2) => tl.fromTo(el, { scale: 1 }, { scale: k, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
const RING = (p, r, t, until) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><svg width="${2 * r + 12}" height="${2 * r + 12}" viewBox="${-r - 6} ${-r - 6} ${2 * r + 12} ${2 * r + 12}" style="position:absolute;left:${-r - 6}px;top:${-r - 6}px;display:block;overflow:visible">
  <circle r="${r}" fill="none" stroke="#1a1410" stroke-width="7" opacity=".55"/><circle r="${r}" fill="none" stroke="#e8c15a" stroke-width="3.6"/></svg></div>`, p[0], p[1], {}));
  tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, t); if (until != null) tl.to(el, { autoAlpha: 0, duration: 0.5 }, until); return el; };
BW.dateNow("1863");
BW.date("Autumn", T_AUT + 0.1, null, true, { month: "1863", day: "Autumn", note: "x" });   // "That autumn" (the month is not spoken) SFX("tick", T_AUT + 0.2);
BW.date("16 DECEMBER 1863", T_16 + 0.05); SFX("tick", T_16 + 0.15);
BW.date("Today", T_TODAY + 0.05);   // full r1: the plaque rolls out of 1863 on "Today"
BW.legend(T_WASH + 0.3, T_LINC - 0.3, [{ name: "Union", sub: "Buford's division", color: "#2c57b7" }, { name: "Confederates", sub: "Lee's army", color: "#bc2528" }]);
// frame 0: Buford's cavalry box alone in Virginia, his banner; the Confederate army south of the Rappahannock (quiet, autumn)
UNIT("bu", "allies", [1380, 838], "cavalry", { ech: "XX" });
const BUF = BANNER("buford", "John Buford", "us", "bu", 0, { side: "se" });
UNIT("r1", "british", [1322, 892], "infantry", { ech: "XXX" });
B.move("bu", 0.3, 6.0, 1386, 834); B.move("r1", 0.3, 6.0, 1318, 896);   // a slow drift (not idle) under the archive
// "He was taken to Washington, to the house of a fellow general": the box rides NE to the city (dust), a gold ring on it (the name is baked)
march("bu", [[1386, 834], [1420, 820], [1470, 808], [1514, 802]], T_WASH + 0.05, 2.6, { trail: false, dustSize: 12, dustOp: 0.35 });
const WR = RING(WASH, 20, T_WASH + 1.0, T_37 + 1.2); SFX("hit", T_WASH + 1.1);
PULSE(WR.firstElementChild.firstElementChild, T_FELLOW + 0.2, 1.2);
// "Lincoln sent word that he was promoted to major general, dated to the first of July, the day of Gettysburg": the parchment card, lines on their words
const NOTE = scr0(`<div style="padding:20px 52px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(-1.2deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">LINCOLN</div>
  <div class="l1" style="font-family:Georgia,serif;font-style:italic;font-size:50px;color:#2a2014;margin-top:8px">Major general</div>
  <div class="l2" style="font-family:Oswald;font-weight:700;font-size:26px;letter-spacing:.18em;color:#5a4426;margin-top:6px">DATED 1 JULY 1863</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(NOTE, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, T_MAJ + 0.2); SFX("tick", T_MAJ + 0.3);   // header + MAJOR GENERAL together (no empty card)
{ const l1 = NOTE.querySelector(".l1"), l2 = NOTE.querySelector(".l2"); gsap.set([l1, l2], { autoAlpha: 0 });
  gsap.set(l1, { autoAlpha: 1 }); tl.to(l2, { autoAlpha: 1, duration: 0.4 }, T_DATED + 0.1);
  tl.fromTo(l2, { scale: 1 }, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, T_DAY + 0.2); }
tl.to(NOTE, { autoAlpha: 0, duration: 0.35 }, T_MEAN - 0.45);
PULSE(BUF.firstElementChild, T_LINC + 0.3, 1.12);   // "Lincoln sent word": his banner pulses
// "Buford asked: Does he mean it?": the second card
const ASK = scr0(`<div style="padding:20px 52px 24px;background:linear-gradient(#f2e8cd,#e2d0a6);border:2px solid #8a6d3b;box-shadow:0 22px 44px rgba(0,0,0,.55);text-align:center;transform:rotate(1deg)">
  <div style="font-family:Oswald;font-weight:700;font-size:21px;letter-spacing:.32em;color:#7a2f1c">BUFORD</div>
  <div style="font-family:Georgia,serif;font-style:italic;font-size:58px;color:#2a2014;margin-top:8px">&ldquo;Does he mean it?&rdquo;</div></div>`,
  "left:0;right:0;top:170px;display:flex;justify-content:center;");
tl.fromTo(ASK, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, T_MEAN + 0.05); SFX("tick", T_MEAN + 0.1);
tl.to(ASK, { autoAlpha: 0, duration: 0.4 }, T_16 - 0.3);
// "He died on the sixteenth of December, eighteen sixty-three, at thirty-seven": the banner lowers slowly and greys
BW.dip(BUF.firstElementChild, T_37 + 0.1);
tl.to(BUF.firstElementChild, { filter: "grayscale(1) brightness(0.85)", duration: 1.0 }, T_37 + 0.3);
tl.to(B.units.bu.el, { autoAlpha: 0.55, duration: 1.0 }, T_37 + 0.3);
// "Today his statue stands on McPherson's Ridge, among four guns of the battery that fought beside him there": the camera slides north
PLACE_LABEL("McPherson's Ridge", GBG, T_MCP + 0.1, { dx: -20, dy: -100, size: 32 });   // full r2: ~30 px higher, off the gold gun ticks   // above the ring (clear of the baked Gettysburg name)
const SR = RING(GBG, 12, T_MCP + 0.2, END + 1); SFX("hit", T_MCP + 0.3);
{ const ticks = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy]) => [GBG[0] + dx * 21, GBG[1] + dy * 21]);
  ticks.forEach((p, i) => { const el = pinS(GG.pin(`<div style="position:relative;width:0;height:0"><div style="position:absolute;left:-8px;top:-8px;width:16px;height:16px;background:#e8c15a;border:2.5px solid #1a1410;transform:rotate(45deg)"></div></div>`, p[0], p[1], {}));
    tl.fromTo(el, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, T_GUNS + 0.1 + i * 0.12); }); }
focus(GBG, 62, T_GUNS + 0.8, END + 1);
if (GD.var.audit) LABEL_AUDIT([2, 9, 13, 16, 20, 23, 25, 28, 31, 34], { show: true });
}
