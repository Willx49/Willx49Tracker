// Logique du paquet PopTracker « Oracle of Seasons Tracker » (OmegaZeron), traduite du Lua en JavaScript.
const OOSRLOGIC = (G, R) => {
// scripts/logic/definition_helper.lua
(function () {
G.HeartContainer = "heart_container";
G.WoodSword = "sword";
G.NobleSword = "sword2";
G.BiggoronSword = "biggoron_sword";
G.FoolsOre = "foolsore";
G.Shield = "shield";
G.Bombs = "bombs";
G.Bombs20 = "bombs20";
G.Bombs50 = "bombs50";
G.Bombs99 = "bombs99";
G.Feather = "feather";
G.Cape = "cape";
G.Bracelet = "bracelet";
G.Boomerang = "boomerang";
G.MagicBoomerang = "boomerang2";
G.Slingshot = "slingshot1";
G.HyperSlingshot = "slingshot2";
G.MagnetGlove = "magnet";
G.Shovel = "shovel";
G.AnyFlute = "flute_generic";
G.RickyFlute = "ricky";
G.DimitriFlute = "dimitri";
G.MooshFlute = "moosh";
G.Satchel = "satchel";
G.UpgradedSatchel = "satchel2";
G.MaxSatchel = "satchel3";
G.EmberSeeds = "emberseeds";
G.ScentSeeds = "scentseeds";
G.PegasusSeeds = "pegasusseeds";
G.GaleSeeds = "galeseeds";
G.MysterySeeds = "mysteryseeds";
G.Flippers = "flippers";
G.RustyBell = "rustybell";
G.PolishedBell = "polishedbell";
G.Spring = "spring";
G.Summer = "summer";
G.Autumn = "fall";
G.Winter = "winter";
G.UnknownSeason = "unknown";
G.Companion = "companion";
G.NatzuIsRicky = "natzu_ricky";
G.NatzuIsDimitri = "natzu_dimitri";
G.NatzuIsMoosh = "natzu_moosh";
G.RickyGloves = "rickygloves";
G.RupeeCount = "rupees";
G.OreChunkCount = "orechunks";
G.GoldenDarknut = "golden_darknut";
G.GoldenOctorok = "golden_octorok";
G.GoldenMoblin = "golden_moblin";
G.GoldenLynel = "golden_lynel";
G.GoldenBeasts = "beasts";
G.GnarledKey = "gnarledkey";
G.FloodgateKey = "floodkey";
G.DragonKey = "dragonkey";
G.MembersCard = "memberscard";
G.MastersPlaque = "plaque";
G.SpringBanana = "banana";
G.RoundJewel = "roundjewel";
G.SquareJewel = "squarejewel";
G.PyramidJewel = "pyramidjewel";
G.XJewel = "xjewel";
G.Jewels = "jewels";
G.StarOre = "starore";
G.Ribbon = "ribbon";
G.BombFlower = "bombflower";
G.GashaSeeds = "gashaseeds";
G.BlueOre = "blueore";
G.RedOre = "redore";
G.RedOre = "redore";
G.HardOre = "hardore";
G.Cuccodex = "cuccodex";
G.LonLonEgg = "lonlonegg";
G.GhastlyDoll = "ghastlydoll";
G.IronPot = "ironpot";
G.LavaSoup = "lavasoup";
G.GoronVase = "goronvase";
G.Fish = "fish";
G.Megaphone = "megaphone";
G.Mushroom = "mushroom";
G.WoodenBird = "woodenbird";
G.EngineGrease = "enginegrease";
G.Phonograph = "phonograph";
G.FistRing = "ring_fist";
G.ExpertsRing = "ring_expert";
G.EnergyRing = "ring_energy";
G.SwimmersRing = "ring_swimmer";
G.HeartRing1 = "ring_heart";
G.HeartRing2 = "ring_heart2";
G.TossRing = "ring_toss";
G.RocsRing = "ring_rocs";
G.CaneOfSomaria = "somaria";
G.SeedShooter = "shooter";
G.SwitchHook = "hook";
G.LongHook = "hook2";
G.Bombchus = "bombchus";
G.Bombchus20 = "bombchus20";
G.Bombchus50 = "bombchus50";
G.D0SmallKey = "d0sk";
G.D0MasterKey = "d0_master_key";
G.LCSmallKey = "lcsk";
G.LCMasterKey = "lc_master_key";
G.D1SmallKey = "d1sk";
G.D1MasterKey = "d1_master_key";
G.D1BossKey = "d1bk";
G.D1Essence = "d1";
G.D2SmallKey = "d2sk";
G.D2MasterKey = "d2_master_key";
G.D2BossKey = "d2bk";
G.D2Essence = "d2";
G.D3SmallKey = "d3sk";
G.D3MasterKey = "d3_master_key";
G.D3BossKey = "d3bk";
G.D3Essence = "d3";
G.D4SmallKey = "d4sk";
G.D4MasterKey = "d4_master_key";
G.D4BossKey = "d4bk";
G.D4Essence = "d4";
G.D5SmallKey = "d5sk";
G.D5MasterKey = "d5_master_key";
G.D5BossKey = "d5bk";
G.D5Essence = "d5";
G.D6SmallKey = "d6sk";
G.D6MasterKey = "d6_master_key";
G.D6BossKey = "d6bk";
G.D6Essence = "d6";
G.D7SmallKey = "d7sk";
G.D7MasterKey = "d7_master_key";
G.D7BossKey = "d7bk";
G.D7Essence = "d7";
G.D8SmallKey = "d8sk";
G.D8MasterKey = "d8_master_key";
G.D8BossKey = "d8bk";
G.D8Essence = "d8";
G.Essences = "essences";
G.D0KeyDoor = "D0KeyDoor";
G.D1KeyEntrance = "D1KeyEntrance";
G.D1KeyMiniboss = "D1KeyMiniboss";
G.D2KeyHardhats = "D2KeyHardhats";
G.D2KeyMiniboss = "D2KeyMiniboss";
G.D2KeySpinner = "D2KeySpinner";
G.D3KeyMimics = "D3KeyMimics";
G.D3KeyMiniboss = "D3KeyMiniboss";
G.D4KeyEntrance = "D4KeyEntrance";
G.D4KeyMinecartBlock = "D4KeyMinecartBlock";
G.D4KeyCrumbleFloor = "D4KeyCrumbleFloor";
G.D4KeyPoolBlock = "D4KeyPoolBlock";
G.D4KeyBossBlock = "D4KeyBossBlock";
G.D5KeyGlovesDoor = "D5KeyGlovesDoor";
G.D5KeyMiniboss = "D5KeyMiniboss";
G.D5KeyFireWall = "D5KeyFireWall";
G.D5KeyBasement = "D5KeyBasement";
G.D5KeyBossBlock = "D5KeyBossBlock";
G.D6KeyEntranceBlock = "D6KeyEntranceBlock";
G.D6KeyRightPath = "D6KeyRightPath";
G.D6KeyMiniboss = "D6KeyMiniboss";
G.D7KeyEntrance = "D7KeyEntrance";
G.D7KeyTrampoline = "D7KeyTrampoline";
G.D7KeyPoe2 = "D7KeyPoe2";
G.D7KeyFlyingTile = "D7KeyFlyingTile";
G.D7KeyBluePuzzle = "D7KeyBluePuzzle";
G.D8KeyEntranceBlock = "D8KeyEntranceBlock";
G.D8KeySpinner = "D8KeySpinner";
G.D8KeyMiniboss = "D8KeyMiniboss";
G.D8KeyIceCrystals = "D8KeyIceCrystals";
G.D8KeyLavaHole = "D8KeyLavaHole";
G.D8KeyBeamos = "D8KeyBeamos";
G.D8KeyBossBlock = "D8KeyBossBlock";
G.LCKeyF2Door = "LCKeyF2Door";
G.LCKeyF3Block = "LCKeyF3Block";
G.LCKeyF3Door = "LCKeyF3Door";
G.LCKeyBoomerangMaze = "LCKeyBoomerangMaze";
G.LCKeyFinalChallenge = "LCKeyFinalChallenge";
G.EventSnakeRupees = "event_snake_rupee";
G.EventAncientRupees = "event_ancient_rupee";
G.EventHoronOldMan = "event_horon_oldman";
G.EventNorthHoronOldMan = "event_northhoron_oldman";
G.EventNorthHolPlainOldMan = "event_northholplain_oldman";
G.EventSouthHolPlainOldMan = "event_southholplain_oldman";
G.EventGoronOldMan = "event_goron_oldman";
G.EventCoastOldMan = "event_coast_oldman";
G.EventSuburbsOldMan = "event_suburbs_oldman";
G.EventTarmOldMan = "event_tarm_oldman";
G.EventFireworks = "event_fireworks";
G.Casual = "casual";
G.Medium = "medium";
G.Hard = "hard";
G.Hell = "hell";
G.ShuffleDungeonOn = "shuffledungeonon";
G.ShuffleDungeonOff = "shuffledungeonoff";
G.ShuffleBossOn = "shufflebosson";
G.ShuffleBossOff = "shufflebossoff";
G.KeyTypeVanilla = "key_type_vanilla";
G.KeyTypeUnlock = "key_type_unlock";
G.KeyTypeMasterSmall = "key_type_small";
G.KeyTypeMasterBoth = "key_type_both";
G.D0AltVanilla = "d0_alt_entrance_vanilla";
G.D0AltRemoved = "d0_alt_entrance_removed";
G.LinkedCaveEnabled = "linked_cave_on";
G.LinkedCaveDesert = "linked_cave_desert";
G.LinkedCaveHero = "linked_cave_hero";
G.LCAltVanilla = "lc_alt_entrance_vanilla";
G.LCAltRemoved = "lc_alt_entrance_removed";
G.D2AltVanilla = "d2_alt_entrance_vanilla";
G.D2AltRemoved = "d2_alt_entrance_removed";
G.ShufflePortalsOff = "portalshuffleoff";
G.ShufflePortalsOutward = "portalshuffleoutward";
G.ShufflePortalsOn = "portalshuffleon";
G.ShuffleFreestanding = "shuffle_freestanding";
G.ShuffleFreestandingOff = "freestanding_off";
G.ShuffleFreestandingOn = "freestanding_shuffled";
G.IncludeTradeSetting = "include_trade";
G.IncludeTradeOff = "trade_sequence_vanilla";
G.IncludeTradeOn = "trade_sequence_shuffled";
G.GashaSetting = "deterministic_gasha_locations";
G.TarmGateSetting = "tarm_gate_required_jewels";
G.GoldenBeastsSetting = "golden_beasts_requirement";
G.OnoxGoal = "onox_goal";
G.GanonGoal = "ganon_goal";
G.LostWoodsShuffled = "lost_woods_randomized";
G.LostWoodsVanilla = "lost_woods_vanilla";
G.PedestalShuffled = "pedestal_randomized";
G.PedestalVanilla = "pedestal_vanilla";
G.SignGuyNone = "sign_0";
G.SignGuyOnePlus = "sign_1";
G.ShuffleGoldOresVanilla = "gold_ores_vanilla";
G.ShuffleGoldOresShuffled = "gold_ores_shuffled";
G.StartImpa = "start_impa";
G.StartSunken = "start_sunken";
G.StartTemple = "start_temple";
G.StartDesert = "start_desert";
G.StartTarm = "start_tarm";
G.VersionMismatch = "version_mismatch";
G.UpdateItem = "update_item";
G.LocationRefresh = "location_refresh";
G.ManualStorageCode = "manual_location_storage";
G.ProgItem = "progitem";
G.HoronShopPrice = "horonShop";
G.AdvanceShopPrice = "advanceShop";
G.MemberShopPrice = "memberShop";
G.SyrupShopPrice = "syrupShop";
G.SpoolSwampScrubPrice = "spoolSwampScrub";
G.SamasaCaveScrubPrice = "samasaCaveScrub";
G.D2ScrubPrice = "d2Scrub";
G.D4ScrubPrice = "d4Scrub";
G.SubrosianMarketPrice = "subrosianMarket";
G.OldManHoron = "old man in horon";
G.OldManD1 = "old man near d1";
G.OldManHolly = "old man near holly's house";
G.OldManBlaino = "old man near blaino";
G.OldManRuul = "old man near mrs. ruul";
G.OldManGoron = "old man in goron mountain";
G.OldManD6 = "old man near d6";
G.OldManWestCoast = "old man near western coast house";
G.HoronChaoticSeasons = "horon_seasons_chaotic";
G.HoronVillageSeason = "horon_village_season";
G.HoronVillageSeasonHidden = "horon_village_season_hidden";
G.HoronVillageSpring = "horonvillage_spring";
G.HoronVillageSummer = "horonvillage_summer";
G.HoronVillageAutumn = "horonvillage_fall";
G.HoronVillageWinter = "horonvillage_winter";
G.WesternCoastSeason = "coast_season";
G.WesternCoastSeasonHidden = "coast_season_hidden";
G.WesternCoastSpring = "coast_spring";
G.WesternCoastSummer = "coast_summer";
G.WesternCoastAutumn = "coast_fall";
G.WesternCoastWinter = "coast_winter";
G.NorthHoronSeason = "north_horon_season";
G.NorthHoronSeasonHidden = "north_horon_season_hidden";
G.NorthHoronSpring = "north_spring";
G.NorthHoronSummer = "north_summer";
G.NorthHoronAutumn = "north_fall";
G.NorthHoronWinter = "north_winter";
G.EasternSuburbsSeason = "suburbs_season";
G.EasternSuburbsSeasonHidden = "suburbs_season_hidden";
G.EasternSuburbsSpring = "suburbs_spring";
G.EasternSuburbsSummer = "suburbs_summer";
G.EasternSuburbsAutumn = "suburbs_fall";
G.EasternSuburbsWinter = "suburbs_winter";
G.WoodsOfWinterSeason = "wow_season";
G.WoodsOfWinterSeasonHidden = "wow_season_hidden";
G.WoodsOfWinterSpring = "wow_spring";
G.WoodsOfWinterSummer = "wow_summer";
G.WoodsOfWinterAutumn = "wow_fall";
G.WoodsOfWinterWinter = "wow_winter";
G.HolodrumPlainSeason = "plain_season";
G.HolodrumPlainSeasonHidden = "plain_season_hidden";
G.HolodrumPlainSpring = "plain_spring";
G.HolodrumPlainSummer = "plain_summer";
G.HolodrumPlainAutumn = "plain_fall";
G.HolodrumPlainWinter = "plain_winter";
G.SpoolSwampSeason = "swamp_season";
G.SpoolSwampSeasonHidden = "swamp_season_hidden";
G.SpoolSwampSpring = "swamp_spring";
G.SpoolSwampSummer = "swamp_summer";
G.SpoolSwampAutumn = "swamp_fall";
G.SpoolSwampWinter = "swamp_winter";
G.SunkenCitySeason = "sunken_season";
G.SunkenCitySeasonHidden = "sunken_season_hidden";
G.SunkenCitySpring = "sunken_spring";
G.SunkenCitySummer = "sunken_summer";
G.SunkenCityAutumn = "sunken_fall";
G.SunkenCityWinter = "sunken_winter";
G.TarmRuinsSeason = "tarm_ruins_season";
G.TarmRuinsSeasonHidden = "tarm_ruins_season_hidden";
G.TarmRuinsSpring = "tarm_ruins_spring";
G.TarmRuinsSummer = "tarm_ruins_summer";
G.TarmRuinsAutumn = "tarm_ruins_fall";
G.TarmRuinsWinter = "tarm_ruins_winter";
G.LostWoodsSeason = "lost_woods_season";
G.LostWoodsSeasonHidden = "lost_woods_season_hidden";
G.LostWoodsSpring = "lost_woods_spring";
G.LostWoodsSummer = "lost_woods_summer";
G.LostWoodsAutumn = "lost_woods_fall";
G.LostWoodsWinter = "lost_woods_winter";
G.TempleRemainsSeason = "remains_season";
G.TempleRemainsSeasonHidden = "remains_season_hidden";
G.TempleRemainsSpring = "temple_spring";
G.TempleRemainsSummer = "temple_summer";
G.TempleRemainsAutumn = "temple_fall";
G.TempleRemainsWinter = "temple_winter";
G.D0EntranceSelector = "d0_ent_selector";
G.D0EntranceSelectorHidden = "d0_ent_selector_hidden";
G.D0LeadsToD0 = "d0_d0";
G.LCLeadsToD0 = "lc_d0";
G.D1LeadsToD0 = "d1_d0";
G.D2LeadsToD0 = "d2_d0";
G.D3LeadsToD0 = "d3_d0";
G.D4LeadsToD0 = "d4_d0";
G.D5LeadsToD0 = "d5_d0";
G.D6LeadsToD0 = "d6_d0";
G.D7LeadsToD0 = "d7_d0";
G.D8LeadsToD0 = "d8_d0";
G.LCEntranceSelector = "lc_ent_selector";
G.LCEntranceSelectorHidden = "lc_ent_selector_hidden";
G.D0LeadsToLC = "d0_lc";
G.LCLeadsToLC = "lc_lc";
G.D1LeadsToLC = "d1_lc";
G.D2LeadsToLC = "d2_lc";
G.D3LeadsToLC = "d3_lc";
G.D4LeadsToLC = "d4_lc";
G.D5LeadsToLC = "d5_lc";
G.D6LeadsToLC = "d6_lc";
G.D7LeadsToLC = "d7_lc";
G.D8LeadsToLC = "d8_lc";
G.D1EntranceSelector = "d1_ent_selector";
G.D1EntranceSelectorHidden = "d1_ent_selector_hidden";
G.D0LeadsToD1 = "d0_d1";
G.LCLeadsToD1 = "lc_d1";
G.D1LeadsToD1 = "d1_d1";
G.D2LeadsToD1 = "d2_d1";
G.D3LeadsToD1 = "d3_d1";
G.D4LeadsToD1 = "d4_d1";
G.D5LeadsToD1 = "d5_d1";
G.D6LeadsToD1 = "d6_d1";
G.D7LeadsToD1 = "d7_d1";
G.D8LeadsToD1 = "d8_d1";
G.D2EntranceSelector = "d2_ent_selector";
G.D2EntranceSelectorHidden = "d2_ent_selector_hidden";
G.D0LeadsToD2 = "d0_d2";
G.LCLeadsToD2 = "lc_d2";
G.D1LeadsToD2 = "d1_d2";
G.D2LeadsToD2 = "d2_d2";
G.D3LeadsToD2 = "d3_d2";
G.D4LeadsToD2 = "d4_d2";
G.D5LeadsToD2 = "d5_d2";
G.D6LeadsToD2 = "d6_d2";
G.D7LeadsToD2 = "d7_d2";
G.D8LeadsToD2 = "d8_d2";
G.D3EntranceSelector = "d3_ent_selector";
G.D3EntranceSelectorHidden = "d3_ent_selector_hidden";
G.D0LeadsToD3 = "d0_d3";
G.LCLeadsToD3 = "lc_d3";
G.D1LeadsToD3 = "d1_d3";
G.D2LeadsToD3 = "d2_d3";
G.D3LeadsToD3 = "d3_d3";
G.D4LeadsToD3 = "d4_d3";
G.D5LeadsToD3 = "d5_d3";
G.D6LeadsToD3 = "d6_d3";
G.D7LeadsToD3 = "d7_d3";
G.D8LeadsToD3 = "d8_d3";
G.D4EntranceSelector = "d4_ent_selector";
G.D4EntranceSelectorHidden = "d4_ent_selector_hidden";
G.D0LeadsToD4 = "d0_d4";
G.LCLeadsToD4 = "lc_d4";
G.D1LeadsToD4 = "d1_d4";
G.D2LeadsToD4 = "d2_d4";
G.D3LeadsToD4 = "d3_d4";
G.D4LeadsToD4 = "d4_d4";
G.D5LeadsToD4 = "d5_d4";
G.D6LeadsToD4 = "d6_d4";
G.D7LeadsToD4 = "d7_d4";
G.D8LeadsToD4 = "d8_d4";
G.D5EntranceSelector = "d5_ent_selector";
G.D5EntranceSelectorHidden = "d5_ent_selector_hidden";
G.D0LeadsToD5 = "d0_d5";
G.LCLeadsToD5 = "lc_d5";
G.D1LeadsToD5 = "d1_d5";
G.D2LeadsToD5 = "d2_d5";
G.D3LeadsToD5 = "d3_d5";
G.D4LeadsToD5 = "d4_d5";
G.D5LeadsToD5 = "d5_d5";
G.D6LeadsToD5 = "d6_d5";
G.D7LeadsToD5 = "d7_d5";
G.D8LeadsToD5 = "d8_d5";
G.D6EntranceSelector = "d6_ent_selector";
G.D6EntranceSelectorHidden = "d6_ent_selector_hidden";
G.D0LeadsToD6 = "d0_d6";
G.LCLeadsToD6 = "lc_d6";
G.D1LeadsToD6 = "d1_d6";
G.D2LeadsToD6 = "d2_d6";
G.D3LeadsToD6 = "d3_d6";
G.D4LeadsToD6 = "d4_d6";
G.D5LeadsToD6 = "d5_d6";
G.D6LeadsToD6 = "d6_d6";
G.D7LeadsToD6 = "d7_d6";
G.D8LeadsToD6 = "d8_d6";
G.D7EntranceSelector = "d7_ent_selector";
G.D7EntranceSelectorHidden = "d7_ent_selector_hidden";
G.D0LeadsToD7 = "d0_d7";
G.LCLeadsToD7 = "lc_d7";
G.D1LeadsToD7 = "d1_d7";
G.D2LeadsToD7 = "d2_d7";
G.D3LeadsToD7 = "d3_d7";
G.D4LeadsToD7 = "d4_d7";
G.D5LeadsToD7 = "d5_d7";
G.D6LeadsToD7 = "d6_d7";
G.D7LeadsToD7 = "d7_d7";
G.D8LeadsToD7 = "d8_d7";
G.D8EntranceSelector = "d8_ent_selector";
G.D8EntranceSelectorHidden = "d8_ent_selector_hidden";
G.D0LeadsToD8 = "d0_d8";
G.LCLeadsToD8 = "lc_d8";
G.D1LeadsToD8 = "d1_d8";
G.D2LeadsToD8 = "d2_d8";
G.D3LeadsToD8 = "d3_d8";
G.D4LeadsToD8 = "d4_d8";
G.D5LeadsToD8 = "d5_d8";
G.D6LeadsToD8 = "d6_d8";
G.D7LeadsToD8 = "d7_d8";
G.D8LeadsToD8 = "d8_d8";
G.EasternSuburbsPortalSelector = "suburbs_portal_selector";
G.EasternSuburbsPortalSelectorHidden = "suburbs_portal_selector_hidden";
G.SuburbsLeadsToMountain = "suburbs_mountain";
G.SuburbsLeadsToMarket = "suburbs_market";
G.SuburbsLeadsToFurnace = "suburbs_furnace";
G.SuburbsLeadsToVillage = "suburbs_village";
G.SuburbsLeadsToPirates = "suburbs_pirates";
G.SuburbsLeadsToVolcano = "suburbs_volcano";
G.SuburbsLeadsToD8 = "suburbs_d8";
G.SuburbsLeadsToSwamp = "suburbs_swamp";
G.SuburbsLeadsToLake = "suburbs_lake";
G.SuburbsLeadsToCucco = "suburbs_mtcucco";
G.SuburbsLeadsToHoron = "suburbs_horon";
G.SuburbsLeadsToRemains = "suburbs_remains";
G.SuburbsLeadsToUpperRemains = "suburbs_upremains";
G.SpoolSwampPortalSelector = "swamp_portal_selector";
G.SpoolSwampPortalSelectorHidden = "swamp_portal_selector_hidden";
G.SwampLeadsToMountain = "swamp_mountain";
G.SwampLeadsToMarket = "swamp_market";
G.SwampLeadsToFurnace = "swamp_furnace";
G.SwampLeadsToVillage = "swamp_village";
G.SwampLeadsToPirates = "swamp_pirates";
G.SwampLeadsToVolcano = "swamp_volcano";
G.SwampLeadsToD8 = "swamp_d8";
G.SwampLeadsToSuburbs = "swamp_suburbs";
G.SwampLeadsToLake = "swamp_lake";
G.SwampLeadsToCucco = "swamp_mtcucco";
G.SwampLeadsToHoron = "swamp_horon";
G.SwampLeadsToRemains = "swamp_remains";
G.SwampLeadsToUpperRemains = "swamp_upremains";
G.EyeglassLakePortalSelector = "lake_portal_selector";
G.EyeglassLakePortalSelectorHidden = "lake_portal_selector_hidden";
G.LakeLeadsToMountain = "lake_mountain";
G.LakeLeadsToMarket = "lake_market";
G.LakeLeadsToFurnace = "lake_furnace";
G.LakeLeadsToVillage = "lake_village";
G.LakeLeadsToPirates = "lake_pirates";
G.LakeLeadsToVolcano = "lake_volcano";
G.LakeLeadsToD8 = "lake_d8";
G.LakeLeadsToSuburbs = "lake_suburbs";
G.LakeLeadsToSwamp = "lake_swamp";
G.LakeLeadsToCucco = "lake_mtcucco";
G.LakeLeadsToHoron = "lake_horon";
G.LakeLeadsToRemains = "lake_remains";
G.LakeLeadsToUpperRemains = "lake_upremains";
G.MtCuccoPortalSelector = "mtcucco_portal_selector";
G.MtCuccoPortalSelectorHidden = "mtcucco_portal_selector_hidden";
G.CuccoLeadsToMountain = "mtcucco_mountain";
G.CuccoLeadsToMarket = "mtcucco_market";
G.CuccoLeadsToFurnace = "mtcucco_furnace";
G.CuccoLeadsToVillage = "mtcucco_village";
G.CuccoLeadsToPirates = "mtcucco_pirates";
G.CuccoLeadsToVolcano = "mtcucco_volcano";
G.CuccoLeadsToD8 = "mtcucco_d8";
G.CuccoLeadsToSuburbs = "mtcucco_suburbs";
G.CuccoLeadsToSwamp = "mtcucco_swamp";
G.CuccoLeadsToLake = "mtcucco_lake";
G.CuccoLeadsToHoron = "mtcucco_horon";
G.CuccoLeadsToRemains = "mtcucco_remains";
G.CuccoLeadsToUpperRemains = "mtcucco_upremains";
G.HoronVillagePortalSelector = "horon_portal_selector";
G.HoronVillagePortalSelectorHidden = "horon_portal_selector_hidden";
G.HoronLeadsToMountain = "horon_mountain";
G.HoronLeadsToMarket = "horon_market";
G.HoronLeadsToFurnace = "horon_furnace";
G.HoronLeadsToVillage = "horon_village";
G.HoronLeadsToPirates = "horon_pirates";
G.HoronLeadsToVolcano = "horon_volcano";
G.HoronLeadsToD8 = "horon_d8";
G.HoronLeadsToSuburbs = "horon_suburbs";
G.HoronLeadsToSwamp = "horon_swamp";
G.HoronLeadsToLake = "horon_lake";
G.HoronLeadsToCucco = "horon_mtcucco";
G.HoronLeadsToRemains = "horon_remains";
G.HoronLeadsToUpperRemains = "horon_upremains";
G.LowerRemainsPortalSelector = "remains_portal_selector";
G.LowerRemainsPortalSelectorHidden = "remains_portal_selector_hidden";
G.RemainsLeadsToMountain = "remains_mountain";
G.RemainsLeadsToMarket = "remains_market";
G.RemainsLeadsToFurnace = "remains_furnace";
G.RemainsLeadsToVillage = "remains_village";
G.RemainsLeadsToPirates = "remains_pirates";
G.RemainsLeadsToVolcano = "remains_volcano";
G.RemainsLeadsToD8 = "remains_d8";
G.RemainsLeadsToSuburbs = "remains_suburbs";
G.RemainsLeadsToSwamp = "remains_swamp";
G.RemainsLeadsToLake = "remains_lake";
G.RemainsLeadsToCucco = "remains_mtcucco";
G.RemainsLeadsToHoron = "remains_horon";
G.RemainsLeadsToUpperRemains = "remains_upremains";
G.UpperRemainsPortalSelector = "upremains_portal_selector";
G.UpperRemainsPortalSelectorHidden = "upremains_portal_selector_hidden";
G.UpperRemainsLeadsToMountain = "upremains_mountain";
G.UpperRemainsLeadsToMarket = "upremains_market";
G.UpperRemainsLeadsToFurnace = "upremains_furnace";
G.UpperRemainsLeadsToVillage = "upremains_village";
G.UpperRemainsLeadsToPirates = "upremains_pirates";
G.UpperRemainsLeadsToVolcano = "upremains_volcano";
G.UpperRemainsLeadsToD8 = "upremains_d8";
G.UpperRemainsLeadsToSuburbs = "upremains_suburbs";
G.UpperRemainsLeadsToSwamp = "upremains_swamp";
G.UpperRemainsLeadsToLake = "upremains_lake";
G.UpperRemainsLeadsToCucco = "upremains_mtcucco";
G.UpperRemainsLeadsToHoron = "upremains_horon";
G.UpperRemainsLeadsToRemains = "upremains_remains";
G.MountainPortalSelector = "mountain_portal_selector";
G.MountainPortalSelectorHidden = "mountain_portal_selector_hidden";
G.MountainLeadsToMarket = "mountain_market";
G.MountainLeadsToFurnace = "mountain_furnace";
G.MountainLeadsToVillage = "mountain_village";
G.MountainLeadsToPirates = "mountain_pirates";
G.MountainLeadsToVolcano = "mountain_volcano";
G.MountainLeadsToD8 = "mountain_d8";
G.MountainLeadsToSuburbs = "mountain_suburbs";
G.MountainLeadsToSwamp = "mountain_swamp";
G.MountainLeadsToLake = "mountain_lake";
G.MountainLeadsToCucco = "mountain_mtcucco";
G.MountainLeadsToHoron = "mountain_horon";
G.MountainLeadsToRemains = "mountain_remains";
G.MountainLeadsToUpperRemains = "mountain_upremains";
G.MarketPortalSelector = "market_portal_selector";
G.MarketPortalSelectorHidden = "market_portal_selector_hidden";
G.MarketLeadsToMountain = "market_mountain";
G.MarketLeadsToFurnace = "market_furnace";
G.MarketLeadsToVillage = "market_village";
G.MarketLeadsToPirates = "market_pirates";
G.MarketLeadsToVolcano = "market_volcano";
G.MarketLeadsToD8 = "market_d8";
G.MarketLeadsToSuburbs = "market_suburbs";
G.MarketLeadsToSwamp = "market_swamp";
G.MarketLeadsToLake = "market_lake";
G.MarketLeadsToCucco = "market_mtcucco";
G.MarketLeadsToHoron = "market_horon";
G.MarketLeadsToRemains = "market_remains";
G.MarketLeadsToUpperRemains = "market_upremains";
G.FurnacePortalSelector = "furnace_portal_selector";
G.FurnacePortalSelectorHidden = "furnace_portal_selector_hidden";
G.FurnaceLeadsToMountain = "furnace_mountain";
G.FurnaceLeadsToMarket = "furnace_market";
G.FurnaceLeadsToVillage = "furnace_village";
G.FurnaceLeadsToPirates = "furnace_pirates";
G.FurnaceLeadsToVolcano = "furnace_volcano";
G.FurnaceLeadsToD8 = "furnace_d8";
G.FurnaceLeadsToSuburbs = "furnace_suburbs";
G.FurnaceLeadsToSwamp = "furnace_swamp";
G.FurnaceLeadsToLake = "furnace_lake";
G.FurnaceLeadsToCucco = "furnace_mtcucco";
G.FurnaceLeadsToHoron = "furnace_horon";
G.FurnaceLeadsToRemains = "furnace_remains";
G.FurnaceLeadsToUpperRemains = "furnace_upremains";
G.SubrosiaVillagePortalSelector = "village_portal_selector";
G.SubrosiaVillagePortalSelectorHidden = "village_portal_selector_hidden";
G.VillageLeadsToMountain = "village_mountain";
G.VillageLeadsToMarket = "village_market";
G.VillageLeadsToFurnace = "village_furnace";
G.VillageLeadsToPirates = "village_pirates";
G.VillageLeadsToVolcano = "village_volcano";
G.VillageLeadsToD8 = "village_d8";
G.VillageLeadsToSuburbs = "village_suburbs";
G.VillageLeadsToSwamp = "village_swamp";
G.VillageLeadsToLake = "village_lake";
G.VillageLeadsToCucco = "village_mtcucco";
G.VillageLeadsToHoron = "village_horon";
G.VillageLeadsToRemains = "village_remains";
G.VillageLeadsToUpperRemains = "village_upremains";
G.PiratesPortalSelector = "pirates_portal_selector";
G.PiratesPortalSelectorHidden = "pirates_portal_selector_hidden";
G.PiratesLeadsToMountain = "pirates_mountain";
G.PiratesLeadsToMarket = "pirates_market";
G.PiratesLeadsToFurnace = "pirates_furnace";
G.PiratesLeadsToVillage = "pirates_village";
G.PiratesLeadsToVolcano = "pirates_volcano";
G.PiratesLeadsToD8 = "pirates_d8";
G.PiratesLeadsToSuburbs = "pirates_suburbs";
G.PiratesLeadsToSwamp = "pirates_swamp";
G.PiratesLeadsToLake = "pirates_lake";
G.PiratesLeadsToCucco = "pirates_mtcucco";
G.PiratesLeadsToHoron = "pirates_horon";
G.PiratesLeadsToRemains = "pirates_remains";
G.PiratesLeadsToUpperRemains = "pirates_upremains";
G.VolcanoPortalSelector = "volcano_portal_selector";
G.VolcanoPortalSelectorHidden = "volcano_portal_selector_hidden";
G.VolcanoLeadsToMountain = "volcano_mountain";
G.VolcanoLeadsToMarket = "volcano_market";
G.VolcanoLeadsToFurnace = "volcano_furnace";
G.VolcanoLeadsToVillage = "volcano_village";
G.VolcanoLeadsToPirates = "volcano_pirates";
G.VolcanoLeadsToD8 = "volcano_d8";
G.VolcanoLeadsToSuburbs = "volcano_suburbs";
G.VolcanoLeadsToSwamp = "volcano_swamp";
G.VolcanoLeadsToLake = "volcano_lake";
G.VolcanoLeadsToCucco = "volcano_mtcucco";
G.VolcanoLeadsToHoron = "volcano_horon";
G.VolcanoLeadsToRemains = "volcano_remains";
G.VolcanoLeadsToUpperRemains = "volcano_upremains";
G.D8PortalSelector = "d8_portal_selector";
G.D8PortalSelectorHidden = "d8_portal_selector_hidden";
G.D8LeadsToMountain = "d8_mountain";
G.D8LeadsToMarket = "d8_market";
G.D8LeadsToFurnace = "d8_furnace";
G.D8LeadsToVillage = "d8_village";
G.D8LeadsToPirates = "d8_pirates";
G.D8LeadsToVolcano = "d8_volcano";
G.D8LeadsToSuburbs = "d8_suburbs";
G.D8LeadsToSwamp = "d8_swamp";
G.D8LeadsToLake = "d8_lake";
G.D8LeadsToCucco = "d8_mtcucco";
G.D8LeadsToHoron = "d8_horon";
G.D8LeadsToRemains = "d8_remains";
G.D8LeadsToUpperRemains = "d8_upremains";
})();
// scripts/logic/location_definitions.lua
(function () {
G.StartLocation = G.Region["New"]("StartLocation");
G.Maple = G.Region["New"]("Maple");
G.MapleTrade = G.Region["New"]("MapleTrade");
G.Maple1 = G.Region["New"]("Maple1");
G.Maple2 = G.Region["New"]("Maple2");
G.Maple3 = G.Region["New"]("Maple3");
G.Maple4 = G.Region["New"]("Maple4");
G.HoronVillage = G.Region["New"]("HoronVillage");
G.HoronShop = G.Region["New"]("HoronShop");
G.AdvanceShop = G.Region["New"]("AdvanceShop");
G.MemberShop = G.Region["New"]("MemberShop");
G.MayorHouse = G.Region["New"]("MayorHouse");
G.MayorBombWall = G.Region["New"]("MayorBombWall");
G.ClockShop = G.Region["New"]("ClockShop");
G.MakuTree = G.Region["New"]("MakuTree");
G.Vasu = G.Region["New"]("Vasu");
G.DrLeft = G.Region["New"]("DrLeft");
G.DrLeftBackyard = G.Region["New"]("DrLeftBackyard");
G.HoronPortalStairs = G.Region["New"]("HoronPortalStairs");
G.HoronPortal = G.Region["New"]("HoronPortal");
G.HoronVillageFindSeason = G.Region["New"]("HoronVillageFindSeason");
G.HoronMushroomChest = G.Region["New"]("HoronMushroomChest");
G.HoronTreeHP = G.Region["New"]("HoronTreeHP");
G.HoronTree = G.Region["New"]("HoronTree");
G.VasuGift = G.Region["New"]("VasuGift");
G.MayorsGift = G.Region["New"]("MayorsGift");
G.MayorSecret = G.Region["New"]("MayorSecret");
G.HoronGasha = G.Region["New"]("HoronGasha");
G.ClockShopTrade = G.Region["New"]("ClockShopTrade");
G.ClockShopSecret = G.Region["New"]("ClockShopSecret");
G.DrLeftReward = G.Region["New"]("DrLeftReward");
G.DrLeftBackyardChest = G.Region["New"]("DrLeftBackyardChest");
G.MakuTreeGift = G.Region["New"]("MakuTreeGift");
G.MakuTreeReward1 = G.Region["New"]("MakuTreeReward1");
G.MakuTreeReward2 = G.Region["New"]("MakuTreeReward2");
G.MakuTreeReward3 = G.Region["New"]("MakuTreeReward3");
G.HoronVillageOldMan = G.Region["New"]("HoronVillageOldMan");
G.LowerNorthHoron = G.Region["New"]("LowerNorthHoron");
G.UpperNorthHoron = G.Region["New"]("UpperNorthHoron");
G.EasternNorthHoron = G.Region["New"]("EasternNorthHoron");
G.EyeglassLake = G.Region["New"]("EyeglassLake");
G.DryEyeglassLake = G.Region["New"]("DryEyeglassLake");
G.FrozenEyeglassLake = G.Region["New"]("FrozenEyeglassLake");
G.MalonHouse = G.Region["New"]("MalonHouse");
G.GnarledRootDoorstep = G.Region["New"]("GnarledRootDoorstep");
G.GnarledRootDungeon = G.Region["New"]("GnarledRootDungeon");
G.RedRingOldMan = G.Region["New"]("RedRingOldMan");
G.DryEyeglassBombCave = G.Region["New"]("DryEyeglassBombCave");
G.DryEyeglassHiddenStairs = G.Region["New"]("DryEyeglassHiddenStairs");
G.EyeglassPortal = G.Region["New"]("EyeglassPortal");
G.UnicornCave = G.Region["New"]("UnicornCave");
G.NorthHoronFindSeason = G.Region["New"]("NorthHoronFindSeason");
G.MalonTrade = G.Region["New"]("MalonTrade");
G.CatInTree = G.Region["New"]("CatInTree");
G.EyeglassPitsChest = G.Region["New"]("EyeglassPitsChest");
G.NorthHoronGasha = G.Region["New"]("NorthHoronGasha");
G.NorthHoronOldMan = G.Region["New"]("NorthHoronOldMan");
G.RedRingOldManReward = G.Region["New"]("RedRingOldManReward");
G.DryEyeglassBombCaveChest = G.Region["New"]("DryEyeglassBombCaveChest");
G.DryEyeglassHiddenStairsChest = G.Region["New"]("DryEyeglassHiddenStairsChest");
G.EyeglassGasha = G.Region["New"]("EyeglassGasha");
G.EastWesternCoast = G.Region["New"]("EastWesternCoast");
G.WestWesternCoast = G.Region["New"]("WestWesternCoast");
G.WesternCoastOldMan = G.Region["New"]("WesternCoastOldMan");
G.WesternCoastHouse = G.Region["New"]("WesternCoastHouse");
G.WesternCoastStump = G.Region["New"]("WesternCoastStump");
G.Graveyard = G.Region["New"]("Graveyard");
G.GraveyardWinter = G.Region["New"]("GraveyardWinter");
G.GraveyardAutumn = G.Region["New"]("GraveyardAutumn");
G.WesternCoastFindSeason = G.Region["New"]("WesternCoastFindSeason");
G.BlackBeast = G.Region["New"]("BlackBeast");
G.WesternCoastChest = G.Region["New"]("WesternCoastChest");
G.WesternCoastHouseChest = G.Region["New"]("WesternCoastHouseChest");
G.WesternCoastGasha = G.Region["New"]("WesternCoastGasha");
G.GraveyardHP = G.Region["New"]("GraveyardHP");
G.GraveyardSecret = G.Region["New"]("GraveyardSecret");
G.HerosCave = G.Region["New"]("HerosCave");
G.ExplorersCrypt = G.Region["New"]("ExplorersCrypt");
G.GoldenDarknutKill = G.Region["New"]("GoldenDarknutKill");
G.LowerEasternSuburbs = G.Region["New"]("LowerEasternSuburbs");
G.WindmillLedge = G.Region["New"]("WindmillLedge");
G.SuburbsPortal = G.Region["New"]("SuburbsPortal");
G.UpperEasternSuburbs = G.Region["New"]("UpperEasternSuburbs");
G.UpperEasternSuburbsWinter = G.Region["New"]("UpperEasternSuburbsWinter");
G.SuburbsOldMan = G.Region["New"]("SuburbsOldMan");
G.SamasaDesert = G.Region["New"]("SamasaDesert");
G.EasternSuburbsFindSeason = G.Region["New"]("EasternSuburbsFindSeason");
G.WindmillHP = G.Region["New"]("WindmillHP");
G.WindmillTrade = G.Region["New"]("WindmillTrade");
G.SuburbsSpringCave = G.Region["New"]("SuburbsSpringCave");
G.SuburbsGasha = G.Region["New"]("SuburbsGasha");
G.SuburbsHP = G.Region["New"]("SuburbsHP");
G.SamasaDesertPit = G.Region["New"]("SamasaDesertPit");
G.SamasaDesertChest = G.Region["New"]("SamasaDesertChest");
G.SamasaDesertGasha = G.Region["New"]("SamasaDesertGasha");
G.SamasaScrub = G.Region["New"]("SamasaScrub");
G.GoldenMoblinKill = G.Region["New"]("GoldenMoblinKill");
G.MoblinRoad = G.Region["New"]("MoblinRoad");
G.MoblinRoadBombCave = G.Region["New"]("MoblinRoadBombCave");
G.Holly = G.Region["New"]("Holly");
G.WoodsOfWinter = G.Region["New"]("WoodsOfWinter");
G.WoodsOfWinterMushroomCave = G.Region["New"]("WoodsOfWinterMushroomCave");
G.SnakesRemains = G.Region["New"]("SnakesRemains");
G.UpperSnakesRemains = G.Region["New"]("UpperSnakesRemains");
G.WoodsOfWinterFindSeason = G.Region["New"]("WoodsOfWinterFindSeason");
G.MoblinRoadBombCaveChest = G.Region["New"]("MoblinRoadBombCaveChest");
G.MoblinRoadWaterfallCaveChest = G.Region["New"]("MoblinRoadWaterfallCaveChest");
G.WoodsOfWinterTree = G.Region["New"]("WoodsOfWinterTree");
G.WoodsOfWinterMushroomCaveChest = G.Region["New"]("WoodsOfWinterMushroomCaveChest");
G.NorthHolodrumPlain = G.Region["New"]("NorthHolodrumPlain");
G.NorthHolodrumPlainOldMan = G.Region["New"]("NorthHolodrumPlainOldMan");
G.SouthHolodrumPlain = G.Region["New"]("SouthHolodrumPlain");
G.HolodrumPlainSign = G.Region["New"]("HolodrumPlainSign");
G.HolodrumPlainFindSeason = G.Region["New"]("HolodrumPlainFindSeason");
G.HolodrumPlainTree = G.Region["New"]("HolodrumPlainTree");
G.Blaino = G.Region["New"]("Blaino");
G.HolodrumPlainMushroomCave = G.Region["New"]("HolodrumPlainMushroomCave");
G.UnderNatzuBridge = G.Region["New"]("UnderNatzuBridge");
G.HolodrumPlainFloodedCave = G.Region["New"]("HolodrumPlainFloodedCave");
G.MrsRuul = G.Region["New"]("MrsRuul");
G.SouthHolodrumPlainGasha = G.Region["New"]("SouthHolodrumPlainGasha");
G.HolodrumPlainIsland = G.Region["New"]("HolodrumPlainIsland");
G.SouthHolodrumPlainOldMan = G.Region["New"]("SouthHolodrumPlainOldMan");
G.TreehouseOldMan = G.Region["New"]("TreehouseOldMan");
G.OnoxGasha = G.Region["New"]("OnoxGasha");
G.NorthSpoolSwamp = G.Region["New"]("NorthSpoolSwamp");
G.FloodgateKeeper = G.Region["New"]("FloodgateKeeper");
G.FloodgateKeyhole = G.Region["New"]("FloodgateKeyhole");
G.SpoolSwampStump = G.Region["New"]("SpoolSwampStump");
G.PoisonMothLair = G.Region["New"]("PoisonMothLair");
G.MiddleSpoolSwamp = G.Region["New"]("MiddleSpoolSwamp");
G.SouthSpoolSwamp = G.Region["New"]("SouthSpoolSwamp");
G.SpringSpoolSwamp = G.Region["New"]("SpringSpoolSwamp");
G.SummerSpoolSwamp = G.Region["New"]("SummerSpoolSwamp");
G.AutumnSpoolSwamp = G.Region["New"]("AutumnSpoolSwamp");
G.WinterSpoolSwamp = G.Region["New"]("WinterSpoolSwamp");
G.SwampSouthGashaArea = G.Region["New"]("SwampGashaSpot");
G.SpoolWinterCave = G.Region["New"]("SpoolWinterCave");
G.SpoolPortal = G.Region["New"]("SpoolPortal");
G.SpoolSwampFindSeason = G.Region["New"]("SpoolSwampFindSeason");
G.SwampTree = G.Region["New"]("SwampTree");
G.SwampVasuDigSpot = G.Region["New"]("SwampVasuDigSpot");
G.FloodgateLever = G.Region["New"]("FloodgateLever");
G.SwampNorthGashaSpot = G.Region["New"]("SwampNorthGashaSpot");
G.SwampScrub = G.Region["New"]("SwampScrub");
G.SwampFloodedHP = G.Region["New"]("SwampFloodedHP");
G.SwampBombCave = G.Region["New"]("SwampBombCave");
G.SwampSouthGashaSpot = G.Region["New"]("SwampSouthGashaSpot");
G.GoldenOctorokKill = G.Region["New"]("GoldenOctorokKill");
G.NatzuWest = G.Region["New"]("NatzuWest");
G.NatzuRickyWest = G.Region["New"]("NatzuRickyWest");
G.NatzuRickyEast = G.Region["New"]("NatzuRickyEast");
G.NatzuDimitriWest = G.Region["New"]("NatzuDimitriWest");
G.NatzuDimitriEast = G.Region["New"]("NatzuDimitriEast");
G.NatzuMooshWest = G.Region["New"]("NatzuMooshWest");
G.NatzuMooshEast = G.Region["New"]("NatzuMooshEast");
G.NatzuScrub = G.Region["New"]("NatzuScrub");
G.MoblinKeepBridge = G.Region["New"]("MoblinKeepBridge");
G.MoblinKeep = G.Region["New"]("MoblinKeep");
G.SunkenDoorstep = G.Region["New"]("SunkenDoorstep");
G.NatzuPlatformCave = G.Region["New"]("NatzuPlatformCave");
G.GreatMoblinChest = G.Region["New"]("GreatMoblinChest");
G.DekuSecret = G.Region["New"]("DekuSecret");
G.SunkenCity = G.Region["New"]("SunkenCity");
G.SunkenDimitri = G.Region["New"]("SunkenDimitri");
G.Syrup = G.Region["New"]("Syrup");
G.NorthSunkenCity = G.Region["New"]("NorthSunkenCity");
G.SunkenCityFindSeason = G.Region["New"]("SunkenCityFindSeason");
G.SunkenTree = G.Region["New"]("SunkenTree");
G.SunkenSummerCave = G.Region["New"]("SunkenSummerCave");
G.SunkenVaseTrade = G.Region["New"]("SunkenVaseTrade");
G.MasterChallenge = G.Region["New"]("MasterChallenge");
G.MasterDiver = G.Region["New"]("MasterDiver");
G.DiverSecret = G.Region["New"]("DiverSecret");
G.SunkenMasterDiverChest = G.Region["New"]("SunkenMasterDiverChest");
G.SunkenGashaSpot = G.Region["New"]("SunkenGashaSpot");
G.SyrupShop = G.Region["New"]("SyrupShop");
G.LowerMtCucco = G.Region["New"]("LowerMtCucco");
G.CuccoRightMountain = G.Region["New"]("CuccoRightMountain");
G.UpperMtCucco = G.Region["New"]("UpperMtCucco");
G.TalonCave = G.Region["New"]("TalonCave");
G.DragonKeyhole = G.Region["New"]("DragonKeyhole");
G.DancingDragonDungeon = G.Region["New"]("DancingDragonDungeon");
G.RoosterAdventure = G.Region["New"]("RoosterAdventure");
G.TalonReward = G.Region["New"]("TalonReward");
G.TalonChest = G.Region["New"]("TalonChest");
G.MtCuccoScrubLeft = G.Region["New"]("MtCuccoScrubLeft");
G.MtCuccoScrubRight = G.Region["New"]("MtCuccoScrubRight");
G.BananaTree = G.Region["New"]("BananaTree");
G.MtCuccoPlatformCave = G.Region["New"]("MtCuccoPlatformCave");
G.MtCuccoLedge = G.Region["New"]("MtCuccoLedge");
G.MtCuccoDiveSpot = G.Region["New"]("MtCuccoDiveSpot");
G.MtCuccoGasha = G.Region["New"]("MtCuccoGasha");
G.CenterGoronMountain = G.Region["New"]("CenterGoronMountain");
G.WestGoronMountain = G.Region["New"]("WestGoronMountain");
G.SouthGoronMountain = G.Region["New"]("SouthGoronMountain");
G.GoronGashaWest = G.Region["New"]("GoronGashaWest");
G.GoronGashaEast = G.Region["New"]("GoronGashaEast");
G.GoronMountainOldMan = G.Region["New"]("GoronMountainOldMan");
G.LonelyGoron = G.Region["New"]("LonelyGoron");
G.GoronPitsItem = G.Region["New"]("GoronPitsItem");
G.GoronLavaChest = G.Region["New"]("GoronLavaChest");
G.Biggoron = G.Region["New"]("Biggoron");
G.BiggoronSecret = G.Region["New"]("BiggoronSecret");
G.TarmEntrance = G.Region["New"]("TarmEntrance");
G.TarmTreeStump = G.Region["New"]("TarmTreeStump");
G.TarmLostWoodsScrub = G.Region["New"]("TarmLostWoodsScrub");
G.TarmPedestalScrub = G.Region["New"]("TarmPedestalScrub");
G.LostWoods = G.Region["New"]("LostWoods");
G.TarmTree = G.Region["New"]("TarmTree");
G.TarmSeedTree = G.Region["New"]("TarmSeedTree");
G.UpperTarm = G.Region["New"]("UpperTarm");
G.D6Doorstep = G.Region["New"]("D6Doorstep");
G.AncientRuins = G.Region["New"]("AncientRuins");
G.LostWoodsFindSeason = G.Region["New"]("LostWoodsFindSeason");
G.TarmRuinsFindSeason = G.Region["New"]("TarmRuinsFindSeason");
G.GoldenLynelKill = G.Region["New"]("GoldenLynelKill");
G.Pedestal = G.Region["New"]("Pedestal");
G.TarmGasha = G.Region["New"]("TarmGasha");
G.TarmMushroomTreeChest = G.Region["New"]("TarmMushroomTreeChest");
G.TarmOldMan = G.Region["New"]("TarmOldMan");
G.TempleRemainsFindSeason = G.Region["New"]("TempleRemainsFindSeason");
G.LowerTempleRemains = G.Region["New"]("LowerTempleRemains");
G.TempleRemainsStump = G.Region["New"]("TempleRemainsStump");
G.TempleRemainsLowerPortal = G.Region["New"]("TempleRemainsLowerPortal");
G.TempleRemainsBombCave = G.Region["New"]("TempleRemainsBombCave");
G.TempleRemainsUpperPortal = G.Region["New"]("TempleRemainsUpperPortal");
G.SubrosiaMountainEast = G.Region["New"]("SubrosiaMountainEast");
G.SubrosiaMountainMagnetDigSpot = G.Region["New"]("SubrosiaMountainMagnetDigSpot");
G.SubrosiaMountainTempleDigSpot = G.Region["New"]("SubrosiaMountainTempleDigSpot");
G.SubrosianSecret = G.Region["New"]("SubrosianSecret");
G.SmithyHardOre = G.Region["New"]("SmithyHardOre");
G.SmithyBell = G.Region["New"]("SmithyBell");
G.SmithSecret = G.Region["New"]("SmithSecret");
G.SubrosiaChef = G.Region["New"]("SubrosiaChef");
G.SubrosiaMountainWest = G.Region["New"]("SubrosiaMountainWest");
G.SubrosiaMountainLockedChest = G.Region["New"]("SubrosiaMountainLockedChest");
G.SubrosiaMountainWestDigSpot = G.Region["New"]("SubrosiaMountainWestDigSpot");
G.SubrosiaMountainSouthDigSpot = G.Region["New"]("SubrosiaMountainSouthDigSpot");
G.Volcano = G.Region["New"]("Volcano");
G.Fireworks = G.Region["New"]("Fireworks");
G.TempleOfSeasons = G.Region["New"]("TempleOfSeasons");
G.TempleDigSpot = G.Region["New"]("TempleDigSpot");
G.TempleSecret = G.Region["New"]("TempleSecret");
G.TempleWinterFairy = G.Region["New"]("TempleWinterFairy");
G.TempleSummerFairy = G.Region["New"]("TempleSummerFairy");
G.TempleAutumnEntrance = G.Region["New"]("TempleAutumnEntrance");
G.TempleAutumnFairy = G.Region["New"]("TempleAutumnFairy");
G.SubrosiaMarket = G.Region["New"]("SubrosiaMarket");
G.RosaDate = G.Region["New"]("RosaDate");
G.SubrosiaMarket1 = G.Region["New"]("SubrosiaMarket1");
G.MarketOrePurchases = G.Region["New"]("MarketOrePurchases");
G.SubrosiaMarket2 = G.Region["New"]("SubrosiaMarket2");
G.SubrosiaMarket3 = G.Region["New"]("SubrosiaMarket3");
G.SubrosiaMarket4 = G.Region["New"]("SubrosiaMarket4");
G.SubrosiaMarket5 = G.Region["New"]("SubrosiaMarket5");
G.BeachDigSpot = G.Region["New"]("BeachDigSpot");
G.SubrosiaMarketUpperDigSpot = G.Region["New"]("SubrosiaMarketUpperDigSpot");
G.SubrosiaMarketLowerDigSpot = G.Region["New"]("SubrosiaMarketLowerDigSpot");
G.StrangeBrothers = G.Region["New"]("StrangeBrothers");
G.VillagerGasha = G.Region["New"]("VillagerGasha");
G.StrangeBrothersTreasure = G.Region["New"]("StrangeBrothersTreasure");
G.TempleSpringFairy = G.Region["New"]("TempleSpringFairy");
G.SubrosiaWilds = G.Region["New"]("SubrosiaWilds");
G.SubrosiaWildsMagnet = G.Region["New"]("SubrosiaWildsMagnet");
G.WildsDigSpot = G.Region["New"]("WildsDigSpot");
G.SubrosiaVillagePortal = G.Region["New"]("SubrosiaVillagePortal");
G.Pirates = G.Region["New"]("Pirates");
G.PirateSecret = G.Region["New"]("PirateSecret");
G.EastFurnace = G.Region["New"]("EastFurnace");
G.WestFurnace = G.Region["New"]("WestFurnace");
G.SouthFurnace = G.Region["New"]("SouthFurnace");
G.GreatFurnace = G.Region["New"]("GreatFurnace");
G.ReachSign = G.Region["New"]("ReachSign");
G.BreakSign = G.Region["New"]("BreakSign");
G.SignGuy = G.Region["New"]("SignGuy");
G.BombFlowerPickup = G.Region["New"]("BombFlowerPickup");
G.FurnaceTerrace = G.Region["New"]("FurnaceTerrace");
G.SwordAndShieldMaze = G.Region["New"]("SwordAndShieldMaze");
G.HerosCaveFoyer = G.Region["New"]("HerosCaveFoyer");
G.HerosCaveLedge = G.Region["New"]("HerosCaveLedge");
G.HerosCaveUnderground = G.Region["New"]("HerosCaveUnderground");
G.HerosCavePostKey = G.Region["New"]("HerosCavePostKey");
G.LinkedCave = G.Region["New"]("LinkedCave");
G.LinkedCaveFoyer = G.Region["New"]("LinkedCaveFoyer");
G.LinkedCaveLedge = G.Region["New"]("LinkedCaveLedge");
G.LinkedCaveF1Chest = G.Region["New"]("LinkedCaveF1Chest");
G.LinkedCaveF2Keydrop = G.Region["New"]("LinkedCaveF2Keydrop");
G.LinkedCaveF2Chest = G.Region["New"]("LinkedCaveF2Chest");
G.LinkedCaveF3WaterTorchRoom = G.Region["New"]("LinkedCaveF3WaterTorchRoom");
G.LinkedCaveF3TorchChest = G.Region["New"]("LinkedCaveF3TorchChest");
G.LinkedCaveF3FloodedRoom = G.Region["New"]("LinkedCaveF3FloodedRoom");
G.LinkedCaveF3FloodedKeydrop = G.Region["New"]("LinkedCaveF3FloodedKeydrop");
G.LinkedCaveF3Chest = G.Region["New"]("LinkedCaveF3Chest");
G.LinkedCaveF4Chest = G.Region["New"]("LinkedCaveF4Chest");
G.LinkedCaveF5GauntletRoom = G.Region["New"]("LinkedCaveF5GauntletRoom");
G.LinkedCaveF5GauntletReward = G.Region["New"]("LinkedCaveF5GauntletReward");
G.LinkedCaveF5BoomerangMazeRoom = G.Region["New"]("LinkedCaveF5BoomerangMazeRoom");
G.LinkedCaveF5BoomerangMazeReward = G.Region["New"]("LinkedCaveF5BoomerangMazeReward");
G.LinkedCaveFinalChest = G.Region["New"]("LinkedCaveFinalChest");
G.GnarledFoyer = G.Region["New"]("GnarledFoyer");
G.GnarledFloormasters = G.Region["New"]("GnarledFloormasters");
G.GnarledLeftStalfos = G.Region["New"]("GnarledLeftStalfos");
G.GnarledZolRoom = G.Region["New"]("GnarledZolRoom");
G.GnarledGoriyaRoom = G.Region["New"]("GnarledGoriyaRoom");
G.GnarledPushBlocks = G.Region["New"]("GnarledPushBlocks");
G.GnarledMinecartChest = G.Region["New"]("GnarledMinecartChest");
G.GoriyaBros = G.Region["New"]("GoriyaBros");
G.GnarledBoss = G.Region["New"]("GnarledBoss");
G.GnarledEssence = G.Region["New"]("GnarledEssence");
G.GnarledRightStalfosChest = G.Region["New"]("GnarledRightStalfosChest");
G.GnarledFloormasterChest = G.Region["New"]("GnarledFloormasterChest");
G.GnarledLeftStalfosChest = G.Region["New"]("GnarledLeftStalfosChest");
G.GnarledGoriyaChest = G.Region["New"]("GnarledGoriyaChest");
G.GnarledLeverChest = G.Region["New"]("GnarledLeverChest");
G.GnarledSpinningBladeChest = G.Region["New"]("GnarledSpinningBladeChest");
G.GnarledPostGoriyaBros = G.Region["New"]("GnarledPostGoriyaBros");
G.SnakeFoyer = G.Region["New"]("SnakeFoyer");
G.SnakeAngryTorches = G.Region["New"]("SnakeAngryTorches");
G.SnakeMoblinRopeFight = G.Region["New"]("SnakeMoblinRopeFight");
G.SnakeRupeeRoom = G.Region["New"]("SnakeRupeeRoom");
G.SnakeHardhats = G.Region["New"]("SnakeHardhats");
G.SnakeBombMoblins = G.Region["New"]("SnakeBombMoblins");
G.SnakeBladeTraps = G.Region["New"]("SnakeBladeTraps");
G.SnakeAltEntrance = G.Region["New"]("SnakeAltEntrance");
G.SnakeBombBlockStairs = G.Region["New"]("SnakeBombBlockStairs");
G.SnakeFacadeDoorstep = G.Region["New"]("SnakeFacadeDoorstep");
G.Facade = G.Region["New"]("Facade");
G.SnakeBoss = G.Region["New"]("SnakeBoss");
G.SnakeEssence = G.Region["New"]("SnakeEssence");
G.SnakeLeftRopeDrop = G.Region["New"]("SnakeLeftRopeDrop");
G.SnakeRightRopeChest = G.Region["New"]("SnakeRightRopeChest");
G.SnakeHardhatChest = G.Region["New"]("SnakeHardhatChest");
G.SnakeBombMoblinChest = G.Region["New"]("SnakeBombMoblinChest");
G.SnakeWildBombsHardhat = G.Region["New"]("SnakeWildBombsHardhat");
G.SnakeWildBombsPolsVoice = G.Region["New"]("SnakeWildBombsPolsVoice");
G.SnakeBombPuzzle = G.Region["New"]("SnakeBombPuzzle");
G.SnakeScrub = G.Region["New"]("SnakeScrub");
G.SnakeTerrace = G.Region["New"]("SnakeTerrace");
G.PoisonFoyer = G.Region["New"]("PoisonFoyer");
G.PoisonCentral = G.Region["New"]("PoisonCentral");
G.PoisonWaterRoom = G.Region["New"]("PoisonWaterRoom");
G.PoisonPols = G.Region["New"]("PoisonPols");
G.PoisonTrampolineOwl = G.Region["New"]("PoisonTrampolineOwl");
G.PoisonTrampolinePuzzle = G.Region["New"]("PoisonTrampolinePuzzle");
G.PoisonOmuaiDoorstep = G.Region["New"]("PoisonOmuaiDoorstep");
G.Omuai = G.Region["New"]("Omuai");
G.PoisonBoss = G.Region["New"]("PoisonBoss");
G.PoisonWaterChest = G.Region["New"]("PoisonWaterChest");
G.PoisonTrampolineOwlChest = G.Region["New"]("PoisonTrampolineOwlChest");
G.PoisonZolChest = G.Region["New"]("PoisonZolChest");
G.PoisonRollerChest = G.Region["New"]("PoisonRollerChest");
G.PoisonMoldormChest = G.Region["New"]("PoisonMoldormChest");
G.PoisonBombWallChest = G.Region["New"]("PoisonBombWallChest");
G.PoisonMimicChest = G.Region["New"]("PoisonMimicChest");
G.PoisonTerraceChest = G.Region["New"]("PoisonTerraceChest");
G.PoisonBladeTrapChest = G.Region["New"]("PoisonBladeTrapChest");
G.PoisonEssence = G.Region["New"]("PoisonEssence");
G.DancingFoyer = G.Region["New"]("DancingFoyer");
G.DancingMinecart = G.Region["New"]("DancingMinecart");
G.DancingAntiFairyMaze = G.Region["New"]("DancingAntiFairyMaze");
G.DancingSpikeTrap = G.Region["New"]("DancingSpikeTrap");
G.DancingPostWaterRollers = G.Region["New"]("DancingPostWaterRollers");
G.DancingMinecartTorches = G.Region["New"]("DancingMinecartTorches");
G.Agunima = G.Region["New"]("Agunima");
G.DancingBranchingMinecart = G.Region["New"]("DancingBranchingMinecart");
G.DancingMinecartToPits = G.Region["New"]("DancingMinecartToPits");
G.DancingWizzrobes = G.Region["New"]("DancingWizzrobes");
G.DancingBeamos = G.Region["New"]("DancingBeamos");
G.DancingTorchPit = G.Region["New"]("DancingTorchPit");
G.DancingBoss = G.Region["New"]("DancingBoss");
G.DancingPotPush = G.Region["New"]("DancingPotPush");
G.DancingDarkRoomChest = G.Region["New"]("DancingDarkRoomChest");
G.DancingWaterRing = G.Region["New"]("DancingWaterRing");
G.DancingPoolDrop = G.Region["New"]("DancingPoolDrop");
G.DancingScrub = G.Region["New"]("DancingScrub");
G.DancingTorchChest = G.Region["New"]("DancingTorchChest");
G.DancingWildEmbers = G.Region["New"]("DancingWildEmbers");
G.DancingPitRace = G.Region["New"]("DancingPitRace");
G.DancingEyeDive = G.Region["New"]("DancingEyeDive");
G.DancingEssence = G.Region["New"]("DancingEssence");
G.UnicornFoyer = G.Region["New"]("UnicornFoyer");
G.UnicornMinecarts = G.Region["New"]("UnicornMinecarts");
G.UnicornMinecartPushBlock = G.Region["New"]("UnicornMinecartPushBlock");
G.UnicornUndergroundPipesRight = G.Region["New"]("UnicornUndergroundPipesRight");
G.UnicornPotRoom = G.Region["New"]("UnicornPotRoom");
G.UnicornPotPool = G.Region["New"]("UnicornPotPool");
G.UnicornMagnetGloveChest = G.Region["New"]("UnicornMagnetGloveChest");
G.UnicornFireStatues = G.Region["New"]("UnicornFireStatues");
G.UnicornPreSyger = G.Region["New"]("UnicornPreSyger");
G.Syger = G.Region["New"]("Syger");
G.UnicornPostSyger = G.Region["New"]("UnicornPostSyger");
G.UnicornPreFirewall = G.Region["New"]("UnicornPreFirewall");
G.UnicornPostFirewall = G.Region["New"]("UnicornPostFirewall");
G.UnicornMagnetButton = G.Region["New"]("UnicornMagnetButton");
G.UnicornBoss = G.Region["New"]("UnicornBoss");
G.UnicornEssence = G.Region["New"]("UnicornEssence");
G.UnicornChestLeftOfEntrance = G.Region["New"]("UnicornChestLeftOfEntrance");
G.UnicornTerrace = G.Region["New"]("UnicornTerrace");
G.UnicornSpiralChest = G.Region["New"]("UnicornSpiralChest");
G.UnicornMiddleMinecartChest = G.Region["New"]("UnicornMiddleMinecartChest");
G.UnicornRightMinecartChest = G.Region["New"]("UnicornRightMinecartChest");
G.UnicornArmosPuzzle = G.Region["New"]("UnicornArmosPuzzle");
G.UnicornArmosPuzzleEmbersBombs = G.Region["New"]("UnicornArmosPuzzleEmbersBombs");
G.UnicornSpinnerChest = G.Region["New"]("UnicornSpinnerChest");
G.UnicornGibdoZolChest = G.Region["New"]("UnicornGibdoZolChest");
G.UnicornTreadmillBasement = G.Region["New"]("UnicornTreadmillBasement");
G.AncientFoyer = G.Region["New"]("AncientFoyer");
G.AncientRightOfSpinner = G.Region["New"]("AncientRightOfSpinner");
G.AncientRupeeRoom = G.Region["New"]("AncientRupeeRoom");
G.AncientRopeSpinnerWest = G.Region["New"]("AncientRopeSpinnerWest");
G.AncientBeamosPlatforms = G.Region["New"]("AncientBeamosPlatforms");
G.Ancient2FGibdo = G.Region["New"]("Ancient2FGibdo");
G.AncientSpinyTrampoline = G.Region["New"]("AncientSpinyTrampoline");
G.AncientArrowTrap = G.Region["New"]("AncientArrowTrap");
G.AncientArmosDarknutDrop = G.Region["New"]("AncientArmosDarknutDrop");
G.AncientIndyJones = G.Region["New"]("AncientIndyJones");
G.AncientVireDoorstep = G.Region["New"]("AncientVireDoorstep");
G.Vire = G.Region["New"]("Vire");
G.AncientGauntlet = G.Region["New"]("AncientGauntlet");
G.AncientBossDoor = G.Region["New"]("AncientBossDoor");
G.AncientBoss = G.Region["New"]("AncientBoss");
G.AncientMagnetBallDrop = G.Region["New"]("AncientMagnetBallDrop");
G.AncientTrappedChest = G.Region["New"]("AncientTrappedChest");
G.AncientNorthOfSpinnerChest = G.Region["New"]("AncientNorthOfSpinnerChest");
G.AncientMagicBoomerangChest = G.Region["New"]("AncientMagicBoomerangChest");
G.AncientBossKeyChest = G.Region["New"]("AncientBossKeyChest");
G.AncientEssence = G.Region["New"]("AncientEssence");
G.CryptFoyer = G.Region["New"]("CryptFoyer");
G.Crypt1FLeftOfPoe = G.Region["New"]("Crypt1FLeftOfPoe");
G.Crypt1FLeftOfPoeChest = G.Region["New"]("Crypt1FLeftOfPoeChest");
G.CryptFirstPoe = G.Region["New"]("CryptFirstPoe");
G.Crypt1FKeyRoom = G.Region["New"]("Crypt1FKeyRoom");
G.CryptSurroundedByArmos = G.Region["New"]("CryptSurroundedByArmos");
G.CryptPoeTrampoline = G.Region["New"]("CryptPoeTrampoline");
G.CryptQuicksandRoom = G.Region["New"]("CryptQuicksandRoom");
G.CryptArmosPuzzle = G.Region["New"]("CryptArmosPuzzle");
G.CryptMagunesu = G.Region["New"]("CryptMagunesu");
G.CryptPoe2Trampoline = G.Region["New"]("CryptPoe2Trampoline");
G.CryptPoe2 = G.Region["New"]("CryptPoe2");
G.CryptDarknutBridge = G.Region["New"]("CryptDarknutBridge");
G.CryptDarknutBridgeTrampolines = G.Region["New"]("CryptDarknutBridgeTrampolines");
G.CryptPastDarknutBridge = G.Region["New"]("CryptPastDarknutBridge");
G.CryptFastPlatform = G.Region["New"]("CryptFastPlatform");
G.PoeSisters = G.Region["New"]("PoeSisters");
G.CryptStairMaze = G.Region["New"]("CryptStairMaze");
G.CryptWizzrobeStalfosRoom = G.Region["New"]("CryptWizzrobeStalfosRoom");
G.CryptJumpingStalfos = G.Region["New"]("CryptJumpingStalfos");
G.CryptBoss = G.Region["New"]("CryptBoss");
G.CryptWildEmbers = G.Region["New"]("CryptWildEmbers");
G.Crypt1FWizzrobeChest = G.Region["New"]("Crypt1FWizzrobeChest");
G.CryptZolTrampoline = G.Region["New"]("CryptZolTrampoline");
G.Crypt1FKeyRoomChest = G.Region["New"]("Crypt1FKeyRoomChest");
G.CryptArmosPuzzleReward = G.Region["New"]("CryptArmosPuzzleReward");
G.CryptMagunesuReward = G.Region["New"]("CryptMagunesuReward");
G.CryptQuicksandChest = G.Region["New"]("CryptQuicksandChest");
G.CryptFastPlatformChest = G.Region["New"]("CryptFastPlatformChest");
G.CryptStairMazeChest = G.Region["New"]("CryptStairMazeChest");
G.CryptWizzrobeStalfosChest = G.Region["New"]("CryptWizzrobeStalfosChest");
G.CryptJumpingStalfosChest = G.Region["New"]("CryptJumpingStalfosChest");
G.CryptEssence = G.Region["New"]("CryptEssence");
G.MazeFoyer = G.Region["New"]("MazeFoyer");
G.MazeHardhats = G.Region["New"]("MazeHardhats");
G.MazeBigBladeTrap = G.Region["New"]("MazeBigBladeTrap");
G.MazeSpinner = G.Region["New"]("MazeSpinner");
G.MazeThreeEyeOwl = G.Region["New"]("MazeThreeEyeOwl");
G.MazeFrypolarRoom = G.Region["New"]("MazeFrypolarRoom");
G.Frypolar = G.Region["New"]("Frypolar");
G.MazeIcePuzzle = G.Region["New"]("MazeIcePuzzle");
G.MazeTerrace = G.Region["New"]("MazeTerrace");
G.MazeNevermeltIce = G.Region["New"]("MazeNevermeltIce");
G.MazeNEIceDrop = G.Region["New"]("MazeNEIceDrop");
G.MazeMedusaDoorstep = G.Region["New"]("MazeMedusaDoorstep");
G.MazeBoss = G.Region["New"]("MazeBoss");
G.MazeEssence = G.Region["New"]("MazeEssence");
G.MazeEyeDrop = G.Region["New"]("MazeEyeDrop");
G.MazeThreeEyeChest = G.Region["New"]("MazeThreeEyeChest");
G.MazeHardhatDrop = G.Region["New"]("MazeHardhatDrop");
G.MazeArmosChest = G.Region["New"]("MazeArmosChest");
G.MazeSpinnerChest = G.Region["New"]("MazeSpinnerChest");
G.MazeThreeEyeBombChest = G.Region["New"]("MazeThreeEyeBombChest");
G.MazeWildMysteries = G.Region["New"]("MazeWildMysteries");
G.MazeGhostArmos = G.Region["New"]("MazeGhostArmos");
G.MazeSELavaChest = G.Region["New"]("MazeSELavaChest");
G.MazeSparkPots = G.Region["New"]("MazeSparkPots");
G.OnoxCastle = G.Region["New"]("OnoxCastle");
G.Ganon = G.Region["New"]("Ganon");
})();
// scripts/variable_definitions.lua
(function () {
G.LogicLevel = {"Casual": 0, "Medium": 1, "Hard": 2, "Hell": 3};
G.RoosterArea = {"MtCucco": "mount cucco", "Horon": "horon", "Sunken": "sunken", "Suburbs": "suburbs", "MoblinRoad": "moblin road", "Swamp": "swamp", "Tarm": "d6"};
G.CurLocType = {"Autotab": "Autotab", "SeeSeason": "SeeSeason", "DungeonEnt": "DungeonEnt", "DungeonIn": "DungeonIn", "Portal": "Portal", "Natzu": "Natzu", "Boss": "Boss", "Custom": "Custom"};
G.LinkedEnum = {"Disabled": 0, "Samasa": 1, "NoAltEnt": 2, "HerosCave": 4};
let Autotab_1 = function (tab_2) {
return R.r1({"type": G.CurLocType["Autotab"], "tab": tab_2});
};
let SeeSeason_3 = function (season_4, seasonHidden_5) {
return R.r1({"type": G.CurLocType["SeeSeason"], "season": season_4, "seasonHidden": seasonHidden_5});
};
let DungeonEnt_6 = function (dungeon_7, loc_8) {
return R.r1({"type": G.CurLocType["DungeonEnt"], "dungeon": dungeon_7, "loc": loc_8});
};
let DungeonIn_9 = function (dungeon_10, loc_11) {
return R.r1({"type": G.CurLocType["DungeonIn"], "dungeon": dungeon_10, "loc": loc_11});
};
let Portal_12 = function (portal_13, portalHidden_14) {
return R.r1({"type": G.CurLocType["Portal"], "portal": portal_13, "portalHidden": portalHidden_14});
};
let Natzu_15 = function () {
return R.r1({"type": G.CurLocType["Natzu"]});
};
let Boss_16 = function (dungeon_17, loc_18) {
return R.r1({"type": G.CurLocType["Boss"], "dungeon": dungeon_17, "loc": loc_18});
};
let Custom_19 = function (func_20) {
return R.r1({"type": G.CurLocType["Custom"], "func": func_20});
};
G.LOADED = false;
G.CurrentTab = undefined;
G.CurrentRoom = undefined;
G.EssenceKeys = {1: G.D1Essence, 2: G.D2Essence, 3: G.D3Essence, 4: G.D4Essence, 5: G.D5Essence, 6: G.D6Essence, 7: G.D7Essence, 8: G.D8Essence};
G.GashaIDToRegion = {["Horon Village/Horon Village Gasha Spot/Near Mayor"]: G.HoronGasha, ["North Horon/North Horon Gasha Spot/Near Impa"]: G.NorthHoronGasha, ["North Horon/Eyeglass Lake Gasha Spot/Near D5"]: G.EyeglassGasha, ["Western Coast/Western Coast Gasha Spot/Near Graveyard"]: G.WesternCoastGasha, ["Eastern Suburbs/Eastern Suburbs Gasha Spot/Under Bushes"]: G.SuburbsGasha, ["Holodrum Plain/Holodrum Plain Island Gasha Spot/Under Bushes"]: G.HolodrumPlainIsland, ["Holodrum Plain/Lower Holodrum Plain Gasha Spot/Dig It Up"]: G.SouthHolodrumPlainGasha, ["Holodrum Plain/Onox Gasha Spot/Dig It Up"]: G.OnoxGasha, ["Spool Swamp/Spool Swamp North Gasha Spot/Near Keyhole"]: G.SwampNorthGashaSpot, ["Spool Swamp/Spool Swamp South Gasha Spot/Near Portal"]: G.SwampSouthGashaSpot, ["Sunken City/Sunken City Gasha Spot/Near Master Diver"]: G.SunkenGashaSpot, ["Mount Cucco/Mount Cucco Gasha Spot/Behind Mushrooms"]: G.MtCuccoGasha, ["Goron Mountain/Goron Mountain West Gasha Spot/Dig It Up"]: G.GoronGashaWest, ["Goron Mountain/Goron Mountain East Gasha Spot/Under Rocks"]: G.GoronGashaEast, ["Samasa Desert/Samasa Desert Gasha Spot/Surrounded by Cacti"]: G.SamasaDesertGasha, ["Tarm Ruins/Tarm Ruins Gasha Spot/Dig It Up"]: G.TarmGasha};
G.DataStorageLocationTable = {["Planted Mount Cucco Gasha Spot"]: "@Mount Cucco/Mount Cucco Gasha Spot/Behind Mushrooms", ["Harvested Mount Cucco Gasha Spot"]: "@Mount Cucco/Mount Cucco Gasha Spot/Harvested", ["Planted Tarm Ruins Gasha Spot"]: "@Tarm Ruins/Tarm Ruins Gasha Spot/Dig It Up", ["Harvested Tarm Ruins Gasha Spot"]: "@Tarm Ruins/Tarm Ruins Gasha Spot/Harvested", ["Planted Goron Mountain West Gasha Spot"]: "@Goron Mountain/Goron Mountain West Gasha Spot/Dig It Up", ["Harvested Goron Mountain West Gasha Spot"]: "@Goron Mountain/Goron Mountain West Gasha Spot/Harvested", ["Planted Goron Mountain East Gasha Spot"]: "@Goron Mountain/Goron Mountain East Gasha Spot/Under Rocks", ["Harvested Goron Mountain East Gasha Spot"]: "@Goron Mountain/Goron Mountain East Gasha Spot/Harvested", ["Planted Onox Gasha Spot"]: "@Holodrum Plain/Onox Gasha Spot/Dig It Up", ["Harvested Onox Gasha Spot"]: "@Holodrum Plain/Onox Gasha Spot/Harvested", ["Planted Sunken City Gasha Spot"]: "@Sunken City/Sunken City Gasha Spot/Near Master Diver", ["Harvested Sunken City Gasha Spot"]: "@Sunken City/Sunken City Gasha Spot/Harvested", ["Planted Holodrum Plain Island Gasha Spot"]: "@Holodrum Plain/Holodrum Plain Island Gasha Spot/Under Bushes", ["Harvested Holodrum Plain Island Gasha Spot"]: "@Holodrum Plain/Holodrum Plain Island Gasha Spot/Harvested", ["Planted Spool Swamp North Gasha Spot"]: "@Spool Swamp/Spool Swamp North Gasha Spot/Near Keyhole", ["Harvested Spool Swamp North Gasha Spot"]: "@Spool Swamp/Spool Swamp North Gasha Spot/Harvested", ["Planted Eyeglass Lake Gasha Spot"]: "@North Horon/Eyeglass Lake Gasha Spot/Near D5", ["Harvested Eyeglass Lake Gasha Spot"]: "@North Horon/Eyeglass Lake Gasha Spot/Harvested", ["Planted Lower Holodrum Plain Gasha Spot"]: "@Holodrum Plain/Lower Holodrum Plain Gasha Spot/Dig It Up", ["Harvested Lower Holodrum Plain Gasha Spot"]: "@Holodrum Plain/Lower Holodrum Plain Gasha Spot/Harvested", ["Planted North Horon Gasha Spot"]: "@North Horon/North Horon Gasha Spot/Near Impa", ["Harvested North Horon Gasha Spot"]: "@North Horon/North Horon Gasha Spot/Harvested", ["Planted Eastern Suburbs Gasha Spot"]: "@Eastern Suburbs/Eastern Suburbs Gasha Spot/Under Bushes", ["Harvested Eastern Suburbs Gasha Spot"]: "@Eastern Suburbs/Eastern Suburbs Gasha Spot/Harvested", ["Planted Spool Swamp South Gasha Spot"]: "@Spool Swamp/Spool Swamp South Gasha Spot/Near Portal", ["Harvested Spool Swamp South Gasha Spot"]: "@Spool Swamp/Spool Swamp South Gasha Spot/Harvested", ["Planted Samasa Desert Gasha Spot"]: "@Samasa Desert/Samasa Desert Gasha Spot/Surrounded by Cacti", ["Harvested Samasa Desert Gasha Spot"]: "@Samasa Desert/Samasa Desert Gasha Spot/Harvested", ["Planted Western Coast Gasha Spot"]: "@Western Coast/Western Coast Gasha Spot/Near Graveyard", ["Harvested Western Coast Gasha Spot"]: "@Western Coast/Western Coast Gasha Spot/Harvested", ["Planted Horon Village Gasha Spot"]: "@Horon Village/Horon Village Gasha Spot/Near Mayor", ["Harvested Horon Village Gasha Spot"]: "@Horon Village/Horon Village Gasha Spot/Harvested"};
G.DataStorageItemTable = {["Golden Octorock Beaten"]: G.GoldenOctorok, ["Golden Moblin Beaten"]: G.GoldenMoblin, ["Golden Darknut Beaten"]: G.GoldenDarknut, ["Golden Lynel Beaten"]: G.GoldenLynel, ["Obtained Bombs"]: G.Bombs, ["Obtained Ember"]: G.EmberSeeds, ["Obtained Scent"]: G.ScentSeeds, ["Obtained Pegasus"]: G.PegasusSeeds, ["Obtained Gale"]: G.GaleSeeds, ["Obtained Mystery"]: G.MysterySeeds, ["Blew Up Volcano"]: G.EventFireworks};
G.EventTable = {["@Snake's Remains/Reach the Rupee Room/"]: G.EventSnakeRupees, ["@Ancient Ruins/Reach the Rupee Room/1F"]: G.EventAncientRupees};
G.DefaultAutoCollectLocationTable = {["Lost Woods/Lost Woods/Lost Woods: Pedestal Item"]: {1: "@Lost Woods/Pedestal Sequence/Serenade the Scrub"}, ["North Horon/Golden Beasts Reward/North Horon: Golden Beasts Old Man"]: {1: G.GoldenDarknut, 2: G.GoldenLynel, 3: G.GoldenOctorok, 4: G.GoldenMoblin}};
G.DefaultSeasons = {["north_horon_season"]: 3, ["suburbs_season"]: 2, ["wow_season"]: 1, ["plain_season"]: 0, ["swamp_season"]: 2, ["sunken_season"]: 1, ["lost_woods_season"]: 2, ["tarm_ruins_season"]: 0, ["coast_season"]: 3, ["remains_season"]: 3, ["horon_village_season"]: 4};
G.AutoCollectLocationTable = {"Any": G.DefaultAutoCollectLocationTable};
G.StartLocationMapping = {[0]: {1: 0x0B6, 2: "@Horon Village/Horon Tree/Horon Village: Seed Tree"}, [1]: {1: 0x05D, 2: "@Sunken City/Sunken City Tree/Sunken City: Seed Tree"}, [2]: {1: 0x105}, [3]: {1: 0x0EE}, [4]: {1: 0x083, 2: "@Tarm Ruins/Tarm Ruins Tree/Tarm Ruins: Seed Tree"}};
G.NatzuIDs = {1: 0x46, 2: 0x47, 3: 0x48, 4: 0x49, 5: 0x4A, 6: 0x4B, 7: 0x4C, 8: 0x56, 9: 0x57, 10: 0x58, 11: 0x59, 12: 0x5A, 13: 0x69, 14: 0x6A, 15: 0x79, 16: 0x7A};
G.CurrentLocationMapping = {[0x0B6]: {1: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x096]: {1: DungeonEnt_6("d1", "@North Horon/Enter D1/Gnarled Root Dungeon"), 2: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x097]: {1: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x0A6]: {1: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x08A]: {1: DungeonEnt_6("d5", "@North Horon/Enter D5/Unicorn's Cave"), 2: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x0B9]: {1: Portal_12(G.EyeglassLakePortalSelector, G.EyeglassLakePortalSelectorHidden), 2: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x09A]: {1: Portal_12(G.EasternSuburbsPortalSelector, G.EasternSuburbsPortalSelectorHidden), 2: SeeSeason_3(G.NorthHoronSeason, G.NorthHoronSeasonHidden)}, [0x0C6]: {1: SeeSeason_3(G.HoronVillageSeason, G.HoronVillageSeasonHidden)}, [0x0C5]: {1: SeeSeason_3(G.HoronVillageSeason, G.HoronVillageSeasonHidden)}, [0x0F7]: {1: SeeSeason_3(G.HoronVillageSeason, G.HoronVillageSeasonHidden)}, [0x0E9]: {1: SeeSeason_3(G.HoronVillageSeason, G.HoronVillageSeasonHidden)}, [0x3AB]: {1: Portal_12(G.HoronVillagePortalSelector, G.HoronVillagePortalSelectorHidden)}, [0x0C4]: {1: SeeSeason_3(G.WesternCoastSeason, G.WesternCoastSeasonHidden)}, [0x0D4]: {1: DungeonEnt_6("d0", "@Western Coast/Enter D0/Hero's Cave"), 2: SeeSeason_3(G.WesternCoastSeason, G.WesternCoastSeasonHidden)}, [0x0D0]: {1: DungeonEnt_6("d7", "@Western Coast/Enter D7/Explorer's Crypt"), 2: SeeSeason_3(G.WesternCoastSeason, G.WesternCoastSeasonHidden)}, [0x0E2]: {1: SeeSeason_3(G.WesternCoastSeason, G.WesternCoastSeasonHidden)}, [0x0EA]: {1: SeeSeason_3(G.EasternSuburbsSeason, G.EasternSuburbsSeasonHidden)}, [0x09B]: {1: SeeSeason_3(G.EasternSuburbsSeason, G.EasternSuburbsSeasonHidden)}, [0x07C]: {1: SeeSeason_3(G.EasternSuburbsSeason, G.EasternSuburbsSeasonHidden)}, [0x08C]: {1: SeeSeason_3(G.EasternSuburbsSeason, G.EasternSuburbsSeasonHidden)}, [0x09D]: {1: SeeSeason_3(G.EasternSuburbsSeason, G.EasternSuburbsSeasonHidden)}, [0x08F]: {1: SeeSeason_3(G.EasternSuburbsSeason, G.EasternSuburbsSeasonHidden)}, [0x0CF]: {1: DungeonEnt_6("lc", "@Western Coast/Enter D0 (Linked)/Hero's Cave (Linked)")}, [0x09E]: {1: SeeSeason_3(G.WoodsOfWinterSeason, G.WoodsOfWinterSeasonHidden)}, [0x08D]: {1: DungeonEnt_6("d2", "@Woods of Winter/Enter D2/Snake's Remains"), 2: SeeSeason_3(G.WoodsOfWinterSeason, G.WoodsOfWinterSeasonHidden)}, [0x08E]: {1: SeeSeason_3(G.WoodsOfWinterSeason, G.WoodsOfWinterSeasonHidden)}, [0x07D]: {1: SeeSeason_3(G.WoodsOfWinterSeason, G.WoodsOfWinterSeasonHidden)}, [0x07E]: {1: SeeSeason_3(G.WoodsOfWinterSeason, G.WoodsOfWinterSeasonHidden)}, [0x07F]: {1: SeeSeason_3(G.WoodsOfWinterSeason, G.WoodsOfWinterSeasonHidden)}, [0x087]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x086]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x095]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x0A5]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x0B3]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x093]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x045]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x055]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x066]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x068]: {1: SeeSeason_3(G.HolodrumPlainSeason, G.HolodrumPlainSeasonHidden)}, [0x083]: {1: SeeSeason_3(G.SpoolSwampSeason, G.SpoolSwampSeasonHidden)}, [0x073]: {1: SeeSeason_3(G.SpoolSwampSeason, G.SpoolSwampSeasonHidden)}, [0x0B2]: {1: SeeSeason_3(G.SpoolSwampSeason, G.SpoolSwampSeasonHidden)}, [0x060]: {1: DungeonEnt_6("d3", "@Spool Swamp/Enter D3/Poison Moth's Lair")}, [0x0B0]: {1: Portal_12(G.SpoolSwampPortalSelector, G.SpoolSwampPortalSelectorHidden), 2: SeeSeason_3(G.SpoolSwampSeason, G.SpoolSwampSeasonHidden)}, [0x048]: {1: Natzu_15()}, [0x04C]: {1: Natzu_15()}, [0x056]: {1: Natzu_15()}, [0x058]: {1: Natzu_15()}, [0x07A]: {1: Natzu_15()}, [0x05D]: {1: SeeSeason_3(G.SunkenCitySeason, G.SunkenCitySeasonHidden)}, [0x02B]: {1: SeeSeason_3(G.SunkenCitySeason, G.SunkenCitySeasonHidden)}, [0x03B]: {1: SeeSeason_3(G.SunkenCitySeason, G.SunkenCitySeasonHidden)}, [0x01D]: {1: DungeonEnt_6("d4", "@Mount Cucco/Enter D4/Dancing Dragon Dungeon"), 2: SeeSeason_3(G.SunkenCitySeason, G.SunkenCitySeasonHidden)}, [0x01E]: {1: Portal_12(G.MtCuccoPortalSelector, G.MtCuccoPortalSelectorHidden), 2: SeeSeason_3(G.SunkenCitySeason, G.SunkenCitySeasonHidden)}, [0x063]: {1: SeeSeason_3(G.LostWoodsSeason, G.LostWoodsSeasonHidden)}, [0x020]: {1: SeeSeason_3(G.LostWoodsSeason, G.LostWoodsSeasonHidden)}, [0x040]: {1: SeeSeason_3(G.LostWoodsSeason, G.LostWoodsSeasonHidden)}, [0x010]: {1: SeeSeason_3(G.TarmRuinsSeason, G.TarmRuinsSeasonHidden), 2: Custom_19(function () {
R.method(G.Tracker, "FindObjectForCode", "@Lost Woods/Lost Woods Sequence/Shield the Scrub")["AvailableChestCount"] = 0;
})}, [0x000]: {1: DungeonEnt_6("d6", "@Tarm Ruins/Enter D6/Ancient Ruins"), 2: SeeSeason_3(G.TarmRuinsSeason, G.TarmRuinsSeasonHidden)}, [0x035]: {1: SeeSeason_3(G.TempleRemainsSeason, G.TempleRemainsSeasonHidden)}, [0x037]: {1: SeeSeason_3(G.TempleRemainsSeason, G.TempleRemainsSeasonHidden)}, [0x025]: {1: Portal_12(G.LowerRemainsPortalSelector, G.LowerRemainsPortalSelectorHidden), 2: SeeSeason_3(G.TempleRemainsSeason, G.TempleRemainsSeasonHidden)}, [0x004]: {1: SeeSeason_3(G.TempleRemainsSeason, G.TempleRemainsSeasonHidden)}, [0x3A8]: {1: Portal_12(G.UpperRemainsPortalSelector, G.UpperRemainsPortalSelectorHidden)}, [0x105]: {1: Portal_12(G.MountainPortalSelector, G.MountainPortalSelectorHidden)}, [0x157]: {1: Portal_12(G.MarketPortalSelector, G.MarketPortalSelectorHidden)}, [0x153]: {1: Portal_12(G.SubrosiaVillagePortalSelector, G.SubrosiaVillagePortalSelectorHidden)}, [0x172]: {1: Portal_12(G.PiratesPortalSelector, G.PiratesPortalSelectorHidden)}, [0x14A]: {1: Portal_12(G.FurnacePortalSelector, G.FurnacePortalSelectorHidden)}, [0x113]: {1: Portal_12(G.VolcanoPortalSelector, G.VolcanoPortalSelectorHidden)}, [0x120]: {1: Portal_12(G.D8PortalSelector, G.D8PortalSelectorHidden)}, [0x100]: {1: DungeonEnt_6("d8", "@Subrosia/Enter D8/Sword and Shield Maze")}, [0x404]: {1: Autotab_1({1: "Hero's Cave"}), 2: DungeonIn_9("d0", "@Hero's Cave/Exit the Dungeon/")}, [0x405]: {1: Autotab_1({1: "Hero's Cave"})}, [0x406]: {1: DungeonIn_9("d0", "@Hero's Cave/Exit the Dungeon/")}, [0x530]: {1: Autotab_1({1: "Hero's Cave (Linked)"}), 2: DungeonIn_9("lc", "@Hero's Cave (Linked)/Exit the Dungeon/")}, [0x52C]: {1: Autotab_1({1: "Hero's Cave (Linked)"})}, [0x534]: {1: DungeonIn_9("lc", "@Hero's Cave (Linked)/Exit the Dungeon/")}, [0x41C]: {1: Autotab_1({1: "Gnarled Root Dungeon"}), 2: DungeonIn_9("d1")}, [0x412]: {1: Boss_16("d1", "@Gnarled Root Dungeon/See the Boss/")}, [0x439]: {1: Autotab_1({1: "Snake's Remains", 2: "Snake's Remains Front"}), 2: DungeonIn_9("d2", "@Snake's Remains/Exit the Dungeon/")}, [0x42E]: {1: Custom_19(function () {
R.method(G.Tracker, "FindObjectForCode", G.EventSnakeRupees)["Active"] = true;
})}, [0x437]: {1: Autotab_1({1: "Snake's Remains", 2: "Snake's Remains Front"})}, [0x433]: {1: Autotab_1({1: "Snake's Remains", 2: "Snake's Remains Front"})}, [0x432]: {1: Autotab_1({1: "Snake's Remains", 2: "Snake's Remains Front"})}, [0x421]: {1: Autotab_1({1: "Snake's Remains", 2: "Snake's Remains Back"})}, [0x61E]: {1: Autotab_1({1: "Snake's Remains", 2: "Snake's Remains Back"})}, [0x429]: {1: Boss_16("d2", "@Snake's Remains/See the Boss/")}, [0x42C]: {1: DungeonIn_9("d2", "@Snake's Remains/Exit the Dungeon/")}, [0x44B]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"}), 2: DungeonIn_9("d3")}, [0x441]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"})}, [0x452]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair 1F"})}, [0x63B]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"})}, [0x43E]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair 1F"})}, [0x63D]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"})}, [0x43F]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair 1F"})}, [0x44A]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"})}, [0x459]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair 1F"})}, [0x448]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"})}, [0x457]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair 1F"})}, [0x453]: {1: Boss_16("d3", "@Poison Moth's Lair/See the Boss/"), 2: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair 1F"})}, [0x443]: {1: Autotab_1({1: "Poison Moth's Lair", 2: "Poison Moth's Lair B1F"})}, [0x481]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 2F"}), 2: DungeonIn_9("d4")}, [0x479]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 2F"})}, [0x466]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 1F"})}, [0x477]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 2F"})}, [0x465]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 1F"})}, [0x46A]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 1F"})}, [0x469]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 1F"})}, [0x461]: {1: Autotab_1({1: "Dancing Dragon Dungeon", 2: "Dancing Dragon Dungeon 2F"})}, [0x45F]: {1: Boss_16("d4", "@Dancing Dragon Dungeon/See the Boss/")}, [0x4A7]: {1: Autotab_1({1: "Unicorn's Cave"}), 2: DungeonIn_9("d5")}, [0x48C]: {1: Boss_16("d5", "@Unicorn's Cave/See the Boss/")}, [0x4BA]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 1F, 2F"}), 2: DungeonIn_9("d6")}, [0x4BB]: {1: Custom_19(function () {
R.method(G.Tracker, "FindObjectForCode", G.EventAncientRupees)["Active"] = true;
})}, [0x4C2]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 1F, 2F"})}, [0x4CC]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 3F, 4F, 5F"})}, [0x4CF]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 3F, 4F, 5F"})}, [0x4C6]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 1F, 2F"})}, [0x4C5]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 1F, 2F"})}, [0x4CE]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 3F, 4F, 5F"})}, [0x4CB]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 3F, 4F, 5F"})}, [0x4C8]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 3F, 4F, 5F"})}, [0x4C1]: {1: Autotab_1({1: "Ancient Ruins", 2: "Ancient Ruins 1F, 2F"})}, [0x4D5]: {1: Boss_16("d6", "@Ancient Ruins/See the Boss/")}, [0x55B]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt 1F, B1F"}), 2: DungeonIn_9("d7")}, [0x54A]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt 1F, B1F"})}, [0x539]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt B2F"})}, [0x547]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt 1F, B1F"})}, [0x537]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt B2F"})}, [0x54C]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt 1F, B1F"})}, [0x53C]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt B2F"})}, [0x542]: {1: Autotab_1({1: "Explorer's Crypt", 2: "Explorer's Crypt B2F"})}, [0x550]: {1: Boss_16("d7", "@Explorer's Crypt/See the Boss/")}, [0x587]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"}), 2: DungeonIn_9("d8")}, [0x577]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x55E]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x563]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x75D]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x75C]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x569]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x56E]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x58B]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x573]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x58D]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x574]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x58E]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x571]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x58C]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x572]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x56C]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x58A]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x584]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x589]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x588]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x583]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze 1F"})}, [0x56B]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x568]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x56A]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x567]: {1: Autotab_1({1: "Sword and Shield Maze", 2: "Sword and Shield Maze B1F"})}, [0x564]: {1: Boss_16("d8", "@Sword and Shield Maze/See the Boss/")}, [0x59D]: {1: Custom_19(function () {
R.method(G.Tracker, "FindObjectForCode", "onox")["Active"] = true;
})}};
G.JewelKeys = {1: G.RoundJewel, 2: G.SquareJewel, 3: G.PyramidJewel, 4: G.XJewel};
G.LostWoodsDefault = {1: 3, 2: 2, 3: 0, 4: 1};
G.ShopPrices = {[G.HoronShopPrice]: 0, [G.AdvanceShopPrice]: 0, [G.MemberShopPrice]: 0, [G.SyrupShopPrice]: 0, [G.SpoolSwampScrubPrice]: 0, [G.SamasaCaveScrubPrice]: 0, [G.D2ScrubPrice]: 0, [G.D4ScrubPrice]: 0, [G.SubrosianMarketPrice]: 0};
G.OldMenValues = {[G.OldManHoron]: {1: 0, 2: G.EventHoronOldMan}, [G.OldManD1]: {1: 0, 2: G.EventNorthHoronOldMan}, [G.OldManHolly]: {1: 0, 2: G.EventSuburbsOldMan}, [G.OldManBlaino]: {1: 0, 2: G.EventNorthHolPlainOldMan}, [G.OldManRuul]: {1: 0, 2: G.EventSouthHolPlainOldMan}, [G.OldManGoron]: {1: 0, 2: G.EventGoronOldMan}, [G.OldManD6]: {1: 0, 2: G.EventTarmOldMan}, [G.OldManWestCoast]: {1: 0, 2: G.EventCoastOldMan}};
G.RegionToSeasonMapping = {["EYEGLASS_LAKE"]: G.NorthHoronSeasonHidden, ["EASTERN_SUBURBS"]: G.EasternSuburbsSeasonHidden, ["WOODS_OF_WINTER"]: G.WoodsOfWinterSeasonHidden, ["HOLODRUM_PLAIN"]: G.HolodrumPlainSeasonHidden, ["SPOOL_SWAMP"]: G.SpoolSwampSeasonHidden, ["SUNKEN_CITY"]: G.SunkenCitySeasonHidden, ["LOST_WOODS"]: G.LostWoodsSeasonHidden, ["TARM_RUINS"]: G.TarmRuinsSeasonHidden, ["WESTERN_COAST"]: G.WesternCoastSeasonHidden, ["TEMPLE_REMAINS"]: G.TempleRemainsSeasonHidden, ["HORON_VILLAGE"]: G.HoronVillageSeasonHidden};
G.LinkedCaveMapping = {[G.LinkedEnum["Disabled"]]: 0, [G.LinkedEnum["Samasa"]]: 1, [G.LinkedEnum["NoAltEnt"]]: 1, [G.LinkedEnum["HerosCave"]]: 2};
G.PortalDictionary = {["eastern suburbs portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["spool swamp portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["eastern suburbs portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["eyeglass lake portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["eastern suburbs portal"]: 8, ["spool swamp portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["horon village portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["eastern suburbs portal"]: 8, ["spool swamp portal"]: 9, ["eyeglass lake portal"]: 10, ["mt. cucco portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["mt. cucco portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["eastern suburbs portal"]: 8, ["spool swamp portal"]: 9, ["eyeglass lake portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["temple remains lower portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["eastern suburbs portal"]: 8, ["spool swamp portal"]: 9, ["eyeglass lake portal"]: 10, ["mt. cucco portal"]: 11, ["horon village portal"]: 12, ["temple remains upper portal"]: 13}, ["temple remains upper portal"]: {["unknown"]: 0, ["volcanoes east portal"]: 1, ["subrosia market portal"]: 2, ["great furnace portal"]: 3, ["strange brothers portal"]: 4, ["house of pirates portal"]: 5, ["volcanoes west portal"]: 6, ["d8 entrance portal"]: 7, ["eastern suburbs portal"]: 8, ["spool swamp portal"]: 9, ["eyeglass lake portal"]: 10, ["mt. cucco portal"]: 11, ["horon village portal"]: 12, ["temple remains lower portal"]: 13}, ["volcanoes east portal"]: {["subrosia market portal"]: 0, ["great furnace portal"]: 1, ["strange brothers portal"]: 2, ["house of pirates portal"]: 3, ["volcanoes west portal"]: 4, ["d8 entrance portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["subrosia market portal"]: {["volcanoes east portal"]: 0, ["great furnace portal"]: 1, ["strange brothers portal"]: 2, ["house of pirates portal"]: 3, ["volcanoes west portal"]: 4, ["d8 entrance portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["great furnace portal"]: {["volcanoes east portal"]: 0, ["subrosia market portal"]: 1, ["strange brothers portal"]: 2, ["house of pirates portal"]: 3, ["volcanoes west portal"]: 4, ["d8 entrance portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["strange brothers portal"]: {["volcanoes east portal"]: 0, ["subrosia market portal"]: 1, ["great furnace portal"]: 2, ["house of pirates portal"]: 3, ["volcanoes west portal"]: 4, ["d8 entrance portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["house of pirates portal"]: {["volcanoes east portal"]: 0, ["subrosia market portal"]: 1, ["great furnace portal"]: 2, ["strange brothers portal"]: 3, ["volcanoes west portal"]: 4, ["d8 entrance portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["volcanoes west portal"]: {["volcanoes east portal"]: 0, ["subrosia market portal"]: 1, ["great furnace portal"]: 2, ["strange brothers portal"]: 3, ["house of pirates portal"]: 4, ["d8 entrance portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}, ["d8 entrance portal"]: {["volcanoes east portal"]: 0, ["subrosia market portal"]: 1, ["great furnace portal"]: 2, ["strange brothers portal"]: 3, ["house of pirates portal"]: 4, ["volcanoes west portal"]: 5, ["unknown"]: 6, ["eastern suburbs portal"]: 7, ["spool swamp portal"]: 8, ["eyeglass lake portal"]: 9, ["mt. cucco portal"]: 10, ["horon village portal"]: 11, ["temple remains lower portal"]: 12, ["temple remains upper portal"]: 13}};
G.PortalMapping = {["eastern suburbs portal"]: G.EasternSuburbsPortalSelectorHidden, ["spool swamp portal"]: G.SpoolSwampPortalSelectorHidden, ["eyeglass lake portal"]: G.EyeglassLakePortalSelectorHidden, ["mt. cucco portal"]: G.MtCuccoPortalSelectorHidden, ["horon village portal"]: G.HoronVillagePortalSelectorHidden, ["temple remains lower portal"]: G.LowerRemainsPortalSelectorHidden, ["temple remains upper portal"]: G.UpperRemainsPortalSelectorHidden, ["volcanoes east portal"]: G.MountainPortalSelectorHidden, ["subrosia market portal"]: G.MarketPortalSelectorHidden, ["great furnace portal"]: G.FurnacePortalSelectorHidden, ["strange brothers portal"]: G.SubrosiaVillagePortalSelectorHidden, ["house of pirates portal"]: G.PiratesPortalSelectorHidden, ["volcanoes west portal"]: G.VolcanoPortalSelectorHidden, ["d8 entrance portal"]: G.D8PortalSelectorHidden};
G.DungeonDictionary = {["d0"]: 1, ["d11"]: 2, ["d1"]: 3, ["d2"]: 4, ["d3"]: 5, ["d4"]: 6, ["d5"]: 7, ["d6"]: 8, ["d7"]: 9, ["d8"]: 10};
G.DungeonList = {1: "d0", 2: "lc", 3: "d1", 4: "d2", 5: "d3", 6: "d4", 7: "d5", 8: "d6", 9: "d7", 10: "d8"};
G.DungeonMapping = {["d0"]: "d0_ent_selector_hidden", ["d11"]: "lc_ent_selector_hidden", ["d1"]: "d1_ent_selector_hidden", ["d2"]: "d2_ent_selector_hidden", ["d3"]: "d3_ent_selector_hidden", ["d4"]: "d4_ent_selector_hidden", ["d5"]: "d5_ent_selector_hidden", ["d6"]: "d6_ent_selector_hidden", ["d7"]: "d7_ent_selector_hidden", ["d8"]: "d8_ent_selector_hidden"};
G.EssencesInWorld = {["Fertile Soil"]: true, ["Gift of Time"]: true, ["Bright Sun"]: true, ["Soothing Rain"]: true, ["Nurturing Warmth"]: true, ["Blowing Wind"]: true, ["Seed of Life"]: true, ["Changing Seasons"]: true};
G.EssenceTable = {1: {1: "Fertile Soil", 2: "d1_label"}, 2: {1: "Gift of Time", 2: "d2_label"}, 3: {1: "Bright Sun", 2: "d3_label"}, 4: {1: "Soothing Rain", 2: "d4_label"}, 5: {1: "Nurturing Warmth", 2: "d5_label"}, 6: {1: "Blowing Wind", 2: "d6_label"}, 7: {1: "Seed of Life", 2: "d7_label"}, 8: {1: "Changing Seasons", 2: "d8_label"}};
G.EssenceMapping = {[G.D1Essence]: 1, [G.D2Essence]: 2, [G.D3Essence]: 3, [G.D4Essence]: 4, [G.D5Essence]: 5, [G.D6Essence]: 6, [G.D7Essence]: 7, [G.D8Essence]: 8};
G.SeedMapping = {[0]: G.EmberSeeds, [1]: G.ScentSeeds, [2]: G.PegasusSeeds, [3]: G.GaleSeeds, [4]: G.MysterySeeds};
G.IndexToSeason = {[0]: G.Spring, [1]: G.Summer, [2]: G.Autumn, [3]: G.Winter, [4]: G.UnknownSeason};
G.BossLogic = {};
G.SeeSeasonVars = {1: {1: "see horon village", 2: G.HoronVillageSeason, 3: "@Horon Village/See the Season/Horon Village"}, 2: {1: "see north horon", 2: G.NorthHoronSeason, 3: "@North Horon/See the Season/North Horon"}, 3: {1: "see eastern suburbs", 2: G.EasternSuburbsSeason, 3: "@Eastern Suburbs/See the Season/Eastern Suburbs"}, 4: {1: "see woods of winter", 2: G.WoodsOfWinterSeason, 3: "@Woods of Winter/See the Season/Woods of Winter"}, 5: {1: "see holodrum plain", 2: G.HolodrumPlainSeason, 3: "@Holodrum Plain/See the Season/Holodrum Plain"}, 6: {1: "see lost woods", 2: G.LostWoodsSeason, 3: "@Lost Woods/See the Season/Lost Woods"}, 7: {1: "see tarm ruins", 2: G.TarmRuinsSeason, 3: "@Tarm Ruins/See the Season/Tarm Ruins"}, 8: {1: "see spool swamp", 2: G.SpoolSwampSeason, 3: "@Spool Swamp/See the Season/Spool Swamp"}, 9: {1: "see sunken city", 2: G.SunkenCitySeason, 3: "@Sunken City/See the Season/Sunken City"}, 10: {1: "see western coast", 2: G.WesternCoastSeason, 3: "@Western Coast/See the Season/Western Coast"}, 11: {1: "see temple remains", 2: G.TempleRemainsSeason, 3: "@Temple Remains/See the Season/Temple Remains"}};
G.DungeonSetVars = {1: {1: "d0 entrance selector", 2: G.D0EntranceSelector, 3: "@Western Coast/Enter D0/Hero's Cave"}, 2: {1: "lc entrance selector", 2: G.LCEntranceSelector, 3: "@Western Coast/Enter D0 (Linked)/Hero's Cave (Linked)"}, 3: {1: "d1 entrance selector", 2: G.D1EntranceSelector, 3: "@North Horon/Enter D1/Gnarled Root Dungeon"}, 4: {1: "d2 entrance selector", 2: G.D2EntranceSelector, 3: "@Woods of Winter/Enter D2/Snake's Remains"}, 5: {1: "d3 entrance selector", 2: G.D3EntranceSelector, 3: "@Spool Swamp/Enter D3/Poison Moth's Lair"}, 6: {1: "d4 entrance selector", 2: G.D4EntranceSelector, 3: "@Mount Cucco/Enter D4/Dancing Dragon Dungeon"}, 7: {1: "d5 entrance selector", 2: G.D5EntranceSelector, 3: "@North Horon/Enter D5/Unicorn's Cave"}, 8: {1: "d6 entrance selector", 2: G.D6EntranceSelector, 3: "@Tarm Ruins/Enter D6/Ancient Ruins"}, 9: {1: "d7 entrance selector", 2: G.D7EntranceSelector, 3: "@Western Coast/Enter D7/Explorer's Crypt"}, 10: {1: "d8 entrance selector", 2: G.D8EntranceSelector, 3: "@Subrosia/Enter D8/Sword and Shield Maze"}};
G.PortalSetVars = {1: {1: "eastern suburbs portal", 2: G.EasternSuburbsPortalSelector, 3: "@Eastern Suburbs/Eastern Suburbs Portal/"}, 2: {1: "spool swamp portal", 2: G.SpoolSwampPortalSelector, 3: "@Spool Swamp/Spool Swamp Portal/"}, 3: {1: "eyeglass lake portal", 2: G.EyeglassLakePortalSelector, 3: "@North Horon/Eyeglass Lake Portal/"}, 4: {1: "mt. cucco portal", 2: G.MtCuccoPortalSelector, 3: "@Mount Cucco/Mt. Cucco Portal/"}, 5: {1: "horon village portal", 2: G.HoronVillagePortalSelector, 3: "@Horon Village/Horon Portal/"}, 6: {1: "temple remains lower portal", 2: G.LowerRemainsPortalSelector, 3: "@Temple Remains/Temple Remains Lower Portal/"}, 7: {1: "temple remains upper portal", 2: G.UpperRemainsPortalSelector, 3: "@Temple Remains/Temple Remains Upper Portal/"}, 8: {1: "volcanoes east portal", 2: G.MountainPortalSelector, 3: "@Subrosia/Subrosian Mountain Portal/"}, 9: {1: "subrosia market portal", 2: G.MarketPortalSelector, 3: "@Subrosia/Subrosian Market Portal/"}, 10: {1: "great furnace portal", 2: G.FurnacePortalSelector, 3: "@Subrosia/Furnace Portal/"}, 11: {1: "strange brothers portal", 2: G.SubrosiaVillagePortalSelector, 3: "@Subrosia/Subrosian Village Portal/"}, 12: {1: "house of pirates portal", 2: G.PiratesPortalSelector, 3: "@Subrosia/Pirate Portal/"}, 13: {1: "volcanoes west portal", 2: G.VolcanoPortalSelector, 3: "@Subrosia/Subrosian Volcano Portal/"}, 14: {1: "d8 entrance portal", 2: G.D8PortalSelector, 3: "@Subrosia/D8 Portal/"}};
G.DungeonNumberWatch = {1: "dungeon_number_setting", 2: "d0_ent_selector", 3: "d11_ent_selector", 4: "d1_ent_selector", 5: "d2_ent_selector", 6: "d3_ent_selector", 7: "d4_ent_selector", 8: "d5_ent_selector", 9: "d6_ent_selector", 10: "d7_ent_selector", 11: "d8_ent_selector"};
G.DungeonImageDict = {[0]: {1: "images/labels/DX_unknown.png", 2: "images/labels/DX_unknown.png", 3: "images/labels/DX_unknown_alert.png", 4: "images/labels/DX_unknown_alert.png"}, [1]: {1: "images/labels/d0_entrance.png", 2: "images/labels/d0_entrance_alt.png", 3: "images/labels/d0_entrance_alert.png", 4: "images/labels/d0_entrance_alt_alert.png"}, [2]: {1: "images/labels/LC_entrance.png", 2: "images/labels/LC_entrance_alt.png", 3: "images/labels/LC_entrance_alert.png", 4: "images/labels/LC_entrance_alt_alert.png"}, [3]: {1: "images/labels/D1_entrance.png", 2: "images/labels/D1_entrance_alt.png", 3: "images/labels/D1_entrance_alert.png", 4: "images/labels/D1_entrance_alt_alert.png"}, [4]: {1: "images/labels/D2_entrance.png", 2: "images/labels/D2_entrance_alt.png", 3: "images/labels/D2_entrance_alert.png", 4: "images/labels/D2_entrance_alt_alert.png"}, [5]: {1: "images/labels/D3_entrance.png", 2: "images/labels/D3_entrance_alt.png", 3: "images/labels/D3_entrance_alert.png", 4: "images/labels/D3_entrance_alt_alert.png"}, [6]: {1: "images/labels/D4_entrance.png", 2: "images/labels/D4_entrance_alt.png", 3: "images/labels/D4_entrance_alert.png", 4: "images/labels/D4_entrance_alt_alert.png"}, [7]: {1: "images/labels/D5_entrance.png", 2: "images/labels/D5_entrance_alt.png", 3: "images/labels/D5_entrance_alert.png", 4: "images/labels/D5_entrance_alt_alert.png"}, [8]: {1: "images/labels/D6_entrance.png", 2: "images/labels/D6_entrance_alt.png", 3: "images/labels/D6_entrance_alert.png", 4: "images/labels/D6_entrance_alt_alert.png"}, [9]: {1: "images/labels/D7_entrance.png", 2: "images/labels/D7_entrance_alt.png", 3: "images/labels/D7_entrance_alert.png", 4: "images/labels/D7_entrance_alt_alert.png"}, [10]: {1: "images/labels/D8_entrance.png", 2: "images/labels/D8_entrance_alt.png", 3: "images/labels/D8_entrance_alert.png", 4: "images/labels/D8_entrance_alt_alert.png"}};
G.DungeonLocationDict = {[0]: {1: "@Hero's Cave/Topmost Chest/", 2: "@Hero's Cave/Item in Basement Under Keese Room/", 3: "@Hero's Cave/Final Chest/", 4: "@Hero's Cave/Alternative Entrance Chest/"}, [11]: {1: "@Hero's Cave (Linked)/Alternative Entrance Chest/", 2: "@Hero's Cave (Linked)/First Reward/1F", 3: "@Hero's Cave (Linked)/Checkerboard Drop/2F", 4: "@Hero's Cave (Linked)/Second Reward/2F", 5: "@Hero's Cave (Linked)/Torch Chest/3F", 6: "@Hero's Cave (Linked)/Flooded Room Drop/3F", 7: "@Hero's Cave (Linked)/Third Reward/3F", 8: "@Hero's Cave (Linked)/Fourth Reward/4F", 9: "@Hero's Cave (Linked)/Gauntlet/5F", 10: "@Hero's Cave (Linked)/Boomerang Maze/5F", 11: "@Hero's Cave (Linked)/Final Reward/"}, [1]: {1: "@Gnarled Root Dungeon/Drop in Right Stalfos Room/", 2: "@Gnarled Root Dungeon/Chest in Left Stalfos Room/", 3: "@Gnarled Root Dungeon/Chest in Goriya Room/", 4: "@Gnarled Root Dungeon/Chest in Block-pushing Room/", 5: "@Gnarled Root Dungeon/Chest Near Railway Lever/", 6: "@Gnarled Root Dungeon/Chest Near Railway/", 7: "@Gnarled Root Dungeon/Hidden Chest Revealed by Button/", 8: "@Gnarled Root Dungeon/Item in Basement/", 9: "@Gnarled Root Dungeon/Chest in Floormaster Room/", 10: "@Gnarled Root Dungeon/See the Boss/", 11: "@Gnarled Root Dungeon/Boss Reward/Aquamentus", 12: "@Gnarled Root Dungeon/Fertile Soil/Essence"}, [2]: {1: "@Snake's Remains/Chest Left from Entrance/", 2: "@Snake's Remains/Drop in Left Rope Room/", 3: "@Snake's Remains/Chest in Right Rope Room/", 4: "@Snake's Remains/Chest Behind Pots in Hardhat Room/", 5: "@Snake's Remains/Chest in Distant Moblins Room/", 6: "@Snake's Remains/Wild Bombs (Hardhat)/", 7: "@Snake's Remains/Chest in Moving Blades Room/", 8: "@Snake's Remains/Business Scrub/", 9: "@Snake's Remains/Chest in Bomb Spiral Maze Room/", 10: "@Snake's Remains/Chest in Rollers Section/", 11: "@Snake's Remains/Wild Bombs (Pol's Voice)/", 12: "@Snake's Remains/Chest on Terrace/", 13: "@Snake's Remains/See the Boss/", 14: "@Snake's Remains/Boss Reward/King Dodongo", 15: "@Snake's Remains/Gift of Time/Essence"}, [3]: {1: "@Poison Moth's Lair/Chest in Watery Room/B1F", 2: "@Poison Moth's Lair/Chest Above West Trampoline & Owl/1F", 3: "@Poison Moth's Lair/Chest Above East Trampoline/1F", 4: "@Poison Moth's Lair/Chest in Roller Room/B1F", 5: "@Poison Moth's Lair/Chest in Moldorm Room/1F", 6: "@Poison Moth's Lair/Chest in Room Behind Hidden Cracked Wall/1F", 7: "@Poison Moth's Lair/Chest in Mimics Room/1F", 8: "@Poison Moth's Lair/Chest on Quicksand Terrace/B1F", 9: "@Poison Moth's Lair/Chest in Moving Blade Room/B1F", 10: "@Poison Moth's Lair/See the Boss/", 11: "@Poison Moth's Lair/Boss Reward/Mothula", 12: "@Poison Moth's Lair/Bright Sun/Essence"}, [4]: {1: "@Dancing Dragon Dungeon/Chest North of Entrance/2F", 2: "@Dancing Dragon Dungeon/Pots on Buttons Puzzle Drop/2F", 3: "@Dancing Dragon Dungeon/Chest in Southwest Quadrant of Beamos Room/1F", 4: "@Dancing Dragon Dungeon/Dark Room Chest/1F", 5: "@Dancing Dragon Dungeon/Chest in Water Donut Room/2F", 6: "@Dancing Dragon Dungeon/Pool Drop/2F", 7: "@Dancing Dragon Dungeon/Chest on Small Terrace/1F", 8: "@Dancing Dragon Dungeon/Business Scrub/1F", 9: "@Dancing Dragon Dungeon/Chest Revealed by Minecart Torches/1F", 10: "@Dancing Dragon Dungeon/Wild Ember Seeds/1F", 11: "@Dancing Dragon Dungeon/Crumbling Room Chest/1F", 12: "@Dancing Dragon Dungeon/Eye Diving Spot Item/1F", 13: "@Dancing Dragon Dungeon/See the Boss/", 14: "@Dancing Dragon Dungeon/Boss Reward/Gohma", 15: "@Dancing Dragon Dungeon/Soothing Rain/Essence"}, [5]: {1: "@Unicorn's Cave/Right Cart Chest/", 2: "@Unicorn's Cave/Gibdo Room Chest/", 3: "@Unicorn's Cave/Magnet Gloves Chest/", 4: "@Unicorn's Cave/Chest Left from Entrance/", 5: "@Unicorn's Cave/Quicksand Spiral Chest/", 6: "@Unicorn's Cave/Terrace Chest/", 7: "@Unicorn's Cave/Armos Puzzle Room/Item", 8: "@Unicorn's Cave/Armos Puzzle Room/Ember Seeds", 9: "@Unicorn's Cave/Magnet Spinner Chest/", 10: "@Unicorn's Cave/Chest in Right Half of Minecart Bay Room/", 11: "@Unicorn's Cave/Treadmills Basement Item/", 12: "@Unicorn's Cave/See the Boss/", 13: "@Unicorn's Cave/Boss Reward/Digdogger", 14: "@Unicorn's Cave/Nurturing Warmth/Essence"}, [6]: {1: "@Ancient Ruins/Crumbling Ground Room Chest/1F", 2: "@Ancient Ruins/Magnet Ball Puzzle Drop/1F", 3: "@Ancient Ruins/Chest in Beamos Room/1F", 4: "@Ancient Ruins/Chest in Gibdo Room/2F", 5: "@Ancient Ruins/Chest Between 4 Armos/2F", 6: "@Ancient Ruins/Armos Hall Chest/3F", 7: "@Ancient Ruins/Chest North of Main Spinner/2F", 8: "@Ancient Ruins/Chest on Terrace Left of Entrance/1F", 9: "@Ancient Ruins/Crystal Maze Room Chest/1F", 10: "@Ancient Ruins/Chest After Time Trial/2F", 11: "@Ancient Ruins/Chest on Red Terrace Before Vire/2F", 12: "@Ancient Ruins/See the Boss/", 13: "@Ancient Ruins/Boss Reward/Manhandla", 14: "@Ancient Ruins/Blowing Wind/Essence"}, [7]: {1: "@Explorer's Crypt/Wild Ember Seeds/1F", 2: "@Explorer's Crypt/Chest Behind Cracked Wall/1F", 3: "@Explorer's Crypt/Chest in Wizzrobe Room/1F", 4: "@Explorer's Crypt/Chest Right of Entrance/1F", 5: "@Explorer's Crypt/Zol Button Drop/B1F", 6: "@Explorer's Crypt/Armos Puzzle Drop/B2F", 7: "@Explorer's Crypt/Chest Connected to Magnet Ball Button/B1F", 8: "@Explorer's Crypt/Quicksand Chest Near Second Poe/1F", 9: "@Explorer's Crypt/Fast Moving Platform Chest/B1F", 10: "@Explorer's Crypt/Stair Maze Chest/B2F", 11: "@Explorer's Crypt/Drop in Room North of Stair Maze/B2F", 12: "@Explorer's Crypt/Jumping Stalfos Room Chest/B1F", 13: "@Explorer's Crypt/See the Boss/", 14: "@Explorer's Crypt/Boss Reward/Gleeok", 15: "@Explorer's Crypt/Seed of Life/Essence"}, [8]: {1: "@Sword and Shield Maze/Eye Drop Near Entrance/1F", 2: "@Sword and Shield Maze/Three Eyes Chest/1F", 3: "@Sword and Shield Maze/Drop in Hardhat & Magnet Ball Room/1F", 4: "@Sword and Shield Maze/U-shaped Spiky Freezer Chest/1F", 5: "@Sword and Shield Maze/Bottom Chest in Lava Bridge Room/1F", 6: "@Sword and Shield Maze/Top Chest in Lava Bridge Room/1F", 7: "@Sword and Shield Maze/Chest Right of Spinner/B1F", 8: "@Sword and Shield Maze/Chest in Bombable Blocks Room/1F", 9: "@Sword and Shield Maze/Wild Mystery Seeds/B1F", 10: "@Sword and Shield Maze/Chest on Terrace After Pols Voice Room/1F", 11: "@Sword and Shield Maze/Ghost Armos Puzzle Drop/1F", 12: "@Sword and Shield Maze/Southeast Lava Chest/B1F", 13: "@Sword and Shield Maze/Chest in Sparks & Pots Room/1F", 14: "@Sword and Shield Maze/Southwest Lava Chest/B1F", 15: "@Sword and Shield Maze/See the Boss/", 16: "@Sword and Shield Maze/Boss Reward/Medusa Head", 17: "@Sword and Shield Maze/Changing Seasons/Essence"}};
G.ManualItemFilter = {["d0_ent_selector"]: {["type"]: "progressive"}, ["d11_ent_selector"]: {["type"]: "progressive"}, ["d1_ent_selector"]: {["type"]: "progressive"}, ["d2_ent_selector"]: {["type"]: "progressive"}, ["d3_ent_selector"]: {["type"]: "progressive"}, ["d4_ent_selector"]: {["type"]: "progressive"}, ["d5_ent_selector"]: {["type"]: "progressive"}, ["d6_ent_selector"]: {["type"]: "progressive"}, ["d7_ent_selector"]: {["type"]: "progressive"}, ["d8_ent_selector"]: {["type"]: "progressive"}, [G.EasternSuburbsPortalSelector]: {["type"]: "progressive"}, [G.SpoolSwampPortalSelector]: {["type"]: "progressive"}, [G.EyeglassLakePortalSelector]: {["type"]: "progressive"}, [G.MtCuccoPortalSelector]: {["type"]: "progressive"}, [G.HoronVillagePortalSelector]: {["type"]: "progressive"}, [G.LowerRemainsPortalSelector]: {["type"]: "progressive"}, [G.UpperRemainsPortalSelector]: {["type"]: "progressive"}, [G.MountainPortalSelector]: {["type"]: "progressive"}, [G.MarketPortalSelector]: {["type"]: "progressive"}, [G.FurnacePortalSelector]: {["type"]: "progressive"}, [G.SubrosiaVillagePortalSelector]: {["type"]: "progressive"}, [G.PiratesPortalSelector]: {["type"]: "progressive"}, [G.VolcanoPortalSelector]: {["type"]: "progressive"}, [G.D8PortalSelector]: {["type"]: "progressive"}, ["horon_village_season"]: {["type"]: "progressive"}, ["north_horon_season"]: {["type"]: "progressive"}, ["suburbs_season"]: {["type"]: "progressive"}, ["wow_season"]: {["type"]: "progressive"}, ["plain_season"]: {["type"]: "progressive"}, ["swamp_season"]: {["type"]: "progressive"}, ["sunken_season"]: {["type"]: "progressive"}, ["lost_woods_season"]: {["type"]: "progressive"}, ["tarm_ruins_season"]: {["type"]: "progressive"}, ["coast_season"]: {["type"]: "progressive"}, ["remains_season"]: {["type"]: "progressive"}, [G.EventSnakeRupees]: {["type"]: "toggle", ["reset"]: true}, [G.EventAncientRupees]: {["type"]: "toggle", ["reset"]: true}, [G.EventHoronOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventNorthHoronOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventNorthHolPlainOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventSouthHolPlainOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventGoronOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventCoastOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventSuburbsOldMan]: {["type"]: "toggle", ["reset"]: true}, [G.EventTarmOldMan]: {["type"]: "toggle", ["reset"]: true}, ["onox"]: {["type"]: "toggle", ["reset"]: true}, ["ganon"]: {["type"]: "toggle", ["reset"]: true}};
G.PriorityToHighlight = {[0]: G.Highlight["Unspecified"], [10]: G.Highlight["NoPriority"], [20]: G.Highlight["Avoid"], [30]: G.Highlight["Priority"], [40]: G.Highlight["None"]};
})();
// scripts/logic/logic_helper.lua
(function () {
let CachedValues_1 = {};
G.InvalidateCache = function () {
CachedValues_1 = {};
};
G.MediumLogic = function () {
return R.r1(G.Any(G.Medium, G.HardLogic, G.AccessibilityLevel["SequenceBreak"]));
};
G.HardLogic = function () {
return R.r1(G.Any(G.Hard, G.HellLogic, G.AccessibilityLevel["SequenceBreak"]));
};
G.HellLogic = function () {
return R.r1(G.Any(G.Hell, G.AccessibilityLevel["SequenceBreak"]));
};
G.HasAnySword = function () {
return R.r1(R.or(G.Has(G.WoodSword), () => G.Has(G.BiggoronSword)));
};
G.CanShootSeeds = function () {
return R.r1(R.or(G.Has(G.Slingshot), () => G.Has(G.SeedShooter)));
};
G.CanDestroyMushroom = function (includeDimitri_2) {
includeDimitri_2 = R.or(includeDimitri_2, () => false);
return R.r1(G.Any(G.Bracelet, G.All(G.Any(G.MagicBoomerang, G.All(includeDimitri_2, G.Dimitri)), G.MediumLogic)));
};
G.CanBreakSign = function () {
return R.r1(G.Any(G.CanDestroyPot, G.CanBurnTrees, G.MagicBoomerang, G.SwitchHook));
};
G.CanBurnTrees = function () {
return R.r1(R.and(G.CanUseSeeds(), () => G.Has(G.EmberSeeds)));
};
G.HasBombsToFight = function () {
return R.r1(G.Any(G.Bombs50, G.All(G.Bombs, G.AccessibilityLevel["SequenceBreak"])));
};
G.HasBombsForTiles = function () {
return R.r1(G.Any(G.Bombs20, G.All(G.Bombs, G.AccessibilityLevel["SequenceBreak"])));
};
G.HasBombsForBombJump = function () {
return R.r1(G.All(G.HasHearts(4), G.Any(G.Bombs20, G.All(G.Bombs, G.AccessibilityLevel["SequenceBreak"]))));
};
G.HasBombchusToFight = function () {
return R.r1(G.Any(G.Bombchus20, G.All(G.Bombchus, G.AccessibilityLevel["SequenceBreak"])));
};
G.HasBombchusForTiles = function () {
return R.r1(G.Any(G.Bombchus50, G.All(G.Bombchus, G.AccessibilityLevel["SequenceBreak"])));
};
G.HasBombchusForBombJump = function () {
return R.r1(G.All(G.HasHearts(4), G.Any(G.Bombchus20, G.All(G.Bombchus, G.AccessibilityLevel["SequenceBreak"]))));
};
G.CanBombWall = function () {
if (R.t(CachedValues_1["CanBombWall"])) {
return R.r1(CachedValues_1["CanBombWall"]);
}
let val_3 = G.Any(G.HasBombsForTiles, G.All(G.HasBombchusForTiles, G.MediumLogic));
CachedValues_1["CanBombWall"] = val_3;
return R.r1(val_3);
};
G.BombPunchWall = function () {
return R.r1(G.Any(G.Ricky, G.CanBombWall));
};
G.HasHearts = function (hearts_4, difficulty_5) {
difficulty_5 = R.or(difficulty_5, () => G.LogicLevel["Casual"]);
return R.r1(G.Any(G.All((R.method(G.Tracker, "FindObjectForCode", "logic_difficulty")["CurrentStage"] >= difficulty_5), G.Has(G.HeartContainer, hearts_4)), (hearts_4 <= 3), G.HasHeartRing, G.AccessibilityLevel["SequenceBreak"]));
};
G.HasHeartsByDifficulty = function (hCasual_6, hMedium_7, hHard_8) {
hCasual_6 = R.or(hCasual_6, () => (-1));
hMedium_7 = R.or(hMedium_7, () => (-1));
hHard_8 = R.or(hHard_8, () => (-1));
return R.r1(G.Any(G.HasHearts(hCasual_6, G.LogicLevel["Casual"]), G.HasHearts(hMedium_7, G.LogicLevel["Medium"]), G.HasHearts(hHard_8, G.LogicLevel["Hard"])));
};
G.Moosh = function () {
return R.r1(R.and(G.Has(G.AnyFlute), () => G.Has(G.NatzuIsMoosh)));
};
G.Ricky = function () {
return R.r1(R.and(G.Has(G.AnyFlute), () => G.Has(G.NatzuIsRicky)));
};
G.Dimitri = function () {
return R.r1(R.and(G.Has(G.AnyFlute), () => G.Has(G.NatzuIsDimitri)));
};
G.CanRemoveSnow = function () {
return R.r1(G.Any(G.Shovel, G.AnyFlute));
};
G.CanDimitriClip = function () {
return R.r1(G.All(G.Dimitri, G.Bracelet, G.Satchel, G.GaleSeeds, G.HellLogic));
};
G.HasRod = function () {
return R.r1(G.Any(G.Spring, G.Summer, G.Autumn, G.Winter));
};
G.CanPunch = function () {
return R.r1(G.All(G.Any(G.FistRing, G.ExpertsRing), G.MediumLogic));
};
G.TightSwitchHook = function () {
return R.r1(G.Any(G.LongHook, G.All(G.SwitchHook, G.HardLogic)));
};
G.HasEnoughEssencesForTreehouse = function () {
let required_9 = R.method(G.Tracker, "FindObjectForCode", "treehouse_old_man_requirement")["CurrentStage"];
let num_10 = 0;
for (const [__11, essence_12] of R.iter(G.ipairs(G.EssenceKeys))) {
if (R.t(G.Has(essence_12))) {
num_10 = (num_10 + 1);
}
}
return R.r1((num_10 >= required_9));
};
G.CanBeatOnox = function () {
return R.r1(G.All(G.HasHeartsByDifficulty(8, 6, 4), G.Any(G.HasBombsToFight, G.HasBombchusToFight), G.Any(G.HasRod, G.HardLogic), G.WoodSword, G.Feather));
};
G.CanBeatGanon = function () {
return R.r1(G.Any(G.All(G.NobleSword, G.CanShootSeeds, G.EmberSeeds, G.MysterySeeds), G.All(G.WoodSword, G.Any(G.CanShootSeeds, G.All(G.Satchel, G.HasContactSeeds, G.GaleSeeds, G.HardLogic)), G.MediumLogic)));
};
G.CanGoal = function () {
return R.r1(G.All(G.HasEnoughEssencesForGoal, G.CanBeatOnox, G.Any(G.OnoxGoal, G.CanBeatGanon)));
};
G.HasEnoughEssencesForGoal = function () {
let required_13 = R.method(G.Tracker, "FindObjectForCode", "required_essences")["CurrentStage"];
let num_14 = 0;
for (const [__15, essence_16] of R.iter(G.ipairs(G.EssenceKeys))) {
if (R.t(G.Has(essence_16))) {
num_14 = (num_14 + 1);
}
}
return R.r1((num_14 >= required_13));
};
G.HasProgItem = function (amount_17) {
return R.r1(G.Any(((R.method(G.Tracker, "ProviderCountForCode", G.ProgItem) - 3) >= amount_17), G.AccessibilityLevel["SequenceBreak"]));
};
G.CanHarvestSeeds = function (includeDimitri_18) {
if ((includeDimitri_18 === undefined)) {
includeDimitri_18 = true;
}
return R.r1(G.All(G.CanUseSeeds, G.Any(G.CanSwordPunchKill, G.HasRod, G.All((includeDimitri_18 === true), G.Dimitri))));
};
G.CanPlantGasha = function () {
if ((!R.t(G.CanSwordKill()))) {
return R.r1(G.AccessibilityLevel["None"]);
}
let gashasPlanted_19 = G.GashasPlanted();
let gashaSetting_20 = R.method(G.Tracker, "FindObjectForCode", G.GashaSetting);
if (((gashaSetting_20 === undefined) || (gashasPlanted_19 >= gashaSetting_20["CurrentStage"]))) {
return R.r1(G.AccessibilityLevel["None"]);
}
let ownedGashas_21 = R.method(G.Tracker, "ProviderCountForCode", G.GashaSeeds);
return R.r1(G.All((ownedGashas_21 > gashasPlanted_19), G.HasProgItem((gashasPlanted_19 * 5))));
};
G.CanHarvestGasha = function (count_22) {
if ((!R.t(G.CanSwordKill()))) {
return R.r1(false);
}
let gashasHarvested_23 = G.GashasHarvested();
let gashasPlanted_24 = G.GashasPlanted();
if ((gashasPlanted_24 < G.tonumber(count_22))) {
return R.r1(false);
}
let gashaSetting_25 = R.method(G.Tracker, "FindObjectForCode", G.GashaSetting);
if (((gashaSetting_25 === undefined) || (gashasHarvested_23 >= gashaSetting_25["CurrentStage"]))) {
return R.r1(false);
}
return R.r1((gashasPlanted_24 > gashasHarvested_23));
};
G.GashasHarvested = function () {
let harvested_26 = 0;
for (let i_27 = 1, lim = 16, st = 1; st > 0 ? i_27 <= lim : i_27 >= lim; i_27 += st) {
let section_28 = R.method(G.Tracker, "FindObjectForCode", R.cat("@Horon Village/Gasha Spots/Gasha Spot #", i_27));
if ((section_28 !== undefined)) {
harvested_26 = (harvested_26 + section_28["AvailableChestCount"]);
}
}
return R.r1((16 - harvested_26));
};
G.HasPlanted = function (code_29) {
let section_30 = R.method(G.Tracker, "FindObjectForCode", code_29);
if (((!R.t(G.CanSwordKill())) || (section_30 === undefined))) {
return R.r1(false);
}
return R.r1(((section_30["ChestCount"] - section_30["AvailableChestCount"]) !== 0));
};
G.CanSeeGasha = function (count_31, force_32) {
force_32 = (((force_32 === "true") && true) || false);
let gashaSetting_33 = R.method(G.Tracker, "FindObjectForCode", G.GashaSetting);
return R.r1(R.and(R.and(gashaSetting_33, () => (gashaSetting_33["CurrentStage"] >= G.tonumber(count_31))), () => (R.or(force_32, () => (G.GashasHarvested() < gashaSetting_33["CurrentStage"])))));
};
G.OnSectionChanged = function (section_34) {
if (R.t(G.GashaIDToRegion[section_34["FullID"]])) {
G.GashaIDToRegion[section_34["FullID"]]["cleared"] = (section_34["AccessibilityLevel"] === G.AccessibilityLevel["Cleared"]);
let updateItem_35 = R.method(G.Tracker, "FindObjectForCode", G.UpdateItem);
updateItem_35["Active"] = (!R.t(updateItem_35["Active"]));
} else if (R.t(R.and(G.AutoCollectLocationTable["Any"][section_34["FullID"]], () => (section_34["AccessibilityLevel"] === G.AccessibilityLevel["Cleared"])))) {
for (const [__36, code_37] of R.iter(G.ipairs(G.AutoCollectLocationTable["Any"][section_34["FullID"]]))) {
if ((R.method(code_37, "sub", 1, 1) === "@")) {
R.method(G.Tracker, "FindObjectForCode", code_37)["AvailableChestCount"] = 0;
} else {
R.method(G.Tracker, "FindObjectForCode", code_37)["Active"] = true;
}
}
}
};
G.GashasPlanted = function () {
let num_38 = 0;
for (const [__39, loc_40] of R.iter(G.pairs(G.GashaIDToRegion))) {
if (R.t(loc_40["cleared"])) {
num_38 = (num_38 + 1);
}
}
return R.r1(num_38);
};
G.CanUseSeeds = function () {
return R.r1(R.or(R.or(G.Has(G.Satchel), () => G.Has(G.Slingshot)), () => G.Has(G.SeedShooter)));
};
G.CanRun = function () {
return R.r1(R.and(G.Has(G.Satchel), () => G.Has(G.PegasusSeeds)));
};
G.HasUpgradedSatchel = function () {
return R.r1(G.Any(G.UpgradedSatchel, G.All(G.CanUseSeeds, G.AccessibilityLevel["SequenceBreak"])));
};
G.CanShootSeedsCombat = function () {
if (R.t(CachedValues_1["CanShootSeedsCombat"])) {
return R.r1(CachedValues_1["CanShootSeedsCombat"]);
}
let val_41 = G.All(G.CanShootSeeds, G.HasUpgradedSatchel, G.Any(G.EmberSeeds, G.ScentSeeds, G.All(G.Any(G.MysterySeeds, G.GaleSeeds), G.MediumLogic)));
CachedValues_1["CanShootSeedsCombat"] = val_41;
return R.r1(val_41);
};
G.HasContactSeeds = function () {
return R.r1(G.Any(G.EmberSeeds, G.ScentSeeds, G.MysterySeeds));
};
G.CanLightTorches = function () {
return R.r1(G.All(G.Any(G.Satchel, G.CanShootSeeds), G.Any(G.EmberSeeds, G.All(G.MysterySeeds, G.MediumLogic))));
};
G.CanShootLongTorches = function () {
return R.r1(G.All(G.CanLightTorches, G.CanShootSeeds));
};
G.CanDestroyBush = function (allowBombchus_42) {
allowBombchus_42 = R.or(allowBombchus_42, () => false);
return R.r1(G.Any(G.CanBreakFlowers(false, allowBombchus_42), G.Bracelet));
};
G.CanDestroyBushFlute = function (allowBombchus_43) {
allowBombchus_43 = R.or(allowBombchus_43, () => false);
return R.r1(G.Any(G.CanBreakFlowers(true, allowBombchus_43), G.Bracelet));
};
G.CanDestroyPot = function () {
return R.r1(G.Any(G.Bracelet, G.NobleSword, G.BiggoronSword, G.SwitchHook));
};
G.CanBreakFlowers = function (allowCompanion_44, allowBombchus_45) {
allowCompanion_44 = R.or(allowCompanion_44, () => false);
allowBombchus_45 = R.or(allowBombchus_45, () => false);
if (R.t(CachedValues_1[R.cat("CanBreakFlowers", R.cat(G.tostring(allowCompanion_44), G.tostring(allowBombchus_45)))])) {
return R.r1(CachedValues_1[R.cat("CanBreakFlowers", R.cat(G.tostring(allowCompanion_44), G.tostring(allowBombchus_45)))]);
}
let val_46 = G.Any(G.HasAnySword, G.MagicBoomerang, G.SwitchHook, G.All(allowCompanion_44, G.AnyFlute), G.All(G.Any(G.HasBombsForTiles, G.CanBurnTrees, G.All(G.CanShootSeeds, G.GaleSeeds), G.All(allowBombchus_45, G.HasBombchusForTiles)), G.MediumLogic));
CachedValues_1[R.cat("CanBreakFlowers", R.cat(G.tostring(allowCompanion_44), G.tostring(allowBombchus_45)))] = val_46;
return R.r1(val_46);
};
G.CanBreakCrystal = function () {
return R.r1(G.Any(G.HasAnySword, G.HasBombsForTiles, G.Bracelet, G.All(G.Any(G.ExpertsRing, G.HasBombchusForTiles), G.MediumLogic)));
};
G.CanHarvestRegrowingBush = function () {
return R.r1(G.Any(G.CanSwordKill, G.HasBombsForTiles, G.All(G.HasBombchusForTiles, G.MediumLogic)));
};
G.CanTriggerLever = function () {
return R.r1(G.Any(G.CanHitLeverFromMinecart, G.SwitchHook, G.All(G.Shovel, G.MediumLogic)));
};
G.CanHitLeverFromMinecart = function () {
return R.r1(G.Any(G.CanSwordPunchKill, G.Boomerang, G.HasRod, G.CanShootSeeds, G.All(G.CanUseSeeds, G.HasContactSeeds)));
};
G.CanHitFarSwitch = function () {
return R.r1(G.Any(G.CanShootSeeds, G.Boomerang, G.HasBombsForTiles, G.HasSwordBeams, G.SwitchHook));
};
G.HasSwordBeams = function () {
return R.r1(G.Any(G.All(G.EnergyRing, G.WoodSword, G.MediumLogic), G.All(G.NobleSword, G.HasHeartRing)));
};
G.HasHeartRing = function () {
return R.r1(G.Any(G.All(G.HeartRing2, G.MediumLogic), G.All(G.HeartRing1, G.HardLogic)));
};
G.CanBeatGoldenBeast = function () {
return R.r1(G.Any(G.CanSwordKill, G.All(G.CaneOfSomaria, G.HardLogic), G.All((G.CountConsumableDamage() >= 52), G.AccessibilityLevel["SequenceBreak"])));
};
G.CountConsumableDamage = function () {
if (R.t(CachedValues_1["CountConsumableDamage"])) {
return R.r1(CachedValues_1["CountConsumableDamage"]);
}
let seedCountMapping_47 = {[0]: 0, [1]: 20, [2]: 50, [3]: 99};
let bombCountMapping_48 = {[0]: 0, [1]: 10, [2]: 20, [3]: 50, [4]: 99};
let hasSeeds_49 = (((R.method(G.Tracker, "ProviderCountForCode", G.Satchel) > 0) || (R.method(G.Tracker, "ProviderCountForCode", G.Slingshot) > 0)) || (R.method(G.Tracker, "ProviderCountForCode", G.SeedShooter) > 0));
let seedCount_50 = seedCountMapping_47[R.method(G.Tracker, "FindObjectForCode", G.Satchel)["CurrentStage"]];
if ((seedCount_50 === 0)) {
seedCount_50 = R.or(R.and(hasSeeds_49, () => 20), () => 0);
}
let bombCount_51 = bombCountMapping_48[R.method(G.Tracker, "FindObjectForCode", G.Bombs)["CurrentStage"]];
let bombchuCount_52 = bombCountMapping_48[R.method(G.Tracker, "FindObjectForCode", G.Bombchus)["CurrentStage"]];
let emberDamage_53 = 1;
let scentDamage_54 = 2;
let bombDamage_55 = 4;
let damage_56 = ((((((seedCount_50 * R.method(G.Tracker, "ProviderCountForCode", G.EmberSeeds)) * emberDamage_53)) + (((seedCount_50 * R.method(G.Tracker, "ProviderCountForCode", G.ScentSeeds)) * scentDamage_54))) + ((bombCount_51 * bombDamage_55))) + ((bombchuCount_52 * bombDamage_55)));
CachedValues_1["CountConsumableDamage"] = damage_56;
return R.r1(damage_56);
};
G.AreEnoughGoldenBeastsSlain = function () {
let goldenBeastsSetting_57 = R.method(G.Tracker, "FindObjectForCode", G.GoldenBeastsSetting);
return R.r1(R.and(goldenBeastsSetting_57, () => (R.method(G.Tracker, "ProviderCountForCode", G.GoldenBeasts) >= goldenBeastsSetting_57["CurrentStage"])));
};
G.MaxJump = function () {
if (R.t(CachedValues_1["MaxJump"])) {
return R.r1(CachedValues_1["MaxJump"]);
}
let j_58 = 0;
if (R.t(R.and(G.Has(G.Cape), () => G.CanRun()))) {
j_58 = 5;
} else if (R.t(G.Has(G.Cape))) {
j_58 = 3;
} else if (R.t(R.and(G.Has(G.Feather), () => G.CanRun()))) {
j_58 = 2;
} else if (R.t(G.Has(G.Feather))) {
j_58 = 1;
}
CachedValues_1["MaxJump"] = j_58;
return R.r1(j_58);
};
G.Jump1 = function (allowCompanion_59) {
if ((allowCompanion_59 === undefined)) {
allowCompanion_59 = true;
}
return R.r1(G.Any(G.Feather, G.All(allowCompanion_59, G.Any(G.Ricky, G.Moosh))));
};
G.Jump2 = function () {
return R.r1(G.Any((G.MaxJump() >= 2), G.All((G.MaxJump() >= 1), G.MediumLogic)));
};
G.Jump3 = function () {
return R.r1(G.Any((G.MaxJump() >= 3), G.All((G.MaxJump() >= 2), G.MediumLogic)));
};
G.Jump4 = function () {
return R.r1(G.Any((G.MaxJump() >= 4), G.All((G.MaxJump() >= 3), G.MediumLogic)));
};
G.Jump5 = function () {
return R.r1((G.MaxJump() >= 5));
};
G.Jump6 = function () {
return R.r1(G.All((G.MaxJump() >= 5), G.MediumLogic));
};
G.JumpLiquid1 = function (allowCompanion_60) {
if ((allowCompanion_60 === undefined)) {
allowCompanion_60 = true;
}
return R.r1(G.Any(G.Feather, G.All(allowCompanion_60, G.Ricky)));
};
G.JumpLiquid2 = function (allowBombchus_61) {
allowBombchus_61 = R.or(allowBombchus_61, () => false);
return R.r1(G.Any((G.MaxJump() >= 2), G.All((G.MaxJump() >= 1), G.Any(G.All(G.HasBombsForBombJump, G.HardLogic), G.All(allowBombchus_61, G.HasBombchusForBombJump, G.HellLogic)))));
};
G.JumpLiquid3 = function (allowBombchus_62) {
allowBombchus_62 = R.or(allowBombchus_62, () => false);
return R.r1(G.Any((G.MaxJump() >= 3), G.All((G.MaxJump() >= 2), G.Any(G.All(G.HasBombsForBombJump, G.HardLogic), G.All(allowBombchus_62, G.HasBombchusForBombJump, G.HellLogic)))));
};
G.JumpLiquid4 = function (allowBombchus_63) {
allowBombchus_63 = R.or(allowBombchus_63, () => false);
return R.r1(G.Any((G.MaxJump() >= 4), G.All((G.MaxJump() >= 3), G.Any(G.All(G.HasBombsForBombJump, G.HardLogic), G.All(allowBombchus_63, G.HasBombchusForBombJump, G.HellLogic)))));
};
G.JumpLiquid5 = function () {
return R.r1((G.MaxJump() >= 5));
};
G.JumpLiquid6 = function (allowBombchus_64) {
allowBombchus_64 = R.or(allowBombchus_64, () => false);
return R.r1(G.All((G.MaxJump() >= 5), G.Any(G.All(G.HasBombsForBombJump, G.HardLogic), G.All(allowBombchus_64, G.HasBombchusForBombJump, G.HellLogic))));
};
G.CanSwordKill = function () {
return R.r1(R.or(G.HasAnySword(), () => G.Has(G.FoolsOre)));
};
G.CanSwordPunchKill = function () {
return R.r1(G.Any(G.CanPunch, G.CanSwordKill));
};
G.CanGaleKill = function () {
return R.r1(G.All(G.Any(G.GaleSeeds, G.All(G.MysterySeeds, G.HasUpgradedSatchel)), G.Any(G.CanShootSeeds, G.Feather, G.HardLogic), G.MediumLogic));
};
G.CanKillWithPit = function () {
return R.r1(G.Any(G.HasRod, G.Shield, G.All(G.Shovel, G.MediumLogic)));
};
G.CanNormalKill = function (pitAvailable_65, allowGale_66, allowCane_67) {
pitAvailable_65 = R.or(pitAvailable_65, () => false);
if ((allowGale_66 === undefined)) {
allowGale_66 = true;
}
if ((allowCane_67 === undefined)) {
allowCane_67 = true;
}
if (R.t(CachedValues_1[R.cat("CanNormalKill", R.cat(G.tostring(pitAvailable_65), R.cat(G.tostring(allowGale_66), G.tostring(allowCane_67))))])) {
return R.r1(CachedValues_1[R.cat("CanNormalKill", R.cat(G.tostring(pitAvailable_65), R.cat(G.tostring(allowGale_66), G.tostring(allowCane_67))))]);
}
let val_68 = G.Any(G.CanNormalSatchelKill(allowGale_66), G.CanNormalSlingshotKill(allowGale_66), G.All(pitAvailable_65, G.CanKillWithPit), G.CanSwordPunchKill, G.All(G.HasBombsToFight, G.MediumLogic), G.HasBombchusToFight, G.All(allowCane_67, G.CaneOfSomaria, G.MediumLogic));
CachedValues_1[R.cat("CanNormalKill", R.cat(G.tostring(pitAvailable_65), R.cat(G.tostring(allowGale_66), G.tostring(allowCane_67))))] = val_68;
return R.r1(val_68);
};
G.CanNormalSatchelKill = function (allowGale_69) {
if ((allowGale_69 === undefined)) {
allowGale_69 = true;
}
if (R.t(CachedValues_1[R.cat("CanNormalSatchelKill", G.tostring(allowGale_69))])) {
return R.r1(CachedValues_1[R.cat("CanNormalSatchelKill", G.tostring(allowGale_69))]);
}
let val_70 = G.All(G.HasUpgradedSatchel, G.Any(G.EmberSeeds, G.All(G.Any(G.ScentSeeds, G.MysterySeeds, G.All(allowGale_69, G.Feather, G.GaleSeeds)), G.MediumLogic), G.All(allowGale_69, G.GaleSeeds, G.HardLogic)));
CachedValues_1[R.cat("CanNormalSatchelKill", G.tostring(allowGale_69))] = val_70;
return R.r1(val_70);
};
G.CanNormalSlingshotKill = function (allowGale_71) {
if ((allowGale_71 === undefined)) {
allowGale_71 = true;
}
if (R.t(CachedValues_1[R.cat("CanNormalSlingshotKill", G.tostring(allowGale_71))])) {
return R.r1(CachedValues_1[R.cat("CanNormalSlingshotKill", G.tostring(allowGale_71))]);
}
let val_72 = G.All(G.HasUpgradedSatchel, G.All(G.CanShootSeeds, G.Any(G.EmberSeeds, G.ScentSeeds, G.All(G.Any(G.All(allowGale_71, G.GaleSeeds), G.MysterySeeds), G.MediumLogic))));
CachedValues_1[R.cat("CanNormalSlingshotKill", G.tostring(allowGale_71))] = val_72;
return R.r1(val_72);
};
G.CanArmorKill = function (allowCane_73, allowBombchus_74) {
allowCane_73 = R.or(allowCane_73, () => false);
allowBombchus_74 = R.or(allowBombchus_74, () => false);
if (R.t(CachedValues_1[R.cat("CanArmorKill", R.cat(G.tostring(allowCane_73), G.tostring(allowBombchus_74)))])) {
return R.r1(CachedValues_1[R.cat("CanArmorKill", R.cat(G.tostring(allowCane_73), G.tostring(allowBombchus_74)))]);
}
let val_75 = G.Any(G.CanSwordPunchKill, G.All(G.HasBombsToFight, G.MediumLogic), G.All(allowBombchus_74, G.HasBombchusToFight), G.All(G.ScentSeeds, G.HasUpgradedSatchel, G.Any(G.CanShootSeeds, G.MediumLogic)), G.All(allowCane_73, G.CaneOfSomaria, G.MediumLogic));
CachedValues_1[R.cat("CanArmorKill", R.cat(G.tostring(allowCane_73), G.tostring(allowBombchus_74)))] = val_75;
return R.r1(val_75);
};
G.CanKillStalfos = function () {
return R.r1(G.Any(G.CanNormalKill, G.All(G.HasRod, G.MediumLogic)));
};
G.CanFlipBeetle = function () {
return R.r1(G.Any(G.Shield, G.All(G.Shovel, G.MediumLogic)));
};
G.CanKillSpinyBeetle = function () {
return R.r1(G.Any(G.CanGaleKill, G.All(G.CanFlipBeetle, G.Any(G.CanSwordKill, G.CanNormalSatchelKill, G.CanNormalSlingshotKill, G.SwitchHook))));
};
G.CanKillMoldorm = function (pitAvailable_76) {
pitAvailable_76 = R.or(pitAvailable_76, () => false);
return R.r1(G.Any(G.CanArmorKill(true, true), G.SwitchHook, G.All(pitAvailable_76, G.Any(G.Shield, G.All(G.Shovel, G.MediumLogic)))));
};
G.CanBeatAquamentus = function () {
return R.r1(G.CanArmorKill());
};
G.CanBeatDodongo = function (dungeon_77) {
return R.r1(G.All(G.Any(G.All((dungeon_77 === 2), G.Bombs), G.HasBombsToFight), G.Bracelet));
};
G.CanBeatMothula = function () {
return R.r1(G.All(G.HasHeartsByDifficulty(4, 3, 3), G.CanArmorKill));
};
G.CanBeatGohma = function () {
return R.r1(G.All(G.Any(G.All(G.MediumLogic, G.Any(G.CanShootSeeds, G.HardLogic), G.All(G.CanUseSeeds, G.Any(G.EmberSeeds, G.ScentSeeds))), G.All(G.Any(G.NobleSword, G.HasSwordBeams), G.MediumLogic), G.All(G.CanSwordKill, G.CanUseSeeds, G.Any(G.EmberSeeds, G.ScentSeeds, G.All(G.HasUpgradedSatchel, G.MysterySeeds, G.MediumLogic)))), G.HasHeartsByDifficulty(4, 3, 3)));
};
G.CanBeatDigdogger = function () {
return R.r1(G.All(G.HasHeartsByDifficulty(6, 4, 3), G.MagnetGlove));
};
G.CanBeatVire = function () {
return R.r1(G.All(G.HasHeartsByDifficulty(4, 3), G.Any(G.CanSwordKill, G.All(G.HasBombsToFight, G.MediumLogic), G.All(G.ExpertsRing, G.MediumLogic), G.All(G.HasHearts(4), G.HasBombchusForTiles, G.HardLogic))));
};
G.CanBeatManhandla = function () {
return R.r1(G.All(G.HasHeartsByDifficulty(6, 4, 3), G.Any(G.CanSwordKill, G.CanShootSeeds), G.MagicBoomerang));
};
G.CanBeatGleeok = function (dungeon_78) {
return R.r1(G.All(G.HasHeartsByDifficulty(8, 5, 3), G.Any(G.All((dungeon_78 === 1), G.MediumLogic), G.Feather), G.Any(G.CanSwordKill, G.All(G.CanPunch, G.HasHeartsByDifficulty(20, 7, 5)), G.All(G.Bombs99, G.HardLogic), G.All(G.HasBombsToFight, G.HellLogic))));
};
G.CanBeatMedusaHead = function () {
return R.r1(G.All(G.HasHeartsByDifficulty(8, 5, 3), G.Feather, G.CanSwordKill));
};
let bossLogicMap_79 = {[0]: function () {
return R.r1(G.AccessibilityLevel["None"]);
}, 1: G.CanBeatAquamentus, 2: G.CanBeatDodongo, 3: G.CanBeatMothula, 4: G.CanBeatGohma, 5: G.CanBeatDigdogger, 6: G.CanBeatManhandla, 7: G.CanBeatGleeok, 8: G.CanBeatMedusaHead};
G.SetupBossLogic = function () {
G.BossLogic = {};
for (let i_80 = 1, lim = 8, st = 1; st > 0 ? i_80 <= lim : i_80 >= lim; i_80 += st) {
let boss_81 = R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(i_80, "_boss")))["CurrentStage"];
G.BossLogic[i_80] = bossLogicMap_79[boss_81];
}
R.method(G.Tracker, "FindObjectForCode", G.UpdateItem)["Active"] = (!R.t(R.method(G.Tracker, "FindObjectForCode", G.UpdateItem)["Active"]));
};
G.CanCompleteLinkedPuzzle = function () {
if (R.t(G.Has(G.ShuffleDungeonOff))) {
return R.r1(true);
}
let foundDungeons_82 = 0;
for (let i_83 = 1, lim = 8, st = 1; st > 0 ? i_83 <= lim : i_83 >= lim; i_83 += st) {
if ((R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(i_83, "_ent_selector")))["CurrentStage"] !== 0)) {
foundDungeons_82 = (foundDungeons_82 + 1);
}
}
return R.r1((foundDungeons_82 >= 7));
};
G.CanFarmRupees = function () {
return R.r1(G.Any(G.CanNormalKill(false, false), G.Shovel));
};
G.HasRupees = function (count_84) {
if ((count_84 === 0)) {
return R.r1(true);
}
let rupees_85 = undefined;
let bonusRupees_86 = undefined;
let oolRupees_87 = undefined;
if (R.t(CachedValues_1["HasRupees"])) {
rupees_85 = CachedValues_1["HasRupees"][1];
bonusRupees_86 = CachedValues_1["HasRupees"][2];
oolRupees_87 = CachedValues_1["HasRupees"][3];
} else {
rupees_85 = R.method(G.Tracker, "ProviderCountForCode", G.RupeeCount);
bonusRupees_86 = 0;
oolRupees_87 = 0;
let snakeRupeeAmount_88 = 150;
if (R.t(G.Has(G.EventSnakeRupees))) {
if ((G.MediumLogic() === G.AccessibilityLevel["Normal"])) {
bonusRupees_86 = (bonusRupees_86 + snakeRupeeAmount_88);
} else {
oolRupees_87 = (oolRupees_87 + snakeRupeeAmount_88);
}
}
let ancientRupeeAmount_89 = 90;
if (R.t(G.Has(G.EventAncientRupees))) {
if ((G.MediumLogic() === G.AccessibilityLevel["Normal"])) {
bonusRupees_86 = (bonusRupees_86 + ancientRupeeAmount_89);
} else {
oolRupees_87 = (oolRupees_87 + snakeRupeeAmount_88);
}
}
if ((R.method(G.Tracker, "FindObjectForCode", "shuffle_old_men")["CurrentStage"] !== 4)) {
for (const [__90, val_91] of R.iter(G.pairs(G.OldMenValues))) {
if (R.t(R.or((val_91[1] < 0), () => G.Has(val_91[2])))) {
rupees_85 = (rupees_85 + val_91[1]);
}
}
}
CachedValues_1["HasRupees"] = {1: rupees_85, 2: bonusRupees_86, 3: oolRupees_87};
}
return R.r1(G.All(G.CanFarmRupees, G.Any((rupees_85 >= count_84), G.All(((rupees_85 + bonusRupees_86) >= count_84), G.MediumLogic), G.All(G.Shovel, G.HardLogic), G.All((((rupees_85 + bonusRupees_86) + oolRupees_87) >= count_84), G.AccessibilityLevel["SequenceBreak"])), G.HasProgItem(10)));
};
G.CanFarmOreChunks = function () {
return R.r1(G.All(G.Any(G.Shovel, G.All(G.Any(G.CanReach(G.SubrosiaMountainEast), G.Bracelet, G.SwitchHook), G.HardLogic), G.All(G.Any(G.HasAnySword, G.MagicBoomerang), G.MediumLogic), G.All(G.CanBurnTrees, G.AccessibilityLevel["SequenceBreak"])), G.HasProgItem(10)));
};
G.HasOreChunks = function (count_92) {
return R.r1(G.All(G.CanFarmOreChunks, G.Any((R.method(G.Tracker, "ProviderCountForCode", G.OreChunkCount) >= count_92), G.ShuffleGoldOresVanilla)));
};
G.CanEncounterMaple = function () {
return R.r1(G.CanNormalKill(false, false));
};
G.CanMapleTrade = function () {
return R.r1(G.Has(G.LonLonEgg));
};
G.CanAnnoyMaple = function (pct_93) {
let itemCount_94 = 52;
for (const [__95, val_96] of R.iter(G.pairs(G.EssencesInWorld))) {
if (R.t(val_96)) {
itemCount_94 = (itemCount_94 + 1);
}
}
if ((G.HardLogic() === G.AccessibilityLevel["Normal"])) {
itemCount_94 = (itemCount_94 + 2);
} else if (R.t(G.Has(G.Medium))) {
itemCount_94 = (itemCount_94 + 5);
} else {
itemCount_94 = (itemCount_94 + 7);
}
itemCount_94 = (itemCount_94 + R.method(G.Tracker, "FindObjectForCode", G.GashaSetting)["CurrentStage"]);
if (R.t(G.Has(G.KeyTypeMasterBoth))) {
itemCount_94 = (itemCount_94 + 8);
} else if (R.t(G.Has(G.KeyTypeMasterSmall))) {
itemCount_94 = (itemCount_94 + 16);
} else {
itemCount_94 = (itemCount_94 + 46);
}
return R.r1(G.Any((((((R.method(G.Tracker, "ProviderCountForCode", G.ProgItem) - 3)) / itemCount_94) * 100) >= pct_93), G.AccessibilityLevel["SequenceBreak"]));
};
G.CanEnterTarm = function () {
return R.r1((R.method(G.Tracker, "ProviderCountForCode", G.Jewels) >= R.method(G.Tracker, "FindObjectForCode", G.TarmGateSetting)["CurrentStage"]));
};
G.CanLostWoods = function (allowDefault_97, forceDeku_98) {
allowDefault_97 = R.or(allowDefault_97, () => false);
forceDeku_98 = R.or(forceDeku_98, () => false);
let defaultSeason_99 = G.IndexToSeason[R.method(G.Tracker, "FindObjectForCode", "lost_woods_season")["CurrentStage"]];
let canDefault_100 = (defaultSeason_99 !== G.UnknownSeason);
for (let i_101 = 1, lim = 4, st = 1; st > 0 ? i_101 <= lim : i_101 >= lim; i_101 += st) {
let season_102 = G.IndexToSeason[R.method(G.Tracker, "FindObjectForCode", R.cat("lost_woods_", i_101))["CurrentStage"]];
canDefault_100 = R.and(R.and(allowDefault_97, () => canDefault_100), () => (defaultSeason_99 === season_102));
if (((!R.t(canDefault_100)) && (((season_102 === G.UnknownSeason) || (!R.t(G.Has(season_102))))))) {
return R.r1(false);
}
}
return R.r1(G.Any(forceDeku_98, G.CanReach(G.TarmLostWoodsScrub), G.All(G.LostWoodsVanilla, G.MediumLogic)));
};
G.CanPedestal = function (allowDefault_103, forceDeku_104) {
allowDefault_103 = R.or(allowDefault_103, () => false);
forceDeku_104 = R.or(forceDeku_104, () => false);
let defaultSeason_105 = G.IndexToSeason[R.method(G.Tracker, "FindObjectForCode", "lost_woods_season")["CurrentStage"]];
let canDefault_106 = (defaultSeason_105 !== G.UnknownSeason);
for (let i_107 = 1, lim = 4, st = 1; st > 0 ? i_107 <= lim : i_107 >= lim; i_107 += st) {
let season_108 = G.IndexToSeason[R.method(G.Tracker, "FindObjectForCode", R.cat("pedestal_", i_107))["CurrentStage"]];
canDefault_106 = R.and(R.and(allowDefault_103, () => canDefault_106), () => (defaultSeason_105 === season_108));
if (((!R.t(canDefault_106)) && (((season_108 === G.UnknownSeason) || (!R.t(G.Has(season_108))))))) {
return R.r1(false);
}
}
return R.r1(G.Any(forceDeku_104, G.CanReach(G.TarmPedestalScrub), G.All(G.PedestalVanilla, G.MediumLogic)));
};
G.Roosters = function (area_109, anyAmt_110, topAmt_111, botAmt_112, visited_113) {
if ((!R.t(area_109))) {
return R.r1(G.AccessibilityLevel["None"]);
}
visited_113 = R.or(visited_113, () => {});
G.table["insert"](visited_113, area_109);
if ((anyAmt_110 > (topAmt_111 + botAmt_112))) {
return R.r1(G.Any(G.Roosters(area_109, anyAmt_110, (topAmt_111 + 1), botAmt_112, visited_113), G.Roosters(area_109, anyAmt_110, topAmt_111, (botAmt_112 + 1), visited_113)));
} else if ((area_109 === G.RoosterArea["MtCucco"])) {
let rules_114 = {};
if ((botAmt_112 > 2)) {
G.error("Not implemented");
}
if ((botAmt_112 > 0)) {
G.table["insert"](rules_114, G.All(G.Any(G.Spring, G.SunkenCitySpring), G.Any(G.CanBreakFlowers, G.SpringBanana)));
}
if ((topAmt_111 > 3)) {
G.error("Not implemented");
}
if ((topAmt_111 === 3)) {
G.table["insert"](rules_114, G.All(G.Shovel, G.Boomerang));
} else if ((topAmt_111 === 2)) {
G.table["insert"](rules_114, G.Any(G.Shovel, G.All(G.Boomerang, G.CanRun)));
}
return R.r1(G.All(G.table["unpack"](rules_114)));
} else if ((area_109 === G.RoosterArea["Horon"])) {
return R.r1(G.All(G.Any(G.Jump3, G.Flippers, G.Dimitri), G.Roosters(G.RoosterArea["MtCucco"], anyAmt_110, topAmt_111, botAmt_112)));
} else if ((area_109 === G.RoosterArea["Sunken"])) {
let rule_115 = G.Any(G.All(G.Roosters(G.RoosterArea["Horon"], anyAmt_110, topAmt_111, botAmt_112, visited_113), G.Any(G.AnyFlute, G.All(G.NatzuIsMoosh, G.JumpLiquid4))), G.All(G.Roosters(G.RoosterArea["Horon"], (anyAmt_110 + 1), (topAmt_111 + 1), botAmt_112, visited_113), G.NatzuIsMoosh, G.Jump3), G.All(G.NatzuIsRicky, G.Flippers, G.Any(G.CanBreakFlowers, G.Roosters(G.RoosterArea["MtCucco"], (anyAmt_110 + 1), topAmt_111, botAmt_112, visited_113)), G.Roosters(G.RoosterArea["MtCucco"], anyAmt_110, topAmt_111, botAmt_112, visited_113)));
if ((!R.t(G.TableContains(visited_113, G.RoosterArea["Suburbs"])))) {
rule_115 = G.Any(rule_115, G.All(G.Any(G.Spring, G.EasternSuburbsSpring), G.Roosters(G.RoosterArea["Suburbs"], anyAmt_110, topAmt_111, botAmt_112, visited_113)));
}
return R.r1(rule_115);
} else if ((area_109 === G.RoosterArea["Suburbs"])) {
return R.r1(G.Any(G.Roosters(G.RoosterArea["Sunken"], anyAmt_110, topAmt_111, botAmt_112, visited_113), G.All(G.Roosters(G.RoosterArea["Horon"], anyAmt_110, topAmt_111, botAmt_112, visited_113), G.CanBurnTrees), G.All(G.Roosters(G.RoosterArea["Horon"], (anyAmt_110 + 1), topAmt_111, botAmt_112, visited_113), G.Any(G.Winter, G.NorthHoronWinter), G.Any(G.NorthHoronSummer, G.Spring, G.Autumn, G.Winter), G.Any(G.Flippers, G.Dimitri))));
} else if ((area_109 === G.RoosterArea["MoblinRoad"])) {
return R.r1(G.Any(G.All(G.Any(G.Winter, G.EasternSuburbsWinter), G.Roosters(G.RoosterArea["Suburbs"], anyAmt_110, topAmt_111, botAmt_112, visited_113)), G.Roosters(G.RoosterArea["Sunken"], anyAmt_110, (topAmt_111 + 1), (botAmt_112 + 1), visited_113)));
} else if ((area_109 === G.RoosterArea["Swamp"])) {
return R.r1(G.Any(G.All(G.Any(G.Summer, G.HolodrumPlainSummer, G.Jump4, G.Ricky, G.Moosh), G.Roosters(G.RoosterArea["Horon"], anyAmt_110, topAmt_111, botAmt_112, visited_113)), G.Roosters(G.RoosterArea["Horon"], (anyAmt_110 + 1), topAmt_111, (botAmt_112 + 1), visited_113)));
} else if ((area_109 === G.RoosterArea["Tarm"])) {
return R.r1(G.All(G.CanEnterTarm, G.Any(G.Summer, G.LostWoodsSummer, G.All(G.Any(G.Autumn, G.LostWoodsAutumn), G.MagicBoomerang, G.Jump1(false))), G.Any(G.Winter, G.LostWoodsWinter), G.Any(G.Spring, G.Summer, G.Autumn), G.Autumn, G.CanDestroyMushroom, G.Any(G.CanLostWoods, G.All(G.CanLostWoods(true), G.CanPedestal))));
}
G.error("Not implemented");
};
G.GetCuccos = function (area_116, anyAmt_117, topAmt_118, botAmt_119) {
let cacheStr_120 = R.cat("GetCuccos", R.cat(area_116, R.cat(G.tostring(anyAmt_117), R.cat(G.tostring(topAmt_118), G.tostring(botAmt_119)))));
if (R.t(CachedValues_1[cacheStr_120])) {
return R.r1(CachedValues_1[cacheStr_120]);
}
let access_121 = G.Roosters(area_116, anyAmt_117, topAmt_118, botAmt_119);
CachedValues_1[cacheStr_120] = access_121;
return R.r1(access_121);
};
G.HasKeys = function (key_122, master_123, unlock_124, needed_125, ool_126) {
let currentKeys_127 = R.method(G.Tracker, "ProviderCountForCode", key_122);
return R.r1(G.Any(G.All(G.KeyTypeMasterSmall, master_123), G.KeyUnlock(unlock_124), G.All(G.KeyTypeVanilla, G.Any((currentKeys_127 >= needed_125), G.All(((ool_126 !== undefined) && (currentKeys_127 >= ool_126)), G.AccessibilityLevel["SequenceBreak"])))));
};
G.KeyUnlock = function (unlock_128) {
return R.r1(G.All(G.KeyTypeUnlock, (unlock_128 !== undefined), unlock_128));
};
G.HasD1BossKey = function () {
return R.r1(G.Any(G.D1BossKey, G.All(G.KeyTypeMasterBoth, G.D1MasterKey)));
};
G.HasD2BossKey = function () {
return R.r1(G.Any(G.D2BossKey, G.All(G.KeyTypeMasterBoth, G.D2MasterKey)));
};
G.HasD3BossKey = function () {
return R.r1(G.Any(G.D3BossKey, G.All(G.KeyTypeMasterBoth, G.D3MasterKey)));
};
G.HasD4BossKey = function () {
return R.r1(G.Any(G.D4BossKey, G.All(G.KeyTypeMasterBoth, G.D4MasterKey)));
};
G.HasD5BossKey = function () {
return R.r1(G.Any(G.D5BossKey, G.All(G.KeyTypeMasterBoth, G.D5MasterKey)));
};
G.HasD6BossKey = function () {
return R.r1(G.Any(G.D6BossKey, G.All(G.KeyTypeMasterBoth, G.D6MasterKey)));
};
G.HasD7BossKey = function () {
return R.r1(G.Any(G.D7BossKey, G.All(G.KeyTypeMasterBoth, G.D7MasterKey)));
};
G.HasD8BossKey = function () {
return R.r1(G.Any(G.D8BossKey, G.All(G.KeyTypeMasterBoth, G.D8MasterKey)));
};
G.DungeonSettings = function () {
if ((!R.t(G.LOADED))) {
return;
}
if ((R.method(G.Tracker, "FindObjectForCode", "shuffle_dungeons")["CurrentStage"] === 0)) {
for (const [index_129, dungeon_130] of R.iter(G.ipairs(G.DungeonList))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(dungeon_130, "_ent_selector"))["CurrentStage"] = index_129;
}
} else {
for (const [__131, dungeon_132] of R.iter(G.ipairs(G.DungeonList))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(dungeon_132, "_ent_selector"))["CurrentStage"] = 0;
}
}
};
let DisplayDungeons_133 = function () {
if (((R.method(G.Tracker, "FindObjectForCode", "shuffle_dungeons")["CurrentStage"] === 1) && (R.method(G.Tracker, "FindObjectForCode", "fill_dungeons")["CurrentStage"] === 1))) {
for (const [__134, dungeon_135] of R.iter(G.ipairs(G.DungeonList))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(dungeon_135, "_ent_selector"))["CurrentStage"] = R.method(G.Tracker, "FindObjectForCode", R.cat(dungeon_135, "_ent_selector_hidden"))["CurrentStage"];
}
}
};
G.BossSettings = function () {
if ((!R.t(G.LOADED))) {
return;
}
if ((R.method(G.Tracker, "ProviderCountForCode", G.ShuffleBossOn) === 0)) {
for (let i_136 = 1, lim = 8, st = 1; st > 0 ? i_136 <= lim : i_136 >= lim; i_136 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(i_136, "_boss")))["CurrentStage"] = i_136;
}
} else {
for (let i_137 = 1, lim = 8, st = 1; st > 0 ? i_137 <= lim : i_137 >= lim; i_137 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(i_137, "_boss")))["CurrentStage"] = 0;
}
}
};
let DisplayBosses_138 = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", G.ShuffleBossOn) > 0) && (R.method(G.Tracker, "FindObjectForCode", "fill_bosses")["CurrentStage"] === 1))) {
for (let i_139 = 1, lim = 8, st = 1; st > 0 ? i_139 <= lim : i_139 >= lim; i_139 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(i_139, "_boss")))["CurrentStage"] = R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(i_139, "_boss_hidden")))["CurrentStage"];
}
}
};
G.SeasonSettings = function () {
if ((!R.t(G.LOADED))) {
return;
}
let regionList_140 = {1: "north_horon_season", 2: "suburbs_season", 3: "wow_season", 4: "plain_season", 5: "swamp_season", 6: "sunken_season", 7: "lost_woods_season", 8: "tarm_ruins_season", 9: "coast_season", 10: "remains_season"};
if ((R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] === 0)) {
for (const [__141, region_142] of R.iter(G.ipairs(regionList_140))) {
R.method(G.Tracker, "FindObjectForCode", region_142)["CurrentStage"] = G.DefaultSeasons[region_142];
}
} else if (((R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] === 1) || (R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] === 2))) {
for (const [__143, region_144] of R.iter(G.ipairs(regionList_140))) {
R.method(G.Tracker, "FindObjectForCode", region_144)["CurrentStage"] = 4;
R.method(G.Tracker, "FindObjectForCode", "horon_village_season")["CurrentStage"] = 4;
}
} else if ((R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] >= 3)) {
let season_145 = (R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] - 3);
for (const [__146, region_147] of R.iter(G.ipairs(regionList_140))) {
R.method(G.Tracker, "FindObjectForCode", region_147)["CurrentStage"] = season_145;
if ((R.method(G.Tracker, "FindObjectForCode", "horon_village_season_shuffle")["CurrentStage"] === 1)) {
R.method(G.Tracker, "FindObjectForCode", "horon_village_season")["CurrentStage"] = season_145;
}
}
}
};
let DisplaySeasons_148 = function () {
if (((((R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] === 1) || (R.method(G.Tracker, "FindObjectForCode", "default_seasons")["CurrentStage"] === 2))) && (R.method(G.Tracker, "FindObjectForCode", "fill_seasons")["CurrentStage"] === 1))) {
let regionList_149 = {1: "horon_village_season", 2: "north_horon_season", 3: "suburbs_season", 4: "wow_season", 5: "plain_season", 6: "swamp_season", 7: "sunken_season", 8: "lost_woods_season", 9: "tarm_ruins_season", 10: "coast_season", 11: "remains_season"};
for (const [__150, region_151] of R.iter(G.ipairs(regionList_149))) {
R.method(G.Tracker, "FindObjectForCode", region_151)["CurrentStage"] = R.method(G.Tracker, "FindObjectForCode", R.cat(region_151, "_hidden"))["CurrentStage"];
}
}
};
G.VanillaPortals = function () {
if ((!R.t(G.LOADED))) {
return;
}
let hol_portals_152 = {1: "suburbs", 2: "swamp", 3: "lake", 4: "mtcucco", 5: "horon", 6: "remains", 7: "upremains"};
let sub_portals_153 = {1: "mountain", 2: "market", 3: "furnace", 4: "village", 5: "pirates", 6: "volcano", 7: "d8"};
if ((R.method(G.Tracker, "FindObjectForCode", "shuffle_portals")["CurrentStage"] === 0)) {
for (const [index_154, portal_155] of R.iter(G.pairs(hol_portals_152))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(portal_155, "_portal_selector"))["CurrentStage"] = index_154;
}
for (const [index_156, portal_157] of R.iter(G.pairs(sub_portals_153))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(portal_157, "_portal_selector"))["CurrentStage"] = (index_156 + 6);
}
} else {
for (const [__158, portal_159] of R.iter(G.pairs(hol_portals_152))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(portal_159, "_portal_selector"))["CurrentStage"] = 0;
}
for (const [__160, portal_161] of R.iter(G.pairs(sub_portals_153))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(portal_161, "_portal_selector"))["CurrentStage"] = 6;
}
}
};
let DisplayPortals_162 = function () {
if ((R.method(G.Tracker, "FindObjectForCode", "fill_portals")["CurrentStage"] === 1)) {
if (((R.method(G.Tracker, "FindObjectForCode", "shuffle_portals")["CurrentStage"] === 1) || (R.method(G.Tracker, "FindObjectForCode", "shuffle_portals")["CurrentStage"] === 2))) {
let portal_list_163 = {1: "suburbs", 2: "swamp", 3: "lake", 4: "mtcucco", 5: "horon", 6: "remains", 7: "upremains", 8: "mountain", 9: "market", 10: "furnace", 11: "village", 12: "pirates", 13: "volcano", 14: "d8"};
for (const [__164, portal_165] of R.iter(G.pairs(portal_list_163))) {
R.method(G.Tracker, "FindObjectForCode", R.cat(portal_165, "_portal_selector"))["CurrentStage"] = R.method(G.Tracker, "FindObjectForCode", R.cat(portal_165, "_portal_selector_hidden"))["CurrentStage"];
}
}
}
};
let DisplayLostWoods_166 = function () {
if ((!R.t(G.LOADED))) {
return;
}
if (R.t(G.Has(G.LostWoodsVanilla))) {
for (let i_167 = 1, lim = 4, st = 1; st > 0 ? i_167 <= lim : i_167 >= lim; i_167 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("lost_woods_", i_167))["CurrentStage"] = G.LostWoodsDefault[i_167];
if ((i_167 < 4)) {
R.method(G.Tracker, "FindObjectForCode", R.cat("lost_woods_d_", i_167))["CurrentStage"] = (i_167 - 1);
}
}
} else {
for (let i_168 = 1, lim = 4, st = 1; st > 0 ? i_168 <= lim : i_168 >= lim; i_168 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("lost_woods_", i_168))["CurrentStage"] = 4;
if ((i_168 < 4)) {
R.method(G.Tracker, "FindObjectForCode", R.cat("lost_woods_d_", i_168))["CurrentStage"] = 4;
}
}
}
};
let DisplayPedestal_169 = function () {
if ((!R.t(G.LOADED))) {
return;
}
if (R.t(G.Has(G.PedestalVanilla))) {
for (let i_170 = 1, lim = 4, st = 1; st > 0 ? i_170 <= lim : i_170 >= lim; i_170 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("pedestal_", i_170))["CurrentStage"] = G.LostWoodsDefault[i_170];
if ((i_170 < 4)) {
R.method(G.Tracker, "FindObjectForCode", R.cat("pedestal_d_", i_170))["CurrentStage"] = 0;
}
}
} else {
for (let i_171 = 1, lim = 4, st = 1; st > 0 ? i_171 <= lim : i_171 >= lim; i_171 += st) {
R.method(G.Tracker, "FindObjectForCode", R.cat("pedestal_", i_171))["CurrentStage"] = 4;
if ((i_171 < 4)) {
R.method(G.Tracker, "FindObjectForCode", R.cat("pedestal_d_", i_171))["CurrentStage"] = 4;
}
}
}
};
G.OnChangeDungeonImages = function () {
let setting_172 = R.method(G.Tracker, "FindObjectForCode", "dungeon_number_setting");
for (let d_173 = 0, lim = 9, st = 1; st > 0 ? d_173 <= lim : d_173 >= lim; d_173 += st) {
if ((d_173 === 9)) {
d_173 = 11;
}
let dungeon_174 = R.method(G.Tracker, "FindObjectForCode", R.cat("d", R.cat(d_173, "_ent_selector")));
let idx_175 = R.or(R.and((setting_172["CurrentStage"] === 0), () => 1), () => 2);
for (const [__176, loc_177] of R.iter(G.ipairs(G.DungeonLocationDict[d_173]))) {
let section_178 = R.method(G.Tracker, "FindObjectForCode", loc_177);
if ((section_178["AccessibilityLevel"] === G.AccessibilityLevel["Normal"])) {
idx_175 = (idx_175 + 2);
break;
}
}
dungeon_174["Icon"] = R.method(G.ImageReference, "FromPackRelativePath", G.DungeonImageDict[dungeon_174["CurrentStage"]][idx_175]);
}
};
let OnFrameHandler_179 = function () {
R.method(G.ScriptHost, "RemoveOnFrameHandler", "load handler");
G.LOADED = true;
};
R.method(G.ScriptHost, "AddWatchForCode", "dungeon settings handler", "shuffle_dungeons", G.DungeonSettings);
R.method(G.ScriptHost, "AddWatchForCode", "dungeons handler", "fill_dungeons", DisplayDungeons_133);
R.method(G.ScriptHost, "AddWatchForCode", "boss shuffle handler", "shuffle_bosses", G.BossSettings);
R.method(G.ScriptHost, "AddWatchForCode", "dungeon boss handler", "fill_bosses", DisplayBosses_138);
R.method(G.ScriptHost, "AddWatchForCode", "seasons settings handler", "default_seasons", G.SeasonSettings);
R.method(G.ScriptHost, "AddWatchForCode", "seasons handler", "fill_seasons", DisplaySeasons_148);
R.method(G.ScriptHost, "AddWatchForCode", "portal settings handler", "shuffle_portals", G.VanillaPortals);
R.method(G.ScriptHost, "AddWatchForCode", "portal handler", "fill_portals", DisplayPortals_162);
R.method(G.ScriptHost, "AddWatchForCode", "lost woods handler", "randomize_lost_woods_main_sequence", DisplayLostWoods_166);
R.method(G.ScriptHost, "AddWatchForCode", "pedestal handler", "randomize_lost_woods_item_sequence", DisplayPedestal_169);
R.method(G.ScriptHost, "AddOnLocationSectionChangedHandler", "section changed handler", G.OnSectionChanged);
R.method(G.ScriptHost, "AddWatchForCode", "dungeon overlay item handler", "*", G.OnChangeDungeonImages);
R.method(G.ScriptHost, "AddOnLocationSectionChangedHandler", "dungeon overlay section handler", G.OnChangeDungeonImages);
R.method(G.ScriptHost, "AddOnFrameHandler", "load handler", OnFrameHandler_179);
R.method(G.ScriptHost, "AddWatchForCode", "see companion handler", G.Companion, function () {
let companion_180 = R.method(G.Tracker, "FindObjectForCode", G.Companion);
let location_181 = R.method(G.Tracker, "FindObjectForCode", "@Natzu/See Your Companion/");
if ((companion_180["CurrentStage"] === 3)) {
location_181["AvailableChestCount"] = 1;
} else {
location_181["AvailableChestCount"] = 0;
}
});
for (let i_182 = 1, lim = R.len(G.SeeSeasonVars), st = 1; st > 0 ? i_182 <= lim : i_182 >= lim; i_182 += st) {
R.method(G.ScriptHost, "AddWatchForCode", G.SeeSeasonVars[i_182][1], G.SeeSeasonVars[i_182][2], function () {
let season_183 = R.method(G.Tracker, "FindObjectForCode", G.SeeSeasonVars[i_182][2]);
let location_184 = R.method(G.Tracker, "FindObjectForCode", G.SeeSeasonVars[i_182][3]);
if ((season_183["CurrentStage"] === 4)) {
location_184["AvailableChestCount"] = 1;
} else {
location_184["AvailableChestCount"] = 0;
}
});
}
for (let i_185 = 1, lim = R.len(G.PortalSetVars), st = 1; st > 0 ? i_185 <= lim : i_185 >= lim; i_185 += st) {
R.method(G.ScriptHost, "AddWatchForCode", G.PortalSetVars[i_185][1], G.PortalSetVars[i_185][2], function () {
let portal_186 = R.method(G.Tracker, "FindObjectForCode", G.PortalSetVars[i_185][2]);
let location_187 = R.method(G.Tracker, "FindObjectForCode", G.PortalSetVars[i_185][3]);
if ((portal_186["CurrentStage"] === G.PortalDictionary[G.PortalSetVars[i_185][1]]["unknown"])) {
location_187["AvailableChestCount"] = 1;
} else {
location_187["AvailableChestCount"] = 0;
}
});
}
for (const [__188, val_189] of R.iter(G.ipairs(G.DungeonNumberWatch))) {
R.method(G.ScriptHost, "AddWatchForCode", R.cat("dungeon numbers ", val_189), val_189, G.OnChangeDungeonImages);
}
for (let i_190 = 1, lim = 8, st = 1; st > 0 ? i_190 <= lim : i_190 >= lim; i_190 += st) {
R.method(G.ScriptHost, "AddWatchForCode", R.cat("dungeon boss logic d", i_190), R.cat("d", R.cat(i_190, "_boss")), G.SetupBossLogic);
}
})();
// scripts/logic/menu.lua
(function () {
R.method(G.StartLocation, "connect_one_way_entrance", G.LowerNorthHoron, function () {
return R.r1(G.Has(G.StartImpa));
});
R.method(G.StartLocation, "connect_one_way_entrance", G.SunkenCity, function () {
return R.r1(G.Has(G.StartSunken));
});
R.method(G.StartLocation, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.Has(G.StartTemple));
});
R.method(G.StartLocation, "connect_one_way_entrance", G.SamasaDesert, function () {
return R.r1(G.Has(G.StartDesert));
});
R.method(G.StartLocation, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.Has(G.StartTarm));
});
})();
// scripts/logic/overworld/north_horon.lua
(function () {
R.method(G.LowerNorthHoron, "connect_one_way", G.NorthHoronFindSeason);
R.method(G.LowerEasternSuburbs, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.LowerNorthHoron, "connect_one_way", G.CatInTree, function () {
return R.r1(G.Has(G.Fish));
});
R.method(G.LowerNorthHoron, "connect_one_way", G.EyeglassPitsChest, function () {
return R.r1(G.Any(G.Jump4, G.All(G.Feather, G.Any(G.All(G.CanDestroyBushFlute(true), G.Autumn), G.NorthHoronAutumn))));
});
R.method(G.LowerNorthHoron, "connect_one_way", G.NorthHoronGasha, G.CanPlantGasha);
R.method(G.LowerNorthHoron, "connect_two_ways_entrance", G.UpperNorthHoron, function () {
return R.r1(G.CanDestroyBushFlute(true));
});
R.method(G.LowerNorthHoron, "connect_one_way_entrance", G.HoronVillage);
R.method(G.UpperNorthHoron, "connect_one_way", G.NorthHoronFindSeason);
R.method(G.LowerEasternSuburbs, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.UpperNorthHoron, "connect_two_ways_entrance", G.MalonHouse);
R.method(G.MalonHouse, "connect_one_way", G.MalonTrade, function () {
return R.r1(G.Has(G.Cuccodex));
});
R.method(G.UpperNorthHoron, "connect_one_way", G.NorthHoronOldMan, G.CanBurnTrees);
R.method(G.GnarledRootDoorstep, "connect_one_way_entrance", G.RedRingOldMan, function () {
return R.r1(G.Any(G.NorthHoronSummer, G.All(G.CanDestroyBushFlute(true), G.Summer)));
});
R.method(G.RedRingOldMan, "connect_one_way", G.RedRingOldManReward, G.AreEnoughGoldenBeastsSlain);
R.method(G.UpperNorthHoron, "connect_two_ways_entrance", G.GnarledRootDoorstep, G.CanDestroyBushFlute);
R.method(G.GnarledRootDoorstep, "connect_one_way_entrance", G.GnarledRootDungeon, function () {
return R.r1(G.Has(G.GnarledKey));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.GnarledRootDoorstep);
R.method(G.GnarledRootDungeon, "connect_two_ways_entrance", G.GnarledFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D1LeadsToD1));
});
R.method(G.UpperNorthHoron, "connect_one_way_entrance", G.NorthHolodrumPlain, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.GnarledRootDoorstep, "connect_one_way_entrance", G.NorthHolodrumPlain, function () {
return R.r1(G.Any(G.Dimitri, G.Flippers));
});
R.method(G.GnarledRootDoorstep, "connect_two_ways_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.Any(G.Dimitri, G.Flippers));
});
R.method(G.UpperNorthHoron, "connect_one_way_entrance", G.EyeglassLake, function () {
return R.r1(G.All(G.Any(G.NorthHoronSpring, G.NorthHoronAutumn, G.Spring, G.Autumn), G.Jump1, G.Any(G.Flippers, G.All(G.Dimitri, G.Bracelet, G.MediumLogic))));
});
R.method(G.UpperNorthHoron, "connect_one_way_entrance", G.FrozenEyeglassLake, function () {
return R.r1(G.All(G.Any(G.NorthHoronWinter, G.Winter), G.Jump1));
});
R.method(G.UpperNorthHoron, "connect_one_way_entrance", G.DryEyeglassLake, function () {
return R.r1(G.All(G.Any(G.NorthHoronSummer, G.Summer), G.Jump1));
});
R.method(G.EyeglassLake, "connect_one_way_entrance", G.UpperNorthHoron, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.EyeglassLake, "connect_one_way_entrance", G.EasternNorthHoron);
R.method(G.EyeglassLake, "connect_one_way_entrance", G.EyeglassPortal);
R.method(G.FrozenEyeglassLake, "connect_one_way_entrance", G.UpperNorthHoron, G.Jump1);
R.method(G.FrozenEyeglassLake, "connect_one_way_entrance", G.EasternNorthHoron);
R.method(G.FrozenEyeglassLake, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.Any(G.Flippers, G.JumpLiquid5, G.Dimitri));
});
R.method(G.DryEyeglassLake, "connect_one_way_entrance", G.DryEyeglassBombCave, G.BombPunchWall);
R.method(G.DryEyeglassBombCave, "connect_one_way", G.DryEyeglassBombCaveChest, function () {
return R.r1(G.Has(G.Flippers));
});
R.method(G.DryEyeglassLake, "connect_one_way_entrance", G.UpperNorthHoron, G.Jump1);
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.ReachSign);
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.LakeLeadsToFurnace, G.FurnaceLeadsToLake));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.EyeglassLake, function () {
return R.r1(G.All(G.Any(G.NorthHoronSpring, G.NorthHoronAutumn), G.Flippers));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.FrozenEyeglassLake, function () {
return R.r1(G.All(G.NorthHoronWinter, G.Any(G.Flippers, G.JumpLiquid5)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.Pedestal, function () {
return R.r1(G.All(G.NorthHoronSummer, G.HardLogic));
});
R.method(G.EasternNorthHoron, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.EasternNorthHoron, "connect_one_way", G.EyeglassGasha, function () {
return R.r1(G.All(G.Shovel, G.CanPlantGasha));
});
R.method(G.EasternNorthHoron, "connect_one_way_entrance", G.EyeglassLake, function () {
return R.r1(G.All(G.Any(G.NorthHoronSpring, G.NorthHoronAutumn, G.Spring, G.Autumn), G.Any(G.Flippers, G.Dimitri)));
});
R.method(G.EasternNorthHoron, "connect_one_way_entrance", G.FrozenEyeglassLake, function () {
return R.r1(G.Any(G.NorthHoronWinter, G.Winter));
});
R.method(G.EasternNorthHoron, "connect_one_way_entrance", G.DryEyeglassLake, function () {
return R.r1(G.All(G.Flippers, G.Any(G.NorthHoronSummer, G.Summer)));
});
R.method(G.EasternNorthHoron, "connect_one_way_entrance", G.DryEyeglassHiddenStairs, function () {
return R.r1(G.All(G.Summer, G.Bracelet));
});
R.method(G.DryEyeglassHiddenStairs, "connect_one_way", G.DryEyeglassHiddenStairsChest);
R.method(G.EasternNorthHoron, "connect_one_way_entrance", G.UnicornCave, function () {
return R.r1(G.All(G.CanDestroyMushroom(true), G.Autumn));
});
R.method(G.UpperNorthHoron, "connect_one_way_entrance", G.UnicornCave, function () {
return R.r1(G.All(G.Jump1, G.CanDestroyMushroom(true), G.NorthHoronAutumn, G.Any(G.Flippers, G.All(G.Dimitri, G.Bracelet, G.MediumLogic), G.All(G.Dimitri, G.Winter))));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.UnicornCave, function () {
return R.r1(G.All(G.CanDestroyMushroom(true), G.NorthHoronAutumn, G.Flippers));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.DryEyeglassHiddenStairs, function () {
return R.r1(G.All(G.Jump1, G.NorthHoronSummer, G.Bracelet));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.EasternNorthHoron, function () {
return R.r1(G.Any(G.Jump1, G.All(G.NorthHoronAutumn, G.CanDestroyMushroom)));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D5LeadsToD5));
});
R.method(G.GnarledRootDungeon, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD0));
});
R.method(G.GnarledRootDungeon, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToLC));
});
R.method(G.GnarledRootDungeon, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD2));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD3));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD4));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD5));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD6));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD7));
});
R.method(G.GnarledRootDungeon, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D1LeadsToD8));
});
R.method(G.UnicornCave, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD0));
});
R.method(G.UnicornCave, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToLC));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD1));
});
R.method(G.UnicornCave, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD2));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD3));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD4));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD6));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD7));
});
R.method(G.UnicornCave, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D5LeadsToD8));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToSuburbs, G.SuburbsLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToSwamp, G.SwampLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToCucco, G.CuccoLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToHoron, G.HoronLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToRemains, G.RemainsLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToUpperRemains, G.UpperRemainsLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToMountain, G.MountainLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToMarket, G.MarketLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToFurnace, G.FurnaceLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToVillage, G.VillageLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToPirates, G.PiratesLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToVolcano, G.VolcanoLeadsToLake)));
});
R.method(G.EyeglassPortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.LakeLeadsToD8, G.D8LeadsToLake)));
});
})();
// scripts/logic/overworld/horon_village.lua
(function () {
R.method(G.HoronVillage, "connect_one_way", G.HoronVillageFindSeason);
R.method(G.HoronVillage, "connect_one_way_entrance", G.ReachSign);
R.method(G.HoronVillage, "connect_one_way", G.HoronMushroomChest, function () {
return R.r1(G.Any(G.All(G.CanDestroyMushroom(true), G.Any(G.HoronVillageAutumn, G.HoronChaoticSeasons, G.Autumn)), G.CanDimitriClip));
});
R.method(G.HoronVillage, "connect_one_way", G.HoronTree, function () {
return R.r1(G.Any(G.CanHarvestSeeds, G.AccessibilityLevel["Inspect"]));
});
R.method(G.HoronVillage, "connect_one_way", G.HoronTreeHP, function () {
return R.r1(G.Any(G.CanBurnTrees, G.CanDimitriClip, G.AccessibilityLevel["Inspect"]));
});
R.method(G.HoronVillage, "connect_one_way", G.HoronGasha, G.CanPlantGasha);
R.method(G.HoronVillage, "connect_two_ways_entrance", G.MayorHouse);
R.method(G.MayorHouse, "connect_one_way", G.MayorsGift);
R.method(G.MayorHouse, "connect_one_way", G.MayorSecret);
R.method(G.MayorHouse, "connect_one_way", G.MayorBombWall, G.CanBombWall);
R.method(G.HoronVillage, "connect_two_ways_entrance", G.Vasu);
R.method(G.Vasu, "connect_one_way", G.VasuGift);
R.method(G.HoronVillage, "connect_one_way_entrance", G.HoronShop, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.HoronShopPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.HoronVillage, "connect_one_way_entrance", G.MemberShop, function () {
return R.r1(G.All(G.MembersCard, G.Any(G.HasRupees(G.ShopPrices[G.MemberShopPrice]), G.AccessibilityLevel["Inspect"])));
});
R.method(G.HoronVillage, "connect_one_way_entrance", G.AdvanceShop, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.AdvanceShopPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.HoronVillage, "connect_two_ways_entrance", G.ClockShop);
R.method(G.ClockShop, "connect_one_way", G.ClockShopTrade, function () {
return R.r1(G.Has(G.WoodenBird));
});
R.method(G.HoronVillage, "connect_one_way", G.ClockShopSecret, function () {
return R.r1(G.All(G.Shovel, G.Any(G.NobleSword, G.BiggoronSword, G.FoolsOre, G.All(G.WoodSword, G.MediumLogic))));
});
R.method(G.HoronVillage, "connect_two_ways_entrance", G.DrLeft);
R.method(G.DrLeft, "connect_one_way", G.DrLeftReward, G.CanLightTorches);
R.method(G.DrLeft, "connect_one_way_entrance", G.DrLeftBackyard, G.CanBombWall);
R.method(G.DrLeftBackyard, "connect_one_way", G.DrLeftBackyardChest, function () {
return R.r1(G.Any(G.HoronChaoticSeasons, G.HoronVillageWinter, G.JumpLiquid2(true), G.Flippers, G.Winter));
});
R.method(G.HoronVillage, "connect_one_way", G.HoronVillageOldMan, G.CanBurnTrees);
R.method(G.HoronVillage, "connect_one_way_entrance", G.MakuTree, function () {
return R.r1(G.Has(G.WoodSword));
});
R.method(G.MakuTree, "connect_one_way", G.MakuTreeGift);
R.method(G.MakuTree, "connect_one_way_entrance", G.MakuTreeReward1, function () {
return R.r1(G.Has(G.Essences, 3));
});
R.method(G.MakuTreeReward1, "connect_one_way_entrance", G.MakuTreeReward2, function () {
return R.r1(G.Has(G.Essences, 5));
});
R.method(G.MakuTreeReward2, "connect_one_way", G.MakuTreeReward3, function () {
return R.r1(G.Has(G.Essences, 7));
});
R.method(G.HoronVillage, "connect_two_ways_entrance", G.HoronPortalStairs);
R.method(G.HoronPortalStairs, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.Any(G.Jump6, G.MagicBoomerang));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.HoronPortalStairs, function () {
return R.r1(G.Any(G.Jump6, G.CanTriggerLever));
});
R.method(G.HoronPortal, "connect_two_ways_entrance", G.Pirates, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.HoronLeadsToPirates, G.PiratesLeadsToHoron));
});
R.method(G.HoronVillage, "connect_one_way_entrance", G.EastWesternCoast);
R.method(G.HoronVillage, "connect_one_way_entrance", G.LowerNorthHoron);
R.method(G.HoronVillage, "connect_one_way_entrance", G.LowerEasternSuburbs, G.CanBurnTrees);
R.method(G.HoronPortal, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToSuburbs, G.SuburbsLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToSwamp, G.SwampLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToLake, G.LakeLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToCucco, G.CuccoLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToRemains, G.RemainsLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToUpperRemains, G.UpperRemainsLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToMountain, G.MountainLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToMarket, G.MarketLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToFurnace, G.FurnaceLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToVillage, G.VillageLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToVolcano, G.VolcanoLeadsToHoron)));
});
R.method(G.HoronPortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.HoronLeadsToD8, G.D8LeadsToHoron)));
});
})();
// scripts/logic/overworld/western_coast.lua
(function () {
R.method(G.EastWesternCoast, "connect_one_way_entrance", G.Maple, G.CanEncounterMaple);
R.method(G.Maple, "connect_one_way", G.MapleTrade, G.CanMapleTrade);
R.method(G.EastWesternCoast, "connect_one_way", G.WesternCoastFindSeason);
R.method(G.EastWesternCoast, "connect_one_way", G.BlackBeast, function () {
return R.r1(G.All(G.CanShootLongTorches, G.MysterySeeds, G.CanKillMoldorm));
});
R.method(G.EastWesternCoast, "connect_one_way", G.GoldenDarknutKill, function () {
return R.r1(G.All(G.WesternCoastSpring, G.Any(G.Dimitri, G.CanBeatGoldenBeast)));
});
R.method(G.EastWesternCoast, "connect_two_ways_entrance", G.HerosCave);
R.method(G.HerosCave, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D0LeadsToD0));
});
R.method(G.EastWesternCoast, "connect_one_way_entrance", G.HerosCaveLedge, function () {
return R.r1(G.All(G.CanDestroyBushFlute(true), G.D0AltVanilla));
});
R.method(G.EastWesternCoast, "connect_one_way_entrance", G.HoronVillage);
R.method(G.EastWesternCoast, "connect_two_ways_entrance", G.WestWesternCoast, function () {
return R.r1(G.All(G.CanReach(G.Pirates), G.PolishedBell));
}, {1: G.Pirates});
R.method(G.WestWesternCoast, "connect_one_way", G.WesternCoastChest);
R.method(G.WestWesternCoast, "connect_one_way", G.WesternCoastGasha, G.CanPlantGasha);
R.method(G.WestWesternCoast, "connect_one_way_entrance", G.WesternCoastOldMan, G.CanBurnTrees);
R.method(G.WestWesternCoast, "connect_one_way_entrance", G.WesternCoastHouse);
R.method(G.WesternCoastHouse, "connect_one_way", G.WesternCoastHouseChest);
R.method(G.WesternCoastHouse, "connect_one_way_entrance", G.WesternCoastStump, function () {
return R.r1(G.All(G.CanBombWall, G.Any(G.Feather, G.HardLogic)));
});
R.method(G.WesternCoastStump, "connect_one_way", G.GoldenDarknutKill, function () {
return R.r1(G.All(G.CanReach(G.Pirates), G.PolishedBell, G.Spring, G.Any(G.Dimitri, G.CanBeatGoldenBeast)));
}, {1: G.Pirates});
R.method(G.WestWesternCoast, "connect_one_way_entrance", G.Graveyard, function () {
return R.r1(G.Any(G.WesternCoastSummer, G.All(G.Summer, G.CanBombWall, G.Any(G.Feather, G.HardLogic)), G.All(G.Jump3, G.Any(G.WesternCoastSpring, G.All(G.Spring, G.CanBombWall, G.Any(G.Feather, G.HardLogic))))));
});
R.method(G.WestWesternCoast, "connect_one_way_entrance", G.GraveyardWinter, function () {
return R.r1(G.All(G.Jump3, G.Any(G.WesternCoastWinter, G.All(G.Winter, G.CanBombWall, G.Any(G.Feather, G.HardLogic)))));
});
R.method(G.WestWesternCoast, "connect_one_way_entrance", G.GraveyardAutumn, function () {
return R.r1(G.All(G.Jump3, G.Any(G.WesternCoastAutumn, G.All(G.Autumn, G.CanBombWall, G.Any(G.Feather, G.HardLogic)))));
});
R.method(G.Graveyard, "connect_one_way_entrance", G.ExplorersCrypt);
R.method(G.GraveyardAutumn, "connect_one_way_entrance", G.ExplorersCrypt);
R.method(G.GraveyardAutumn, "connect_one_way", G.GraveyardHP, function () {
return R.r1(G.Any(G.CanDestroyMushroom, G.AccessibilityLevel["Inspect"]));
});
R.method(G.Graveyard, "connect_one_way", G.GraveyardHP, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.GraveyardWinter, "connect_one_way", G.GraveyardHP, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.GraveyardWinter, "connect_one_way_entrance", G.ExplorersCrypt, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.Graveyard, "connect_one_way_entrance", G.WestWesternCoast);
R.method(G.GraveyardAutumn, "connect_one_way_entrance", G.WestWesternCoast);
R.method(G.GraveyardWinter, "connect_one_way_entrance", G.WestWesternCoast);
R.method(G.ExplorersCrypt, "connect_one_way", G.GraveyardSecret, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.ExplorersCrypt, "connect_one_way", G.WesternCoastFindSeason);
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.Graveyard, function () {
return R.r1(G.Any(G.WesternCoastSpring, G.WesternCoastSummer));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.GraveyardAutumn, function () {
return R.r1(G.Has(G.WesternCoastAutumn));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.GraveyardWinter, function () {
return R.r1(G.All(G.WesternCoastWinter, G.Shovel));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D7LeadsToD7));
});
R.method(G.HerosCave, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToLC));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD1));
});
R.method(G.HerosCave, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD2));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD3));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD4));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD5));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD6));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD7));
});
R.method(G.HerosCave, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D0LeadsToD8));
});
R.method(G.LinkedCave, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.LinkedCaveEnabled, G.Any(G.ShuffleDungeonOff, G.LCLeadsToLC)));
});
R.method(G.LinkedCave, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD0));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD1));
});
R.method(G.LinkedCave, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD2));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD3));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD4));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD5));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD6));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD7));
});
R.method(G.LinkedCave, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.LCLeadsToD8));
});
R.method(G.ExplorersCrypt, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD0));
});
R.method(G.ExplorersCrypt, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToLC));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD1));
});
R.method(G.ExplorersCrypt, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD2));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD3));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD4));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD5));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD6));
});
R.method(G.ExplorersCrypt, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D7LeadsToD8));
});
})();
// scripts/logic/overworld/eastern_suburbs.lua
(function () {
R.method(G.LowerEasternSuburbs, "connect_one_way", G.EasternSuburbsFindSeason);
R.method(G.LowerEasternSuburbs, "connect_one_way", G.HoronVillageFindSeason);
R.method(G.LowerEasternSuburbs, "connect_one_way_entrance", G.ReachSign);
R.method(G.LowerEasternSuburbs, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.LowerEasternSuburbs, "connect_one_way", G.WindmillHP, function () {
return R.r1(G.Any(G.EasternSuburbsWinter, G.Winter, G.CanDimitriClip, G.AccessibilityLevel["Inspect"]));
});
R.method(G.LowerEasternSuburbs, "connect_one_way", G.WindmillTrade, function () {
return R.r1(G.Has(G.EngineGrease));
});
R.method(G.LowerEasternSuburbs, "connect_one_way", G.SuburbsSpringCave, function () {
return R.r1(G.All(G.Bracelet, G.Any(G.EasternSuburbsSpring, G.Spring), G.Any(G.MagnetGlove, G.Jump3)));
});
R.method(G.LowerEasternSuburbs, "connect_one_way", G.SuburbsGasha, G.CanPlantGasha);
R.method(G.LowerEasternSuburbs, "connect_one_way_entrance", G.HoronVillage, function () {
return R.r1(G.All(G.CanUseSeeds, G.EmberSeeds));
});
R.method(G.LowerEasternSuburbs, "connect_one_way_entrance", G.SamasaDesert, function () {
return R.r1(G.CanReach(G.Pirates));
}, {1: G.Pirates});
R.method(G.LowerEasternSuburbs, "connect_one_way_entrance", G.UpperEasternSuburbs, function () {
return R.r1(G.All(G.Any(G.EasternSuburbsSpring, G.EasternSuburbsSummer, G.EasternSuburbsAutumn, G.Spring, G.Summer, G.Autumn), G.Any(G.JumpLiquid1, G.Flippers, G.Dimitri, G.SwitchHook)));
});
R.method(G.LowerEasternSuburbs, "connect_two_ways_entrance", G.UpperEasternSuburbsWinter, function () {
return R.r1(G.Any(G.EasternSuburbsWinter, G.Winter));
});
R.method(G.LowerEasternSuburbs, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.CanDestroyBushFlute(true));
});
R.method(G.SuburbsPortal, "connect_two_ways_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.SuburbsLeadsToMountain, G.MountainLeadsToSuburbs));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.LowerEasternSuburbs, G.CanDestroyBush);
R.method(G.SamasaDesert, "connect_one_way", G.SamasaDesertChest, function () {
return R.r1(G.Has(G.Flippers));
});
R.method(G.SamasaDesert, "connect_one_way", G.SamasaDesertPit, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.SamasaDesert, "connect_one_way", G.SamasaDesertGasha, G.CanPlantGasha);
R.method(G.SamasaDesert, "connect_one_way", G.SamasaScrub, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.SamasaCaveScrubPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.SamasaDesert, "connect_one_way_entrance", G.Pirates);
R.method(G.SamasaDesert, "connect_two_ways_entrance", G.LinkedCave, function () {
return R.r1(G.Has(G.LinkedCaveDesert));
});
R.method(G.SamasaDesert, "connect_one_way_entrance", G.LinkedCaveLedge, function () {
return R.r1(G.All(G.LinkedCaveDesert, G.LCAltVanilla, G.CanDestroyBush(true)));
});
R.method(G.UpperEasternSuburbs, "connect_one_way", G.EasternSuburbsFindSeason);
R.method(G.UpperEasternSuburbs, "connect_one_way_entrance", G.LowerEasternSuburbs, function () {
return R.r1(G.All(G.Any(G.EasternSuburbsSpring, G.EasternSuburbsSummer, G.EasternSuburbsAutumn, G.Spring, G.Summer, G.Autumn), G.Any(G.JumpLiquid1, G.Flippers, G.Dimitri, G.All(G.SwitchHook, G.MediumLogic))));
});
R.method(G.UpperEasternSuburbs, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.UpperEasternSuburbsWinter, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.UpperEasternSuburbs, "connect_one_way_entrance", G.UpperEasternSuburbsWinter, function () {
return R.r1(G.Has(G.Winter));
});
R.method(G.UpperEasternSuburbsWinter, "connect_one_way", G.EasternSuburbsFindSeason);
R.method(G.UpperEasternSuburbsWinter, "connect_one_way_entrance", G.UpperEasternSuburbs, function () {
return R.r1(G.Any(G.Spring, G.Summer, G.Autumn));
});
R.method(G.UpperEasternSuburbs, "connect_one_way_entrance", G.SunkenDoorstep, function () {
return R.r1(G.Any(G.EasternSuburbsSpring, G.Spring));
});
R.method(G.UpperEasternSuburbsWinter, "connect_one_way_entrance", G.MoblinRoad);
R.method(G.UpperEasternSuburbs, "connect_one_way_entrance", G.WoodsOfWinter);
R.method(G.UpperEasternSuburbsWinter, "connect_one_way_entrance", G.WoodsOfWinter, function () {
return R.r1(G.Any(G.All(G.Feather, G.Bracelet), G.All(G.SwitchHook, G.Bracelet, G.MediumLogic), G.Shovel, G.AnyFlute));
});
R.method(G.MoblinRoad, "connect_one_way", G.EasternSuburbsFindSeason);
R.method(G.MoblinRoad, "connect_one_way", G.WoodsOfWinterFindSeason);
R.method(G.MoblinRoad, "connect_one_way_entrance", G.ReachSign, function () {
return R.r1(G.Any(G.WoodsOfWinterSpring, G.WoodsOfWinterSummer, G.WoodsOfWinterAutumn, G.Spring, G.Summer, G.Autumn));
});
R.method(G.MoblinRoad, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.MoblinRoad, "connect_one_way_entrance", G.UpperEasternSuburbsWinter, function () {
return R.r1(G.Any(G.EasternSuburbsWinter, G.Winter));
});
R.method(G.MoblinRoad, "connect_one_way_entrance", G.MoblinRoadBombCave, function () {
return R.r1(G.All(G.BombPunchWall, G.Any(G.WoodsOfWinterSpring, G.WoodsOfWinterSummer, G.WoodsOfWinterAutumn, G.Spring, G.Summer, G.Autumn)));
});
R.method(G.MoblinRoadBombCave, "connect_one_way", G.MoblinRoadBombCaveChest, G.CanDestroyBush);
R.method(G.MoblinRoad, "connect_two_ways_entrance", G.MoblinRoadWaterfallCaveChest, function () {
return R.r1(G.Any(G.JumpLiquid3(true), G.Flippers));
});
R.method(G.MoblinRoad, "connect_one_way_entrance", G.Holly, function () {
return R.r1(G.Any(G.WoodsOfWinterWinter, G.Winter));
});
R.method(G.MoblinRoad, "connect_one_way", G.SuburbsOldMan, G.CanBurnTrees);
R.method(G.MoblinRoad, "connect_one_way", G.SuburbsHP, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri, G.Bracelet, G.Feather, G.AccessibilityLevel["Inspect"]));
});
R.method(G.WoodsOfWinter, "connect_one_way", G.EasternSuburbsFindSeason);
R.method(G.WoodsOfWinter, "connect_one_way", G.WoodsOfWinterFindSeason);
R.method(G.WoodsOfWinter, "connect_one_way_entrance", G.UpperEasternSuburbs, function () {
return R.r1(G.Any(G.EasternSuburbsSpring, G.EasternSuburbsSummer, G.EasternSuburbsAutumn));
});
R.method(G.WoodsOfWinter, "connect_one_way_entrance", G.UpperEasternSuburbsWinter, function () {
return R.r1(G.All(G.EasternSuburbsWinter, G.Any(G.All(G.Jump1, G.Bracelet), G.All(G.SwitchHook, G.Bracelet, G.MediumLogic), G.CanRemoveSnow)));
});
R.method(G.WoodsOfWinter, "connect_one_way", G.WoodsOfWinterTree, function () {
return R.r1(G.Any(G.CanHarvestSeeds, G.AccessibilityLevel["Inspect"]));
});
R.method(G.WoodsOfWinter, "connect_one_way", G.GoldenMoblinKill, function () {
return R.r1(G.All(G.Any(G.WoodsOfWinterAutumn, G.Autumn), G.Any(G.All(G.EmberSeeds, G.CanUseSeeds, G.MediumLogic), G.Dimitri, G.CanBeatGoldenBeast)));
});
R.method(G.WoodsOfWinter, "connect_one_way_entrance", G.SnakesRemains, G.CanDestroyBushFlute);
R.method(G.SnakesRemains, "connect_one_way", G.GoldenMoblinKill, function () {
return R.r1(G.All(G.WoodsOfWinterAutumn, G.FoolsOre, G.AccessibilityLevel["SequenceBreak"]));
});
R.method(G.SnakesRemains, "connect_one_way", G.WoodsOfWinterFindSeason);
R.method(G.SnakesRemains, "connect_one_way_entrance", G.WoodsOfWinter, G.CanDestroyBush);
R.method(G.SnakesRemains, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D2LeadsToD2));
});
R.method(G.WoodsOfWinter, "connect_two_ways_entrance", G.UpperSnakesRemains, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.UpperSnakesRemains, "connect_two_ways_entrance", G.SnakeAltEntrance, function () {
return R.r1(G.Has(G.D2AltVanilla));
});
R.method(G.WoodsOfWinter, "connect_one_way_entrance", G.WoodsOfWinterMushroomCave, function () {
return R.r1(G.Any(G.All(G.CanDestroyMushroom(true), G.Any(G.WoodsOfWinterAutumn, G.Autumn)), G.CanDimitriClip));
});
R.method(G.WoodsOfWinterMushroomCave, "connect_one_way", G.WoodsOfWinterMushroomCaveChest, function () {
return R.r1(G.Any(G.MagnetGlove, G.Jump4));
});
R.method(G.SnakesRemains, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD0));
});
R.method(G.SnakesRemains, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToLC));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD1));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD3));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD4));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD5));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD6));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD7));
});
R.method(G.SnakesRemains, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D2LeadsToD8));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToSwamp, G.SwampLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToLake, G.LakeLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToCucco, G.CuccoLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToHoron, G.HoronLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToRemains, G.RemainsLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToUpperRemains, G.UpperRemainsLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToMountain, G.MountainLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToMarket, G.MarketLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToFurnace, G.FurnaceLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToVillage, G.VillageLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToPirates, G.PiratesLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToVolcano, G.VolcanoLeadsToSuburbs)));
});
R.method(G.SuburbsPortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SuburbsLeadsToD8, G.D8LeadsToSuburbs)));
});
})();
// scripts/logic/overworld/holodrum_plain.lua
(function () {
R.method(G.NorthHolodrumPlain, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.NorthHolodrumPlain, "connect_one_way", G.HolodrumPlainFindSeason);
R.method(G.NorthHolodrumPlain, "connect_one_way", G.NorthHoronFindSeason);
R.method(G.NorthHolodrumPlain, "connect_one_way_entrance", G.ReachSign);
R.method(G.NorthHolodrumPlain, "connect_one_way", G.HolodrumPlainTree, function () {
return R.r1(G.Any(G.CanHarvestSeeds, G.AccessibilityLevel["Inspect"]));
});
R.method(G.NorthHolodrumPlain, "connect_one_way", G.Blaino, G.CanFarmRupees);
R.method(G.NorthHolodrumPlain, "connect_one_way", G.HolodrumPlainMushroomCave, function () {
return R.r1(G.All(G.Flippers, G.Any(G.All(G.CanDestroyMushroom(true), G.Any(G.HolodrumPlainAutumn, G.Autumn)), G.CanDimitriClip)));
});
R.method(G.NorthHolodrumPlain, "connect_one_way", G.NorthHolodrumPlainOldMan, function () {
return R.r1(G.All(G.CanBurnTrees, G.Any(G.HolodrumPlainSummer, G.Ricky, G.All(G.Summer, G.Any(G.Jump1, G.All(G.CanDestroyBushFlute(true), G.Any(G.Flippers, G.Dimitri)))))));
});
R.method(G.NorthHolodrumPlain, "connect_one_way", G.TreehouseOldMan, function () {
return R.r1(G.All(G.Any(G.Flippers, G.Dimitri), G.HasEnoughEssencesForTreehouse));
});
R.method(G.NorthHolodrumPlain, "connect_one_way", G.UnderNatzuBridge, function () {
return R.r1(G.Has(G.Flippers));
});
R.method(G.HolodrumPlainSign, "connect_one_way", G.HolodrumPlainFloodedCave, function () {
return R.r1(G.Has(G.Flippers));
});
R.method(G.SouthHolodrumPlain, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.SouthHolodrumPlain, "connect_one_way", G.MrsRuul, function () {
return R.r1(G.Has(G.GhastlyDoll));
});
R.method(G.SouthHolodrumPlain, "connect_one_way", G.SouthHolodrumPlainGasha, function () {
return R.r1(G.All(G.CanPlantGasha, G.CanDestroyBushFlute, G.Shovel));
});
R.method(G.SouthHolodrumPlain, "connect_one_way", G.SouthHolodrumPlainOldMan, G.CanBurnTrees);
R.method(G.NorthHolodrumPlain, "connect_one_way", G.HolodrumPlainIsland, function () {
return R.r1(G.All(G.CanPlantGasha, G.Any(G.Flippers, G.Dimitri), G.Any(G.CanDestroyBush, G.Dimitri)));
});
R.method(G.NorthHolodrumPlain, "connect_one_way_entrance", G.SouthHolodrumPlain, function () {
return R.r1(G.Any(G.HolodrumPlainWinter, G.RickyGloves, G.Jump1));
});
R.method(G.NorthHolodrumPlain, "connect_two_ways_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.NorthHolodrumPlain, "connect_two_ways_entrance", G.SouthGoronMountain, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.NorthHolodrumPlain, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.Has(G.RickyGloves));
});
R.method(G.SouthHolodrumPlain, "connect_one_way_entrance", G.NorthHolodrumPlain, function () {
return R.r1(G.Any(G.HolodrumPlainWinter, G.Winter, G.Jump1));
});
R.method(G.SouthHolodrumPlain, "connect_one_way_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.CanDestroyBushFlute(true));
});
R.method(G.HolodrumPlainSign, "connect_one_way_entrance", G.ReachSign);
R.method(G.HolodrumPlainSign, "connect_one_way_entrance", G.SouthHolodrumPlain, function () {
return R.r1(G.Any(G.CanDestroyBush, G.Dimitri));
});
R.method(G.NorthHolodrumPlain, "connect_one_way_entrance", G.UpperNorthHoron, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.SouthHolodrumPlain, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.Any(G.HolodrumPlainSummer, G.Summer, G.Jump4, G.Ricky, G.Moosh));
});
R.method(G.HolodrumPlainSign, "connect_one_way_entrance", G.SouthSpoolSwamp, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.NorthHolodrumPlain, "connect_two_ways_entrance", G.SouthGoronMountain, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.NorthHolodrumPlain, "connect_two_ways_entrance", G.NatzuWest);
R.method(G.NorthHolodrumPlain, "connect_one_way", G.OnoxGasha, function () {
return R.r1(G.All(G.CanPlantGasha, G.Shovel));
});
R.method(G.NorthHolodrumPlain, "connect_one_way_entrance", G.LowerTempleRemains, G.Jump3);
R.method(G.LowerTempleRemains, "connect_one_way_entrance", G.NorthHolodrumPlain, function () {
return R.r1(G.Any(G.Jump3, G.SwitchHook));
});
R.method(G.NorthHolodrumPlain, "connect_one_way_entrance", G.OnoxCastle, G.CanGoal);
})();
// scripts/logic/overworld/natzu.lua
(function () {
R.method(G.NatzuWest, "connect_one_way", G.HolodrumPlainFindSeason);
R.method(G.NatzuWest, "connect_two_ways_entrance", G.NatzuRickyWest, function () {
return R.r1(G.Has(G.NatzuIsRicky));
});
R.method(G.NatzuRickyWest, "connect_two_ways_entrance", G.NatzuRickyEast, G.Ricky);
R.method(G.NatzuRickyEast, "connect_one_way_entrance", G.MoblinKeepBridge);
R.method(G.NatzuRickyEast, "connect_one_way", G.NatzuScrub, function () {
return R.r1(G.CanDestroyBushFlute(true));
});
R.method(G.NatzuRickyEast, "connect_two_ways_entrance", G.SunkenDoorstep, function () {
return R.r1(G.Has(G.NatzuIsRicky));
});
R.method(G.NatzuWest, "connect_two_ways_entrance", G.NatzuDimitriWest, function () {
return R.r1(G.Has(G.NatzuIsDimitri));
});
R.method(G.NatzuDimitriWest, "connect_two_ways_entrance", G.NatzuDimitriEast, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.NatzuDimitriEast, "connect_one_way_entrance", G.MoblinKeepBridge, function () {
return R.r1(G.Any(G.Dimitri, G.All(G.SwimmersRing, G.Flippers, G.MediumLogic)));
});
R.method(G.MoblinKeepBridge, "connect_one_way_entrance", G.NatzuDimitriEast, function () {
return R.r1(G.Any(G.Dimitri, G.Flippers));
});
R.method(G.NatzuDimitriEast, "connect_one_way", G.NatzuScrub, G.Dimitri);
R.method(G.NatzuDimitriEast, "connect_two_ways_entrance", G.SunkenDoorstep, function () {
return R.r1(G.All(G.NatzuIsDimitri, G.Feather));
});
R.method(G.NatzuDimitriEast, "connect_one_way_entrance", G.NatzuPlatformCave, G.JumpLiquid5);
R.method(G.NatzuWest, "connect_two_ways_entrance", G.NatzuMooshWest, function () {
return R.r1(G.Has(G.NatzuIsMoosh));
});
R.method(G.NatzuMooshWest, "connect_two_ways_entrance", G.NatzuMooshEast, function () {
return R.r1(G.Any(G.Moosh, G.All(G.CanDestroyBush(true), G.Jump3, G.MediumLogic)));
});
R.method(G.NatzuMooshWest, "connect_one_way", G.NatzuScrub, function () {
return R.r1(G.Any(G.Moosh, G.JumpLiquid4, G.All(G.CanDestroyBush(true), G.Jump4)));
});
R.method(G.NatzuMooshEast, "connect_one_way_entrance", G.MoblinKeepBridge, function () {
return R.r1(G.Any(G.Moosh, G.All(G.CanDestroyBush(true), G.Jump3)));
});
R.method(G.NatzuMooshEast, "connect_two_ways_entrance", G.SunkenDoorstep, function () {
return R.r1(G.All(G.NatzuIsMoosh, G.Any(G.Moosh, G.JumpLiquid3)));
});
R.method(G.NatzuScrub, "connect_one_way", G.DekuSecret, function () {
return R.r1(G.All(G.CanUseSeeds, G.EmberSeeds, G.ScentSeeds, G.PegasusSeeds, G.GaleSeeds, G.MysterySeeds));
});
R.method(G.MoblinKeepBridge, "connect_one_way_entrance", G.ReachSign);
R.method(G.MoblinKeepBridge, "connect_two_ways_entrance", G.MoblinKeep, function () {
return R.r1(G.Any(G.JumpLiquid4(true), G.Flippers));
});
R.method(G.MoblinKeep, "connect_one_way", G.GreatMoblinChest, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.MoblinKeep, "connect_one_way_entrance", G.SunkenDoorstep);
R.method(G.SunkenDoorstep, "connect_one_way_entrance", G.MoblinKeep, G.CanDimitriClip);
R.method(G.SunkenDoorstep, "connect_one_way", G.EasternSuburbsFindSeason);
R.method(G.SunkenDoorstep, "connect_one_way", G.SunkenCityFindSeason);
R.method(G.SunkenDoorstep, "connect_one_way_entrance", G.UpperEasternSuburbs, function () {
return R.r1(G.Any(G.EasternSuburbsSpring, G.EasternSuburbsSummer, G.EasternSuburbsAutumn));
});
R.method(G.SunkenDoorstep, "connect_one_way_entrance", G.UpperEasternSuburbsWinter, function () {
return R.r1(G.Has(G.EasternSuburbsWinter));
});
R.method(G.SunkenDoorstep, "connect_two_ways_entrance", G.SunkenCity, function () {
return R.r1(G.Any(G.SunkenCityWinter, G.Feather, G.Flippers, G.Dimitri));
});
})();
// scripts/logic/overworld/spool_swamp.lua
(function () {
R.method(G.NorthSpoolSwamp, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.NorthSpoolSwamp, "connect_one_way", G.SpoolSwampFindSeason);
R.method(G.NorthSpoolSwamp, "connect_one_way_entrance", G.ReachSign);
R.method(G.SouthSpoolSwamp, "connect_one_way", G.SpoolSwampFindSeason);
R.method(G.NorthSpoolSwamp, "connect_one_way", G.SwampTree, function () {
return R.r1(G.Any(G.CanHarvestSeeds, G.AccessibilityLevel["Inspect"]));
});
R.method(G.NorthSpoolSwamp, "connect_one_way", G.SwampVasuDigSpot, function () {
return R.r1(G.All(G.SpoolSwampSummer, G.Shovel));
});
R.method(G.SpoolSwampStump, "connect_one_way", G.SwampVasuDigSpot, function () {
return R.r1(G.All(G.Summer, G.Shovel));
});
R.method(G.NorthSpoolSwamp, "connect_one_way", G.LostWoodsFindSeason);
R.method(G.NorthSpoolSwamp, "connect_one_way_entrance", G.SouthHolodrumPlain);
R.method(G.NorthSpoolSwamp, "connect_one_way_entrance", G.TarmEntrance, G.CanEnterTarm);
R.method(G.NorthSpoolSwamp, "connect_one_way_entrance", G.FloodgateKeeper);
R.method(G.FloodgateKeeper, "connect_one_way_entrance", G.FloodgateLever, function () {
return R.r1(G.Any(G.CanTriggerLever, G.All(G.Bracelet, G.HardLogic)));
});
R.method(G.FloodgateLever, "connect_one_way_entrance", G.FloodgateKeyhole, function () {
return R.r1(G.All(G.Bracelet, G.Any(G.Flippers, G.Cape, G.All(G.Feather, G.MediumLogic), G.CanRun, G.All(G.CaneOfSomaria, G.MediumLogic))));
});
R.method(G.FloodgateKeyhole, "connect_one_way", G.SwampScrub, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.SpoolSwampScrubPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.FloodgateKeyhole, "connect_one_way", G.SwampNorthGashaSpot, G.CanPlantGasha);
R.method(G.FloodgateKeyhole, "connect_one_way_entrance", G.SpoolSwampStump, function () {
return R.r1(G.Has(G.FloodgateKey));
});
R.method(G.SpoolSwampStump, "connect_one_way_entrance", G.PoisonMothLair, function () {
return R.r1(G.Any(G.SpoolSwampSummer, G.Summer));
});
R.method(G.PoisonMothLair, "connect_two_ways_entrance", G.PoisonFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D3LeadsToD3));
});
R.method(G.SpoolSwampStump, "connect_one_way_entrance", G.MiddleSpoolSwamp, function () {
return R.r1(G.Any(G.SpoolSwampSummer, G.SpoolSwampAutumn, G.SpoolSwampWinter, G.Summer, G.Autumn, G.Winter, G.Flippers, G.Dimitri));
});
R.method(G.MiddleSpoolSwamp, "connect_one_way_entrance", G.SwampSouthGashaArea, G.Ricky);
R.method(G.SwampSouthGashaArea, "connect_one_way_entrance", G.MiddleSpoolSwamp, function () {
return R.r1(G.Any(G.Ricky, G.All(G.Feather, G.Any(G.MagicBoomerang, G.All(G.Any(G.HasAnySword, G.All(G.CanShootSeeds, G.EmberSeeds), G.All(G.HasBombsForTiles, G.HardLogic)), G.MediumLogic)))));
});
R.method(G.SwampSouthGashaArea, "connect_two_ways_entrance", G.SpoolPortal, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.SpoolPortal, "connect_one_way", G.SpoolSwampFindSeason);
R.method(G.SpoolPortal, "connect_two_ways_entrance", G.SubrosiaMarket, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.SwampLeadsToMarket, G.MarketLeadsToSwamp));
});
R.method(G.MiddleSpoolSwamp, "connect_two_ways_entrance", G.SouthSpoolSwamp, function () {
return R.r1(G.Any(G.Jump2, G.Moosh, G.Dimitri, G.Flippers));
});
R.method(G.SouthSpoolSwamp, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.SouthSpoolSwamp, "connect_one_way_entrance", G.SpringSpoolSwamp, function () {
return R.r1(G.Has(G.SpoolSwampSpring));
});
R.method(G.SpoolSwampStump, "connect_one_way_entrance", G.SpringSpoolSwamp, function () {
return R.r1(G.All(G.Spring, G.Any(G.Flippers, G.Dimitri), G.Any(G.Ricky, G.Moosh, G.Jump2)));
});
R.method(G.SouthSpoolSwamp, "connect_one_way_entrance", G.SummerSpoolSwamp, function () {
return R.r1(G.Has(G.SpoolSwampSummer));
});
R.method(G.SpoolSwampStump, "connect_one_way_entrance", G.SummerSpoolSwamp, function () {
return R.r1(G.All(G.Summer, G.Any(G.Flippers, G.AnyFlute, G.Jump2)));
});
R.method(G.SouthSpoolSwamp, "connect_one_way_entrance", G.AutumnSpoolSwamp, function () {
return R.r1(G.Has(G.SpoolSwampAutumn));
});
R.method(G.SpoolSwampStump, "connect_one_way_entrance", G.AutumnSpoolSwamp, function () {
return R.r1(G.All(G.Autumn, G.Any(G.Flippers, G.AnyFlute, G.Jump2)));
});
R.method(G.SouthSpoolSwamp, "connect_one_way_entrance", G.WinterSpoolSwamp, function () {
return R.r1(G.Has(G.SpoolSwampWinter));
});
R.method(G.SpoolSwampStump, "connect_one_way_entrance", G.WinterSpoolSwamp, function () {
return R.r1(G.All(G.Winter, G.Any(G.Flippers, G.AnyFlute, G.Jump2)));
});
R.method(G.SummerSpoolSwamp, "connect_one_way", G.GoldenOctorokKill, function () {
return R.r1(G.Any(G.Dimitri, G.CanBeatGoldenBeast));
});
R.method(G.SpringSpoolSwamp, "connect_one_way_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.Any(G.Dimitri, G.All(G.Flippers, G.SwimmersRing, G.MediumLogic)));
});
R.method(G.SummerSpoolSwamp, "connect_one_way_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.AutumnSpoolSwamp, "connect_one_way_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.WinterSpoolSwamp, "connect_one_way_entrance", G.HolodrumPlainSign, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
R.method(G.SpringSpoolSwamp, "connect_one_way_entrance", G.SouthSpoolSwamp);
R.method(G.SummerSpoolSwamp, "connect_one_way_entrance", G.SouthSpoolSwamp);
R.method(G.AutumnSpoolSwamp, "connect_one_way_entrance", G.SouthSpoolSwamp);
R.method(G.WinterSpoolSwamp, "connect_one_way_entrance", G.SouthSpoolSwamp);
R.method(G.SpringSpoolSwamp, "connect_one_way_entrance", G.SwampSouthGashaArea, function () {
return R.r1(G.CanBreakFlowers(true, true));
});
R.method(G.SummerSpoolSwamp, "connect_one_way_entrance", G.SwampSouthGashaArea);
R.method(G.AutumnSpoolSwamp, "connect_one_way_entrance", G.SwampSouthGashaArea);
R.method(G.WinterSpoolSwamp, "connect_one_way_entrance", G.SwampSouthGashaArea, G.CanRemoveSnow);
R.method(G.SwampSouthGashaArea, "connect_one_way", G.SwampSouthGashaSpot, function () {
return R.r1(G.All(G.Bracelet, G.CanPlantGasha));
});
R.method(G.SwampSouthGashaArea, "connect_one_way_entrance", G.SpringSpoolSwamp, function () {
return R.r1(G.All(G.CanBreakFlowers(true, true), G.SpoolSwampSpring));
});
R.method(G.SwampSouthGashaArea, "connect_one_way_entrance", G.SummerSpoolSwamp, function () {
return R.r1(G.Has(G.SpoolSwampSummer));
});
R.method(G.SwampSouthGashaArea, "connect_one_way_entrance", G.AutumnSpoolSwamp, function () {
return R.r1(G.Has(G.SpoolSwampAutumn));
});
R.method(G.SwampSouthGashaArea, "connect_one_way_entrance", G.WinterSpoolSwamp, function () {
return R.r1(G.All(G.SpoolSwampWinter, G.CanRemoveSnow));
});
R.method(G.SpringSpoolSwamp, "connect_one_way", G.SwampFloodedHP, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri, G.AccessibilityLevel["Inspect"]));
});
R.method(G.SummerSpoolSwamp, "connect_one_way", G.SwampFloodedHP, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.AutumnSpoolSwamp, "connect_one_way", G.SwampFloodedHP, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.WinterSpoolSwamp, "connect_one_way", G.SwampFloodedHP, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.WinterSpoolSwamp, "connect_one_way", G.SwampBombCave, function () {
return R.r1(G.All(G.CanRemoveSnow, G.BombPunchWall));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD0));
});
R.method(G.HerosCaveFoyer, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD0, G.Flippers));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToLC));
});
R.method(G.LinkedCaveFoyer, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToLC, G.Flippers));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD1));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD2));
});
R.method(G.SnakeFoyer, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD2, G.Flippers));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD4));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD5));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD6));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD7));
});
R.method(G.PoisonMothLair, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D3LeadsToD8));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToSuburbs, G.SuburbsLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToLake, G.LakeLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToCucco, G.CuccoLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToHoron, G.HoronLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToRemains, G.RemainsLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToUpperRemains, G.UpperRemainsLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToMountain, G.MountainLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToMarket, G.MarketLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToFurnace, G.FurnaceLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToVillage, G.VillageLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToPirates, G.PiratesLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToVolcano, G.VolcanoLeadsToSwamp)));
});
R.method(G.SpoolPortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.SwampLeadsToD8, G.D8LeadsToSwamp)));
});
})();
// scripts/logic/overworld/sunken_city.lua
(function () {
R.method(G.SunkenCity, "connect_one_way", G.SunkenCityFindSeason);
R.method(G.SunkenCity, "connect_one_way", G.SunkenTree, function () {
return R.r1(G.Any(G.CanHarvestSeeds, G.AccessibilityLevel["Inspect"]));
});
R.method(G.SunkenCity, "connect_one_way", G.SunkenSummerCave, function () {
return R.r1(G.All(G.Flippers, G.Any(G.SunkenCitySummer, G.Summer), G.CanDestroyBush));
});
R.method(G.SunkenCity, "connect_one_way", G.SunkenVaseTrade, function () {
return R.r1(G.Has(G.GoronVase));
});
R.method(G.SunkenDimitri, "connect_one_way", G.SunkenTree, function () {
return R.r1(G.All(G.CanUseSeeds, G.MediumLogic));
});
R.method(G.SunkenDimitri, "connect_one_way", G.MasterChallenge, function () {
return R.r1(G.All(G.WoodSword, G.Any(G.Flippers, G.Feather)));
});
R.method(G.SunkenDimitri, "connect_one_way", G.MasterDiver, function () {
return R.r1(G.Has(G.MastersPlaque));
});
R.method(G.SunkenDimitri, "connect_one_way", G.SunkenMasterDiverChest);
R.method(G.SunkenCity, "connect_one_way", G.SunkenGashaSpot, function () {
return R.r1(G.All(G.CanPlantGasha, G.Flippers, G.Any(G.SunkenCitySummer, G.Summer)));
});
R.method(G.SunkenDimitri, "connect_one_way", G.SunkenGashaSpot, G.CanPlantGasha);
R.method(G.SunkenCity, "connect_one_way", G.DiverSecret, function () {
return R.r1(G.All(G.Flippers, G.Any(G.All(G.SwimmersRing, G.MediumLogic), G.CanSwordKill, G.HardLogic)));
});
R.method(G.SunkenCity, "connect_one_way_entrance", G.SunkenDimitri, function () {
return R.r1(G.Any(G.Dimitri, G.Bombs));
});
R.method(G.SunkenDimitri, "connect_one_way_entrance", G.SunkenDoorstep);
R.method(G.SunkenCity, "connect_one_way_entrance", G.Syrup, function () {
return R.r1(G.All(G.Mushroom, G.Any(G.SunkenCityWinter, G.All(G.Winter, G.Any(G.Flippers, G.Dimitri, G.Bombs)))));
});
R.method(G.Syrup, "connect_one_way_entrance", G.SyrupShop, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.SyrupShopPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.SunkenCity, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Flippers, G.Any(G.SunkenCitySummer, G.Summer)));
});
R.method(G.SunkenCity, "connect_one_way_entrance", G.MoblinRoadWaterfallCaveChest, function () {
return R.r1(G.All(G.Flippers, G.Any(G.SunkenCitySpring, G.SunkenCitySummer, G.SunkenCityAutumn, G.Spring, G.Summer, G.Autumn)));
});
})();
// scripts/logic/overworld/mount_cucco.lua
(function () {
R.method(G.LowerMtCucco, "connect_one_way", G.SunkenCityFindSeason);
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.ReachSign);
R.method(G.LowerMtCucco, "connect_one_way", G.Maple, function () {
return R.r1(G.Any(G.SpringBanana, G.CanEncounterMaple));
});
R.method(G.LowerMtCucco, "connect_two_ways_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.CuccoLeadsToVillage, G.VillageLeadsToCucco));
});
R.method(G.LowerMtCucco, "connect_one_way", G.MtCuccoScrubLeft, function () {
return R.r1(G.Has(G.Shield));
});
R.method(G.LowerMtCucco, "connect_one_way", G.MtCuccoScrubRight, function () {
return R.r1(G.Has(G.Shield));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.CuccoRightMountain, function () {
return R.r1(G.All(G.Bracelet, G.Any(G.All(G.Any(G.SunkenCitySpring, G.Spring), G.Any(G.CanBreakFlowers(true, true), G.SpringBanana)), G.HardLogic)));
});
R.method(G.CuccoRightMountain, "connect_one_way", G.BananaTree, function () {
return R.r1(G.All(G.Any(G.SunkenCitySpring, G.Spring), G.Any(G.All(G.Feather, G.CanSwordKill), G.AccessibilityLevel["Inspect"])));
});
R.method(G.CuccoRightMountain, "connect_one_way", G.MtCuccoPlatformCave);
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.UpperMtCucco, function () {
return R.r1(G.Any(G.SunkenCitySpring, G.Spring));
});
R.method(G.UpperMtCucco, "connect_one_way_entrance", G.LowerMtCucco);
R.method(G.LowerMtCucco, "connect_one_way", G.MtCuccoGasha, function () {
return R.r1(G.All(G.CanPlantGasha, G.CanDestroyMushroom, G.Any(G.SunkenCityAutumn, G.Autumn)));
});
R.method(G.LowerMtCucco, "connect_one_way", G.GoronPitsItem, function () {
return R.r1(G.Any(G.SpringBanana, G.All(G.Jump4, G.HardLogic), G.Jump5, G.AccessibilityLevel["Inspect"]));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.CenterGoronMountain, function () {
return R.r1(G.Any(G.SpringBanana, G.Shovel));
});
R.method(G.LowerMtCucco, "connect_one_way", G.MtCuccoLedge, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.UpperMtCucco, "connect_one_way", G.MtCuccoLedge);
R.method(G.UpperMtCucco, "connect_one_way_entrance", G.TalonCave, function () {
return R.r1(G.Any(G.SunkenCitySpring, G.SunkenCitySummer, G.SunkenCityAutumn, G.Spring, G.Summer, G.Autumn));
});
R.method(G.TalonCave, "connect_one_way_entrance", G.TalonReward, function () {
return R.r1(G.Any(G.Megaphone, G.AccessibilityLevel["Inspect"]));
});
R.method(G.TalonCave, "connect_one_way_entrance", G.TalonChest, function () {
return R.r1(G.Has(G.Megaphone));
});
R.method(G.UpperMtCucco, "connect_one_way", G.MtCuccoDiveSpot, function () {
return R.r1(G.All(G.Flippers, G.Any(G.SunkenCitySpring, G.SunkenCitySummer, G.SunkenCityAutumn, G.Spring, G.Summer, G.Autumn)));
});
R.method(G.UpperMtCucco, "connect_one_way_entrance", G.DragonKeyhole, function () {
return R.r1(G.All(G.Feather, G.Bracelet, G.Winter));
});
R.method(G.DragonKeyhole, "connect_one_way_entrance", G.DancingDragonDungeon, function () {
return R.r1(G.All(G.DragonKey, G.Summer));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.DragonKeyhole, function () {
return R.r1(G.All(G.SunkenCityWinter, G.Feather, G.Bracelet));
});
R.method(G.DancingDragonDungeon, "connect_one_way", G.SunkenCityFindSeason);
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.UpperMtCucco);
R.method(G.DancingDragonDungeon, "connect_two_ways_entrance", G.DancingFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D4LeadsToD4));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.SunkenCity, function () {
return R.r1(G.Has(G.Flippers));
});
R.method(G.DancingDragonDungeon, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD0));
});
R.method(G.DancingDragonDungeon, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToLC));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD1));
});
R.method(G.DancingDragonDungeon, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD2));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD3));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD5));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD6));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD7));
});
R.method(G.DancingDragonDungeon, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D4LeadsToD8));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToSuburbs, G.SuburbsLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToSwamp, G.SwampLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToLake, G.LakeLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToHoron, G.HoronLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToRemains, G.RemainsLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToUpperRemains, G.UpperRemainsLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToMountain, G.MountainLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToMarket, G.MarketLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToFurnace, G.FurnaceLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToPirates, G.PiratesLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToVolcano, G.VolcanoLeadsToCucco)));
});
R.method(G.LowerMtCucco, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.CuccoLeadsToD8, G.D8LeadsToCucco)));
});
})();
// scripts/logic/overworld/goron_mountain.lua
(function () {
R.method(G.SouthGoronMountain, "connect_one_way", G.SunkenCityFindSeason);
R.method(G.SouthGoronMountain, "connect_one_way", G.GoronGashaWest, function () {
return R.r1(G.All(G.CanPlantGasha, G.Shovel));
});
R.method(G.SouthGoronMountain, "connect_one_way", G.GoronGashaEast, function () {
return R.r1(G.All(G.CanPlantGasha, G.Bracelet));
});
R.method(G.SouthGoronMountain, "connect_one_way_entrance", G.WestGoronMountain, function () {
return R.r1(G.Any(G.Flippers, G.JumpLiquid4(true), G.TightSwitchHook));
});
R.method(G.WestGoronMountain, "connect_one_way_entrance", G.SouthGoronMountain, function () {
return R.r1(G.Any(G.Flippers, G.JumpLiquid4(true), G.All(G.SwitchHook, G.MediumLogic)));
});
R.method(G.SouthGoronMountain, "connect_one_way_entrance", G.LowerTempleRemains, function () {
return R.r1(G.Any(G.Jump3, G.All(G.Jump2, G.CanDimitriClip, G.Any(G.HasBombsForBombJump, G.HasBombchusForBombJump))));
});
R.method(G.WestGoronMountain, "connect_one_way", G.GoronLavaChest, function () {
return R.r1(G.All(G.JumpLiquid3, G.Any(G.HasBombsForTiles, G.All(G.HasBombchusForTiles, G.CanRun, G.HardLogic), G.All(G.HasBombchusForTiles, G.HasBombchusForBombJump, G.HellLogic))));
});
R.method(G.WestGoronMountain, "connect_one_way_entrance", G.Biggoron, function () {
return R.r1(G.All(G.LavaSoup, G.Feather));
});
R.method(G.Biggoron, "connect_one_way", G.BiggoronSecret);
R.method(G.WestGoronMountain, "connect_one_way", G.GoronMountainOldMan, G.CanBurnTrees);
R.method(G.WestGoronMountain, "connect_two_ways_entrance", G.CenterGoronMountain, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.CenterGoronMountain, "connect_one_way", G.LonelyGoron, G.CanBombWall);
R.method(G.LonelyGoron, "connect_one_way", G.GoronPitsItem, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.CenterGoronMountain, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.WestGoronMountain, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.CenterGoronMountain, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.SouthGoronMountain, "connect_one_way", G.NatzuPlatformCave, function () {
return R.r1(G.Any(G.Flippers, G.Dimitri));
});
})();
// scripts/logic/overworld/tarm_ruins.lua
(function () {
R.method(G.TarmEntrance, "connect_one_way_entrance", G.NorthSpoolSwamp);
R.method(G.TarmEntrance, "connect_one_way_entrance", G.TarmTreeStump, function () {
return R.r1(G.All(G.Any(G.LostWoodsWinter, G.Winter), G.Any(G.Spring, G.Summer, G.Winter), G.Any(G.LostWoodsSummer, G.Summer, G.All(G.Any(G.LostWoodsAutumn, G.Autumn), G.MagicBoomerang, G.Any(G.Feather, G.HardLogic), G.MediumLogic))));
});
R.method(G.TarmTreeStump, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.TarmTreeStump, "connect_one_way", G.GoldenLynelKill, G.CanBeatGoldenBeast);
R.method(G.TarmTreeStump, "connect_one_way", G.TarmLostWoodsScrub, function () {
return R.r1(G.All(G.Shield, G.Autumn, G.CanDestroyMushroom, G.Any(G.JumpLiquid2(true), G.Flippers)));
});
R.method(G.TarmTreeStump, "connect_one_way_entrance", G.LostWoods, function () {
return R.r1(G.All(G.CanDestroyMushroom, G.Autumn));
});
R.method(G.LostWoods, "connect_one_way", G.GoldenLynelKill, function () {
return R.r1(G.All(G.Any(G.LostWoodsAutumn, G.Autumn), G.Winter, G.CanBeatGoldenBeast, G.CanDestroyMushroom));
});
R.method(G.LostWoods, "connect_one_way_entrance", G.TarmEntrance, function () {
return R.r1(G.All(G.Any(G.LostWoodsAutumn, G.Autumn), G.CanDestroyMushroom(false), (R.method(G.Tracker, "FindObjectForCode", G.TarmGateSetting)["CurrentStage"] === 0), G.Winter));
});
R.method(G.LostWoods, "connect_one_way", G.TarmPedestalScrub, function () {
return R.r1(G.All(G.Phonograph, G.CanBurnTrees, G.Any(G.LostWoodsSpring, G.LostWoodsSummer, G.LostWoodsAutumn, G.Shovel, G.Spring, G.Summer, G.Autumn)));
});
R.method(G.LostWoods, "connect_one_way", G.TarmLostWoodsScrub, function () {
return R.r1(G.All(G.Any(G.LostWoodsAutumn, G.Autumn), G.CanReach(G.TarmTreeStump), G.Any(G.Jump3, G.Flippers), G.CanDestroyMushroom, G.Shield));
}, {1: G.TarmTreeStump});
R.method(G.LostWoods, "connect_one_way", G.Pedestal, G.CanPedestal);
R.method(G.Pedestal, "connect_one_way_entrance", G.LostWoods);
R.method(G.Pedestal, "connect_one_way_entrance", G.TarmTree, function () {
return R.r1(G.Any(G.CanLostWoods, G.All(G.CanLostWoods(true), G.MediumLogic)));
}, {1: G.TarmPedestalScrub});
R.method(G.TarmTree, "connect_one_way", G.TarmSeedTree, function () {
return R.r1(G.Any(G.CanHarvestSeeds(false), G.AccessibilityLevel["Inspect"]));
});
R.method(G.LostWoods, "connect_one_way_entrance", G.TarmTree, G.CanLostWoods);
R.method(G.TarmTree, "connect_one_way", G.Pedestal, function () {
return R.r1(G.Any(G.CanPedestal, G.All(G.CanPedestal(true), G.MediumLogic)));
}, {1: G.TarmLostWoodsScrub});
R.method(G.TarmTree, "connect_one_way_entrance", G.LostWoods);
R.method(G.TarmTree, "connect_one_way", G.LostWoodsFindSeason);
R.method(G.TarmTree, "connect_one_way", G.TarmRuinsFindSeason);
R.method(G.TarmTree, "connect_one_way", G.TarmGasha, function () {
return R.r1(G.All(G.CanPlantGasha, G.Shovel));
});
R.method(G.TarmTree, "connect_one_way", G.TarmMushroomTreeChest, function () {
return R.r1(G.All(G.Any(G.TarmRuinsAutumn, G.Autumn), G.CanBurnTrees, G.CanDestroyMushroom));
});
R.method(G.TarmTree, "connect_one_way", G.TarmOldMan, function () {
return R.r1(G.All(G.Any(G.TarmRuinsWinter, G.Winter), G.CanBurnTrees, G.Any(G.All(G.Any(G.TarmRuinsSpring, G.Spring), G.CanBreakFlowers), G.All(G.CanReach(G.RoosterAdventure), G.GetCuccos(G.RoosterArea["Tarm"], 1, 1, 0)))));
}, {1: G.RoosterAdventure, 2: G.TarmLostWoodsScrub});
R.method(G.TarmTree, "connect_one_way_entrance", G.UpperTarm, function () {
return R.r1(G.All(G.Any(G.TarmRuinsWinter, G.Winter), G.Any(G.Shovel, G.CanBurnTrees, G.All(G.CanReach(G.RoosterAdventure), G.GetCuccos(G.RoosterArea["Tarm"], 1, 0, 0)))));
}, {1: G.RoosterAdventure, 2: G.TarmLostWoodsScrub});
R.method(G.UpperTarm, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.UpperTarm, "connect_one_way_entrance", G.TarmTree);
R.method(G.UpperTarm, "connect_one_way", G.TarmOldMan, function () {
return R.r1(G.All(G.Any(G.TarmRuinsSpring, G.Spring), G.CanBurnTrees));
});
R.method(G.UpperTarm, "connect_one_way_entrance", G.AncientRuins, function () {
return R.r1(G.All(G.Any(G.TarmRuinsSpring, G.Spring), G.CanBreakFlowers(false, true)));
});
R.method(G.AncientRuins, "connect_one_way", G.TarmRuinsFindSeason);
R.method(G.AncientRuins, "connect_one_way_entrance", G.UpperTarm, function () {
return R.r1(G.All(G.TarmRuinsSpring, G.CanBreakFlowers(false, true)));
});
R.method(G.AncientRuins, "connect_two_ways_entrance", G.AncientFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D6LeadsToD6));
});
R.method(G.AncientRuins, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD0));
});
R.method(G.AncientRuins, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToLC));
});
R.method(G.AncientRuins, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD1));
});
R.method(G.AncientRuins, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD2));
});
R.method(G.AncientRuins, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD3));
});
R.method(G.AncientRuins, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD4));
});
R.method(G.AncientRuins, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD5));
});
R.method(G.AncientRuins, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD7));
});
R.method(G.AncientRuins, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D6LeadsToD8));
});
})();
// scripts/logic/overworld/temple_remains.lua
(function () {
R.method(G.LowerTempleRemains, "connect_one_way", G.Maple, G.CanEncounterMaple);
R.method(G.LowerTempleRemains, "connect_one_way", G.TempleRemainsFindSeason);
R.method(G.LowerTempleRemains, "connect_one_way_entrance", G.ReachSign);
R.method(G.LowerTempleRemains, "connect_one_way_entrance", G.SouthGoronMountain, G.Jump3);
R.method(G.LowerTempleRemains, "connect_one_way_entrance", G.TempleRemainsStump, function () {
return R.r1(G.All(G.Feather, G.Any(G.EventFireworks, G.All(G.CanDestroyBush(true), G.Any(G.All(G.Any(G.TempleRemainsSpring, G.Spring), G.CanBreakFlowers(true), G.Jump6), G.All(G.Any(G.TempleRemainsSummer, G.Summer), G.Jump6), G.All(G.Any(G.TempleRemainsAutumn, G.Autumn)), G.All(G.Any(G.TempleRemainsWinter, G.Winter), G.Shovel, G.Jump6))))));
});
R.method(G.TempleRemainsStump, "connect_one_way_entrance", G.LowerTempleRemains, function () {
return R.r1(G.All(G.Feather, G.Any(G.EventFireworks, G.All(G.Any(G.TempleRemainsSpring, G.Spring), G.CanBreakFlowers(false, true), G.Jump6), G.All(G.Any(G.TempleRemainsSummer, G.Summer), G.CanDestroyBush(true), G.Jump6), G.All(G.Any(G.TempleRemainsAutumn, G.Autumn), G.CanDestroyBush(true)), G.Any(G.TempleRemainsWinter, G.Winter))));
});
R.method(G.LowerTempleRemains, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.EventFireworks, G.Feather));
});
R.method(G.TempleRemainsStump, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Feather, G.Any(G.EventFireworks, G.Winter, G.All(G.TempleRemainsWinter, G.CanDestroyBush(true), G.Shovel, G.Jump6))));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way", G.TempleRemainsFindSeason);
R.method(G.TempleRemainsLowerPortal, "connect_two_ways_entrance", G.Volcano, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.RemainsLeadsToVolcano, G.VolcanoLeadsToRemains));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.LowerTempleRemains);
R.method(G.LowerTempleRemains, "connect_one_way", G.TempleRemainsBombCave, function () {
return R.r1(G.All(G.EventFireworks, G.JumpLiquid2));
});
R.method(G.LowerTempleRemains, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.EventFireworks, G.Any(G.TempleRemainsSummer, G.Summer), G.JumpLiquid2, G.Any(G.Jump6, G.MagnetGlove)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way", G.TempleRemainsFindSeason);
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.LowerTempleRemains, function () {
return R.r1(G.All(G.EventFireworks, G.Feather));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.TempleRemainsStump, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Feather, G.Any(G.TempleRemainsWinter, G.EventFireworks)));
});
R.method(G.TempleRemainsUpperPortal, "connect_two_ways_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.UpperRemainsLeadsToD8, G.D8LeadsToUpperRemains));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToSuburbs, G.SuburbsLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToSwamp, G.SwampLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToLake, G.LakeLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToCucco, G.CuccoLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToHoron, G.HoronLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToUpperRemains, G.UpperRemainsLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToMountain, G.MountainLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToMarket, G.MarketLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToFurnace, G.FurnaceLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToVillage, G.VillageLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToPirates, G.PiratesLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToVolcano, G.VolcanoLeadsToRemains)));
});
R.method(G.TempleRemainsLowerPortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.RemainsLeadsToD8, G.D8LeadsToRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToSuburbs, G.SuburbsLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToSwamp, G.SwampLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToLake, G.LakeLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToCucco, G.CuccoLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToHoron, G.HoronLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToRemains, G.RemainsLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToMountain, G.MountainLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToMarket, G.MarketLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToFurnace, G.FurnaceLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToVillage, G.VillageLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToPirates, G.PiratesLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToVolcano, G.VolcanoLeadsToUpperRemains)));
});
R.method(G.TempleRemainsUpperPortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.UpperRemainsLeadsToD8, G.D8LeadsToUpperRemains)));
});
})();
// scripts/logic/overworld/subrosia.lua
(function () {
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.ReachSign);
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.MountainLeadsToSuburbs, G.SuburbsLeadsToMountain));
});
R.method(G.SubrosiaMountainEast, "connect_two_ways_entrance", G.TempleOfSeasons);
R.method(G.SubrosiaMountainEast, "connect_two_ways_entrance", G.SubrosiaMountainWest, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.SubrosiaMountainEast, "connect_two_ways_entrance", G.StrangeBrothers, function () {
return R.r1(G.JumpLiquid4(true));
});
R.method(G.SubrosiaMountainEast, "connect_one_way", G.SubrosiaMountainMagnetDigSpot, function () {
return R.r1(G.All(G.Feather, G.Shovel, G.Any(G.JumpLiquid3(true), G.MagnetGlove)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way", G.SubrosianSecret, function () {
return R.r1(G.All(G.Feather, G.MagicBoomerang));
});
R.method(G.SubrosiaMountainEast, "connect_one_way", G.SubrosiaMountainTempleDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.SubrosiaMountainEast, "connect_one_way", G.SmithyHardOre, function () {
return R.r1(G.Has(G.HardOre));
});
R.method(G.SubrosiaMountainEast, "connect_one_way", G.SmithyBell, function () {
return R.r1(G.Has(G.RustyBell));
});
R.method(G.SubrosiaMountainEast, "connect_one_way", G.SmithSecret, function () {
return R.r1(G.Has(G.Shield));
});
R.method(G.SubrosiaMountainWest, "connect_one_way", G.SubrosiaChef, function () {
return R.r1(G.Has(G.IronPot));
});
R.method(G.SubrosiaMountainWest, "connect_one_way_entrance", G.StrangeBrothers, function () {
return R.r1(G.All(G.Feather, G.CanRun, G.HasBombsForBombJump, G.HellLogic));
});
R.method(G.SubrosiaMountainWest, "connect_one_way", G.SubrosiaMountainLockedChest, function () {
return R.r1(G.Has(G.Ribbon));
});
R.method(G.SubrosiaMountainWest, "connect_one_way", G.SubrosiaMountainWestDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.SubrosiaMountainWest, "connect_one_way", G.SubrosiaMountainSouthDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.Volcano, "connect_one_way_entrance", G.Fireworks, function () {
return R.r1(G.Has(G.Bombs));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SubrosiaMountainWest, function () {
return R.r1(G.All(G.Bracelet, G.JumpLiquid3(true)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.VolcanoLeadsToRemains, G.RemainsLeadsToVolcano));
});
R.method(G.TempleOfSeasons, "connect_one_way", G.TempleDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.TempleOfSeasons, "connect_one_way", G.TempleSecret);
R.method(G.TempleOfSeasons, "connect_one_way", G.TempleWinterFairy, function () {
return R.r1(G.Any(G.Feather, G.CanHitFarSwitch));
});
R.method(G.TempleOfSeasons, "connect_one_way_entrance", G.TempleAutumnEntrance, function () {
return R.r1(G.All(G.BombFlower, G.Feather));
});
R.method(G.TempleAutumnEntrance, "connect_one_way", G.TempleAutumnFairy, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.TempleOfSeasons, "connect_two_ways_entrance", G.SubrosiaMarket, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.ReachSign);
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.Has(G.Ribbon));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.MarketLeadsToSwamp, G.SwampLeadsToMarket));
});
R.method(G.SubrosiaMarket, "connect_one_way", G.SubrosiaMarket1, function () {
return R.r1(G.Any(G.StarOre, G.AccessibilityLevel["Inspect"]));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.MarketOrePurchases, function () {
return R.r1(G.Any(G.HasOreChunks(G.ShopPrices[G.SubrosianMarketPrice]), G.AccessibilityLevel["Inspect"]));
}, {1: G.SubrosiaMountainEast});
R.method(G.MarketOrePurchases, "connect_one_way", G.SubrosiaMarket2);
R.method(G.MarketOrePurchases, "connect_one_way", G.SubrosiaMarket3);
R.method(G.MarketOrePurchases, "connect_one_way", G.SubrosiaMarket4);
R.method(G.MarketOrePurchases, "connect_one_way", G.SubrosiaMarket5);
R.method(G.SubrosiaMarket, "connect_one_way", G.BeachDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.RosaDate, function () {
return R.r1(G.Has(G.Ribbon));
});
R.method(G.RosaDate, "connect_one_way", G.TempleSummerFairy, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.SubrosiaMarket, "connect_one_way", G.SubrosiaMarketUpperDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.SubrosiaMarket, "connect_one_way", G.SubrosiaMarketLowerDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.WestFurnace, function () {
return R.r1(G.Any(G.MagnetGlove, G.JumpLiquid3, G.All(G.Jump3, G.HardLogic)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOff, G.VillageLeadsToCucco, G.CuccoLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_two_ways_entrance", G.StrangeBrothers, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.StrangeBrothers, "connect_one_way", G.VillagerGasha);
R.method(G.StrangeBrothers, "connect_one_way", G.StrangeBrothersTreasure, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.StrangeBrothers, "connect_one_way", G.TempleSpringFairy, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.StrangeBrothers, "connect_two_ways_entrance", G.SubrosiaWilds);
R.method(G.SubrosiaWilds, "connect_one_way_entrance", G.SubrosiaWildsMagnet, function () {
return R.r1(G.Any(G.Jump4, G.MagnetGlove));
});
R.method(G.SubrosiaWildsMagnet, "connect_one_way", G.WildsDigSpot, function () {
return R.r1(G.Has(G.Shovel));
});
R.method(G.StrangeBrothers, "connect_two_ways_entrance", G.Pirates, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.StrangeBrothers, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Bracelet, G.Any(G.JumpLiquid2(true), G.MagnetGlove)));
});
R.method(G.Pirates, "connect_one_way", G.PirateSecret, function () {
return R.r1(G.Has(G.PolishedBell));
});
R.method(G.Pirates, "connect_one_way_entrance", G.WestWesternCoast, function () {
return R.r1(G.Has(G.PolishedBell));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.BreakSign, function () {
return R.r1(G.All(G.EmberSeeds, G.CanShootSeeds, G.MediumLogic));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.FurnaceLeadsToLake, G.LakeLeadsToFurnace));
});
R.method(G.EastFurnace, "connect_one_way", G.GreatFurnace, function () {
return R.r1(G.All(G.CanReach(G.TempleAutumnEntrance), G.RedOre, G.BlueOre));
}, {1: G.TempleAutumnEntrance});
R.method(G.ReachSign, "connect_one_way_entrance", G.BreakSign, G.CanBreakSign);
R.method(G.EastFurnace, "connect_one_way", G.SignGuy, function () {
return R.r1(G.Any(G.SignGuyNone, G.CanReach(G.BreakSign)));
}, {1: G.BreakSign});
R.method(G.EastFurnace, "connect_one_way", G.BombFlowerPickup, function () {
return R.r1(G.All(G.Feather, G.Bracelet));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.WestFurnace, function () {
return R.r1(G.Any(G.Feather, G.All(G.SwitchHook, G.MediumLogic)));
});
R.method(G.WestFurnace, "connect_one_way_entrance", G.ReachSign);
R.method(G.WestFurnace, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.WestFurnace, "connect_one_way", G.FurnaceTerrace, function () {
return R.r1(G.Any(G.Jump4, G.MagnetGlove, G.All(G.JumpLiquid3, G.HellLogic)));
});
R.method(G.WestFurnace, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.Any(G.JumpLiquid3(true), G.MagnetGlove, G.All(G.Bracelet, G.Jump2)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.MazeFoyer, function () {
return R.r1(G.Any(G.ShuffleDungeonOff, G.D8LeadsToD8));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.Any(G.ShufflePortalsOff, G.D8LeadsToUpperRemains, G.UpperRemainsLeadsToD8));
});
R.method(G.SwordAndShieldMaze, "connect_two_ways_entrance", G.HerosCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD0));
});
R.method(G.SwordAndShieldMaze, "connect_two_ways_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToLC));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.GnarledFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD1));
});
R.method(G.SwordAndShieldMaze, "connect_two_ways_entrance", G.SnakeFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD2));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.PoisonFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD3));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.DancingFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD4));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.UnicornFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD5));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.AncientFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD6));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.CryptFoyer, function () {
return R.r1(G.All(G.ShuffleDungeonOn, G.D8LeadsToD7));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToSuburbs, G.SuburbsLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToSwamp, G.SwampLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToLake, G.LakeLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToCucco, G.CuccoLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToHoron, G.HoronLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToRemains, G.RemainsLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToUpperRemains, G.UpperRemainsLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToMarket, G.MarketLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToFurnace, G.FurnaceLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToVillage, G.VillageLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToPirates, G.PiratesLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToVolcano, G.VolcanoLeadsToMountain)));
});
R.method(G.SubrosiaMountainEast, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MountainLeadsToD8, G.D8LeadsToMountain)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToSuburbs, G.SuburbsLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToSwamp, G.SwampLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToLake, G.LakeLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToCucco, G.CuccoLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToHoron, G.HoronLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToRemains, G.RemainsLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToUpperRemains, G.UpperRemainsLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToMountain, G.MountainLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToFurnace, G.FurnaceLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToVillage, G.VillageLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToPirates, G.PiratesLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToVolcano, G.VolcanoLeadsToMarket)));
});
R.method(G.SubrosiaMarket, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.MarketLeadsToD8, G.D8LeadsToMarket)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToSuburbs, G.SuburbsLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToSwamp, G.SwampLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToLake, G.LakeLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToCucco, G.CuccoLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToHoron, G.HoronLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToRemains, G.RemainsLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToUpperRemains, G.UpperRemainsLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToMountain, G.MountainLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToMarket, G.MarketLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToVillage, G.VillageLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToPirates, G.PiratesLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToVolcano, G.VolcanoLeadsToFurnace)));
});
R.method(G.EastFurnace, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.FurnaceLeadsToD8, G.D8LeadsToFurnace)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToSuburbs, G.SuburbsLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToSwamp, G.SwampLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToLake, G.LakeLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToCucco, G.CuccoLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToHoron, G.HoronLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToRemains, G.RemainsLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToUpperRemains, G.UpperRemainsLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToMountain, G.MountainLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToMarket, G.MarketLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToFurnace, G.FurnaceLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToPirates, G.PiratesLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToVolcano, G.VolcanoLeadsToVillage)));
});
R.method(G.SubrosiaVillagePortal, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VillageLeadsToD8, G.D8LeadsToVillage)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToSuburbs, G.SuburbsLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToSwamp, G.SwampLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToLake, G.LakeLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToCucco, G.CuccoLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToHoron, G.HoronLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToRemains, G.RemainsLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToUpperRemains, G.UpperRemainsLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToMountain, G.MountainLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToMarket, G.MarketLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToFurnace, G.FurnaceLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToVillage, G.VillageLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToVolcano, G.VolcanoLeadsToPirates)));
});
R.method(G.Pirates, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.PiratesLeadsToD8, G.D8LeadsToPirates)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToSuburbs, G.SuburbsLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToSwamp, G.SwampLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToLake, G.LakeLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToCucco, G.CuccoLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToHoron, G.HoronLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToRemains, G.RemainsLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToUpperRemains, G.UpperRemainsLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToMountain, G.MountainLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToMarket, G.MarketLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToFurnace, G.FurnaceLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToVillage, G.VillageLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToPirates, G.PiratesLeadsToVolcano)));
});
R.method(G.Volcano, "connect_one_way_entrance", G.SwordAndShieldMaze, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.VolcanoLeadsToD8, G.D8LeadsToVolcano)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.SuburbsPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToSuburbs, G.SuburbsLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.SpoolPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToSwamp, G.SwampLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.EyeglassPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToLake, G.LakeLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToCucco, G.CuccoLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.HoronPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToHoron, G.HoronLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.TempleRemainsLowerPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToRemains, G.RemainsLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToUpperRemains, G.UpperRemainsLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.SubrosiaMountainEast, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToMountain, G.MountainLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.SubrosiaMarket, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToMarket, G.MarketLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.EastFurnace, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToFurnace, G.FurnaceLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.SubrosiaVillagePortal, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToVillage, G.VillageLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.Pirates, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToPirates, G.PiratesLeadsToD8)));
});
R.method(G.SwordAndShieldMaze, "connect_one_way_entrance", G.Volcano, function () {
return R.r1(G.All(G.Any(G.ShufflePortalsOn, G.ShufflePortalsOutward), G.Any(G.D8LeadsToVolcano, G.VolcanoLeadsToD8)));
});
})();
// scripts/logic/dungeons/heros_cave.lua
(function () {
R.method(G.HerosCaveLedge, "connect_one_way_entrance", G.HerosCaveFoyer);
R.method(G.HerosCaveFoyer, "connect_one_way_entrance", G.LinkedCaveFoyer, function () {
return R.r1(G.Has(G.LinkedCaveHero));
});
R.method(G.HerosCaveFoyer, "connect_one_way", G.HerosCaveLedge, function () {
return R.r1(G.Has(G.D0AltRemoved));
});
R.method(G.HerosCaveFoyer, "connect_one_way_entrance", G.HerosCaveUnderground, function () {
return R.r1(G.Any(G.CanNormalKill, G.Boomerang, G.SwitchHook));
});
R.method(G.HerosCaveFoyer, "connect_one_way_entrance", G.HerosCavePostKey, function () {
return R.r1(G.HasKeys(G.D0SmallKey, G.D0MasterKey, G.D0KeyDoor, 1));
});
R.method(G.LinkedCaveLedge, "connect_one_way_entrance", G.LinkedCaveFoyer);
R.method(G.LinkedCaveFoyer, "connect_one_way", G.LinkedCaveLedge, function () {
return R.r1(G.Any(G.LCAltRemoved, G.LinkedCaveHero));
});
R.method(G.LinkedCaveFoyer, "connect_one_way_entrance", G.LinkedCaveF1Chest, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.LinkedCaveF1Chest, "connect_one_way_entrance", G.LinkedCaveF2Keydrop, G.Jump2);
R.method(G.LinkedCaveF2Keydrop, "connect_one_way_entrance", G.LinkedCaveF2Chest, function () {
return R.r1(G.HasKeys(G.LCSmallKey, G.LCMasterKey, G.LCKeyF2Door, 1));
});
R.method(G.LinkedCaveF2Chest, "connect_one_way", G.LinkedCaveF3TorchChest, function () {
return R.r1(G.All(G.Any(G.Flippers, G.All(G.JumpLiquid5, G.Any(G.NobleSword, G.BiggoronSword), G.HellLogic)), G.CanLightTorches));
});
R.method(G.LinkedCaveF2Chest, "connect_one_way_entrance", G.LinkedCaveF3WaterTorchRoom, function () {
return R.r1(G.Has(G.Flippers));
});
R.method(G.LinkedCaveF3WaterTorchRoom, "connect_one_way", G.LinkedCaveF3FloodedRoom, function () {
return R.r1(G.All(G.HasKeys(G.LCSmallKey, G.LCMasterKey, G.LCKeyF3Block, 2), G.CanShootSeeds, G.CanLightTorches));
});
R.method(G.LinkedCaveF3FloodedRoom, "connect_one_way", G.LinkedCaveF3FloodedKeydrop, function () {
return R.r1(G.Any(G.CanNormalKill, G.SwitchHook));
});
R.method(G.LinkedCaveF3FloodedRoom, "connect_one_way_entrance", G.LinkedCaveF3Chest, function () {
return R.r1(G.All(G.HasKeys(G.LCSmallKey, G.LCMasterKey, G.LCKeyF3Door, 3), G.CanBombWall));
});
R.method(G.LinkedCaveF3Chest, "connect_one_way_entrance", G.LinkedCaveF4Chest, function () {
return R.r1(G.Has(G.MagnetGlove));
});
R.method(G.LinkedCaveF4Chest, "connect_one_way_entrance", G.LinkedCaveF5GauntletRoom, G.Jump3);
R.method(G.LinkedCaveF5GauntletRoom, "connect_one_way", G.LinkedCaveF5GauntletReward, function () {
return R.r1(G.Any(G.All(G.HasHeartsByDifficulty(5, 4, 3), G.Any(G.AnyFlute, G.HasBombsToFight, G.HasBombchusToFight), G.CanSwordKill, G.CanKillSpinyBeetle), G.All(G.CaneOfSomaria, G.Any(G.CanArmorKill(false, true), G.HasUpgradedSatchel), G.HardLogic)));
});
R.method(G.LinkedCaveF5GauntletRoom, "connect_one_way", G.LinkedCaveF5BoomerangMazeRoom, function () {
return R.r1(G.HasKeys(G.LCSmallKey, G.LCMasterKey, G.LCKeyBoomerangMaze, 4));
});
R.method(G.LinkedCaveF5BoomerangMazeRoom, "connect_one_way", G.LinkedCaveF5BoomerangMazeReward, function () {
return R.r1(G.Any(G.MagicBoomerang, G.HasBombchusToFight, G.All(G.HasAnySword, G.MediumLogic)));
});
R.method(G.LinkedCaveF4Chest, "connect_one_way", G.LinkedCaveFinalChest, function () {
return R.r1(G.All(G.HasKeys(G.LCSmallKey, G.LCMasterKey, G.LCKeyFinalChallenge, 5), G.Jump3, G.Any(G.CanCompleteLinkedPuzzle, G.AccessibilityLevel["SequenceBreak"])));
});
})();
// scripts/logic/dungeons/gnarled_root_dungeon.lua
(function () {
R.method(G.GnarledFoyer, "connect_one_way", G.GnarledRightStalfosChest, G.CanKillStalfos);
R.method(G.GnarledRightStalfosChest, "connect_one_way_entrance", G.GnarledFloormasters, G.CanLightTorches);
R.method(G.GnarledFloormasters, "connect_one_way", G.GnarledFloormasterChest);
R.method(G.GnarledFloormasters, "connect_one_way_entrance", G.GnarledBoss, G.HasD1BossKey);
R.method(G.GnarledBoss, "connect_one_way", G.GnarledEssence, function () {
return R.r1(G.BossLogic[1](1));
});
R.method(G.GnarledFoyer, "connect_one_way_entrance", G.GnarledLeftStalfos, function () {
return R.r1(G.HasKeys(G.D1SmallKey, G.D1MasterKey, G.D1KeyEntrance, 1));
});
R.method(G.GnarledLeftStalfos, "connect_one_way", G.GnarledLeftStalfosChest, G.CanKillStalfos);
R.method(G.GnarledLeftStalfos, "connect_one_way_entrance", G.GnarledZolRoom, G.CanKillStalfos);
R.method(G.GnarledZolRoom, "connect_one_way_entrance", G.GnarledGoriyaRoom, G.CanLightTorches);
R.method(G.GnarledGoriyaRoom, "connect_one_way", G.GnarledGoriyaChest, G.CanNormalKill);
R.method(G.GnarledZolRoom, "connect_one_way_entrance", G.GnarledPushBlocks, function () {
return R.r1(G.Any(G.CanNormalKill, G.All(G.Bracelet, G.HardLogic)));
});
R.method(G.GnarledZolRoom, "connect_one_way", G.GnarledLeverChest);
R.method(G.GnarledZolRoom, "connect_one_way_entrance", G.GnarledMinecartChest, function () {
return R.r1(G.Any(G.CanTriggerLever, G.All(G.Bracelet, G.HardLogic)));
});
R.method(G.GnarledMinecartChest, "connect_one_way", G.GnarledSpinningBladeChest);
R.method(G.GnarledMinecartChest, "connect_one_way_entrance", G.GoriyaBros, function () {
return R.r1(G.All(G.HasKeys(G.D1SmallKey, G.D1MasterKey, G.D1KeyMiniboss, 2), G.CanBombWall));
});
R.method(G.GoriyaBros, "connect_one_way", G.GnarledPostGoriyaBros, function () {
return R.r1(G.CanArmorKill(false, true));
});
})();
// scripts/logic/dungeons/snakes_remains.lua
(function () {
R.method(G.SnakeFoyer, "connect_one_way", G.SnakeLeftRopeDrop, function () {
return R.r1(G.Any(G.CanNormalKill, G.SwitchHook));
});
R.method(G.SnakeFoyer, "connect_one_way_entrance", G.SnakeAngryTorches, G.CanLightTorches);
R.method(G.SnakeAngryTorches, "connect_one_way", G.SnakeRightRopeChest, function () {
return R.r1(G.Any(G.CanNormalKill, G.SwitchHook));
});
R.method(G.SnakeAngryTorches, "connect_one_way_entrance", G.SnakeFoyer);
R.method(G.SnakeAngryTorches, "connect_one_way_entrance", G.SnakeMoblinRopeFight);
R.method(G.SnakeMoblinRopeFight, "connect_one_way_entrance", G.SnakeAngryTorches, G.CanNormalKill);
R.method(G.SnakeMoblinRopeFight, "connect_one_way_entrance", G.SnakeRupeeRoom, G.CanBombWall);
R.method(G.SnakeMoblinRopeFight, "connect_one_way_entrance", G.SnakeBladeTraps, G.CanNormalKill);
R.method(G.SnakeBladeTraps, "connect_one_way_entrance", G.SnakeMoblinRopeFight);
R.method(G.SnakeBladeTraps, "connect_two_ways_entrance", G.SnakeAltEntrance, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.SnakeAltEntrance, "connect_one_way", G.SnakeScrub, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.D2ScrubPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.SnakeAltEntrance, "connect_one_way", G.SnakeBombPuzzle, function () {
return R.r1(G.All(G.CanDestroyBush, G.Any(G.HasBombsForTiles, G.All(G.HasBombchusForTiles, G.CanRun, G.MediumLogic))));
});
R.method(G.SnakeBladeTraps, "connect_one_way_entrance", G.SnakeBombBlockStairs, G.CanBombWall);
R.method(G.SnakeBombBlockStairs, "connect_one_way_entrance", G.SnakeFacadeDoorstep, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.SnakeFacadeDoorstep, "connect_one_way_entrance", G.Facade, function () {
return R.r1(G.All(G.HasKeys(G.D2SmallKey, G.D2MasterKey, G.D2KeyMiniboss, 2, 1), G.Any(G.HasBombsToFight, G.HasBombchusToFight)));
});
R.method(G.Facade, "connect_one_way_entrance", G.SnakeFoyer);
R.method(G.Facade, "connect_one_way_entrance", G.SnakeWildBombsPolsVoice, function () {
return R.r1(G.All(G.Any(G.CanBombWall, G.HasKeys(G.D2SmallKey, G.D2MasterKey, G.D2KeySpinner, 3, 2)), G.Any(G.Bombs, G.CanHarvestRegrowingBush)));
});
R.method(G.Facade, "connect_one_way_entrance", G.SnakeBoss, function () {
return R.r1(G.All(G.Any(G.HasKeys(G.D2SmallKey, G.D2MasterKey, G.D2KeySpinner, 3, 2), G.CanBombWall), G.HasD2BossKey));
});
R.method(G.SnakeBoss, "connect_one_way", G.SnakeEssence, function () {
return R.r1(G.BossLogic[2](2));
});
R.method(G.SnakeMoblinRopeFight, "connect_one_way_entrance", G.SnakeHardhats, function () {
return R.r1(G.HasKeys(G.D2SmallKey, G.D2MasterKey, G.D2KeyHardhats, 3, 1));
});
R.method(G.SnakeHardhats, "connect_one_way", G.SnakeHardhatChest, G.CanDestroyPot);
R.method(G.SnakeHardhats, "connect_one_way_entrance", G.SnakeBombMoblins, function () {
return R.r1(G.Any(G.All(G.Any(G.All(G.Any(G.ScentSeeds, G.MysterySeeds), G.HasUpgradedSatchel, G.Any(G.CanShootSeeds, G.HardLogic)), G.CaneOfSomaria, G.HasBombchusToFight, G.HasBombsToFight), G.MediumLogic), G.Boomerang, G.SwitchHook, G.CanSwordKill, G.CanKillWithPit, G.CanGaleKill));
});
R.method(G.SnakeBombMoblins, "connect_one_way", G.SnakeWildBombsHardhat, function () {
return R.r1(G.Any(G.Bombs, G.CanHarvestRegrowingBush));
});
R.method(G.SnakeBombMoblins, "connect_one_way", G.SnakeBombMoblinChest, function () {
return R.r1(G.Any(G.CanSwordKill, G.Any(G.Bombs, G.HasBombchusForTiles), G.CanShootSeedsCombat, G.All(G.CanNormalKill(true), G.Any(G.Feather, G.All(G.SwitchHook, G.MediumLogic))), G.All(G.Any(G.CanBurnTrees, G.CanPunch, G.CaneOfSomaria), G.HardLogic)));
});
R.method(G.Facade, "connect_one_way", G.SnakeTerrace, function () {
return R.r1(G.HasKeys(G.D2SmallKey, G.D2MasterKey, G.D2KeySpinner, 3, 2));
});
})();
// scripts/logic/dungeons/poison_moths_lair.lua
(function () {
R.method(G.PoisonFoyer, "connect_one_way_entrance", G.PoisonCentral, function () {
return R.r1(G.Any(G.CanKillSpinyBeetle, G.All(G.CanUseSeeds, G.MysterySeeds, G.CanDestroyPot, G.MediumLogic), G.All(G.CanFlipBeetle, G.Bracelet, G.MediumLogic)));
});
R.method(G.PoisonCentral, "connect_two_ways_entrance", G.PoisonWaterRoom, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.PoisonWaterRoom, "connect_one_way", G.PoisonWaterChest);
R.method(G.PoisonCentral, "connect_two_ways_entrance", G.PoisonPols, function () {
return R.r1(G.Any(G.Bracelet, G.All(G.CanDestroyPot, G.CaneOfSomaria)));
});
R.method(G.PoisonCentral, "connect_two_ways_entrance", G.PoisonTrampolineOwl, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.PoisonTrampolineOwl, "connect_one_way", G.PoisonTrampolineOwlChest);
R.method(G.PoisonCentral, "connect_one_way", G.PoisonZolChest, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.PoisonPols, "connect_two_ways_entrance", G.PoisonWaterRoom);
R.method(G.PoisonPols, "connect_one_way", G.PoisonRollerChest, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.PoisonPols, "connect_one_way_entrance", G.PoisonOmuaiDoorstep, function () {
return R.r1(G.Any(G.Feather, G.All(G.LongHook, G.MediumLogic), G.All(G.SwitchHook, G.CanRun, G.MediumLogic)));
});
R.method(G.PoisonPols, "connect_one_way", G.PoisonTerraceChest, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.PoisonPols, "connect_one_way", G.PoisonMoldormChest, G.CanKillMoldorm);
R.method(G.PoisonPols, "connect_one_way", G.PoisonBombWallChest, G.CanBombWall);
R.method(G.PoisonWaterRoom, "connect_one_way_entrance", G.PoisonMimicChest, function () {
return R.r1(G.All(G.HasKeys(G.D3SmallKey, G.D3MasterKey, G.D3KeyMimics, 2, 1), G.CanNormalKill));
});
R.method(G.PoisonOmuaiDoorstep, "connect_one_way_entrance", G.Omuai, function () {
return R.r1(G.All(G.HasKeys(G.D3SmallKey, G.D3MasterKey, G.D3KeyMiniboss, 2, 1), G.Bracelet, G.CanArmorKill));
});
R.method(G.Omuai, "connect_one_way", G.PoisonTerraceChest);
R.method(G.Omuai, "connect_one_way", G.PoisonBladeTrapChest, function () {
return R.r1(G.Any(G.Feather, G.HardLogic));
});
R.method(G.Omuai, "connect_one_way_entrance", G.PoisonBoss, function () {
return R.r1(G.All(G.HasD3BossKey, G.Any(G.Feather, G.MediumLogic)));
});
R.method(G.PoisonBoss, "connect_one_way", G.PoisonEssence, function () {
return R.r1(G.BossLogic[3](3));
});
})();
// scripts/logic/dungeons/dancing_dragon_dungeon.lua
(function () {
R.method(G.DancingFoyer, "connect_one_way_entrance", G.DancingMinecart, function () {
return R.r1(G.Any(G.Cape, G.Flippers));
});
R.method(G.DancingMinecart, "connect_one_way", G.DancingPotPush, function () {
return R.r1(G.All(G.CanBombWall, G.Bracelet));
});
R.method(G.DancingMinecart, "connect_one_way_entrance", G.DancingAntiFairyMaze, function () {
return R.r1(G.Any(G.CanHitLeverFromMinecart, G.All(G.Bracelet, G.HardLogic)));
});
R.method(G.DancingAntiFairyMaze, "connect_one_way", G.DancingDarkRoomChest, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.DancingFoyer, "connect_one_way_entrance", G.DancingSpikeTrap, function () {
return R.r1(G.All(G.HasKeys(G.D4SmallKey, G.D4MasterKey, G.D4KeyEntrance, 1), G.Any(G.Cape, G.All(G.Feather, G.Flippers))));
});
R.method(G.DancingSpikeTrap, "connect_one_way", G.DancingWaterRing, function () {
return R.r1(G.All(G.CanBombWall, G.Any(G.CanNormalKill, G.All(G.Bracelet, G.MediumLogic), G.All(G.CanKillWithPit, G.Any(G.Boomerang, G.SwitchHook)))));
});
R.method(G.DancingSpikeTrap, "connect_one_way_entrance", G.DancingPostWaterRollers, function () {
return R.r1(G.All(G.Feather, G.Any(G.Flippers, G.All(G.Cape, G.CanRun, G.Any(G.HasBombsForBombJump, G.HasBombchusForBombJump), G.HellLogic))));
});
R.method(G.DancingPostWaterRollers, "connect_one_way", G.DancingPoolDrop, function () {
return R.r1(G.All(G.Any(G.Flippers, G.MediumLogic), G.Any(G.CanNormalKill, G.All(G.Bracelet, G.MediumLogic), G.All(G.CanKillWithPit, G.SwitchHook)), G.Any(G.CanHitLeverFromMinecart, G.All(G.Bracelet, G.HardLogic))));
});
R.method(G.DancingPostWaterRollers, "connect_one_way_entrance", G.DancingMinecartTorches, function () {
return R.r1(G.All(G.HasKeys(G.D4SmallKey, G.D4MasterKey, G.D4KeyMinecartBlock, 2), G.Any(G.CanKillStalfos, G.All(G.Bracelet, G.MediumLogic)), G.Jump2));
});
R.method(G.DancingMinecartTorches, "connect_one_way", G.DancingScrub, function () {
return R.r1(G.Any(G.HasRupees(G.ShopPrices[G.D4ScrubPrice]), G.AccessibilityLevel["Inspect"]));
});
R.method(G.DancingMinecartTorches, "connect_one_way", G.DancingTorchChest, function () {
return R.r1(G.All(G.CanShootSeeds, G.EmberSeeds));
});
R.method(G.DancingMinecartTorches, "connect_one_way_entrance", G.Agunima);
R.method(G.Agunima, "connect_one_way", G.DancingWildEmbers, function () {
return R.r1(G.All(G.CanHarvestRegrowingBush, G.MediumLogic));
});
R.method(G.Agunima, "connect_one_way_entrance", G.DancingBranchingMinecart, function () {
return R.r1(G.All(G.CanArmorKill, G.CanUseSeeds, G.EmberSeeds));
});
R.method(G.DancingBranchingMinecart, "connect_one_way", G.DancingPitRace, function () {
return R.r1(G.HasKeys(G.D4SmallKey, G.D4MasterKey, G.D4KeyCrumbleFloor, 5, 3));
});
R.method(G.DancingBranchingMinecart, "connect_one_way_entrance", G.DancingMinecartToPits, function () {
return R.r1(G.Any(G.CanShootSeeds, G.MagicBoomerang));
});
R.method(G.DancingMinecartToPits, "connect_one_way", G.DancingEyeDive, function () {
return R.r1(G.All(G.HasKeys(G.D4SmallKey, G.D4MasterKey, G.D4KeyPoolBlock, 5, 3), G.Jump2, G.Flippers));
});
R.method(G.DancingBranchingMinecart, "connect_one_way_entrance", G.DancingWizzrobes, function () {
return R.r1(G.Any(G.Boomerang, G.CanShootSeeds, G.SwitchHook, G.All(G.Feather, G.HardLogic)));
});
R.method(G.DancingWizzrobes, "connect_one_way_entrance", G.DancingTorchPit, function () {
return R.r1(G.HasKeys(G.D4SmallKey, G.D4MasterKey, G.D4KeyBossBlock, 5, 3));
});
R.method(G.DancingTorchPit, "connect_one_way_entrance", G.DancingBoss, function () {
return R.r1(G.All(G.HasD4BossKey, G.Any(G.CanShootLongTorches, G.Jump3, G.All(G.Feather, G.CanUseSeeds, G.Any(G.EmberSeeds, G.All(G.MysterySeeds, G.AccessibilityLevel["SequenceBreak"])), G.HardLogic))));
});
R.method(G.DancingBoss, "connect_one_way_entrance", G.DancingEssence, function () {
return R.r1(G.BossLogic[4](4));
});
})();
// scripts/logic/dungeons/unicorns_cave.lua
(function () {
R.method(G.UnicornFoyer, "connect_one_way", G.UnicornChestLeftOfEntrance, function () {
return R.r1(G.Any(G.Cape, G.MagnetGlove, G.All(G.JumpLiquid3, G.HellLogic)));
});
R.method(G.UnicornFoyer, "connect_one_way", G.UnicornSpiralChest, function () {
return R.r1(G.All(G.CanKillMoldorm(true), G.CanNormalKill(true)));
});
R.method(G.UnicornFoyer, "connect_one_way_entrance", G.UnicornTerrace, function () {
return R.r1(G.Has(G.MagnetGlove));
});
R.method(G.UnicornFoyer, "connect_one_way_entrance", G.UnicornMinecarts, function () {
return R.r1(G.Any(G.Flippers, G.JumpLiquid2(true)));
});
R.method(G.UnicornMinecarts, "connect_one_way_entrance", G.UnicornUndergroundPipesRight);
R.method(G.UnicornUndergroundPipesRight, "connect_two_ways_entrance", G.UnicornPotRoom, function () {
return R.r1(G.Any(G.Feather, G.All(G.Any(G.CanRun, G.HasBombsForBombJump), G.HardLogic), G.HellLogic));
});
R.method(G.UnicornPotRoom, "connect_one_way", G.UnicornGibdoZolChest, G.CanNormalKill);
R.method(G.UnicornUndergroundPipesRight, "connect_one_way_entrance", G.UnicornPreSyger, function () {
return R.r1(G.Any(G.MagnetGlove, G.Jump4));
});
R.method(G.UnicornPreSyger, "connect_one_way", G.UnicornRightMinecartChest);
R.method(G.UnicornPotRoom, "connect_two_ways_entrance", G.UnicornTerrace, function () {
return R.r1(G.All(G.Feather, G.CanBombWall));
});
R.method(G.UnicornTerrace, "connect_one_way", G.UnicornArmosPuzzle, function () {
return R.r1(G.All(G.CanKillMoldorm, G.CanNormalKill));
});
R.method(G.UnicornArmosPuzzle, "connect_one_way", G.UnicornArmosPuzzleEmbersBombs, G.MediumLogic);
R.method(G.UnicornMinecarts, "connect_one_way", G.UnicornMiddleMinecartChest, G.CanHitLeverFromMinecart);
R.method(G.UnicornMinecarts, "connect_one_way", G.UnicornSpinnerChest, function () {
return R.r1(G.Any(G.MagnetGlove, G.Jump5, G.All(G.LongHook, G.MediumLogic), G.All(G.SwitchHook, G.HellLogic)));
});
R.method(G.UnicornMinecarts, "connect_one_way_entrance", G.UnicornMinecartPushBlock, function () {
return R.r1(G.All(G.CanHitLeverFromMinecart, G.Any(G.CanArmorKill(true, true), G.All(G.MagnetGlove, G.MediumLogic))));
});
R.method(G.UnicornPotRoom, "connect_one_way_entrance", G.UnicornPotPool, function () {
return R.r1(G.Any(G.Flippers, G.All(G.Jump4, G.MediumLogic)));
});
R.method(G.UnicornPotPool, "connect_one_way", G.UnicornMagnetGloveChest, function () {
return R.r1(G.HasKeys(G.D5SmallKey, G.D5MasterKey, G.D5KeyGlovesDoor, 5, 1));
});
R.method(G.UnicornPreSyger, "connect_one_way_entrance", G.Syger, function () {
return R.r1(G.HasKeys(G.D5SmallKey, G.D5MasterKey, G.D5KeyMiniboss, 2, 1));
});
R.method(G.Syger, "connect_one_way_entrance", G.UnicornPostSyger, function () {
return R.r1(G.All(G.HasHeartsByDifficulty(5, 4, 3), G.CanArmorKill));
});
R.method(G.UnicornPostSyger, "connect_one_way_entrance", G.UnicornPreFirewall, function () {
return R.r1(G.HasKeys(G.D5SmallKey, G.D5MasterKey, G.D5KeyFireWall, 5, 3));
});
R.method(G.UnicornPreFirewall, "connect_one_way_entrance", G.UnicornPostFirewall, function () {
return R.r1(G.All(G.Any(G.All(G.CanReach(G.UnicornMinecartPushBlock), G.MagnetGlove), G.CaneOfSomaria), G.Any(G.All(G.MagnetGlove, G.CanSwordKill), G.All(G.Feather, G.HasHearts(5), G.MediumLogic))));
}, {1: G.UnicornMinecartPushBlock});
R.method(G.UnicornPostFirewall, "connect_one_way", G.UnicornTreadmillBasement, function () {
return R.r1(G.All(G.HasKeys(G.D5SmallKey, G.D5MasterKey, G.D5KeyBasement, 5, 3), G.Any(G.All(G.CaneOfSomaria, G.Jump3), G.MagnetGlove)));
});
R.method(G.UnicornPostSyger, "connect_one_way_entrance", G.UnicornBoss, function () {
return R.r1(G.All(G.HasKeys(G.D5SmallKey, G.D5MasterKey, G.D5KeyBossBlock, 5, 2), G.Any(G.All(G.Jump5, G.HellLogic), G.MagnetGlove), G.HasD5BossKey, G.Any(G.Feather, G.MediumLogic), G.Any(G.Jump2, G.CanDestroyPot, G.MediumLogic)));
});
R.method(G.UnicornBoss, "connect_one_way", G.UnicornEssence, function () {
return R.r1(G.BossLogic[5](5));
});
})();
// scripts/logic/dungeons/ancient_ruins.lua
(function () {
R.method(G.AncientFoyer, "connect_one_way_entrance", G.AncientRightOfSpinner, function () {
return R.r1(G.Any(G.Feather, G.WoodSword, G.HasBombsForTiles, G.All(G.ExpertsRing, G.MediumLogic), G.All(G.BiggoronSword, G.MediumLogic), G.All(G.RocsRing, G.Bracelet, G.MediumLogic), G.HardLogic));
});
R.method(G.AncientRightOfSpinner, "connect_one_way", G.AncientRupeeRoom, G.CanBombWall);
R.method(G.AncientRightOfSpinner, "connect_one_way_entrance", G.AncientRopeSpinnerWest);
R.method(G.AncientRopeSpinnerWest, "connect_one_way", G.AncientMagnetBallDrop, function () {
return R.r1(G.Any(G.Jump4, G.All(G.Feather, G.MagnetGlove), G.All(G.CaneOfSomaria, G.MediumLogic)));
});
R.method(G.AncientRopeSpinnerWest, "connect_one_way_entrance", G.AncientArrowTrap, function () {
return R.r1(G.All(G.CanBreakCrystal, G.Any(G.MagicBoomerang, G.All(G.SeedShooter, G.HardLogic))));
});
R.method(G.AncientArrowTrap, "connect_one_way_entrance", G.AncientSpinyTrampoline, function () {
return R.r1(G.All(G.Any(G.MagicBoomerang, G.All(G.SeedShooter, G.WoodSword, G.CanRun, G.HellLogic), G.All(G.HasBombchusToFight, G.HardLogic)), G.CanBurnTrees, G.Any(G.MediumLogic, G.CanShootSeeds)));
});
R.method(G.AncientSpinyTrampoline, "connect_one_way_entrance", G.AncientIndyJones, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.AncientIndyJones, "connect_one_way_entrance", G.AncientVireDoorstep, G.CanKillStalfos);
R.method(G.AncientFoyer, "connect_one_way_entrance", G.AncientRopeSpinnerWest, function () {
return R.r1(G.All(G.Any(G.HasKeys(G.D6SmallKey, G.D6MasterKey, undefined, 2, 1), G.KeyUnlock(G.D6KeyEntranceBlock), G.KeyUnlock(G.D6KeyRightPath)), G.Any(G.MagnetGlove, G.CaneOfSomaria)));
});
R.method(G.AncientFoyer, "connect_one_way_entrance", G.AncientBeamosPlatforms, function () {
return R.r1(G.HasKeys(G.D6SmallKey, G.D6MasterKey, G.D6KeyRightPath, 3, 1));
});
R.method(G.AncientBeamosPlatforms, "connect_one_way_entrance", G.Ancient2FGibdo);
R.method(G.Ancient2FGibdo, "connect_one_way_entrance", G.AncientTrappedChest, G.CanBombWall);
R.method(G.AncientTrappedChest, "connect_one_way_entrance", G.AncientArmosDarknutDrop, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.AncientFoyer, "connect_one_way", G.AncientNorthOfSpinnerChest, function () {
return R.r1(G.All(G.CanBreakCrystal, G.Any(G.MagnetGlove, G.All(G.CaneOfSomaria, G.HardLogic)), G.Any(G.Feather, G.MediumLogic), G.Any(G.HasKeys(G.D6SmallKey, G.D6MasterKey, G.D6KeyEntranceBlock, 3), G.All(G.HasKeys(G.D6SmallKey, G.D6MasterKey, undefined, 2), G.Any(G.All(G.CanBombWall, G.Feather), G.CanBeatVire)), G.All(G.HasKeys(G.D6SmallKey, G.D6MasterKey, undefined, 1), G.CanBombWall, G.Feather, G.CanBeatVire), G.All(G.KeyUnlock(G.D6KeyMiniboss), G.CanBeatVire), G.All(G.KeyUnlock(G.D6KeyRightPath), G.Feather, G.CanBombWall))));
});
R.method(G.AncientVireDoorstep, "connect_one_way_entrance", G.Vire, function () {
return R.r1(G.All(G.HasKeys(G.D6SmallKey, G.D6MasterKey, G.D6KeyMiniboss, 3, 1), G.CanBeatVire));
});
R.method(G.Vire, "connect_one_way_entrance", G.AncientBossDoor, function () {
return R.r1(G.All(G.Any(G.MagnetGlove, G.All(G.GaleSeeds, G.Any(G.CanShootSeeds, G.All(G.Satchel, G.HardLogic)), G.MediumLogic)), G.Any(G.All(G.TossRing, G.HasAnySword, G.HasBombsForTiles, G.HardLogic), G.Boomerang, G.SwitchHook, G.CanShootSeeds, G.HasBombchusForTiles), G.Feather));
});
R.method(G.AncientBossDoor, "connect_one_way_entrance", G.AncientBoss, G.HasD6BossKey);
R.method(G.AncientBoss, "connect_one_way", G.AncientEssence, function () {
return R.r1(G.BossLogic[6](6));
});
})();
// scripts/logic/dungeons/explorers_crypt.lua
(function () {
R.method(G.CryptFoyer, "connect_one_way", G.CryptWildEmbers, function () {
return R.r1(G.All(G.CanHarvestRegrowingBush, G.MediumLogic));
});
R.method(G.CryptFoyer, "connect_one_way", G.Crypt1FWizzrobeChest, function () {
return R.r1(G.CanNormalKill(false, true, false));
});
R.method(G.CryptFoyer, "connect_one_way_entrance", G.Crypt1FLeftOfPoe, G.CanBombWall);
R.method(G.Crypt1FLeftOfPoe, "connect_one_way", G.Crypt1FLeftOfPoeChest);
R.method(G.Crypt1FLeftOfPoe, "connect_one_way_entrance", G.CryptSurroundedByArmos, function () {
return R.r1(G.All(G.Feather, G.Bracelet, G.CanRun, G.HellLogic));
});
R.method(G.CryptFoyer, "connect_one_way_entrance", G.CryptFirstPoe, function () {
return R.r1(G.All(G.HasKeys(G.D7SmallKey, G.D7MasterKey, G.D7KeyEntrance, 1), G.CanShootLongTorches));
});
R.method(G.CryptFirstPoe, "connect_one_way_entrance", G.CryptSurroundedByArmos, function () {
return R.r1(G.All(G.Bracelet, G.Any(G.CanArmorKill, G.All(G.HasRod, G.MediumLogic), G.All(G.EmberSeeds, G.Any(G.HasUpgradedSatchel, G.MediumLogic)))));
});
R.method(G.CryptSurroundedByArmos, "connect_one_way", G.CryptZolTrampoline, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.CryptSurroundedByArmos, "connect_one_way_entrance", G.CryptArmosPuzzle, function () {
return R.r1(G.Any(G.MagnetGlove, G.Jump3));
});
R.method(G.CryptSurroundedByArmos, "connect_one_way", G.CryptMagunesuReward, function () {
return R.r1(G.Has(G.CaneOfSomaria));
});
R.method(G.CryptArmosPuzzle, "connect_one_way", G.CryptArmosPuzzleReward);
R.method(G.CryptArmosPuzzle, "connect_one_way_entrance", G.CryptMagunesu, function () {
return R.r1(G.Any(G.Jump3, G.All(G.JumpLiquid2, G.HellLogic)));
});
R.method(G.CryptMagunesu, "connect_one_way", G.CryptMagunesuReward, function () {
return R.r1(G.All(G.CanSwordKill, G.MagnetGlove));
});
R.method(G.CryptSurroundedByArmos, "connect_one_way_entrance", G.CryptPoeTrampoline, function () {
return R.r1(G.HasKeys(G.D7SmallKey, G.D7MasterKey, G.D7KeyTrampoline, 2, 1));
});
R.method(G.CryptPoeTrampoline, "connect_one_way", G.CryptQuicksandChest, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.CryptPoeTrampoline, "connect_one_way_entrance", G.CryptDarknutBridge, function () {
return R.r1(G.All(G.SwimmersRing, G.JumpLiquid6, G.Flippers, G.HellLogic));
});
R.method(G.CryptPoeTrampoline, "connect_one_way_entrance", G.CryptPoe2, function () {
return R.r1(G.All(G.HasKeys(G.D7SmallKey, G.D7MasterKey, G.D7KeyPoe2, 3, 2), G.CanUseSeeds, G.EmberSeeds, G.Any(G.CanRun, G.HardLogic)));
});
R.method(G.CryptPoe2, "connect_one_way_entrance", G.CryptDarknutBridge, function () {
return R.r1(G.All(G.HasHeartsByDifficulty(5, 3), G.Flippers));
});
R.method(G.CryptDarknutBridge, "connect_one_way_entrance", G.CryptDarknutBridgeTrampolines, function () {
return R.r1(G.Any(G.All(G.MagnetGlove, G.MagicBoomerang), G.All(G.Feather, G.MagnetGlove, G.HardLogic)));
});
R.method(G.CryptDarknutBridge, "connect_one_way_entrance", G.CryptPastDarknutBridge, function () {
return R.r1(G.Any(G.Jump4, G.TightSwitchHook, G.All(G.CanShootSeeds, G.ScentSeeds), G.HasSwordBeams, G.All(G.MagnetGlove, G.Any(G.CanArmorKill(true, true), G.Shield, G.MediumLogic)), G.All(G.MagnetGlove, G.MediumLogic)));
});
R.method(G.CryptPastDarknutBridge, "connect_one_way_entrance", G.CryptDarknutBridgeTrampolines, function () {
return R.r1(G.Any(G.Jump3, G.All(G.Feather, G.MagnetGlove, G.Any(G.CanSwordKill, G.HasRod, G.HasBombsForTiles, G.HasBombchusForTiles))));
});
R.method(G.CryptDarknutBridgeTrampolines, "connect_one_way_entrance", G.CryptFastPlatform, G.CanKillStalfos);
R.method(G.CryptFastPlatform, "connect_one_way", G.CryptFastPlatformChest, function () {
return R.r1(G.Has(G.Feather));
});
R.method(G.CryptDarknutBridge, "connect_one_way_entrance", G.PoeSisters, function () {
return R.r1(G.All(G.HasKeys(G.D7SmallKey, G.D7MasterKey, G.D7KeyFlyingTile, 4, 3), G.Jump3, G.Any(G.All(G.Any(G.CanKillMoldorm, G.All(G.CanKillMoldorm(true), G.MediumLogic)), G.JumpLiquid3), G.All(G.SwitchHook, G.MediumLogic))));
});
R.method(G.PoeSisters, "connect_one_way_entrance", G.CryptStairMaze, function () {
return R.r1(G.Any(G.CanArmorKill, G.All(G.Any(G.HasRod, G.All(G.CanUseSeeds, G.EmberSeeds, G.Any(G.Bombs, G.UpgradedSatchel, G.HardLogic))), G.MediumLogic)));
});
R.method(G.CryptStairMaze, "connect_one_way", G.CryptStairMazeChest);
R.method(G.CryptStairMaze, "connect_one_way_entrance", G.CryptWizzrobeStalfosRoom, function () {
return R.r1(G.Any(G.MagnetGlove, G.All(G.Jump6, G.HardLogic)));
});
R.method(G.CryptWizzrobeStalfosRoom, "connect_one_way", G.CryptWizzrobeStalfosChest);
R.method(G.CryptFoyer, "connect_one_way_entrance", G.Crypt1FKeyRoom, function () {
return R.r1(G.HasKeys(G.D7SmallKey, G.D7MasterKey, G.D7KeyEntrance, 5, 1));
});
R.method(G.Crypt1FKeyRoom, "connect_one_way", G.Crypt1FKeyRoomChest, G.CanNormalKill);
R.method(G.CryptStairMaze, "connect_one_way_entrance", G.CryptJumpingStalfos, function () {
return R.r1(G.All(G.HasKeys(G.D7SmallKey, G.D7MasterKey, G.D7KeyBluePuzzle, 5, 4), G.Any(G.Jump5, G.All(G.Feather, G.HardLogic))));
});
R.method(G.CryptJumpingStalfos, "connect_one_way", G.CryptJumpingStalfosChest, G.CanKillStalfos);
R.method(G.CryptStairMaze, "connect_one_way_entrance", G.CryptBoss, G.HasD7BossKey);
R.method(G.CryptBoss, "connect_one_way", G.CryptEssence, function () {
return R.r1(G.BossLogic[7](7));
});
})();
// scripts/logic/dungeons/sword_and_shield_maze.lua
(function () {
R.method(G.MazeFoyer, "connect_one_way", G.MazeEyeDrop, function () {
return R.r1(G.All(G.CanDestroyPot, G.Any(G.CanShootSeeds, G.All(G.Feather, G.CanUseSeeds, G.HasContactSeeds, G.MediumLogic))));
});
R.method(G.MazeFoyer, "connect_one_way", G.MazeThreeEyeChest, function () {
return R.r1(G.All(G.Feather, G.Any(G.HyperSlingshot, G.All(G.Satchel, G.HasContactSeeds, G.HellLogic), G.All(G.CanShootSeeds, G.Any(G.HasContactSeeds, G.PegasusSeeds), G.HellLogic))));
});
R.method(G.MazeFoyer, "connect_one_way_entrance", G.MazeHardhats, G.CanSwordKill);
R.method(G.MazeHardhats, "connect_one_way", G.MazeHardhatDrop, function () {
return R.r1(G.Any(G.CanGaleKill, G.All(G.CanBombWall, G.MagnetGlove)));
});
R.method(G.MazeHardhats, "connect_one_way_entrance", G.MazeBigBladeTrap, function () {
return R.r1(G.All(G.HasKeys(G.D8SmallKey, G.D8MasterKey, G.D8KeyEntranceBlock, 1), G.HasHeartsByDifficulty(6, 5, 3), G.Any(G.Cape, G.All(G.Feather, G.CanRun, G.HardLogic))));
});
R.method(G.MazeBigBladeTrap, "connect_one_way_entrance", G.MazeSpinner, function () {
return R.r1(G.HasKeys(G.D8SmallKey, G.D8MasterKey, G.D8KeySpinner, 2));
});
R.method(G.MazeSpinner, "connect_one_way_entrance", G.MazeArmosChest, function () {
return R.r1(G.Any(G.MagnetGlove, G.All(G.CaneOfSomaria, G.CanRun, G.HardLogic), G.JumpLiquid6(true)));
});
R.method(G.MazeArmosChest, "connect_one_way", G.MazeSpinnerChest, function () {
return R.r1(G.Has(G.MagnetGlove));
});
R.method(G.MazeSpinner, "connect_one_way_entrance", G.MazeThreeEyeOwl, function () {
return R.r1(G.Any(G.MagnetGlove, G.All(G.CanRun, G.Cape, G.Any(G.HasBombsForBombJump, G.HasBombchusForBombJump), G.HellLogic)));
});
R.method(G.MazeThreeEyeOwl, "connect_one_way", G.MazeThreeEyeBombChest, function () {
return R.r1(G.All(G.CanBombWall, G.Any(G.HyperSlingshot, G.All(G.Satchel, G.HasContactSeeds, G.HellLogic), G.All(G.Any(G.All(G.SeedShooter, G.HardLogic), G.All(G.Slingshot, G.HellLogic)), G.Any(G.HasContactSeeds, G.PegasusSeeds)))));
});
R.method(G.MazeThreeEyeOwl, "connect_one_way_entrance", G.MazeFrypolarRoom, function () {
return R.r1(G.HasKeys(G.D8SmallKey, G.D8MasterKey, G.D8KeyMiniboss, 3));
});
R.method(G.MazeFrypolarRoom, "connect_one_way", G.MazeWildMysteries, function () {
return R.r1(G.All(G.CanHarvestRegrowingBush, G.MediumLogic));
});
R.method(G.MazeFrypolarRoom, "connect_one_way_entrance", G.Frypolar, function () {
return R.r1(G.Any(G.All(G.MysterySeeds, G.Bracelet, G.CanUseSeeds), G.All(G.UpgradedSatchel, G.EmberSeeds, G.MediumLogic), G.All(G.EmberSeeds, G.CanUseSeeds, G.HardLogic)));
});
R.method(G.Frypolar, "connect_one_way", G.MazeSpinnerChest);
R.method(G.Frypolar, "connect_one_way_entrance", G.MazeIcePuzzle, function () {
return R.r1(G.All(G.HyperSlingshot, G.EmberSeeds));
});
R.method(G.MazeIcePuzzle, "connect_one_way_entrance", G.MazeTerrace, function () {
return R.r1(G.Any(G.Jump6, G.MagicBoomerang, G.SeedShooter, G.All(G.HasBombchusToFight, G.MediumLogic)));
});
R.method(G.MazeIcePuzzle, "connect_one_way", G.MazeSparkPots, function () {
return R.r1(G.All(G.SwitchHook, G.Medium));
});
R.method(G.MazeIcePuzzle, "connect_one_way_entrance", G.MazeNevermeltIce, function () {
return R.r1(G.HasKeys(G.D8SmallKey, G.D8MasterKey, G.D8KeyIceCrystals, 4));
});
R.method(G.MazeNevermeltIce, "connect_one_way", G.MazeGhostArmos, G.CanBombWall);
R.method(G.MazeNevermeltIce, "connect_one_way", G.MazeSELavaChest, function () {
return R.r1(G.Has(G.Bracelet));
});
R.method(G.MazeNevermeltIce, "connect_one_way", G.MazeSparkPots, function () {
return R.r1(G.All(G.Bracelet, G.CanTriggerLever));
});
R.method(G.MazeNevermeltIce, "connect_one_way_entrance", G.MazeMedusaDoorstep, function () {
return R.r1(G.All(G.Bracelet, G.Any(G.HasKeys(G.D8SmallKey, G.D8MasterKey, undefined, 7), G.All(G.KeyUnlock(G.D8KeyLavaHole), G.KeyUnlock(G.D8KeyBeamos)))));
});
R.method(G.MazeMedusaDoorstep, "connect_one_way_entrance", G.MazeBoss, function () {
return R.r1(G.All(G.KeyUnlock(G.D8KeyBossBlock), G.HasD8BossKey));
});
R.method(G.MazeBoss, "connect_one_way_entrance", G.MazeEssence, function () {
return R.r1(G.BossLogic[8](8));
});
})();
// scripts/logic/overworld/rooster_adventure.lua
(function () {
R.method(G.DragonKeyhole, "connect_one_way_entrance", G.RoosterAdventure, function () {
return R.r1(G.All(G.GaleSeeds, G.Satchel, G.Any(G.SpringBanana, G.Shovel), G.HellLogic));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.LowerMtCucco, function () {
return R.r1(G.GetCuccos(G.RoosterArea["MtCucco"], 0, 0, 0));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.MoblinKeep, function () {
return R.r1(G.Any(G.All(G.GetCuccos(G.RoosterArea["Sunken"], 1, 1, 0), G.NatzuIsRicky), G.All(G.GetCuccos(G.RoosterArea["Horon"], 1, 1, 0), G.Any(G.AnyFlute, G.All(G.NatzuIsMoosh, G.Jump3)))));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.SunkenCity, function () {
return R.r1(G.GetCuccos(G.RoosterArea["Sunken"], 0, 0, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.SunkenGashaSpot, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["Sunken"], 1, 0, 1), G.Any(G.SunkenCityWinter, G.Winter), G.CanPlantGasha));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.Syrup, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["Sunken"], 1, 0, 1), G.Mushroom));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.LowerEasternSuburbs, function () {
return R.r1(G.GetCuccos(G.RoosterArea["Suburbs"], 0, 0, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.SuburbsSpringCave, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["Suburbs"], 1, 0, 1), G.Any(G.EasternSuburbsSpring, G.Spring), G.Any(G.MagnetGlove, G.Jump3)));
});
R.method(G.RoosterAdventure, "connect_one_way", G.WindmillHP, function () {
return R.r1(G.GetCuccos(G.RoosterArea["Suburbs"], 1, 1, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.SamasaDesertChest, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["Suburbs"], 1, 1, 0), G.CanReach(G.Pirates)));
}, {1: G.Pirates});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.MoblinRoad, function () {
return R.r1(G.GetCuccos(G.RoosterArea["MoblinRoad"], 0, 0, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.Holly, function () {
return R.r1(G.GetCuccos(G.RoosterArea["MoblinRoad"], 1, 1, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.HoronTreeHP, function () {
return R.r1(G.GetCuccos(G.RoosterArea["Horon"], 1, 1, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.GraveyardHP, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["Horon"], 1, 1, 0), G.CanReach(G.Pirates), G.PolishedBell, G.WesternCoastSummer));
}, {1: G.Pirates});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.NorthSpoolSwamp, function () {
return R.r1(G.GetCuccos(G.RoosterArea["Swamp"], 0, 0, 0));
});
R.method(G.RoosterAdventure, "connect_one_way", G.TarmLostWoodsScrub, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["Swamp"], 1, 1, 0), G.CanEnterTarm(), G.Any(G.CanReach(G.TarmTreeStump), G.LostWoodsSummer, G.Summer)));
}, {1: G.TarmTreeStump});
R.method(G.RoosterAdventure, "connect_one_way", G.SpoolWinterCave, function () {
return R.r1(G.Any(G.All(G.GetCuccos(G.RoosterArea["Horon"], 0, 0, 0), G.Any(G.Flippers, G.Dimitri)), G.All(G.GetCuccos(G.RoosterArea["Swamp"], 0, 0, 0), G.FloodgateKey, G.Any(G.SpoolSwampSummer, G.SpoolSwampAutumn, G.SpoolSwampWinter, G.Summer, G.Autumn, G.Winter))));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.TempleRemainsStump, function () {
return R.r1(G.All(G.GetCuccos(G.RoosterArea["MtCucco"], 0, 0, 0), G.Jump3, G.Any(G.TempleRemainsSummer, G.Summer, G.All(G.Any(G.TempleRemainsWinter, G.Winter), G.Shovel), G.All(G.Any(G.TempleRemainsSpring, G.Spring), G.CanBreakFlowers))));
});
R.method(G.RoosterAdventure, "connect_one_way_entrance", G.TempleRemainsUpperPortal, function () {
return R.r1(G.All(G.EventFireworks, G.GetCuccos(G.RoosterArea["MtCucco"], 1, 1, 0), G.Jump3, G.Any(G.MagnetGlove, G.Jump6)));
});
})();
};
