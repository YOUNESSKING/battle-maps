"""V5: apply the ONE unit-box setting (units.json: scale, red, blue, edge) to copies of V1's built Style W scenes, without touching the kit
or the look-lock files: scenes/sN -> scenes_v5/sN, the two side colours swapped in the page and one <style> block added.
usage (from kingsmountain_test/): python3 tools/apply_units_km.py s1 s2 s3 s4"""
import json, os, shutil, sys
U = json.load(open("units.json")); OLD_B, OLD_R = "#2c57b7", "#bc2528"
CSS = (f'<style id="v5-units">html:root{{--carth:{U["blue"]};--rome:{U["red"]}}}'
       f'.unit .blk{{zoom:{U["scale"]};border-color:{U["edge"]} !important;box-shadow:0 0 0 1px rgba(20,16,8,.7),0 5px 9px rgba(0,0,0,.55) !important}}'
       # furniture option B (owner: "keep the elements of the new look"): the Style W date plaque, pocket watch and THE ARMIES key are hidden;
       # the new look's date slip, time slip and side key are laid over the film by tools/assemble_v5_km.sh
       '.plq,.legend,div.abs:has(> svg #gmoCase){visibility:hidden !important}</style>')
V7 = {
 "s3": [('name: "FERGUSON", nameAt: W_.surname - 0.1 });', '});\nconst FGB = BANNER("ferguson", "Ferguson", "gb", "fg", W_.surname - 0.1, { side: "up" }); gsap.set(FGB.firstElementChild, { scale: BSC, transformOrigin: "50% 100%" });'),
        ('{ const tg = B.units.fg.el.querySelector(".tag"); if (tg) {', '{ tl.to(FGB, { rotation: -72, y: 10, transformOrigin: "50% 100%", duration: 0.7, ease: "power2.in" }, W_.shot); tl.to(FGB, { autoAlpha: 0, duration: 0.6 }, W_.shot + 0.9); }\n{ const tg = B.units.fg.el.querySelector(".tag"); if (tg) {')],
 "s4": [('{ name: "CAMPBELL", nameAt: W_.surname - 0.1 }', '{}'),
        ('// "Colonel William Campbell": the blue tag (UNIT nameAt)', '{ const CB = BANNER("campbell", "Campbell", "us", "cam", W_.surname - 0.1, { photo: "assets/media/campbell_noface.png", side: "up" }); gsap.set(CB.firstElementChild, { scale: BSC, transformOrigin: "50% 100%" }); }\n// "Colonel William Campbell": the blue tag (UNIT nameAt)')],
}
# V9 (critics on the draft): (1) the box size is set with CSS zoom, not `scale`: GSAP takes over the element's own `scale` as soon as it animates a box (a pulse,
# a hit), which dropped the boxes back to the kit's size for the rest of scene 3 (46-60 s) and made them jump at the next scene;
# (2) Campbell's quote card became readable 8 frames before "It is murder": it now starts 2 frames before the word.
# (3) round 2: the card AMERICANS - ON BOTH SIDES showed 20 frames before the word "American": it now lands on the word and stays to "Ferguson tried";
# (4) round 2 (a truth fix): the kit's flag slot us_flag_13star.png held a later many-star US flag in this folder; the 1780 film flies the 13-star
# flag (the file the Revolution films use, marion/assets/media), copied into every scene copy below and checked by its size on disk.
FLAG13 = "../marion/assets/media/us_flag_13star.png"
V9 = {"s3": [('W_.amer - 0.3, W_.amer + 0.85);', 'W_.amer + 0.44, W_.tried - 0.1);')],
      "s4": [('duration: 0.45, ease: "power3.out", immediateRender: false }, W_.murder - 0.35);', 'duration: 0.2, ease: "power3.out", immediateRender: false }, W_.murder - 0.06);')]}
for s in sys.argv[1:]:
    d = f"scenes_v5/{s}"; shutil.rmtree(d, ignore_errors=True); shutil.copytree(f"scenes/{s}", d, symlinks=True)
    shutil.rmtree(f"{d}/renders", ignore_errors=True)
    ff = f"{d}/assets/media/us_flag_13star.png"
    if os.path.lexists(ff): os.remove(ff)
    shutil.copyfile(FLAG13, ff)
    h = open(f"{d}/index.html").read(); n = (h.count(OLD_B), h.count(OLD_R))
    h = h.replace(OLD_B, U["blue"]).replace(OLD_R, U["red"]).replace("</head>", CSS + "</head>", 1)
    # V7 (owner: "keep the portrait on a pole too of the commanders"): the kit's BANNER (2f) in place of the name tags.
    # Ferguson = his authentic miniature (assets/media/ferguson_head.png; SOURCES.md); Campbell = name + side colour, NO face (no likeness exists).
    # round 3: the kit's box overlays (captured grey, flash, marks) take their size from the box's offsetWidth, which ignores CSS zoom: they sat
    # at the old size, up and left of the box. They get the same zoom.
    ov = "pointer-events:none;opacity:0;${css}`"; assert ov in h, s; h = h.replace(ov, "pointer-events:none;opacity:0;zoom:%s;${css}`" % U["scale"])
    for old, new in V9.get(s, []): assert old in h, (s, old[:50]); h = h.replace(old, new)
    for old, new in V7.get(s, []):
        assert old in h, (s, old[:50]); h = h.replace(old, new.replace("BSC", str(U.get("banner_scale", 1.7))))
    for im in ("ferguson_head.png", "campbell_noface.png"): shutil.copy(f"assets/media/{im}", f"{d}/assets/media/{im}")
    # the pennant under a British banner must be the 1606 Union flag: this folder's copied gb_flag_1606.png was a Confederate battle flag
    # (inherited with the cloned pipeline; never shown in V1-V6), so the real file is taken from marion/
    shutil.copy("../marion/assets/media/gb_flag_1606.png", f"{d}/assets/media/gb_flag_1606.png")
    assert 'id="v5-units"' in h; open(f"{d}/index.html", "w").write(h); print(s, "colours swapped", n)
