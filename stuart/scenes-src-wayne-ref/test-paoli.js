// TEST (map agent, Wayne #24): the kit draws the paoli basemap; one unit on PLACE("paoli_camp"), camera s 2.2. Not a film scene.
// Build (from wayne/): python3 kit/build_scene.py test-paoli paoli --dur 4 --src test-paoli --borrow
LIVING({ clouds: 0.06, light: "day" });
{ const p = PLACE("paoli_camp"); camera([[0, p[0], p[1], 2.2], [END, p[0] + 6, p[1], 2.2]]);
  UNIT("t1", "allies", p, "infantry", { ech: "X", name: "TEST" }); }
