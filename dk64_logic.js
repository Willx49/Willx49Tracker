// Logique de DK64 Randomizer : moteur porté de dk64pt (UmedMuzl, MIT), lui-même tiré du randomizer (MIT).
// Les règles sont dans dk64_map_data.js. Sans Archipelago, la seed est inconnue : réglages par défaut
// (ni glitches, ni entrées mélangées, ni B. Lockers). Avec Archipelago, readSeed() lit les réglages du seed.
(() => {
  let have = () => 0;              // code -> quantité possédée
  let options = {};
  const has = code => have(code) >= 1;
  const KONGS = ["donkey", "diddy", "lanky", "tiny", "chunky"];
  const own = (kong, code) => () => has(kong) && has(code);
  const no = () => false, yes = () => true;

  // ---------- Réglages ----------
  const VANILLA_SWITCHES = {
    AztecBlueprintDoor: "donkey GunSwitch", AztecGongTower: "diddy Gong", AztecGuitar: "diddy InstrumentPad", AztecLlamaCoconut: "donkey GunSwitch",
    AztecLlamaFeather: "tiny GunSwitch", AztecLlamaGrape: "lanky GunSwitch", AztecLlamaPuzzle: "donkey GunInstrumentCombo", AztecLobbyGong: "diddy Gong",
    AztecOKONGPuzzle: "diddy PushableButton", AztecQuicksandSwitch: "donkey SlamSwitch", CavesBoulderCave: "chunky IceWall", CavesGoneCave: "chunky IceWall",
    CavesLobbyBP: "chunky IceWall", CavesLobbyLava: "chunky IceWall", CavesSnideCave: "chunky IceWall", FactoryArcadeTunnelGrate: "chunky PunchGrate",
    FactoryDarkRoomGrate: "chunky PunchGrate", FactoryFreeKong: "lanky SlamSwitch", FactoryToyMonsterGrate: "chunky PunchGrate",
    FungiGreenFeather: "tiny GunSwitch", FungiGreenPineapple: "chunky GunSwitch", FungiYellow: "lanky GunSwitch", GalleonCannonGame: "chunky GunSwitch",
    GalleonLighthouse: "donkey GunSwitch", GalleonShipwreck: "diddy GunSwitch", IslesAztecLobbyFeather: "tiny GunSwitch",
    IslesFungiLobbyFeather: "tiny GunSwitch", IslesHelmLobbyGone: "chunky PadMove", IslesMonkeyport: "tiny PadMove",
    IslesSpawnRocketbarrel: "lanky InstrumentPad", JapesDiddyCave: "diddy GunSwitch", JapesFeather: "tiny GunSwitch", JapesFreeKong: "donkey GunSwitch",
    JapesPainting: "diddy GunSwitch", JapesRambi: "donkey GunSwitch",
  };
  const LEVELS = ["JungleJapes", "AngryAztec", "FranticFactory", "GloomyGalleon", "FungiForest", "CrystalCaves", "CreepyCastle", "HideoutHelm"];
  const HELM_SEQ = ["donkey", "chunky", "tiny", "lanky", "diddy"];   // ordre des salles du Helm (indices de HelmOrder)
  const SLAM = { green: 1, blue: 2, red: 3 };
  // ce qu'Archipelago impose toujours (archipelago/FillSettings.py)
  const AP_FAST = new Set(["factory_toy_monster_fight", "factory_piano_game", "factory_diddy_rnd", "factory_arcade_round_1", "factory_car_race",
    "galleon_seal_race", "galleon_mech_fish", "forest_mill_conveyor", "forest_owl_race", "forest_rabbit_race", "caves_ice_tomato_minigame",
    "castle_minecart", "castle_car_race", "jetpac", "arcade"]);
  let seed = null;                  // réglages envoyés par Archipelago (readSeed), ou null

  // slot_data d'Archipelago -> réglages utiles à la logique (archipelago/__init__.py, fill_slot_data)
  function readSeed(d) {
    if (!d || (d.LevelOrder === undefined && d.StartingKongs === undefined)) return null;
    const list = v => (Array.isArray(v) ? v.map(String) : String(v ?? "").split(",")).map(x => x.trim()).filter(Boolean);
    const pairs = v => list(v).map(x => x.split(":").map(y => y.trim()));
    const num = (v, def) => (Number.isFinite(Number(v)) && v !== null && v !== "" && v !== undefined ? Number(v) : def);
    const lower = v => list(v).map(x => x.toLowerCase());
    const perLevel = (v, map) => Object.fromEntries(pairs(v).filter(([l]) => LEVELS.includes(l)).map(([l, x]) => [l, map(x)]));
    const medal = perLevel(d.MedalCBRequirementLevel, Number);
    const version = String(d.Version || "0").split(".").map(Number);
    return {
      levelOrder: list(d.LevelOrder).map(n => LEVELS.indexOf(n)).filter(n => n >= 0),
      kongs: lower(d.StartingKongs),
      keys: list(d.StartingKeyList).map(k => "k" + (LEVELS.indexOf(k.replace(/Key$/, "")) + 1)).filter(k => k !== "k0"),
      water: String(d.GalleonWater || "lowered"),
      time: String(d.ForestTime || "dusk"),
      medalCB: LEVELS.slice(0, 7).map(l => medal[l] ?? num(d.MedalCBRequirement, 45)),
      blockers: list(d.BLockerValues).map(x => x.split(":").pop().trim().split(/\s+/)).map(([n, item]) => [Number(n) || 0, item]),
      removed: list(d.RemovedBarriers),
      fairies: num(d.FairyRequirement, 20), jetpac: num(d.JetpacReq, 15), pearls: num(d.MermaidPearls, 5),
      bossBananas: list(d.BossBananas).map(Number), bossMaps: list(d.BossMaps), bossKongs: lower(d.BossKongs),
      lankyKong: typeof d.LankyFreeingKong === "number" ? KONGS[d.LankyFreeingKong] : String(d.LankyFreeingKong || "any").toLowerCase(),
      helm: list(d.HelmOrder).map(Number),
      openLobbies: !!d.OpenLobbies,
      switches: Object.fromEntries(Object.entries(d.SwitchSanity || {}).map(([n, x]) => [n, `${x.kong} ${x.type}`])),
      slam: perLevel(d.SlamLevels, x => SLAM[x] || 0),
      crown: [String(d.CrownDoorItem || "Nothing"), num(d.CrownDoorItemCount, 0)],
      coin: [String(d.CoinDoorItem || "Nothing"), num(d.CoinDoorItemCount, 0)],
      logicType: String(d.LogicType || "glitchless"),
      tricks: list(d.TricksSelected), glitches: list(d.GlitchesSelected),
      keepers: !!d.Shopkeepers || list(d.ItemPool).includes("shopkeepers"),
      timeItems: list(d.ItemPool).includes("time_of_day"),
      cannonItem: version[0] >= 2,
      er: d.EntranceRando && typeof d.EntranceRando === "object" ? d.EntranceRando : {},
      decoupled: !!d.DecoupledLoadingZones,
      startRegion: d.StartingRegion?.region || null,
    };
  }

  const FIXED = {
    free_trade_items: true, auto_keys: true, fast_start_beginning_of_game: true, cannons_require_blast: true, kasplat_rando: false,
    crown_placement_rando: false, tns_location_rando: false, shuffle_shops: false, wrinkly_location_rando: false, perma_death: false,
    remove_wrinkly_puzzles: true, wipe_file_on_death: false, disable_tag_barrels: false, shuffle_loading_zones: "none", fungi_time_internal: "day",
    galleon_water_internal: "lowered", bonus_barrels: "shuffled", bananaport_rando: "off", damage_amount: "default",
    chunky_phase_slam_req_internal: "green", logic_type: "glitchless", helm_setting: "default", helm_phase_count: 5, diddy_freeing_kong: "any",
    lanky_freeing_kong: "any", tiny_freeing_kong: "any", chunky_freeing_kong: "any", open_lobbies: false, mermaid_gb_pearls: 5,
    crown_door_open: false, coin_door_open: false, helm_donkey: "donkey", helm_diddy: "diddy", helm_lanky: "lanky", helm_tiny: "tiny",
    helm_chunky: "chunky",
  };
  const SEEDED = {
    open_lobbies: () => seed.openLobbies, fungi_time_internal: () => seed.time, galleon_water_internal: () => seed.water,
    mermaid_gb_pearls: () => seed.pearls, lanky_freeing_kong: () => seed.lankyKong, logic_type: () => seed.logicType,
    helm_setting: () => "skip_start",   // Archipelago : toujours
  };
  HELM_SEQ.forEach((kong, i) => { SEEDED["helm_" + kong] = () => !seed.helm.length || seed.helm.includes(i); });
  const settings = new Proxy({}, {
    get(_, key) {
      if (key === "switchsanity") return name => {
        const s = seed?.switches[name] || VANILLA_SWITCHES[name];
        return s ? { kong: s.split(" ")[0], switch_type: s.split(" ")[1] } : null;
      };
      if (key === "medal_cb_req_level") return i => seed?.medalCB[i] ?? 45;
      if (key === "level_order") return n => n;
      if (key === "boss_bananas") return () => 0;
      if (key === "shuffled_location_types_contains") return type => type === "FungiTime" && !!seed?.timeItems;
      if (key.endsWith("_contains")) return no;
      return () => (seed && SEEDED[key] ? SEEDED[key]() : FIXED[key] ?? null);
    },
  });

  // ---------- Ce que le joueur a ----------
  const keepers = () => options.keepers || !!seed?.keepers;
  const state = {};
  KONGS.forEach(k => { state[k] = () => has(k); });
  Object.assign(state, {
    coconut: own("donkey", "coconut"), peanut: own("diddy", "peanuts"), grape: own("lanky", "grape"), feather: own("tiny", "feather"),
    pineapple: own("chunky", "pineapple"), bongos: own("donkey", "bongos"), guitar: own("diddy", "guitar"), trombone: own("lanky", "trombone"),
    saxophone: own("tiny", "sax"), triangle: own("chunky", "triangle"), blast: own("donkey", "blast"), strongKong: own("donkey", "strong"),
    grab: own("donkey", "grab"), charge: own("diddy", "charge"), jetpack: own("diddy", "rocket"), spring: own("diddy", "spring"),
    handstand: own("lanky", "orangstand"), balloon: own("lanky", "balloon"), sprint: own("lanky", "sprint"), mini: own("tiny", "mini"),
    twirl: own("tiny", "twirl"), monkeyport: own("tiny", "port"), hunkyChunky: own("chunky", "big"), punch: own("chunky", "punch"),
    gorillaGone: own("chunky", "gone"),
    vines: () => has("vine"), can_use_vines: () => has("vine"), swim: () => has("dive"), oranges: () => has("oranges"),
    barrels: () => has("barrel"), climbing: () => has("climb"), cannons: () => !seed?.cannonItem || has("cannons"),
    camera: () => has("camera"), shockwave: () => has("shockwave"), scope: () => has("sniper"), homing: () => has("homing"),
    nintendoCoin: () => has("nintendo"), rarewareCoin: () => has("rareware"),
    Slam: () => have("slam") >= 1, superSlam: () => have("slam") >= 2, superDuperSlam: () => have("slam") >= 3,
    JapesKey: () => has("k1"), AztecKey: () => has("k2"), FactoryKey: () => has("k3"), GalleonKey: () => has("k4"),
    ForestKey: () => has("k5"), CavesKey: () => has("k6"), CastleKey: () => has("k7"), HelmKey: () => has("k8"),
    Beans: () => have("bean"), Pearls: () => have("pearl"), Melons: () => 3,
    Blueprints: () => ["dkbp", "diddybp", "lankybp", "tinybp", "chunkybp"].reduce((n, c) => n + have(c), 0),
    kong: () => 0,
    snideAccess: () => !keepers() || has("snide"), crankyAccess: () => !keepers() || has("cranky"),
    candyAccess: () => !keepers() || has("candy"), funkyAccess: () => !keepers() || has("funky"),
    dayAccess: () => !seed?.timeItems || has("day"), nightAccess: () => !seed?.timeItems || has("night"), allTrainingChecks: yes,
    assumeAztecEntry: no, assumeKRoolAccess: no, assumeLevel4Entry: no, assumeLevel5Entry: no, assumeLevel7Entry: no,
    assumeLevel8Entry: no, assumeUpperIslesAccess: no,
  });
  // glitches et astuces : seulement si la seed les choisit
  const trick = name => () => !!seed && seed.logicType !== "glitchless" && seed.tricks.includes(name);
  const glitch = name => () => !!seed && seed.logicType === "glitch" && seed.glitches.includes(name);
  Object.assign(state, {
    monkey_maneuvers: trick("monkey_maneuvers"), hard_shooting: trick("hard_shooting"), advanced_grenading: trick("advanced_grenading"),
    slope_resets: trick("slope_resets"), phasewalk: glitch("phase_walking"), phaseswim: glitch("phase_swimming"), moonkicks: glitch("moonkicks"),
    ledgeclip: glitch("ledge_clips"), generalclips: glitch("general_clips"), lanky_blocker_skip: glitch("b_locker_skips"),
    dk_blocker_skip: glitch("b_locker_skips"), troff_skip: glitch("troff_n_scoff_skips"), spawn_snags: glitch("spawn_snags"),
    tbs: glitch("tag_barrel_storage"), swim_through_shores: glitch("swim_through_shores"), skew: glitch("skew"), moontail: glitch("moontail"),
    phasefall: glitch("phasefall"),
    adv_orange_usage: () => state.oranges() && state.advanced_grenading(),
    CanPhaseswim: () => state.phaseswim() && state.swim(),
    CanSTS: () => state.swim_through_shores() && state.swim(),
    CanMoonkick: () => state.moonkicks() && has("donkey"),
    CanMoontail: () => state.moontail() && has("diddy"),
    CanOStandTBSNoclip: () => state.tbs() && state.handstand(),
    CanPhase: () => state.phasewalk() || (state.phasefall() && has("chunky") && state.camera()),
    CanAccessRNDRoom: () => state.CanPhase() || state.generalclips() || state.CanOStandTBSNoclip(),
    CanSkew: (swim, japes = true, kong = "any") => (swim ? state.skew() && state.swim() && state.HasGun(kong) && state.CanPhaseswim()
      : state.skew() && state.oranges() && (!japes || state.event("JapesAccessToCannon"))),
    galleonGatesStayOpen: () => !!seed, cabinBarrelMoved: () => !!seed,
    checkBarrier: name => !!seed?.removed.includes(name), checkFastCheck: name => !!seed && AP_FAST.has(name),
  });
  ["isKrushaAdjacent", "IsLavaWater", "IsHardFallDamage", "HardBossesSettingEnabled", "WinConditionMet"]
    .forEach(n => { state[n] = no; });
  ["CanSurviveFallDamage", "CanBuy", "AnyKongCanBuy", "PurchaseShopItem", "HasAccess", "BlueprintAccess", "HintAccess",
    "HasEnoughRaceCoins", "HasFillRequirementsForLevel"].forEach(n => { state[n] = yes; });

  const owned = codes => codes.reduce((n, c) => n + have(c), 0);
  const BARRIER = {
    GoldenBanana: () => have("gb"), Blueprint: () => state.Blueprints(), Crown: () => have("crowns"), Pearl: () => have("pearl"),
    Bean: () => have("bean"), Fairy: () => have("fairies"), RainbowCoin: () => have("rainbow"), Medal: () => have("medals"),
    CompanyCoin: () => owned(["nintendo", "rareware"]), Key: () => [1, 2, 3, 4, 5, 6, 7, 8].filter(n => has("k" + n)).length,
    Kong: () => KONGS.filter(has).length,
    Move: () => owned(["grab", "blast", "strong", "charge", "spring", "rocket", "orangstand", "balloon", "sprint", "twirl", "port", "mini",
      "punch", "gone", "big", "coconut", "peanuts", "grape", "feather", "pineapple", "bongos", "guitar", "trombone", "sax", "triangle",
      "vine", "dive", "oranges", "barrel", "climb", "camera", "shockwave", "slam"]),
  };
  const enough = ([item, count]) => !BARRIER[item] || BARRIER[item]() >= count;
  Object.assign(state, {
    TimeAccess(_, time) {
      if (!seed) return true;
      const day = time !== "Night", night = time !== "Day";
      return (day && (seed.time === "day" || seed.time === "dusk" || (seed.timeItems && has("day"))))
        || (night && (seed.time === "night" || seed.time === "dusk" || (seed.timeItems && has("night"))));
    },
    CrownDoorOpened: () => !seed || enough(seed.crown),
    CoinDoorOpened: () => !seed || enough(seed.coin),
    IsLevelEnterable(level) {
      const i = LEVELS.indexOf(level), blocker = seed?.blockers[i];
      if (!blocker) return true;
      if (enough([blocker[1], blocker[0]])) return true;
      if (state.dk_blocker_skip() && has("donkey") && [1, 3, 4, 5, 6].includes(i)) return true;
      if (state.lanky_blocker_skip() && i !== 7 && has("lanky")) return true;
      if (state.lanky_blocker_skip() && i === 7 && state.generalclips() && (has("diddy") || has("tiny"))) return true;
      return state.lanky_blocker_skip() && has("chunky") && state.punch() && i !== 2 && i !== 7;
    },
    IsBossReachable(level) {
      const need = seed?.bossBananas[LEVELS.indexOf(level)];
      return !need || state.troff_skip() || KONGS.reduce((n, k) => n + state.cb(level, k), 0) >= need;
    },
  });

  const BOSS_MOVES = {
    JungleJapes: () => state.barrels(), AngryAztec: () => state.barrels(), FranticFactory: () => state.Slam(), GloomyGalleon: yes,
    FungiForest: () => state.hunkyChunky() && state.barrels(), CrystalCaves: () => state.barrels(), CreepyCastle: () => state.cannons(),
  };
  // combat de boss choisi par la seed (randomizer/Logic.py, IsBossBeatable)
  const FIGHT_MOVES = {
    JapesBoss: () => state.barrels(), AztecBoss: () => state.barrels(), CavesBoss: () => state.barrels(),
    FactoryBoss: kong => state.Slam() && (kong !== "tiny" || state.twirl()), GalleonBoss: yes,
    FungiBoss: () => state.hunkyChunky() && state.barrels(), CastleBoss: () => state.cannons(),
    KroolDonkeyPhase: () => state.blast() && state.climbing(), KroolDiddyPhase: () => state.jetpack() && state.peanut(),
    KroolLankyPhase: () => state.trombone() && state.barrels(), KroolTinyPhase: () => state.mini() && state.feather(),
    KroolChunkyPhase: () => state.punch() && state.Slam() && state.hunkyChunky() && state.gorillaGone(),
  };
  const ROOM = ["donkey", "diddy", "lanky", "tiny", "chunky"];
  const INSTRUMENT = { donkey: "bongos", diddy: "guitar", lanky: "trombone", tiny: "saxophone", chunky: "triangle" };
  Object.assign(state, {
    CanSlamSwitch(level, req = 1) { req = seed?.slam[level] || req; return req <= 0 || have("slam") >= req; },
    CanSlamChunkyPhaseSwitch: () => state.Slam(),
    HasKong: kong => (kong === "any" ? KONGS.some(has) : KONGS.includes(kong) && has(kong)),
    IsKong: kong => kong === "any" || state.HasKong(kong),
    HasGun(kong) {
      const gun = { donkey: "coconut", diddy: "peanut", lanky: "grape", tiny: "feather", chunky: "pineapple" };
      return kong === "any" ? KONGS.some(k => state[gun[k]]()) : !!gun[kong] && state[gun[kong]]();
    },
    HasInstrument: kong => (kong === "any" ? KONGS.some(k => state[INSTRUMENT[k]]()) : !!INSTRUMENT[kong] && state[INSTRUMENT[kong]]()),
    hasMoveSwitchsanity(name, current = true, level = "JungleJapes", slam = 0) {
      const data = settings.switchsanity(name);
      if (!data) return false;
      const { kong, switch_type: type } = data, ok = current ? state.IsKong(kong) : state.HasKong(kong);
      if (type === "PadMove") return ok && { donkey: state.blast, diddy: state.spring, lanky: state.balloon, tiny: state.monkeyport, chunky: state.gorillaGone }[kong]();
      if (type === "MiscActivator") return ok && (kong === "donkey" ? state.grab() : kong === "diddy" && state.charge());
      if (type === "GunSwitch") return kong === "any" ? state.HasGun("any") : ok && state.HasGun(kong);
      if (type === "InstrumentPad") return kong === "any" ? state.HasInstrument("any") : ok && state.HasInstrument(kong);
      if (type === "SlamSwitch") return ok && state.CanSlamSwitch(level, slam);
      if (type === "GunInstrumentCombo") return kong === "any" ? state.HasGun("any") && state.HasInstrument("any") : ok && state.HasGun(kong) && state.HasInstrument(kong);
      return kong === "diddy" ? ok && state.charge() : kong === "chunky" && ok && state.punch();
    },
    CanFreeDiddy: () => state.hasMoveSwitchsanity("JapesFreeKong"),
    CanOpenJapesGates: () => state.CanFreeDiddy(),
    CanFreeTiny: () => state.hasMoveSwitchsanity("AztecOKONGPuzzle"),
    CanLlamaSpit: () => state.HasInstrument(settings.lanky_freeing_kong()),
    CanFreeLanky: () => (state.swim() && state.hasMoveSwitchsanity("AztecLlamaPuzzle")) || state.CanPhase() || state.CanPhaseswim(),
    CanFreeChunky: () => state.hasMoveSwitchsanity("FactoryFreeKong", true, "FranticFactory", 1),
    canOpenLlamaTemple: () => (state.checkBarrier("aztec_llama_switches") || state.event("LlamaFreed"))
      && ["AztecLlamaCoconut", "AztecLlamaGrape", "AztecLlamaFeather"].some(s => state.hasMoveSwitchsanity(s)),
    canTravelToMechFish: () => state.swim(),
    CanOpenForestLobbyGoneDoor: () => state.CanPhase() || KONGS.every(k => state.HasGun(k)),
    CanGetOnCannonGamePlatform: () => state.event("WaterRaised") || (state.monkey_maneuvers() && (has("chunky") || has("lanky"))),
    canAccessHelm: () => state.snideAccess(),
    CanBeatLankyPhase: () => state.trombone() && state.barrels(),
    IsBossBeatable(level) {
      const i = LEVELS.indexOf(level), fight = FIGHT_MOVES[seed?.bossMaps[i]], kong = seed?.bossKongs[i];
      if (fight) return state.IsKong(kong || "any") && fight(kong);
      return !BOSS_MOVES[level] || BOSS_MOVES[level]();
    },
    IsKLumsyFree: () => state.event("KLumsyTalkedTo"),
    isPriorHelmComplete(kong) {
      const order = seed?.helm.length ? seed.helm : [0, 1, 2, 3, 4], slot = order.indexOf(HELM_SEQ.indexOf(kong));
      if (slot <= 0 || state.event("HelmFinished")) return true;
      const prior = HELM_SEQ[order[slot - 1]];
      return state.event("Helm" + prior[0].toUpperCase() + prior.slice(1) + "Done");
    },
    CanGetRarewareCoin: () => have("medals") >= (seed?.jetpac ?? 15),
    CanGetRarewareGB: () => have("fairies") >= (seed?.fairies ?? 20),
    CanGetBlueprintReward: value => state.Blueprints() >= (Number(value) || 0),
    CanAccessKRool: () => [1, 2, 3, 4, 5, 6, 7, 8].every(n => has("k" + n)),
    GetCoins: () => 999,
  });
  // tonneaux bonus du Helm : il faut pouvoir entrer dans la salle du Kong
  ROOM.forEach(kong => {
    const name = "Helm" + kong[0].toUpperCase() + kong.slice(1);
    const barrel = () => state.HasKong(kong) && state.HasInstrument(kong) && state.isPriorHelmComplete(kong)
      && state.event(kong === "diddy" ? "HelmDoorsOpened" : "HelmGatesPunched") && state.barrels();
    state[name + "1"] = barrel; state[name + "2"] = barrel;
  });

  // ---------- Parcours des régions ----------
  const rules = window.DK64_RULES(state, settings);
  const DEFAULT_SPAWN = {
    DKIsles: "IslesMain", JungleJapes: "JungleJapesEntryHandler", AngryAztec: "AngryAztecEntryHandler",
    FranticFactory: "FranticFactoryEntryHandler", GloomyGalleon: "GloomyGalleonEntryHandler", FungiForest: "FungiForestEntryHandler",
    CrystalCaves: "CrystalCavesEntryHandler", CreepyCastle: "CreepyCastleEntryHandler", HideoutHelm: "HideoutHelmEntry",
  };
  let reach = new Set(), events = new Set();
  const test = rule => { try { return !!rule(); } catch { return false; } };
  state.event = name => events.has(name);
  state.cb = (level, kong) => {
    if (kong !== "any" && !state.HasKong(kong)) return 0;
    let total = 0;
    for (const [region, list] of Object.entries(rules.collectibles[level] || {})) {
      if (!reach.has(region)) continue;
      for (const c of Object.values(list)) {
        const weight = { banana: 1, bunch: 5, balloon: 10 }[c.kind];
        if (c.kong === kong && weight && test(c.logic) && (c.kind !== "balloon" || state.HasGun(kong))) total += c.amount * weight;
      }
    }
    return total;
  };
  function accessible(name) {
    if (name.startsWith("RainbowCoin_") && !state.shockwave()) return false;
    return (rules.locations[name] || []).some(c => reach.has(c.region) && test(c.logic));
  }
  state.special_loc = accessible;

  const ENTER = ["Japes", "Aztec", "Factory", "Galleon", "Forest", "Caves", "Castle", "Helm"].map(l => `IslesMainTo${l}Lobby`);
  const LEAVE = ["Japes", "Aztec", "Factory", "Galleon", "Forest", "Caves", "Castle", "Helm"].map(l => `Isles${l}LobbyToMain`);
  const vanilla = {};               // sortie de la carte DK Isles -> région d'origine
  for (const region of Object.values(rules.regions))
    for (const x of Object.values(region.exits || {})) if (x.exitShuffleId && !x.isGlitchTransition) vanilla[x.exitShuffleId] ??= x.dest;
  // comme archipelago/Regions.py : niveaux mélangés (portes des halls) ou chaque zone de chargement
  function destinations() {
    const er = window.DK64_MAP_DATA.er || {}, to = {};
    if (!seed) return x => x.dest;
    if (Object.keys(seed.er).length) {
      const byName = Object.fromEntries(Object.values(er).map(e => [e[0], e]));
      return x => {
        if (!x.exitShuffleId) return x.dest;
        if (x.isGlitchTransition) return null;
        const target = byName[seed.er[er[x.exitShuffleId]?.[0]]];
        return target ? target[seed.decoupled ? 2 : 1] : x.dest;
      };
    }
    seed.levelOrder.forEach((level, i) => {
      to[ENTER[i]] = vanilla[ENTER[level]];
      to[LEAVE[level]] = vanilla[LEAVE[i]];
    });
    return x => to[x.exitShuffleId] ?? x.dest;
  }

  function solve(count, opts = {}) {
    seed = opts.seed || null;
    have = !seed ? count : code => (seed.kongs.includes(code) || seed.keys.includes(code) ? Math.max(1, count(code)) : count(code));
    options = opts;
    reach = new Set(["GameStart"]); events = new Set();
    const lead = destinations(), start = seed?.startRegion;
    for (let changed = true, pass = 0; changed && pass < 200; pass++) {
      changed = false;
      const add = (set, value) => { if (value && !set.has(value)) { set.add(value); changed = true; } };
      for (const name of reach) {          // les régions ajoutées pendant la boucle sont parcourues aussi
        const region = rules.regions[name];
        if (!region) continue;
        for (const e of Object.values(region.events || {})) if (!events.has(e.id) && test(e.logic)) add(events, e.id);
        if (name === "GameStart" && start && rules.regions[start]) add(reach, start);   // départ au hasard
        else for (const x of Object.values(region.exits || {})) {
          const dest = lead(x);
          if (dest && !reach.has(dest) && test(x.logic)) add(reach, dest);
        }
        if (region.deathwarp === -1) { if (DEFAULT_SPAWN[region.level]) add(reach, DEFAULT_SPAWN[region.level]); }
        else if (typeof region.deathwarp === "string") add(reach, region.deathwarp);
      }
    }
    return { accessible, reach, events, bananas: state.cb };
  }
  window.DK64_LOGIC = { solve, readSeed };
})();
