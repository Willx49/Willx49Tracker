// Z2R : objets du tracker et logique. Les règles viennent de l'apworld Zelda II (via z2r_data.js) ;
// « hors logique » (jaune) = faisable sans la bougie ou la croix demandées, comme dans le paquet PopTracker.
"use strict";
const Z2R_PALACES = [   // région, nom court, clé (nom de l'objet), maximum de clés, image de la clé
  ["Parapa Palace", "1. Parapa", "Parapa Palace Key", 3, "parapapalacekey"],
  ["Midoro Palace", "2. Midoro", "Midoro Palace Key", 4, "midoropalacekey"],
  ["Island Palace", "3. Île", "Island Palace Key", 4, "islandpalacekey"],
  ["Maze Palace", "4. Labyrinthe", "Maze Palace Key", 6, "mazepalacekey"],
  ["Palace on the Sea", "5. Sur la mer", "Sea Palace Key", 5, "seapalacekey"],
  ["Three-Eye Rock Palace", "6. Three-Eye Rock", "Three-Eye Rock Palace Key", 7, "threeeyerockpalacekey"],
];
const Z2R_ITEMS = (() => {
  const list = [];
  const t = (id, img, extra) => list.push({ id, name: id, k: "t", img: `images/items/${img}.png`, ...extra });
  const c = (id, img, max, extra) => list.push({ id, name: id, k: "c", img: `images/items/${img}.png`, min: 0, max, ...extra });
  t("Candle", "candle"); t("Handy Glove", "handyglove"); t("Raft", "raft"); t("Boots", "boots"); t("Flute", "flute");
  t("Cross", "cross"); t("Hammer", "hammer"); t("Magical Key", "magicalkey"); c("Magic Container", "magiccontainer", 4);
  t("Down Thrust", "downthrust"); t("Up Thrust", "upthrust");
  t("Trophy", "trophy"); t("Water of Life", "wateroflife"); t("Child", "child"); t("Bagu's Letter", "bagusletter");
  for (const n of ["Shield", "Jump", "Life", "Fairy", "Fire", "Reflect", "Spell", "Thunder"]) t(n + " Spell", n.toLowerCase() + "spell");
  for (const [region, short, key, max, img] of Z2R_PALACES) {
    c(key, img, max);
    t("crystal " + region, "crystal", { name: "Cristal placé — " + short.slice(3) });
  }
  // réglages du seed (options de l'apworld)
  c("required_crystals", "crystal", 6, { name: "Cristaux requis pour le Great Palace", group: "setting", init: 6 });
  t("candle_required", "candle", { name: "Bougie requise pour les grottes", group: "setting", on: true });
  t("cross_required", "cross", { name: "Croix requise (vieux Kasuto, Death Valley)", group: "setting", on: true });
  t("remove_early_boulder", "boulder", { name: "Rocher du début enlevé", group: "setting" });
  t("better_boots", "boots", { name: "Better Boots (marcher sur l'eau près de Saria)", group: "setting" });
  return list;
})();

function createZ2rEngine({ data, ITEMS, get, put, done }) {
  const SECTIONS = {};
  data.points.forEach(p => p.sections.forEach(s => { SECTIONS[s.key] = s; }));
  const RELAXED = new Set(["Candle", "Cross"]);
  const boulder = ["opt", "remove_early_boulder", false];
  // Rocher au nord-ouest : règle du paquet (physiquement juste, même quand la bougie n'est pas requise)
  const OVERRIDE = {
    "Northwestern Hyrule>Western Hyrule": [...boulder, ["or", ["has", "Hammer", 1], ["and", ["opt", "candle_required", true, ["has", "Candle", 1]], ["or", ["has", "Jump Spell", 1], ["has", "Fairy Spell", 1]]]]],
    "Western Hyrule>Northwestern Hyrule": [...boulder, ["or", ["has", "Hammer", 1], ["opt", "candle_required", true, ["has", "Candle", 1]]]],
  };
  const exits = data.exits.map(([a, b, r]) => [a, b, OVERRIDE[a + ">" + b] || r]);
  const crystals = () => Z2R_PALACES.filter(p => get("crystal " + p[0])).length;

  function test(rule, relaxed) {
    const [op] = rule;
    if (op === "and") return rule.slice(1).every(r => test(r, relaxed));
    if (op === "or") return rule.slice(1).some(r => test(r, relaxed));
    if (op === "opt") return !!get(rule[1]) === rule[2] ? test(rule[3], relaxed) : true;
    const [, name, n] = rule;
    const need = n === "required_crystals" ? get("required_crystals") : n;
    if (name === "Crystal Returned") return crystals() >= need;
    if (relaxed && RELAXED.has(name)) return true;
    if (/Palace Key$/.test(name) && get("Magical Key")) return true;
    return get(name) >= need;
  }
  let cache = null;
  function reach(relaxed) {
    const seen = new Set(["Menu", "Northwestern Hyrule"]);
    for (let grew = true; grew;) {
      grew = false;
      for (const [a, b, r] of exits) if (seen.has(a) && !seen.has(b) && test(r, relaxed)) { seen.add(b); grew = true; }
    }
    return seen;
  }
  const regions = () => cache || (cache = [reach(false), reach(true)]);
  function levelOf(s) {
    const d = data.sections[s.key], [strict, loose] = regions();
    if (strict.has(d.region) && test(d.rule, false)) return 3;
    return loose.has(d.region) && test(d.rule, true) ? 2 : 0;
  }
  // nombre de petites clés que la règle du lieu demande (0 = aucune)
  const keysIn = r => (r[0] === "has" ? (/Palace Key$/.test(r[1]) ? r[2] : 0) : Math.max(0, ...r.slice(1).filter(Array.isArray).map(keysIn)));
  const keys = s => keysIn(data.sections[s.key].rule);
  const taken = s => (s.statue ? !!get("crystal " + s.statue) : !!done()[s.key]);
  function setTaken(s, v) {
    cache = null;
    if (s.statue) put("crystal " + s.statue, v ? 1 : 0);
    else if (v) done()[s.key] = 1;
    else delete done()[s.key];
  }
  return { SECTIONS, keys, levelOf, taken, setTaken, left: s => !taken(s), visible: () => true, spotShown: () => true, changed: () => { cache = null; }, regions };
}
