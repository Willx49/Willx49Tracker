// Carte d'OOTxMM : un point par zone sur les cartes d'Hyrule et de Termina ; un clic ouvre la liste des checks.
// Utilise `state`, `save` de la page et OOTXMM_LOGIC.solve.
(() => {
  const DATA = window.OOTXMM;
  const CAT_KEY = "willxtracker.ootxmm.cats", SHOW_KEY = "willxtracker.ootxmm.map";

  // ---------- Ce que le tracker possède, avec les noms d'OoTMM ----------
  const v = id => state[id] || 0;
  const SONGS_OOT = { ZELDA: "lullaby", EPONA: "epona", SARIA: "saria", SUN: "sun", TIME: "time", STORMS: "storms", TP_FOREST: "minuet",
    TP_FIRE: "bolero", TP_WATER: "serenade", TP_SPIRIT: "requiem", TP_SHADOW: "nocturne", TP_LIGHT: "prelude" };
  const SONGS_MM = { TIME: ["time", 1], HEALING: ["healing", 1], EPONA: ["epona", 1], SOARING: ["soaring", 1], STORMS: ["storms", 1],
    AWAKENING: ["sonata", 1], GORON: ["lullaby", 2], GORON_HALF: ["lullaby", 1], ZORA: ["nova", 1], EMPTINESS: ["elegy", 1], ORDER: ["oath", 1] };
  const DUNGEONS_OOT = { FOREST: "forest", FIRE: "fire", WATER: "water", SHADOW: "shadow", SPIRIT: "spirit", BOTW: "botw", GF: "fortress", GTG: "gtg", GANON: "light" };
  const DUNGEONS_MM = { WF: "woodfall", SH: "snowhead", GB: "greatbay", ST: "stonetower" };
  const ADULT_TRADE = ["POCKET_EGG", "POCKET_CUCCO", "COJIRO", "ODD_MUSHROOM", "ODD_POTION", "POACHER_SAW", "BROKEN_GORON_SWORD",
    "PRESCRIPTION", "EYEBALL_FROG", "EYE_DROPS", "CLAIM_CHECK"];
  const ADULT_IDS = ["trade_pocket", "trade_pocket", "trade_cojiro", "trade_mushroom", "trade_potion", "trade_saw", "trade_broken_sword",
    "trade_prescription", "trade_frog", "trade_drops", "trade_claim"];
  const OOT = {
    BOW: "bow", SLINGSHOT: "slingshot", BOMB_BAG: "bombbag", HOOKSHOT: "hookshot", ARROW_FIRE: "fire_arrow", ARROW_ICE: "ice_arrow",
    ARROW_LIGHT: "light_arrow", SPELL_FIRE: "dins", SPELL_WIND: "farore", SPELL_LOVE: "nayru", BOOMERANG: "boomerang", HAMMER: "hammer",
    LENS: "lens", MAGIC_BEAN: "beans", OCARINA: "ocarina", BOMBCHU_BAG: "bombchu", SWORD_KOKIRI: "sword", SWORD_MASTER: "master",
    SWORD_GORON: "biggoron", SWORD_KNIFE: "biggoron", SWORD_BIGGORON: "biggoron", SHIELD_MIRROR: "mirror", STRENGTH: "strength",
    SCALE: "scale", MEDALLION_FOREST: "forest_m", MEDALLION_FIRE: "fire_m", MEDALLION_WATER: "water_m", MEDALLION_SPIRIT: "spirit_m",
    MEDALLION_SHADOW: "shadow_m", MEDALLION_LIGHT: "light_m", STONE_EMERALD: "kokiri", STONE_RUBY: "goron", STONE_SAPPHIRE: "zora",
    STONE_OF_AGONY: "agony", GERUDO_CARD: "gerudo", MAGIC_UPGRADE: "dmagic", BOOTS_IRON: "iron", BOOTS_HOVER: "hover",
    TUNIC_GORON: "goron_tunic", TUNIC_ZORA: "zora_tunic", ZELDA_LETTER: "zelda_letter", MASK_SKULL: "skull_mask", MASK_TRUTH: "truth_mask",
  };
  const MM = {
    OCARINA: "mm_ocarina", BOW: "mm_bow", BOMB_BAG: "mm_bombbag", HOOKSHOT: "mm_hookshot", ARROW_FIRE: "mm_fire_arrow",
    ARROW_ICE: "mm_ice_arrow", ARROW_LIGHT: "mm_light_arrow", BOMBCHU_BAG: "mm_bombchu", MAGIC_BEAN: "mm_beans", LENS: "mm_lens",
    POWDER_KEG: "mm_keg", PICTOGRAPH_BOX: "mm_picto", GREAT_FAIRY_SWORD: "mm_gfsword", SWORD: "mm_sword", WALLET: "mm_wallet",
    MAGIC_UPGRADE: "mm_magic", MOON_TEAR: "moon_tear", DEED_LAND: "deed_land", DEED_SWAMP: "deed_swamp", DEED_MOUNTAIN: "deed_mountain",
    DEED_OCEAN: "deed_ocean", ROOM_KEY: "room_key", LETTER_TO_KAFEI: "letter_kafei", LETTER_TO_MAMA: "letter_mama",
    PENDANT_OF_MEMORIES: "pendant", REMAINS_ODOLWA: "mm_woodfall", REMAINS_GOHT: "mm_snowhead", REMAINS_GYORG: "mm_greatbay",
    REMAINS_TWINMOLD: "mm_stonetower", STRAY_FAIRY_TOWN: "fairy_clocktown",
  };
  const MM_MASKS = { POSTMAN: "postmans_hat", ALL_NIGHT: "all_night_mask", BLAST: "blast_mask", STONE: "stone_mask", GREAT_FAIRY: "great_fairys_mask",
    DEKU: "deku_mask", KEATON: "keaton_mask", BREMEN: "bremen_mask", BUNNY: "bunny_hood", DON_GERO: "don_geros_mask", SCENTS: "mask_of_scents",
    GORON: "goron_mask", ROMANI: "romanis_mask", TROUPE_LEADER: "circus_leaders_mask", KAFEI: "kafeis_mask", COUPLE: "couples_mask",
    TRUTH: "mask_of_truth", ZORA: "zora_mask", KAMARO: "kamaros_mask", GIBDO: "gibdo_mask", GARO: "garos_mask", CAPTAIN: "captains_hat",
    GIANT: "giants_mask", FIERCE_DEITY: "fierce_deitys_mask" };
  const TRANSFORM = ["DEKU", "GORON", "ZORA", "FIERCE_DEITY"];
  const bottles = () => v("bottle") + [1, 2, 3, 4, 5, 6].filter(i => v("mm_bottle" + i)).length;

  // nombre possédé, ou undefined quand le tracker n'a pas de case pour cet objet
  function tracked(game, item) {
    if (/^(KEY_RING|SKELETON_KEY|SONG_NOTE|SHARED_|PLATINUM_TOKEN|RUPEE_MAGICAL|TRANSCENDENT_FAIRY)/.test(item)) return 0;
    if (item.includes("BOTTLE") || item.includes("POTION_") || item === "RUTO_LETTER") return item.includes("RUTO") ? v("ruto_letter") : bottles();
    let m;
    if (game === "oot") {
      if ((m = item.match(/^SONG_(.+)$/))) return SONGS_OOT[m[1]] ? v("song_" + SONGS_OOT[m[1]]) : 0;
      if ((m = item.match(/^SMALL_KEY_(\w+)$/)) && DUNGEONS_OOT[m[1]]) return m[1] === "GF" ? undefined : v(DUNGEONS_OOT[m[1]] + "_keys");
      if ((m = item.match(/^BOSS_KEY_(\w+)$/)) && DUNGEONS_OOT[m[1]]) return v(DUNGEONS_OOT[m[1]] + "_boss");
      if (item === "SHIELD_DEKU") return v("deku") || undefined;
      if (item === "SHIELD_HYLIAN") return v("hylian") || undefined;
      if (item === "SHIELD") return v("mirror") ? 3 : v("hylian") ? 2 : v("deku") ? 1 : undefined;
      if (item === "WALLET") return v("wallet");
      if (item === "GS_TOKEN") return v("gs") || undefined;
      if (item === "WEIRD_EGG") return v("weird_egg") >= 1 ? 1 : 0;
      if (item === "CHICKEN") return v("weird_egg") >= 2 ? 1 : 0;
      const t = ADULT_TRADE.indexOf(item);
      if (t >= 0) return item === "POCKET_CUCCO" ? (v("trade_pocket") >= 2 ? 1 : 0) : v(ADULT_IDS[t]);
      return OOT[item] ? v(OOT[item]) : undefined;
    }
    if (item === "@masks") return Object.entries(MM_MASKS).filter(([k, id]) => !TRANSFORM.includes(k) && v("mm_" + id)).length;
    if ((m = item.match(/^SONG_(.+)$/))) { const s = SONGS_MM[m[1]]; return s ? (v("mm_song_" + s[0]) >= s[1] ? 1 : 0) : 0; }
    if ((m = item.match(/^MASK_(.+)$/))) return MM_MASKS[m[1]] ? v("mm_" + MM_MASKS[m[1]]) : undefined;
    if ((m = item.match(/^SMALL_KEY_(\w+)$/)) && DUNGEONS_MM[m[1]]) return v(DUNGEONS_MM[m[1]] + "_keys");
    if ((m = item.match(/^BOSS_KEY_(\w+)$/)) && DUNGEONS_MM[m[1]]) return v(DUNGEONS_MM[m[1]] + "_boss");
    if ((m = item.match(/^STRAY_FAIRY_(WF|SH|GB|ST)$/))) return v("fairy_" + DUNGEONS_MM[m[1]]);
    if (item === "SHIELD_HERO") return v("mm_shield") >= 1 ? 1 : 0;
    if (item === "SHIELD_MIRROR") return v("mm_shield") >= 2 ? 1 : 0;
    if (item === "SHIELD") return v("mm_shield") || undefined;
    if (item === "SWORD_KOKIRI") return v("mm_sword") >= 1 ? 1 : 0;
    if (item === "SWORD_RAZOR") return v("mm_sword") >= 2 ? 1 : 0;
    if (item === "SWORD_GILDED") return v("mm_sword") >= 3 ? 1 : 0;
    return MM[item] ? v(MM[item]) : undefined;
  }

  // ---------- Zones ---------- position en % sur la carte, nom affiché
  const AREAS = {
    "oot:kokiri_forest": [79, 63, "Kokiri Forest"], "oot:deku_tree": [89, 56, "Deku Tree"], "oot:lost_woods": [76, 46, "Lost Woods"],
    "oot:sacred_forest_meadow": [79, 37, "Sacred Forest Meadow"], "oot:forest_temple": [85, 37, "Forest Temple"],
    "oot:hyrule_field": [50, 52, "Hyrule Field"], "oot:lon_lon_ranch": [47, 43, "Lon Lon Ranch"], "oot:market": [53, 21, "Market"],
    "oot:temple_of_time": [57, 25, "Temple of Time"], "oot:treasure_chest_game": [49, 24, "Treasure Chest Game"],
    "oot:hyrule_ganon_castle": [53, 11, "Hyrule / Ganon Castle"], "oot:ganon_castle": [57, 8, "Ganon's Castle"], "oot:ganon_tower": [49, 7, "Ganon's Tower"],
    "oot:kakariko": [65, 23, "Kakariko"], "oot:bottom_of_the_well": [68, 27, "Bottom of the Well"], "oot:graveyard": [71, 22, "Graveyard"],
    "oot:shadow_temple": [75, 25, "Shadow Temple"], "oot:death_mountain_trail": [62, 13, "Death Mountain Trail"],
    "oot:goron_city": [68, 9, "Goron City"], "oot:dodongo_cavern": [59, 16, "Dodongo's Cavern"], "oot:death_mountain_crater": [61, 5, "Death Mountain Crater"],
    "oot:fire_temple": [66, 4, "Fire Temple"], "oot:zora_river": [76, 32, "Zora's River"], "oot:zora_domain": [89, 29, "Zora's Domain"],
    "oot:zora_fountain": [94, 24, "Zora's Fountain"], "oot:jabu_jabu": [97, 30, "Jabu-Jabu"], "oot:ice_cavern": [93, 17, "Ice Cavern"],
    "oot:lake_hylia": [38, 83, "Lake Hylia"], "oot:water_temple": [36, 90, "Water Temple"], "oot:gerudo_valley": [25, 36, "Gerudo Valley"],
    "oot:gerudo_fortress": [21, 22, "Gerudo Fortress"], "oot:thieves_hideout": [17, 18, "Thieves' Hideout"],
    "oot:gerudo_training_grounds": [25, 17, "Gerudo Training Grounds"], "oot:haunted_wasteland": [12, 23, "Haunted Wasteland"],
    "oot:desert_colossus": [6, 17, "Desert Colossus"], "oot:spirit_temple": [3, 13, "Spirit Temple"], "oot:_system": [4, 92, "Divers"],

    "mm:clock_town": [54.5, 52, "Clock Town"], "mm:termina_field": [50, 61, "Termina Field"], "mm:road_to_swamp": [55, 69, "Road to Swamp"],
    "mm:southern_swamp": [52, 78, "Southern Swamp"], "mm:swamp_spider_house": [44, 82, "Swamp Spider House"],
    "mm:woods_of_mystery": [61, 75, "Woods of Mystery"], "mm:deku_palace": [50, 88, "Deku Palace"], "mm:deku_shrine": [56, 92, "Deku Shrine"],
    "mm:woodfall": [60, 85, "Woodfall"], "mm:woodfall_temple": [65, 90, "Woodfall Temple"], "mm:milk_road": [45, 46, "Milk Road"],
    "mm:romani_ranch": [39, 42, "Romani Ranch"], "mm:path_to_mountain_village": [54, 39, "Path to Mountain Village"],
    "mm:mountain_village": [54, 29, "Mountain Village"], "mm:twin_islands": [61, 27, "Twin Islands"], "mm:goron_village": [67, 25, "Goron Village"],
    "mm:path_to_snowhead": [52, 21, "Path to Snowhead"], "mm:snowhead": [50, 13, "Snowhead"], "mm:snowhead_temple": [49, 6, "Snowhead Temple"],
    "mm:great_bay_coast": [27, 59, "Great Bay Coast"], "mm:ocean_spider_house": [31, 51, "Ocean Spider House"],
    "mm:pirate_fortress": [15, 49, "Pirates' Fortress"], "mm:pinnacle_rock": [15, 66, "Pinnacle Rock"], "mm:zora_cape": [21, 72, "Zora Cape"],
    "mm:zora_hall": [23, 80, "Zora Hall"], "mm:great_bay_temple": [8, 62, "Great Bay Temple"], "mm:road_to_ikana": [68, 56, "Road to Ikana"],
    "mm:ikana_graveyard": [73, 49, "Ikana Graveyard"], "mm:ikana_valley": [82, 57, "Ikana Canyon"], "mm:beneath_the_well": [85, 51, "Beneath the Well"],
    "mm:ancient_castle_of_ikana": [88, 61, "Ikana Castle"], "mm:secret_shrine": [89, 70, "Secret Shrine"], "mm:stone_tower": [86, 41, "Stone Tower"],
    "mm:stone_tower_temple": [95, 36, "Stone Tower Temple"], "mm:moon": [50, 2, "Moon"], "mm:_system": [4, 94, "Divers"],
  };
  const merge = a => (a === "mm:stone_tower_temple_inverted" ? "mm:stone_tower_temple" : a);

  // ---------- Catégories de checks ----------
  const CATS = [["base", "Coffres et dons"], ["gs", "Skulltulas"], ["shop", "Boutiques"], ["scrub", "Scrubs"], ["cow", "Vaches"], ["other", "Herbe, pots…"]];
  const catOf = type => ({ chest: "base", npc: "base", collectible: "base", sf: "base", gs: "gs", shop: "shop", scrub: "scrub", cow: "cow" }[type] || "other");
  let cats = { base: true, gs: false, shop: false, scrub: false, cow: false, other: false };
  try { Object.assign(cats, JSON.parse(localStorage.getItem(CAT_KEY))); } catch {}

  // zone -> liste des checks { id, name, cat }
  const list = new Map(Object.keys(AREAS).map(a => [a, []])), seen = new Set();
  for (const [key, r] of Object.entries(DATA.regions)) {
    const game = key.slice(0, key.indexOf(":"));
    for (const name of Object.keys(r.locations)) {
      const id = `${game}:${name}`, check = DATA.checks[game][name];
      if (seen.has(id) || !check) continue;   // les pierres à potins n'ont pas de check
      seen.add(id);
      list.get(merge(r.area))?.push({ id, name, cat: catOf(check[0]) });
    }
  }

  // ---------- Affichage ----------
  const style = document.createElement("style");
  style.textContent = `
    #mappanel { display: none; flex: 1; min-width: 320px; max-width: 1100px; padding: 6px; font-size: 13px; }
    body.withmap #mappanel { display: block; }
    #mappanel label { margin-right: 10px; white-space: nowrap; cursor: pointer; }
    .mapbox { position: relative; margin: 6px auto 0; width: 100%; max-width: max(360px, calc((100vh - 130px) * .85)); border: 2px solid #555; border-radius: 6px; overflow: hidden; }
    .mapbox img { display: block; width: 100%; }
    .mark { position: absolute; transform: translate(-50%, -50%) scale(var(--dot, 1)); min-width: 20px; height: 20px; padding: 0 3px; border-radius: 4px; border: 2px solid #000;
      font: bold 11px/16px "Segoe UI", sans-serif; text-align: center; color: #000; cursor: pointer; }
    .mark.all { background: #3ddc4a; } .mark.some { background: #ffb21c; } .mark.none { background: #e0453a; color: #fff; }
    .mark.done { background: #777; opacity: .55; } .mark.sel { outline: 3px solid #fff; }
    #checks { position: sticky; bottom: 0; max-height: 45vh; overflow: auto; margin-top: 6px; background: #151515; border: 1px solid #555; border-radius: 6px; padding: 6px 8px; }
    #checks:empty { display: none; }
    #checks h4 { margin: 0 0 4px; display: flex; justify-content: space-between; gap: 8px; }
    #checks button { background: #2a2a2a; color: #eee; border: 1px solid #555; border-radius: 4px; cursor: pointer; }
    #checks div.chkline { padding: 1px 0; cursor: pointer; } #checks div.chkline:hover { background: #ffffff18; }
    .chkline.yes { color: #5dff5d; } .chkline.no { color: #ff7b70; } .chkline.done { color: #888; text-decoration: line-through; }`;
  document.head.appendChild(style);

  const panel = document.getElementById("mappanel");
  panel.innerHTML = `<div id="mapbar"><span title="Taille de la carte dans la place qui lui reste">Carte <button type="button" data-size="-5">−</button> <b></b> <button type="button" data-size="5">+</button></span>
    <label>Place <select><option value="right">À droite</option><option value="left">À gauche</option><option value="top">En haut</option><option value="bottom">En bas</option></select></label>
    <button type="button" id="maplock" title="Verrouiller la taille et la place de la carte"></button></div><div id="mapcats"></div><small>Logique d'OoTMM avec les réglages par défaut.</small>
    <div id="maps"><div class="mapbox" id="map-oot"><img alt="Hyrule" src="items/ootr/map/overworld.jpg"></div>
    <div class="mapbox" id="map-mm"><img alt="Termina" src="items/mm/map/overworld.png"></div></div><div id="checks"></div>`;
  for (const [id, label] of CATS) {
    const l = document.createElement("label");
    l.innerHTML = `<input type="checkbox"> <span></span>`;
    l.querySelector("span").textContent = label;
    const box = l.querySelector("input");
    box.checked = cats[id];
    box.addEventListener("change", () => { cats[id] = box.checked; localStorage.setItem(CAT_KEY, JSON.stringify(cats)); draw(); });
    panel.querySelector("#mapcats").appendChild(l);
  }
  const marks = new Map();
  for (const [area, [x, y, name]] of Object.entries(AREAS)) {
    const m = document.createElement("div");
    m.style.left = x + "%"; m.style.top = y + "%"; m.title = name;
    m.addEventListener("click", () => { selected = selected === area ? null : area; draw(); });
    panel.querySelector("#map-" + area.split(":")[0]).appendChild(m);
    marks.set(area, m);
  }

  let available = new Set(), selected = null;
  const done = id => !!state["done_" + id];
  // un check impossible même avec tous les objets n'existe qu'avec d'autres réglages de seed : on le cache
  let possible = null;
  const shown = area => list.get(area).filter(c => cats[c.cat] && (!possible || possible.has(c.id)));
  function draw() {
    for (const [area, m] of marks) {
      const all = shown(area), left = all.filter(c => !done(c.id)), ok = left.filter(c => available.has(c.id)).length;
      m.style.display = all.length ? "" : "none";
      m.className = "mark " + (!left.length ? "done" : !ok ? "none" : ok === left.length ? "all" : "some") + (area === selected ? " sel" : "");
      m.textContent = left.length ? ok || left.length : "✔";
      m.title = `${AREAS[area][2]} : ${ok} / ${left.length}`;
    }
    const box = panel.querySelector("#checks");
    box.replaceChildren();
    if (!selected) return;
    const all = shown(selected);
    const head = document.createElement("h4");
    head.innerHTML = `<span></span><button type="button">✕</button>`;
    head.querySelector("span").textContent = AREAS[selected][2];
    head.querySelector("button").addEventListener("click", () => { selected = null; draw(); });
    box.appendChild(head);
    for (const c of all) {
      const line = document.createElement("div");
      line.className = "chkline " + (done(c.id) ? "done" : available.has(c.id) ? "yes" : "no");
      line.textContent = c.name;
      line.addEventListener("click", () => { if (done(c.id)) delete state["done_" + c.id]; else state["done_" + c.id] = 1; save(); });
      box.appendChild(line);
    }
  }

  let timer = null;
  function refresh() {
    clearTimeout(timer);
    if (!document.body.classList.contains("withmap")) return;
    timer = setTimeout(() => {
      possible ||= OOTXMM_LOGIC.solve((game, item) => (item.startsWith("SHARED_") ? 0 : 99));
      available = OOTXMM_LOGIC.solve(tracked);
      draw();
    }, 80);
  }
  const button = document.getElementById("togglemap");
  function show(on) {
    document.body.classList.toggle("withmap", on);
    button.textContent = on ? "Carte : ON" : "Carte : OFF";
    button.classList.toggle("active", on);
    localStorage.setItem(SHOW_KEY, on ? "1" : "0");
    window.dispatchEvent(new Event("resize"));
    refresh();
  }
  button.addEventListener("click", () => show(!document.body.classList.contains("withmap")));
  // ---------- Auto-tracking : drapeaux des coffres, objets au sol et skulltulas d'OoT ----------
  // Ne coche qu'à l'apparition d'un drapeau et ne décoche jamais : un check décoché à la main reste décoché.
  let flagged = new Set();
  function applyFlags(oot, mm, cycle, live) {
    const word = (hex, at, n = 4) => parseInt(hex.substr(at * 2, n * 2), 16) >>> 0;
    const bit = (value, b) => (value >>> b) & 1;
    const scene = word(live, 0, 2), liveChest = word(live, 6), liveItem = word(live, 10);
    const isSet = (game, kind, s, f) => {
      if (game === "oot") {
        if (!oot) return 0;
        if (kind === "g") return bit(word(oot, 0xE9C + (f >> 3) + 3 - 2 * ((f >> 3) % 4), 1), f & 7);
        const here = s === scene ? bit(kind === "c" ? liveChest : liveItem, f) : 0;
        return bit(word(oot, 0xD4 + 0x1C * s + (kind === "c" ? 0 : 0xC)), f) | here;
      }
      if (!mm) return 0;
      const at = kind === "c" ? 0 : 0x10;
      return bit(word(mm, 0xF8 + 0x1C * s + at), f) | bit(word(cycle, 0x14 * s + at), f);
    };
    let changed = false;
    for (const checks of list.values()) for (const c of checks) {
      const game = c.id.slice(0, c.id.indexOf(":"));
      const [, , kind, s, f] = DATA.checks[game][c.name];
      if (!kind || flagged.has(c.id) || !isSet(game, kind, s, f)) continue;
      flagged.add(c.id);
      if (!done(c.id)) { state["done_" + c.id] = 1; changed = true; }
    }
    if (changed) { save(); if (document.body.classList.contains("withmap")) draw(); }
  }

  window.OOTXMM_MAP = { refresh, tracked, list, applyFlags, resetFlags: () => { flagged = new Set(); } };
  show(localStorage.getItem(SHOW_KEY) === "1");
})();
