// WillxTracker : logique des checks pour Spirit Tracks et Phantom Hourglass.
// Les règles viennent des mondes Archipelago (st_logic.js / ph_logic.js, générés) ; ce fichier les évalue.
// Utilise les globales de la page : state, save. Résultat par check : 2 = dans la logique, 1 = hors logique, 0 = pas possible.
(() => {
  // ----------------------------------------------------------------- petit « Python » pour les règles générées
  const P = {};
  const isRule = x => !!x && typeof x.r === "function";
  const isFilter = x => !!x && x.filter === true;
  class Opt {
    constructor(def, value) { this.def = def; this.value = value; }
    get name() { return Object.keys(this.def.choices || {}).find(k => this.def.choices[k] === this.value) ?? String(this.value); }
  }
  const plain = x => x instanceof Opt ? (x.def.kind === "set" ? x.value : x.value) : x;
  P.kw = o => ({ isKw: true, ...o });
  const split = args => { const last = args[args.length - 1]; return last && last.isKw ? [args.slice(0, -1), last] : [args, {}]; };
  P.truthy = x => {
    if (x instanceof Opt) x = x.value;
    if (Array.isArray(x)) return x.length > 0;
    if (x instanceof Set) return x.size > 0;
    return !!x;
  };
  P.and_ = (...f) => { let v = true; for (const g of f) { v = g(); if (!P.truthy(v)) return v; } return v; };
  P.or_ = (...f) => { let v = false; for (const g of f) { v = g(); if (P.truthy(v)) return v; } return v; };
  const same = (a, b) => {
    if (a instanceof Opt && typeof b === "string") return a.name === b;
    if (b instanceof Opt && typeof a === "string") return b.name === a;
    a = plain(a); b = plain(b);
    return Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((v, i) => same(v, b[i])) : a === b;
  };
  const within = (a, b) => {
    if (b instanceof Opt) b = b.value;
    if (typeof b === "string") return b.includes(a);
    if (Array.isArray(b)) return b.some(v => same(a, v));
    if (b instanceof Set) return b.has(plain(a));
    return b != null && plain(a) in b;
  };
  P.cmp = (a, op, b) => op === "==" ? same(a, b) : op === "!=" ? !same(a, b) : op === "in" ? within(a, b) : op === "not in" ? !within(a, b)
    : op === "<" ? plain(a) < plain(b) : op === "<=" ? plain(a) <= plain(b) : op === ">" ? plain(a) > plain(b) : plain(a) >= plain(b);
  P.add = (a, b) => Array.isArray(a) ? a.concat(b) : plain(a) + plain(b);
  P.sub = (a, b) => plain(a) - plain(b);
  P.mul = (a, b) => Array.isArray(a) ? Array.from({ length: b }, () => a).flat() : plain(a) * plain(b);
  P.div = (a, b) => plain(a) / plain(b);
  P.idiv = (a, b) => Math.floor(plain(a) / plain(b));
  P.iter = x => Array.isArray(x) || typeof x === "string" || x instanceof Set ? x : Object.keys(x || {});
  P.at = (o, k) => (Array.isArray(o) || typeof o === "string") && k < 0 ? o[o.length + k] : o[plain(k)];
  P.slice = (o, a, b) => o.slice(a ?? 0, b ?? o.length);
  P.attr = (o, name) => name === "value" && o instanceof Opt ? o.value : o instanceof Opt ? o[name] : o?.[name];
  P.m = (o, name, args) => {
    if (typeof o === "string") return name === "lower" ? o.toLowerCase() : name === "upper" ? o.toUpperCase()
      : name === "startswith" ? o.startsWith(args[0]) : name === "endswith" ? o.endsWith(args[0]) : name === "replace" ? o.split(args[0]).join(args[1])
      : name === "split" ? (args.length ? o.split(args[0] ?? /\s+/) : o.trim().split(/\s+/)) : name === "join" ? args[0].join(o) : o[name](...args);
    if (Array.isArray(o)) { if (name === "append") return o.push(args[0]); if (name === "extend") return o.push(...args[0]); if (name === "copy") return o.slice(); if (name === "index") return o.indexOf(args[0]); if (name === "count") return o.filter(v => same(v, args[0])).length; }
    if (typeof o?.[name] === "function") return o[name](...args);   // state / world
    if (name === "items") return Object.entries(o); if (name === "keys") return Object.keys(o); if (name === "values") return Object.values(o);
    if (name === "get") return args[0] in o ? o[args[0]] : args[1] ?? null;
    throw new Error("méthode " + name);
  };
  P.range = (a, b) => b === undefined ? Array.from({ length: a }, (_, i) => i) : Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i);
  P.len = x => Array.isArray(x) || typeof x === "string" ? x.length : Object.keys(x).length;
  P.int = x => Math.trunc(plain(x)); P.abs = x => Math.abs(plain(x)); P.ceil = x => Math.ceil(plain(x)); P.floor = x => Math.floor(plain(x));
  P.min = (...a) => Math.min(...(a.length === 1 ? a[0] : a).map(plain));
  P.max = (...a) => Math.max(...(a.length === 1 ? a[0] : a).map(plain));
  P.sum = a => a.reduce((s, v) => s + plain(v), 0);
  P.any = a => a.some(P.truthy); P.all = a => a.every(P.truthy);
  P.enumerate = a => a.map((v, i) => [i, v]); P.zip = (...a) => (a[0] || []).map((_, i) => a.map(x => x[i]));
  P.list = a => [...P.iter(a)]; P.str = x => String(plain(x)); P.set = a => [...new Set(a || [])]; P.sorted = a => [...a].sort(); P.dict = o => ({ ...o });
  P.cls = (name, choices) => { const c = { clsName: name }; for (const [k, v] of Object.entries(choices)) c["option_" + k] = v; return c; };

  // ----- règles -----
  const rule = r => ({ r });
  const toRule = x => isRule(x) ? x : isFilter(x) ? rule(s => s.passes([x])) : Array.isArray(x) ? rule(s => s.passes(x))
    : rule(() => P.truthy(x));
  P.bor = (a, b) => { if (typeof a === "number") return a | plain(b); const x = toRule(a), y = toRule(b); return rule(s => x.r(s) || y.r(s)); };
  P.band = (a, b) => { if (typeof a === "number") return a & plain(b); const x = toRule(a), y = toRule(b); return rule(s => x.r(s) && y.r(s)); };
  const make = (kw, test) => {
    const options = kw.options || [], fallback = !!kw.filtered_resolution;
    return rule(s => s.passes(options) ? test(s) : fallback);
  };
  P.OptionFilter = (...args) => { const [a, kw] = split(args); return { filter: true, cls: a[0], value: a[1], op: a[2] ?? kw.operator ?? "eq" }; };
  P.FromOption = cls => ({ from: s => s.byClass(cls.clsName) });
  P.FromWorldAttr = name => ({ from: s => s.world[name] ?? 0 });
  const num = (v, s) => v && v.from ? plain(v.from(s)) : plain(v);
  P.Has = (...args) => { const [[item, count], kw] = split(args); const n = count ?? kw.count ?? 1; return make(kw, s => s.count(item) >= num(n, s)); };
  P.HasAll = (...args) => { const [items, kw] = split(args); return make(kw, s => items.every(i => s.count(i) > 0)); };
  P.HasAny = (...args) => { const [items, kw] = split(args); return make(kw, s => items.some(i => s.count(i) > 0)); };
  P.HasFromList = (...args) => { const [items, kw] = split(args); return make(kw, s => items.reduce((n, i) => n + s.count(i), 0) >= num(kw.count ?? 1, s)); };
  P.HasFromListUnique = (...args) => { const [items, kw] = split(args); return make(kw, s => items.filter(i => s.count(i) > 0).length >= num(kw.count ?? 1, s)); };
  P.HasGroup = (...args) => { const [[group, count], kw] = split(args); return make(kw, s => s.group(group) >= num(count ?? kw.count ?? 1, s)); };
  P.HasGroupUnique = (...args) => { const [[group, count], kw] = split(args); return make(kw, s => s.groupUnique(group) >= num(count ?? kw.count ?? 1, s)); };
  P.And = (...args) => { const [a, kw] = split(args); const list = a.map(toRule); return make(kw, s => list.every(x => x.r(s))); };
  P.Or = (...args) => { const [a, kw] = split(args); const list = a.map(toRule); return make(kw, s => list.some(x => x.r(s))); };
  P.Filtered = (...args) => { const [[inner], kw] = split(args); const x = toRule(inner); return make(kw, s => x.r(s)); };
  P.True_ = (...args) => make(split(args)[1], () => true);
  P.False_ = (...args) => make(split(args)[1], () => false);
  P.CanReachRegion = name => rule(s => s.regions.has(name));
  P.CanReachLocation = name => rule(s => s.regions.has(s.data.locations[name]));
  // règles propres à un jeu (réécrites à la main d'après RuleClasses.py)
  P.DungeonIsRemoved = () => rule(() => false);
  P.LocationNotExcluded = () => rule(() => true);
  P.HasShuffledSection = (item, section) => rule(s => s.count(item) >= (item.startsWith("Big") ? 1 : 3) * (s.world.tower_section_lookup[section] ?? section));
  const farming = s => (s.count("_has_treasure_teller") && ((s.count("_can_farm_totok") && s.count("Sword (Progressive)") >= 2)
      || (s.opt("randomize_minigames") && (s.count("_can_play_archery") || s.count("_can_play_cannon_game") || s.count("_can_play_goron_race")))))
    || (s.count("_can_play_harrow") && s.opt("randomize_harrow"));
  const rupees = s => s.count("Rupees") + (s.count("_has_treasure_teller") ? s.count("Treasure") : 0);
  const beedle = (s, price) => {
    if (s.glitched || farming(s)) return true;
    const pts = s.count("Beedle Points");
    return rupees(s) >= price - 1500 * (1 - (pts >= 100 ? 0.7 : pts >= 50 ? 0.8 : pts >= 20 ? 0.9 : 1));
  };
  P.BeedleShop = price => rule(s => beedle(s, price));
  P.IslandShop = price => rule(s => {
    if (s.glitched || farming(s)) return true;
    const other = s.count("SW Sea Chart") ? (1550 + (s.opt("randomize_masked_beedle") ? 1500 : 0)) * 0.7 : 0;
    return rupees(s) >= price + other;
  });
  P.HasBeedlePoints = price => rule(s => {
    if (s.glitched) return true;
    const mode = s.world.options.randomize_beedle_membership?.name, have = s.count("Beedle Points");
    const buy = () => price - have <= 0 || beedle(s, s.world.required_rupees);
    return mode === "randomize" ? (price <= 20 ? buy() : have >= price) : mode === "randomize_with_grinding" ? buy() : false;
  });
  P.HasTime = (time, floorFunc, room = 4) => rule(s => {
    const mode = s.opt("ph_time_logic");
    if (mode === 5) return true;
    if (mode > 2) return (typeof room === "string" || room > { 3: 0, 4: 3 }[mode]) ? s.count("Phantom Hourglass") > 0 : true;
    const heart = s.opt("ph_heart_time");
    const sand = s.opt("ph_required") && !s.count("Phantom Hourglass") ? (s.count("Heart Container") + 2) * heart : s.count("Sand") + heart * 2;
    return sand >= Math.ceil((floorFunc(s, 1) + time) / ({ 0: 1, 1: 2, 2: 4, "-1": 0.5 }[mode] ?? 1));
  });
  P.TotOKSmallKeys = base => rule(s => {
    if (s.count("Keyring (Temple of the Ocean King)")) return true;
    let sub = 0;
    if (base >= 2 && s.glitched && !s.count("_UT_got_chart")) sub++;
    const pedestals = s.opt("randomize_pedestal_items");
    if (base >= 5 && (s.count("Grappling Hook") || (pedestals && (s.glitched || s.opt("logic") > 0 || pedestals > 1)))) sub++;
    return s.count("Small Key (Temple of the Ocean King)") >= base - sub;
  });
  P.HasRequiredSpirits = () => rule(s => {
    const spirits = s.world.boss_reward_items_pool.filter(i => /Spirit/.test(i));
    if (!spirits.length) return true;
    if (spirits.includes("Spirit (Progressive)")) return s.count("Spirit (Progressive)") >= spirits.length
      && (spirits.length === 3 || s.count("_required_dungeon") >= spirits.length);
    return spirits.every(i => s.count(i) > 0);
  });

  // ----------------------------------------------------------------- tracker -> noms d'objets Archipelago
  const low = s => s.replace(/\W/g, "").toLowerCase();
  const flip = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
  const ST_ONE = { bow_light: "Bow of Light", whirlwind: "Whirlwind", boomerang: "Boomerang", whip: "Whip", sand_wand: "Sand Wand",
    cannon: "Cannon", wagon: "Wagon", net: "Rabbit Net", flute: "Spirit Flute", compass: "Compass of Light", sword_beam: "Sword Beam Scroll",
    great_spin: "Great Spin Scroll", stampbook: "Stamp Book", song_awakening: "Song of Awakening", song_healing: "Song of Healing",
    song_birds: "Song of Birds", song_light: "Song of Light", song_discovery: "Song of Discovery", c_lumber: "Cargo: Lumber",
    c_steel: "Cargo: Goron Steel", c_fish: "Cargo: Fish", c_ore: "Cargo: Dark Ore", c_vessel: "Cargo: Vessel" };
  const ST_DUNGEONS = { tunnel: "Tunnel to ToS", wooded: "Wooded Temple", blizzard: "Blizzard Temple", marine: "Marine Temple",
    mountain: "Mountain Temple", desert: "Desert Temple", tos2: "ToS 2", tos3: "ToS 3", tos4: "ToS 4", tos5: "ToS 5", tos6: "ToS 6" };
  const ST_RAIL = { "Ocean Shortcut Tracks": "Forest Realm Ocean Shortcut Tracks", "Desert Tracks": "Sand Realm Tracks" };
  const ST_PORTALS = {
    "Hyrule Castle to Anouki Village": ["Castle Town Portal", "Anouki Village Portal"], "Trading Post to E Snow Realm": ["S Trading Post Portal", "E Snow Realm Portal"],
    "Desert Temple to Sand Realm": ["Desert Temple Portal", "Desert Realm Portal"], "Sand Valley to Marine Temple": ["Fire Realm Sand Portal", "Marine Temple Portal"],
    "Forest Cave to Goron Village": ["Forest Realm Cave Portal", "Goron Village Portal"], "Icy Spring to Mountain Temple": ["N Icy Spring Portal", "Mountain Portal"],
    "Mayscore to Ocean Portal Tracks": ["Mayscore Portal", "Ocean Portal"], "Snow Bridge to Island Sanctuary": ["Snow Realm Bridge Portal", "Island Sanctuary Portal"] };
  const PH_ONE = { boomerang: "Boomerang", grapple: "Grappling Hook", hammer: "Hammer", shovel: "Shovel", cannon: "Cannon", salvage: "Salvage Arm",
    fishing: "Fishing Rod", cyclone: "Cyclone Slate", hourglass: "Phantom Hourglass", blade: "Phantom Blade", clothes: "Hero's New Clothes",
    kaleidoscope: "Kaleidoscope", notebook: "Guard Notebook", woodheart: "Wood Heart", scroll: "Swordsman's Scroll", letter: "Jolene's Letter",
    lure: "Big Catch Lure", chart_sw: "SW Sea Chart", chart_nw: "NW Sea Chart", chart_se: "SE Sea Chart", chart_ne: "NE Sea Chart",
    sunkey: "Sun Key", ghostkey: "Ghost Key", kingskey: "King's Key", necklace: "Regal Necklace", crest_courage: "Courage Crest",
    crest_triforce: "Triforce Crest", crimsonine: "Crimzonine", azurine: "Azurine", aquanine: "Aquanine",
    warp_x: "Golden Frog Glyph X", warp_phi: "Golden Frog Glyph Phi", warp_n: "Golden Frog Glyph N", warp_omega: "Golden Frog Glyph Omega",
    warp_w: "Golden Frog Glyph W", warp_square: "Golden Frog Glyph Square", ship_bright: "Ship: Bright Ship", ship_iron: "Ship: Iron Ship",
    ship_stone: "Ship: Stone Ship", ship_vintage: "Ship: Vintage Ship", ship_demon: "Ship: Demon Ship", ship_tropical: "Ship: Tropical Ship",
    ship_dignified: "Ship: Dignified Ship", ship_gold: "Ship: Golden Ship", fish_skippyjack: "Fish: Skippyjack", fish_toona: "Fish: Toona",
    fish_loovar: "Fish: Loovar", fish_swordfish: "Fish: Rusty Swordfish", fish_neptoona: "Fish: Legendary Neptoona",
    fish_stowfish: "Fish: Stowfish", fish_shadows: "Swordfish Shadows" };
  const PH_DUNGEONS = { tok: "Temple of the Ocean King", mp: "Mountain Passage", fire: "Temple of Fire", wind: "Temple of Wind",
    courage: "Temple of Courage", ice: "Temple of Ice", mutoh: "Mutoh's Temple" };

  const inventories = {
    st(data, get, put) {
      for (const [id, name] of Object.entries(ST_ONE)) if (get(id)) put(name, 1);
      const sword = get("sword"), shield = get("shield");
      put("Sword (Progressive)", sword); if (sword > 1) put("Lokomo Sword", 1);
      if (shield) put("Shield", 1); if (shield > 1) put("Ancient Shield", 1);
      put("Bombs (Progressive)", get("bombs")); if (get("bombs")) put("Bomb Bag", 1);
      put("Bow (Progressive)", get("bow"));
      put("Cargo: Mega Ice", get("c_ice")); put("Cargo: Cuccos", get("c_cucco")); put("Cargo: Cuccos (5)", get("c_cucco"));
      const passengers = {}; for (const name of Object.keys(data.items)) { const m = name.match(/^Passenger: (.+?)(?: \d)?$/); if (m) passengers[low(m[1])] ||= []; if (m) passengers[low(m[1])].push(name); }
      for (const [key, names] of Object.entries(passengers)) if (get("p_" + key)) names.forEach(n => put(n, 1));
      for (const r of ["Grass", "Snow", "Ocean", "Mountain", "Sand"]) put(r + " Rabbit", get("r_" + low(r)));
      let stamps = 0; for (const name of Object.keys(data.items)) if (/^Stamp: /.test(name) && get("st_" + low(name.slice(7)))) { put(name, 1); stamps++; }
      put("Stamp", stamps);
      for (const [id, name] of Object.entries(ST_DUNGEONS)) { put(`Small Key (${name})`, get("sk_" + id)); if (get("bk_" + id)) put(`Boss Key (${name})`, 1); }
      const snurglar = get("sk_snurglar"); put("Mountain Temple Snurglar Key", snurglar); if (snurglar >= 3) ["Orange Snurglar Key", "Purple Snurglar Key", "Gold Snurglar Key"].forEach(n => put(n, 1));
      let tears = 0; for (let s = 1; s <= 6; s++) { const n = get("tear_tos" + s); tears += n; put(`Tear of Light (ToS ${s})`, n); if (n >= 3) put(`Big Tear of Light (ToS ${s})`, 1); }
      put("Tear of Light (Progressive)", tears); put("Big Tear of Light (Progressive)", Math.floor(tears / 3));
      let value = 0;   // trésors (cases t_…)
      for (const name of Object.keys(data.items)) {
        if (!name.startsWith("Treasure: ")) continue;
        const n = get("t_" + low(name.slice(10))); if (!n) continue;
        put(name, n); value += n * [].concat(data.consts.TREASURE_PRICES?.[name] ?? 0)[0];
      }
      put("Treasure", value); put("Treasure Rupees", value);
      for (const [key, v] of Object.entries(state)) if (key.startsWith("rail_") && v) put(ST_RAIL[key.slice(5)] || key.slice(5), 1);
      for (const [portal, rails] of Object.entries(ST_PORTALS)) if (rails.some(r => state["rail_" + r])) put("Portal Unlock: " + portal, 1);
    },
    ph(data, get, put) {
      for (const [id, name] of Object.entries(PH_ONE)) if (get(id)) put(name, 1);
      const sword = get("sword");
      if (sword) { put("Oshus' Sword", 1); put("Sword (Progressive)", sword); }
      if (get("bombs")) { put("Bombs (Progressive)", get("bombs")); put("Bomb Bag", 1); }
      if (get("bow")) { put("Bow (Progressive)", get("bow")); put("Bow", 1); }
      if (get("bombchu")) { put("Bombchus (Progressive)", get("bombchu")); put("Bombchu Bag", 1); }
      put("Fishing Rod (Progressive)", get("fishing") + get("lure") + get("fish_shadows"));
      let spirits = 0;
      for (const [id, s] of [["s_power", "Power"], ["s_wisdom", "Wisdom"], ["s_courage", "Courage"]]) {
        const v = get(id); if (!v) continue;
        spirits++; put(`Spirit of ${s}`, 1); put(`Spirit of ${s} (Progressive)`, v); put(`${s} Upgrade`, v - 1);
      }
      put("Spirit (Progressive)", spirits);
      for (const [id, s] of [["g_power", "Power"], ["g_wisdom", "Wisdom"], ["g_courage", "Courage"]]) put(`${s} Gem`, get(id));
      for (const [id, name] of Object.entries(PH_DUNGEONS)) put(`Small Key (${name})`, get("sk_" + id));
      for (const name of Object.keys(data.items)) { const m = name.match(/^Treasure Map #(\d+) /); if (m && get("tr" + m[1])) put(name, 1); }
    },
  };

  // ----------------------------------------------------------------- événements (objets « gagnés » en atteignant un lieu)
  const events = {
    st(data, w) {
      const o = n => w.options[n]?.value ?? 0, out = [], add = (region, item, n = 1) => { for (let i = 0; i < n; i++) out.push([region, item]); };
      const goals = Object.values(data.consts.BOSS_LOCATION_TO_EVENT_REGION || {});
      if (w.options.goal?.name === "defeat_malladus") { add("malladus goal", "_beaten_game"); goals.forEach(r => add(r, "_dungeon_reward")); }
      if ([3, 4].includes(o("rabbitsanity"))) {
        const rabbits = { grass: { "forest ocean shortcut rabbit": 1, "e mayscore rabbits": 2, "sw trading post rabbit": 1, "wt rabbit": 1, "s rabbit haven rabbits": 2, "nr rabbit haven rabbit": 1, "forest realm rabbits": 2 },
          snow: { "snow realm blizzard rabbits": 2, "snow realm early blizzard rabbits": 3, "blizzard temple tracks rabbits": 1, "snow realm rabbits": 1, "snowdrift station rabbit": 1, "icyspring rabbits": 2 },
          ocean: { "ocean rabbits": 6, "las rabbit": 1, "ocean portal rabbits": 1, "ocean source rabbits": 1, "pirate rabbit": 1 },
          mountain: { "fire realm rabbits": 2, "mountain rabbits": 4, "fire source rabbits": 1, "disorientation rabbits": 1, "eote rabbits": 1, "s mountain temple rabbit": 1 },
          sand: { "sand realm rabbits": 4, "sand restoration rabbits": 3, "sand restoration south rabbits": 2, "sand connection rabbit": 1 } };
        for (const [realm, regions] of Object.entries(rabbits)) for (const [r, n] of Object.entries(regions)) add(r, `_caught_${realm}_rabbits`, n);
      }
      for (const r of ["mayscore whip game", "mayscore leaves", "hyrule castle sword minigame", "pirate hideout minigame", "gtr"]) add(r, "_rupee_farming_spot");
      if (w.options.randomize_passengers?.name === "vanilla") for (const [r, e] of [["pick up bridge worker event", "_kenzo_1"], ["trading post pick up kenzo event", "_kenzo_2"], ["av noko event", "_noko"], ["castle town mona event", "_mona"], ["outset joe event", "_joe"], ["alfonzo event", "_picked_up_alfonzo"], ["mayscore dovok event", "_dovok"], ["pv carben event", "_carben"], ["pirate wadatsumi event", "_wadatsumi"], ["av kofu event", "_kofu"], ["pick up snow goron event", "_snow_goron"], ["pick up city goron event", "_city_goron"], ["snow realm ferrus event", "_ferrus_1"], ["fire realm ferrus event", "_ferrus_2"], ["oct ferrus event", "_ferrus_3"], ["icyspring", "_ferrus_backup"]]) add(r, e);
      if (w.options.randomize_cargo?.name === "vanilla") for (const [r, e] of [["mayscore lumber event", "_buy_lumber"], ["icyspring ice event", "_buy_ice"], ["castle town buy cuccos event", "_buy_cuccos"], ["papuzia buy fish event", "_buy_fish"], ["wise one buy vessel event", "_buy_vessel"], ["dark ore mine ore event", "_buy_ore"], ["goron steel event", "_buy_steel"]]) add(r, e);
      for (const [r, e] of [["linebeck event", "_can_sell_treasure"], ["goron ice event", "_goron_ice"], ["kagoron event", "_visit_kagoron"], ["papuzia village song statue", "_papuzia_sob"], ["disorientation event", "_disorientation_chest"],
        ["bt 1f torches", "_bt_torches"], ["bt 1f ne bell event", "_bt_bell_2"], ["bt 1f nw bell event", "_bt_bell_3"], ["oct 2f boulders event", "_oct_boulders"], ["oct boomerang switch event", "_oct_boomerang"], ["oct 6f sw arena event", "_oct_6f_arena"],
        ["wt warp event", "_wt_warp"], ["bt warp event", "_bt_warp"], ["oct warp event", "_oct_warp"], ["mtt warp event", "_mtt_warp"], ["dt warp event", "_dt_warp"], ["las loop event", "_las6"]]) add(r, e);
      if (o("randomize_passengers")) for (const [r, e] of [["outset delivered ferrus event", "_delivered_ferrus"], ["av goron event", "_av_goron"], ["carben event", "_deliver_carben"]]) add(r, e);
      if (o("randomize_passengers") && o("passenger_pickup") === 1) for (const [r, e] of [["visit outset", "_visit_outset"], ["visit castle town", "_visit_ct"], ["visit rabbit haven", "_visit_rabbit"], ["visit anouki village", "_visit_av"], ["visit icyspring", "_visit_icyspring"], ["visit trading post", "_visit_tp"], ["visit papuzia", "_visit_papuzia"], ["visit marine temple", "_visit_oct"], ["visit goron village", "_visit_gv"]]) add(r, e);
      if (o("portal_behavior") === 0) for (const [r, e] of [["cave portal event", "_cave_portal"], ["trading post portal event", "_tp_portal"], ["anouki portal event", "_sr_portal"], ["snow bridge portal event", "_bridge_portal"], ["icyspring portal event", "_icyspring_portal"], ["ocean portal event", "_ocean_portal"], ["sand restoration portal event", "_dt_portal"], ["sand connection portal event", "_sand_portal"]]) add(r, e);
      return out;
    },
    ph(data, w) {
      const out = [["Menu", "_is_not_ut"]];
      for (const r of ["Post Blaaz", "Post Cyclok", "Post Crayk", "Ghost Ship Tetra", "Post Cubus Sisters", "Post Dongorongo", "Post Gleeok", "Post Eox"]) out.push([r, "_required_dungeon"]);
      for (const [r, e] of [["Post ToF", "_beat_tof"], ["Post ToC", "_beat_toc"], ["Post ToW", "_beat_tow"], ["Post GT", "_beat_gt"], ["Post ToI", "_beat_toi"], ["Post MT", "_beat_mt"],
        ["Spawn Pirate Ambush", "_beat_ghost_ship"], ["Post Cubus Sisters Event", "_beat_cubus_sisters"], ["Bannan Cannon Game", "_can_play_cannon_game"], ["Archery Game", "_can_play_archery"],
        ["Harrow Minigame", "_can_play_harrow"], ["Dee Ess Goron Race", "_can_play_goron_race"], ["TotOK B1 Phantom", "_can_farm_totok"], ["Wayfarer Event", "_wayfarer_gift"], ["SS Wayfarer Event", "_wayfarer_trade"],
        ["Treasure Teller", "_has_treasure_teller"], ["ToC B1 Invisible Maze", "_toc_b1_maze"], ["Bremeur's Temple Event", "_ruins_lower_water"], ["Gust North Event", "_windmills"], ["Goron Chus Event", "_goron_chus"],
        ["Goron SE Bridge Event", "_goron_bridge"], ["Goron NE Event", "_goron_maze_switch"], ["Eddo Event", "_eddo_door"], ["ToI B1 Switch", "_toi_b1_switch"], ["Ghost Ship B3", "_rescue_4th_sister"],
        ["ToI Blue Warp", "_toi_blue_warp"], ["Mountain Passage 1", "_mp1"], ["Mountain Passage Rat", "_mp3"], ["Goal", "_beaten_game"]]) out.push([r, e]);
      // objets laissés à leur place d'origine : obtenus dès que leur coffre est accessible
      const keys = [0, 3].includes(w.options.randomize_boss_keys?.value ?? 0), shapes = [0, 1].includes(w.options.randomize_pedestal_items?.value ?? 0);
      for (const [location, item] of Object.entries(data.vanilla || {})) if (/^Boss Key/.test(item) ? keys : shapes) out.push([data.locations[location], item]);
      return out;
    },
  };

  // ----------------------------------------------------------------- évaluation
  function init(game) {
    const data = window.APWORLDS?.[game];
    if (!data) return null;
    data.items = data.items || {};
    const KEY = "willxtracker." + (game === "st" ? "str" : "phr") + ".logic";
    let prefs = { on: true, options: {}, slot: {} };
    try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
    const keep = () => localStorage.setItem(KEY, JSON.stringify(prefs));
    let received = null, built = null, cache = "", levels = {};

    const optionValue = name => {
      const def = data.options[name], v = prefs.options[name] ?? def.default;
      return new Opt(def, typeof v === "string" && def.choices?.[v] !== undefined ? def.choices[v] : v);
    };
    function makeWorld() {
      const options = {};
      for (const name of Object.keys(data.options)) options[name] = optionValue(name);
      const slot = prefs.slot, shop = new Set(slot.shopsanity || []);
      const price = { uniques: 4500, treasure: 2400, potions: 1400, shields: 610 };
      const need = slot.required_rupees ?? [...shop].reduce((n, k) => n + (price[k] || 0), 0);
      return { player: 1, options, required_rupees: need, get_required_rupees: () => need,
        tower_section_lookup: slot.tower_section_lookup || { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 },
        sections_included: 5, tears_included_small: 16, tears_included_big: 6,
        non_required_dungeons: [], boss_reward_items_pool: slot.boss_reward_items_pool || [], is_ut: false };
    }
    function build() {
      const world = makeWorld(), edges = {};
      for (const link of data.build(P, world)) {
        if (!link) continue;   // « None » dans les listes d'origine
        const [a, b, two, r] = link;
        const test = r === null || r === false || r === undefined ? null : toRule(r);
        (edges[a] ||= []).push([b, test]);
        if (two) (edges[b] ||= []).push([a, test]);
      }
      built = { world, edges, events: events[game](data, world) };
    }

    function inventory() {
      const inv = {};
      const put = (name, n) => { n = Number(n) || 0; if (n > 0) inv[name] = Math.max(inv[name] || 0, n); };
      inventories[game](data, id => Number(state[id]) || 0, put);
      if (received) {   // connecté à Archipelago : la liste exacte des objets reçus complète les cases
        const counts = {}, add = (n, v) => { counts[n] = (counts[n] || 0) + v; };
        for (const name of received) {
          add(name, 1);
          const value = data.itemValues[name] ?? 0, groups = data.items[name] || [];
          if (groups.includes("Rupee Items")) { add("Rupees", value); add("Treasure Rupees", value); }
          if (groups.includes("Beedle Point Items")) add("Beedle Points", value);
          if (groups.includes("Stamp Packs")) add("Stamp", value);
          const rabbit = name.match(/^(Grass|Snow|Ocean|Mountain|Sand) Rabbits \((\d+)\)$/); if (rabbit) add(rabbit[1] + " Rabbit", +rabbit[2]);
          const price = data.consts.TREASURE_PRICES?.[name]; if (price) { add("Treasure", [].concat(price)[0]); add("Treasure Rupees", [].concat(price)[0]); }
          const gems = name.match(/^(Power|Wisdom|Courage) Gem Pack$/); if (gems) add(gems[1] + " Gem", built.world.options.spirit_gem_packs?.value || 1);
          const sand = name === "Phantom Hourglass" ? built.world.options.ph_starting_time?.value : name === "Sand of Hours" ? built.world.options.ph_time_increment?.value
            : name === "Sand of Hours (Boss)" ? 120 : name === "Sand of Hours (Small)" ? 60 : name === "Heart Container" ? built.world.options.ph_heart_time?.value : 0;
          if (sand) add("Sand", sand);
        }
        for (const [n, v] of Object.entries(counts)) put(n, v);
      } else if (game === "ph" && inv["Phantom Hourglass"]) put("Sand", 99999);   // à la main, le sable n'est pas compté
      return inv;
    }

    function search(base, glitched) {
      const inv = { ...base }, regions = new Set([game === "st" ? "menu" : "Menu"]), done = new Set();
      // STR : on démarre à la gare / maison de départ du seed (« Niko's House Exit » par défaut)
      if (game === "st") regions.add(data.entrances[prefs.slot.starting_entrance || "Niko's House Exit"] || "niko's house");
      if (glitched) inv._UT_Glitched_Logic = 1;
      const s = {
        data, regions, glitched, world: built.world,
        count: item => inv[item] || 0,
        group: g => (data.groups[g] || []).reduce((n, i) => n + (inv[i] || 0), 0),
        groupUnique: g => (data.groups[g] || []).filter(i => inv[i]).length,
        opt: name => built.world.options[name]?.value ?? data.options[name]?.default ?? 0,
        byClass: cls => Object.values(built.world.options).find(o => o.def.cls === cls) ?? 0,
        passes: list => (Array.isArray(list) ? list : [list]).every(f => {
          if (!isFilter(f)) return P.truthy(f);
          const cur = s.byClass(f.cls.clsName), v = f.value, op = f.op;
          const x = cur instanceof Opt ? cur.value : cur;
          return op === "eq" ? same(cur, v) : op === "ne" ? !same(cur, v) : op === "gt" ? x > v : op === "ge" ? x >= v : op === "lt" ? x < v
            : op === "le" ? x <= v : op === "in" ? within(x, v) : op === "contains" ? within(v, x) : false;
        }),
      };
      // méthodes de « state » appelées directement par les règles d'origine
      s.multiworld = { worlds: { 1: built.world } };
      s.has = (item, player, n = 1) => s.count(item) >= n;
      s.has_any = list => [...list].some(i => s.count(i) > 0);
      s.has_all = list => [...list].every(i => s.count(i) > 0);
      s.has_group = (g, player, n = 1) => s.group(g) >= n;
      s.count_group = g => s.group(g);
      s.count_from_list = list => [...list].reduce((n, i) => n + s.count(i), 0);
      s.has_from_list = (list, player, n) => s.count_from_list(list) >= n;
      for (let again = true; again;) {
        again = false;
        for (const from of [...regions]) for (const [to, test] of built.edges[from] || []) {
          if (regions.has(to)) continue;
          if (!test || test.r(s)) { regions.add(to); again = true; }
        }
        built.events.forEach(([region, item], i) => {
          if (done.has(i) || !regions.has(region)) return;
          done.add(i); inv[item] = (inv[item] || 0) + 1; again = true;
          if (item === "_stamp_stand") inv.Stamp = (inv.Stamp || 0) + 1;
        });
      }
      return regions;
    }

    function compute() {
      if (!built) build();
      const inv = inventory(), key = JSON.stringify(inv);
      if (key === cache) return;
      cache = key;
      const logic = search(inv, false), loose = search(inv, true);
      levels = {};
      for (const [name, region] of Object.entries(data.locations)) levels[name] = logic.has(region) ? 2 : loose.has(region) ? 1 : 0;
    }
    const reset = () => { built = null; cache = ""; };

    return {
      data,
      get on() { return prefs.on; },
      set on(v) { prefs.on = v; keep(); },
      // null = check inconnu de la logique
      level(name) { compute(); return name in levels ? levels[name] : null; },
      refresh() { try { compute(); return true; } catch (e) { console.error("logique", e); return false; } },
      value: name => optionValue(name).value,
      setOption(name, v) { prefs.options[name] = v; keep(); reset(); },
      // réglages et objets envoyés par le serveur Archipelago
      slot(slot) {
        prefs.slot = slot || {};
        for (const name of Object.keys(data.options)) if (slot && name in slot) prefs.options[name] = slot[name];
        keep(); reset();
      },
      received(names) { received = names; cache = ""; },
    };
  }
  window.DSLogic = { init, prims: P };
})();
