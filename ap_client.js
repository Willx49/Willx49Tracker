// Auto-tracking Archipelago commun : comme PopTracker, le tracker se connecte au serveur de la partie
// en « Tracker » (il lit seulement) puis coche les objets reçus et les checks faits.
// Chargé à la fin de la page : il utilise les globales du tracker (state, CELLS, save…).
(() => {
  const page = location.pathname.split("/").pop().replace(/\.html$/i, "").toLowerCase();
  const T = typeof APTABLES !== "undefined" ? APTABLES : {};
  const N = s => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

  // ---------- outils communs ----------
  // counts : Map(nom normalisé -> nombre d'exemplaires reçus)
  const has = (c, name) => c.get(N(name)) || 0;
  const sum = (c, ...names) => names.reduce((a, n) => a + has(c, n), 0);
  const put_ = (out, id, v) => { if (v > 0) out[id] = Math.max(out[id] || 0, v); };
  const highest = (c, list) => list.reduce((a, [name, v]) => has(c, name) ? Math.max(a, v) : a, 0);

  // pages à base de state / CELLS : on monte la valeur, on n'enlève jamais
  const setCells = values => {
    for (const [id, v] of Object.entries(values)) {
      const cell = CELLS[id];
      if (!cell) continue;
      const next = Math.max(state[id] || 0, Math.min(v, cell.max));
      if (next !== (state[id] || 0)) { state[id] = next; cell.update(); }
    }
    save();
  };

  // ---------- Ocarina of Time (OOTR et OOTRR) ----------
  const OOT_ONE = {
    "Kokiri Sword": "sword", "Biggoron Sword": "biggoron", "Deku Shield": "deku", "Hylian Shield": "hylian", "Mirror Shield": "mirror",
    "Goron Tunic": "goron_tunic", "Zora Tunic": "zora_tunic", "Iron Boots": "iron", "Hover Boots": "hover", "Gerudo Membership Card": "gerudo",
    "Stone of Agony": "agony", "Megaton Hammer": "hammer", "Lens of Truth": "lens", "Boomerang": "boomerang", "Fire Arrows": "fire_arrow",
    "Ice Arrows": "ice_arrow", "Light Arrows": "light_arrow", "Dins Fire": "dins", "Farores Wind": "farore", "Nayrus Love": "nayru",
    "Rutos Letter": "ruto_letter", "Double Defense": "ddef", "Master Sword": "master",
    "Forest Medallion": "forest_m", "Fire Medallion": "fire_m", "Water Medallion": "water_m", "Spirit Medallion": "spirit_m",
    "Shadow Medallion": "shadow_m", "Light Medallion": "light_m", "Kokiri's Emerald": "kokiri", "Goron's Ruby": "goron", "Zora's Sapphire": "zora",
    "Zeldas Lullaby": "lullaby", "Eponas Song": "epona", "Sarias Song": "saria", "Suns Song": "sun", "Song of Time": "time",
    "Song of Storms": "storms", "Minuet of Forest": "minuet", "Bolero of Fire": "bolero", "Serenade of Water": "serenade",
    "Requiem of Spirit": "requiem", "Nocturne of Shadow": "nocturne", "Prelude of Light": "prelude",
  };
  const OOT_COUNT = { "Progressive Hookshot": "hookshot", "Progressive Strength Upgrade": "strength", "Progressive Wallet": "wallet",
    "Progressive Scale": "scale", "Magic Meter": "dmagic", "Bomb Bag": "bombbag", "Bow": "bow", "Slingshot": "slingshot",
    "Ocarina": "ocarina", "Gold Skulltula Token": "gs", "Magic Bean": "beans" };
  const OOT_DUNGEONS = { "Forest Temple": "forest", "Fire Temple": "fire", "Water Temple": "water", "Spirit Temple": "spirit",
    "Shadow Temple": "shadow", "Bottom of the Well": "botw", "Gerudo Training Ground": "gtg", "Thieves Hideout": "fortress",
    "Ganons Castle": "ganon" };
  const OOT_ADULT = ["Pocket Egg", "Pocket Cucco", "Cojiro", "Odd Mushroom", "Odd Potion", "Poachers Saw", "Broken Sword",
    "Prescription", "Eyeball Frog", "Eyedrops", "Claim Check"].map((n, i) => [n, i + 1]);
  function ootItems(c, remake) {
    const out = {};
    for (const [n, id] of Object.entries(OOT_ONE)) if (has(c, n)) out[id] = 1;
    for (const [n, id] of Object.entries(OOT_COUNT)) put_(out, id, has(c, n));
    for (const [n, id] of Object.entries(OOT_DUNGEONS)) {
      put_(out, "sk_" + id, has(c, `Small Key (${n})`));
      if (has(c, `Small Key Ring (${n})`)) out["sk_" + id] = 99;
      if (has(c, `Boss Key (${n})`)) out["bk_" + id] = 1;
    }
    put_(out, "beans", has(c, "Magic Bean Pack") ? 10 : 0);
    // bâtons et noix : niveau 1 = on en a, puis une capacité de plus par amélioration
    for (const [id, base, cap] of [["sticks", ["Deku Stick (1)"], "Deku Stick Capacity"],
      ["nuts", ["Deku Nuts (5)", "Deku Nuts (10)"], "Deku Nut Capacity"]])
      if (sum(c, ...base, cap)) out[id] = 1 + has(c, cap);
    if (sum(c, "Bombchus", "Bombchus (5)", "Bombchus (10)", "Bombchus (20)")) out.bombchu = 1;
    put_(out, "bottle", sum(c, "Bottle", "Bottle with Milk", "Bottle with Red Potion", "Bottle with Green Potion",
      "Bottle with Blue Potion", "Bottle with Fairy", "Bottle with Fish", "Bottle with Blue Fire", "Bottle with Bugs",
      "Bottle with Big Poe", "Bottle with Poe"));
    if (remake) {
      put_(out, "zelda_letter", highest(c, [["Weird Egg", 1], ["Zeldas Letter", 2]]));
      put_(out, "egg", highest(c, OOT_ADULT));
    } else {
      put_(out, "child_trade", highest(c, [["Weird Egg", 1], ["Zeldas Letter", 3]]));
      put_(out, "adult_trade", highest(c, OOT_ADULT));
    }
    return out;
  }

  // ---------- Ship of Harkinian : mêmes cases que l'OOTR, mais quelques noms différents ----------
  const SOH_ITEM = {
    "Strength Upgrade": "Progressive Strength Upgrade", "Progressive Bomb Bag": "Bomb Bag", "Progressive Bow": "Bow",
    "Progressive Slingshot": "Slingshot", "Progressive Magic Meter": "Magic Meter", "Progressive Ocarina": "Ocarina",
    "Progressive Nut Capacity": "Deku Nut Capacity", "Progressive Stick Capacity": "Deku Stick Capacity", "Biggoron's Sword": "Biggoron Sword",
    "Fire Arrow": "Fire Arrows", "Ice Arrow": "Ice Arrows", "Light Arrow": "Light Arrows", "Bottle with Ruto's Letter": "Rutos Letter",
    "Empty Bottle": "Bottle", "Broken Goron's Sword": "Broken Sword", "World's Finest Eyedrops": "Eyedrops", "Bombchu Bag": "Bombchus",
  };
  for (const [soh, ootr] of Object.entries({ "Forest Temple": "Forest Temple", "Fire Temple": "Fire Temple", "Water Temple": "Water Temple",
    "Spirit Temple": "Spirit Temple", "Shadow Temple": "Shadow Temple", "Bottom of the Well": "Bottom of the Well",
    "Training Ground": "Gerudo Training Ground", "Gerudo Fortress": "Thieves Hideout", "Ganon's Castle": "Ganons Castle" }))
    Object.assign(SOH_ITEM, { [`${soh} Small Key`]: `Small Key (${ootr})`, [`${soh} Key Ring`]: `Small Key Ring (${ootr})`,
      [`${soh} Boss Key`]: `Boss Key (${ootr})` });
  const sohCounts = c => {
    const out = new Map(c);
    for (const [soh, ootr] of Object.entries(SOH_ITEM)) if (has(c, soh)) out.set(N(ootr), has(c, ootr) + has(c, soh));
    return out;
  };
  // nom SoH du check -> nom du tracker, pour ceux qui diffèrent
  const SOH_CHECK = {
    "DMT Trade Claim Check": "DMT Biggoron", "LW Deku Theater Mask of Truth": "Deku Theater Mask of Truth",
    "LW Deku Theater Skull Mask": "Deku Theater Skull Mask", "Ganon's Castle Tower Boss Key Chest": "Ganons Tower Boss Key Chest",
    "Graveyard Hookshot Chest": "Graveyard Dampe Race Hookshot Chest", "HC GS in Tree": "HC GS Tree",
    "HF GS Stone Bridge Tree Grotto": "HF GS Near Kak Grotto", "HC OGC GS": "OGC GS",
    "GF 1 Torch Carpenter": "Hideout 1 Torch Jail Gerudo Key", "GF Double Cell Carpenter": "Hideout 2 Torches Jail Gerudo Key",
    "GF Dead End Carpenter": "Hideout 3 Torches Jail Gerudo Key", "GF Steep Slope Carpenter": "Hideout 4 Torches Jail Gerudo Key",
    "GF Freed All Carpenters": "Hideout Gerudo Membership Card", "Kak GS Guards House": "Kak GS Near Gate Guard",
    "Market Market GS Guard House": "Market GS Guard House", "Market Shooting Gallery": "Market Shooting Gallery Reward",
    "Shadow Temple GS Like Like Room": "Shadow Temple GS Invisible Blades Room", "Market ToT Light Arrow Cutscene": "ToT Light Arrows Cutscene",
    "Wasteland Carpet Salesman": "Wasteland Bombchu Salesman",
  };
  function sohChecks(list) {
    const map = new Map(OOTDATA.points.flatMap(p => p.c).map(n => [N(n), n]));
    for (const [soh, ours] of Object.entries(SOH_CHECK)) map.set(N(soh), ours);
    return list.map(l => map.get(N(l.name)) || map.get(N(l.name.replace(/ Container$/, "").replace(/^KF Mido /, "KF Midos ")))).filter(Boolean);
  }

  // ---------- OoT Randomizer Remake : pas d'objets « progressifs », chaque niveau a son nom ----------
  // Objets donnés d'office au début de la partie (chant de Impa, lettre de Zelda, récompense de la poche de
  // Link, donjons déjà terminés) : Archipelago ne les envoie pas, mais le seed dit ce qu'ils contiennent.
  // `settings` et `ap` : slot_data.settings et slot_data.apootrr.
  const REMAKE_START = {
    Item_ZeldaLetter: ["zelda_letter", 2], Item_FairyBless_MP: ["spin"], Item_FairyBless_MPDouble: ["spin"],
    Item_Melody_ZeldaLullaby: ["lullaby"], Item_Melody_EponaSong: ["epona"],
    Item_Melody_SariaSong: ["saria"], Item_Melody_SunSong: ["sun"], Item_Melody_TimeSong: ["time"],
    Item_Melody_StormSong: ["storms"], Item_Melody_ForestMinuet: ["minuet"], Item_Melody_FireBolero: ["bolero"],
    Item_Melody_WaterSerenade: ["serenade"], Item_Melody_SpiritRequiem: ["requiem"],
    Item_Melody_ShadowNocturne: ["nocturne"], Item_Melody_LightPrelude: ["prelude"],
    Item_Stone_Forest: ["kokiri"], Item_Stone_Fire: ["goron"], Item_Stone_Water: ["zora"],
    Item_Medal_Forest: ["forest_m"], Item_Medal_Fire: ["fire_m"], Item_Medal_Water: ["water_m"],
    Item_Medal_Spirit: ["spirit_m"], Item_Medal_Shadow: ["shadow_m"], Item_Medal_Light: ["light_m"],
  };
  const REMAKE_BOSSES = ["Queen Gohma", "King Dodongo", "Barinade", "Phantom Ganon", "Volvagia", "Morpha", "Bongo Bongo", "Twinrova"];
  function remakeStart(settings, ap) {
    const out = {};
    if (!settings || !ap) return out;
    const names = [];
    if (settings.open_door_of_time || settings.skip_child_zelda) names.push("HC Zeldas Letter", "Song from Impa");
    if (settings.skip_cutscenes === "safe" || (settings.shuffle_rewards && settings.shuffle_rewards !== "vanilla")) names.push("Links Pocket");
    REMAKE_BOSSES.forEach((boss, i) => { if ((Number(settings.precompleted_mask) || 0) >> i & 1) names.push(boss); });
    for (const n of names) {
      const entry = ap.placements?.[n];
      const actor = ap.fixed?.[n] || (entry && entry.slot === undefined ? entry.item : null);
      const cell = REMAKE_START[actor];
      if (cell) out[cell[0]] = Math.max(out[cell[0]] || 0, cell[1] || 1);
    }
    return out;
  }

  // `settings` : les réglages du seed (slot_data.settings), ou null s'ils ne sont pas connus
  function remakeItems(c, settings, ap) {
    const out = ootItems(c, true);
    for (const [id, v] of Object.entries(remakeStart(settings, ap))) put_(out, id, v);
    // Les objets en chaîne sont « progressifs » dans le jeu : n'importe quel objet de la chaîne donne l'échelon
    // suivant (le premier « Giant's Wallet » reçu donne la bourse de 500, pas celle de 1000). On compte donc les
    // exemplaires reçus, pas le nom. On efface d'abord ce que ootItems a mis (ses règles sont celles de l'OOTR).
    const chain = (id, ...names) => { delete out[id]; put_(out, id, sum(c, ...names)); };
    chain("hookshot", "Hookshot", "Longshot");
    chain("strength", "Goron Bracelet", "Silver Gauntlets", "Golden Gauntlets");
    chain("scale", "Silver Scale", "Golden Scale");
    chain("bombbag", "Bomb Bag", "Big Bomb Bag", "Biggest Bomb Bag");
    chain("bow", "Fairy Bow", "Big Quiver", "Biggest Quiver");
    chain("slingshot", "Fairy Slingshot", "Big Bullet Bag", "Biggest Bullet Bag");
    chain("wallet", "Adult's Wallet", "Giant's Wallet");
    delete out.dmagic;   // un seul Magic Meter = magie simple ; la double magie demande le 2e échelon
    if (sum(c, "Magic Meter", "Double Magic") >= 2) out.dmagic = 1;
    delete out.ocarina;
    put_(out, "ocarina", highest(c, [["Fairy Ocarina", 1], ["Ocarina of Time", 2]]));
    // bâtons et noix : le petit sac vient avec les consommables de départ (ou un 1er ramassage), puis chaque
    // capacité reçue monte d'un cran
    const bag = (id, bundle, ...caps) => {
      delete out[id];
      const start = !settings || settings.start_with_consumables !== false;
      const level = Math.min(3, (start || has(c, bundle) ? 1 : 0) + sum(c, ...caps));
      put_(out, id, level);
    };
    bag("sticks", "Deku Sticks", "Deku Stick Capacity (20)", "Deku Stick Capacity (30)");
    bag("nuts", "Deku Nuts", "Deku Nut Capacity (30)", "Deku Nut Capacity (40)");
    // l'épée de Maître n'est pas un objet d'Archipelago : donnée d'office si on commence adulte
    if (settings && settings.starting_age === "adult") out.master = 1;
    // Spin Attack : absent de l'apworld installé ici, donc le nom exact n'est pas connu ; on accepte tout objet
    // reçu dont le nom contient « spin » (ex. « Gift of Improved Spin »)
    if ([...c.keys()].some(k => k.includes("spin"))) out.spin = 1;
    // d'après le jeu, « Item_FairyBless_MP » (le Magic Meter, 1er échelon de la magie) est le Spin Attack amélioré
    if (sum(c, "Magic Meter", "Double Magic")) out.spin = 1;
    put_(out, "bottle", sum(c, "Empty Bottle", "Bottle with Milk"));
    for (const [n, id] of [["Biggoron's Sword", "biggoron"], ["Kokiri Emerald", "kokiri"], ["Goron Ruby", "goron"], ["Zora Sapphire", "zora"]])
      if (has(c, n)) out[id] = 1;
    if (sum(c, "Bombchus (Small)", "Bombchus (Large)")) out.bombchu = 1;
    put_(out, "zelda_letter", has(c, "Zelda's Letter") ? 2 : 0);
    return out;
  }

  // ---------- A Link to the Past ----------
  const LTTP_ONE = { "Hookshot": "hookshot", "Magic Powder": "powder", "Mushroom": "mushroom", "Fire Rod": "firerod", "Ice Rod": "icerod",
    "Bombos": "bombos", "Ether": "ether", "Quake": "quake", "Shovel": "shovel", "Lamp": "lamp", "Hammer": "hammer", "Flute": "flute",
    "Activated Flute": "flute", "Bug Catching Net": "net", "Book of Mudora": "book", "Magic Mirror": "mirror", "Cane of Somaria": "somaria",
    "Cane of Byrna": "byrna", "Cape": "cape", "Moon Pearl": "pearl", "Pegasus Boots": "boots", "Flippers": "flippers",
    "Magic Upgrade (1/2)": "magic" };
  const LTTP_DUNGEONS = { "Hyrule Castle": "hc", "Eastern Palace": "ep", "Desert Palace": "dp", "Tower of Hera": "th",
    "Agahnims Tower": "at", "Palace of Darkness": "pd", "Swamp Palace": "sp", "Skull Woods": "sw", "Thieves Town": "tt",
    "Ice Palace": "ip", "Misery Mire": "mm", "Turtle Rock": "tr", "Ganons Tower": "gt" };
  function lttpItems(c) {
    const out = {};
    for (const [n, id] of Object.entries(LTTP_ONE)) if (has(c, n)) out[id] = 1;
    put_(out, "sword", Math.max(has(c, "Progressive Sword"), highest(c, [["Fighter Sword", 1], ["Master Sword", 2], ["Tempered Sword", 3], ["Golden Sword", 4]])));
    put_(out, "glove", Math.max(has(c, "Progressive Glove"), highest(c, [["Power Glove", 1], ["Titans Mitts", 2]])));
    put_(out, "shield", Math.max(has(c, "Progressive Shield"), highest(c, [["Blue Shield", 1], ["Red Shield", 2], ["Mirror Shield", 3]])));
    const mail = has(c, "Progressive Mail");
    put_(out, "armor", Math.max(mail ? mail + 1 : 0, highest(c, [["Blue Mail", 2], ["Red Mail", 3]])));
    const bows = sum(c, "Progressive Bow", "Progressive Bow (Alt)");
    put_(out, "bow", Math.max(bows >= 2 ? 3 : bows, highest(c, [["Bow", 1], ["Silver Bow", 3], ["Silver Arrows", 3]])));
    const blue = has(c, "Blue Boomerang"), red = has(c, "Red Boomerang");
    put_(out, "boomerang", blue && red ? 3 : red ? 2 : blue ? 1 : 0);
    if (sum(c, "Bombs (3)", "Bombs (10)", "Single Bomb")) out.bombs = 1;
    put_(out, "bottle", sum(c, "Bottle", "Bottle (Bee)", "Bottle (Blue Potion)", "Bottle (Fairy)", "Bottle (Good Bee)", "Bottle (Green Potion)", "Bottle (Red Potion)"));
    put_(out, "triforce", sum(c, "Triforce Piece", "Power Star"));
    put_(out, "hearts", sum(c, "Boss Heart Container", "Sanctuary Heart Container"));
    for (const [n, id] of Object.entries(LTTP_DUNGEONS)) {
      put_(out, "sk_" + id, has(c, `Small Key (${n})`));
      if (has(c, `Big Key (${n})`)) out["bk_" + id] = 1;
    }
    return out;
  }

  // ---------- The Legend of Zelda (Z1R) ----------
  function z1Items(c) {
    const out = {};
    for (const [n, id] of Object.entries({ "Bomb": "bomb", "Bow": "bow", "Recorder": "recorder", "Food": "bait", "Letter": "letter",
      "Magical Rod": "wand", "Book of Magic": "book", "Raft": "raft", "Stepladder": "ladder", "Magical Shield": "shield",
      "Power Bracelet": "bracelet", "Magical Key": "magickey" })) if (has(c, n)) out[id] = 1;
    put_(out, "boomerang", highest(c, [["Boomerang", 1], ["Magical Boomerang", 2]]));
    put_(out, "arrow", highest(c, [["Arrow", 1], ["Silver Arrow", 2]]));
    put_(out, "candle", highest(c, [["Candle", 1], ["Red Candle", 2]]));
    put_(out, "sword", highest(c, [["Sword", 1], ["White Sword", 2], ["Magical Sword", 3]]));
    put_(out, "ring", highest(c, [["Blue Ring", 1], ["Red Ring", 2]]));
    if (has(c, "Heart Container")) out.hearts = 3 + has(c, "Heart Container");
    for (let i = 1; i <= Math.min(8, has(c, "Triforce Fragment")); i++) out[`tri${i}_m`] = 1;   // fragments anonymes : remplis dans l'ordre
    return out;
  }

  // ---------- pages dont les cases portent le nom Archipelago (SSR, TPR) ----------
  const cellByName = () => {
    const map = new Map();
    for (const [id, cell] of Object.entries(CELLS)) {
      map.set(N(id), id);
      if (cell.def.name) map.set(N(cell.def.name), id);
    }
    return map;
  };
  function namedItems(c, alias) {
    const map = cellByName(), out = {};
    for (const [name, n] of c) {
      const [id, per] = alias[name] || [map.get(name), 1];
      if (id) out[id] = (out[id] || 0) + n * per;
    }
    return out;
  }
  const alias = list => Object.fromEntries(list.map(([name, id, per = 1]) => [N(name), [id, per]]));
  const SS_ALIAS = alias([["Gratitude Crystal", "Gratitude Crystals"], ["Gratitude Crystal Pack", "Gratitude Crystals", 5],
    ["Faron Song of the Hero Part", "Song of the Hero"], ["Eldin Song of the Hero Part", "Song of the Hero"],
    ["Lanayru Song of the Hero Part", "Song of the Hero"]]);
  const BATREAUX = { "First Reward": "5 Crystals", "Second Reward": "10 Crystals", "Third Reward": "30 Crystals", "Chest": "30 Crystals Chest",
    "Fourth Reward": "40 Crystals", "Fifth Reward": "50 Crystals", "Sixth Reward": "70 Crystals", "Seventh Reward": "70 Crystals Second Reward",
    "Final Reward": "80 Crystals" };
  const TP_ALIAS = alias([
    ["Progressive Fishing Rod", "tp_fishing_rod"], ["Progressive Hero's Bow", "tp_hero_bow"], ["Progressive Clawshot", "tp_clawshot"],
    ["Progressive Dominion Rod", "tp_dominion_rod"], ["Progressive Sky Book", "tp_ancient_sky_book"], ["Progressive Hidden Skill", "tp_hidden_skills"],
    ["Progressive Wallet", "tp_wallet"], ["Progressive Master Sword", "tp_wooden_sword"], ["Progressive Mirror Shard", "tp_mirror_chamber_portal", 0],
    ["Shadow Crystal", "tp_crystal"], ["Poe Soul", "tp_poe_souls"], ["Ashei's Sketch", "tp_ashei_sketch"], ["Auru's Memo", "tp_auru_memo"],
    ["Empty Bottle (Fishing Hole)", "tp_bottle"], ["Lantern Oil (Coro Bottle)", "tp_bottle"], ["Milk (half) (Sera Bottle)", "tp_bottle"],
    ["Great Fairy Tears (Jovani)", "tp_bottle"], ["Bombs (5)", "tp_bomb", 0], ["Gate Keys", "tp_gate_key"],
    ["Gerudo Desert Bulblin Camp Key", "tp_desert_key"], ["Faron Woods Coro Key", "tp_coro_key"], ["North Faron Woods Gate Key", "tp_north_faron_key"], ["Progressive Bottle", "tp_bottle"], ["Bridge of Eldin Portal", "tp_eldin_bridge_portal"], ["Upper Zoras River Portal", "tp_upper_zora_river_portal"], ["Bedroom Key", "tp_ruins_bedroom_key"],
    ["Forest Temple Small Key", "tp_forest_keys"], ["Forest Temple Big Key", "tp_forest_big_key"],
    ["Goron Mines Small Key", "tp_mines_keys"], ["Goron Mines Key Shard", "tp_mines_key_shard_i"],
    ["Lakebed Temple Small Key", "tp_lakebed_keys"], ["Lakebed Temple Big Key", "tp_lakebed_big_key"],
    ["Arbiters Grounds Small Key", "tp_grounds_keys"], ["Arbiters Grounds Big Key", "tp_grounds_big_key"],
    ["Snowpeak Ruins Small Key", "tp_ruins_keys"], ["Temple of Time Small Key", "tp_time_keys"], ["Temple of Time Big Key", "tp_time_big_key"],
    ["City in The Sky Small Key", "tp_sky_key"], ["City in The Sky Big Key", "tp_sky_big_key"],
    ["Palace of Twilight Small Key", "tp_twilight_keys"], ["Palace of Twilight Big Key", "tp_twilight_big_key"],
    ["Hyrule Castle Small Key", "tp_hyrule_castle_keys"], ["Hyrule Castle Big Key", "tp_hyrule_castle_big_key"],
    ["Female Ant", "tp_ant_female"], ["Male Ant", "tp_ant_male"], ["Female Mantis", "tp_mantis_female"], ["Male Mantis", "tp_mantis_male"],
    ...["Butterfly", "Phasmid", "Dayfly", "Stag Beetle", "Ladybug", "Grasshopper", "Beetle", "Pill Bug", "Snail", "Dragonfly"]
      .flatMap(b => ["Male", "Female"].map(s => [`${s} ${b}`, `tp_${b.toLowerCase().replace(" ", "_")}_${s.toLowerCase()}`])),
  ]);

  // Twilight Princess : « Settings » de la seed (noms d'options d'Archipelago) -> options et règles de la carte
  // checks sans rien de la seed : exclus par le monde (catégorie laissée vanilla) et Poe vanilla.
  // Les Poe vanilla restent affichés s'il faut des âmes pour le château ou sa grosse clé.
  function tpVanilla(l, data) {
    if (data?.LocationClassification?.[l.id] === "Excluded") return true;
    const S = data?.Settings || {}, v = k => String(S[k] ?? "").toLowerCase().replace(/[^a-z]/g, "");
    return v("Poes Shuffled") === "no" && /\bPoe$|\bPoe (Above|Behind|Among)\b/.test(l.name)
      && v("Castle Requirements") !== "poesouls" && v("Castle Big Key Requirements") !== "poesouls";
  }

  const TP_BOSS = { Diababa: "tp_forest", Fyrus: "tp_mines", Morpheel: "tp_lakebed", Stallord: "tp_grounds",
    Blizzeta: "tp_ruins", Armogohma: "tp_time", Argorok: "tp_sky", Zant: "tp_twilight" };

  function tpSettings(S, seed) {
    if (!S) return;
    const v = k => String(S[k] ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const opt = (id, map, key) => { if (v(key) in map) state[id] = map[v(key)]; };
    const rules = (state.tp_rules ||= {});
    const rule = (name, key, yes = "yes") => { if (v(key)) rules[name] = v(key) === yes ? 1 : 0; };
    const count = (id, key) => {
      const i = TPDATA.options.find(o => o.id === id)?.stages.findIndex(s => parseInt(s, 10) === +S[key]) ?? -1;
      if (i >= 0) state[id] = i;
    };
    const open = { yes: 1, no: 0 };
    opt("tp_close_mines", { closed: 0, nowrestling: 1, open: 1 }, "Goron Mines Entrance Requirements");
    opt("tp_close_lakebed", open, "Lakebed Entrance Requirements");
    opt("tp_close_grounds", open, "Arbiters Grounds Entrance Requirements");
    opt("tp_close_snowpeak", open, "Snowpeak Entrance Requirements");
    opt("tp_close_sky", open, "City in the Sky Entrance Requirements");
    // le serveur n'envoie pas l'épée exigée au piédestal : Master Sword une fois par seed (modifiable ensuite),
    // mieux vaut un Temple du Temps affiché fermé qu'ouvert à tort
    if (state.tp_tot_seed !== String(seed)) { state.tp_tot_0_sword = 3; state.tp_tot_seed = String(seed); }
    opt("tp_palace_open", { open: 0, fusedshadows: 1, mirrorshards: 2, vanilla: 2 }, "Palace of Twilight Requirements");
    opt("tp_castle_open", { open: 0, fusedshadows: 1, mirrorshards: 2, dungeons: 3, vanilla: 4, poesouls: 5, hearts: 6 }, "Castle Requirements");
    opt("tp_castle_bk_reachable", { none: 0, fusedshadows: 1, mirrorshards: 2, dungeons: 3, poesouls: 4, hearts: 5 }, "Castle Big Key Requirements");
    count("tp_0_for_castle_access", "Castle Requirements Count");
    count("tp_0_for_castle_bk", "Castle Big Key Requirements Count");
    opt("tp_reduced_wallet", { reduced: 0, vanilla: 1, hd: 2, large: 3 }, "Wallet Size");
    opt("tp_ilia_start_letter", { vanilla: 0, letter: 0, invoice: 1, statue: 2, charm: 3 }, "Ilia Quest");
    if (v("Small Key Settings")) state.tp_random_key = { startwith: 2, vanilla: 1 }[v("Small Key Settings")] ?? 0;
    if (v("Big Key Settings")) state.tp_random_big_key = { startwith: 2, vanilla: 1 }[v("Big Key Settings")] ?? 0;
    rule("Open Door of Time", "Open Door of Time");
    rule("Skull Kid Fight Skip", "Sacred Grove Entrance Requirements");
    rule("Skip Bridge Donation", "Skip Bridge Donation");
    rule("Unlock Map Regions", "Open Map");
    rule("Open Faron Woods", "Faron Woods Logic", "open");
    rules["Use Scents for Logic"] = 0;   // les odeurs ne sont pas des objets d'Archipelago
    save(); window.tpApi?.refresh();
  }

  // ---------- Wind Waker et Minish Cap : tables du paquet PopTracker (identifiant d'objet) ----------
  function packItems(table, ids) {
    const out = {}, fixed = {};
    for (const id of ids) for (const [code, type, arg] of table[id] || []) {
      if (type === "toggle") fixed[code] = Math.max(fixed[code] || 0, 1);
      else if (type === "progressive" && arg) fixed[code] = Math.max(fixed[code] || 0, arg);
      else out[code] = (out[code] || 0) + 1;                // compté (la case plafonne toute seule)
    }
    for (const [code, v] of Object.entries(fixed)) out[code] = Math.max(out[code] || 0, v);
    return out;
  }

  // ---------- LADX ----------
  const LADX_ITEM = { "Progressive Sword": "SWORD", "Progressive Shield": "SHIELD", "Toadstool": "TOADSTOOL", "Magic Powder": "MAGIC_POWDER",
    "Shovel": "SHOVEL", "Bomb": "BOMB", "Bow": "BOW", "Feather": "FEATHER", "Progressive Power Bracelet": "POWER_BRACELET",
    "Pegasus Boots": "PEGASUS_BOOTS", "Flippers": "FLIPPERS", "Hookshot": "HOOKSHOT", "Magic Rod": "MAGIC_ROD", "Boomerang": "BOOMERANG",
    "Blue Tunic": "BLUE_TUNIC", "Ocarina": "OCARINA", "Ballad of the Wind Fish": "SONG1", "Manbo's Mambo": "SONG2", "Frog's Song of Soul": "SONG3",
    "BowWow": "BOWWOW", "Rooster": "ROOSTER", "Tail Key": "TAIL_KEY", "Angler Key": "ANGLER_KEY", "Face Key": "FACE_KEY", "Bird Key": "BIRD_KEY",
    "Slime Key": "SLIME_KEY", "Gold Leaf": "GOLD_LEAF", "Seashell": "SEASHELL", "Full Moon Cello": "INSTRUMENT1", "Conch Horn": "INSTRUMENT2",
    "Sea Lily's Bell": "INSTRUMENT3", "Surf Harp": "INSTRUMENT4", "Wind Marimba": "INSTRUMENT5", "Coral Triangle": "INSTRUMENT6",
    "Organ of Evening Calm": "INSTRUMENT7", "Thunder Drum": "INSTRUMENT8",
    ...Object.fromEntries(["Yoshi Doll", "Ribbon", "Dog Food", "Bananas", "Stick", "Honeycomb", "Pineapple", "Hibiscus", "Letter", "Broom",
      "Fishing Hook", "Necklace", "Scale", "Magnifying Glass"].map(n => [n, "TRADING_ITEM_" + n.toUpperCase().replace(/ /g, "_")])) };
  const LADX_MAX = { SWORD: 2, SHIELD: 2, POWER_BRACELET: 2, GOLD_LEAF: 5, SEASHELL: 26 };
  function ladxCheck(apId) {
    const x = apId - 10000000, room = "0x" + (x % 1000).toString(16).toUpperCase().padStart(3, "0"), kind = Math.floor(x / 1000);
    const list = Object.keys(window.coordDict || vanillaCoordDict).filter(k => k.split("-")[0] === room);
    if (list.length < 2) return list[0];
    const find = (...suffix) => suffix.map(s => room + s).find(k => list.includes(k));
    if (room === "0x301") return find(kind === 1 ? "-0" : "-1");                 // fée des tuniques
    if (room === "0x2A1") return find(kind ? "-1" : "-0");                       // magasin
    return kind === 0 ? find("", "-0") : find("-Owl", "-Trade", "-1") || list[0];
  }

  // ---------- Oracle of Seasons / Ages ----------
  const OOS_DUNGEONS = { "Hero's Cave": 0, "Gnarled Root Dungeon": 1, "Snake's Remains": 2, "Poison Moth's Lair": 3,
    "Dancing Dragon Dungeon": 4, "Unicorn's Cave": 5, "Ancient Ruins": 6, "Explorer's Crypt": 7, "Sword & Shield Dungeon": 8 };
  const OOS_ALIAS = alias([
    ["Progressive Sword", "sword1"], ["Progressive Shield", "shield1"], ["Progressive Boomerang", "boomerang1"],
    ["Progressive Feather", "feather1"], ["Progressive Slingshot", "slingshot1"], ["Biggoron's Sword", "biggoron_sword"],
    ["Magnetic Gloves", "magnet"], ["Power Bracelet", "bracelet"], ["Ricky's Flute", "flute_generic"], ["Dimitri's Flute", "flute_generic"],
    ["Moosh's Flute", "flute_generic"], ["Bombs (10)", "bombs"], ["Bombs (20)", "bombs"], ["Bombchus (10)", "bombchus"],
    ["Bombchus (20)", "bombchus"], ["Heart Container", "heart_container"], ["Gasha Seed", "gashaseeds"], ["Spring Banana", "banana"],
    ["X-Shaped Jewel", "xjewel"], ["Rod of Seasons (Spring)", "spring"], ["Rod of Seasons (Summer)", "summer"],
    ["Rod of Seasons (Autumn)", "fall"], ["Rod of Seasons (Winter)", "winter"],
    ...Object.entries(OOS_DUNGEONS).flatMap(([n, i]) => [[`Small Key (${n})`, `d${i}sk`], [`Boss Key (${n})`, `d${i}bk`],
      [`Master Key (${n})`, `d${i}_master_key`]]),
  ]);
  const OOA_ALIAS = alias([["Ricky's Flute", "flute"], ["Dimitri's Flute", "flute"], ["Moosh's Flute", "flute"], ["Stationery", "stationary"],
    ["Gasha Seed", "gashaseeds"], ["Heart Container", "heart_container"], ["Small Key (Linked Hero's Cave)", "d11sk"],
    ["Master Key (Linked Hero's Cave)", "d11mk"]]);

  // ---------- pages à moteur (Z2R, OOSR, OOAR) : ITEMS / get / put / E ----------
  function engineItems(c, table) {
    const map = new Map();
    for (const [id, d] of Object.entries(ITEMS)) { if (d.name && !map.has(N(d.name))) map.set(N(d.name), id); map.set(N(id), id); }
    const out = {};
    for (const [name, n] of c) {
      const [id, per] = table[name] || [map.get(name), 1];
      if (id && ITEMS[id]) out[id] = (out[id] || 0) + n * per;
    }
    return out;
  }
  const setEngine = values => {
    for (const [id, v] of Object.entries(values)) {
      const d = ITEMS[id], next = Math.max(get(id), Math.min(v, maxOf(d)));
      if (next !== get(id)) put(id, next);
    }
  };
  const takeSections = keys => { for (const k of keys) { const s = E.SECTIONS[k]; if (s && !E.taken(s)) E.setTaken(s, 1); } };
  const sectionByName = () => {
    const map = new Map();
    for (const key of Object.keys(E.SECTIONS)) map.set(N(key.split("/").pop()), key);
    return map;
  };
  const engine = (game, table, keys) => ({
    games: [game],
    items: c => setEngine(engineItems(c, table)),
    checks: list => takeSections(keys(list)),
    paint: () => changed(),
    keys: list => keys(list).filter(Boolean),
  });

  // ---------- ALTTPR en Keysanity : la carte découpe certains donjons en plusieurs zones ----------
  const aginahFront = ["Castle Tower - Room 03"], aginahBack = ["Castle Tower - Dark Maze"];
  const LTTP_KEYSANITY = {
    "Hyrule Castle & Sanctuary/Escape": ["Hyrule Castle - Map Chest", "Hyrule Castle - Boomerang Chest", "Hyrule Castle - Zelda's Chest", "Sewers - Dark Cross"],
    "Hyrule Castle & Sanctuary/Back": ["Sewers - Secret Room - Left", "Sewers - Secret Room - Middle", "Sewers - Secret Room - Right"],
    "Hyrule Castle & Sanctuary/Sanctuary": ["Sanctuary"],
    "Agahnim's Tower/Front": aginahFront, "Agahnim's Tower/Back": aginahBack,
    "Agahnim/Front": aginahFront, "Agahnim/Back": aginahBack,   // inversé + keysanity
    "Tower of Hera/Lower": ["Tower of Hera - Basement Cage", "Tower of Hera - Map Chest", "Tower of Hera - Big Key Chest"],
    "Tower of Hera/Upper": ["Tower of Hera - Compass Chest", "Tower of Hera - Big Chest", "Tower of Hera - Boss"],
    "Swamp Palace/Entrance": ["Swamp Palace - Entrance"], "Swamp Palace/Bomb Wall": ["Swamp Palace - Map Chest"],
    "Swamp Palace/Dungeon": ["Swamp Palace - Big Chest", "Swamp Palace - Big Key Chest", "Swamp Palace - Compass Chest",
      "Swamp Palace - West Chest", "Swamp Palace - Flooded Room - Left", "Swamp Palace - Flooded Room - Right",
      "Swamp Palace - Waterfall Room", "Swamp Palace - Boss"],
    "Skull Woods/Front": ["Skull Woods - Compass Chest", "Skull Woods - Map Chest", "Skull Woods - Big Chest", "Skull Woods - Pot Prison",
      "Skull Woods - Pinball Room", "Skull Woods - Big Key Chest"],
    "Skull Woods/Back": ["Skull Woods - Bridge Room", "Skull Woods - Boss"],
    "Thieves Town/Front": ["Thieves' Town - Map Chest", "Thieves' Town - Ambush Chest", "Thieves' Town - Compass Chest", "Thieves' Town - Big Key Chest"],
    "Thieves Town/Back": ["Thieves' Town - Attic", "Thieves' Town - Blind's Cell", "Thieves' Town - Big Chest", "Thieves' Town - Boss"],
  };

  // cases de la carte -> noms Archipelago, selon le mode choisi sur la carte
  function lttpSections() {
    let mode = "standard";
    try { mode = JSON.parse(localStorage.getItem("willxtracker.alttp.map")).mode || mode; } catch {}
    const table = { ...T.alttpr, "Agahnim/Coffres": [...aginahFront, ...aginahBack],
      ...(mode.includes("keysanity") ? LTTP_KEYSANITY : {}) };
    return Object.entries(table).map(([key, base]) => [key, [...new Set(/\/(Dungeon|Escape)$/.test(key) ? base.concat(Object.entries(table)
      .filter(([k]) => k.split("/")[0] === key.split("/")[0]).flatMap(([, l]) => l).filter(x => / - Boss$/.test(x))) : base)]]);
  }
  const ootKeys = list => game === "Ship of Harkinian" ? sohChecks(list) : list.map(l => l.name);
  const tpKey = name => {
    const [point, check] = T.tpr[name] || [];
    const p = TPDATA.points.find(x => x.name === point && x.checks.some(k => k.n === check));
    const k = p?.checks.find(x => x.n === check);
    return k ? (k.g ? `g:${k.g}` : `${p.id}:${k.id}`) : undefined;
  };
  function ssKeys(list) {
    const ids = new Map(SSDATA.checks.map(k => [N(k.n), k.id]));
    return list.map(l => {
      const m = l.name.match(/^Batreaux's House - (.+)$/);
      return ids.get(N(m && BATREAUX[m[1]] ? `Batreaux's House - ${BATREAUX[m[1]]}` : l.name));
    }).filter(id => id !== undefined);
  }
  const wwKeys = list => list.flatMap(l => (T.wwr[l.id] || []).map(path => path.slice(1)));

  // ---------- un adaptateur par page ----------
  // keys(liste de checks) -> cases de la carte : sert à ne montrer que les checks de la seed (ap_seed.js)
  // ---------- Donkey Kong 64 (DK64 Randomizer) : noms d'objets de randomizer/Lists/Item.py ----------
  const DK64_ITEMS = {
    donkey: "dk_kong", diddy: "diddy_kong", lanky: "lanky_kong", tiny: "tiny_kong", chunky: "chunky_kong",
    "Gorilla Grab": "dk_move", "Baboon Blast": "dk_pad", "Strong Kong": "dk_barrel", "Chimpy Charge": "diddy_move",
    "Simian Spring": "diddy_pad", "Rocketbarrel Boost": "diddy_barrel", Orangstand: "lanky_move", "Baboon Balloon": "lanky_pad",
    "Orangstand Sprint": "lanky_barrel", "Pony Tail Twirl": "tiny_move", Monkeyport: "tiny_pad", "Mini Monkey": "tiny_barrel",
    "Primate Punch": "chunky_move", "Gorilla Gone": "chunky_pad", "Hunky Chunky": "chunky_barrel", Coconut: "dk_gun",
    Peanut: "diddy_gun", Grape: "lanky_gun", Feather: "tiny_gun", Pineapple: "chunky_gun", Bongos: "dk_instrument",
    Guitar: "diddy_instrument", Trombone: "lanky_instrument", Saxophone: "tiny_instrument", Triangle: "chunky_instrument",
    Vines: "vines", Diving: "diving", Oranges: "oranges", Barrels: "barrels", Climbing: "climbing", "Fairy Camera": "fairy_camera",
    Shockwave: "shockwave", "Sniper Sight": "sniper_scope", "Homing Ammo": "homing_ammo", "Progressive Slam": "prog_slam",
    Cranky: "cranky_keeper", Funky: "funky_keeper", Candy: "candy_keeper", Snide: "snide_keeper", "Nintendo Coin": "nintendo_coin",
    "Rareware Coin": "rareware_coin", "The Bean": "bean", "Golden Banana": "total_gbs", "Banana Medal": "total_medals",
    "Banana Fairy": "total_fairies", "Battle Crown": "total_crowns", Pearl: "total_pearls", "Rainbow Coin": "total_rainbow_coins",
  };
  for (let n = 1; n <= 8; n++) DK64_ITEMS["Key " + n] = "key" + n;
  function dk64Items(c) {
    const out = {};
    for (const [name, id] of Object.entries(DK64_ITEMS)) put_(out, id, has(c, name));
    if (has(c, "Camera and Shockwave")) out.fairy_camera = out.shockwave = 1;
    // plans : « Donkey Blueprint » ou un par niveau (« Jungle Japes Donkey Blueprint »)
    for (const [kong, id] of [["donkey", "dk"], ["diddy", "diddy"], ["lanky", "lanky"], ["tiny", "tiny"], ["chunky", "chunky"]])
      put_(out, id + "_total_bps", [...c].reduce((n, [name, k]) => (name.endsWith(kong + "blueprint") ? n + k : n), 0));
    for (const [id, v] of Object.entries(out)) {
      if (!DRAW[id]) continue;
      const next = Math.max(state[id] || 0, Math.min(v, MAX[id]));
      if (next !== (state[id] || 0)) { state[id] = next; DRAW[id](); }
    }
    // sans case dans le tracker, mais la logique de la carte en a besoin
    state.ap_cannons = has(c, "Cannons"); state.ap_day = has(c, "Day"); state.ap_night = has(c, "Night");
    save();
  }

  // ---------- Paper Mario : La Porte Millénaire (apworld de jamesbrq) ----------
  const TTYD_SEED = ["goal", "goal_stars", "palace_stars", "pit_items", "palace_skip", "westside", "tattlesanity", "blue_pipe_toggle",
    "tattle_rules", "yoshi_color", "piecesanity", "shinesanity", "dazzle_rewards", "star_shuffle"];
  function ttydItems(c) {
    for (const [name, , max] of Object.values(TTYD_DATA.items).flat(2)) {
      const id = ITEM_ID(name), next = Math.max(state[id] || 0, Math.min(has(c, name), max));
      if (next !== (state[id] || 0)) { state[id] = next; DRAW[id](); }
    }
    save();
  }

  const ADAPTERS = {
    ttyd: () => ({ games: ["Paper Mario: The Thousand-Year Door"], slotData: true,
      // réglages de la seed pour la logique, et liste de ses checks
      ready: (names, ids) => {
        const seed = Object.fromEntries(TTYD_SEED.filter(k => slotData?.[k] !== undefined).map(k => [k, slotData[k]]));
        state.ap = { ...TTYD_LOGIC.DEFAULTS, ...seed, checks: ids.map(Number) };
        DRAW.yoshi();
        save();
      },
      items: ttydItems,
      checks: list => {
        const byId = new Map(TTYD_DATA.locations.map(l => [l.i, l]));
        for (const l of list) {
          state["done_" + l.id] = 1;
          // étoiles non mélangées : le check du chapitre donne toujours son étoile
          const def = state.ap?.star_shuffle === 1 && byId.get(l.id);
          if (def && def.c === "star") {
            const id = ITEM_ID(def.n.slice(def.n.indexOf(": ") + 2));
            if (!state[id]) { state[id] = 1; DRAW[id]?.(); }
          }
        }
        save();
      },
      // les réglages ne disent pas si les boutiques sont mélangées : on demande leur contenu (sans créer d'indice)
      scouts: ids => {
        const shops = new Set(TTYD_DATA.locations.filter(l => l.c === "shop").map(l => l.i));
        return ids.map(Number).filter(id => shops.has(id));
      },
      scouted: (found, mine) => {
        const vanilla = new Map(TTYD_DATA.locations.filter(l => l.c === "shop").map(l => [l.i, l.v]));
        if (state.ap && found.length) state.ap.vanillaShops = found.every(f => f.player === mine && f.item === vanilla.get(f.location));
        save();
      },
      // le client du jeu publie la salle où se trouve Mario
      roomKey: (team, slot) => `ttyd_room_${team}_${slot}`,
      room: value => window.TTYD_MAP?.room(value),
      leave: () => { delete state.ap; window.TTYD_MAP?.room(""); DRAW.yoshi(); save(); } }),
    dk64: () => ({ games: ["Donkey Kong 64"], slotData: true,
      // réglages de la seed pour la logique de la carte, et liste de ses checks
      ready: names => {
        const seed = window.DK64_LOGIC?.readSeed(slotData), ids = window.DK64_MAP_DATA?.names || {};
        if (seed) { seed.checks = names.map(n => ids[n]).filter(Boolean); state.ap = seed; } else delete state.ap;
        save();
      },
      items: dk64Items,
      checks: list => {
        const ids = window.DK64_MAP_DATA?.names || {};
        list.forEach(l => { if (ids[l.name]) state["done_" + ids[l.name]] = 1; });
        save();
      },
      leave: () => { delete state.ap; save(); } }),
    ootr: () => ({ games: ["Ocarina of Time", "Ship of Harkinian"],
      items: c => setCells(ootItems(game === "Ship of Harkinian" ? sohCounts(c) : c, false)),
      checks: list => {
        const done = (state.ootr_done ||= {});
        ootKeys(list).forEach(n => { done[n] = 1; });
        save();
      },
      keys: ootKeys }),
    ootrr: () => ({ games: null, like: /ocarina|oot/i, slotData: true,
      rewardKey: (team, slot) => `ootrr_rewards_${team}_${slot}`,
      rewards: owned => setCells(Object.fromEntries(Object.entries({
        Item_Stone_Forest: "kokiri", Item_Stone_Fire: "goron", Item_Stone_Water: "zora", Item_Medal_Forest: "forest_m",
        Item_Medal_Fire: "fire_m", Item_Medal_Water: "water_m", Item_Medal_Spirit: "spirit_m", Item_Medal_Shadow: "shadow_m",
        Item_Medal_Light: "light_m" }).filter(([actor]) => owned[actor]).map(([, id]) => [id, 1]))),
      items: c => {
        const v = remakeItems(c, slotSettings, slotAp);
        // les objets en chaîne viennent du compte exact des objets reçus : on corrige aussi vers le bas
        // (une ancienne version avait coché la bourse de 1000 à tort)
        for (const id of ["hookshot", "strength", "scale", "bombbag", "bow", "slingshot", "wallet", "dmagic"]) {
          const cell = CELLS[id], want = Math.min(v[id] || 0, cell ? cell.max : 0);
          if (cell && (state[id] || 0) > want) { state[id] = want; cell.update(); }
        }
        setCells(v);
        window.OOTRRMap?.seed(slotSettings, slotData);   // réglages du seed pour la logique de la carte
      },
      // les checks faits (et ceux que l'intro donne d'office) se cochent sur la carte
      checks: list => {
        const M = window.OOTRRMap, D = typeof OOTRRDATA !== "undefined" ? OOTRRDATA : null;
        if (!M || !D) return;
        const out = [], s = slotSettings || {};
        list.forEach(l => {
          if (D.ap[l.id]) out.push(D.ap[l.id]);
          const boss = D.apBoss[l.id];   // le coeur d'un boss : le boss est battu
          if (boss && D.bossSection[boss]) out.push(D.bossSection[boss]);
        });
        if (s.open_door_of_time === true || s.skip_child_zelda === true) out.push(...Object.values(D.startSection));
        if ((s.skip_cutscenes === "safe" || (s.shuffle_rewards && s.shuffle_rewards !== "vanilla")) && D.bossSection["Links Pocket"]) out.push(D.bossSection["Links Pocket"]);
        M.markDone(out);
      },
      keys: list => list.map(l => OOTRRDATA.ap[l.id]).filter(i => i !== undefined) }),
    alttpr: () => ({ games: ["A Link to the Past"], items: c => setCells(lttpItems(c)),
      paint: () => window.mapRefresh?.(),
      // Agahnim, cristaux, pendentifs et clés des pots ne passent pas par Archipelago : on les lit dans le jeu (SNI)
      ready: locations => {
        window.apLive = true;
        window.apKeyDrops = locations.some(name => /Key Drop|Pot Key/.test(name));   // « key drop shuffle » : déjà comptées
        if (!AUTO.on) setAuto(true);
      },
      checks: list => {
        const seen = new Set(list.map(l => l.name)), done = (state.map_done ||= {});
        let mode = "standard";
        try { mode = JSON.parse(localStorage.getItem("willxtracker.alttp.map")).mode || mode; } catch {}
        for (const [key, names] of lttpSections()) {
          const node = MAPDATA[mode]?.[key.split("/")[0]];
          const section = node?.sections.find(s => s.name === key.split("/")[1]);
          const n = names.filter(x => seen.has(x)).length;
          if (!section || !n) continue;
          const v = Math.max(done[key] || 0, n === names.length ? section.count : Math.min(n, section.count));
          if (v) done[key] = v;
        }
        save();
      },
      keys: list => {
        const seen = new Set(list.map(l => l.name));
        return lttpSections().flatMap(([key, names]) => Array(names.filter(x => seen.has(x)).length).fill(key));
      } }),
    tpr: () => ({ games: ["Twilight Princess"], slotData: true,
      // les réglages de la seed, envoyés par le serveur, remplacent ceux de la carte
      ready: () => tpSettings(slotData?.Settings, slotData?.SeedID),
      skip: l => tpVanilla(l, slotData),
      // les odeurs et les boss vaincus ne sont pas des objets : le client du jeu les publie dans le stockage de la salle
      events: ["Medicine Scent", "ReekFish Scent", "Poe Scent", ...Object.keys(TP_BOSS).map(b => `${b} Defeated`)],
      eventKey: (name, team, slot) => `TP_${team}_${slot}_${name}`,
      event: name => { setCells({ [TP_BOSS[name.replace(" Defeated", "")] || "tp_" + name.toLowerCase().replace(" ", "_")]: 1 }); save(); window.tpApi?.refresh(); },
      items: c => {
        state.tp_shards = has(c, "Progressive Mirror Shard");   // comptés par la logique (Palais, château)
        state.tp_fused = has(c, "Progressive Fused Shadow");
        const out = namedItems(c, TP_ALIAS);
        if (has(c, "Progressive Wallet")) out.tp_wallet = 1 + has(c, "Progressive Wallet");   // la case 1 = bourse de départ
        // quête d'Ilia : une seule case qui avance (lettre, facture, statue, charme)
        const quest = ["Renado's Letter", "Invoice", "Wooden Statue", "Ilias Charm"].reduce((top, n, i) => has(c, n) ? i + 1 : top, 0);
        if (quest) out.tp_renado_letter = quest;
        setCells(out);
        save(); window.tpApi?.refresh();
      },
      checks: list => {
        const done = (state.tp_done ||= {});
        for (const l of list) { const k = tpKey(l.name); if (k) done[k] = 1; }
        save();
      },
      keys: list => list.map(l => tpKey(l.name)).filter(Boolean) }),
    ss: () => ({ games: ["Skyward Sword"], items: c => setCells(namedItems(c, SS_ALIAS)),
      checks: list => {
        const done = (state.checked ||= {});
        for (const id of ssKeys(list)) done[id] = 1;
        save(); window.ssRefresh?.();
      },
      keys: ssKeys }),
    z1r: () => ({ games: ["The Legend of Zelda"], items: c => setCells(z1Items(c)), checks: () => {}, noChecks: true }),
    wwr: () => ({ games: ["The Wind Waker"], byId: true,
      items: (c, ids) => {
        // pas dans la table du paquet : comptés par leur nom
        const byName = { heart_piece: has(c, "Piece of Heart"), heart_container: has(c, "Heart Container"),
          crest: has(c, "Knight's Crest"), green: has(c, "Green Chu Jelly") };
        for (const [id, v] of Object.entries({ ...packItems(T.wwr_items, ids), ...byName })) {
          if (!ITEMS[id]) continue;
          const next = Math.max(get(id), Math.min(v, maxOf(ITEMS[id])));
          if (next !== get(id)) { state[id] = next; (CELLS[id] || []).forEach(u => u()); }
        }
        save();
      },
      checks: list => {
        const done = (state.ww_done ||= {}), nodes = new Map(WWDATA.nodes.filter(n => n.k).map(n => [n.k, n])), count = {};
        for (const k of wwKeys(list)) count[k] = (count[k] || 0) + 1;
        for (const [k, n] of Object.entries(count)) if (nodes.has(k)) done[k] = Math.max(done[k] || 0, Math.min(n, nodes.get(k).c || 1));
        save();
      },
      keys: wwKeys }),
    tmcr: () => ({ games: ["The Minish Cap"], byId: true,
      // la carte suit la seed : seulement les checks que le serveur connaît
      ready: (names, ids) => window.tmSeed?.(T.tmcr, ids),
      leave: () => window.tmSeed?.(null),
      // le client TMC publie les fusions dorées et les boss vaincus dans le stockage de la salle (tmc_<nom>_<équipe>_<slot>)
      events: [..."dws cof fow tod pow dhc".split(" ").map(d => "dungeon_" + d), ..."123456789".split("").map(n => "fuse_0" + n)],
      event: (name, all) => {
        if (name.startsWith("dungeon_")) put(name.slice(8), 1);
        else {
          const done = (state.tm_done ||= {}), n = +name.slice(5);
          // 1 à 5 : les nuages ; 6 à 8 : les statues de Castor Wilds (une seule case) ; 9 : la porte de Veil Falls
          const key = n <= 5 ? `@Clouds - ${["Top Right", "Bottom Left", "Top Left", "Central", "Bottom Right"][n - 1]} Fusion/Fusion`
            : n <= 8 ? "@Castor Wilds - Fusions/Fusions" : "@Veil Falls - Source of the Flow Cave/Fusion";
          const count = n >= 6 && n <= 8 ? ["fuse_06", "fuse_07", "fuse_08"].filter(x => all.has(x)).length : 1;
          done[key] = Math.max(done[key] || 0, count);
        }
        save(); refreshAll();
      },
      items: (c, ids) => {
        const raise = (id, v) => {
          if (id === "hearts" || !ITEMS[id]) return;   // les coeurs sont calculés à part
          const next = Math.max(get(id), Math.min(v, maxOf(ITEMS[id])));
          if (next !== get(id)) put(id, next);
        };
        for (const [code, v] of Object.entries(packItems(T.tmcr_items, ids))) {
          // la table donne des codes du paquet, pas toujours le nom de la case (lamp -> Lamp, wallet -> Wallet…)
          if (code !== "smithsword") raise(ITEMS[code] ? code : BYCODE[code], v);
          // « Progressive Sword » : l'épée progressive, ou les cinq cases séparées dans l'ordre
          else if (codes().progressiveitems > 0) raise("sword0", v);
          else ["smithsword", "greensword", "redsword", "bluesword", "foursword"].slice(0, v).forEach(id => raise(id, 1));
        }
        // « Progressive Bow / Boomerang / Shield » : le niveau est le nombre d'exemplaires reçus
        for (const [num, code] of [[2304, "bow"], [2816, "boomerang"], [3328, "shield"]])
          raise(ITEMS[code] ? code : BYCODE[code], ids.filter(i => i === num).length);
        // Great Spin, Fast Spin, Fast Split et Long Spin permettent aussi l'attaque tournoyante (logique de l'apworld)
        if (["Greatspin", "Fast Spin Scroll", "Fast Split Scroll", "Long Spin"].some(n => has(c, n))) raise("spinattack", 1);
        // nombre de coeurs : 3 au départ, +1 par Heart Container, +1 par 4 Heart Pieces (la case 0 = 1 coeur).
        // Valeur exacte, pour corriger aussi un nombre trop haut.
        put("hearts", Math.min(maxOf(ITEMS.hearts), 2 + has(c, "Heart Container") + Math.floor(has(c, "Heart Piece") / 4)));
        save(); refreshAll();
      },
      checks: list => {
        const done = (state.tm_done ||= {}), count = {};
        // boss vaincu : son Heart Container ou la récompense du donjon a été pris
        const taken = new Set(list.map(l => l.id));
        for (const [boss, ...locations] of [["dws", 6029400, 6029401], ["cof", 6029421, 6029422], ["fow", 6029473, 6029474],
          ["tod", 6029515, 6029516], ["pow", 6029539, 6029540]])
          if (locations.some(id => taken.has(id))) put(boss, 1);
        const sections = new Map(TMDATA.points.flatMap(p => p.sections.map(s => [s.key, s])));
        for (const l of list) for (const path of T.tmcr[l.id] || []) count[path] = (count[path] || 0) + 1;
        for (const [path, n] of Object.entries(count)) {
          const s = sections.get(path) || sections.get(path.slice(1));
          if (!s) continue;
          if (s.hosted && ITEMS[s.hosted]) put(s.hosted, 1);
          else done[s.key] = Math.max(done[s.key] || 0, Math.min(n, s.count ?? 1));
        }
        save(); refreshAll();
      } }),
    ladxr: () => ({ games: ["Links Awakening DX"],
      items: c => {
        for (const [name, id] of Object.entries(LADX_ITEM)) {
          const n = Math.min(has(c, name), LADX_MAX[id] || 1);
          if (n > (S.inv[id] || 0)) S.inv[id] = n;
        }
        save(); update(true);
      },
      checks: list => {
        for (const l of list) { const id = ladxCheck(l.id); if (id) S.checked[id] = true; }
        save(); update(true);
      },
      keys: list => list.map(l => ladxCheck(l.id)).filter(Boolean) }),
    z2r: () => engine("Zelda II The Adventure of Link", {}, list => list.map(l => l.name)),
    oosr: () => engine("The Legend of Zelda - Oracle of Seasons", OOS_ALIAS, list => {
      const names = sectionByName();
      const codes = new Map(typeof OOSRAUTO === "undefined" ? [] : OOSRAUTO.checks.map(([f, b, keys]) => [f * 256 + b, keys]));
      return list.flatMap(l => codes.get(l.id) || [names.get(N(l.name))]);
    }),
    ooar: () => engine("The Legend of Zelda - Oracle of Ages", OOA_ALIAS, list => {
      const names = sectionByName();
      return list.map(l => names.get(N(l.name)));
    }),
  };
  if (!ADAPTERS[page]) return;
  const adapter = ADAPTERS[page]();

  // ---------- connexion ----------
  const PREF = `willxtracker.${page}.ap`;
  let prefs = { server: "", name: "", on: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  let password = "";   // jamais enregistré
  let game = "", itemName = null, locName = null, received = [], checked = new Set(), last = "", slotSettings = null, slotAp = null, slotData = null, team = 0, slot = 0, missing = [];

  // applique tout ce qu'on a reçu dès que les noms sont connus
  function apply(force) {
    if (!itemName) return;
    const counts = new Map();
    for (const id of received) { const n = N(itemName[id]); counts.set(n, (counts.get(n) || 0) + 1); }
    const list = [...checked].map(id => ({ id, name: locName[id] || "" }));
    const sig = JSON.stringify([received.length, list.length]);
    if (!force && sig === last) return;   // un clic de ta part n'est pas réécrit sans nouveauté
    last = sig;
    try {
      adapter.items(counts, received);
      adapter.checks(list);
      adapter.paint?.();
    } catch (e) {
      console.error(e);
      status("Archipelago : erreur", "err", "Erreur en cochant le tracker : " + e.message);
    }
  }

  // ---------- bouton et petite fenêtre ----------
  const button = document.createElement("button");
  button.id = "apbtn";
  button.className = "tgl";
  button.title = "Coche les objets et les checks depuis le serveur Archipelago";
  const anchor = document.getElementById("auto") || document.getElementById("apslot");
  if (anchor) anchor.after(" ", button); else document.body.prepend(button);
  const panel = document.createElement("div");
  panel.id = "appanel";
  panel.innerHTML = `<b>Archipelago</b>
    <label>Serveur<input id="apserver" placeholder="archipelago.gg:12345" spellcheck="false"></label>
    <label>Nom du joueur<input id="apname" spellcheck="false" maxlength="32"></label>
    <label>Mot de passe (si la salle en a un)<input id="appass" type="password" autocomplete="off"></label>
    <div><button id="apgo">Connecter</button> <button id="apstop">Déconnecter</button> <button id="apclose">Fermer</button></div>
    <div id="apmsg"></div>`;
  const style = document.createElement("style");
  style.textContent = `
    #appanel { position: fixed; z-index: 1000; top: 8px; left: 8px; width: 270px; display: none; flex-direction: column; gap: 7px; padding: 10px; background: #17171cf7; color: #fff; border: 1px solid #888; border-radius: 8px; font-size: 13px; }
    #appanel label { display: flex; flex-direction: column; gap: 2px; }
    #appanel input, #appanel button { background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; font: inherit; padding: 3px 6px; }
    #appanel button { cursor: pointer; }`;
  document.head.appendChild(style);
  document.body.appendChild(panel);
  const $ = s => panel.querySelector(s);
  $("#apserver").value = prefs.server;
  $("#apname").value = prefs.name;
  panel.addEventListener("click", e => e.stopPropagation());
  panel.addEventListener("keydown", e => e.stopPropagation());

  function status(text, level, message = "") {   // level : off | wait | ok | err
    button.textContent = text;
    button.classList.toggle("active", level === "ok");
    button.style.background = level === "wait" ? "#8a6a1c" : level === "err" ? "#7a2a2a" : "";
    $("#apmsg").textContent = message;
  }

  let socket = null, retry = null, attempt = 0;
  function close() {
    clearTimeout(retry);
    if (socket) { socket.onopen = socket.onmessage = socket.onclose = null; socket.close(); socket = null; }
  }
  function addresses() {
    const s = prefs.server.trim().replace(/^\/connect\s+/i, "");
    if (/^wss?:\/\//i.test(s)) return [s];
    return /^(localhost|127\.0\.0\.1)\b/i.test(s) ? [`ws://${s}`] : [`wss://${s}`, `ws://${s}`];
  }
  function connect() {
    close();
    const list = addresses();
    status("Archipelago : connexion…", "wait", "Connexion au serveur…");
    let opened = false;
    try { socket = new WebSocket(list[attempt % list.length]); }
    catch { return status("Archipelago : erreur", "err", "Adresse du serveur illisible."); }
    socket.onopen = () => { opened = true; };
    socket.onclose = () => {
      socket = null;
      if (!prefs.on) return;
      if (!opened) attempt++;
      status("Archipelago : reconnexion…", "wait", "Serveur injoignable : nouvel essai. Vérifie l'adresse et le port.");
      retry = setTimeout(connect, 3000);
    };
    socket.onmessage = e => {
      let packets;
      try { packets = JSON.parse(e.data); } catch { return; }
      packets.forEach(handle);
    };
  }
  const send = packet => socket?.send(JSON.stringify([packet]));
  function refuse(message) { stop(); status("Archipelago : refusé", "err", message); panel.style.display = "flex"; }
  const eventKey = n => adapter.eventKey ? adapter.eventKey(n, team, slot) : `tmc_${n}_${team}_${slot}`;
  let happened = new Set();   // événements du jeu lus dans le stockage de la salle
  let seed = null;   // locations de la seed (faites + à faire)
  function reseed() {
    if (!adapter.keys || !seed || !locName) return;
    const loc = ids => ids.map(id => ({ id: +id, name: locName[id] || "" }));
    window.apSeedSet(adapter.keys(loc(Object.keys(locName))), adapter.keys(loc(seed).filter(l => !adapter.skip?.(l))));
  }
  window.apReseed = reseed;
  function handle(p) {
    if (p.cmd === "RoomInfo") {
      itemName = locName = null; received = []; checked = new Set(); last = "";
      send({ cmd: "Connect", game: "", name: prefs.name, password, uuid: `willxtracker-${page}`,
        version: { major: 0, minor: 6, build: 0, class: "Version" }, items_handling: 7, tags: ["Tracker"], slot_data: !!adapter.slotData });
    } else if (p.cmd === "ConnectionRefused") {
      const why = (p.errors || []).join(", ");
      refuse(/Password/.test(why) ? "Mot de passe incorrect." : /Slot/.test(why) ? "Nom de joueur inconnu dans cette partie." : "Connexion refusée : " + why);
    } else if (p.cmd === "Connected") {
      game = p.slot_info?.[p.slot]?.game || "";
      slotSettings = p.slot_data?.settings || null;
      slotAp = p.slot_data?.apootrr || null;
      slotData = p.slot_data || null;
      team = p.team ?? 0; slot = p.slot;
      if (adapter.games ? !adapter.games.includes(game) : !adapter.like.test(game))
        return refuse(`Ce joueur joue à « ${game} », pas au jeu de ce tracker.`);
      (p.checked_locations || []).forEach(id => checked.add(id));
      missing = p.missing_locations || [];
      send({ cmd: "GetDataPackage", games: [game] });   // noms des objets et des checks
    } else if (p.cmd === "DataPackage") {
      const data = p.data?.games?.[game];
      if (!data) return refuse("Le serveur n'a pas donné les noms du jeu.");
      const flip = map => Object.fromEntries(Object.entries(map).map(([n, id]) => [id, n]));
      itemName = flip(data.item_name_to_id); locName = flip(data.location_name_to_id);
      status("Archipelago : connecté", "ok", adapter.noChecks ? "Connecté. Les objets se cochent tout seuls."
        : "Connecté. Les objets et les checks se cochent tout seuls.");
      panel.style.display = "none";
      const all = [...checked, ...missing];
      adapter.ready?.(all.map(id => locName[id] || ""), all);
      seed = all;
      reseed();
      apply();
      // OOTRR : les pierres et médaillons ne sont pas des objets d'Archipelago ; le client du jeu les publie
      // dans le stockage de la salle (clé ootrr_rewards_<équipe>_<slot>), départ compris
      if (adapter.events) {
        happened = new Set();
        const keys = adapter.events.map(eventKey);
        send({ cmd: "Get", keys });
        send({ cmd: "SetNotify", keys });
      }
      const scout = adapter.scouts?.(all);
      if (scout?.length) send({ cmd: "LocationScouts", locations: scout, create_as_hint: 0 });
      if (adapter.roomKey) {
        const key = adapter.roomKey(team, slot);
        send({ cmd: "Get", keys: [key] });
        send({ cmd: "SetNotify", keys: [key] });
      }
      if (adapter.rewardKey) {
        const key = adapter.rewardKey(team, slot);
        send({ cmd: "Get", keys: [key] });
        send({ cmd: "SetNotify", keys: [key] });
      }
    } else if ((p.cmd === "Retrieved" || p.cmd === "SetReply") && adapter.roomKey) {
      const value = p.cmd === "Retrieved" ? p.keys?.[adapter.roomKey(team, slot)] : p.key === adapter.roomKey(team, slot) ? p.value : null;
      if (value) adapter.room(value);
    } else if ((p.cmd === "Retrieved" || p.cmd === "SetReply") && adapter.events) {
      const values = p.cmd === "Retrieved" ? p.keys || {} : { [p.key]: p.value };
      const names = adapter.events.filter(n => values[eventKey(n)]);
      names.forEach(n => happened.add(n));
      names.forEach(n => adapter.event(n, happened));
    } else if ((p.cmd === "Retrieved" || p.cmd === "SetReply") && adapter.rewards) {
      const value = p.cmd === "Retrieved" ? Object.values(p.keys || {})[0] : p.value;
      if (value && typeof value === "object") adapter.rewards(value);
    } else if (p.cmd === "LocationInfo") {
      adapter.scouted?.(p.locations || [], slot);
    } else if (p.cmd === "ReceivedItems") {
      if (p.index === 0) received = [];
      else if (p.index !== received.length) return send({ cmd: "Sync" });
      received.push(...p.items.map(i => i.item));
      apply();
    } else if (p.cmd === "RoomUpdate" && p.checked_locations) {
      p.checked_locations.forEach(id => checked.add(id));
      apply();
    }
  }
  function stop() {
    prefs.on = false; keep(); close();
    window.apLive = window.apKeyDrops = false;
    adapter.leave?.();
    seed = null;
    window.apSeedSet?.(null);
    status("Archipelago : OFF", "off");
  }

  button.addEventListener("click", e => { e.stopPropagation(); panel.style.display = panel.style.display === "flex" ? "none" : "flex"; });
  $("#apgo").addEventListener("click", () => {
    prefs.server = $("#apserver").value.trim(); prefs.name = $("#apname").value.trim(); password = $("#appass").value;
    if (!prefs.server || !prefs.name) { $("#apmsg").textContent = "Il faut le serveur et le nom du joueur."; return; }
    prefs.on = true; keep(); attempt = 0; connect();
  });
  $("#apstop").addEventListener("click", stop);
  $("#apclose").addEventListener("click", () => { panel.style.display = "none"; });

  window.apResync = () => { last = ""; apply(true); };   // bouton « Resynchroniser » de la carte OOTRR
  window.apFeed = packets => packets.forEach(handle);   // pour les essais
  status("Archipelago : OFF", "off");
  if (!window.raceMode && prefs.on && prefs.server && prefs.name) connect();
})();
