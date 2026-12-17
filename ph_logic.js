// Généré à partir de la logique du monde Archipelago « Phantom Hourglass » (tloz_ph.apworld). Ne pas modifier à la main.
(window.APWORLDS ||= {}).ph = {
options: {"goal_requirements": {"cls": "PhantomHourglassGoal", "title": "Goal Requirements", "choices": {"triforce_door": 0, "defeat_bosses": 1, "metal_hunt": 2}, "kind": "choice", "default": 1}, "bellum_access": {"cls": "PhantomHourglassBellumAccess", "title": "Bellum Access", "choices": {"spawn_phantoms_on_b13": 0, "unlock_staircase": 1, "warp_to_bellum": 2, "spawn_bellumbeck": 3, "zauz": 4}, "kind": "choice", "default": 2}, "dungeons_required": {"cls": "PhantomHourglassDungeonsRequired", "title": "Dungeons Required", "choices": {}, "kind": "range", "min": 0, "max": 8, "default": 3}, "require_specific_bosses": {"cls": "PhantomHourglassRequireSpecificBosses", "title": "Require Specific Bosses", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "exclude_non_required_dungeons": {"cls": "PhantomHourglassExcludeNonRequiredDungeons", "title": "Exclude Non-Required Dungeons", "choices": {"include": 0, "exclude": 1, "remove": 2}, "kind": "choice", "default": 1}, "ghost_ship_in_dungeon_pool": {"cls": "PhantomHourglassGhostShipInDungeonPool", "title": "Ghost Ship in Dungeon Pool", "choices": {"rescue_tetra": 0, "cubus_sisters": 1, "false": 2}, "kind": "choice", "default": 0}, "totok_in_dungeon_pool": {"cls": "PhantomHourglassTotokInDungeonPool", "title": "TotOK in Dungeon Pool", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "boss_reward_pool": {"cls": "PhantomHourglassBossRewardPool", "title": "Boss Reward Pool", "choices": {"metals": 0, "spirits_and_metals": 1}, "kind": "choice", "default": 0}, "plando_dungeon_pool": {"cls": "PhantomHourglassPlandoDungeonPool", "title": "Plando Dungeon Pool", "choices": {}, "kind": "set", "default": 0}, "metal_hunt_required": {"cls": "PhantomHourglassMetalHuntRequiredMetals", "title": "Metal Hunt Required Metals", "choices": {}, "kind": "range", "min": 0, "max": 50, "default": 20}, "metal_hunt_total": {"cls": "PhantomHourglassMetalHuntTotalMetals", "title": "Metal Hunt Total Metals", "choices": {}, "kind": "range", "min": 0, "max": 50, "default": 25}, "logic": {"cls": "PhantomHourglassLogic", "title": "Logic Difficulty", "choices": {"normal": 0, "hard": 1, "glitched": 2}, "kind": "choice", "default": 0}, "phantom_combat_difficulty": {"cls": "PhantomHourglassPhantomCombatDifficulty", "title": "Phantom Combat Difficulty", "choices": {"require_phantom_sword": 0, "require_traps": 1, "require_stun": 2, "require_weapon": 3}, "kind": "choice", "default": 0}, "boat_requires_sea_chart": {"cls": "PhantomHourglassBoatRequiresSeaChart", "title": "Boat Requires Sea Chart", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "keysanity": {"cls": "PhantomHourglassKeyRandomization", "title": "Small Key Randomization Settings", "choices": {"vanilla": 0, "in_own_dungeon": 1, "anywhere": 2}, "kind": "choice", "default": 1}, "randomize_pedestal_items": {"cls": "PhantomHourglassRandomizePedestalItems", "title": "Randomize Pedestal Items", "choices": {"vanilla": 0, "vanilla_abstract": 1, "in_own_dungeon": 2, "anywhere": 3}, "kind": "choice", "default": 0}, "pedestal_item_options": {"cls": "PhantomHourglassPedestalOptions", "title": "Pedestal Item Options", "choices": {"open_per_dungeon": 0, "unique_pedestals": 1, "open_globally": 2}, "kind": "choice", "default": 0}, "randomize_boss_keys": {"cls": "PhantomHourglassRandomizeBossKeys", "title": "Boss Key Randomization Settings", "choices": {"vanilla": 0, "vanilla_abstract": 3, "in_own_dungeon": 1, "anywhere": 2}, "kind": "choice", "default": 0}, "keyrings": {"cls": "PhantomHourglassKeyrings", "title": "Keyrings", "choices": {"no_keyrings": 0, "all_keyrings": 1, "random_mixed": 2}, "kind": "choice", "default": 0}, "boss_keyrings": {"cls": "PhantomHourglassBossKeyrings", "title": "Boss Keys in Keyrings", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "progressive_items": {"cls": "PhantomHourglassProgressiveItems", "title": "Progressive Items", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "spirit_type": {"cls": "PhantomHourglassSpiritTypes", "title": "Spirit Type", "choices": {"progressive_single_spirits": 0, "single_spirits": 1, "progressive_global_spirits": 2}, "kind": "choice", "default": 0}, "global_spirit_upgrades": {"cls": "PhantomHourglassGlobalSpiritUpgrades", "title": "Global Spirit Upgrades", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "shield_in_pool": {"cls": "PhantomHourglassShieldInPool", "title": "Shields in Item Pool", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "shopsanity": {"cls": "PhantomHourglassShopsanity", "title": "Shopsanity", "choices": {}, "kind": "set", "default": ["uniques"]}, "randomize_minigames": {"cls": "PhantomHourglassRandomizeMinigames", "title": "Randomize Minigames", "choices": {"no_minigames": 0, "randomize_with_hints": 1, "randomize_without_hints": 2}, "kind": "choice", "default": 2}, "randomize_frogs": {"cls": "PhantomHourglassFrogRandomization", "title": "Randomize Frogs", "choices": {"vanilla": 0, "start_with": 1, "randomize": 2}, "kind": "choice", "default": 0}, "randomize_fishing": {"cls": "PhantomHourglassRandomizeFishing", "title": "Randomize Fishing", "choices": {"no_fish": 0, "randomize_with_hints": 1, "randomize_without_hints": 2}, "kind": "choice", "default": 0}, "randomize_salvage": {"cls": "PhantomHourglassRandomizeSalvage", "title": "Randomize Salvage", "choices": {"no_salvage": 0, "randomize_with_hints": 1, "randomize_without_hints": 2}, "kind": "choice", "default": 0}, "salvage_count": {"cls": "PhantomHourglassSalvageCount", "title": "Salvage Count", "choices": {}, "kind": "range", "min": 1, "max": 32, "default": 32}, "randomize_harrow": {"cls": "PhantomHourglassRandomizeHarrow", "title": "Randomize Harrow Island", "choices": {"no_harrow": 0, "randomize_with_hints": 1, "randomize_without_hints": 2}, "kind": "choice", "default": 0}, "randomize_digs": {"cls": "PhantomHourglassRandomizeDigSpots", "title": "Randomize Rupee Dig Spots", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "randomize_triforce_crest": {"cls": "PhantomHourglassTriforceCrestRandomization", "title": "Randomize Triforce Crest", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "randomize_beedle_membership": {"cls": "PhantomHourglassRandomizeBeedlePoints", "title": "Randomize Beedle Membership", "choices": {"no_beedle_points": 0, "cards_only": 1, "randomize": 2, "randomize_with_grinding": 3}, "kind": "choice", "default": 1}, "randomize_masked_beedle": {"cls": "PhantomHourglassRandomizeMaskedBeedle", "title": "Randomize Masked Beedle", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "dungeon_hint_type": {"cls": "PhantomHourglassDungeonHintType", "title": "Dungeon Hint Type", "choices": {"no_hints": 0, "hint_dungeon": 1, "hint_boss": 2}, "kind": "choice", "default": 2}, "dungeon_hint_location": {"cls": "PhantomHourglassDungeonHintLocation", "title": "Dungeon Hint Location", "choices": {"start": 0, "oshus": 1, "totok": 2}, "kind": "choice", "default": 1}, "excluded_dungeon_hints": {"cls": "PhantomHourglassExcludedDungeonHints", "title": "Excluded Dungeon Hints", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "shop_hints": {"cls": "PhantomHourglassShopHints", "title": "Shop Hints", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "spirit_island_hints": {"cls": "PhantomHourglassHintSpiritIsland", "title": "Spirit Island Hints", "choices": {"all": 0, "level_two": 1, "none": 2}, "kind": "choice", "default": 0}, "map_warp_options": {"cls": "PhantomHourglassMapWarp", "title": "Map Warp Options", "choices": {"warp_to_start_only": 0, "ports_require_items": 1, "ports_open": 2}, "kind": "choice", "default": 0}, "color_switch_behaviour": {"cls": "PhantomHourglassSwitchBehaviour", "title": "Color Switch Behavior", "choices": {"vanilla": 0, "save_per_dungeon": 1, "save_globally": 2}, "kind": "choice", "default": 0}, "fog_settings": {"cls": "PhantomHourglassFogSettings", "title": "Fog Settings", "choices": {"no_fog": 0, "vanilla_fog": 1, "open_ghost_ship": 2}, "kind": "choice", "default": 0}, "skip_ocean_fights": {"cls": "PhantomHourglassSkipOceanFights", "title": "Skip Ocean Fights", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "zauz_required_metals": {"cls": "PhantomHourglassZauzRequiredMetals", "title": "Zauz Required Metals", "choices": {}, "kind": "range", "min": 0, "max": 30, "default": 3}, "open_post_dungeons": {"cls": "PhantomHourglassOpenPostDungeonLocations", "title": "Open Post-Dungeon Locations", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "dungeon_shortcuts": {"cls": "PhantomHourglassDungeonShortcuts", "title": "Dungeon Shortcuts", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "totok_checkpoints": {"cls": "PhantomHourglassTotOKCheckpoints", "title": "Temple of the Ocean King Shortcuts", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "spirit_gem_packs": {"cls": "PhantomHourglassSpiritGemPacks", "title": "Spirit Gem Packs", "choices": {}, "kind": "range", "min": 1, "max": 20, "default": 1}, "additional_spirit_gems": {"cls": "PhantomHourglassAdditionalSpiritGems", "title": "Additional Spirit Gem Packs", "choices": {}, "kind": "range", "min": 0, "max": 5, "default": 0}, "ph_time_logic": {"cls": "PhantomHourglassTimeLogic", "title": "Phantom Hourglass Time Logic", "choices": {"beginner": -1, "easy": 0, "medium": 1, "hard": 2, "ph_only_b1": 3, "ph_only_b4": 4, "no_logic": 5}, "kind": "choice", "default": 0}, "ph_required": {"cls": "PhantomHourglassTimeRequiresHourglass", "title": "Require Phantom Hourglass", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "ph_starting_time": {"cls": "PhantomHourglassStartingTime", "title": "Phantom Hourglass Starting Time", "choices": {}, "kind": "range", "min": 0, "max": 5999, "default": 600}, "ph_heart_time": {"cls": "PhantomHourglassHeartLogic", "title": "Heart Time Logic", "choices": {}, "kind": "range", "default": 0, "min": 0, "max": 60}, "ph_time_increment": {"cls": "PhantomHourglassTimeIncrement", "title": "Increment for each Sand of Hours", "choices": {}, "kind": "range", "min": 1, "max": 5999, "default": 60}, "shuffle_dungeon_entrances": {"cls": "PhantomHourglassShuffleDungeonEntrances", "title": "Shuffle Dungeon Entrances", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2}, "kind": "choice", "default": 0}, "shuffle_ports": {"cls": "PhantomHourglassShuffleIslands", "title": "Shuffle Ports", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2}, "kind": "choice", "default": 0}, "shuffle_caves": {"cls": "PhantomHourglassShuffleCaves", "title": "Shuffle Caves", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2, "shuffle_on_own_island": 3}, "kind": "choice", "default": 0}, "shuffle_houses": {"cls": "PhantomHourglassShuffleHouses", "title": "Shuffle Houses", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2, "shuffle_on_own_island": 3}, "kind": "choice", "default": 0}, "shuffle_overworld_transitions": {"cls": "PhantomHourglassShuffleOverworldTransitions", "title": "Shuffle Overworld Transitions", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2, "shuffle_on_own_island": 3}, "kind": "choice", "default": 0}, "shuffle_bosses": {"cls": "PhantomHourglassShuffleBosses", "title": "Shuffle Bosses", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2}, "kind": "choice", "default": 0}, "shuffle_dungeons_internally": {"cls": "PhantomHourglassShuffleDungeonTransitions", "title": "Shuffle Internal Dungeon Entrances", "choices": {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2}, "kind": "choice", "default": 0}, "entrance_directionality": {"cls": "PhantomHourglassPreserveDirectionality", "title": "Preserve Entrance Directionality", "choices": {"preserve_all": 0, "disregard_all": 1, "disregard_simple_mixed_pool": 2, "disregard_all_but_simple_mixed_pool": 3}, "kind": "choice", "default": 0}, "shuffle_between_islands": {"cls": "PhantomHourglassShuffleBetweenIslands", "title": "Shuffle Entrances Between Islands", "choices": {"shuffle_anywhere": 0, "shuffle_only_on_own_island": 1, "limit_simple_mixed_pool": 2, "limit_all_but_simple_mixed_pool": 3}, "kind": "choice", "default": 0}, "decouple_entrances": {"cls": "PhantomHourglassDecoupleEntrances", "title": "Decouple Entrances", "choices": {"couple_all": 0, "decouple_all": 1}, "kind": "choice", "default": 0}, "plando_transitions": {"cls": "PhantomHourglassEntrancePlando", "title": "Entrance Plando", "choices": {}, "kind": "choice", "default": 0}, "starting_ship": {"cls": "PhantomHourglassStartingShip", "title": "Starting Ship", "choices": {"ss_linebeck": 0, "bright": 1, "iron": 2, "stone": 3, "vintage": 4, "demon": 5, "tropical": 6, "dignified": 7, "golden": 8, "mismatched": -2, "random_whole": -1}, "kind": "choice", "default": 0}, "ship_items": {"cls": "PhantomHourglassShipItems", "title": "Ship Items", "choices": {"no_ships": 0, "whole_ships": 1, "whole_progressive": 3, "whole_mismatched": 2}, "kind": "choice", "default": 1}, "equip_ship": {"cls": "PhantomHourglassShipAutoEquip", "title": "Auto-Equip Ships", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "additional_metal_names": {"cls": "PhantomHourglassAdditionalMetalNames", "title": "Additional Metal Names", "choices": {"vanilla_only": 0, "additional_rare_metal": 1, "custom": 2, "custom_prefer_vanilla": 3}, "kind": "choice", "default": 0}, "chest_cutscene_skips": {"cls": "PhantomHourglassSkipChestCutscenes", "title": "Skip Chest Cutscenes", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 1}, "ut_smart_keys": {"cls": "PhantomHourglassUTSmartKeys", "title": "UT Smart Keys", "choices": {"false": 0, "true": 1}, "kind": "toggle", "default": 0}, "ut_events": {"cls": "PhantomHourglassUTEvents", "title": "UT Events", "choices": {"no_events": 0, "all_events": 1, "unique_events": 2}, "kind": "choice", "default": 1}, "ut_blocked_entrances_behaviour": {"cls": "PhantomHourglassUTBlockedEntrances", "title": "UT Blocked Entrances Behaviour", "choices": {"mark_on_check": 0, "mark_on_pass": 1, "unmark_when_opened": 2}, "kind": "choice", "default": 2}, "add_items_to_pool": {"cls": "PhantomHourglassAddItemsToPool", "title": "Add Items to Pool", "choices": {}, "kind": "set", "default": 0}, "remove_items_from_pool": {"cls": "PhantomHourglassRemoveItemsFromPool", "title": "Remove Items From Pool", "choices": {}, "kind": "set", "default": 0}, "remove_locations": {"cls": "PhantomHourglassRemoveLocations", "title": "Remove Locations", "choices": {}, "kind": "set", "default": 0}},
used: ["bellum_access", "boat_requires_sea_chart", "boss_keyrings", "boss_reward_pool", "dungeons_required", "fog_settings", "goal_requirements", "keysanity", "logic", "metal_hunt_required", "open_post_dungeons", "ph_heart_time", "ph_required", "ph_starting_time", "ph_time_increment", "ph_time_logic", "phantom_combat_difficulty", "randomize_beedle_membership", "randomize_boss_keys", "randomize_frogs", "randomize_harrow", "randomize_masked_beedle", "randomize_minigames", "randomize_pedestal_items", "randomize_triforce_crest", "shield_in_pool", "shop_hints", "shopsanity", "shuffle_bosses", "shuffle_caves", "shuffle_dungeon_entrances", "shuffle_ports", "skip_ocean_fights", "spirit_gem_packs", "ut_smart_keys", "zauz_required_metals"],
groups: {"Equipment": ["Sword (Progressive)", "Oshus' Sword", "Phantom Sword", "Shield", "Boomerang", "Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade", "Bow (Progressive)", "Bow", "Quiver Upgrade", "Grappling Hook", "Shovel", "Hammer"], "Swords": ["Sword (Progressive)", "Oshus' Sword", "Phantom Sword"], "Upgrades": ["Phantom Sword", "Bombs (Progressive)", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag Upgrade", "Bow (Progressive)", "Quiver Upgrade", "Spirit Upgrade", "Spirit of Power (Progressive)", "Power Upgrade", "Spirit of Wisdom (Progressive)", "Wisdom Upgrade", "Spirit of Courage (Progressive)", "Courage Upgrade", "Heart Container", "Phantom Hourglass", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Sand of Hours", "Swordsman's Scroll"], "Consumables": ["Shield"], "Tools": ["Boomerang", "Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade", "Bow (Progressive)", "Bow", "Quiver Upgrade", "Grappling Hook", "Shovel", "Hammer"], "Items Without Ammo": ["Boomerang", "Grappling Hook", "Shovel", "Hammer"], "Bombs": ["Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchu Bag", "Bombchu Bag Upgrade"], "Items With Ammo": ["Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade", "Bow (Progressive)", "Bow", "Quiver Upgrade"], "Bomb Bag": ["Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade"], "Bombchus": ["Bombchus (Progressive)"], "Bombchu Bag": ["Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade"], "Bows": ["Bow (Progressive)", "Bow", "Quiver Upgrade"], "Quiver": ["Bow (Progressive)", "Quiver Upgrade"], "Grapple": ["Grappling Hook"], "Spade": ["Shovel"], "Spirits": ["Spirit (Progressive)", "Spirit Upgrade", "Spirit of Power (Progressive)", "Spirit of Power", "Power Upgrade", "Spirit of Wisdom (Progressive)", "Spirit of Wisdom", "Wisdom Upgrade", "Spirit of Courage (Progressive)", "Spirit of Courage", "Courage Upgrade", "Spirit of Courage (White)"], "Spirit of Power": ["Spirit of Power (Progressive)", "Spirit of Power", "Power Upgrade"], "SoP": ["Spirit of Power (Progressive)", "Spirit of Power", "Power Upgrade"], "Spirit of Wisdom": ["Spirit of Wisdom (Progressive)", "Spirit of Wisdom", "Wisdom Upgrade"], "SoW": ["Spirit of Wisdom (Progressive)", "Spirit of Wisdom", "Wisdom Upgrade"], "Spirit of Courage": ["Spirit of Courage (Progressive)", "Spirit of Courage", "Courage Upgrade", "Spirit of Courage (White)"], "SoC": ["Spirit of Courage (Progressive)", "Spirit of Courage", "Courage Upgrade", "Spirit of Courage (White)"], "Technical Items": ["Spirit of Courage (White)", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Pre-Alpha Rupee (5000)", "Treasure", "Ship Part", "Potion", "Nothing!", "Rare Metal", "_UT_Glitched_Logic", "Small Key (Generic)", "Time-Based Reward"], "HC": ["Heart Container"], "Hearts": ["Heart Container"], "Time Logic": ["Heart Container", "Small Key (Temple of the Ocean King)", "Keyring (Temple of the Ocean King)"], "Sand Items": ["Heart Container", "Phantom Hourglass", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Sand of Hours"], "PH": ["Phantom Hourglass"], "Hourglass": ["Phantom Hourglass"], "Time": ["Phantom Hourglass", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Sand of Hours"], "Scrolls": ["Swordsman's Scroll"], "Ship Items": ["Cannon", "Salvage Arm", "Fishing Rod (Progressive)", "Fishing Rod", "Big Catch Lure", "Swordfish Shadows", "Cyclone Slate"], "Salvage": ["Salvage Arm"], "Fishing Items": ["Fishing Rod (Progressive)", "Fishing Rod", "Big Catch Lure", "Swordfish Shadows"], "Slate": ["Cyclone Slate"], "Tablet": ["Cyclone Slate"], "Sea Charts": ["SW Sea Chart", "NW Sea Chart", "SE Sea Chart", "NE Sea Chart"], "Spirit Gems": ["Power Gem", "Wisdom Gem", "Courage Gem", "Power Gem Pack", "Wisdom Gem Pack", "Courage Gem Pack"], "Single Spirit Gems": ["Power Gem", "Wisdom Gem", "Courage Gem"], "Power Gems": ["Power Gem", "Power Gem Pack"], "Wisdom Gems": ["Wisdom Gem", "Wisdom Gem Pack"], "Courage Gems": ["Courage Gem", "Courage Gem Pack"], "Spirit Gem Packs": ["Power Gem Pack", "Wisdom Gem Pack", "Courage Gem Pack"], "Rupees": ["Green Rupee (1)", "Blue Rupee (5)", "Red Rupee (20)", "Big Green Rupee (100)", "Big Red Rupee (200)", "Gold Rupee (300)", "Rupoor (-10)", "Big Rupoor (-50)", "Pre-Alpha Rupee (5000)"], "Small Rupees": ["Green Rupee (1)", "Blue Rupee (5)", "Red Rupee (20)"], "Green Rupee": ["Green Rupee (1)"], "Rupee Items": ["Green Rupee (1)", "Blue Rupee (5)", "Red Rupee (20)", "Big Green Rupee (100)", "Big Red Rupee (200)", "Gold Rupee (300)", "Rupoor (-10)", "Big Rupoor (-50)", "Pre-Alpha Rupee (5000)"], "Blue Rupee": ["Blue Rupee (5)"], "Red Rupee": ["Red Rupee (20)"], "Big Rupees": ["Big Green Rupee (100)", "Big Red Rupee (200)", "Gold Rupee (300)", "Pre-Alpha Rupee (5000)"], "Big Green Rupee": ["Big Green Rupee (100)"], "Big Red Rupee": ["Big Red Rupee (200)"], "Big Gold Rupee": ["Gold Rupee (300)"], "Gold Rupee": ["Gold Rupee (300)"], "Rupoors": ["Rupoor (-10)", "Big Rupoor (-50)"], "Rupoor": ["Rupoor (-10)"], "Big Rupoor": ["Big Rupoor (-50)"], "Potions": ["Red Potion", "Purple Potion", "Yellow Potion"], "Ammo Refills": ["Refill: Bombs", "Refill: Arrows", "Refill: Bombchus", "Salvage Repair Kit", "Refill: Health"], "Treasure Items": ["Treasure: Pink Coral", "Treasure: White Pearl Loop", "Treasure: Dark Pearl Loop", "Treasure: Zora Scale", "Treasure: Goron Amber", "Treasure: Ruto Crown", "Treasure: Helmaroc Plume", "Treasure: Regal Ring"], "Crests": ["Courage Crest", "Triforce Crest"], "Treasure Maps": ["Courage Crest"], "Map 0": ["Courage Crest"], "Map 1": ["Treasure Map #1 (Molida SW)"], "Map 2": ["Treasure Map #2 (Mercay NE)"], "Map 3": ["Treasure Map #3 (Gusts SW)"], "Map 4": ["Treasure Map #4 (Bannan SE)"], "Map 5": ["Treasure Map #5 (Molida N)"], "Map 6": ["Treasure Map #6 (Bannan W)"], "Map 7": ["Treasure Map #7 (Gusts E)"], "Map 8": ["Treasure Map #8 (Mercay SE)"], "Map 9": ["Treasure Map #9 (Cannon W)"], "Map 10": ["Treasure Map #10 (Gusts SE)"], "Map 11": ["Treasure Map #11 (Gusts N)"], "Map 12": ["Treasure Map #12 (Dee Ess N)"], "Map 13": ["Treasure Map #13 (Harrow E)"], "Map 14": ["Treasure Map #14 (Goron NW)"], "Map 15": ["Treasure Map #15 (Goron W)"], "Map 16": ["Treasure Map #16 (Goron NE)"], "Map 17": ["Treasure Map #17 (Frost S)"], "Map 18": ["Treasure Map #18 (Cannon S)"], "Map 19": ["Treasure Map #19 (Gusts NE)"], "Map 20": ["Treasure Map #20 (Bannan E)"], "Map 21": ["Treasure Map #21 (Molida NW)"], "Map 22": ["Treasure Map #22 (Harrow S)"], "Map 23": ["Treasure Map #23 (Frost NW)"], "Map 24": ["Treasure Map #24 (Ruins W)"], "Map 25": ["Treasure Map #25 (Dead E)"], "Map 26": ["Treasure Map #26 (Ruins SW)"], "Map 27": ["Treasure Map #27 (Maze E)"], "Map 28": ["Treasure Map #28 (Ruins NW)"], "Map 29": ["Treasure Map #29 (Maze W)"], "Map 30": ["Treasure Map #30 (Ruins S)"], "Map 31": ["Treasure Map #31 (Dead S)"], "Small Keys": ["Small Key (Mountain Passage)", "Small Key (Temple of the Ocean King)", "Small Key (Temple of Fire)", "Small Key (Temple of Wind)", "Small Key (Temple of Courage)", "Small Key (Temple of Ice)", "Small Key (Mutoh's Temple)"], "Mountain Passage Keys": ["Small Key (Mountain Passage)", "Keyring (Mountain Passage)"], "Small Key MP": ["Small Key (Mountain Passage)", "Keyring (Mountain Passage)"], "TotOK Keys": ["Small Key (Temple of the Ocean King)", "Keyring (Temple of the Ocean King)"], "Small Key TotOK": ["Small Key (Temple of the Ocean King)", "Keyring (Temple of the Ocean King)"], "Fire Temple Keys": ["Small Key (Temple of Fire)", "Boss Key (Temple of Fire)", "Keyring (Temple of Fire)"], "Small Key ToF": ["Small Key (Temple of Fire)", "Keyring (Temple of Fire)"], "Wind Temple Keys": ["Small Key (Temple of Wind)", "Boss Key (Temple of Wind)", "Keyring (Temple of Wind)"], "Small Key ToW": ["Small Key (Temple of Wind)", "Keyring (Temple of Wind)"], "Courage Temple Keys": ["Small Key (Temple of Courage)", "Boss Key (Temple of Courage)", "Keyring (Temple of Courage)"], "Small Key ToC": ["Small Key (Temple of Courage)", "Keyring (Temple of Courage)"], "Ice Temple Keys": ["Small Key (Temple of Ice)", "Boss Key (Temple of Ice)", "Keyring (Temple of Ice)"], "Small Key ToI": ["Small Key (Temple of Ice)", "Keyring (Temple of Ice)"], "Mutoh's Temple Keys": ["Small Key (Mutoh's Temple)", "Boss Key (Mutoh's Temple)", "Keyring (Mutoh's Temple)"], "Small Key MT": ["Small Key (Mutoh's Temple)", "Keyring (Mutoh's Temple)"], "Boss Keys": ["Boss Key (Temple of Fire)", "Boss Key (Temple of Wind)", "Boss Key (Temple of Courage)", "Boss Key (Goron Temple)", "Boss Key (Temple of Ice)", "Boss Key (Mutoh's Temple)"], "Big Keys": ["Boss Key (Temple of Fire)", "Boss Key (Temple of Wind)", "Boss Key (Temple of Courage)", "Boss Key (Goron Temple)", "Boss Key (Temple of Ice)", "Boss Key (Mutoh's Temple)"], "Boss Key ToF": ["Boss Key (Temple of Fire)"], "Boss Key ToW": ["Boss Key (Temple of Wind)"], "Boss Key ToC": ["Boss Key (Temple of Courage)"], "Goron Temple Keys": ["Boss Key (Goron Temple)"], "Boss Key GT": ["Boss Key (Goron Temple)"], "Boss Key ToI": ["Boss Key (Temple of Ice)"], "Boss Key MT": ["Boss Key (Mutoh's Temple)"], "Regular Crystal Items": ["Square Crystal (Temple of Courage)", "Triangle Crystal (Ghost Ship)", "Round Crystal (Ghost Ship)", "Round Crystal (Temple of the Ocean King)", "Triangle Crystal (Temple of the Ocean King)", "Square Crystal (Temple of the Ocean King)"], "Square Crystal Items": ["Square Crystal (Temple of Courage)", "Square Pedestal North (Temple of Courage)", "Square Pedestal South (Temple of Courage)", "Square Crystal (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)", "Square Crystals"], "Square Crystal ToC": ["Square Crystal (Temple of Courage)", "Square Pedestal North (Temple of Courage)", "Square Pedestal South (Temple of Courage)"], "toc_sq_n": ["Square Crystal (Temple of Courage)", "Square Pedestal North (Temple of Courage)", "Square Crystals"], "toc_sq_s": ["Square Crystal (Temple of Courage)", "Square Pedestal South (Temple of Courage)", "Square Crystals"], "Unique Crystal Items": ["Square Pedestal North (Temple of Courage)", "Square Pedestal South (Temple of Courage)", "Triangle Crystal (Ghost Ship)", "Round Crystal (Ghost Ship)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)"], "Triangle Crystal Items": ["Triangle Crystal (Ghost Ship)", "Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)", "Triangle Crystals"], "Triangle Crystal GS": ["Triangle Crystal (Ghost Ship)"], "gs_tri": ["Triangle Crystal (Ghost Ship)", "Triangle Crystals"], "Round Crystal Items": ["Round Crystal (Ghost Ship)", "Round Crystal (Temple of the Ocean King)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Round Crystals"], "Round Crystal GS": ["Round Crystal (Ghost Ship)"], "gs_round": ["Round Crystal (Ghost Ship)", "Round Crystals"], "Round Crystal TotOK": ["Round Crystal (Temple of the Ocean King)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)"], "totok_round_8": ["Round Crystal (Temple of the Ocean King)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Round Crystals"], "totok_round_9": ["Round Crystal (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Round Crystals"], "Global Crystal Items": ["Round Crystals", "Triangle Crystals", "Square Crystals"], "Triangle Crystal TotOK": ["Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)"], "totok_tri_8": ["Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Crystals"], "totok_tri_9": ["Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)", "Triangle Crystals"], "Square Crystal TotOK": ["Square Crystal (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)"], "totok_sq_w": ["Square Crystal (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Crystals"], "totok_sq_e": ["Square Crystal (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)", "Square Crystals"], "Force Gem Items": ["Force Gem (B3)", "Force Gem (B12)", "Force Gems"], "Unique Force Gems": ["Force Gem (B3)", "Force Gem (B12)"], "Global Pedestal Items": ["Force Gems"], "Collection Screen Keys": ["Sun Key", "Ghost Key", "King's Key", "Regal Necklace"], "Vanilla Metals": ["Crimzonine", "Azurine", "Aquanine"], "Metals": ["Additional Rare Metal"], "Custom Metals": ["Verdanine", "Lavendine", "Amberine", "Vermilline", "Burgundine", "Crystaline", "Carrotine", "Olivine", "Chartreusine", "Violetine", "Ceruline", "Fuchsianine", "Saffrine", "Sepianine", "Apricotine", "Scarletine", "Coraline", "Magentine", "Cyanine", "Mauvine", "Indigorine", "Junipine", "Viridine", "Limeinine", "Mintine", "Umberine", "Lilacine", "Saffronine"], "Trade Quest Items": ["Hero's New Clothes", "Kaleidoscope", "Guard Notebook", "Wood Heart", "Phantom Blade"], "Beedle Cards": ["Freebie Card", "Member's Card (Progressive)", "Complimentary Card", "Compliment Card"], "Letters": ["Jolene's Letter", "Prize Postcard"], "Beedle Points": ["Beedle Points (10)", "Beedle Points (20)", "Beedle Points (50)"], "Beedle Point Items": ["Beedle Points (10)", "Beedle Points (20)", "Beedle Points (50)"], "Golden Frog Glyphs": ["Golden Frog Glyph X", "Golden Frog Glyph Phi", "Golden Frog Glyph N", "Golden Frog Glyph Omega", "Golden Frog Glyph W", "Golden Frog Glyph Square"], "Ships": ["Ship: SS Linebeck", "Ship: Bright Ship", "Ship: Iron Ship", "Ship: Stone Ship", "Ship: Vintage Ship", "Ship: Demon Ship", "Ship: Tropical Ship", "Ship: Dignified Ship", "Ship: Golden Ship", "Ship: Mismatched", "Ship (Progressive)"], "Whole Ships": ["Ship: SS Linebeck", "Ship: Bright Ship", "Ship: Iron Ship", "Ship: Stone Ship", "Ship: Vintage Ship", "Ship: Demon Ship", "Ship: Tropical Ship", "Ship: Dignified Ship", "Ship: Golden Ship"], "Mismatched Ship": ["Ship: Mismatched"], "Progressive Ship": ["Ship (Progressive)"], "Fish": ["Fish: Skippyjack", "Fish: Toona", "Fish: Loovar", "Fish: Rusty Swordfish", "Fish: Legendary Neptoona", "Fish: Stowfish"], "Normal Fish": ["Fish: Skippyjack", "Fish: Toona", "Fish: Loovar", "Fish: Rusty Swordfish", "Fish: Legendary Neptoona"], "Map Warp Unlocks": ["Map Warp: Mercay", "Map Warp: Cannon", "Map Warp: Ember", "Map Warp: Molida", "Map Warp: Spirit", "Map Warp: Gust", "Map Warp: Bannan", "Map Warp: Uncharted", "Map Warp: Zauz", "Map Warp: Goron", "Map Warp: Frost", "Map Warp: Harrow", "Map Warp: Dee Ess", "Map Warp: Isle of the Dead", "Map Warp: Ruins", "Map Warp: Maze"], "Keyrings": ["Keyring (Temple of the Ocean King)", "Keyring (Temple of Fire)", "Keyring (Temple of Wind)", "Keyring (Temple of Courage)", "Keyring (Temple of Ice)", "Keyring (Mutoh's Temple)", "Keyring (Mountain Passage)"], "TotOK Keyring": ["Keyring (Temple of the Ocean King)"], "Fire Temple Keyring": ["Keyring (Temple of Fire)"], "Wind Temple Keyring": ["Keyring (Temple of Wind)"], "Courage Temple Keyring": ["Keyring (Temple of Courage)"], "Ice Temple Keyring": ["Keyring (Temple of Ice)"], "Mutoh's Temple Keyring": ["Keyring (Mutoh's Temple)"], "Mountain Passage Keyring": ["Keyring (Mountain Passage)"]},
items: {"Sword (Progressive)": ["Equipment", "Swords"], "Oshus' Sword": ["Equipment", "Swords"], "Phantom Sword": ["Equipment", "Swords", "Upgrades"], "Shield": ["Equipment", "Consumables"], "Boomerang": ["Equipment", "Tools", "Items Without Ammo"], "Bombs (Progressive)": ["Equipment", "Tools", "Bombs", "Items With Ammo", "Bomb Bag", "Upgrades"], "Bomb Bag": ["Equipment", "Tools", "Bombs", "Items With Ammo", "Bomb Bag"], "Bomb Bag Upgrade": ["Equipment", "Tools", "Bombs", "Items With Ammo", "Bomb Bag", "Upgrades"], "Bombchus (Progressive)": ["Equipment", "Tools", "Bombchus", "Items With Ammo", "Bombchu Bag", "Upgrades"], "Bombchu Bag": ["Equipment", "Tools", "Bombs", "Items With Ammo", "Bombchu Bag"], "Bombchu Bag Upgrade": ["Equipment", "Tools", "Bombs", "Items With Ammo", "Bombchu Bag", "Upgrades"], "Bow (Progressive)": ["Equipment", "Tools", "Bows", "Items With Ammo", "Quiver", "Upgrades"], "Bow": ["Equipment", "Tools", "Bows", "Items With Ammo"], "Quiver Upgrade": ["Equipment", "Tools", "Bows", "Items With Ammo", "Quiver", "Upgrades"], "Grappling Hook": ["Equipment", "Tools", "Grapple", "Items Without Ammo"], "Shovel": ["Equipment", "Tools", "Spade", "Items Without Ammo"], "Hammer": ["Equipment", "Tools", "Items Without Ammo"], "Spirit (Progressive)": ["Spirits"], "Spirit Upgrade": ["Spirits", "Upgrades"], "Spirit of Power (Progressive)": ["Spirit of Power", "Spirits", "SoP", "Upgrades"], "Spirit of Power": ["Spirit of Power", "Spirits", "SoP"], "Power Upgrade": ["Spirit of Power", "Spirits", "SoP", "Upgrades"], "Spirit of Wisdom (Progressive)": ["Spirit of Wisdom", "Spirits", "SoW", "Upgrades"], "Spirit of Wisdom": ["Spirit of Wisdom", "Spirits", "SoW"], "Wisdom Upgrade": ["Spirit of Wisdom", "Spirits", "SoW", "Upgrades"], "Spirit of Courage (Progressive)": ["Spirit of Courage", "Spirits", "SoC", "Upgrades"], "Spirit of Courage": ["Spirit of Courage", "Spirits", "SoC"], "Courage Upgrade": ["Spirit of Courage", "Spirits", "SoC", "Upgrades"], "Spirit of Courage (White)": ["Spirit of Courage", "Spirits", "SoC", "Technical Items"], "Heart Container": ["Upgrades", "HC", "Hearts", "Time Logic", "Sand Items"], "Phantom Hourglass": ["Upgrades", "PH", "Hourglass", "Time", "Sand Items"], "Sand of Hours (Boss)": ["Upgrades", "Time", "Technical Items", "Sand Items"], "Sand of Hours (Small)": ["Upgrades", "Time", "Technical Items", "Sand Items"], "Sand of Hours": ["Upgrades", "Time", "Sand Items"], "Swordsman's Scroll": ["Upgrades", "Scrolls"], "Cannon": ["Ship Items"], "Salvage Arm": ["Ship Items", "Salvage"], "Fishing Rod (Progressive)": ["Ship Items", "Fishing Items"], "Fishing Rod": ["Ship Items", "Fishing Items"], "Big Catch Lure": ["Ship Items", "Fishing Items"], "Swordfish Shadows": ["Ship Items", "Fishing Items"], "Cyclone Slate": ["Slate", "Ship Items", "Tablet"], "SW Sea Chart": ["Sea Charts"], "NW Sea Chart": ["Sea Charts"], "SE Sea Chart": ["Sea Charts"], "NE Sea Chart": ["Sea Charts"], "Power Gem": ["Spirit Gems", "Single Spirit Gems", "Power Gems"], "Wisdom Gem": ["Spirit Gems", "Single Spirit Gems", "Wisdom Gems"], "Courage Gem": ["Spirit Gems", "Single Spirit Gems", "Courage Gems"], "Power Gem Pack": ["Spirit Gems", "Spirit Gem Packs", "Power Gems"], "Wisdom Gem Pack": ["Spirit Gems", "Spirit Gem Packs", "Wisdom Gems"], "Courage Gem Pack": ["Spirit Gems", "Spirit Gem Packs", "Courage Gems"], "Green Rupee (1)": ["Rupees", "Small Rupees", "Green Rupee", "Rupee Items"], "Blue Rupee (5)": ["Rupees", "Small Rupees", "Blue Rupee", "Rupee Items"], "Red Rupee (20)": ["Rupees", "Small Rupees", "Red Rupee", "Rupee Items"], "Big Green Rupee (100)": ["Rupees", "Big Rupees", "Big Green Rupee", "Rupee Items"], "Big Red Rupee (200)": ["Rupees", "Big Rupees", "Big Red Rupee", "Rupee Items"], "Gold Rupee (300)": ["Rupees", "Big Rupees", "Big Gold Rupee", "Gold Rupee", "Rupee Items"], "Rupoor (-10)": ["Rupees", "Rupoors", "Rupoor", "Rupee Items"], "Big Rupoor (-50)": ["Rupees", "Rupoors", "Big Rupoor", "Rupee Items"], "Pre-Alpha Rupee (5000)": ["Rupees", "Big Rupees", "Technical Items", "Rupee Items"], "Treasure": ["Technical Items"], "Ship Part": ["Technical Items"], "Potion": ["Technical Items"], "Red Potion": ["Potions"], "Purple Potion": ["Potions"], "Yellow Potion": ["Potions"], "Nothing!": ["Technical Items"], "Refill: Bombs": ["Ammo Refills"], "Refill: Arrows": ["Ammo Refills"], "Refill: Bombchus": ["Ammo Refills"], "Salvage Repair Kit": ["Ammo Refills"], "Refill: Health": ["Ammo Refills"], "Treasure: Pink Coral": ["Treasure Items"], "Treasure: White Pearl Loop": ["Treasure Items"], "Treasure: Dark Pearl Loop": ["Treasure Items"], "Treasure: Zora Scale": ["Treasure Items"], "Treasure: Goron Amber": ["Treasure Items"], "Treasure: Ruto Crown": ["Treasure Items"], "Treasure: Helmaroc Plume": ["Treasure Items"], "Treasure: Regal Ring": ["Treasure Items"], "Courage Crest": ["Crests", "Treasure Maps", "Map 0"], "Treasure Map #1 (Molida SW)": ["Map 1"], "Treasure Map #2 (Mercay NE)": ["Map 2"], "Treasure Map #3 (Gusts SW)": ["Map 3"], "Treasure Map #4 (Bannan SE)": ["Map 4"], "Treasure Map #5 (Molida N)": ["Map 5"], "Treasure Map #6 (Bannan W)": ["Map 6"], "Treasure Map #7 (Gusts E)": ["Map 7"], "Treasure Map #8 (Mercay SE)": ["Map 8"], "Treasure Map #9 (Cannon W)": ["Map 9"], "Treasure Map #10 (Gusts SE)": ["Map 10"], "Treasure Map #11 (Gusts N)": ["Map 11"], "Treasure Map #12 (Dee Ess N)": ["Map 12"], "Treasure Map #13 (Harrow E)": ["Map 13"], "Treasure Map #14 (Goron NW)": ["Map 14"], "Treasure Map #15 (Goron W)": ["Map 15"], "Treasure Map #16 (Goron NE)": ["Map 16"], "Treasure Map #17 (Frost S)": ["Map 17"], "Treasure Map #18 (Cannon S)": ["Map 18"], "Treasure Map #19 (Gusts NE)": ["Map 19"], "Treasure Map #20 (Bannan E)": ["Map 20"], "Treasure Map #21 (Molida NW)": ["Map 21"], "Treasure Map #22 (Harrow S)": ["Map 22"], "Treasure Map #23 (Frost NW)": ["Map 23"], "Treasure Map #24 (Ruins W)": ["Map 24"], "Treasure Map #25 (Dead E)": ["Map 25"], "Treasure Map #26 (Ruins SW)": ["Map 26"], "Treasure Map #27 (Maze E)": ["Map 27"], "Treasure Map #28 (Ruins NW)": ["Map 28"], "Treasure Map #29 (Maze W)": ["Map 29"], "Treasure Map #30 (Ruins S)": ["Map 30"], "Treasure Map #31 (Dead S)": ["Map 31"], "Small Key (Mountain Passage)": ["Small Keys", "Mountain Passage Keys", "Small Key MP"], "Small Key (Temple of the Ocean King)": ["Small Keys", "TotOK Keys", "Small Key TotOK", "Time Logic"], "Small Key (Temple of Fire)": ["Small Keys", "Fire Temple Keys", "Small Key ToF"], "Small Key (Temple of Wind)": ["Small Keys", "Wind Temple Keys", "Small Key ToW"], "Small Key (Temple of Courage)": ["Small Keys", "Courage Temple Keys", "Small Key ToC"], "Small Key (Temple of Ice)": ["Small Keys", "Ice Temple Keys", "Small Key ToI"], "Small Key (Mutoh's Temple)": ["Small Keys", "Mutoh's Temple Keys", "Small Key MT"], "Boss Key (Temple of Fire)": ["Boss Keys", "Big Keys", "Fire Temple Keys", "Boss Key ToF"], "Boss Key (Temple of Wind)": ["Boss Keys", "Big Keys", "Wind Temple Keys", "Boss Key ToW"], "Boss Key (Temple of Courage)": ["Boss Keys", "Big Keys", "Courage Temple Keys", "Boss Key ToC"], "Boss Key (Goron Temple)": ["Boss Keys", "Big Keys", "Goron Temple Keys", "Boss Key GT"], "Boss Key (Temple of Ice)": ["Boss Keys", "Big Keys", "Ice Temple Keys", "Boss Key ToI"], "Boss Key (Mutoh's Temple)": ["Boss Keys", "Big Keys", "Mutoh's Temple Keys", "Boss Key MT"], "Square Crystal (Temple of Courage)": ["Regular Crystal Items", "Square Crystal Items", "Square Crystal ToC", "toc_sq_n", "toc_sq_s"], "Square Pedestal North (Temple of Courage)": ["Unique Crystal Items", "Square Crystal Items", "Square Crystal ToC", "toc_sq_n"], "Square Pedestal South (Temple of Courage)": ["Unique Crystal Items", "Square Crystal Items", "Square Crystal ToC", "toc_sq_s"], "Triangle Crystal (Ghost Ship)": ["Regular Crystal Items", "Unique Crystal Items", "Triangle Crystal Items", "Triangle Crystal GS", "gs_tri"], "Round Crystal (Ghost Ship)": ["Regular Crystal Items", "Unique Crystal Items", "Round Crystal Items", "Round Crystal GS", "gs_round"], "Round Crystal (Temple of the Ocean King)": ["Regular Crystal Items", "Round Crystal Items", "Round Crystal TotOK", "totok_round_8", "totok_round_9"], "Round Pedestal B8 (Temple of the Ocean King)": ["Unique Crystal Items", "Round Crystal Items", "Round Crystal TotOK", "totok_round_8"], "Round Pedestal B9 (Temple of the Ocean King)": ["Unique Crystal Items", "Round Crystal Items", "Round Crystal TotOK", "totok_round_8", "totok_round_9"], "Round Crystals": ["Global Crystal Items", "Round Crystal Items", "totok_round_8", "totok_round_9", "gs_round"], "Triangle Crystal (Temple of the Ocean King)": ["Regular Crystal Items", "Triangle Crystal Items", "Triangle Crystal TotOK", "totok_tri_8", "totok_tri_9"], "Triangle Pedestal B8 (Temple of the Ocean King)": ["Unique Crystal Items", "Triangle Crystal Items", "Triangle Crystal TotOK", "totok_tri_8"], "Triangle Pedestal B9 (Temple of the Ocean King)": ["Unique Crystal Items", "Triangle Crystal Items", "Triangle Crystal TotOK", "totok_tri_9"], "Triangle Crystals": ["Global Crystal Items", "Triangle Crystal Items", "totok_tri_8", "totok_tri_9", "gs_tri"], "Square Crystal (Temple of the Ocean King)": ["Regular Crystal Items", "Square Crystal Items", "Square Crystal TotOK", "totok_sq_w", "totok_sq_e"], "Square Pedestal West (Temple of the Ocean King)": ["Unique Crystal Items", "Square Crystal Items", "Square Crystal TotOK", "totok_sq_w"], "Square Pedestal Center (Temple of the Ocean King)": ["Unique Crystal Items", "Square Crystal Items", "Square Crystal TotOK", "totok_sq_e"], "Square Crystals": ["Global Crystal Items", "Square Crystal Items", "totok_sq_e", "totok_sq_w", "toc_sq_n", "toc_sq_s"], "Force Gem (B3)": ["Force Gem Items", "Unique Force Gems"], "Force Gem (B12)": ["Force Gem Items", "Unique Force Gems"], "Force Gems": ["Force Gem Items", "Global Pedestal Items"], "Triforce Crest": ["Crests"], "Sun Key": ["Collection Screen Keys"], "Ghost Key": ["Collection Screen Keys"], "King's Key": ["Collection Screen Keys"], "Regal Necklace": ["Collection Screen Keys"], "Crimzonine": ["Vanilla Metals"], "Azurine": ["Vanilla Metals"], "Aquanine": ["Vanilla Metals"], "Rare Metal": ["Technical Items"], "Additional Rare Metal": ["Metals"], "Verdanine": ["Custom Metals"], "Lavendine": ["Custom Metals"], "Amberine": ["Custom Metals"], "Vermilline": ["Custom Metals"], "Burgundine": ["Custom Metals"], "Crystaline": ["Custom Metals"], "Carrotine": ["Custom Metals"], "Olivine": ["Custom Metals"], "Chartreusine": ["Custom Metals"], "Violetine": ["Custom Metals"], "Ceruline": ["Custom Metals"], "Fuchsianine": ["Custom Metals"], "Saffrine": ["Custom Metals"], "Sepianine": ["Custom Metals"], "Apricotine": ["Custom Metals"], "Scarletine": ["Custom Metals"], "Coraline": ["Custom Metals"], "Magentine": ["Custom Metals"], "Cyanine": ["Custom Metals"], "Mauvine": ["Custom Metals"], "Indigorine": ["Custom Metals"], "Junipine": ["Custom Metals"], "Viridine": ["Custom Metals"], "Limeinine": ["Custom Metals"], "Mintine": ["Custom Metals"], "Umberine": ["Custom Metals"], "Lilacine": ["Custom Metals"], "Saffronine": ["Custom Metals"], "Hero's New Clothes": ["Trade Quest Items"], "Kaleidoscope": ["Trade Quest Items"], "Guard Notebook": ["Trade Quest Items"], "Wood Heart": ["Trade Quest Items"], "Phantom Blade": ["Trade Quest Items"], "Freebie Card": ["Beedle Cards"], "Member's Card (Progressive)": ["Beedle Cards"], "Complimentary Card": ["Beedle Cards"], "Compliment Card": ["Beedle Cards"], "Jolene's Letter": ["Letters"], "Prize Postcard": ["Letters"], "Beedle Points (10)": ["Beedle Points", "Beedle Point Items"], "Beedle Points (20)": ["Beedle Points", "Beedle Point Items"], "Beedle Points (50)": ["Beedle Points", "Beedle Point Items"], "Golden Frog Glyph X": ["Golden Frog Glyphs"], "Golden Frog Glyph Phi": ["Golden Frog Glyphs"], "Golden Frog Glyph N": ["Golden Frog Glyphs"], "Golden Frog Glyph Omega": ["Golden Frog Glyphs"], "Golden Frog Glyph W": ["Golden Frog Glyphs"], "Golden Frog Glyph Square": ["Golden Frog Glyphs"], "Ship: SS Linebeck": ["Ships", "Whole Ships"], "Ship: Bright Ship": ["Ships", "Whole Ships"], "Ship: Iron Ship": ["Ships", "Whole Ships"], "Ship: Stone Ship": ["Ships", "Whole Ships"], "Ship: Vintage Ship": ["Ships", "Whole Ships"], "Ship: Demon Ship": ["Ships", "Whole Ships"], "Ship: Tropical Ship": ["Ships", "Whole Ships"], "Ship: Dignified Ship": ["Ships", "Whole Ships"], "Ship: Golden Ship": ["Ships", "Whole Ships"], "Ship: Mismatched": ["Ships", "Mismatched Ship"], "Ship (Progressive)": ["Ships", "Progressive Ship"], "Fish: Skippyjack": ["Fish", "Normal Fish"], "Fish: Toona": ["Fish", "Normal Fish"], "Fish: Loovar": ["Fish", "Normal Fish"], "Fish: Rusty Swordfish": ["Fish", "Normal Fish"], "Fish: Legendary Neptoona": ["Fish", "Normal Fish"], "Fish: Stowfish": ["Fish"], "_UT_Glitched_Logic": ["Technical Items"], "Map Warp: Mercay": ["Map Warp Unlocks"], "Map Warp: Cannon": ["Map Warp Unlocks"], "Map Warp: Ember": ["Map Warp Unlocks"], "Map Warp: Molida": ["Map Warp Unlocks"], "Map Warp: Spirit": ["Map Warp Unlocks"], "Map Warp: Gust": ["Map Warp Unlocks"], "Map Warp: Bannan": ["Map Warp Unlocks"], "Map Warp: Uncharted": ["Map Warp Unlocks"], "Map Warp: Zauz": ["Map Warp Unlocks"], "Map Warp: Goron": ["Map Warp Unlocks"], "Map Warp: Frost": ["Map Warp Unlocks"], "Map Warp: Harrow": ["Map Warp Unlocks"], "Map Warp: Dee Ess": ["Map Warp Unlocks"], "Map Warp: Isle of the Dead": ["Map Warp Unlocks"], "Map Warp: Ruins": ["Map Warp Unlocks"], "Map Warp: Maze": ["Map Warp Unlocks"], "Small Key (Generic)": ["Technical Items"], "Keyring (Temple of the Ocean King)": ["Keyrings", "TotOK Keys", "Small Key TotOK", "TotOK Keyring", "Time Logic"], "Keyring (Temple of Fire)": ["Keyrings", "Fire Temple Keys", "Small Key ToF", "Fire Temple Keyring"], "Keyring (Temple of Wind)": ["Keyrings", "Wind Temple Keys", "Small Key ToW", "Wind Temple Keyring"], "Keyring (Temple of Courage)": ["Keyrings", "Courage Temple Keys", "Small Key ToC", "Courage Temple Keyring"], "Keyring (Temple of Ice)": ["Keyrings", "Ice Temple Keys", "Small Key ToI", "Ice Temple Keyring"], "Keyring (Mutoh's Temple)": ["Keyrings", "Mutoh's Temple Keys", "Small Key MT", "Mutoh's Temple Keyring"], "Keyring (Mountain Passage)": ["Keyrings", "Mountain Passage Keys", "Small Key MP", "Mountain Passage Keyring"], "Time-Based Reward": ["Technical Items"]},
itemValues: {"Oshus' Sword": 1, "Phantom Sword": 32, "Shield": 2, "Boomerang": 4, "Bomb Bag": 16, "Bombchu Bag": 128, "Bow": 32, "Grappling Hook": 64, "Shovel": 8, "Hammer": 1, "Spirit of Power": 32, "Spirit of Wisdom": 64, "Spirit of Courage": 16, "Spirit of Courage (White)": 32, "Heart Container": 4, "Phantom Hourglass": "Sand PH", "Sand of Hours (Boss)": "Sand", "Sand of Hours (Small)": "Sand", "Sand of Hours": "Sand", "Swordsman's Scroll": 32, "Cannon": 1, "Salvage Arm": 16, "Fishing Rod": 1, "Big Catch Lure": 128, "Swordfish Shadows": 16, "Cyclone Slate": 64, "SW Sea Chart": 2, "NW Sea Chart": 4, "SE Sea Chart": 8, "NE Sea Chart": 16, "Power Gem": 1, "Wisdom Gem": 1, "Courage Gem": 1, "Power Gem Pack": "pack_size", "Wisdom Gem Pack": "pack_size", "Courage Gem Pack": "pack_size", "Green Rupee (1)": 1, "Blue Rupee (5)": 5, "Red Rupee (20)": 20, "Big Green Rupee (100)": 100, "Big Red Rupee (200)": 200, "Gold Rupee (300)": 300, "Pre-Alpha Rupee (5000)": 5000, "Red Potion": 1, "Purple Potion": 2, "Yellow Potion": 3, "Refill: Bombs": 10, "Salvage Repair Kit": 32, "Refill: Health": "full_heal", "Courage Crest": 4, "Treasure Map #1 (Molida SW)": 128, "Treasure Map #2 (Mercay NE)": 16, "Treasure Map #3 (Gusts SW)": 32, "Treasure Map #4 (Bannan SE)": 128, "Treasure Map #5 (Molida N)": 64, "Treasure Map #6 (Bannan W)": 1, "Treasure Map #7 (Gusts E)": 8, "Treasure Map #8 (Mercay SE)": 8, "Treasure Map #9 (Cannon W)": 2, "Treasure Map #10 (Gusts SE)": 16, "Treasure Map #11 (Gusts N)": 2, "Treasure Map #12 (Dee Ess N)": 32, "Treasure Map #13 (Harrow E)": 4, "Treasure Map #14 (Goron NW)": 1, "Treasure Map #15 (Goron W)": 2, "Treasure Map #16 (Goron NE)": 16, "Treasure Map #17 (Frost S)": 64, "Treasure Map #18 (Cannon S)": 4, "Treasure Map #19 (Gusts NE)": 4, "Treasure Map #20 (Bannan E)": 64, "Treasure Map #21 (Molida NW)": 32, "Treasure Map #22 (Harrow S)": 8, "Treasure Map #23 (Frost NW)": 128, "Treasure Map #24 (Ruins W)": 32, "Treasure Map #25 (Dead E)": 4, "Treasure Map #26 (Ruins SW)": 2, "Treasure Map #27 (Maze E)": 8, "Treasure Map #28 (Ruins NW)": 1, "Treasure Map #29 (Maze W)": 16, "Treasure Map #30 (Ruins S)": 64, "Treasure Map #31 (Dead S)": 128, "Triforce Crest": 2, "Sun Key": 64, "Ghost Key": 8, "King's Key": 4, "Regal Necklace": 8, "Crimzonine": 64, "Azurine": 32, "Aquanine": 128, "Hero's New Clothes": 4, "Kaleidoscope": 8, "Guard Notebook": 16, "Wood Heart": 128, "Phantom Blade": 32, "Freebie Card": 64, "Complimentary Card": 32, "Compliment Card": 128, "Jolene's Letter": 32, "Prize Postcard": 8, "Beedle Points (10)": 10, "Beedle Points (20)": 20, "Beedle Points (50)": 50, "Golden Frog Glyph X": 128, "Golden Frog Glyph Phi": 1, "Golden Frog Glyph N": 2, "Golden Frog Glyph Omega": 4, "Golden Frog Glyph W": 8, "Golden Frog Glyph Square": 16, "Ship: Mismatched": 8, "Ship (Progressive)": 8, "Fish: Skippyjack": 1, "Fish: Toona": 1, "Fish: Loovar": 1, "Fish: Rusty Swordfish": 1, "Fish: Legendary Neptoona": 1, "Fish: Stowfish": 1, "Keyring (Temple of the Ocean King)": 7, "Keyring (Temple of Fire)": 3, "Keyring (Temple of Wind)": 1, "Keyring (Temple of Courage)": 3, "Keyring (Temple of Ice)": 3, "Keyring (Mutoh's Temple)": 2, "Keyring (Mountain Passage)": 3},
locations: {"Sword Cave Chest": "Sword Cave", "Mercay SW Clear Rocks": "Mercay SW", "Mercay SW Tree Dig": "Mercay SW Dig Spot", "Mercay SE Cucco Chest": "Mercay SE", "Mercay NE Bonk Tree": "Mercay NE", "Eye Bridge Cave Chest": "Eye Bridge Cave North", "Mercay SE Ledge Chest West": "Mercay SE Ledge", "Mercay SE Ledge Chest East": "Mercay SE Ledge", "TotOK Lobby Phantom Hourglass": "TotOK Lobby", "Long Bridge Cave Chest": "Long Bridge Cave Chest", "Mercay NE Freedle Island Chest": "Mercay NW Freedle Island", "Mercay NE Freedle Gift Item": "Mercay NW Freedle Gift", "Mercay SE Ojibe (Docks Guy) Item": "Mercay SE Ojibe", "Shipyard Chest": "Shipyard", "Oshus Spirit Gem": "Oshus Gem", "Oshus Phantom Sword": "Oshus Phantom Blade", "Mountain Passage 1F Entrance Chest": "Mountain Passage 1", "Mountain Passage 1F Side Chest": "Mountain Passage 2", "Mountain Passage 1F Key Drop": "Mountain Passage 2", "Mountain Passage 2F Rat Key": "Mountain Passage Rat", "Island Shop Power Gem": "Island Shop Power Gem", "Island Shop Quiver": "Island Shop Quiver", "Island Shop Bombchu Bag": "Island Shop Bombchu Bag", "Island Shop Heart Container": "Island Shop Heart Container", "Beedle Shop Bomb Bag": "Beedle Bomb Bag", "Beedle Shop Wisdom Gem": "Beedle Gem", "Masked Beedle Heart Container": "Masked Ship HC", "Masked Beedle Courage Gem": "Masked Ship Gem", "Beedle Membership Bronze": "Beedle Bronze Membership", "Beedle Membership Silver": "Beedle Silver Membership", "Beedle Membership Gold": "Beedle Gold Membership", "Beedle Membership Platinum": "Beedle Platinum Membership", "Beedle Membership VIP": "Beedle VIP Membership", "TotOK 1F Sea Chart Chest": "TotOK 1F Chart", "TotOK 1F Linebeck Key": "TotOK 1F", "TotOK 1F Empty Chest": "TotOK 1F Chest", "TotOK B1 Small Key": "TotOK B1 Key", "TotOK B1 Shoot Eye Chest": "TotOK B1 Bow", "TotOK B1 Phantom Chest": "TotOK B1 Phantom", "TotOK B2 Bombchu Chest": "TotOK B2 Chu", "TotOK B2 Phantom Chest": "TotOK B2 Phantom", "TotOK B2 Small Key": "TotOK B2 Key", "TotOK B3 Bow Chest": "TotOK B3 Bow", "TotOK B3 Phantom Chest": "TotOK B3 Phantom", "TotOK B3 NW Chest": "TotOK B3 NW Chest", "TotOK B3 SW Chest": "TotOK B3 SW Chest", "TotOK B3 SE Chest": "TotOK B3 SE Chest", "TotOK B3 Small Key": "TotOK B3 Key", "TotOK B3.5 Sea Chart Chest": "TotOK B3.5", "TotOK B4 Phantom Eye Chest": "TotOK B4 Eyes", "TotOK B4 Phantom Chest": "TotOK B4 Phantom", "TotOK B4 Small Key": "TotOK B4 Key", "TotOK B5 Alt Path Chest": "TotOK B5 Alt Path Chest", "TotOK B5 Chest": "TotOK B5 Chest", "TotOK B6 Phantom Chest": "TotOK B6 Phantom", "TotOK B6 Bow Chest": "TotOK B6 Bow", "TotOK B6 Courage Crest": "TotOK B6 Crest", "TotOK B7 North Chest": "TotOK B7 Crystal", "TotOK B7 Peg Chest": "TotOK B7 Switch", "TotOK B7 Phantom Chest": "TotOK B7 Phantom", "TotOK B8 2 Crystals Chest": "TotOK B8 2 Crystals Chest", "TotOK B8 Phantom Chest": "TotOK B8 Phantom", "TotOK B9 NW Chest": "TotOK B9 Corner Chest", "TotOK B9 Wizzrobe Chest": "TotOK B9 Wizzrobes", "TotOK B9 Square Crystal": "TotOK B9 Crystal", "TotOK B9 Phantom Chest": "TotOK B9 Phantom", "TotOK B9.5 Sea Chart Chest": "TotOK B10", "TotOK B10 Hammer Switch Chest": "TotOK B10 Hammer", "TotOK B10 Phantom Chest": "TotOK B10 Phantom", "TotOK B10 Phantom Eye Chest": "TotOK B10 Eyes", "TotOK B10 Small Key": "TotOK B10 Key", "TotOK B11 Phantom Eye Chest": "TotOK B11 Eyes", "TotOK B11 Phantom Chest": "TotOK B11 Phantom", "TotOK B12 NE Chest": "TotOK B12 NW Chest", "TotOK B12 NW Chest": "TotOK B12 NE Chest", "TotOK B12 Warp Phantom Force Gem": "TotOK B12 Gem", "TotOK B12 Hammer Chest": "TotOK B12 Hammer", "TotOK B12 Kill Everything Chest": "TotOK B12 Ghost", "TotOK B12 Phantom Chest": "TotOK B12 Phantom", "TotOK B13 Sea Chart Chest": "TotOK B13 Chest", "TotOK Flooded Chamber Left Chest": "TotOK B14 South", "TotOK Flooded Chamber Right Chest": "TotOK B14 South", "Ocean SW Salvage Courage Crest": "SW Ocean Crest Salvage", "Ocean SW Golden Frog X": "SW Ocean Frog X", "Ocean SW Golden Frog Phi": "SW Ocean Frog Phi", "Nyave Gift": "Nyave", "Cannon Island Bee Chest": "Cannon Island", "Cannon Island Bee Dig": "Cannon Island Dig", "Bomb Flower Cave Chest": "Bomb Flower Cave South", "Cannon Island Cliff Chest": "Cannon Bomb Garden", "Cannon Island SE Dig": "Cannon Bomb Garden Dig", "Cannon Island Bonk Tree": "Cannon Bomb Garden", "Cannon Island East Dig": "Cannon Bomb Garden Dig", "Eddo's Cannon": "Eddo's Cannon", "Eddo's Salvage Arm": "Eddo Salvage Arm", "Astrid's Basement Dig": "Astrid's Basement Dig", "Isle of Ember West Grapple Chest": "Ember Grapple", "Isle of Ember East Summit Dig": "Ember Outside Temple Dig", "Isle of Ember West Summit Chest": "Ember Summit West", "Astrid After Fire Temple Gift": "Astrid Post ToF", "Temple of Fire 1F Keese Chest": "ToF 1F Keese Arena", "Temple of Fire 1F Maze Chest": "ToF 1F Maze", "Temple of Fire 2F Boomerang Chest": "ToF 2F", "Temple of Fire 2F Fire Keese Chest": "ToF 2F South", "Temple of Fire 2F Rat Key": "ToF 2F South", "Temple of Fire 3F Key Drop": "ToF 3F Key Drop", "Temple of Fire 3F Boss Key Chest": "ToF 3F Boss Key", "Blaaz Heart Container": "Post Blaaz", "Blaaz Boss Reward": "Post Blaaz", "Potato's House Chest": "Potato's house", "Molida Island South Romanos Tree Dig": "Molida Dig", "Sun Lake Cave Wayfarer Hideaway Chest": "Sun Lake Cave Upper", "Sun Lake Cave Grapple Chest": "Sun Lake Cave Grapple", "Sun Lake Cave Geozard Dig": "Sun Lake Cave Geozard Dig", "Shovel Hideout Chest": "Shovel Hideout", "Shovel Hideout Dig": "Shovel Hideout Dig", "Molida Island North Cliff Chest": "Molida Cliff North", "Molida Island South Cucco Grapple Tree Dig": "Molida Cucco Dig", "Molida Island South Cucco Grapple Small Island Dig": "Molida Cucco Dig", "Sun Lake Cave North Drop Chest": "Sun Lake Cave North Drop", "Molida Island North Grapple Chest": "Molida North Grapple", "Archery Minigame 1700": "Archery Game", "Archery Minigame 2000": "Archery Game", "Temple of Courage 1F Bomb Alcove Chest": "ToC 1F Bomb Alcove", "Temple of Courage 1F Raised Platform Chest": "ToC 1F", "Temple of Courage 1F Map Room Chest East": "ToC 1F Map Room", "Temple of Courage 1F Map Room Chest West": "ToC 1F Map Room", "Temple of Courage 1F Pols Voice Key": "ToC 1F West", "Temple of Courage 2F Beamos Maze Chest": "ToC 2F Beamos Room", "Temple of Courage B1 Maze Chest": "ToC B1 Invisible Maze", "Temple of Courage B1 Bow Chest": "ToC B1 Invisible Maze", "Temple of Courage 2F Moving Platform Chest": "ToC 2F Moving Platform Room", "Temple of Courage 2F Spike Corridor Chest": "ToC 2F Spike Corridor", "Temple of Courage B1 Torch Room Secret Chest": "ToC B1 Torches Chest", "Temple of Courage 1F Pols Voice Key 2": "ToC 1F Pols NW", "Temple of Courage 2F Boss Key Chest": "ToC 2F Scribble Platform Chest", "Temple of Courage 3F Before Boss Chest": "ToC 3F Chest", "Crayk Boss Reward": "Post Crayk", "Crayk Sand of Hours": "Post Crayk", "Crayk Heart Container": "Post Crayk", "Spirit Island Outside Chest": "Spirit Island", "Spirit Island Gauntlet Chest": "Spirit Island Gauntlet", "Spirit Shrine Power Upgrade Level 1": "Spirit Power 1", "Spirit Shrine Power Upgrade Level 2": "Spirit Power 2", "Spirit Shrine Wisdom Upgrade Level 1": "Spirit Wisdom 1", "Spirit Shrine Wisdom Upgrade Level 2": "Spirit Wisdom 2", "Spirit Shrine Courage Upgrade Level 1": "Spirit Courage 1", "Spirit Shrine Courage Upgrade Level 2": "Spirit Courage 2", "Ocean NW Golden Frog N": "NW Ocean Frog N", "Prince of Red Lions Combat Reward": "PoRL Item", "Tiled Hideout Chest": "Tiled Hideout", "Miniblin Cave North Chest": "Miniblin Cave Damage", "Miniblin Cave South Chest": "Miniblin Cave", "Isle of Gust South NE Dig": "Gust South Cliffs Dig", "Isle of Gust South NW Chest": "Gust South NW Chest", "Isle of Gust North Dig": "Gust North Dig", "Isle of Gust North Sandworm Chest": "Gust North Sandworms", "Temple of Wind B1 SE Corner Chest": "ToW B1", "Temple of Wind B1 Ledge Chest": "ToW B1", "Temple of Wind B2 Chest": "ToW B2", "Temple of Wind B2 Bombable Wall Item": "ToW B2 Bombs", "Temple of Wind B1 Key Drop": "ToW B2 Dig", "Temple of Wind B2 Bomb Bag Chest": "ToW B2 Key", "Temple of Wind 1F Boss Key Chest": "ToW 1F NE", "Cyclok Sand of Hours": "Post Cyclok", "Cyclok Boss Reward": "Post Cyclok", "Cyclok Heart Container": "Post Cyclok", "Bannan Island West Grapple Chest": "Bannan West Grapple", "Bannan Island West Wayfarer Dig": "Bannan Dig", "Wayfarer's Gift": "Wayfarer's House", "Wayfarer Give Loovar": "Wayfarer Give Loovar", "Wayfarer Give Rusty Swordfish": "Wayfarer Give Rusty Swordfish", "Wayfarer Give Legendary Neptoona": "Wayfarer Give Legendary Neptoona", "Wayfarer Give Stowfish": "Wayfarer Give Stowfish", "Joanne Give Letter": "Joanne Give Letter", "Bannan Island East Grapple Chest East": "Bannan East Grapple", "Bannan Island East Grapple Chest West": "Bannan East Grapple", "Bannan Island East Grapple Dig": "Bannan East Grapple Dig", "Bannan Island East Cannon Game": "Bannan Cannon Game", "Wayfarer Trade Quest Chest": "Wayfarer Trade Quest", "Uncharted Island Eye Dig": "Uncharted Dig", "Descending Cave Grapple Chest": "Descending Cave Grapple", "Golden Chief Gift": "Golden Chief Cave", "Zauz's Island Cucco Chest": "Zauz's Island", "Zauz's Island Secret Dig": "Zauz Dig", "Zauz's House Triforce Crest": "Zauz's Crest", "Zauz's House Phantom Blade": "Zauz's Blade", "Ghost Ship B1 Entrance Chest": "Ghost Ship B1", "Ghost Ship B1 Second Sister Chest": "Ghost Ship B1 Barrel", "Ghost Ship B2 Third Sister Right Chest": "Ghost Ship B2 Chests", "Ghost Ship B2 Third Sister Left Chest": "Ghost Ship B2 Chests", "Ghost Ship B2 Spike Chest": "Ghost Ship B2 Chests", "Ghost Ship B3 Chest": "Ghost Ship B3", "Cubus Sisters Ghost Key": "Post Cubus Sisters", "Cubus Sisters Heart Container": "Post Cubus Sisters", "Ghost Ship Rescue Tetra": "Ghost Ship Tetra", "Ocean SE Golden Frog Omega": "SE Ocean Frogs", "Ocean SE Golden Frog W": "SE Ocean Frogs", "Ocean Miniblin Pirate Ambush Item": "Pirate Ambush", "Goron Island SW Yellow Chu Item": "Goron Chus", "Goron Island SW Grapple Chest": "Goron SW Grapple", "Goron Chief Goron Quiz": "Goron Quiz", "Goron Island NE Bombchu Switch Chest": "Goron NE Chu Chest", "Goron Island NW Dead End Chest": "Goron NW North Dead End", "Goron Island NE Spike Chest": "Goron NE Spike Chest", "Goron Chief Post Dungeon Item": "Goron Chief Post Dungeon", "Goron Temple 1F Switch Chest": "GT 1F Upper", "Goron Temple 1F Bow Chest": "GT 1F Bow", "Goron Temple B1 Bombchu Bag Chest": "GT B1", "Goron Temple B1 Kill Eyeslugs Chest": "GT B1", "Goron Temple B3 Kill Miblins Chest": "GT B3", "Goron Temple B2 Kill Eyeslugs Chest": "GT B2 Back Chest", "Goron Temple B2 Boss Key Chest": "GT B2 Back Chest", "Dongorongo Sand of Hours": "Post Dongorongo", "Dongorongo Heart Container": "Post Dongorongo", "Dongorongo Boss Reward": "Post Dongorongo", "Harrow Island Dig 1": "Harrow Minigame", "Harrow Island Dig 2": "Harrow Minigame", "Harrow Island Dig 3": "Harrow Minigame NE Chart", "Harrow Island Dig 4": "Harrow Minigame NE Chart", "Dee Ess Menu Button Dig": "Dee Ess Dig", "Dee Ess Blow in Microphone Chest": "Dee Ess Island", "Dee Ess Left Speakers Dig SSW": "Dee Ess Dig", "Dee Ess Right Speakers Dig SE": "Dee Ess Dig", "Dee Ess Left Speakers Dig West": "Dee Ess Dig", "Dee Ess Win Goron Game": "Dee Ess Goron Race", "Dee Ess Eye Brute Chest": "Dee Ess Eye Brutes", "Isle of Frost SW Nobodo Grapple Chest": "Frost SW Grapple", "Isle of Frost SW Chief's Sign Dig": "Frost SW Dig", "Isle of Frost NW Estate Sign Dig": "Frost NW Dig", "Isle of Frost NW Fofo's Sign Dig (SE)": "Frost NW Dig", "Isle of Frost NW Dobo's Sign Dig (SW)": "Frost NW Dig", "Isle of Frost NW Island Dig SW": "Frost NW Dig", "Isle of Frost NW Island Dig SE": "Frost NW Grapple Dig", "Isle of Frost SW Stand on Peg Gift": "Frost SW", "Isle of Frost SE South Ledge West Chest": "Frost SE Upper Chests", "Isle of Frost SE South Ledge East Chest": "Frost SE Upper Chests", "Isle of Frost SE Corner Chest": "Frost SE Upper Chests", "Isle of Frost SE East Ledge Chest": "Frost SE East Ledge", "Temple of Ice 3F Corner Chest": "ToI 3F", "Temple of Ice 3F Switch State Chest": "ToI 3F Switch State", "Temple of Ice 3F Key Drop": "ToI 3F Boomerang Key", "Temple of Ice 2F Grappling Hook Chest": "ToI 2F Post Arena", "Temple of Ice B1 Entrance Chest": "ToI B1 South", "Temple of Ice B1 SE Chest": "ToI B1 Right", "Temple of Ice B1 Locked Room Chest": "ToI B1 Switch Room", "Temple of Ice B2 Bow Bounce Chest": "ToI B2 Bow", "Temple of Ice B2 Fight Chest": "ToI B2 East Arena", "Temple of Ice B2 Boss Key Chest": "ToI B2 BK Chest", "Gleeok Sand of Hours": "Post Gleeok", "Gleeok Heart Container": "Post Gleeok", "Gleeok Boss Reward": "Post Gleeok", "Ocean NE Golden Frog Square": "NE Ocean Frog", "Rupoor Cave 1": "Rupoor Cave", "Rupoor Cave 4": "Rupoor Cave", "Rupoor Cave 2": "Rupoor Cave", "Rupoor Cave 3": "Rupoor Cave", "Stone Treasure Cave Chest": "Stone Treasure Cave", "Isle of the Dead Face Chest": "IotD Face", "Isle of the Dead Crown Chest": "IotD Crown", "Isle of Ruins NW Like-Like Dig": "Ruins NW Dig", "Isle of Ruins NW Like-Like Dig Shield": "Ruins NW Dig", "Isle of Ruins NW Upper Bonk Tree": "Ruins NW Across Bridge", "Doylan's Gift": "Doylan's Chamber", "Grassy Treasure Cave Chest": "Grassy Treasure Cave", "Isle of Ruins NW Lower Maze Chest": "Ruins NW Maze Lower Chest", "Isle of Ruins NE Dodge Boulders Chest": "Ruins NE Lower", "Isle of Ruins NE Secret Alcove Chest": "Ruins NE Secret Chest", "Isle of Ruins NE Outside Pyramid Chest": "Ruins NE Behind Pyramids", "Isle of Ruins NE Behind Temple Chest": "Ruins NE Behind Pyramids", "Isle of Ruins NW Lower Water Bonk Tree": "Ruins NW Port Cliff Tree", "Mutoh's Temple 2F Like-Like Maze Chest": "MT Landing", "Mutoh's Temple 3F Hammer Chest": "MT Landing", "Mutoh's Temple B2 Spike Roller Chest": "MT Hammer", "Mutoh's Temple B2 Ledge Chest": "MT Hammer", "Mutoh's Temple B1 Lower Water Chest": "MT Lower Water", "Mutoh's Temple B1 Push Boulder Chest": "MT Lower Water", "Mutoh's Temple B1 Boss Key Chest": "MT BK Chest", "Eox Sand of Hours": "Post Eox", "Eox Heart Container": "Post Eox", "Eox Boss Reward": "Post Eox", "Maze Island Bombable Wall Chest": "Maze Island Bomb Chest", "Maze Island SE Dig": "Maze Island Dig", "Maze Island NE Dig": "Maze Island Dig", "Maze Island NW Dig": "Maze Island Dig", "Maze Island Beginner": "Maze Island Minigame", "Maze Island Normal": "Maze Island Minigame Normal", "Maze Island Expert": "Maze Island Minigame Expert", "Maze Island Bonus Reward": "Maze Island Minigame Expert", "Man Of Smiles' Item 1": "NE Ocean Combat", "Man Of Smiles' Item 2": "NE Ocean Combat", "Man of Smiles' Prize Postcard": "NE Ocean Combat", "Prince of Red Lions Trade Quest Item": "PoRL Trade", "Nyave Trade Quest Item": "Nyave Trade", "Hoiger Howgendoogen Trade Quest Item": "SE Ocean Trade", "Fishing Catch Skippyjack": "Fishing", "Fishing Catch Toona": "Fishing", "Fishing Catch Loovar": "Fishing", "Fishing Catch Rusty Swordfish": "Fishing Rusty Swordfish", "Fishing Catch Legendary Neptoona": "Fishing Shadows", "Fishing Catch Stowfish": "Fishing Stowfish", "Ocean SW Salvage #1 Molida SW": "Salvage 1", "Ocean SW Salvage #2 Mercay NE": "Salvage 2", "Ocean NW Salvage #3 Gusts SW": "Salvage 3", "Ocean NW Salvage #4 Bannan SE": "Salvage 4", "Ocean SW Salvage #5 Molida N": "Salvage 5", "Ocean NW Salvage #6 Bannan W": "Salvage 6", "Ocean NW Salvage #7 Gusts E": "Salvage 7", "Ocean SW Salvage #8 Mercay SE": "Salvage 8", "Ocean SW Salvage #9 Cannon W": "Salvage 9", "Ocean NW Salvage #10 Gusts SE": "Salvage 10", "Ocean NW Salvage #11 Gusts N": "Salvage 11", "Ocean SE Salvage #12 Dee Ess N": "Salvage 12", "Ocean SE Salvage #13 Harrow E": "Salvage 13", "Ocean SE Salvage #14 Goron NW": "Salvage 14", "Ocean SE Salvage #15 Goron W": "Salvage 15", "Ocean SE Salvage #16 Goron NE": "Salvage 16", "Ocean SE Salvage #17 Frost S": "Salvage 17", "Ocean SW Salvage #18 Cannon S": "Salvage 18", "Ocean NW Salvage #19 Gusts NE": "Salvage 19", "Ocean NW Salvage #20 Bannan E": "Salvage 20", "Ocean SW Salvage #21 Molida NW": "Salvage 21", "Ocean SE Salvage #22 Harrow S": "Salvage 22", "Ocean SE Salvage #23 Frost NW": "Salvage 23", "Ocean NE Salvage #24 Ruins W": "Salvage 24", "Ocean NE Salvage #25 Dead E": "Salvage 25", "Ocean NE Salvage #26 Ruins SW": "Salvage 26", "Ocean NE Salvage #27 Maze E": "Salvage 27", "Ocean NE Salvage #28 Ruins NW": "Salvage 28", "Ocean NE Salvage #29 Maze W": "Salvage 29", "Ocean NE Salvage #30 Ruins S": "Salvage 30", "Ocean NE Salvage #31 Dead S": "Salvage 31", "Mercay Shop Bomb Refill": "Mercay Shop Bombs", "Mercay Shop Red Potion": "Mercay Shop Buy", "Mercay Shop Purple Potion": "Mercay Shop Shield", "Mercay Shop Treasure": "Mercay Shop Buy", "Mercay Shop Shield": "Mercay Shop Buy", "Molida Shop Bomb Refill": "Molida Shop Bombs", "Molida Shop Red Potion": "Molida Shop Buy", "Molida Shop Purple Potion": "Molida Shop Shield", "Molida Shop Shield": "Molida Shop Buy", "Molida Shop Arrow Refill": "Molida Shop Arrows", "Goron Shop Arrow Refill": "Goron Shop Arrows", "Goron Shop Bombchu Refill": "Goron Shop Chus", "Goron Shop Yellow Potion": "Goron Shop Buy", "Goron Shop Purple Potion": "Goron Shop Shield", "Goron Shop Shield": "Goron Shop Buy", "Beedle Shop Red Potion": "Beedle Shop", "Beedle Shop Bottom Ship Part": "Beedle Shop", "Beedle Shop Treasure": "Beedle Shop", "Beedle Shop Top Ship Part": "Beedle Bomb Bag", "Beedle Shop Purple Potion": "Beedle Shop", "Masked Beedle Red Potion": "Beedle Shop", "Masked Beedle Yellow Potion": "Beedle Shop", "Masked Beedle Top Ship Part": "Beedle Shop", "Masked Beedle Bottom Ship Part": "Beedle Shop", "Masked Beedle Treasure": "Beedle Shop", "Sun Lake Cave OOB Sun Key Chest": "Sun Lake Cave Upper"},
vanilla: {"TotOK B3 NW Chest": "Force Gem (B3)", "TotOK B3 SW Chest": "Force Gem (B3)", "TotOK B3 SE Chest": "Force Gem (B3)", "TotOK B7 North Chest": "Round Crystal (Temple of the Ocean King)", "TotOK B9 NW Chest": "Triangle Crystal (Temple of the Ocean King)", "TotOK B9 Square Crystal": "Square Crystal (Temple of the Ocean King)", "TotOK B12 NE Chest": "Force Gem (B12)", "TotOK B12 NW Chest": "Force Gem (B12)", "TotOK B12 Warp Phantom Force Gem": "Force Gem (B12)", "Temple of Fire 3F Boss Key Chest": "Boss Key (Temple of Fire)", "Temple of Courage 2F Beamos Maze Chest": "Square Crystal (Temple of Courage)", "Temple of Courage 2F Boss Key Chest": "Boss Key (Temple of Courage)", "Temple of Wind 1F Boss Key Chest": "Boss Key (Temple of Wind)", "Ghost Ship B1 Second Sister Chest": "Triangle Crystal (Ghost Ship)", "Ghost Ship B2 Spike Chest": "Round Crystal (Ghost Ship)", "Goron Temple B2 Boss Key Chest": "Boss Key (Goron Temple)", "Temple of Ice B2 Boss Key Chest": "Boss Key (Temple of Ice)", "Mutoh's Temple B1 Boss Key Chest": "Boss Key (Mutoh's Temple)"},
entrances: {},
consts: {"BOSS_LOCATION_TO_DUNGEON": {"TotOK B13 Sea Chart Chest": "Temple of the Ocean King", "Blaaz Boss Reward": "Temple of Fire", "Cyclok Boss Reward": "Temple of Wind", "Crayk Boss Reward": "Temple of Courage", "Dongorongo Boss Reward": "Goron Temple", "Gleeok Boss Reward": "Temple of Ice", "Eox Boss Reward": "Mutoh's Temple", "Ghost Ship Rescue Tetra": "Ghost Ship", "Cubus Sisters Ghost Key": "Ghost Ship"}, "TREASURE_PRICES": {"Treasure: Pink Coral": [1500, 50, 150, 50, 150, 150, 1500, 50, 50, 1500, 50], "Treasure: White Pearl Loop": [800, 50, 50, 150, 50, 150, 50, 50, 1500, 800, 50], "Treasure: Dark Pearl Loop": [150, 50, 50, 800, 800, 50, 800, 800, 50, 150, 50], "Treasure: Zora Scale": [150, 150, 1500, 150, 150, 800, 800, 50, 50, 50, 50], "Treasure: Goron Amber": [50, 150, 800, 800, 150, 50, 50, 800, 800, 50, 50], "Treasure: Ruto Crown": [50, 1500, 50, 150, 50, 800, 50, 1500, 50, 50, 50], "Treasure: Helmaroc Plume": [50, 800, 150, 50, 800, 150, 50, 50, 800, 50, 50], "Treasure: Regal Ring": [1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 50]}},
build(P, world) {
  const ITEM_GROUPS = {"Equipment": ["Sword (Progressive)", "Oshus' Sword", "Phantom Sword", "Shield", "Boomerang", "Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade", "Bow (Progressive)", "Bow", "Quiver Upgrade", "Grappling Hook", "Shovel", "Hammer"], "Swords": ["Sword (Progressive)", "Oshus' Sword", "Phantom Sword"], "Upgrades": ["Phantom Sword", "Bombs (Progressive)", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag Upgrade", "Bow (Progressive)", "Quiver Upgrade", "Spirit Upgrade", "Spirit of Power (Progressive)", "Power Upgrade", "Spirit of Wisdom (Progressive)", "Wisdom Upgrade", "Spirit of Courage (Progressive)", "Courage Upgrade", "Heart Container", "Phantom Hourglass", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Sand of Hours", "Swordsman's Scroll"], "Consumables": ["Shield"], "Tools": ["Boomerang", "Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade", "Bow (Progressive)", "Bow", "Quiver Upgrade", "Grappling Hook", "Shovel", "Hammer"], "Items Without Ammo": ["Boomerang", "Grappling Hook", "Shovel", "Hammer"], "Bombs": ["Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchu Bag", "Bombchu Bag Upgrade"], "Items With Ammo": ["Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade", "Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade", "Bow (Progressive)", "Bow", "Quiver Upgrade"], "Bomb Bag": ["Bombs (Progressive)", "Bomb Bag", "Bomb Bag Upgrade"], "Bombchus": ["Bombchus (Progressive)"], "Bombchu Bag": ["Bombchus (Progressive)", "Bombchu Bag", "Bombchu Bag Upgrade"], "Bows": ["Bow (Progressive)", "Bow", "Quiver Upgrade"], "Quiver": ["Bow (Progressive)", "Quiver Upgrade"], "Grapple": ["Grappling Hook"], "Spade": ["Shovel"], "Spirits": ["Spirit (Progressive)", "Spirit Upgrade", "Spirit of Power (Progressive)", "Spirit of Power", "Power Upgrade", "Spirit of Wisdom (Progressive)", "Spirit of Wisdom", "Wisdom Upgrade", "Spirit of Courage (Progressive)", "Spirit of Courage", "Courage Upgrade", "Spirit of Courage (White)"], "Spirit of Power": ["Spirit of Power (Progressive)", "Spirit of Power", "Power Upgrade"], "SoP": ["Spirit of Power (Progressive)", "Spirit of Power", "Power Upgrade"], "Spirit of Wisdom": ["Spirit of Wisdom (Progressive)", "Spirit of Wisdom", "Wisdom Upgrade"], "SoW": ["Spirit of Wisdom (Progressive)", "Spirit of Wisdom", "Wisdom Upgrade"], "Spirit of Courage": ["Spirit of Courage (Progressive)", "Spirit of Courage", "Courage Upgrade", "Spirit of Courage (White)"], "SoC": ["Spirit of Courage (Progressive)", "Spirit of Courage", "Courage Upgrade", "Spirit of Courage (White)"], "Technical Items": ["Spirit of Courage (White)", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Pre-Alpha Rupee (5000)", "Treasure", "Ship Part", "Potion", "Nothing!", "Rare Metal", "_UT_Glitched_Logic", "Small Key (Generic)", "Time-Based Reward"], "HC": ["Heart Container"], "Hearts": ["Heart Container"], "Time Logic": ["Heart Container", "Small Key (Temple of the Ocean King)", "Keyring (Temple of the Ocean King)"], "Sand Items": ["Heart Container", "Phantom Hourglass", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Sand of Hours"], "PH": ["Phantom Hourglass"], "Hourglass": ["Phantom Hourglass"], "Time": ["Phantom Hourglass", "Sand of Hours (Boss)", "Sand of Hours (Small)", "Sand of Hours"], "Scrolls": ["Swordsman's Scroll"], "Ship Items": ["Cannon", "Salvage Arm", "Fishing Rod (Progressive)", "Fishing Rod", "Big Catch Lure", "Swordfish Shadows", "Cyclone Slate"], "Salvage": ["Salvage Arm"], "Fishing Items": ["Fishing Rod (Progressive)", "Fishing Rod", "Big Catch Lure", "Swordfish Shadows"], "Slate": ["Cyclone Slate"], "Tablet": ["Cyclone Slate"], "Sea Charts": ["SW Sea Chart", "NW Sea Chart", "SE Sea Chart", "NE Sea Chart"], "Spirit Gems": ["Power Gem", "Wisdom Gem", "Courage Gem", "Power Gem Pack", "Wisdom Gem Pack", "Courage Gem Pack"], "Single Spirit Gems": ["Power Gem", "Wisdom Gem", "Courage Gem"], "Power Gems": ["Power Gem", "Power Gem Pack"], "Wisdom Gems": ["Wisdom Gem", "Wisdom Gem Pack"], "Courage Gems": ["Courage Gem", "Courage Gem Pack"], "Spirit Gem Packs": ["Power Gem Pack", "Wisdom Gem Pack", "Courage Gem Pack"], "Rupees": ["Green Rupee (1)", "Blue Rupee (5)", "Red Rupee (20)", "Big Green Rupee (100)", "Big Red Rupee (200)", "Gold Rupee (300)", "Rupoor (-10)", "Big Rupoor (-50)", "Pre-Alpha Rupee (5000)"], "Small Rupees": ["Green Rupee (1)", "Blue Rupee (5)", "Red Rupee (20)"], "Green Rupee": ["Green Rupee (1)"], "Rupee Items": ["Green Rupee (1)", "Blue Rupee (5)", "Red Rupee (20)", "Big Green Rupee (100)", "Big Red Rupee (200)", "Gold Rupee (300)", "Rupoor (-10)", "Big Rupoor (-50)", "Pre-Alpha Rupee (5000)"], "Blue Rupee": ["Blue Rupee (5)"], "Red Rupee": ["Red Rupee (20)"], "Big Rupees": ["Big Green Rupee (100)", "Big Red Rupee (200)", "Gold Rupee (300)", "Pre-Alpha Rupee (5000)"], "Big Green Rupee": ["Big Green Rupee (100)"], "Big Red Rupee": ["Big Red Rupee (200)"], "Big Gold Rupee": ["Gold Rupee (300)"], "Gold Rupee": ["Gold Rupee (300)"], "Rupoors": ["Rupoor (-10)", "Big Rupoor (-50)"], "Rupoor": ["Rupoor (-10)"], "Big Rupoor": ["Big Rupoor (-50)"], "Potions": ["Red Potion", "Purple Potion", "Yellow Potion"], "Ammo Refills": ["Refill: Bombs", "Refill: Arrows", "Refill: Bombchus", "Salvage Repair Kit", "Refill: Health"], "Treasure Items": ["Treasure: Pink Coral", "Treasure: White Pearl Loop", "Treasure: Dark Pearl Loop", "Treasure: Zora Scale", "Treasure: Goron Amber", "Treasure: Ruto Crown", "Treasure: Helmaroc Plume", "Treasure: Regal Ring"], "Crests": ["Courage Crest", "Triforce Crest"], "Treasure Maps": ["Courage Crest"], "Map 0": ["Courage Crest"], "Map 1": ["Treasure Map #1 (Molida SW)"], "Map 2": ["Treasure Map #2 (Mercay NE)"], "Map 3": ["Treasure Map #3 (Gusts SW)"], "Map 4": ["Treasure Map #4 (Bannan SE)"], "Map 5": ["Treasure Map #5 (Molida N)"], "Map 6": ["Treasure Map #6 (Bannan W)"], "Map 7": ["Treasure Map #7 (Gusts E)"], "Map 8": ["Treasure Map #8 (Mercay SE)"], "Map 9": ["Treasure Map #9 (Cannon W)"], "Map 10": ["Treasure Map #10 (Gusts SE)"], "Map 11": ["Treasure Map #11 (Gusts N)"], "Map 12": ["Treasure Map #12 (Dee Ess N)"], "Map 13": ["Treasure Map #13 (Harrow E)"], "Map 14": ["Treasure Map #14 (Goron NW)"], "Map 15": ["Treasure Map #15 (Goron W)"], "Map 16": ["Treasure Map #16 (Goron NE)"], "Map 17": ["Treasure Map #17 (Frost S)"], "Map 18": ["Treasure Map #18 (Cannon S)"], "Map 19": ["Treasure Map #19 (Gusts NE)"], "Map 20": ["Treasure Map #20 (Bannan E)"], "Map 21": ["Treasure Map #21 (Molida NW)"], "Map 22": ["Treasure Map #22 (Harrow S)"], "Map 23": ["Treasure Map #23 (Frost NW)"], "Map 24": ["Treasure Map #24 (Ruins W)"], "Map 25": ["Treasure Map #25 (Dead E)"], "Map 26": ["Treasure Map #26 (Ruins SW)"], "Map 27": ["Treasure Map #27 (Maze E)"], "Map 28": ["Treasure Map #28 (Ruins NW)"], "Map 29": ["Treasure Map #29 (Maze W)"], "Map 30": ["Treasure Map #30 (Ruins S)"], "Map 31": ["Treasure Map #31 (Dead S)"], "Small Keys": ["Small Key (Mountain Passage)", "Small Key (Temple of the Ocean King)", "Small Key (Temple of Fire)", "Small Key (Temple of Wind)", "Small Key (Temple of Courage)", "Small Key (Temple of Ice)", "Small Key (Mutoh's Temple)"], "Mountain Passage Keys": ["Small Key (Mountain Passage)", "Keyring (Mountain Passage)"], "Small Key MP": ["Small Key (Mountain Passage)", "Keyring (Mountain Passage)"], "TotOK Keys": ["Small Key (Temple of the Ocean King)", "Keyring (Temple of the Ocean King)"], "Small Key TotOK": ["Small Key (Temple of the Ocean King)", "Keyring (Temple of the Ocean King)"], "Fire Temple Keys": ["Small Key (Temple of Fire)", "Boss Key (Temple of Fire)", "Keyring (Temple of Fire)"], "Small Key ToF": ["Small Key (Temple of Fire)", "Keyring (Temple of Fire)"], "Wind Temple Keys": ["Small Key (Temple of Wind)", "Boss Key (Temple of Wind)", "Keyring (Temple of Wind)"], "Small Key ToW": ["Small Key (Temple of Wind)", "Keyring (Temple of Wind)"], "Courage Temple Keys": ["Small Key (Temple of Courage)", "Boss Key (Temple of Courage)", "Keyring (Temple of Courage)"], "Small Key ToC": ["Small Key (Temple of Courage)", "Keyring (Temple of Courage)"], "Ice Temple Keys": ["Small Key (Temple of Ice)", "Boss Key (Temple of Ice)", "Keyring (Temple of Ice)"], "Small Key ToI": ["Small Key (Temple of Ice)", "Keyring (Temple of Ice)"], "Mutoh's Temple Keys": ["Small Key (Mutoh's Temple)", "Boss Key (Mutoh's Temple)", "Keyring (Mutoh's Temple)"], "Small Key MT": ["Small Key (Mutoh's Temple)", "Keyring (Mutoh's Temple)"], "Boss Keys": ["Boss Key (Temple of Fire)", "Boss Key (Temple of Wind)", "Boss Key (Temple of Courage)", "Boss Key (Goron Temple)", "Boss Key (Temple of Ice)", "Boss Key (Mutoh's Temple)"], "Big Keys": ["Boss Key (Temple of Fire)", "Boss Key (Temple of Wind)", "Boss Key (Temple of Courage)", "Boss Key (Goron Temple)", "Boss Key (Temple of Ice)", "Boss Key (Mutoh's Temple)"], "Boss Key ToF": ["Boss Key (Temple of Fire)"], "Boss Key ToW": ["Boss Key (Temple of Wind)"], "Boss Key ToC": ["Boss Key (Temple of Courage)"], "Goron Temple Keys": ["Boss Key (Goron Temple)"], "Boss Key GT": ["Boss Key (Goron Temple)"], "Boss Key ToI": ["Boss Key (Temple of Ice)"], "Boss Key MT": ["Boss Key (Mutoh's Temple)"], "Regular Crystal Items": ["Square Crystal (Temple of Courage)", "Triangle Crystal (Ghost Ship)", "Round Crystal (Ghost Ship)", "Round Crystal (Temple of the Ocean King)", "Triangle Crystal (Temple of the Ocean King)", "Square Crystal (Temple of the Ocean King)"], "Square Crystal Items": ["Square Crystal (Temple of Courage)", "Square Pedestal North (Temple of Courage)", "Square Pedestal South (Temple of Courage)", "Square Crystal (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)", "Square Crystals"], "Square Crystal ToC": ["Square Crystal (Temple of Courage)", "Square Pedestal North (Temple of Courage)", "Square Pedestal South (Temple of Courage)"], "toc_sq_n": ["Square Crystal (Temple of Courage)", "Square Pedestal North (Temple of Courage)", "Square Crystals"], "toc_sq_s": ["Square Crystal (Temple of Courage)", "Square Pedestal South (Temple of Courage)", "Square Crystals"], "Unique Crystal Items": ["Square Pedestal North (Temple of Courage)", "Square Pedestal South (Temple of Courage)", "Triangle Crystal (Ghost Ship)", "Round Crystal (Ghost Ship)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)"], "Triangle Crystal Items": ["Triangle Crystal (Ghost Ship)", "Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)", "Triangle Crystals"], "Triangle Crystal GS": ["Triangle Crystal (Ghost Ship)"], "gs_tri": ["Triangle Crystal (Ghost Ship)", "Triangle Crystals"], "Round Crystal Items": ["Round Crystal (Ghost Ship)", "Round Crystal (Temple of the Ocean King)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Round Crystals"], "Round Crystal GS": ["Round Crystal (Ghost Ship)"], "gs_round": ["Round Crystal (Ghost Ship)", "Round Crystals"], "Round Crystal TotOK": ["Round Crystal (Temple of the Ocean King)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)"], "totok_round_8": ["Round Crystal (Temple of the Ocean King)", "Round Pedestal B8 (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Round Crystals"], "totok_round_9": ["Round Crystal (Temple of the Ocean King)", "Round Pedestal B9 (Temple of the Ocean King)", "Round Crystals"], "Global Crystal Items": ["Round Crystals", "Triangle Crystals", "Square Crystals"], "Triangle Crystal TotOK": ["Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)"], "totok_tri_8": ["Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B8 (Temple of the Ocean King)", "Triangle Crystals"], "totok_tri_9": ["Triangle Crystal (Temple of the Ocean King)", "Triangle Pedestal B9 (Temple of the Ocean King)", "Triangle Crystals"], "Square Crystal TotOK": ["Square Crystal (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)"], "totok_sq_w": ["Square Crystal (Temple of the Ocean King)", "Square Pedestal West (Temple of the Ocean King)", "Square Crystals"], "totok_sq_e": ["Square Crystal (Temple of the Ocean King)", "Square Pedestal Center (Temple of the Ocean King)", "Square Crystals"], "Force Gem Items": ["Force Gem (B3)", "Force Gem (B12)", "Force Gems"], "Unique Force Gems": ["Force Gem (B3)", "Force Gem (B12)"], "Global Pedestal Items": ["Force Gems"], "Collection Screen Keys": ["Sun Key", "Ghost Key", "King's Key", "Regal Necklace"], "Vanilla Metals": ["Crimzonine", "Azurine", "Aquanine"], "Metals": ["Additional Rare Metal"], "Custom Metals": ["Verdanine", "Lavendine", "Amberine", "Vermilline", "Burgundine", "Crystaline", "Carrotine", "Olivine", "Chartreusine", "Violetine", "Ceruline", "Fuchsianine", "Saffrine", "Sepianine", "Apricotine", "Scarletine", "Coraline", "Magentine", "Cyanine", "Mauvine", "Indigorine", "Junipine", "Viridine", "Limeinine", "Mintine", "Umberine", "Lilacine", "Saffronine"], "Trade Quest Items": ["Hero's New Clothes", "Kaleidoscope", "Guard Notebook", "Wood Heart", "Phantom Blade"], "Beedle Cards": ["Freebie Card", "Member's Card (Progressive)", "Complimentary Card", "Compliment Card"], "Letters": ["Jolene's Letter", "Prize Postcard"], "Beedle Points": ["Beedle Points (10)", "Beedle Points (20)", "Beedle Points (50)"], "Beedle Point Items": ["Beedle Points (10)", "Beedle Points (20)", "Beedle Points (50)"], "Golden Frog Glyphs": ["Golden Frog Glyph X", "Golden Frog Glyph Phi", "Golden Frog Glyph N", "Golden Frog Glyph Omega", "Golden Frog Glyph W", "Golden Frog Glyph Square"], "Ships": ["Ship: SS Linebeck", "Ship: Bright Ship", "Ship: Iron Ship", "Ship: Stone Ship", "Ship: Vintage Ship", "Ship: Demon Ship", "Ship: Tropical Ship", "Ship: Dignified Ship", "Ship: Golden Ship", "Ship: Mismatched", "Ship (Progressive)"], "Whole Ships": ["Ship: SS Linebeck", "Ship: Bright Ship", "Ship: Iron Ship", "Ship: Stone Ship", "Ship: Vintage Ship", "Ship: Demon Ship", "Ship: Tropical Ship", "Ship: Dignified Ship", "Ship: Golden Ship"], "Mismatched Ship": ["Ship: Mismatched"], "Progressive Ship": ["Ship (Progressive)"], "Fish": ["Fish: Skippyjack", "Fish: Toona", "Fish: Loovar", "Fish: Rusty Swordfish", "Fish: Legendary Neptoona", "Fish: Stowfish"], "Normal Fish": ["Fish: Skippyjack", "Fish: Toona", "Fish: Loovar", "Fish: Rusty Swordfish", "Fish: Legendary Neptoona"], "Map Warp Unlocks": ["Map Warp: Mercay", "Map Warp: Cannon", "Map Warp: Ember", "Map Warp: Molida", "Map Warp: Spirit", "Map Warp: Gust", "Map Warp: Bannan", "Map Warp: Uncharted", "Map Warp: Zauz", "Map Warp: Goron", "Map Warp: Frost", "Map Warp: Harrow", "Map Warp: Dee Ess", "Map Warp: Isle of the Dead", "Map Warp: Ruins", "Map Warp: Maze"], "Keyrings": ["Keyring (Temple of the Ocean King)", "Keyring (Temple of Fire)", "Keyring (Temple of Wind)", "Keyring (Temple of Courage)", "Keyring (Temple of Ice)", "Keyring (Mutoh's Temple)", "Keyring (Mountain Passage)"], "TotOK Keyring": ["Keyring (Temple of the Ocean King)"], "Fire Temple Keyring": ["Keyring (Temple of Fire)"], "Wind Temple Keyring": ["Keyring (Temple of Wind)"], "Courage Temple Keyring": ["Keyring (Temple of Courage)"], "Ice Temple Keyring": ["Keyring (Temple of Ice)"], "Mutoh's Temple Keyring": ["Keyring (Mutoh's Temple)"], "Mountain Passage Keyring": ["Keyring (Mountain Passage)"]};
  const PhantomHourglassBellumAccess = P.cls("PhantomHourglassBellumAccess", {"spawn_phantoms_on_b13": 0, "unlock_staircase": 1, "warp_to_bellum": 2, "spawn_bellumbeck": 3, "zauz": 4});
  const PhantomHourglassBoatRequiresSeaChart = P.cls("PhantomHourglassBoatRequiresSeaChart", {"false": 0, "true": 1});
  const PhantomHourglassBossKeyrings = P.cls("PhantomHourglassBossKeyrings", {"false": 0, "true": 1});
  const PhantomHourglassBossRewardPool = P.cls("PhantomHourglassBossRewardPool", {"metals": 0, "spirits_and_metals": 1});
  const PhantomHourglassDungeonsRequired = P.cls("PhantomHourglassDungeonsRequired", {});
  const PhantomHourglassFogSettings = P.cls("PhantomHourglassFogSettings", {"no_fog": 0, "vanilla_fog": 1, "open_ghost_ship": 2});
  const PhantomHourglassFrogRandomization = P.cls("PhantomHourglassFrogRandomization", {"vanilla": 0, "start_with": 1, "randomize": 2});
  const PhantomHourglassGoal = P.cls("PhantomHourglassGoal", {"triforce_door": 0, "defeat_bosses": 1, "metal_hunt": 2});
  const PhantomHourglassKeyRandomization = P.cls("PhantomHourglassKeyRandomization", {"vanilla": 0, "in_own_dungeon": 1, "anywhere": 2});
  const PhantomHourglassLogic = P.cls("PhantomHourglassLogic", {"normal": 0, "hard": 1, "glitched": 2});
  const PhantomHourglassOpenPostDungeonLocations = P.cls("PhantomHourglassOpenPostDungeonLocations", {"false": 0, "true": 1});
  const PhantomHourglassPhantomCombatDifficulty = P.cls("PhantomHourglassPhantomCombatDifficulty", {"require_phantom_sword": 0, "require_traps": 1, "require_stun": 2, "require_weapon": 3});
  const PhantomHourglassRandomizeBossKeys = P.cls("PhantomHourglassRandomizeBossKeys", {"vanilla": 0, "vanilla_abstract": 3, "in_own_dungeon": 1, "anywhere": 2});
  const PhantomHourglassRandomizeHarrow = P.cls("PhantomHourglassRandomizeHarrow", {"no_harrow": 0, "randomize_with_hints": 1, "randomize_without_hints": 2});
  const PhantomHourglassRandomizeMinigames = P.cls("PhantomHourglassRandomizeMinigames", {"no_minigames": 0, "randomize_with_hints": 1, "randomize_without_hints": 2});
  const PhantomHourglassRandomizePedestalItems = P.cls("PhantomHourglassRandomizePedestalItems", {"vanilla": 0, "vanilla_abstract": 1, "in_own_dungeon": 2, "anywhere": 3});
  const PhantomHourglassShieldInPool = P.cls("PhantomHourglassShieldInPool", {"false": 0, "true": 1});
  const PhantomHourglassShopsanity = P.cls("PhantomHourglassShopsanity", {});
  const PhantomHourglassShuffleBosses = P.cls("PhantomHourglassShuffleBosses", {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2});
  const PhantomHourglassShuffleCaves = P.cls("PhantomHourglassShuffleCaves", {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2, "shuffle_on_own_island": 3});
  const PhantomHourglassShuffleDungeonEntrances = P.cls("PhantomHourglassShuffleDungeonEntrances", {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2});
  const PhantomHourglassShuffleIslands = P.cls("PhantomHourglassShuffleIslands", {"no_shuffle": 0, "shuffle": 1, "simple_mixed_pool": 2});
  const PhantomHourglassSkipOceanFights = P.cls("PhantomHourglassSkipOceanFights", {"false": 0, "true": 1});
  const PhantomHourglassTimeLogic = P.cls("PhantomHourglassTimeLogic", {"beginner": -1, "easy": 0, "medium": 1, "hard": 2, "ph_only_b1": 3, "ph_only_b4": 4, "no_logic": 5});
  const PhantomHourglassTimeRequiresHourglass = P.cls("PhantomHourglassTimeRequiresHourglass", {"false": 0, "true": 1});
  const PhantomHourglassTriforceCrestRandomization = P.cls("PhantomHourglassTriforceCrestRandomization", {"false": 0, "true": 1});
  const PhantomHourglassUTSmartKeys = P.cls("PhantomHourglassUTSmartKeys", {"false": 0, "true": 1});
  const PhantomHourglassZauzRequiredMetals = P.cls("PhantomHourglassZauzRequiredMetals", {});
  const SPIRITS = ["Power", "Wisdom", "Courage"];
  const TREASURE_MAPS = ["Treasure Map #1 (Molida SW)", "Treasure Map #2 (Mercay NE)", "Treasure Map #3 (Gusts SW)", "Treasure Map #4 (Bannan SE)", "Treasure Map #5 (Molida N)", "Treasure Map #6 (Bannan W)", "Treasure Map #7 (Gusts E)", "Treasure Map #8 (Mercay SE)", "Treasure Map #9 (Cannon W)", "Treasure Map #10 (Gusts SE)", "Treasure Map #11 (Gusts N)", "Treasure Map #12 (Dee Ess N)", "Treasure Map #13 (Harrow E)", "Treasure Map #14 (Goron NW)", "Treasure Map #15 (Goron W)", "Treasure Map #16 (Goron NE)", "Treasure Map #17 (Frost S)", "Treasure Map #18 (Cannon S)", "Treasure Map #19 (Gusts NE)", "Treasure Map #20 (Bannan E)", "Treasure Map #21 (Molida NW)", "Treasure Map #22 (Harrow S)", "Treasure Map #23 (Frost NW)", "Treasure Map #24 (Ruins W)", "Treasure Map #25 (Dead E)", "Treasure Map #26 (Ruins SW)", "Treasure Map #27 (Maze E)", "Treasure Map #28 (Ruins NW)", "Treasure Map #29 (Maze W)", "Treasure Map #30 (Ruins S)", "Treasure Map #31 (Dead S)"];
  const TREASURE_PRICES = {"Treasure: Pink Coral": [1500, 50, 150, 50, 150, 150, 1500, 50, 50, 1500, 50], "Treasure: White Pearl Loop": [800, 50, 50, 150, 50, 150, 50, 50, 1500, 800, 50], "Treasure: Dark Pearl Loop": [150, 50, 50, 800, 800, 50, 800, 800, 50, 150, 50], "Treasure: Zora Scale": [150, 150, 1500, 150, 150, 800, 800, 50, 50, 50, 50], "Treasure: Goron Amber": [50, 150, 800, 800, 150, 50, 50, 800, 800, 50, 50], "Treasure: Ruto Crown": [50, 1500, 50, 150, 50, 800, 50, 1500, 50, 50, 50], "Treasure: Helmaroc Plume": [50, 800, 150, 50, 800, 150, 50, 50, 800, 50, 50], "Treasure: Regal Ring": [1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 1500, 50]};
  let RULE_DICT, arrow_glitch, bannan_scroll, bannan_sea_monster, beedle_bronze, bellum_access_b13, bellum_access_staircase_plus, bellum_access_warp, bellum_access_wreck, bombchu_switches, boomerang_glitch, boss_keys_own_dungeon, boss_keys_vanilla, can_catch_rsf, can_catch_stowfish, can_cut_bamboo, can_defeat_bellum, can_defeat_bellumbeck, can_farm_rupees, can_hit_spin_switches, can_hit_spiral_switches, can_hit_switches, can_kill_bat, can_kill_blue_chu, can_kill_bubble, can_kill_dark_yook, can_kill_eye_brute, can_kill_phantom_eyes, can_kill_phantoms, can_kill_phantoms_traps, can_kill_yook, can_pass_sea_monster, can_reach_mp2, can_steal_from_phantom, chu_glitch, clever_bombs, clever_pots, cucco_dig, ember_grapple_chest, floor_lookup, ghost_ship_access, gleeok, glitched_logic, goal_bellumbeck, goal_midway, goron_chus, grapple_glitch, gs_barrel, gs_triangle, gt_bk, hammer_glitch, hard_logic, has_beam_range, has_beam_sword, has_bombs, has_boomerang, has_bow, has_cannon, has_cave_damage, has_chus, has_courage_crest, has_cyclone_slate, has_damage, has_explosives, has_fire_sword, has_fishing_rod, has_frog_n, has_frog_phi, has_frog_se, has_frog_square, has_frog_x, has_go_mode, has_grapple, has_hammer, has_lure, has_metals, has_mid_range, has_neptoona, has_ph, has_phantom_blade, has_phantom_sword, has_pot_range, has_range, has_rsf, has_salvage, has_shield, has_short_range, has_shovel, has_stowfish, has_stun_sword, has_super_shield, has_sword, has_swordfish_shadows, has_swordless_cave_damage, has_swordless_damage, has_triforce_crest, ice_field, is_not_ut, is_ut, keys_own_dungeon, keysanity, lazy_cuccos, mp2_bypass, mp2_bypass_fore, mp2_top, mp3, mp3_back, mp_rat, mt, mutoh_bk, mutoh_bk_chest, mutoh_entrance, mutoh_water, normal_logic, not_glitched_logic, open_post_dungeon, oshus_gem, pedestals_abstract_vanilla, pedestals_anywhere, pedestals_not_vanilla, pedestals_own_dungeon, pedestals_vanilla, pedestals_vanilla_any, phantom_grapple, phantom_stun, phantom_traps, pirate_ambush_nw, quick_switches, randomize_minigames, ruins_water, shop_potions, shop_restocks, smart_keys, sword_glitch, sword_scroll_clip, time_logic_none, time_require_ph, toc_all_checks_door_3, toc_door_1, toc_door_2, toc_door_3, tof_3f, tof_bk, tof_key_door, tof_key_drop, tof_maze, toi, toi_3f_boomerang, toi_all_doors_ut, toi_b2, toi_bk, toi_door_1, toi_door_2, toi_door_3, totok, totok_1f, totok_1f_chart, totok_1f_chest, totok_b1, totok_b10, totok_b10_all_checks_ut, totok_b10_eyes, totok_b10_hammer, totok_b10_inner, totok_b10_key, totok_b10_phantom, totok_b11, totok_b11_eyes, totok_b11_phantom, totok_b12, totok_b12_gem, totok_b12_hammer, totok_b12_ne, totok_b12_nw, totok_b12_phantom, totok_b12_wizzrobes, totok_b13, totok_b13_chest, totok_b13_door, totok_b1_all_checks_ut, totok_b1_bow, totok_b1_key, totok_b1_phantom, totok_b2, totok_b2_all_checks_ut, totok_b2_chu, totok_b2_key, totok_b2_phantom, totok_b3, totok_b35, totok_b3_bow, totok_b3_key, totok_b3_nw, totok_b3_phantom, totok_b3_se, totok_b3_sw, totok_b4, totok_b4_all_checks_ut, totok_b4_eyes, totok_b4_key, totok_b4_phantom, totok_b5, totok_b5_alt, totok_b5_alt_chest, totok_b5_chest, totok_b6, totok_b6_bow, totok_b6_crest, totok_b6_phantom, totok_b7, totok_b7_crystal, totok_b7_phantom, totok_b7_switch_chest, totok_b8, totok_b8_2_crystals_chest, totok_b8_phantom, totok_b9, totok_b9_abstract_triangle, totok_b9_all_crystals, totok_b9_corner_chest, totok_b9_crystal, totok_b9_phantom, totok_b9_wizzrobes, tow_bk, tow_key, tow_key_ut, tricky_switches, unlock_ambush, ut_boss_keys_own_dungeon, ut_glitched, ut_keys_own_dungeon, ut_pedestals_vanilla, ut_vanilla_keys, vanilla_bosses, vanilla_caves, vanilla_dungeons, vanilla_keys, win_on_metals;
  function ph_has_sword(state, player, ...args) {
    return P.any([P.m(state, "has", ["Sword (Progressive)", player]), P.m(state, "has", ["Oshus' Sword", player])]);
  }
  function ph_has_phantom_sword(state, player, ...args) {
    return P.any([P.m(state, "has", ["Sword (Progressive)", player, 2]), P.all([ph_has_sword(state, player), P.m(state, "has", ["Phantom Sword", player])])]);
  }
  function ph_has_shield(state, player, ...args) {
    return true;
  }
  function ph_has_shovel(state, player, ...args) {
    return P.m(state, "has", ["Shovel", player]);
  }
  function ph_has_bow(state, player, ...args) {
    return P.or_(() => P.m(state, "has", ["Bow (Progressive)", player]), () => P.m(state, "has", [("" + "Bow"), player]));
  }
  function ph_has_bombs(state, player, ...args) {
    return P.or_(() => P.m(state, "has", ["Bombs (Progressive)", player]), () => P.m(state, "has", [("" + "Bomb Bag"), player]));
  }
  function ph_has_chus(state, player, ...args) {
    return P.or_(() => P.m(state, "has", ["Bombchus (Progressive)", player]), () => P.m(state, "has", [("" + "Bombchu Bag"), player]));
  }
  function ph_has_grapple(state, player) {
    return P.m(state, "has", ["Grappling Hook", player]);
  }
  function ph_has_hammer(state, player) {
    return P.m(state, "has", ["Hammer", player]);
  }
  function ph_has_boomerang(state, player) {
    return P.m(state, "has", ["Boomerang", player]);
  }
  function ph_has_spirit(state, player, spirit, count = 1) {
    return P.m(state, "has", [("" + "Spirit of " + String(spirit) + " (Progressive)"), player, count]);
  }
  function ph_has_spirit_gems(state, player, spirit, count = 1) {
    let pack_size, spirit_index, spirits;
    pack_size = P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "spirit_gem_packs"), "value");
    spirits = ["Power", "Wisdom", "Courage"];
    spirit_index = P.m(spirits, "index", [spirit]);
    return P.all([P.any((() => { const out = []; for (const s of P.iter(P.slice(spirits, spirit_index, null))) { out.push(ph_has_spirit(state, player, s)); } return out; })()), P.any([P.m(state, "has", [("" + String(spirit) + " Gem"), player, count]), P.m(state, "has", [("" + String(spirit) + " Gem Pack"), player, P.ceil(P.div(count, pack_size))])])]);
  }
  function ph_has_phantom_hourglass(state, player) {
    return P.m(state, "has", ["Phantom Hourglass", player]);
  }
  function ph_has_sun_key(state, player) {
    return P.m(state, "has", ["Sun Key", player]);
  }
  function ph_has_ghost_key(state, player) {
    return P.m(state, "has", ["Ghost Key", player]);
  }
  function ph_has_kings_key(state, player) {
    return P.m(state, "has", ["King's Key", player]);
  }
  function ph_has_regal_necklace(state, player) {
    return P.all([P.m(state, "has", ["Regal Necklace", player]), ph_require_sea_chart(state, player, "NE")]);
  }
  function ph_has_phantom_blade(state, player) {
    return P.m(state, "has", ["Phantom Blade", player]);
  }
  function ph_has_heros_new_clothes(state, player) {
    return P.m(state, "has", ["Hero's New Clothes", player]);
  }
  function ph_has_guard_notebook(state, player) {
    return P.m(state, "has", ["Guard Notebook", player]);
  }
  function ph_has_kaleidoscope(state, player) {
    return P.m(state, "has", ["Kaleidoscope", player]);
  }
  function ph_has_wood_heart(state, player) {
    return P.m(state, "has", ["Wood Heart", player]);
  }
  function ph_has_triforce_crest(state, player) {
    return P.any([P.m(state, "has", ["Triforce Crest", player]), !P.truthy(ph_option_triforce_crest(state, player))]);
  }
  function ph_require_sea_chart(state, player, chart) {
    return P.any([!P.truthy(ph_option_boat_requires_sea_chart(state, player)), ph_has_sea_chart(state, player, chart)]);
  }
  function ph_has_sea_chart(state, player, quadrant) {
    return P.m(state, "has", [("" + String(quadrant) + " Sea Chart"), player]);
  }
  function ph_has_courage_crest(state, player) {
    return P.m(state, "has", ["Courage Crest", player]);
  }
  function ph_has_cannon(state, player) {
    return P.m(state, "has", ["Cannon", player]);
  }
  function ph_has_salvage(state, player) {
    return P.m(state, "has", ["Salvage Arm", player]);
  }
  function ph_has_fishing_rod(state, player) {
    return P.m(state, "has", ["Fishing Rod", player]);
  }
  function ph_has_big_catch_lure(state, player) {
    return P.m(state, "has", ["Big Catch Lure", player]);
  }
  function ph_has_swordfish_shadows(state, player) {
    return P.and_(() => P.m(state, "has", ["Swordfish Shadows", player]), () => ph_has_big_catch_lure(state, player));
  }
  function ph_can_catch_rsf(state, player) {
    return ph_has_big_catch_lure(state, player);
  }
  function ph_ut_can_stowfish(state, player) {
    return P.all([ph_has_swordfish_shadows(state, player), P.any([ph_UT_glitched_logic(state, player), ph_has_big_catch_lure(state, player)])]);
  }
  function ph_has_loovar(state, player) {
    return P.m(state, "has", ["Fish: Loovar", player]);
  }
  function ph_has_rsf(state, player) {
    return P.m(state, "has", ["Fish: Rusty Swordfish", player]);
  }
  function ph_has_neptoona(state, player) {
    return P.m(state, "has", ["Fish: Legendary Neptoona", player]);
  }
  function ph_has_stowfish(state, player) {
    return P.m(state, "has", ["Fish: Stowfish", player]);
  }
  function ph_has_jolene_letter(state, player) {
    return P.m(state, "has", ["Jolene's Letter", player]);
  }
  function ph_has_cyclone_slate(state, player) {
    return P.m(state, "has", ["Cyclone Slate", player]);
  }
  function ph_has_frog(state, player, glyph, quadrant) {
    return P.all([ph_has_sea_chart(state, player, quadrant), ph_has_cyclone_slate(state, player), P.any([P.m(state, "has", [("" + "Golden Frog Glyph " + String(glyph)), player]), ph_option_start_with_frogs(state, player)])]);
  }
  function ph_has_frog_x(state, player) {
    return ph_has_frog(state, player, "X", "SW");
  }
  function ph_has_frog_phi(state, player) {
    return P.all([ph_has_frog(state, player, "Phi", "SW")]);
  }
  function ph_has_frog_n(state, player) {
    return ph_has_frog(state, player, "N", "NW");
  }
  function ph_has_frog_omega(state, player) {
    return ph_has_frog(state, player, "Omega", "SE");
  }
  function ph_has_frog_w(state, player) {
    return ph_has_frog(state, player, "W", "SE");
  }
  function ph_has_frog_square(state, player) {
    return ph_has_frog(state, player, "Square", "NE");
  }
  function ph_has_se_frogs(state, player) {
    return P.any([ph_has_frog_omega(state, player), ph_has_frog_w(state, player)]);
  }
  function ph_has_treasure_map(state, player, number) {
    let map_name;
    map_name = P.at(TREASURE_MAPS, P.sub(number, 1));
    return P.m(state, "has", [map_name, player]);
  }
  function ph_has_explosives(state, player, ...args) {
    return P.or_(() => ph_has_bombs(state, player), () => ph_has_chus(state, player));
  }
  function ph_has_damage(state, player) {
    return P.any([ph_has_sword(state, player), ph_has_explosives(state, player), ph_has_bow(state, player), ph_has_grapple(state, player), ph_has_hammer(state, player)]);
  }
  function ph_has_cave_damage(state, player) {
    return P.any([ph_has_sword(state, player), ph_has_bombs(state, player), ph_has_bow(state, player), ph_has_grapple(state, player), ph_has_hammer(state, player)]);
  }
  function ph_can_kill_bat(state, player) {
    return P.any([ph_has_damage(state, player), ph_has_boomerang(state, player)]);
  }
  function ph_can_kill_yook(state, player) {
    return P.any([ph_can_kill_dark_yook(state, player), ph_option_hard_logic(state, player)]);
  }
  function ph_can_kill_dark_yook(state, player) {
    return P.any([ph_has_sword(state, player), ph_has_bow(state, player), ph_has_hammer(state, player), ph_has_grapple(state, player)]);
  }
  function ph_can_kill_blue_chu(state, player) {
    return P.any([ph_has_bombs(state, player), ph_has_bow(state, player), ph_has_grapple(state, player), ph_has_hammer(state, player), ph_has_beam_sword(state, player), P.all([ph_has_sword(state, player), P.any([ph_has_boomerang(state, player), ph_has_super_shield(state, player)])])]);
  }
  function ph_can_kill_phantom_eyes(state, player) {
    return P.any([ph_clever_pots(state, player), ph_has_hammer(state, player), ph_has_phantom_sword(state, player), ph_has_explosives(state, player), ph_has_bow(state, player), ph_has_grapple(state, player)]);
  }
  function ph_can_kill_eye_brute(state, player) {
    return P.any([ph_option_hard_logic(state, player), ph_has_hammer(state, player), ph_has_chus(state, player), P.all([ph_has_bow(state, player), ph_has_sword(state, player)])]);
  }
  function ph_can_kill_bubble(state, player) {
    return P.any([ph_has_hammer(state, player), ph_has_explosives(state, player), ph_has_bow(state, player), ph_has_grapple(state, player), ph_has_fire_sword(state, player), P.all([ph_has_sword(state, player), P.any([ph_has_boomerang(state, player), ph_has_super_shield(state, player)])])]);
  }
  function ph_totok_phantom_steal_object(state, player) {
    return P.any([ph_clever_pots(state, player), ph_can_kill_bat(state, player)]);
  }
  function ph_has_range(state, player) {
    return P.m(state, "has_any", [["Boomerang", "Bow (Progressive)", "Grappling Hook"], player]);
  }
  function ph_beam_range(state, player) {
    return P.or_(() => ph_has_range(state, player), () => ph_has_beam_sword(state, player));
  }
  function ph_has_short_range(state, player) {
    return P.any([ph_has_mid_range(state, player), ph_clever_bombs(state, player)]);
  }
  function ph_has_mid_range(state, player) {
    return P.any([ph_has_range(state, player), ph_has_hammer(state, player), ph_has_beam_sword(state, player)]);
  }
  function ph_cuccoo_dig(state, player) {
    return P.all([ph_has_shovel(state, player), ph_has_grapple(state, player)]);
  }
  function ph_has_mid_range_pots(state, player) {
    return P.any([ph_has_mid_range(state, player), ph_clever_pots(state, player)]);
  }
  function ph_has_fire_sword(state, player) {
    return P.all([ph_has_sword(state, player), ph_has_spirit(state, player, "Power", 2)]);
  }
  function ph_has_super_shield(state, player) {
    return P.all([ph_has_shield(state, player), ph_has_spirit(state, player, "Wisdom", 2)]);
  }
  function ph_has_beam_sword(state, player) {
    return P.all([ph_has_sword(state, player), ph_has_spirit(state, player, "Courage", 2)]);
  }
  function ph_can_make_phantom_sword(state, player) {
    return P.all([ph_has_phantom_blade(state, player), ph_has_phantom_hourglass(state, player)]);
  }
  function ph_can_hit_spin_switches(state, player) {
    return P.any([ph_has_sword(state, player), P.all([ph_option_hard_logic(state, player), P.any([ph_has_explosives(state, player), ph_has_boomerang(state, player)])])]);
  }
  function ph_spiral_wall_switches(state, player) {
    return P.any([ph_has_boomerang(state, player), ph_has_hammer(state, player), ph_has_explosives(state, player)]);
  }
  function ph_quick_switches(state, player) {
    return P.any([ph_has_boomerang(state, player), P.all([ph_has_bow(state, player), ph_option_hard_logic(state, player)])]);
  }
  function ph_can_cut_small_trees(state, player) {
    return P.any([ph_has_sword(state, player), ph_has_explosives(state, player)]);
  }
  function ph_has_rupees(state, player, cost) {
    let rupees, treasure, treasure_index;
    if (P.truthy(P.or_(() => ph_can_farm_rupees(state, player), () => ph_UT_glitched_logic(state, player)))) {
      return true;
    }
    rupees = P.m(state, "count", ["Green Rupee (1)", player]);
    rupees = P.add(rupees, P.mul(P.m(state, "count", ["Blue Rupee (5)", player]), 5));
    rupees = P.add(rupees, P.mul(P.m(state, "count", ["Red Rupee (20)", player]), 20));
    rupees = P.add(rupees, P.mul(P.m(state, "count", ["Big Green Rupee (100)", player]), 100));
    rupees = P.add(rupees, P.mul(P.m(state, "count", ["Big Red Rupee (200)", player]), 200));
    rupees = P.add(rupees, P.mul(P.m(state, "count", ["Gold Rupee (300)", player]), 300));
    if (P.truthy(P.m(state, "has", ["_has_treasure_teller", player]))) {
      treasure_index = P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "treasure_price_index");
      for (const treasure of P.iter(P.at(ITEM_GROUPS, "Treasure Items"))) {
        rupees = P.add(rupees, P.mul(P.m(state, "count", [treasure, player]), P.at(P.at(TREASURE_PRICES, treasure), treasure_index)));
      }
    }
    return (P.cmp(rupees, ">=", cost));
  }
  function ph_can_farm_rupees(state, player) {
    return P.any([P.all([P.m(state, "has", ["_has_treasure_teller", player]), P.any([P.all([P.m(state, "has", ["_can_farm_totok", player]), ph_has_phantom_sword(state, player)]), P.all([ph_option_randomize_minigames(state, player), P.any([P.m(state, "has", ["_can_play_archery", player]), P.m(state, "has", ["_can_play_cannon_game", player]), P.m(state, "has", ["_can_play_goron_race", player])])])])]), P.all([P.m(state, "has", ["_can_play_harrow", player]), ph_option_randomize_harrow(state, player)])]);
  }
  function ph_island_shop(state, player, price) {
    let other_costs;
    other_costs = 0;
    if (P.truthy(P.m(state, "has_group", ["Sea Charts", player]))) {
      other_costs = P.add(other_costs, 1550);
      if (P.truthy(ph_option_randomize_masked_beedle(state, player))) {
        other_costs = P.add(other_costs, 1500);
      }
      other_costs = P.add(other_costs, 0.7);
    }
    return ph_has_rupees(state, player, P.add(price, other_costs));
  }
  function ph_has_freebie_card(state, player) {
    return P.m(state, "has", ["Freebie Card", player]);
  }
  function ph_beedle_shop(state, player, price) {
    let discount, multiplier, other_costs;
    multiplier = (P.truthy(ph_option_shop_hints(state, player)) ? 0.7 : 1);
    other_costs = P.add(P.mul(500, multiplier), 50);
    discount = ph_count_beedle_discount(state, player);
    if (P.truthy(ph_has_bow(state, player))) {
      other_costs = P.add(other_costs, 1000);
      if (P.truthy(ph_has_chus(state, player))) {
        other_costs = P.add(other_costs, 3000);
      }
    }
    if (P.truthy(ph_has_bombs(state, player))) {
      other_costs = P.add(other_costs, P.mul(P.mul(1000, discount), multiplier));
    }
    if (P.truthy(ph_option_randomize_masked_beedle(state, player))) {
      other_costs = P.add(other_costs, P.mul(1500, multiplier));
    }
    if (P.truthy(ph_has_freebie_card(state, player))) {
      other_costs = P.add(other_costs, P.mul(500, discount));
    }
    return ph_has_rupees(state, player, P.add(P.mul(price, discount), other_costs));
  }
  function ph_count_beedle_points(state, player) {
    return P.add(P.add(P.mul(P.m(state, "count", ["Beedle Points (10)", player]), 10), P.mul(P.m(state, "count", ["Beedle Points (20)", player]), 20)), P.mul(P.m(state, "count", ["Beedle Points (50)", player]), 50));
  }
  function ph_count_beedle_discount(state, player) {
    let discount, points, res, threshold, thresholds;
    thresholds = ({[20]: 0.9, [50]: 0.8, [100]: 0.7});
    res = 1;
    points = ph_count_beedle_points(state, player);
    for (const [threshold, discount] of P.iter(P.m(thresholds, "items", []))) {
      if (P.truthy((P.cmp(points, ">=", threshold)))) {
        res = discount;
      }
    }
    return res;
  }
  function ph_option_shop_hints(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "shop_hints");
  }
  function ph_has_beedle_points_buyable(state, player, points) {
    let cost, points_res;
    points_res = P.sub(points, ph_count_beedle_points(state, player));
    if (P.truthy((P.cmp(points_res, ">", 0)))) {
      cost = P.mul(points_res, 100);
    }
    else {
      return true;
    }
    if (P.truthy(ph_has_bombs(state, player))) {
      cost = P.add(cost, P.mul(1000, ph_count_beedle_discount(state, player)));
    }
    return ph_beedle_shop(state, player, cost);
  }
  function ph_has_beedle_points(state, player, points) {
    let option;
    option = P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_beedle_membership");
    if (P.truthy(ph_UT_glitched_logic(state, player))) {
      return true;
    }
    else {
      if (P.truthy((P.cmp(option, "==", "randomize")))) {
        if (P.truthy((P.cmp(points, "<=", 20)))) {
          return ph_has_beedle_points_buyable(state, player, points);
        }
        return (P.cmp(ph_count_beedle_points(state, player), ">=", points));
      }
      else {
        if (P.truthy((P.cmp(option, "==", "randomize_with_grinding")))) {
          return ph_has_beedle_points_buyable(state, player, points);
        }
      }
    }
    return false;
  }
  function ph_can_get_beedle_bronze(state, player) {
    return P.any([ph_has_rupees(state, player, 80), ph_has_beedle_points(state, player, 1)]);
  }
  function ph_can_buy_gem(state, player) {
    return P.all([ph_island_shop(state, player, 500)]);
  }
  function ph_can_buy_quiver(state, player) {
    return P.all([ph_has_bow(state, player), ph_island_shop(state, player, 1500)]);
  }
  function ph_can_buy_chu_bag(state, player) {
    return P.all([ph_has_chus(state, player), ph_has_bow(state, player), ph_island_shop(state, player, 2500)]);
  }
  function ph_can_buy_heart(state, player) {
    return P.all([ph_has_chus(state, player), ph_has_bow(state, player), ph_island_shop(state, player, 4500)]);
  }
  function ph_can_buy_bomb_bag(state, player) {
    return P.all([ph_beedle_shop(state, player, 500), ph_has_bombs(state, player)]);
  }
  function ph_option_glitched_logic(state, player) {
    return P.or_(() => (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "logic"), "==", "glitched")), () => P.m(state, "has", ["_UT_Glitched_Logic", player]));
  }
  function ph_option_normal_logic(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "logic"), "==", "normal"));
  }
  function ph_option_hard_logic(state, player) {
    return P.or_(() => (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "logic"), "in", ["hard", "glitched"])), () => P.m(state, "has", ["_UT_Glitched_Logic", player]));
  }
  function ph_option_not_glitched_logic(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "logic"), "in", ["hard", "normal"]));
  }
  function ph_option_keysanity(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "keysanity"), "==", "anywhere"));
  }
  function ph_option_smart_key_logic(state, player) {
    return P.and_(() => ph_is_ut(state, player), () => P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ut_smart_keys"));
  }
  function ph_option_keys_vanilla(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "keysanity"), "==", "vanilla"));
  }
  function ph_option_keys_in_own_dungeon(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "keysanity"), "in", ["in_own_dungeon", "vanilla"]));
  }
  function ph_option_phantoms_hard(state, player) {
    return P.all([P.any([(P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "phantom_combat_difficulty"), "in", ["require_weapon"])), ph_UT_glitched_logic(state, player)]), P.any([ph_has_grapple(state, player), ph_has_boomerang(state, player)])]);
  }
  function ph_option_phantoms_med(state, player) {
    return P.all([P.any([(P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "phantom_combat_difficulty"), "in", ["require_weapon", "require_stun"])), ph_UT_glitched_logic(state, player)]), P.any([ph_has_bow(state, player), ph_has_hammer(state, player), ph_has_fire_sword(state, player)])]);
  }
  function ph_option_phantoms_easy(state, player) {
    return P.any([(P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "phantom_combat_difficulty"), "in", ["require_weapon", "require_stun", "require_traps"])), ph_UT_glitched_logic(state, player)]);
  }
  function ph_option_phantoms_sword_only(state, player) {
    return ph_has_phantom_sword(state, player);
  }
  function ph_clever_pots(state, player) {
    return ph_option_hard_logic(state, player);
  }
  function ph_can_hit_switches(state, player) {
    return P.any([ph_option_hard_logic(state, player), ph_can_kill_bat(state, player)]);
  }
  function ph_clever_bombs(state, player) {
    return P.all([ph_has_bombs(state, player), ph_option_hard_logic(state, player)]);
  }
  function ph_option_randomize_minigames(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_minigames");
  }
  function ph_option_randomize_frogs(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_frogs"), "==", "randomize"));
  }
  function ph_option_start_with_frogs(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_frogs"), "==", "start_with"));
  }
  function ph_option_triforce_crest(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_triforce_crest");
  }
  function ph_has_required_metals(state, player) {
    let current_metals;
    current_metals = P.m(state, "count_from_list", [P.at(ITEM_GROUPS, "Metals"), player]);
    return P.any([P.all([ph_option_goal_metal_hunt(state, player), (P.cmp(current_metals, ">=", P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "metal_hunt_required")))]), P.all([ph_option_goal_dungeons(state, player), (P.cmp(current_metals, ">=", P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "dungeons_required")))])]);
  }
  function ph_option_pedestals_vanilla(state, player) {
    return (P.cmp(P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_pedestal_items"), "value"), "==", 0));
  }
  function ph_option_pedestals_abstract_vanilla(state, player) {
    return (P.cmp(P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_pedestal_items"), "value"), "==", 1));
  }
  function ph_option_pedestals_vanilla_any(state, player) {
    return (P.cmp(P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_pedestal_items"), "value"), "in", [0, 1]));
  }
  function ph_option_pedestals_local(state, player) {
    return (P.cmp(P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_pedestal_items"), "value"), "==", 2));
  }
  function ph_option_pedestals_anywhere(state, player) {
    return (P.cmp(P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_pedestal_items"), "value"), "in", [2, 3]));
  }
  function ph_zauz_required_metals(state, player) {
    let current_metals;
    current_metals = P.at(ITEM_GROUPS, "Metals");
    return P.m(state, "has_from_list", [current_metals, player, P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "zauz_required_metals")]);
  }
  function ph_option_randomize_masked_beedle(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_masked_beedle");
  }
  function ph_goal_option_phantom_door(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "bellum_access"), "==", "spawn_phantoms_on_b13"));
  }
  function ph_goal_option_staircase(state, player) {
    return true;
  }
  function ph_goal_option_warp(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "bellum_access"), "==", "warp_to_bellum"));
  }
  function ph_goal_option_spawn_bellumbeck(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "bellum_access"), "==", "spawn_bellumbeck"));
  }
  function ph_goal_option_instant_goal(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "bellum_access"), "==", "win"));
  }
  function ph_option_boat_requires_sea_chart(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "boat_requires_sea_chart");
  }
  function ph_option_fog_vanilla(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "fog_settings"), "in", ["vanilla_fog", "no_fog"]));
  }
  function ph_option_fog_open(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "fog_settings"), "==", "open_ghost_ship"));
  }
  function ph_option_randomize_harrow(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_harrow");
  }
  function ph_option_goal_dungeons(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "goal_requirements"), "==", "defeat_bosses"));
  }
  function ph_option_goal_metal_hunt(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "goal_requirements"), "==", "metal_hunt"));
  }
  function ph_option_goal_midway(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "goal_requirements"), "==", "triforce_door"));
  }
  function ph_option_island_shuffle(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "shuffle_ports");
  }
  function ph_option_boss_keyrings(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "boss_keyrings");
  }
  function ph_can_pass_sea_monsters(state, player) {
    return P.any([ph_has_cannon(state, player), P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "skip_ocean_fights")]);
  }
  function ph_charted_sea_monsters(state, player, chart) {
    return P.all([ph_can_pass_sea_monsters(state, player), ph_require_sea_chart(state, player, chart)]);
  }
  function ph_option_time_no_logic(state, player) {
    let time_option;
    time_option = P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_time_logic");
    return P.any([(P.cmp(time_option, "==", "no_logic")), ph_UT_glitched_logic(state, player)]);
  }
  function ph_option_ph_required(state, player) {
    return P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_required");
  }
  function ph_option_floor_time(state, player, room) {
    let time_option;
    time_option = P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_time_logic");
    if (P.truthy((P.cmp(P.attr(time_option, "value"), "not in", [3, 4])))) {
      return false;
    }
    else {
      if (P.truthy(P.or_(() => P.and_(() => (P.cmp(time_option, "==", "ph_only_b1")), () => (P.cmp(room, ">", 0))), () => P.and_(() => (P.cmp(time_option, "==", "ph_only_b4")), () => (P.cmp(room, ">", 3)))))) {
        return ph_has_phantom_hourglass(state, player);
      }
    }
    return true;
  }
  function ph_option_time_divider(state, player) {
    let time_lookup, time_option;
    time_option = P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_time_logic"), "value");
    time_lookup = ({[0]: 1, [1]: 2, [2]: 4, [(-1)]: 0.5});
    return P.m(time_lookup, "get", [time_option, 1]);
  }
  function ph_has_time(state, player, time, room = 4) {
    let heart_time, heart_total, multiplier, ph_time, sand_time, time_option, total_time;
    if (P.truthy(ph_option_time_no_logic(state, player))) {
      return true;
    }
    time_option = P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_time_logic"), "value");
    if (P.truthy((P.cmp(time_option, ">", 2)))) {
      return ph_option_floor_time(state, player, room);
    }
    else {
      heart_time = P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_heart_time"), "value");
      heart_total = P.mul(heart_time, P.add(P.m(state, "count", ["Heart Containers", player]), 2));
      multiplier = ph_option_time_divider(state, player);
      if (P.truthy(P.and_(() => ph_option_ph_required(state, player), () => !P.truthy(ph_has_phantom_hourglass(state, player))))) {
        return (P.cmp(heart_total, ">=", P.idiv(time, multiplier)));
      }
      ph_time = P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_starting_time"), "value");
      sand_time = P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "ph_time_increment"), "value");
      total_time = P.add(P.add(P.add(P.add(P.mul(ph_time, P.m(state, "count", ["Phantom Hourglass", player])), P.mul(sand_time, P.m(state, "count", ["Sand of Hours", player]))), P.mul(60, P.m(state, "count", ["Sand of Hours (Small)", player]))), P.mul(120, P.m(state, "count", ["Sand of Hours (Boss)", player]))), heart_total);
      return (P.cmp(total_time, ">=", P.idiv(time, multiplier)));
    }
  }
  function ph_is_ut(state, player) {
    return getattr(P.attr(state, "multiworld"), "generation_is_fake", false);
  }
  function ph_UT_glitched_logic(state, player) {
    return P.m(state, "has", ["_UT_Glitched_Logic", player]);
  }
  function ph_option_vanilla_caves(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "shuffle_caves"), "in", ["no_shuffle"]));
  }
  function ph_has_small_keys(state, player, dung_name, amount = 1) {
    return P.or_(() => P.m(state, "has", [("" + "Small Key (" + String(dung_name) + ")"), player, amount]), () => P.m(state, "has", [("" + "Keyring (" + String(dung_name) + ")"), player]));
  }
  function ph_has_boss_key(state, player, dung_name) {
    return P.or_(() => P.m(state, "has", [("" + "Boss Key (" + String(dung_name) + ")"), player]), () => P.and_(() => P.m(state, "has", [("" + "Keyring (" + String(dung_name) + ")"), player]), () => ph_option_boss_keyrings(state, player)));
  }
  function ph_has_boss_key_simple(state, player, dung_name) {
    return P.any([ph_has_boss_key(state, player, dung_name), P.all([ph_option_smart_key_logic(state, player), (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_boss_keys"), "==", "vanilla"))])]);
  }
  function ph_has_force_gems(state, player, floor, count = 3) {
    return P.any([P.m(state, "has", [("" + "Force Gem (B" + String(floor) + ")"), player, count]), P.m(state, "has", [("" + "Force Gems"), player, 1])]);
  }
  function ph_has_shape_crystal(state, player, dung_name, shape, diff = "") {
    return P.any([P.m(state, "has", [("" + String(shape) + " Crystal (" + String(dung_name) + ")"), player]), P.m(state, "has", [("" + String(shape) + " Crystals"), player]), P.m(state, "has", [("" + String(shape) + " Pedestal " + String(diff) + " (" + String(dung_name) + ")"), player])]);
  }
  function ph_ut_small_key_vanilla_location(state, player) {
    return P.all([ph_option_smart_key_logic(state, player), ph_option_keys_vanilla(state, player)]);
  }
  function ph_ut_small_key_own_dungeon(state, player) {
    return P.all([ph_option_smart_key_logic(state, player), ph_option_keys_in_own_dungeon(state, player)]);
  }
  function ph_option_boss_key_in_own_dungeon(state, player) {
    return (P.cmp(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "randomize_boss_keys"), "in", ["vanilla", "in_own_dungeon"]));
  }
  function ph_ut_boss_key_own_dungeon(state, player) {
    return P.all([ph_option_smart_key_logic(state, player), ph_option_boss_key_in_own_dungeon(state, player)]);
  }
  function ph_can_kill_phantoms(state, player) {
    return P.any([ph_option_phantoms_hard(state, player), ph_option_phantoms_med(state, player), ph_option_phantoms_sword_only(state, player)]);
  }
  function ph_can_kill_phantoms_traps(state, player) {
    return P.any([ph_option_phantoms_hard(state, player), ph_option_phantoms_med(state, player), ph_option_phantoms_easy(state, player), ph_option_phantoms_sword_only(state, player)]);
  }
  function ph_can_hit_tricky_switches(state, player) {
    return P.any([ph_clever_pots(state, player), ph_has_short_range(state, player)]);
  }
  function ph_can_hammer_clip(state, player) {
    return P.all([ph_has_hammer(state, player), ph_option_glitched_logic(state, player)]);
  }
  function ph_can_hit_bombchu_switches(state, player) {
    return P.any([ph_can_hammer_clip(state, player), ph_has_chus(state, player)]);
  }
  function ph_can_boomerang_return(state, player) {
    return P.all([ph_has_boomerang(state, player), ph_option_glitched_logic(state, player)]);
  }
  function ph_can_arrow_despawn(state, player) {
    return P.all([ph_has_bow(state, player), ph_option_glitched_logic(state, player)]);
  }
  function ph_can_bcl(state, player) {
    return P.all([ph_has_chus(state, player), ph_option_glitched_logic(state, player)]);
  }
  function ph_can_sword_glitch(state, player) {
    return P.all([ph_has_sword(state, player), ph_option_glitched_logic(state, player)]);
  }
  function ph_can_grapple_glitch(state, player) {
    return P.all([ph_has_grapple(state, player), ph_option_glitched_logic(state, player)]);
  }
  function ph_can_sword_scroll_clip(state, player) {
    return P.all([ph_has_sword(state, player), P.m(state, "has", ["Swordsman's Scroll", player]), ph_option_glitched_logic(state, player)]);
  }
  function ph_ember_grapple_chest(state, player) {
    return P.any([ph_has_grapple(state, player), ph_can_sword_glitch(state, player)]);
  }
  function ph_totok_b1_all_checks_ut(state, player) {
    return P.all([ph_ut_small_key_own_dungeon(state, player), ph_has_spirit(state, player, "Power"), ph_totok_b1_bow(state, player), ph_totok_b1_key(state, player), ph_totok_b1_phantom(state, player)]);
  }
  function ph_totok_b2_all_checks_ut(state, player) {
    return P.all([ph_totok_b1_all_checks_ut(state, player), ph_totok_b2_phantom(state, player), ph_totok_b2_key(state, player), ph_totok_b2_chu(state, player)]);
  }
  function ph_totok_b4_all_checks_ut(state, player) {
    return P.all([ph_totok_b2_all_checks_ut(state, player), ph_has_spirit(state, player, "Wisdom"), ph_totok_b3_phantom(state, player), ph_totok_b3_bow(state, player), ph_totok_b4_phantom(state, player), ph_totok_b4_eyes(state, player), ph_totok_b4_key(state, player)]);
  }
  function ph_totok_b10_all_checks_ut(state, player) {
    return P.all([ph_totok_b4_all_checks_ut(state, player), ph_has_triforce_crest(state, player), ph_has_sea_chart(state, player, "SW"), ph_has_hammer(state, player), ph_has_explosives(state, player), ph_has_shovel(state, player)]);
  }
  function ph_totok_b13_door(state, player) {
    return P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, 13, 30), P.any([P.all([ph_goal_option_phantom_door(state, player), ph_has_required_metals(state, player)]), ph_goal_option_staircase(state, player)])]);
  }
  function ph_boat_access(state, player) {
    return P.any([!P.truthy(ph_option_boat_requires_sea_chart(state, player)), ph_has_sea_chart(state, player, "SW"), ph_option_island_shuffle(state, player)]);
  }
  function ph_can_reach_mp2(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mountain Passage", 2), P.all([ph_option_keys_in_own_dungeon(state, player), P.any([P.all([P.any([ph_option_smart_key_logic(state, player), !P.truthy(ph_is_ut(state, player))]), ph_mercay_passage_rat(state, player)]), P.all([ph_has_small_keys(state, player, "Mountain Passage", 1), ph_option_vanilla_caves(state, player)])])]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 1)])]);
  }
  function ph_can_reach_mp2_top(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mountain Passage", 2), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 1)])]);
  }
  function ph_mp2_bypass(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mountain Passage", 3), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 2)]), ph_option_hard_logic(state, player)]);
  }
  function ph_mp2_bypass_fore(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mountain Passage", 3), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 2)]), P.all([P.any([ph_option_vanilla_caves(state, player), ph_option_keys_in_own_dungeon(state, player)]), ph_has_small_keys(state, player, "Mountain Passage", 2), P.any([!P.truthy(ph_is_ut(state, player)), ph_option_smart_key_logic(state, player)])])]);
  }
  function ph_mp3(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mountain Passage", 3), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 1)]), P.all([ph_option_smart_key_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 1), ph_option_keys_in_own_dungeon(state, player)]), P.all([ph_option_keys_in_own_dungeon(state, player), !P.truthy(ph_is_ut(state, player)), ph_mercay_passage_rat(state, player)])]);
  }
  function ph_mp3_back(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mountain Passage", 3), P.all([P.any([ph_option_vanilla_caves(state, player)]), ph_has_small_keys(state, player, "Mountain Passage", 2)]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mountain Passage", 1)])]);
  }
  function ph_mercay_passage_rat(state, player) {
    return P.any([ph_can_kill_bat(state, player), P.all([ph_clever_pots(state, player), ph_option_vanilla_caves(state, player)])]);
  }
  function ph_nyave_fight(state, player) {
    return P.any([ph_has_cave_damage(state, player), ph_clever_pots(state, player)]);
  }
  function ph_gust_ledge(state, player) {
    return P.any([ph_has_shovel(state, player), P.all([ph_can_grapple_glitch(state, player), ph_has_chus(state, player)])]);
  }
  function ph_bannan_scroll(state, player) {
    return P.all([P.m(state, "has", ["_wayfarer_trade", player]), ph_can_pass_sea_monsters(state, player)]);
  }
  function ph_bannan_sea_monster(state, player) {
    return P.all([ph_require_sea_chart(state, player, "NW"), P.any([ph_can_pass_sea_monsters(state, player), ph_UT_glitched_logic(state, player), !P.truthy(P.m(state, "has", ["_wayfarer_trade", player]))])]);
  }
  function ph_ss_wayfarer(state, player) {
    return P.all([ph_has_wood_heart(state, player), P.m(state, "has", ["_wayfarer_gift", player])]);
  }
  function ph_salvage_courage_crest(state, player) {
    return P.all([ph_has_courage_crest(state, player), ph_has_salvage(state, player)]);
  }
  function ph_can_enter_ocean_sw_west(state, player) {
    return P.any([ph_has_cannon(state, player), ph_has_frog_phi(state, player)]);
  }
  function ph_enter_se_ocean(state, player) {
    return ph_has_sea_chart(state, player, "SE");
  }
  function ph_salvage_behind_bannan(state, player) {
    return P.all([ph_has_salvage(state, player), ph_has_sea_chart(state, player, "NW")]);
  }
  function ph_oshus_gem(state, player) {
    return P.any([ph_can_make_phantom_sword(state, player), P.all([P.m(state, "has", ["_beat_tow", player]), (P.cmp("Temple of Wind", "not in", P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "excluded_dungeons")))])]);
  }
  function ph_ice_field(state, player) {
    return P.any([P.all([ph_can_kill_dark_yook(state, player), ph_has_bombs(state, player)]), P.m(state, "has", ["_beat_toi", player])]);
  }
  function ph_ruins_lower_water(state, player) {
    return P.m(state, "has", ["_ruins_lower_water", player]);
  }
  function ph_ruins_geozards(state, player) {
    return P.any([ph_has_cave_damage(state, player), ph_ruins_lower_water(state, player)]);
  }
  function ph_ruins_stalfos_n(state, player) {
    return P.any([ph_ruins_stalfos_s(state, player), ph_option_hard_logic(state, player)]);
  }
  function ph_ruins_stalfos_s(state, player) {
    return P.any([ph_ruins_lower_water(state, player), ph_can_kill_bat(state, player)]);
  }
  function ph_tof_maze(state, player) {
    return P.any([ph_has_small_keys(state, player, "Temple of Fire", 1), ph_tof_1f_key_ut(state, player)]);
  }
  function ph_tof_1f_key_ut(state, player) {
    return P.all([ph_ut_small_key_own_dungeon(state, player), ph_can_kill_bat(state, player)]);
  }
  function ph_tof_3f(state, player) {
    return P.all([P.any([ph_has_small_keys(state, player, "Temple of Fire", 2), ph_ut_small_key_own_dungeon(state, player)]), P.any([ph_has_boomerang(state, player), ph_has_hammer(state, player), ph_clever_bombs(state, player), P.all([ph_option_hard_logic(state, player), ph_has_chus(state, player), P.any([ph_has_bow(state, player), ph_has_grapple(state, player)])])])]);
  }
  function ph_tof_key_drop(state, player) {
    return P.any([ph_has_boomerang(state, player), P.all([ph_has_grapple(state, player), ph_option_hard_logic(state, player)])]);
  }
  function ph_tof_3f_key_door(state, player) {
    return P.all([P.any([ph_has_small_keys(state, player, "Temple of Fire", 3), P.all([ph_ut_small_key_own_dungeon(state, player), ph_tof_key_drop(state, player)])])]);
  }
  function ph_tof_enter_blaaz(state, player) {
    return P.any([ph_has_boss_key(state, player, "Temple of Fire"), P.all([ph_ut_boss_key_own_dungeon(state, player), ph_has_boomerang(state, player)])]);
  }
  function ph_tof_blaaz(state, player) {
    return P.all([ph_has_sword(state, player), ph_has_boomerang(state, player)]);
  }
  function ph_tow_b1(state, player) {
    return P.any([ph_can_hammer_clip(state, player), ph_can_kill_bat(state, player)]);
  }
  function ph_tow_key_door(state, player) {
    return P.any([ph_has_small_keys(state, player, "Temple of Wind"), ph_wind_temple_key_ut(state, player)]);
  }
  function ph_tow_enter_cyclok(state, player) {
    return P.all([ph_has_bombs(state, player), P.any([ph_has_boss_key(state, player, "Temple of Wind"), P.all([ph_ut_boss_key_own_dungeon(state, player), ph_has_shovel(state, player), ph_wind_temple_key_ut(state, player)])])]);
  }
  function ph_wind_temple_key_ut(state, player) {
    return P.all([ph_has_shovel(state, player), P.any([P.all([ph_has_bombs(state, player), ph_ut_small_key_own_dungeon(state, player)]), ph_option_keys_vanilla(state, player)])]);
  }
  function ph_can_enter_toc(state, player) {
    return P.all([ph_has_damage(state, player), P.any([ph_has_boomerang(state, player), ph_has_bow(state, player)])]);
  }
  function ph_toc_grapple_chest(state, player) {
    return P.any([ph_has_grapple(state, player), ph_can_boomerang_return(state, player)]);
  }
  function ph_toc_switch_1(state, player) {
    return P.all([ph_has_explosives(state, player), ph_has_mid_range(state, player)]);
  }
  function ph_toc_beamos_ut(state, player) {
    return P.all([ph_ut_pedestals_vanilla(state, player), ph_has_bow(state, player)]);
  }
  function ph_toc_crystal_south_abstract(state, player) {
    return P.all([!P.truthy(ph_option_pedestals_vanilla(state, player)), ph_has_shape_crystal(state, player, "Temple of Courage", "Square", "South")]);
  }
  function ph_toc_crystal_south(state, player) {
    return P.all([ph_has_bow(state, player), ph_has_shape_crystal(state, player, "Temple of Courage", "Square", "South")]);
  }
  function ph_toc_spike_corridor(state, player) {
    return P.all([ph_has_explosives(state, player), ph_has_bow(state, player)]);
  }
  function ph_toc_key_door_1(state, player) {
    return P.all([ph_has_damage(state, player), P.any([ph_toc_key_doors(state, player, 3, 1), P.all([ph_option_not_glitched_logic(state, player), ph_ut_small_key_own_dungeon(state, player), P.any([ph_has_explosives(state, player), ph_option_keys_vanilla(state, player)])])])]);
  }
  function ph_toc_key_door_2(state, player) {
    return P.any([ph_toc_key_doors(state, player, 3, 3), P.all([ph_toc_key_doors(state, player, 3, 2), P.any([ph_option_pedestals_vanilla_any(state, player)])]), P.all([ph_UT_glitched_logic(state, player), ph_has_hammer(state, player), ph_toc_key_doors(state, player, 1, 2)]), P.all([ph_option_not_glitched_logic(state, player), ph_option_smart_key_logic(state, player), P.any([P.all([ph_ut_small_key_own_dungeon(state, player), ph_has_explosives(state, player), ph_has_grapple(state, player), ph_has_bow(state, player)]), P.all([ph_ut_small_key_vanilla_location(state, player), P.any([ph_has_explosives(state, player), P.all([ph_has_bow(state, player), ph_has_grapple(state, player)])])])])])]);
  }
  function ph_toc_key_door_3(state, player) {
    return P.any([ph_has_small_keys(state, player, "Temple of Courage", 3), P.all([ph_option_smart_key_logic(state, player), ph_toc_all_checks_door_3(state, player)]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Courage", 1), ph_has_hammer(state, player)]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Courage", 2), ph_has_grapple(state, player)])]);
  }
  function ph_toc_all_checks_door_3(state, player) {
    return P.any([P.all([ph_ut_small_key_own_dungeon(state, player), ph_has_bow(state, player), ph_has_explosives(state, player)]), P.all([ph_ut_small_key_vanilla_location(state, player), P.any([ph_can_hammer_clip(state, player), P.all([ph_has_bow(state, player), P.any([ph_has_grapple(state, player), ph_has_explosives(state, player)])])])])]);
  }
  function ph_toc_boss_key(state, player) {
    return P.any([ph_has_boss_key(state, player, "Temple of Courage"), P.all([ph_ut_boss_key_own_dungeon(state, player), ph_toc_all_checks_door_3])]);
  }
  function ph_toc_key_doors(state, player, glitched, not_glitched) {
    return P.any([P.all([ph_option_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Courage", glitched)]), P.all([ph_option_not_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Courage", not_glitched)])]);
  }
  function ph_toc_final_switch_state(state, player) {
    return P.any([ph_has_bow(state, player), ph_toc_key_doors(state, player, 2, 1)]);
  }
  function ph_has_ghost_ship_access(state, player) {
    return P.all([ph_require_sea_chart(state, player, "NW"), P.any([P.all([ph_has_spirit(state, player, "Power"), ph_has_spirit(state, player, "Wisdom"), ph_has_spirit(state, player, "Courage"), ph_option_fog_vanilla(state, player)]), ph_option_fog_open(state, player)])]);
  }
  function ph_has_gs_triangle_crystal(state, player) {
    return P.any([ph_has_shape_crystal(state, player, "Ghost Ship", "Triangle"), P.all([ph_option_smart_key_logic(state, player), ph_option_pedestals_vanilla_any(state, player)])]);
  }
  function ph_ghost_ship_barrel(state, player) {
    return P.any([P.all([ph_has_bombs(state, player), ph_option_hard_logic(state, player)]), ph_has_hammer(state, player), ph_has_boomerang(state, player), ph_has_grapple(state, player), ph_has_shape_crystal(state, player, "Ghost Ship", "Round")]);
  }
  function ph_beat_ghost_ship(state, player) {
    return P.m(state, "has", ["_beat_ghost_ship", player]);
  }
  function ph_goron_shortcut(state, player) {
    return P.any([ph_can_hammer_clip(state, player)]);
  }
  function ph_goron_south_reverse(state, player) {
    return P.any([ph_has_explosives(state, player)]);
  }
  function ph_goron_entrance(state, player) {
    return P.any([P.all([ph_has_shovel(state, player), P.any([ph_has_explosives(state, player), ph_has_hammer(state, player)])]), P.all([ph_option_glitched_logic(state, player), ph_has_bow(state, player), ph_has_grapple(state, player), ph_has_chus(state, player)])]);
  }
  function ph_goron_chus(state, player) {
    return P.any([P.all([ph_has_shovel(state, player), P.any([P.all([ph_has_hammer(state, player), ph_option_hard_logic(state, player)]), ph_has_bow(state, player), ph_has_grapple(state, player)])]), ph_can_hammer_clip(state, player)]);
  }
  function ph_meet_all_gorons(state, player) {
    return P.all([P.m(state, "has", ["_goron_chus", player]), P.m(state, "has", ["_goron_bridge", player])]);
  }
  function ph_gt_b1(state, player) {
    return P.all([ph_has_explosives(state, player), ph_can_kill_eye_brute(state, player), P.any([ph_has_sword(state, player), ph_option_hard_logic(state, player)])]);
  }
  function ph_gt_b2_back(state, player) {
    return P.any([ph_has_explosives(state, player), ph_has_boomerang(state, player)]);
  }
  function ph_gt_enter_dongo(state, player) {
    return P.any([ph_has_boss_key(state, player, "Goron Temple"), P.all([ph_ut_boss_key_own_dungeon(state, player), ph_has_chus(state, player)])]);
  }
  function ph_can_beat_dongo(state, player) {
    return P.all([ph_has_sword(state, player), ph_has_chus(state, player)]);
  }
  function ph_toi_2f(state, player) {
    return P.any([ph_has_explosives(state, player), ph_has_boomerang(state, player)]);
  }
  function ph_toi_3f(state, player) {
    return P.any([ph_has_range(state, player), ph_has_bombs(state, player)]);
  }
  function ph_toi_3f_switch(state, player) {
    return P.any([ph_has_bombs(state, player), P.all([ph_option_hard_logic(state, player), P.any([ph_has_chus(state, player), ph_has_boomerang(state, player)])])]);
  }
  function ph_toi_shortcut(state, player) {
    return P.all([ph_can_hammer_clip(state, player), ph_has_grapple(state, player)]);
  }
  function ph_toi_b1(state, player) {
    return P.any([P.all([ph_has_explosives(state, player), ph_has_grapple(state, player)]), ph_has_hammer(state, player)]);
  }
  function ph_toi_3f_boomerang(state, player) {
    return P.all([ph_quick_switches(state, player), P.any([ph_has_boomerang(state, player), ph_has_grapple(state, player)])]);
  }
  function ph_toi_b2(state, player) {
    return P.all([ph_has_bow(state, player), ph_has_grapple(state, player), P.any([P.all([P.m(state, "has", ["_toi_b1_switch", player]), ph_quick_switches(state, player), P.any([ph_option_hard_logic(state, player), ph_has_hammer(state, player)])]), P.all([ph_can_bcl(state, player), ph_has_boomerang(state, player)])])]);
  }
  function ph_toi_miniboss(state, player) {
    return P.all([ph_has_grapple(state, player), ph_can_kill_dark_yook(state, player)]);
  }
  function ph_toi_key_door_1_ut(state, player) {
    return P.any([ph_toi_all_key_doors_ut(state, player), P.all([ph_option_not_glitched_logic(state, player), ph_quick_switches(state, player), P.any([ph_has_boomerang(state, player), ph_has_grapple(state, player)]), P.any([ph_has_bombs(state, player), P.and_(() => ph_has_chus(state, player), () => ph_option_hard_logic(state, player))]), P.any([ph_ut_small_key_vanilla_location(state, player), P.all([ph_ut_small_key_own_dungeon(state, player), ph_has_explosives(state, player)])])])]);
  }
  function ph_toi_key_door_1(state, player) {
    return P.any([ph_toi_key_doors(state, player, 3, 1), P.all([ph_option_smart_key_logic(state, player), ph_toi_key_door_1_ut(state, player)]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Ice", 1)])]);
  }
  function ph_toi_all_key_doors_ut(state, player) {
    return P.all([ph_option_smart_key_logic(state, player), ph_ut_small_key_own_dungeon(state, player), ph_has_grapple(state, player), ph_has_explosives(state, player), ph_has_bow(state, player), ph_quick_switches(state, player)]);
  }
  function ph_toi_boss_door(state, player) {
    return P.any([ph_has_boss_key(state, player, "Temple of Ice"), P.all([ph_ut_boss_key_own_dungeon(state, player), ph_toi_all_key_doors_ut(state, player)])]);
  }
  function ph_toi_b2_switch_room(state, player) {
    return P.any([ph_has_boomerang(state, player), ph_has_hammer(state, player), ph_has_explosives(state, player)]);
  }
  function ph_toi_key_doors(state, player, glitched, not_glitched = null) {
    not_glitched = (P.truthy((P.cmp(not_glitched, "==", null))) ? glitched : not_glitched);
    return P.any([P.all([ph_option_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Ice", glitched)]), P.all([ph_option_not_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Ice", not_glitched)])]);
  }
  function ph_toi_key_door_2(state, player) {
    return P.any([ph_toi_key_doors(state, player, 3, 2), ph_toi_all_key_doors_ut(state, player), P.all([ph_option_not_glitched_logic(state, player), ph_ut_small_key_own_dungeon(state, player), ph_quick_switches(state, player)]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Ice", 1)])]);
  }
  function ph_toi_key_door_3(state, player) {
    return P.any([ph_toi_key_doors(state, player, 3), ph_toi_all_key_doors_ut(state, player), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Temple of Ice", 1), ph_has_hammer(state, player), ph_has_grapple(state, player), ph_has_explosives(state, player)])]);
  }
  function ph_toi_b2_north(state, player) {
    return P.all([ph_can_kill_yook(state, player), ph_has_grapple(state, player), ph_can_hit_spin_switches(state, player)]);
  }
  function ph_gleeok(state, player) {
    return P.all([ph_has_grapple(state, player), P.any([ph_has_sword(state, player), P.m(state, "has", ["Bombs (Progressive)", player, 2]), ph_has_hammer(state, player)])]);
  }
  function ph_mutoh_entrance(state, player) {
    return P.any([ph_can_hammer_clip(state, player), ph_has_explosives(state, player), P.all([ph_has_hammer(state, player), ph_option_hard_logic(state, player)]), P.all([ph_has_boomerang(state, player), P.any([ph_has_bow(state, player), ph_has_sword(state, player)])])]);
  }
  function ph_mutoh_water(state, player) {
    return P.any([P.all([P.any([ph_mutoh_key_doors(state, player, 2, 1), ph_ut_small_key_own_dungeon(state, player)]), ph_has_bow(state, player), P.any([ph_has_boomerang(state, player), ph_has_beam_sword(state, player)])]), ph_can_arrow_despawn(state, player), P.all([ph_has_beam_sword(state, player), ph_has_explosives(state, player), ph_option_glitched_logic(state, player)])]);
  }
  function ph_mutoh_key_doors(state, player, glitched, not_glitched) {
    return P.any([P.all([ph_option_glitched_logic(state, player), ph_has_small_keys(state, player, "Mutoh's Temple", glitched)]), P.all([ph_option_not_glitched_logic(state, player), ph_has_small_keys(state, player, "Mutoh's Temple", not_glitched)]), P.all([ph_UT_glitched_logic(state, player), ph_has_small_keys(state, player, "Mutoh's Temple", 1)])]);
  }
  function ph_mutoh_bk_chest(state, player) {
    return P.any([ph_has_small_keys(state, player, "Mutoh's Temple", 2), ph_ut_small_key_own_dungeon(state, player), P.all([ph_UT_glitched_logic(state, player), P.any([ph_has_small_keys(state, player, "Mutoh's Temple", 1), ph_has_explosives(state, player)])])]);
  }
  function ph_mutoh_boss_door(state, player) {
    return P.any([ph_has_boss_key(state, player, "Mutoh's Temple"), P.all([ph_ut_boss_key_own_dungeon(state, player), ph_mutoh_bk_chest(state, player)])]);
  }
  function ph_totok_blue_warp(state, player) {
    return P.all([ph_goal_option_warp(state, player), ph_has_required_metals(state, player)]);
  }
  function ph_totok_bellum_staircase(state, player) {
    return ph_has_required_metals(state, player);
  }
  function ph_can_beat_bellum(state, player) {
    return P.all([ph_has_grapple(state, player), ph_has_phantom_sword(state, player), ph_has_bow(state, player), ph_has_spirit(state, player, "Courage")]);
  }
  function ph_can_beat_ghost_ship_fight(state, player) {
    return ph_has_cannon(state, player);
  }
  function ph_can_beat_bellumbeck(state, player) {
    return P.all([ph_has_phantom_sword(state, player), ph_has_spirit(state, player, "Courage")]);
  }
  function ph_bellumbeck_quick_finish(state, player) {
    return P.all([ph_can_beat_bellumbeck(state, player), ph_has_required_metals(state, player), ph_goal_option_spawn_bellumbeck(state, player)]);
  }
  function ph_win_on_metals(state, player) {
    return P.all([ph_has_required_metals(state, player), ph_goal_option_instant_goal(state, player)]);
  }
  function ph_temp_goal(state, player) {
    return P.all([ph_has_sea_chart(state, player, "SW"), ph_has_phantom_sword(state, player), ph_has_courage_crest(state, player)]);
  }
  function ph_time_1f(state, player) {
    return 0;
  }
  function ph_time_b1(state, player) {
    return P.add(ph_time_1f(state, player), 1);
  }
  function ph_time_b2(state, player) {
    return P.add(ph_time_b1(state, player), 6);
  }
  function ph_time_b3(state, player) {
    if (P.truthy(ph_can_hit_switches(state, player))) {
      return P.add(ph_time_b2(state, player), 10);
    }
    else {
      if (P.truthy(ph_clever_pots(state, player))) {
        return P.add(ph_time_b2(state, player), 30);
      }
    }
    return 6000;
  }
  function ph_totok_small_keys(state, player, base_count) {
    let sub;
    sub = 0;
    if (P.truthy(P.and_(() => (P.cmp(base_count, ">=", 2)), () => ph_UT_glitched_logic(state, player), () => !P.truthy(P.m(state, "has", ["_UT_got_chart", player]))))) {
      sub = P.add(sub, 1);
    }
    if (P.truthy(P.all([(P.cmp(base_count, ">=", 5)), P.any([ph_has_grapple(state, player), P.all([!P.truthy(ph_option_pedestals_vanilla(state, player)), P.any([ph_UT_glitched_logic(state, player), ph_option_hard_logic(state, player), !P.truthy(ph_option_pedestals_abstract_vanilla(state, player))])])])]))) {
      sub = P.add(sub, 1);
    }
    return ph_has_small_keys(state, player, "Temple of the Ocean King", P.sub(base_count, sub));
  }
  function ph_time_b4(state, player) {
    if (P.truthy(ph_has_grapple(state, player))) {
      return P.add(ph_time_b3(state, player), 8);
    }
    else {
      if (P.truthy(ph_option_pedestals_vanilla_any(state, player))) {
        if (P.truthy(P.all([P.any([ph_totok_small_keys(state, player, 4), P.all([ph_option_hard_logic(state, player), ph_option_pedestals_abstract_vanilla(state, player)])]), P.any([ph_has_force_gems(state, player, 3, 3), ph_option_smart_key_logic(state, player)])]))) {
          if (P.truthy(ph_option_pedestals_vanilla_any(state, player))) {
            return P.add(ph_time_b3(state, player), 60);
          }
          else {
            if (P.truthy(ph_option_hard_logic(state, player))) {
              return P.add(ph_time_b3(state, player), 5);
            }
            else {
              return P.add(ph_time_b3(state, player), 40);
            }
          }
        }
      }
      else {
        if (P.truthy(P.and_(() => ph_option_pedestals_anywhere(state, player), () => ph_has_force_gems(state, player, 3, 3)))) {
          return P.add(ph_time_b3(state, player), 5);
        }
      }
    }
    return 6000;
  }
  function ph_time_b5(state, player) {
    if (P.truthy(ph_has_bow(state, player))) {
      return P.add(ph_time_b4(state, player), 12);
    }
    else {
      if (P.truthy(ph_has_mid_range_pots(state, player))) {
        return P.add(ph_time_b4(state, player), 25);
      }
    }
    return 6000;
  }
  function ph_time_b6(state, player) {
    if (P.truthy(ph_can_hit_bombchu_switches(state, player))) {
      return P.add(ph_time_b5(state, player), 15);
    }
    else {
      if (P.truthy(P.all([ph_can_kill_bubble(state, player), P.any([ph_has_mid_range(state, player), ph_clever_bombs(state, player)])]))) {
        return P.add(ph_time_b5(state, player), 25);
      }
    }
    return 6000;
  }
  function ph_time_b7(state, player) {
    return P.add(ph_time_b6(state, player), 10);
  }
  function ph_time_b7_g(state, player) {
    if (P.truthy(ph_has_grapple(state, player))) {
      return P.add(ph_time_b7(state, player), 10);
    }
    return 6000;
  }
  function ph_time_b8(state, player) {
    return P.min(P.add(ph_time_b7(state, player), 20), ph_time_b8_shortcut(state, player));
  }
  function ph_time_b8_shortcut(state, player) {
    let comp;
    comp = [6000];
    if (P.truthy(ph_totok_small_keys(state, player, 6))) {
      comp = P.add(comp, [P.add(ph_time_b7_g(state, player), 5)]);
    }
    return P.min(comp);
  }
  function ph_time_b9_shortcut(state, player) {
    return P.add(ph_time_b8_shortcut(state, player), 2);
  }
  function ph_time_b9(state, player) {
    return P.min(P.add(ph_time_b8(state, player), 10), ph_time_b9_shortcut(state, player));
  }
  function ph_time_b7_e(state, player) {
    return P.add(ph_time_b8(state, player), 7);
  }
  function ph_time_b8_1c(state, player) {
    let comp;
    comp = [P.add(ph_time_b7_g(state, player), 20)];
    if (P.truthy(ph_can_hit_switches(state, player))) {
      P.m(comp, "append", [P.add(ph_time_b7_e(state, player), 35)]);
    }
    return P.min(comp);
  }
  function ph_time_b8_2c(state, player) {
    return P.add(ph_time_b8_1c(state, player), 20);
  }
  function ph_time_b9_1c(state, player) {
    let comp;
    comp = [6000];
    if (P.truthy(ph_can_hit_bombchu_switches(state, player))) {
      comp = P.add(comp, [P.add(ph_time_b8_1c(state, player), 10)]);
      comp = P.add(comp, [ph_time_b9_shortcut(state, player)]);
    }
    if (P.truthy(P.or_(() => ph_has_explosives(state, player), () => ph_can_hit_bombchu_switches(state, player)))) {
      comp = P.add(comp, [P.add(ph_time_b8_2c(state, player), 40)]);
    }
    return P.min(comp);
  }
  function ph_time_b9_2c(state, player) {
    let comp;
    comp = [6000];
    if (P.truthy(P.or_(() => ph_has_explosives(state, player), () => ph_can_hit_bombchu_switches(state, player), () => ph_totok_b9_abstract_triangle(state, player)))) {
      [P.m(comp, "append", [P.add(ph_time_b8_2c(state, player), 70)])];
    }
    if (P.truthy(ph_totok_phantom_steal_object(state, player))) {
      P.m(comp, "append", [P.add(ph_time_b9_1c(state, player), 25)]);
    }
    if (P.truthy(ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Square", "West"))) {
      P.m(comp, "append", [ph_time_b8_2c(state, player)]);
    }
    return P.min(comp);
  }
  function ph_totok_b9_all_crystals(state, player) {
    return P.all([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Round", "B9"), ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Triangle", "B9"), ph_totok_b9_square_crystal(state, player, "Center")]);
  }
  function ph_time_b10(state, player) {
    return P.min([P.add(ph_time_b9_2c(state, player), 35), (P.truthy(ph_totok_b9_square_crystal(state, player, "Center")) ? P.add(ph_time_b9_1c(state, player), 50) : 6000), (P.truthy(P.and_(() => ph_totok_b9_all_crystals(state, player), () => !P.truthy(ph_option_pedestals_vanilla(state, player)))) ? P.add(ph_time_b9_2c(state, player), 5) : 6000)]);
  }
  function ph_time_b11(state, player) {
    let time;
    time = (P.truthy(ph_has_chus(state, player)) ? 25 : 40);
    return P.add(ph_time_b10(state, player), time);
  }
  function ph_time_b12(state, player) {
    if (P.truthy(ph_has_shovel(state, player))) {
      return P.add(ph_time_b11(state, player), 55);
    }
    return 6000;
  }
  function ph_time_b12_h(state, player) {
    if (P.truthy(ph_has_hammer(state, player))) {
      return P.add(ph_time_b11(state, player), 2);
    }
    return 6000;
  }
  function ph_time_b13(state, player) {
    return P.min(P.add(ph_time_b12(state, player), 60), P.add(ph_time_b12_h(state, player), 50), (P.truthy(ph_totok_b12_abstract_pedestals(state, player, 3)) ? P.add(ph_time_b12(state, player), 20) : 6000), (P.truthy(ph_totok_b12_abstract_pedestals(state, player, 3)) ? P.add(ph_time_b12_h(state, player), 10) : 6000));
  }
  function ph_totok_has_floor_time(state, player, room, time = 0) {
    let floor_time;
    floor_time = P.at(floor_lookup, room)(state, player);
    if (P.truthy((P.cmp(floor_time, ">=", 6000)))) {
      return false;
    }
    room = (P.truthy((P.cmp(type(room), "==", str))) ? 7 : room);
    return ph_has_time(state, player, P.add(P.at(floor_lookup, room)(state, player), time), room);
  }
  function ph_totok_1f(state, player) {
    return ph_totok_has_floor_time(state, player, 0);
  }
  function ph_totok_1f_chest(state, player) {
    return ph_totok_has_floor_time(state, player, 0, 5);
  }
  function ph_totok_1f_chart(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 0, 15), P.any([ph_totok_small_keys(state, player, 1), ph_totok_b1_all_checks_ut(state, player)])]);
  }
  function ph_totok_b1(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 1), ph_has_spirit(state, player, "Power")]);
  }
  function ph_totok_b1_key(state, player) {
    let time;
    if (P.truthy(P.or_(() => ph_has_explosives(state, player), () => ph_has_grapple(state, player)))) {
      time = 15;
    }
    else {
      if (P.truthy(ph_has_boomerang(state, player))) {
        time = 25;
      }
      else {
        return false;
      }
    }
    return ph_totok_has_floor_time(state, player, 1, time);
  }
  function ph_totok_b1_phantom(state, player) {
    return P.any([P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, 1, 10)]), P.all([ph_can_kill_phantoms(state, player), ph_totok_has_floor_time(state, player, 1, 30)])]);
  }
  function ph_totok_b1_bow(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 1, 12), ph_has_bow(state, player), ph_has_grapple(state, player)]);
  }
  function ph_totok_b2(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 2), P.any([ph_totok_small_keys(state, player, 2), ph_totok_b1_all_checks_ut(state, player)])]);
  }
  function ph_totok_b2_key(state, player) {
    let time;
    if (P.truthy(ph_has_explosives(state, player))) {
      time = 15;
    }
    else {
      if (P.truthy(ph_can_boomerang_return(state, player))) {
        time = 20;
      }
      else {
        if (P.truthy(ph_clever_pots(state, player))) {
          time = 70;
        }
        else {
          return false;
        }
      }
    }
    return ph_totok_has_floor_time(state, player, 2, time);
  }
  function ph_totok_b2_phantom(state, player) {
    return P.all([ph_has_phantom_sword(state, player), P.any([ph_has_mid_range(state, player), ph_has_explosives(state, player)]), ph_totok_has_floor_time(state, player, 2, 20)]);
  }
  function ph_totok_b2_chu(state, player) {
    return P.all([ph_can_hit_bombchu_switches(state, player), ph_totok_has_floor_time(state, player, 2, 20)]);
  }
  function ph_totok_b3(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 3), P.any([ph_totok_small_keys(state, player, 3), ph_totok_b2_all_checks_ut(state, player)])]);
  }
  function ph_totok_b3_nw(state, player) {
    return ph_totok_has_floor_time(state, player, 3, 5);
  }
  function ph_totok_b3_se(state, player) {
    return ph_totok_has_floor_time(state, player, 3, 10);
  }
  function ph_totok_b3_sw(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 3, 7), P.any([ph_totok_small_keys(state, player, 4), ph_totok_b4_all_checks_ut(state, player)])]);
  }
  function ph_totok_b3_bow(state, player) {
    let time;
    if (P.truthy(ph_has_bow(state, player))) {
      if (P.truthy(ph_has_shovel(state, player))) {
        time = 20;
      }
      else {
        time = 25;
      }
      return ph_totok_has_floor_time(state, player, 3, time);
    }
    return false;
  }
  function ph_totok_b3_key(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 3, 5), ph_totok_phantom_steal_object(state, player)]);
  }
  function ph_totok_b3_phantom(state, player) {
    let time;
    if (P.truthy(ph_has_grapple(state, player))) {
      if (P.truthy(ph_has_phantom_sword(state, player))) {
        if (P.truthy(ph_has_shovel(state, player))) {
          time = 15;
        }
        else {
          time = 20;
        }
      }
      else {
        if (P.truthy(ph_can_kill_phantoms_traps(state, player))) {
          time = 35;
        }
        else {
          return false;
        }
      }
      return ph_totok_has_floor_time(state, player, 3, time);
    }
    return false;
  }
  function ph_totok_b35(state, player) {
    return ph_totok_has_floor_time(state, player, 4);
  }
  function ph_totok_b4(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 4), ph_has_spirit(state, player, "Wisdom")]);
  }
  function ph_totok_b4_key(state, player) {
    let time;
    time = 0;
    if (P.truthy(ph_can_boomerang_return(state, player))) {
      time = 6;
    }
    else {
      if (P.truthy(ph_can_hit_bombchu_switches(state, player))) {
        if (P.truthy(ph_has_bow(state, player))) {
          time = 12;
        }
        else {
          if (P.truthy(ph_has_mid_range_pots(state, player))) {
            time = 20;
          }
        }
      }
      else {
        if (P.truthy(ph_has_bombs(state, player))) {
          if (P.truthy(ph_has_bow(state, player))) {
            time = 20;
          }
          else {
            if (P.truthy(ph_has_mid_range_pots(state, player))) {
              time = 40;
            }
          }
        }
      }
    }
    if (P.truthy(!P.truthy(time))) {
      return false;
    }
    return ph_totok_has_floor_time(state, player, 4, time);
  }
  function ph_totok_b4_eyes(state, player) {
    let time;
    time = 0;
    if (P.truthy(ph_can_kill_phantom_eyes(state, player))) {
      if (P.truthy(ph_has_bow(state, player))) {
        time = 25;
      }
      else {
        if (P.truthy(ph_has_mid_range_pots(state, player))) {
          time = 40;
        }
      }
    }
    if (P.truthy(!P.truthy(time))) {
      return false;
    }
    return ph_totok_has_floor_time(state, player, 4, time);
  }
  function ph_totok_b4_phantom(state, player) {
    let time;
    time = 0;
    if (P.truthy(ph_has_phantom_sword(state, player))) {
      if (P.truthy(ph_has_bow(state, player))) {
        time = 15;
      }
      else {
        if (P.truthy(ph_has_mid_range_pots(state, player))) {
          time = 25;
        }
      }
    }
    if (P.truthy(!P.truthy(time))) {
      return false;
    }
    return ph_totok_has_floor_time(state, player, 4, time);
  }
  function ph_totok_b5(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 5), P.any([ph_totok_b4_all_checks_ut(state, player), ph_totok_b5_key_count(state, player)])]);
  }
  function ph_totok_b5_key_count(state, player) {
    return ph_totok_small_keys(state, player, 5);
  }
  function ph_totok_b5_alt(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 5), ph_can_hit_bombchu_switches(state, player), P.any([ph_totok_b4_all_checks_ut(state, player), ph_totok_b5_key_count(state, player)])]);
  }
  function ph_totok_b5_chest(state, player) {
    return P.all([ph_can_kill_bubble(state, player), P.any([ph_has_mid_range_pots(state, player), ph_clever_bombs(state, player)]), ph_totok_has_floor_time(state, player, 5, 25)]);
  }
  function ph_totok_b5_alt_chest(state, player) {
    return P.all([P.any([ph_has_shovel(state, player), ph_has_grapple(state, player)]), ph_totok_has_floor_time(state, player, 5, 7)]);
  }
  function ph_totok_b6(state, player) {
    return ph_totok_has_floor_time(state, player, 6);
  }
  function ph_totok_b6_bow(state, player) {
    return P.all([ph_has_bow(state, player), ph_totok_has_floor_time(state, player, 6, 10)]);
  }
  function ph_totok_b6_phantom(state, player) {
    return P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, 6, 15)]);
  }
  function ph_totok_b6_crest(state, player) {
    return P.all([ph_has_sea_chart(state, player, "SW"), ph_totok_has_floor_time(state, player, 6, 10)]);
  }
  function ph_totok_b7(state, player) {
    return P.all([ph_has_triforce_crest(state, player), ph_totok_has_floor_time(state, player, 7)]);
  }
  function ph_totok_b7_crystal(state, player) {
    return P.any([P.all([ph_has_grapple(state, player), ph_totok_has_floor_time(state, player, "7_g")]), P.all([ph_can_hit_switches(state, player), ph_totok_has_floor_time(state, player, "7_e", 15)])]);
  }
  function ph_totok_b7_switch_chest(state, player) {
    return P.all([ph_has_range(state, player), P.any([ph_totok_has_floor_time(state, player, "7_g", 15), ph_totok_has_floor_time(state, player, "7_e", 30)])]);
  }
  function ph_totok_b8(state, player) {
    return ph_totok_has_floor_time(state, player, 8);
  }
  function ph_totok_b8_phantom(state, player) {
    return P.any([P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, 8, 25)]), P.all([ph_can_kill_phantoms(state, player), ph_totok_has_floor_time(state, player, 8, 45)])]);
  }
  function ph_totok_b9(state, player) {
    return P.any([P.all([ph_can_hit_bombchu_switches(state, player), ph_totok_has_floor_time(state, player, "9_1c")]), P.all([ph_totok_has_floor_time(state, player, "9_2c"), P.any([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Triangle", "B8"), ph_ut_pedestals_vanilla(state, player)]), P.any([ph_has_explosives(state, player), !P.truthy(ph_option_pedestals_vanilla(state, player))])]), P.all([ph_totok_has_floor_time(state, player, "8_2c", 5), !P.truthy(ph_option_pedestals_vanilla(state, player)), ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Square", "West"), P.any([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Round", "B8"), ph_has_hammer(state, player)])])]);
  }
  function ph_totok_b7_phantom(state, player) {
    return P.any([P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, "7_e", 20)]), P.all([ph_can_kill_phantoms(state, player), ph_totok_has_floor_time(state, player, "7_e", 70)])]);
  }
  function ph_totok_b9_abstract_triangle(state, player) {
    return P.all([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Triangle", "B8"), !P.truthy(ph_option_pedestals_vanilla(state, player))]);
  }
  function ph_totok_b9_phantom(state, player) {
    let room;
    room = (P.truthy(P.or_(() => ph_can_hit_bombchu_switches(state, player), () => ph_totok_b9_abstract_triangle(state, player))) ? 9 : "9_1c");
    return P.any([P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, room, 12)]), P.all([ph_can_kill_phantoms_traps(state, player), ph_has_hammer(state, player), ph_totok_has_floor_time(state, player, room, 17)]), P.all([ph_can_kill_phantoms_traps(state, player), ph_has_bow(state, player), ph_has_boomerang(state, player), ph_totok_has_floor_time(state, player, room, 20)])]);
  }
  function ph_totok_b9_ghosts(state, player) {
    let room;
    room = (P.truthy(ph_can_hit_bombchu_switches(state, player)) ? 9 : "9_1c");
    return ph_totok_has_floor_time(state, player, room, 30);
  }
  function ph_ut_pedestals_vanilla(state, player) {
    return P.all([ph_option_smart_key_logic(state, player), ph_option_pedestals_vanilla(state, player)]);
  }
  function ph_totok_b9_square_crystal(state, player, diff) {
    return P.any([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Square", diff), P.band(ph_totok_phantom_steal_object(state, player), ph_option_pedestals_vanilla(state, player))]);
  }
  function ph_totok_b9_corner_chest(state, player) {
    return P.any([P.all([ph_totok_has_floor_time(state, player, "8_2c"), P.any([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Round", "B8"), ph_has_hammer(state, player), ph_ut_pedestals_vanilla(state, player)])]), P.all([P.any([ph_totok_has_floor_time(state, player, 9, 25), ph_totok_has_floor_time(state, player, "9_2c")]), P.any([ph_totok_b9_square_crystal(state, player, "West"), ph_has_grapple(state, player)])])]);
  }
  function ph_totok_b8_2_crystal_chest(state, player) {
    let time;
    time = (P.truthy(ph_option_pedestals_vanilla(state, player)) ? 30 : 15);
    return P.all([P.any([ph_has_explosives(state, player), !P.truthy(ph_option_pedestals_vanilla(state, player))]), ph_totok_has_floor_time(state, player, "8_2c", time), P.any([ph_ut_pedestals_vanilla(state, player), P.all([ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Round", "B8"), ph_has_shape_crystal(state, player, "Temple of the Ocean King", "Triangle", "B8")])])]);
  }
  function ph_totok_b10(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 10), P.any([ph_ut_pedestals_vanilla(state, player), ph_totok_b9_all_crystals(state, player)])]);
  }
  function ph_totok_b10_key(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 10, 10), ph_totok_phantom_steal_object(state, player)]);
  }
  function ph_totok_b10_phantom(state, player) {
    let time;
    time = 15;
    if (P.truthy(ph_has_phantom_sword(state, player))) {
      time = P.add(time, 15);
    }
    else {
      if (P.truthy(ph_can_kill_phantoms_traps(state, player))) {
        time = P.add(time, 30);
      }
      else {
        return false;
      }
    }
    return P.all([ph_has_explosives(state, player), ph_totok_has_floor_time(state, player, 10, time)]);
  }
  function ph_totok_b10_eye(state, player) {
    if (P.truthy(P.and_(() => ph_has_explosives(state, player), () => ph_has_grapple(state, player)))) {
      if (P.truthy(ph_has_chus(state, player))) {
        return ph_totok_has_floor_time(state, player, 10, 40);
      }
      return ph_totok_has_floor_time(state, player, 10, 45);
    }
    return false;
  }
  function ph_totok_b10_hammer(state, player) {
    if (P.truthy(P.and_(() => ph_has_explosives(state, player), () => ph_has_hammer(state, player)))) {
      if (P.truthy(ph_has_chus(state, player))) {
        return ph_totok_has_floor_time(state, player, 10, 20);
      }
      return ph_totok_has_floor_time(state, player, 10, 35);
    }
    return false;
  }
  function ph_totok_b11(state, player) {
    return P.all([ph_has_explosives(state, player), ph_totok_has_floor_time(state, player, 11), P.any([ph_totok_b10_all_checks_ut(state, player), ph_totok_small_keys(state, player, 6)])]);
  }
  function ph_totok_b11_phantom(state, player) {
    return P.all([ph_has_phantom_sword(state, player), ph_totok_has_floor_time(state, player, 11, 10)]);
  }
  function ph_totok_b11_eyes(state, player) {
    return ph_totok_has_floor_time(state, player, 11, 25);
  }
  function ph_totok_b12(state, player) {
    return P.any([ph_totok_has_floor_time(state, player, 12), ph_totok_has_floor_time(state, player, "12_h")]);
  }
  function ph_totok_b12_nw(state, player) {
    return P.any([ph_totok_has_floor_time(state, player, 12, 12), ph_totok_has_floor_time(state, player, "12_h", 15)]);
  }
  function ph_totok_b12_ne(state, player) {
    return P.any([ph_totok_has_floor_time(state, player, 12, 35), ph_totok_has_floor_time(state, player, "12_h", 15)]);
  }
  function ph_totok_b12_phantom(state, player) {
    return P.all([ph_has_phantom_sword(state, player), P.any([ph_totok_has_floor_time(state, player, 12, 55), ph_totok_has_floor_time(state, player, "12_h", 40)])]);
  }
  function ph_totok_b12_abstract_pedestals(state, player, count = 3) {
    return P.all([!P.truthy(ph_option_pedestals_vanilla(state, player)), P.any([ph_has_force_gems(state, player, 12, count)])]);
  }
  function ph_totok_b12_ghost(state, player) {
    return P.any([(P.truthy(ph_totok_b12_abstract_pedestals(state, player, 2)) ? ph_totok_has_floor_time(state, player, "12_h", 20) : false), (P.truthy(ph_totok_b12_abstract_pedestals(state, player, 2)) ? ph_totok_has_floor_time(state, player, 12, 20) : false), P.and_(() => ph_totok_has_floor_time(state, player, "12_h", 50), () => ph_option_pedestals_vanilla(state, player)), P.and_(() => ph_totok_has_floor_time(state, player, 12, 70), () => ph_option_pedestals_vanilla(state, player))]);
  }
  function ph_totok_b12_hammer(state, player) {
    return P.any([ph_totok_has_floor_time(state, player, "12_h", 10), P.and_(() => ph_option_hard_logic(state, player), () => ph_totok_has_floor_time(state, player, 12, 20))]);
  }
  function ph_totok_b13(state, player) {
    return P.all([ph_totok_has_floor_time(state, player, 13), P.any([P.all([ph_has_force_gems(state, player, 12, 2), P.any([ph_totok_phantom_steal_object(state, player), ph_has_force_gems(state, player, 12, 3)])]), ph_ut_pedestals_vanilla(state, player)])]);
  }
  function ph_totok_b13_chest(state, player) {
    return ph_totok_has_floor_time(state, player, 13, 5);
  }
  function ph_has(state, player, item) {
    return P.m(state, "has", [item, player]);
  }
  function ph_option_global_switch_state(state, player) {
    return (P.cmp(P.attr(P.attr(P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options"), "switch_state_behaviour"), "value"), "==", 2));
  }
  function ph_option_local_switch_state(state, player) {
    return !P.truthy(ph_option_global_switch_state(state, player));
  }
  function ph_switch_state_red(state, player, entrance) {
    return P.band(ph_get_switch_state(state, player, entrance), 1);
  }
  function ph_pirate_ambush_ne(state, player) {
    return P.all([ph_beat_ghost_ship(state, player), P.any([ph_has_sea_chart(state, player, "SE"), P.all([ph_has_frog_square(state, player), P.any([ph_has_frog_x(state, player), ph_has_frog_phi(state, player), ph_has_frog_n(state, player)])]), P.all([ph_option_hard_logic(state, player), ph_has_sea_chart(state, player, "NW")])])]);
  }
  function ph_pirate_ambush_se(state, player) {
    return P.all([ph_beat_ghost_ship(state, player), P.any([ph_has_sea_chart(state, player, "SW"), ph_has_sea_chart(state, player, "NE"), P.all([ph_has_se_frogs(state, player), ph_has_frog_n(state, player)])])]);
  }
  function ph_pirate_ambush_nw(state, player) {
    let options;
    options = P.attr(P.at(P.attr(P.attr(state, "multiworld"), "worlds"), player), "options");
    return P.all([(P.cmp(P.attr(P.attr(options, "shuffle_bosses"), "value"), "==", 0)), (P.cmp(P.attr(options, "shuffle_dungeon_entrances"), "==", 0)), ph_beat_ghost_ship(state, player), P.m(state, "has", ["_beat_cubus_sisters", player]), P.any([ph_has_sea_chart(state, player, "SW"), P.all([ph_has_frog_n(state, player), P.any([ph_has_frog_square(state, player), ph_has_se_frogs(state, player)])])])]);
  }
  function has_spirit(spirit, count = 1) {
    let spirit_index;
    spirit_index = P.add(P.m(SPIRITS, "index", [spirit]), 1);
    if (P.truthy((P.cmp(count, ">", 1)))) {
      return P.Or(P.Has(("" + "Spirit of " + String(spirit) + " (Progressive)"), count), P.And(P.Or(P.Has(("" + "Spirit of " + String(spirit))), P.Has(("" + "Spirit (Progressive"), spirit_index)), P.Or(P.Has(("" + String(spirit) + " Upgrade"), P.sub(count, 1)), P.Has(("" + "Spirit Upgrade"), P.sub(count, 1)))));
    }
    return P.Or(P.Has(("" + "Spirit of " + String(spirit) + " (Progressive)")), P.Has(("" + "Spirit of " + String(spirit))), P.Has(("" + "Spirit (Progressive)")));
  }
  function has_spirit_gems(spirit, count) {
    let spirit_index;
    spirit_index = P.m(SPIRITS, "index", [spirit]);
    return P.band(P.Has(("" + String(spirit) + " Gem"), count), P.Or(...(() => { const out = []; for (const s of P.iter(P.slice(SPIRITS, spirit_index, null))) { out.push(has_spirit(s)); } return out; })()));
  }
  function has_sea_chart(quadrant) {
    return P.Has(("" + String(quadrant) + " Sea Chart"));
  }
  function require_sea_chart(quadrant) {
    return P.bor(has_sea_chart(quadrant), [P.OptionFilter(PhantomHourglassBoatRequiresSeaChart, 0)]);
  }
  function has_fish(fish) {
    return P.Has(("" + "Fish: " + String(fish)));
  }
  function has_frog(glyph, quadrant) {
    return P.band(P.band(has_sea_chart(quadrant), has_cyclone_slate), P.bor(P.Has(("" + "Golden Frog Glyph " + String(glyph))), [P.OptionFilter(PhantomHourglassFrogRandomization, P.attr(PhantomHourglassFrogRandomization, "option_start_with"))]));
  }
  function has_map(number) {
    return P.Has(P.at(TREASURE_MAPS, P.sub(number, 1)));
  }
  function has_small_keys(dung_name, count = 1) {
    return P.bor(P.Has(("" + "Small Key (" + String(dung_name) + ")"), count), P.Has(("" + "Keyring (" + String(dung_name) + ")")));
  }
  function has_boss_key(dung_name) {
    return P.bor(P.Has(("" + "Boss Key (" + String(dung_name) + ")")), P.Has(("" + "Keyring (" + String(dung_name) + ")"), P.kw({options: [P.OptionFilter(PhantomHourglassBossKeyrings, 1)]})));
  }
  function has_force_gems(floor, count = 3) {
    return P.bor(P.Has(("" + "Force Gem (B" + String(floor) + ")"), count), P.Has(("" + "Force Gems"), 1));
  }
  function has_shape_crystals(dung_name, shape, diff = "") {
    return P.Or(P.Has(("" + String(shape) + " Crystal (" + String(dung_name) + ")")), P.Has(("" + String(shape) + " Crystals")), P.Has(("" + String(shape) + " Pedestal " + String(diff) + " (" + String(dung_name) + ")")));
  }
  function has_restock_rupees(base_cost, locked_cost) {
    return P.bor(has_rupees(base_cost), P.band(has_rupees(P.sub(base_cost, locked_cost)), shop_restocks));
  }
  function has_rupees(count) {
    return P.bor(P.bor(P.bor(can_farm_rupees, ut_glitched), P.Has("Rupees", count)), P.band(P.HasFromList("Rupees", "Treasure", P.kw({count: count})), P.Has("_has_treasure_teller")));
  }
  function shop_shield(base_cost, locked_cost) {
    return P.And(P.Filtered(has_shield, P.kw({options: [P.OptionFilter(PhantomHourglassShieldInPool, 1)], filtered_resolution: true})), P.bor(has_rupees(base_cost), P.band(P.band(has_rupees(P.sub(base_cost, locked_cost)), shop_restocks), shop_potions)));
  }
  function charted_sea_monster(quadrant) {
    return P.band(can_pass_sea_monster, require_sea_chart(quadrant));
  }
  function spirit_pool() {
    P.HasGroup("Metals", P.FromWorldAttr("required_metals"), P.kw({options: [P.OptionFilter(PhantomHourglassBossRewardPool, 0)]}));
  }
  function savescum_keys(dung, count) {
    return P.band(ut_glitched, has_small_keys(dung, count));
  }
  function simple_boss_key(dung) {
    return P.Or(has_boss_key(dung), P.band(smart_keys, boss_keys_vanilla));
  }
  function toc_key_doors(glitched, not_glitched, savescum = 1) {
    return P.Or(P.band(has_small_keys("Temple of Courage", glitched), glitched_logic), P.band(has_small_keys("Temple of Courage", not_glitched), not_glitched_logic), savescum_keys("Temple of Courage", savescum));
  }
  function toc_crystal(diff) {
    return has_shape_crystals("Temple of Courage", "Square", diff);
  }
  function toc_crystals_state(state, player, diff) {
    let dung_name, shape;
    [shape, dung_name] = ["Square", "Temple of Courage"];
    return P.any([P.m(state, "has", [("" + String(shape) + " Crystal (" + String(dung_name) + ")"), player]), P.m(state, "has", [("" + String(shape) + " Crystals"), player]), P.m(state, "has", [("" + String(shape) + " Pedestal " + String(diff) + " (" + String(dung_name) + ")"), player])]);
  }
  function toi_key_doors(glitched, not_glitched) {
    return P.Or(P.band(has_small_keys(toi, not_glitched), not_glitched_logic), P.band(has_small_keys(toi, glitched), glitched_logic));
  }
  function mt_keys(glitched, not_glitched) {
    return P.Or(P.band(has_small_keys(mt, not_glitched), not_glitched_logic), P.band(has_small_keys(mt, glitched), glitched_logic), P.band(has_small_keys(mt, 1), ut_glitched));
  }
  function has_sand(time) {
    return P.Has("Sand", time);
  }
  function has_floor_time(room, time = 0) {
    let floor_func;
    floor_func = P.at(floor_lookup, room);
    return P.bor(ut_glitched, P.HasTime(time, floor_func, room));
  }
  function totok_keys(count) {
    return P.bor(has_small_keys(totok, count), P.band(is_ut, P.TotOKSmallKeys(count)));
  }
  function totok_deep_keys(count) {
    return P.bor(P.bor(has_small_keys(totok, count), P.band(has_small_keys(totok, P.sub(count, 1)), has_grapple)), P.band(is_ut, P.TotOKSmallKeys(count)));
  }
  function totok_shape_crystals(shape, diff) {
    return has_shape_crystals(totok, shape, diff);
  }
  function totok_b9_routes(route) {
    return P.Or(P.band(has_phantom_sword, has_floor_time(route, 12)), P.band(can_kill_phantoms_traps, P.Or(P.band(has_hammer, has_floor_time(route, 17)), P.band(P.band(has_bow, has_boomerang), has_floor_time(route, 20)))));
  }
  function totok_b9_square_crystal(diff) {
    return P.bor(P.band(can_steal_from_phantom, pedestals_vanilla), totok_shape_crystals("Square", diff));
  }
  function totok_b12_routes(normal = 0, hammer = 0) {
    return P.bor(has_floor_time("12_h", hammer), has_floor_time(12, normal));
  }
  function make_overworld_logic(world) {
    let overworld_logic, required_rupees;
    required_rupees = P.attr(world, "required_rupees");
    overworld_logic = [["Menu", "Mercay SW", false, null], ["Mercay SW", "Mercay SW Dig Spot", false, has_shovel], ["Oshus' House", "Oshus Gem", false, oshus_gem], ["Oshus' House", "Oshus Phantom Blade", false, P.band(has_phantom_blade, has_ph)], ["Oshus Phantom Blade", "Oshus Gem", false, null], ["Mercay SW", "Mercay SW Bridge", true, null], ["Mercay SW", "Oshus' House", true, null], ["Mercay SW", "Apricot's House", true, null], ["Mercay SW", "Sword Cave", true, null], ["Mercay SW", "Mercay NW Chus", true, null], ["Mercay SW Bridge", "Mercay SE", true, null], ["Mercay SE", "Tuzi's House", true, null], ["Mercay SE", "Milk Bar", true, null], ["Mercay SE", "Mercay Shop", true, null], ["Mercay Shop", "Island Shop", false, null], ["Mercay SE", "Mercay SE Shipyard", false, P.bor(P.Has("_beat_tof"), open_post_dungeon)], ["Mercay SE Shipyard", "Shipyard", false, P.bor(P.Has("_beat_tof"), open_post_dungeon)], ["Shipyard", "Mercay SE Shipyard", false, null], ["Mercay SE Shipyard", "Mercay SE", false, null], ["Mercay SE", "Mercay SE Treasure Teller", false, has_courage_crest], ["Mercay SE Treasure Teller", "Treasure Teller", false, has_courage_crest], ["Treasure Teller", "Mercay SE Treasure Teller", false, null], ["Mercay SE Treasure Teller", "Mercay SE", false, null], ["Mercay SE", "Mercay SE Ojibe", false, has_courage_crest], ["Mercay SE", "Mercay NE", true, null], ["Mercay SE Ledge", "Mercay SE", false, null], ["Mercay NW Chus", "Mercay NW Bamboo", true, can_cut_bamboo], ["Mercay NW Temple", "Eye Bridge Cave North", false, has_explosives], ["Eye Bridge Cave North", "Mercay NW Temple", false, null], ["Eye Bridge Cave North", "Eye Bridge Cave South", false, has_bow], ["Eye Bridge Cave South", "Mercay NE Ledge", true, null], ["Mercay NW Temple", "TotOK Lobby", true, null], ["Mercay NE", "Long Bridge Cave", false, has_explosives], ["Long Bridge Cave", "Mercay NE", false, null], ["Long Bridge Cave", "Mercay NW Freedle Island", true, null], ["Mercay NW Freedle Island", "Mercay NE", false, null], ["Long Bridge Cave", "Long Bridge Cave Chest", false, has_beam_range], ["Mercay NW Freedle Island", "Mercay NW Freedle Gift", false, has_sea_chart("SE")], ["Mercay NE", "Mercay NW Temple", true, null], ["Mercay NE Ledge", "Mercay NE", false, null], ["Mercay NE Ledge", "Mercay SE Ledge", true, null], ["Mercay NW Temple", "Mercay NW OoB High", false, sword_scroll_clip], ["Mercay NW OoB High", "Mercay NW Temple", false, null], ["Mercay NW OoB High", "Mercay NW OoB Low", false, null], ["Mercay NW OoB Low", "Mercay NW Chus", false, null], ["Mercay NW OoB Low", "Mercay NW Bamboo", false, null], ["Mercay NW OoB High", "Mercay NE OoB", true, null], ["Mercay NW OoB High", "Mercay SW OoB High", true, null], ["Mercay NW OoB High", "Mercay SW OoB East", true, null], ["Mercay NW OoB Low", "Mercay SW OoB Low", true, null], ["Mercay SW OoB High", "Mercay SW OoB Low", false, null], ["Mercay SW OoB Low", "Mercay SW", false, null], ["Mercay SW OoB East", "Mercay SW Bridge", false, null], ["Mercay SW OoB East", "Mercay SE OoB", true, null], ["Mercay SE OoB", "Mercay SE Ledge", false, null], ["Mercay SE OoB", "Mercay NE OoB", true, null], ["Mercay NE OoB", "Mercay NE Ledge", false, null], ["Mercay NW Bamboo", "Mountain Passage 1", true, null], ["Mountain Passage 1", "Mountain Passage 2", false, can_reach_mp2], ["Mountain Passage 2 Exit", "Mountain Passage 2", false, mp2_top], ["Mountain Passage 1", "Mountain Passage 2 Exit", false, mp2_bypass_fore], ["Mountain Passage 2 Exit", "Mountain Passage 1", false, mp2_bypass], ["Mountain Passage 2 Exit", "Mountain Passage 3", true, null], ["Mountain Passage 3", "Mountain Passage Rat", false, mp_rat], ["Mountain Passage 3", "Mountain Passage 4", false, mp3], ["Mountain Passage 4", "Mountain Passage 3", false, mp3_back], ["Mountain Passage 4", "Mercay SE", true, null], ["Mountain Passage 4", "Mountain Passage 1", false, hard_logic], ["Mountain Passage 3", "Mountain Passage 1", false, hard_logic], ["TotOK Lobby", "TotOK 1F", false, totok_1f], ["TotOK 1F", "TotOK 1F Chest", false, totok_1f_chest], ["TotOK 1F", "TotOK 1F Chart", false, totok_1f_chart], ["TotOK 1F", "TotOK B1", false, totok_b1], ["TotOK B1", "TotOK B1 Key", false, totok_b1_key], ["TotOK B1", "TotOK B1 Phantom", false, totok_b1_phantom], ["TotOK B1", "TotOK B1 Bow", false, totok_b1_bow], ["TotOK B1", "TotOK B2", false, totok_b2], ["TotOK B2", "TotOK B2 Key", false, totok_b2_key], ["TotOK B2", "TotOK B2 Phantom", false, totok_b2_phantom], ["TotOK B2", "TotOK B2 Chu", false, totok_b2_chu], ["TotOK B2", "TotOK B3", false, totok_b3], ["TotOK B3", "TotOK B3 NW Chest", false, totok_b3_nw], ["TotOK B3", "TotOK B3 SE Chest", false, totok_b3_se], ["TotOK B3", "TotOK B3 SW Chest", false, totok_b3_sw], ["TotOK B3", "TotOK B3 Bow", false, totok_b3_bow], ["TotOK B3", "TotOK B3 Key", false, totok_b3_key], ["TotOK B3", "TotOK B3 Phantom", false, totok_b3_phantom], ["TotOK B3", "TotOK B3.5", false, totok_b35], ["TotOK B3.5", "TotOK B4", false, totok_b4], ["TotOK B4", "TotOK B4 Key", false, totok_b4_key], ["TotOK B4", "TotOK B4 Eyes", false, totok_b4_eyes], ["TotOK B4", "TotOK B4 Phantom", false, totok_b4_phantom], ["TotOK B4", "TotOK B5", false, totok_b5], ["TotOK B4", "TotOK B5 Alt Path", false, totok_b5_alt], ["TotOK B5", "TotOK B5 Chest", false, totok_b5_chest], ["TotOK B5", "TotOK B6", false, totok_b6], ["TotOK B5 Alt Path", "TotOK B5 Alt Path Chest", false, totok_b5_alt_chest], ["TotOK B5 Alt Path", "TotOK B6", false, totok_b6], ["TotOK B6", "TotOK B6 Bow", false, totok_b6_bow], ["TotOK B6", "TotOK B6 Phantom", false, totok_b6_phantom], ["TotOK B6", "TotOK B6 Crest", false, totok_b6_crest], ["TotOK B6", "TotOK B6 Midway", false, totok_b7], ["TotOK B6 Midway", "TotOK B7", false, has_spirit("Courage")], ["TotOK B7", "TotOK B7 Crystal", false, totok_b7_crystal], ["TotOK B7", "TotOK B7 Switch", false, totok_b7_switch_chest], ["TotOK B7", "TotOK B8", false, totok_b8], ["TotOK B8", "TotOK B8 Phantom", false, totok_b8_phantom], ["TotOK B8", "TotOK B9", false, totok_b9], ["TotOK B8", "TotOK B8 2 Crystals Chest", false, totok_b8_2_crystals_chest], ["TotOK B8", "TotOK B7 Phantom", false, totok_b7_phantom], ["TotOK B8", "TotOK B9 Corner Chest", false, totok_b9_corner_chest], ["TotOK B9", "TotOK B9 Crystal", false, totok_b9_crystal], ["TotOK B9", "TotOK B9 Phantom", false, totok_b9_phantom], ["TotOK B9", "TotOK B9 Wizzrobes", false, totok_b9_wizzrobes], ["TotOK B9", "TotOK B9.5", false, totok_b10], ["TotOK B9.5", "TotOK B10", true, null], ["TotOK B10", "TotOK B10 Key", false, totok_b10_key], ["TotOK B10", "TotOK B10 Phantom", false, totok_b10_phantom], ["TotOK B10", "TotOK B10 Eyes", false, totok_b10_eyes], ["TotOK B10", "TotOK B10 Hammer", false, totok_b10_hammer], ["TotOK B10", "TotOK B11", false, totok_b11], ["TotOK B11", "TotOK B11 Phantom", false, totok_b11_phantom], ["TotOK B11", "TotOK B11 Eyes", false, totok_b11_eyes], ["TotOK B11", "TotOK B12", false, totok_b12], ["TotOK B12", "TotOK B12 NW Chest", false, totok_b12_nw], ["TotOK B12", "TotOK B12 NE Chest", false, totok_b12_ne], ["TotOK B12", "TotOK B12 Phantom", false, totok_b12_phantom], ["TotOK B12", "TotOK B12 Gem", false, totok_b12_gem], ["TotOK B12", "TotOK B12 Ghost", false, totok_b12_wizzrobes], ["TotOK B12", "TotOK B12 Hammer", false, totok_b12_hammer], ["TotOK B12", "TotOK B13", false, totok_b13], ["TotOK B13", "TotOK B13 Chest", false, totok_b13_chest], ["TotOK B13", "TotOK B14 South", false, totok_b13_door], ["TotOK B14 South", "TotOK B14", false, null], ["TotOK Lobby", "TotOK B14", false, P.Filtered(has_metals, P.kw({options: bellum_access_warp}))], ["TotOK B14", "Bellum", false, has_metals], ["Bellum", "Ghost Ship Fight", false, can_defeat_bellum], ["Ghost Ship Fight", "Bellumbeck", false, has_cannon], ["Island Shop", "Island Shop Power Gem", false, has_restock_rupees(required_rupees, 4000)], ["Island Shop", "Island Shop Quiver", false, P.band(has_restock_rupees(required_rupees, 3000), has_bow)], ["Island Shop", "Island Shop Bombchu Bag", false, P.band(P.band(has_restock_rupees(required_rupees, 2000), has_bow), has_chus)], ["Island Shop", "Island Shop Heart Container", false, P.band(P.band(has_rupees(required_rupees), has_bow), has_chus)], ["Mercay Shop", "Mercay Shop Buy", false, has_rupees(required_rupees)], ["Molida Shop", "Molida Shop Buy", false, has_rupees(required_rupees)], ["Goron Shop", "Goron Shop Buy", false, has_rupees(required_rupees)], ["Mercay Shop Buy", "Mercay Shop Bombs", false, has_bombs], ["Molida Shop Buy", "Molida Shop Bombs", false, has_bombs], ["Molida Shop Buy", "Molida Shop Arrows", false, has_bow], ["Goron Shop Buy", "Goron Shop Arrows", false, has_bow], ["Goron Shop Buy", "Goron Shop Chus", false, has_chus], ["Mercay Shop Buy", "Mercay Shop Shield", false, shop_shield(required_rupees, 150)], ["Molida Shop Buy", "Molida Shop Shield", false, shop_shield(required_rupees, 150)], ["Goron Shop Buy", "Goron Shop Shield", false, shop_shield(required_rupees, 150)], ["SW Ocean East", "Beedle", false, null], ["SW Ocean West", "Beedle", false, null], ["NW Ocean", "Beedle", false, null], ["SE Ocean", "Beedle", false, null], ["NE Ocean", "Beedle", false, null], ["Beedle", "Beedle Gem", false, has_restock_rupees(required_rupees, 200)], ["Beedle", "Beedle Bomb Bag", false, P.band(has_bombs, has_restock_rupees(required_rupees, 800))], ["Beedle", "Masked Ship Gem", false, has_restock_rupees(required_rupees, 200)], ["Beedle", "Masked Ship HC", false, has_restock_rupees(required_rupees, 1500)], ["Beedle", "Beedle Shop", false, has_rupees(required_rupees)], ["Beedle", "Beedle Bronze Membership", false, beedle_bronze], ["Beedle", "Beedle Silver Membership", false, P.HasBeedlePoints(20)], ["Beedle", "Beedle Gold Membership", false, P.HasBeedlePoints(50)], ["Beedle", "Beedle Platinum Membership", false, P.HasBeedlePoints(100)], ["Beedle", "Beedle VIP Membership", false, P.HasBeedlePoints(200)], ["Mercay SE", "Mercay Boat", false, P.bor(P.bor(has_sea_chart("SW"), [P.OptionFilter(PhantomHourglassShuffleIslands, 0, "gt")]), [P.OptionFilter(PhantomHourglassBoatRequiresSeaChart, 0)])], ["Mercay Boat", "Mercay SE", false, require_sea_chart("SW")], ["Mercay Boat", "SW Ocean East", true, require_sea_chart("SW")], ["Cannon Boat", "Cannon Island", false, require_sea_chart("SW")], ["Cannon Island", "Cannon Boat", false, null], ["Cannon Boat", "SW Ocean East", true, require_sea_chart("SW")], ["Ember Boat", "Ember Port", false, require_sea_chart("SW")], ["Ember Port", "Ember Boat", false, null], ["Ember Boat", "SW Ocean East", true, require_sea_chart("SW")], ["SW Ocean East", "SW Ocean Crest Salvage", false, P.band(has_courage_crest, has_salvage)], ["SW Ocean East", "SW Ocean West", false, has_cannon], ["SW Ocean West", "SW Ocean East", false, has_cannon], ["Molida Boat", "Molida South", false, require_sea_chart("SW")], ["Molida South", "Molida Boat", false, null], ["Molida Boat", "SW Ocean West", true, require_sea_chart("SW")], ["Spirit Boat", "Spirit Island", false, require_sea_chart("SW")], ["Spirit Island", "Spirit Boat", false, null], ["Spirit Boat", "SW Ocean West", true, require_sea_chart("SW")], ["SW Ocean West", "Nyave", false, P.bor(has_cave_damage, clever_pots)], ["Nyave", "Nyave Trade", false, P.Has("Guard Notebook")], ["SW Ocean West", "SW Ocean Frog Phi", false, has_cannon], ["SW Ocean East", "SW Ocean Frog X", false, has_cannon], ["SW Ocean West", "Frog Warps", false, null], ["SW Ocean East", "Frog Warps", false, null], ["Frog Warps", "SW Ocean West", false, has_frog_phi], ["Frog Warps", "SW Ocean East", false, has_frog_x], ["Frog Warps", "NW Ocean", false, has_frog_n], ["Frog Warps", "NE Ocean", false, has_frog_square], ["Frog Warps", "SE Ocean", false, has_frog_se], ["Cannon Island", "Fuzo's Workshop", true, null], ["Cannon Island", "Cannon Island Dig", false, has_shovel], ["Cannon Island", "Bomb Flower Cave South", true, null], ["Bomb Flower Cave South", "Bomb Flower Cave North", false, null], ["Bomb Flower Cave North", "Cannon Bomb Garden", true, null], ["Bomb Flower Cave North", "Bomb Flower Cave South", false, hard_logic], ["Cannon Bomb Garden", "Cannon Outside Eddo", false, null], ["Cannon Outside Eddo", "Cannon Bomb Garden", false, has_explosives], ["Cannon Bomb Garden", "Cannon Island", false, null], ["Cannon Outside Eddo", "Cannon Island", false, glitched_logic], ["Cannon Outside Eddo", "Eddo's Workshop", true, null], ["Fuzo's Workshop", "Eddo's Workshop", true, P.Has("_eddo_door")], ["Eddo's Workshop", "Eddo's Cannon", false, has_rupees(50)], ["Eddo's Cannon", "Eddo Salvage Arm", false, P.band(has_courage_crest, has_rupees(250))], ["Eddo's Workshop", "Eddo Event", false, null], ["Cannon Bomb Garden", "Cannon Bomb Garden Dig", false, has_shovel], ["Ember Port", "Astrid's House", true, null], ["Astrid's House", "Astrid's Basement", true, null], ["Astrid's Basement", "Astrid's Basement Dig", false, has_shovel], ["Ember Port", "Kayo's House", true, null], ["Ember Port", "Abandoned House", true, null], ["Astrid's House", "Astrid Post ToF", false, P.bor(P.Has("_beat_tof"), open_post_dungeon)], ["Ember Port", "Ember Grapple", false, ember_grapple_chest], ["Ember Grapple", "Ember Port", false, has_grapple], ["Ember Grapple", "Ember Coast North", true, has_grapple], ["Ember Coast North", "Ember Coast East", true, null], ["Ember Port", "Ember Coast East", true, null], ["Ember Climb West", "Ember Coast East", true, null], ["Ember Climb West", "Ember Outside Temple", true, null], ["Ember Outside Temple", "ToF 1F", true, null], ["Ember Summit West", "Ember Outside Temple", true, null], ["Ember Summit West", "Ember Summit East", true, null], ["Ember Outside Temple", "Ember Outside Temple Dig", false, has_shovel], ["Ember Summit West", "Ember Climb West", false, null], ["Ember Summit East", "Ember Outside Temple", false, null], ["Ember Climb West", "Ember Port", false, null], ["Ember Outside Temple", "Ember Coast East", false, null], ["Ember Climb East", "Ember Coast East", true, null], ["Ember Summit North", "Ember Summit East", true, null], ["Ember Climb East", "Ember Port", true, null], ["Ember Summit North", "Ember Summit West", true, null], ["ToF 1F", "ToF 1F Keese Arena", false, can_kill_bat], ["ToF 1F", "ToF 1F Maze", false, tof_maze], ["ToF 1F Maze", "ToF 2F", false, can_hit_spin_switches], ["ToF 2F", "ToF 1F West", false, has_short_range], ["ToF 1F West", "ToF 1F SW", false, can_hit_spiral_switches], ["ToF 1F SW", "ToF 2F South", false, can_kill_bubble], ["ToF 2F South", "ToF 3F", false, tof_3f], ["ToF 3F", "ToF 3F Key Drop", false, tof_key_drop], ["ToF 3F", "ToF 3F Key Door", false, tof_key_door], ["ToF 3F Key Door", "ToF 3F OOB", false, grapple_glitch], ["ToF 3F OOB", "ToF 3F Boss Key", false, null], ["ToF 3F OOB", "ToF 4F", false, null], ["ToF 3F Key Door", "ToF 3F Boss Key", false, has_boomerang], ["ToF 3F Key Door", "ToF 4F", true, tof_bk], ["ToF 4F", "Blaaz", true, null], ["ToF 4F", "ToF 1F", false, null], ["Blaaz", "Post Blaaz", false, P.band(has_sword, has_boomerang)], ["Post Blaaz", "Post ToF", false, P.band(has_sword, has_boomerang)], ["Molida South", "Molida Dig", false, has_shovel], ["Molida South", "Ocara's House", true, null], ["Molida South", "Potato's house", true, null], ["Molida South", "Molida Shop", true, null], ["Molida Shop", "Island Shop", false, null], ["Molida South", "Romanos' House", true, null], ["Romanos' House", "Archery Game", false, P.band(P.bor(P.Has("_beat_toc"), P.band(open_post_dungeon, has_bow)), has_rupees(500))], ["Molida South", "Sun Lake Cave", true, null], ["Molida South", "Sun Lake Cave Upper", false, has_shovel], ["Sun Lake Cave Upper", "Sun Lake Cave", false, null], ["Sun Lake Cave", "Sun Lake Cave Grapple", false, has_grapple], ["Sun Lake Cave", "Sun Lake Cave Geozard", false, null], ["Sun Lake Cave Geozard", "Sun Lake Cave Geozard Dig", false, has_shovel], ["Sun Lake Cave Geozard", "Sun Lake Cave Defeat Geozard", false, has_cave_damage], ["Sun Lake Cave Defeat Geozard", "Sun Lake Cave Post Geozard", false, null], ["Sun Lake Cave Post Geozard", "Sun Lake Cave Geozard", false, P.Has("_molida_cave_geozard")], ["Sun Lake Cave Post Geozard", "Octorok Cave", true, null], ["Sun Lake Cave", "Sun Lake Cave Back", false, has_bombs], ["Sun Lake Cave Back", "Sun Lake Cave", false, null], ["Sun Lake Cave Back", "Octorok Cave", true, null], ["Sun Lake Cave Back", "Shovel Hideout", true, null], ["Shovel Hideout", "Shovel Hideout Dig", false, has_shovel], ["Sun Lake Cave Back", "Molida Cliff North", true, null], ["Molida Cliff North", "Molida Cliff South", true, null], ["Molida Cliff South", "Molida South", false, null], ["Molida Cliff South", "Molida Cucco Dig", false, cucco_dig], ["Sun Lake Cave Upper", "Sun Lake Cave Sun Door", true, P.Has("Sun Key")], ["Molida North", "Sun Lake Cave North Drop", false, has_shovel], ["Sun Lake Cave North Drop", "Sun Lake Cave Sun Door", false, null], ["Sun Lake Cave Sun Door", "Molida North", true, null], ["Molida North", "Molida North Grapple", false, has_grapple], ["Molida North", "Molida Temple Doors", false, P.band(has_damage, P.bor(has_boomerang, has_bow))], ["Molida Temple Doors", "Molida Outside Temple", false, null], ["Molida Outside Temple", "ToC 1F", true, null], ["ToC 1F", "ToC 1F Bomb Alcove", false, has_explosives], ["ToC 1F", "ToC B1", false, toc_door_1], ["ToC 1F", "ToC 1F Hammer Clips", false, hammer_glitch], ["ToC B1", "ToC B1 Grapple", false, P.bor(has_grapple, boomerang_glitch)], ["ToC B1", "ToC 1F West", false, P.band(has_explosives, has_mid_range)], ["ToC B1 Grapple", "ToC 1F West", false, has_bow], ["ToC 1F Hammer Clips", "ToC 1F West", false, null], ["ToC 1F West", "ToC 1F Map Room", false, has_explosives], ["ToC 1F West", "ToC 2F Beamos Room", false, toc_door_2], ["ToC 1F West", "ToC B1 Invisible Maze", false, toc_crystal("North")], ["ToC 2F Beamos Room", "ToC B1 Invisible Maze", false, P.band(smart_keys, pedestals_vanilla)], ["ToC 2F Beamos Room", "ToC South 1F", false, P.band(P.band(smart_keys, pedestals_vanilla), has_bow)], ["ToC B1 Grapple", "ToC B1 Invisible Maze", false, null], ["ToC B1 Invisible Maze", "ToC South 1F", false, P.band(toc_crystal("South"), has_bow)], ["ToC South 1F", "ToC 2F Spike Corridor", false, has_explosives], ["ToC 2F Spike Corridor", "ToC 2F Moving Platform Room", false, P.band(has_explosives, has_bow)], ["ToC 1F Hammer Clips", "ToC 2F Spike Corridor", false, null], ["ToC South 1F", "ToC 2F Moving Platform Room", false, has_bow], ["ToC 2F Spike Corridor", "ToC B1 Torches Platforms", false, P.bor(has_boomerang, P.band(P.band(has_grapple, has_bow), P.bor(P.band(hard_logic, P.Has("_toc_b1_maze")), P.band(ut_glitched, has_beam_sword))))], ["ToC B1 Torches Platforms", "ToC B1 Torches Chest", false, has_bow], ["ToC B1 Torches Platforms", "ToC 1F Pols NW", false, P.bor(has_bow, toc_key_doors(2, 1))], ["ToC 1F Pols NW", "ToC 2F Scribble Platform Room", false, toc_door_3], ["ToC 2F Scribble Platform Room", "ToC 2F Scribble Platform Chest", false, has_bow], ["ToC 2F Scribble Platform Room", "ToC 3F", false, P.bor(has_boss_key("Temple of Courage"), P.band(ut_boss_keys_own_dungeon, toc_all_checks_door_3))], ["ToC 2F Scribble Platform Chest", "ToC 3F", false, simple_boss_key("Temple of Courage")], ["ToC 3F", "ToC 3F Chest", false, has_explosives], ["ToC 3F", "Crayk", true, null], ["ToC 3F", "ToC 1F", false, null], ["Crayk", "Post Crayk", false, has_bow], ["Post Crayk", "Post ToC", false, null], ["Spirit Island", "Spirit Island Gauntlet", false, has_grapple], ["Spirit Island", "Spirit Shrine", true, null], ["Spirit Shrine", "Spirit Power 1", false, has_spirit_gems("Power", 10)], ["Spirit Shrine", "Spirit Power 2", false, has_spirit_gems("Power", 20)], ["Spirit Shrine", "Spirit Wisdom 1", false, has_spirit_gems("Wisdom", 10)], ["Spirit Shrine", "Spirit Wisdom 2", false, has_spirit_gems("Wisdom", 20)], ["Spirit Shrine", "Spirit Courage 1", false, has_spirit_gems("Courage", 10)], ["Spirit Shrine", "Spirit Courage 2", false, has_spirit_gems("Courage", 20)], ["SW Ocean West", "NW Ocean", false, has_sea_chart("NW")], ["NW Ocean", "SW Ocean West", false, has_sea_chart("SW")], ["NW Ocean", "SW Ocean East", false, has_sea_chart("SW")], ["NW Ocean", "Frog Warps", false, null], ["NW Ocean", "NW Ocean Frog N", false, has_cannon], ["Gust South", "Gust Boat", false, null], ["Gust Boat", "Gust South", false, require_sea_chart("NW")], ["Gust Boat", "NW Ocean", true, require_sea_chart("NW")], ["Bannan Island", "Bannan Boat", false, null], ["Bannan Boat", "Bannan Island", false, require_sea_chart("NW")], ["Bannan Boat", "NW Ocean", true, bannan_sea_monster], ["Zauz Boat", "NW Ocean", true, require_sea_chart("NW")], ["Zauz's Island", "Zauz Boat", false, null], ["Zauz Boat", "Zauz's Island", false, require_sea_chart("NW")], ["Uncharted Island", "Uncharted Boat", false, null], ["Uncharted Boat", "Uncharted Island", false, require_sea_chart("NW")], ["Uncharted Boat", "NW Ocean", true, require_sea_chart("NW")], ["NW Ocean", "Ghost Ship Boat", false, ghost_ship_access], ["Ghost Ship Boat", "NW Ocean", false, require_sea_chart("NW")], ["Ghost Ship Boat", "Ghost Ship 1F", false, ghost_ship_access], ["Ghost Ship 1F", "Ghost Ship Boat", false, null], ["NW Ocean", "PoRL", false, null], ["PoRL", "PoRL Item", false, has_sword], ["PoRL", "PoRL Trade", false, P.Has("Hero's New Clothes")], ["NW Ocean", "Pirate Ambush", false, pirate_ambush_nw], ["Gust South", "Tiled Hideout", true, null], ["Gust South", "Miniblin Cave", true, null], ["Miniblin Cave", "Miniblin Cave Damage", false, has_cave_damage], ["Miniblin Cave", "Gust South Cliffs", true, null], ["Gust South Cliffs", "Gust South", false, null], ["Gust South Cliffs", "Gust South Cliffs Dig", false, has_shovel], ["Gust South Cliffs", "Gust North Temple Road", true, null], ["Gust South Cliffs", "Gust North Above Temple", true, null], ["Gust North Above Temple", "Gust South NW", true, null], ["Gust South NW", "Gust South NW Chest", false, P.bor(has_shovel, P.band(grapple_glitch, has_chus))], ["Gust South NW", "Gust South NW Ledge", false, has_shovel], ["Gust South NW Ledge", "Gust South NW", false, null], ["Gust South NW Ledge", "Gust South NW Chest", false, has_grapple], ["Gust South NW Ledge", "Gust North", true, null], ["Gust North", "Gust North Dig", false, has_shovel], ["Gust North", "Gust North Sandworms", true, has_shovel], ["Gust North Sandworms", "Gust North Event", false, null], ["Gust North Sandworms", "Gust North Above Temple", true, P.Has("_windmills")], ["Gust North Above Temple", "Gust North Temple Road", false, null], ["Gust North Temple Road", "Gust North Outside Temple", false, P.Has("_windmills")], ["Gust North Outside Temple", "Gust North Temple Road", false, null], ["Gust North Outside Temple", "ToW 1F", true, null], ["ToW 1F", "ToW B1", false, can_kill_bat], ["ToW B1", "ToW B2", false, null], ["ToW B2", "ToW B2 Dig", false, has_shovel], ["ToW B2", "ToW B2 Bombs", false, has_explosives], ["ToW B2", "ToW B2 Key", false, tow_key], ["ToW B2 Bombs", "ToW 1F NE", false, has_bombs], ["ToW 1F", "ToW 2F", false, tow_bk], ["ToW 2F", "Cyclok", true, null], ["ToW 2F", "ToW 1F", false, null], ["Cyclok", "Post Cyclok", false, null], ["Post Cyclok", "Post ToW", false, null], ["Bannan Island", "Bannan West Grapple", false, has_grapple], ["Bannan Island", "Bannan Dig", false, has_shovel], ["Bannan Island", "Wayfarer's House", true, null], ["Wayfarer's House", "Wayfarer Event", false, null], ["Bannan Island", "Keese Passage West", true, null], ["Keese Passage West", "Keese Passage East", true, has_bombs], ["Keese Passage East", "Bannan East", true, null], ["Bannan East", "Bannan East Grapple", false, has_grapple], ["Bannan East Grapple", "Bannan East Grapple Dig", false, has_shovel], ["Bannan East", "Bannan Cannon Game", false, P.band(has_cannon, has_rupees(500))], ["Wayfarer's House", "Wayfarer Trade Quest", false, bannan_scroll], ["Wayfarer's House", "Wayfarer Give Loovar", false, has_fish("Loovar")], ["Wayfarer's House", "Wayfarer Give Rusty Swordfish", false, has_rsf], ["Wayfarer's House", "Wayfarer Give Legendary Neptoona", false, has_neptoona], ["Wayfarer's House", "Wayfarer Give Stowfish", false, has_stowfish], ["Wayfarer's House", "Joanne Give Letter", false, P.Has("Jolene's Letter")], ["Zauz's Island", "Zauz Dig", false, has_shovel], ["Zauz's Island", "Zauz's House", true, null], ["Zauz's House", "Zauz's Blade", false, P.HasGroup("Metals", P.FromOption(PhantomHourglassZauzRequiredMetals))], ["Zauz's House", "Zauz's Crest", false, P.bor(P.Has("_beat_ghost_ship"), open_post_dungeon)], ["Uncharted Island", "Uncharted Dig", false, has_shovel], ["Uncharted Island", "Uncharted Puzzle", false, has_sword], ["Uncharted Puzzle", "Uncharted Outside Cave", false, null], ["Uncharted Outside Cave", "Descending Cave", true, null], ["Descending Cave", "Golden Chief Cave", true, null], ["Descending Cave", "Descending Cave Grapple", false, has_grapple], ["Ghost Ship 1F", "Ghost Ship B1", true, null], ["Ghost Ship B1", "Ghost Ship B1 Barrel", false, gs_barrel], ["Ghost Ship B1 Barrel", "Ghost Ship B2", false, gs_triangle], ["Ghost Ship B2", "Ghost Ship B2 Chests", false, can_hit_switches], ["Ghost Ship B2 Chests", "Ghost Ship B3", false, can_kill_bat], ["Ghost Ship B3", "Ghost Ship Warp", false, null], ["Ghost Ship Warp", "Cubus Sisters", false, P.Has("_rescue_4th_sister")], ["Cubus Sisters", "Ghost Ship Warp", false, has_sword], ["Ghost Ship Warp", "Ghost Ship 1F", false, null], ["Cubus Sisters", "Post Cubus Sisters", false, has_sword], ["Post Cubus Sisters", "Post Cubus Sisters Event", false, null], ["Ghost Ship B2", "Ghost Ship Tetra", false, P.Has("Ghost Key")], ["Ghost Ship Tetra", "Spawn Pirate Ambush", false, null], ["SW Ocean East", "SE Ocean", false, has_sea_chart("SE")], ["SE Ocean", "SW Ocean East", false, has_sea_chart("SW")], ["SE Ocean", "Frog Warps", false, null], ["SE Ocean", "SE Ocean Frogs", false, has_cannon], ["SE Ocean", "Goron Boat", false, charted_sea_monster("SE")], ["Goron Boat", "SE Ocean", false, require_sea_chart("SE")], ["Goron Boat", "Goron SW", false, charted_sea_monster("SE")], ["Goron SW", "Goron Boat", false, null], ["SE Ocean", "SE Ocean Trade", false, P.Has("Kaleidoscope")], ["SE Ocean", "Frost Boat", false, charted_sea_monster("SE")], ["Frost Boat", "SE Ocean", false, require_sea_chart("SE")], ["Frost Boat", "Frost SW", false, charted_sea_monster("SE")], ["Frost SW", "Frost Boat", false, null], ["Harrow Island", "Harrow Boat", false, null], ["Harrow Boat", "Harrow Island", false, require_sea_chart("SE")], ["Harrow Boat", "SE Ocean", true, require_sea_chart("SE")], ["Dee Ess Island", "Dee Ess Boat", false, null], ["Dee Ess Boat", "Dee Ess Island", false, require_sea_chart("SE")], ["Dee Ess Boat", "SE Ocean", true, require_sea_chart("SE")], ["SE Ocean", "Pirate Ambush", false, unlock_ambush], ["SE Ocean", "SS Wayfarer", true, P.band(P.Has("Wood Heart"), P.Has("_wayfarer_gift"))], ["SS Wayfarer", "SS Wayfarer Trade", false, P.Has("Wood Heart")], ["SS Wayfarer Trade", "SS Wayfarer Event", false, null], ["Goron SW", "Goron House Zero Rocks", true, null], ["Goron SW", "Goron Shop", true, null], ["Goron Shop", "Island Shop", false, null], ["Goron SW", "Goron House Three Rocks", true, null], ["Goron SW", "Goron House Left Rock", true, null], ["Goron SW", "Goron NW Shortcut", true, null], ["Goron SW Chu Ledge", "Goron Chus", false, goron_chus], ["Goron Chus", "Goron Chus Event", false, null], ["Goron SW Chu Ledge", "Goron SW Grapple", false, has_grapple], ["Goron SW", "Goron SE NW", true, null], ["Goron SW Chu Ledge", "Goron SW", false, null], ["Goron SE NW", "Goron SW Chu Ledge", true, null], ["Goron SE NW", "Goron House Right Rock", true, null], ["Goron SE", "Goron House Two Rocks", true, null], ["Goron SE", "Goron Chief House", true, null], ["Goron SE NW", "Goron SE Bridge Event", false, null], ["Goron SE", "Goron SE NW", false, null], ["Goron SE NW", "Goron SE", false, P.Has("_goron_bridge")], ["Goron Chief House", "Goron Quiz", false, P.band(P.Has("_goron_bridge"), P.Has("_goron_chus"))], ["Goron Quiz", "Goron Chief Post Dungeon", false, P.bor(P.Has("_beat_gt"), open_post_dungeon)], ["Goron SE", "Goron NE", true, null], ["Goron NE", "Goron NE South", false, null], ["Goron NE South", "Goron NE Event", false, null], ["Goron NE South", "Goron NE", false, has_explosives], ["Goron NE South", "Goron NW South Dead End", true, null], ["Goron NE", "Goron NE Middle", false, null], ["Goron NE", "Goron NE Chu Chest", false, bombchu_switches], ["Goron NE Middle", "Goron NE", false, has_explosives], ["Goron NE Middle", "Goron NE Coast", true, has_explosives], ["Goron NE Middle", "Goron NW North Dead End", true, null], ["Goron NE Coast", "Goron NW Like Like", true, null], ["Goron NW Like Like", "Goron NW Outside Temple", false, has_damage], ["Goron NW Like Like", "Goron NE Spikes", true, null], ["Goron NE Spikes", "Goron NE Spike Chest", false, P.Has("_goron_maze_switch")], ["Goron NW Outside Temple", "Goron NW Like Like", false, clever_bombs], ["Goron NW Shortcut", "Goron NW Outside Temple", false, hammer_glitch], ["Goron NW Outside Temple", "Goron NW Shortcut", false, null], ["Goron NW Outside Temple", "GT 1F", true, null], ["GT 1F", "GT 1F Upper", false, has_shovel], ["GT 1F Upper", "GT 1F NW", false, P.bor(has_explosives, has_hammer)], ["GT 1F", "GT 1F NW", false, P.band(P.band(grapple_glitch, has_bow), has_chus)], ["GT 1F NW", "GT 1F Bow", false, has_bow], ["GT 1F NW", "GT B1", false, P.band(P.band(has_explosives, has_sword), can_kill_eye_brute)], ["GT B1", "GT B2", false, bombchu_switches], ["GT B2", "GT B3", false, null], ["GT B2", "GT B2 Back", false, P.bor(has_explosives, has_boomerang)], ["GT B2 Back", "GT B2 Back Chest", false, has_chus], ["GT B2", "GT B4", false, gt_bk], ["GT B4", "Dongorongo", true, null], ["GT B4", "GT 1F", false, null], ["Dongorongo", "Post Dongorongo", false, P.band(has_sword, has_chus)], ["Post Dongorongo", "Post GT", false, null], ["Harrow Island", "Harrow Sword", false, has_sword], ["Harrow Sword", "Harrow Minigame", false, has_shovel], ["Harrow Minigame", "Harrow Minigame NE Chart", false, has_sea_chart("NE")], ["Dee Ess Island", "Dee Ess Dig", false, has_shovel], ["Dee Ess Island", "Dee Ess Eye Brutes", false, can_kill_eye_brute], ["Dee Ess Island", "Dee Ess Goron Race", false, P.band(P.bor(P.Has("_beat_gt"), open_post_dungeon), has_rupees(500))], ["Frost SW", "Frost SW Grapple", false, has_grapple], ["Frost SW", "Frost SW Dig", false, has_shovel], ["Frost SW", "Smart Anouki's House", true, null], ["Frost SW", "Sensitive Anouki's House", true, null], ["Frost SW", "Anouki Chief's House", true, null], ["Frost SW", "Frost NW", true, null], ["Frost SW", "Frozen Cave", true, null], ["Frost NW", "Fofo's House", true, null], ["Frost NW", "Kumu's House", true, null], ["Frost NW", "Dobo's House", true, null], ["Frost NW", "Gumo's House", true, null], ["Frost NW", "Aroo's House", true, null], ["Frost NW", "Mazo's House", true, null], ["Frost NW", "Frost NW Dig", false, has_shovel], ["Frost NW Dig", "Frost NW Grapple Dig", false, has_grapple], ["Frozen Cave", "Frost SE", true, null], ["Frost SE", "Frost SE Yook", false, ice_field], ["Frost SE Yook", "Frost SE Exit", false, null], ["Frost SE", "Frost SE Upper East", false, has_grapple], ["Frost SE Upper East", "Frost SE", false, null], ["Frost SE Upper East", "Frost SE Upper Chests", false, has_grapple], ["Frost SE Upper East", "Frost SE East Ledge", false, null], ["Frost SE Upper East", "Frost SE Upper North", true, has_grapple], ["Frost SE Upper East", "Frost SE Exit", false, null], ["Frost SE Upper North", "Frost SE", false, null], ["Frost SE Upper North", "Frost SE Exit", false, null], ["Frost SE Exit", "Frost SE", false, P.Has("_beat_toi")], ["Frost SE Upper North", "Frost NE Above Temple West", true, null], ["Frost SE Upper East", "Frost NE Above Temple East", true, null], ["Frost SE Exit", "Frost NE Outside Arena", true, null], ["Frost NE Above Temple East", "Frost NE Outside Arena", false, null], ["Frost NE Above Temple West", "Frost NE Outside Arena", false, null], ["Frost NE Outside Arena", "Frost NE Arena", false, null], ["Frost NE Arena", "Frost NE Outside Arena", false, can_kill_dark_yook], ["Frost NE Arena", "Frost NE Outside Temple", false, can_kill_dark_yook], ["Frost NE Arena", "Frost NE Above Temple West", false, has_grapple], ["Frost NE Outside Temple", "Frost NE Arena", false, null], ["Frost NE Outside Temple", "ToI 1F", true, null], ["ToI 1F", "ToI 1F Ascent", false, P.bor(has_explosives, has_boomerang)], ["ToI 1F Ascent", "ToI 2F Right", true, null], ["ToI 3F Right", "ToI 2F Right", true, null], ["ToI 3F Right", "ToI 3F", false, P.bor(has_range, has_bombs)], ["ToI 3F", "ToI 3F Right", false, has_range], ["ToI 3F", "ToI 3F Key Door", true, toi_door_1], ["ToI 3F", "ToI 3F Switch State", false, P.bor(has_bombs, P.band(hard_logic, P.bor(has_chus, has_boomerang)))], ["ToI 3F Switch State", "ToI 3F Boomerang Key", false, toi_3f_boomerang], ["ToI 3F Key Door", "ToI 2F Arena", true, null], ["ToI 2F Arena", "ToI 2F Post Arena", false, can_kill_dark_yook], ["ToI 2F Arena", "ToI 2F Left", false, P.band(can_kill_dark_yook, has_grapple)], ["ToI 2F Left", "ToI 1F Beetles", true, null], ["ToI 1F Beetles", "ToI 1F Shortcut", false, has_grapple], ["ToI 1F Shortcut", "ToI 1F Beetles", false, grapple_glitch], ["ToI 1F", "ToI 1F Shortcut", false, hammer_glitch], ["ToI 1F Shortcut", "ToI 1F", false, null], ["ToI 1F Shortcut", "ToI 1F Descent", false, has_grapple], ["ToI 1F Descent", "ToI B1 Ascent", true, null], ["ToI B1 Ascent", "ToI B1 Shore", false, null], ["ToI B1 Shore", "ToI B1 Ascent", false, hammer_glitch], ["ToI B1 Shore", "ToI B1 South", false, P.bor(has_hammer, P.bor(has_explosives, has_grapple))], ["ToI B1 South", "ToI B1 Shore", false, null], ["ToI B1 South", "ToI B1 Mid", true, has_explosives], ["ToI B1 Mid", "ToI B1 Right", false, has_grapple], ["ToI B1 Right", "ToI B1 Switch", false, hammer_glitch], ["ToI B1 Right", "ToI B1 Switch Room", false, toi_door_2], ["ToI B1 Switch Room", "ToI B1 Switch", false, P.bor(P.bor(has_boomerang, has_hammer), has_explosives)], ["ToI B1 Mid", "ToI B1 Boss Door", false, toi_b2], ["ToI B1 Boss Door", "ToI B1 Mid", false, has_grapple], ["ToI B1 Boss Door", "ToI B1 Before Boss", true, toi_bk], ["ToI B1 Before Boss", "Gleeok", true, null], ["Gleeok", "Post Gleeok", false, gleeok], ["Post Gleeok", "Post ToI", false, null], ["ToI B1 Before Boss", "ToI Blue Warp", true, null], ["ToI 1F", "ToI Blue Warp", true, P.Has("_toi_blue_warp")], ["ToI B1 Boss Door", "ToI B2", true, null], ["ToI B2", "ToI B2 North", false, P.band(P.band(can_kill_yook, has_grapple), can_hit_spin_switches)], ["ToI B2 North", "ToI B2 BK Chest", false, hammer_glitch], ["ToI B2 North", "ToI B2 East", false, null], ["ToI B2 East", "ToI B2 Bow", false, has_bow], ["ToI B2 East", "ToI B2 East Arena", false, toi_door_3], ["ToI B2 East Arena", "ToI B2 BK Chest", false, null], ["SE Ocean", "NE Ocean", false, has_sea_chart("NE")], ["NE Ocean", "SE Ocean", false, has_sea_chart("SE")], ["NE Ocean", "Frog Warps", false, null], ["NE Ocean", "NE Ocean Frog", false, has_cannon], ["NE Ocean", "NE Ocean Combat", false, can_kill_blue_chu], ["IotD Boat", "IotD Port", false, require_sea_chart("NE")], ["IotD Port", "IotD Boat", false, null], ["IotD Boat", "NE Ocean", true, require_sea_chart("NE")], ["Maze Boat", "Maze Island", false, require_sea_chart("NE")], ["Maze Island", "Maze Boat", false, null], ["Maze Boat", "NE Ocean", true, require_sea_chart("NE")], ["NE Ocean Inner", "Ruins Boat", false, null], ["Ruins Boat", "NE Ocean", false, require_sea_chart("NE")], ["Ruins Boat", "Ruins SW Port", false, P.Has("Regal Necklace")], ["Ruins SW Port", "Ruins Boat", false, null], ["NE Ocean", "Pirate Ambush", false, unlock_ambush], ["IotD Port", "McNay's Cave", true, null], ["Isle of the Dead", "IotD Port", false, null], ["McNay's Cave", "Rupoor Cave", false, has_bombs], ["Rupoor Cave", "McNay's Cave", false, null], ["McNay's Cave", "Isle of the Dead", true, null], ["Isle of the Dead", "Brant's Temple", true, null], ["Isle of the Dead", "Boulder Tunnel", false, has_shovel], ["Boulder Tunnel", "Stone Treasure Cave", false, has_bombs], ["Stone Treasure Cave", "Boulder Tunnel", false, null], ["Boulder Tunnel", "IotD Face", true, null], ["IotD Face", "Isle of the Dead", false, null], ["Brant's Temple", "IotD Crown", true, null], ["IotD Crown", "Isle of the Dead", false, null], ["Ruins SW Port", "Sandy Geozard Cave East", true, null], ["Sandy Geozard Cave East", "Sandy Geozard Cave West", true, P.bor(has_cave_damage, ruins_water)], ["Sandy Geozard Cave West", "Ruins SW Maze Upper", true, null], ["Ruins SW Maze Upper", "Ruins SW Port", false, null], ["Ruins SW Maze Upper", "Ruins SW Maze Lower", false, ruins_water], ["Ruins SW Port Cliff", "Ruins SW Maze Upper", false, null], ["Ruins SW Maze Lower", "Ruins SW Maze Lower Exit", true, ruins_water], ["Ruins SW Maze Lower Exit", "Ruins NW Maze Lower Exit", true, null], ["Ruins SW Maze Upper", "Ruins NW Maze Upper Exit", true, null], ["Ruins SW Maze Lower Water", "Ruins NW Maze Lower Water", true, ruins_water], ["Ruins SW Maze Lower", "Ruins SW Maze Lower Water", true, ruins_water], ["Ruins NW Maze Lower Water", "Ruins NW Maze Lower Chest", true, ruins_water], ["Ruins NW Maze Lower Exit", "Ruins NW Boulders", false, null], ["Ruins NW Maze Upper Exit", "Ruins NW Boulders", false, null], ["Ruins NW Boulders", "Ruins NW Dig", false, has_shovel], ["Ruins NW Port Cliff", "Ruins NW Maze Lower Chest", false, ruins_water], ["Ruins NW Boulders", "Ruins NW Across Bridge", true, null], ["Ruins NW Boulders", "Bremeur's Temple", true, null], ["Bremeur's Temple", "Bremeur's Temple Kings Key", false, P.Has("King's Key")], ["Bremeur's Temple Kings Key", "Bremeur's Temple Event", false, null], ["Ruins NW Boulders", "Ruins NW Port Cliff", false, null], ["Ruins NW Port Cliff", "Ruins SW Port Cliff", true, null], ["Ruins NW Port Cliff", "Ruins NW Port Cliff Tree", false, ruins_water], ["Ruins NW Boulders", "Ruins NW Lower", false, ruins_water], ["Ruins NW Across Bridge", "Ruins NW Cave", true, ruins_water], ["Ruins NW Cave", "Grassy Treasure Cave", false, ruins_water], ["Grassy Treasure Cave", "Ruins NW Cave", false, null], ["Ruins NW Across Bridge", "Ruins NW Alcove", false, ruins_water], ["Ruins NW Across Bridge", "Ruins NE Enter Upper", true, null], ["Ruins NW Return", "Ruins NW Boulders", false, null], ["Ruins NW Across Bridge", "Ruins NW Return", false, hard_logic], ["Ruins NW Lower", "Ruins NW Lower Water", true, ruins_water], ["Ruins NE Lower Water North", "Ruins NE Lower", true, ruins_water], ["Ruins NW Lower Water", "Ruins NE Lower Water North", true, ruins_water], ["Ruins NE Enter Upper", "Ruins NE Doylan Bridge", false, null], ["Ruins NE Doylan Bridge", "Ruins NE Lower", false, ruins_water], ["Ruins NE Doylan Bridge", "Ruins NE Behind Pyramids", true, ruins_water], ["Ruins NE Doylan Bridge", "Ruins NE Doylan Bridge North", false, P.bor(P.bor(ruins_water, can_kill_bat), hard_logic)], ["Ruins NE Doylan Bridge North", "Ruins NE Doylan Bridge", false, P.bor(ruins_water, can_kill_bat)], ["Ruins NE Doylan Bridge North", "Ruins NW Return", true, null], ["Ruins NE Doylan Bridge", "Doylan's Temple", true, null], ["Doylan's Temple", "Doylan's Chamber", true, null], ["Ruins NE Lower Water South", "Ruins NW Alcove Water", true, ruins_water], ["Ruins NW Alcove Water", "Ruins NW Alcove", true, ruins_water], ["Ruins NE Lower", "Ruins NE Lower Water South", true, ruins_water], ["Ruins NE Lower", "Ruins NE Behind Pyramids", true, has_grapple], ["Ruins NE Lower Water Bay", "Ruins SE Lower Water Bay", true, ruins_water], ["Ruins NE Lower Water Bay", "Ruins NE Lower", true, ruins_water], ["Ruins SE Lower Water Bay", "Ruins SE Lower", true, ruins_water], ["Ruins NE Behind Pyramids Water", "Ruins SE Coast Water", true, ruins_water], ["Ruins NE Behind Pyramids", "Ruins NE Behind Pyramids Water", true, ruins_water], ["Ruins SE Coast Water", "Ruins SE Coast", true, ruins_water], ["Ruins NE Outside Temple", "Ruins NE Behind Pyramids", false, ruins_water], ["Ruins NE Outside Temple", "MT 1F", false, ruins_water], ["MT 1F", "Ruins NE Outside Temple", false, null], ["Ruins NE Outside Temple", "Ruins NE Geozard Arena", false, ruins_water], ["Ruins NE Geozard Arena", "Ruins NE Outside Temple", false, has_damage], ["Ruins SE Lower Water Wall", "Ruins NE Secret Chest Water", true, ruins_water], ["Ruins NE Secret Chest Water", "Ruins NE Secret Chest", true, ruins_water], ["Ruins SE Lower", "Ruins SE Lower Water Wall", true, ruins_water], ["Ruins SE Lower", "Ruins SE Return Bridge East", true, ruins_water], ["Ruins SE Return Bridge West", "Ruins SE Return Bridge East", false, has_hammer], ["Ruins SE Return Bridge East", "Ruins SE Return Bridge West", false, null], ["Ruins SE Lower", "Ruins SE Outside Pyramid", true, ruins_water], ["Ruins SE Outside Pyramid", "Max's Temple", false, ruins_water], ["Max's Temple", "Ruins SE Outside Pyramid", false, null], ["Ruins SE Return Bridge West", "Ruins SW Port Cliff", true, null], ["Ruins SE Lower", "Ruins SE King's Road", false, null], ["Ruins SE King's Road Water", "Ruins NE Geozards Water", true, ruins_water], ["Ruins NE Geozards Water", "Ruins NE Geozard Arena", true, ruins_water], ["Ruins SE King's Road", "Ruins SE King's Road Water", true, ruins_water], ["MT 1F", "MT Landing", false, mutoh_entrance], ["MT Landing", "MT Hammer", false, has_hammer], ["MT Hammer", "MT Lower Water", false, mutoh_water], ["MT Lower Water", "MT BK Chest", false, mutoh_bk_chest], ["MT Lower Water", "MT B3", false, mutoh_bk], ["MT B3", "Eox", true, null], ["MT B3", "MT 1F", false, null], ["Eox", "Post Eox", false, has_hammer], ["Post Eox", "Post MT", false, null], ["Maze Island", "Maze Island Minigame", false, P.band(has_sword, has_rupees(500))], ["Maze Island Minigame", "Maze Island Bomb Chest", false, has_explosives], ["Maze Island Minigame", "Maze Island Minigame Normal", false, has_bow], ["Maze Island Minigame Normal", "Maze Island Minigame Expert", false, has_grapple], ["Maze Island Minigame", "Maze Island Dig", false, has_shovel], ["Frog Warps", "Fishing", false, has_fishing_rod], ["Fishing", "Fishing Big Catch Lure", false, has_lure], ["Fishing", "Fishing Rusty Swordfish", false, can_catch_rsf], ["Fishing", "Fishing Shadows", false, has_swordfish_shadows], ["Fishing", "Fishing Stowfish", false, can_catch_stowfish], ["SW Ocean West", "SW Ocean West Salvage", false, has_salvage], ["SW Ocean East", "SW Ocean East Salvage", false, has_salvage], ["NW Ocean", "NW Ocean Salvage", false, has_salvage], ["SE Ocean", "SE Ocean Salvage", false, has_salvage], ["NE Ocean", "NE Ocean Salvage", false, has_salvage], ["NE Ocean", "NE Ocean Inner", false, P.Has("Regal Necklace")], ["NE Ocean Inner", "NE Ocean", false, null], ["NE Ocean Inner", "NE Ocean Salvage Inner", false, has_salvage], ["NE Ocean", "NW Ocean Corner Salvage", false, P.band(has_salvage, has_sea_chart("NW"))], ["SW Ocean West Salvage", "Salvage 1", false, has_map(1)], ["SW Ocean East Salvage", "Salvage 2", false, has_map(2)], ["NW Ocean Salvage", "Salvage 3", false, has_map(3)], ["NW Ocean Corner Salvage", "Salvage 4", false, has_map(4)], ["SW Ocean West Salvage", "Salvage 5", false, has_map(5)], ["NW Ocean Salvage", "Salvage 6", false, has_map(6)], ["NW Ocean Salvage", "Salvage 7", false, has_map(7)], ["SW Ocean East Salvage", "Salvage 8", false, has_map(8)], ["SW Ocean East Salvage", "Salvage 9", false, has_map(9)], ["NW Ocean Salvage", "Salvage 10", false, has_map(10)], ["NW Ocean Salvage", "Salvage 11", false, has_map(11)], ["SE Ocean Salvage", "Salvage 12", false, has_map(12)], ["SE Ocean Salvage", "Salvage 13", false, has_map(13)], ["SE Ocean Salvage", "Salvage 14", false, has_map(14)], ["SE Ocean Salvage", "Salvage 15", false, has_map(15)], ["SE Ocean Salvage", "Salvage 16", false, has_map(16)], ["SE Ocean Salvage", "Salvage 17", false, has_map(17)], ["SW Ocean East Salvage", "Salvage 18", false, has_map(18)], ["NW Ocean Salvage", "Salvage 19", false, has_map(19)], ["NW Ocean Corner Salvage", "Salvage 20", false, has_map(20)], ["SW Ocean West Salvage", "Salvage 21", false, has_map(21)], ["SE Ocean Salvage", "Salvage 22", false, has_map(22)], ["SE Ocean Salvage", "Salvage 23", false, has_map(23)], ["NE Ocean Salvage", "Salvage 24", false, has_map(24)], ["NE Ocean Salvage", "Salvage 25", false, has_map(25)], ["NE Ocean Salvage Inner", "Salvage 26", false, has_map(26)], ["NE Ocean Salvage", "Salvage 27", false, has_map(27)], ["NE Ocean Salvage Inner", "Salvage 28", false, has_map(28)], ["NE Ocean Salvage", "Salvage 29", false, has_map(29)], ["NE Ocean Salvage", "Salvage 30", false, has_map(30)], ["NE Ocean Salvage", "Salvage 31", false, has_map(31)], ["SW Ocean East", "Bellumbeck", false, P.band(P.band(can_defeat_bellumbeck, has_metals), bellum_access_wreck)], ["Bellumbeck", "Defeat Bellumbeck", false, can_defeat_bellumbeck], ["Defeat Bellumbeck", "Goal", false, P.Filtered(P.True_(), P.kw({options: goal_bellumbeck}))], ["Goal", "Goal Event", false, null], ["Goal", "Goal Event Triforce", false, null], ["Goal", "Goal Event Bellumbeck", false, null], ["TotOK B6 Midway", "Goal", false, P.Filtered(P.True_(), P.kw({options: goal_midway}))], ["Zauz's House", "Goal", false, win_on_metals]];
    return overworld_logic;
  }
  function is_item(item, player, item_name) {
    return P.and_(() => (P.cmp(P.attr(item, "player"), "==", player)), () => (P.cmp(P.attr(item, "name"), "==", item_name)));
  }
  floor_lookup = ({[0]: ph_time_1f, [1]: ph_time_b1, [2]: ph_time_b2, [3]: ph_time_b3, [4]: ph_time_b4, [5]: ph_time_b5, [6]: ph_time_b6, [7]: ph_time_b7, [8]: ph_time_b8, [9]: ph_time_b9, ["7_g"]: ph_time_b7_g, ["7_e"]: ph_time_b7_e, ["8_1c"]: ph_time_b8_1c, ["8_2c"]: ph_time_b8_2c, ["9_1c"]: ph_time_b9_1c, ["9_2c"]: ph_time_b9_2c, [10]: ph_time_b10, [11]: ph_time_b11, [12]: ph_time_b12, ["12_h"]: ph_time_b12_h, [13]: ph_time_b13});
  RULE_DICT = ({["sword"]: ph_has_sword, ["phantom_sword"]: ph_has_sword, ["shield"]: ph_has_shield, ["shovel"]: ph_has_shovel, ["spade"]: ph_has_shovel, ["bow"]: ph_has_bow, ["bombs"]: ph_has_bombs, ["chus"]: ph_has_chus, ["bombchus"]: ph_has_chus, ["grapple"]: ph_has_grapple, ["grappling_hook"]: ph_has_grapple, ["hammer"]: ph_has_hammer, ["boomerang"]: ph_has_boomerang, ["spirit"]: ph_has_spirit, ["spirit_gems"]: ph_has_spirit_gems, ["gems"]: ph_has_spirit_gems, ["hourglass"]: ph_has_phantom_hourglass, ["phantom_hourglass"]: ph_has_phantom_hourglass, ["ph"]: ph_has_phantom_hourglass, ["sun_key"]: ph_has_sun_key, ["ghost_key"]: ph_has_ghost_key, ["kings_key"]: ph_has_kings_key, ["king's_key"]: ph_has_kings_key, ["regal_necklace"]: ph_has_regal_necklace, ["phantom_blade"]: ph_has_phantom_blade, ["heroes_new_clothes"]: ph_has_heros_new_clothes, ["guard_notebook"]: ph_has_guard_notebook, ["kaleidoscope"]: ph_has_kaleidoscope, ["wood_heart"]: ph_has_wood_heart, ["triforce_crest"]: ph_has_triforce_crest, ["sea_chart"]: ph_has_sea_chart, ["courage_crest"]: ph_has_courage_crest, ["cannon"]: ph_has_cannon, ["salvage"]: ph_has_salvage, ["salvage_arm"]: ph_has_salvage, ["fishing_rod"]: ph_has_fishing_rod, ["rod"]: ph_has_fishing_rod, ["fishing"]: ph_has_fishing_rod, ["lure"]: ph_has_big_catch_lure, ["big_catch_lure"]: ph_has_big_catch_lure, ["swordfish_shadows"]: ph_has_swordfish_shadows, ["fish_shadows"]: ph_has_swordfish_shadows, ["can_catch_rsf"]: ph_can_catch_rsf, ["ut_can_stowfish"]: ph_ut_can_stowfish, ["loovar"]: ph_has_loovar, ["rsf"]: ph_has_rsf, ["rusty_swrodfish"]: ph_has_rsf, ["neptoona"]: ph_has_neptoona, ["legendary_neptoona"]: ph_has_neptoona, ["stowfish"]: ph_has_stowfish, ["jolene_letter"]: ph_has_jolene_letter, ["cyclone_slate"]: ph_has_cyclone_slate, ["frog"]: ph_has_frog, ["frog_x"]: ph_has_frog_x, ["frog_phi"]: ph_has_frog_phi, ["frog_n"]: ph_has_frog_n, ["frog_omega"]: ph_has_frog_omega, ["frog_w"]: ph_has_frog_w, ["frog_square"]: ph_has_frog_square, ["frog_se"]: ph_has_se_frogs, ["treasure_map"]: ph_has_treasure_map, ["explosives"]: ph_has_explosives, ["boom"]: ph_has_explosives, ["damage"]: ph_has_damage, ["cave_damage"]: ph_has_cave_damage, ["can_kill_bat"]: ph_can_kill_bat, ["can_kill_blue_chu"]: ph_can_kill_blue_chu, ["can_kill_phantom_eye"]: ph_can_kill_phantom_eyes, ["can_kill_eye_brute"]: ph_can_kill_eye_brute, ["can_kill_bubble"]: ph_can_kill_bubble, ["can_kill_yook"]: ph_can_kill_yook, ["yook"]: ph_can_kill_yook, ["hard_yook"]: ph_can_kill_dark_yook, ["dark_yook"]: ph_can_kill_dark_yook, ["can_steal_from_phantom"]: ph_totok_phantom_steal_object, ["range"]: ph_has_range, ["beam_range"]: ph_beam_range, ["long_range"]: ph_has_range, ["short_range"]: ph_has_short_range, ["mid_range"]: ph_has_mid_range, ["mid_range_pots"]: ph_has_mid_range_pots, ["fire_sword"]: ph_has_fire_sword, ["super_shield"]: ph_has_super_shield, ["beam_sword"]: ph_has_beam_sword, ["sword_beams"]: ph_has_beam_sword, ["cuccoo_dig"]: ph_cuccoo_dig, ["can_make_phantom_sword"]: ph_can_make_phantom_sword, ["can_hit_spin_switches"]: ph_can_hit_spin_switches, ["can_hit_spiral_wall_switches"]: ph_spiral_wall_switches, ["quick_switches"]: ph_quick_switches, ["can_cut_trees"]: ph_can_cut_small_trees, ["can_cut_bamboo"]: ph_can_cut_small_trees, ["rupees"]: ph_has_rupees, ["can_farm_rupees"]: ph_can_farm_rupees, ["island_shop"]: ph_island_shop, ["freebie_card"]: ph_has_freebie_card, ["beedle_shop"]: ph_beedle_shop, ["has_beedle_points"]: ph_has_beedle_points, ["can_get_beedle_bronze"]: ph_can_get_beedle_bronze, ["can_buy_gem"]: ph_can_buy_gem, ["can_buy_quiver"]: ph_can_buy_quiver, ["can_buy_chu_bag"]: ph_can_buy_chu_bag, ["can_buy_heart"]: ph_can_buy_heart, ["can_buy_bomb_bag"]: ph_can_buy_bomb_bag, ["glitched_logic"]: ph_option_glitched_logic, ["glitched"]: ph_option_glitched_logic, ["normal_logic"]: ph_option_normal_logic, ["hard_logic"]: ph_option_hard_logic, ["not_glitched_logic"]: ph_option_not_glitched_logic, ["keysanity"]: ph_option_keysanity, ["vanilla_keys"]: ph_option_keys_vanilla, ["keys_in_own_dungeon"]: ph_option_keys_in_own_dungeon, ["phantoms_hard"]: ph_option_phantoms_hard, ["phantoms_med"]: ph_option_phantoms_med, ["phantoms_easy"]: ph_option_phantoms_easy, ["phantoms_sword_only"]: ph_option_phantoms_sword_only, ["clever_pots"]: ph_clever_pots, ["can_hit_switches"]: ph_can_hit_switches, ["clever_bombs"]: ph_clever_bombs, ["randomize_minigames"]: ph_option_randomize_minigames, ["randomize_frogs"]: ph_option_randomize_frogs, ["start_with_frogs"]: ph_option_start_with_frogs, ["randomize_triforce_crest"]: ph_option_triforce_crest, ["has_required_metals"]: ph_has_required_metals, ["has_zauz_required_metals"]: ph_zauz_required_metals, ["randomize_masked_beedle"]: ph_option_randomize_masked_beedle, ["bellum_access_phantom_door"]: ph_goal_option_phantom_door, ["bellum_access_staircase"]: ph_goal_option_staircase, ["bellum_access_warp"]: ph_goal_option_warp, ["bellum_access_bellumbeck"]: ph_goal_option_spawn_bellumbeck, ["instant_goal"]: ph_goal_option_instant_goal, ["boat_needs_sea_chart"]: ph_option_boat_requires_sea_chart, ["require_chart"]: ph_require_sea_chart, ["require_sea_chart"]: ph_require_sea_chart, ["vanilla_fog"]: ph_option_fog_vanilla, ["open_ghost_ship"]: ph_option_fog_open, ["randomize_harrow"]: ph_option_randomize_harrow, ["goal_dungeons"]: ph_option_goal_dungeons, ["goal_metal_hunt"]: ph_option_goal_metal_hunt, ["goal_midway"]: ph_option_goal_midway, ["can_pass_sea_monsters"]: ph_can_pass_sea_monsters, ["charty_sea_monster"]: ph_charted_sea_monsters, ["no_time_logic"]: ph_option_time_no_logic, ["require_ph"]: ph_option_ph_required, ["has_time"]: ph_has_time, ["is_ut"]: ph_is_ut, ["ut_glitched"]: ph_UT_glitched_logic, ["ut_pedestals_vanilla"]: ph_ut_pedestals_vanilla, ["small_keys"]: ph_has_small_keys, ["boss_key"]: ph_has_boss_key, ["simple_boss_key"]: ph_has_boss_key_simple, ["force_gems"]: ph_has_force_gems, ["shape_crystal"]: ph_has_shape_crystal, ["can_kill_phantoms"]: ph_can_kill_phantoms, ["can_kill_phantoms_traps"]: ph_can_kill_phantoms_traps, ["tricky_switches"]: ph_can_hit_tricky_switches, ["hammer_clip"]: ph_can_hammer_clip, ["bombchu_switches"]: ph_can_hit_bombchu_switches, ["boomerang_return"]: ph_can_boomerang_return, ["arrow_despawn"]: ph_can_arrow_despawn, ["bombchu_camera_lock"]: ph_can_bcl, ["bcl"]: ph_can_bcl, ["sword_glitch"]: ph_can_sword_glitch, ["scroll_clip"]: ph_can_sword_scroll_clip, ["sword_scroll_clip"]: ph_can_sword_scroll_clip, ["grapple_glitch"]: ph_can_grapple_glitch, ["boat_access"]: ph_boat_access, ["can_reach_mp2"]: ph_can_reach_mp2, ["can_reach_mp2_top"]: ph_can_reach_mp2_top, ["mp2_bypass"]: ph_mp2_bypass, ["mp2_bypass_fore"]: ph_mp2_bypass_fore, ["mp3"]: ph_mp3, ["mp3_back"]: ph_mp3_back, ["mp_rat"]: ph_mercay_passage_rat, ["mercay_passage_rat"]: ph_mercay_passage_rat, ["ember_grapple"]: ph_ember_grapple_chest, ["bannan_scroll"]: ph_bannan_scroll, ["bannan_sea_monster"]: ph_bannan_sea_monster, ["salvage_courage_crest"]: ph_salvage_courage_crest, ["ocean_sw_west"]: ph_can_enter_ocean_sw_west, ["ss_wayfarer"]: ph_ss_wayfarer, ["nyave_fight"]: ph_nyave_fight, ["se_ocean"]: ph_enter_se_ocean, ["salvage_behind_bannan"]: ph_salvage_behind_bannan, ["oshus_gem"]: ph_oshus_gem, ["ruins_geozards"]: ph_ruins_geozards, ["ruins_water"]: ph_ruins_lower_water, ["ruins_stalfos_n"]: ph_ruins_stalfos_n, ["ruins_stalfos_s"]: ph_ruins_stalfos_n, ["ice_field"]: ph_ice_field, ["pirate_ambush_ne"]: ph_pirate_ambush_ne, ["pirate_ambush_se"]: ph_pirate_ambush_se, ["pirate_ambush_nw"]: ph_pirate_ambush_nw, ["tof_3f"]: ph_tof_3f, ["tof_maze"]: ph_tof_maze, ["tof_key_drop"]: ph_tof_key_drop, ["tof_3f_key_door"]: ph_tof_3f_key_door, ["tof_bk"]: ph_tof_enter_blaaz, ["tof_blaaz"]: ph_tof_blaaz, ["tow_b1"]: ph_tow_b1, ["tow_key"]: ph_tow_key_door, ["tow_cyclok"]: ph_tow_enter_cyclok, ["enter_toc"]: ph_can_enter_toc, ["toc_door_1"]: ph_toc_key_door_1, ["toc_door_2"]: ph_toc_key_door_2, ["toc_door_3"]: ph_toc_key_door_3, ["toc_1f_west"]: ph_toc_switch_1, ["toc_grapple"]: ph_toc_grapple_chest, ["toc_beamos_ut"]: ph_toc_beamos_ut, ["toc_crystal_south"]: ph_toc_crystal_south, ["toc_crystal_south_abstract"]: ph_toc_crystal_south_abstract, ["toc_spike_corridor"]: ph_toc_spike_corridor, ["toc_switch_state"]: ph_toc_final_switch_state, ["toc_boss_key"]: ph_toc_boss_key, ["ghost_ship"]: ph_has_ghost_ship_access, ["enter_gs"]: ph_has_ghost_ship_access, ["gs_triangle"]: ph_has_gs_triangle_crystal, ["gs_barrel"]: ph_ghost_ship_barrel, ["beat_gs"]: ph_beat_ghost_ship, ["goron_shortcut"]: ph_goron_shortcut, ["goron_south_reverse"]: ph_goron_south_reverse, ["goron_entrance"]: ph_goron_entrance, ["goron_chus"]: ph_goron_chus, ["meet_gorons"]: ph_meet_all_gorons, ["gt_b1"]: ph_gt_b1, ["gt_b2_back"]: ph_gt_b2_back, ["gt_enter_dongo"]: ph_gt_enter_dongo, ["gt_dongo"]: ph_can_beat_dongo, ["toi_3f_boomerang"]: ph_toi_3f_boomerang, ["toi_b2"]: ph_toi_b2, ["toi_key_doors"]: ph_toi_key_doors, ["toi_key_door_1"]: ph_toi_key_door_1, ["toi_key_door_2"]: ph_toi_key_door_2, ["toi_key_door_3"]: ph_toi_key_door_3, ["toi_2f"]: ph_toi_2f, ["toi_3f"]: ph_toi_3f, ["toi_3f_switch"]: ph_toi_3f_switch, ["toi_miniboss"]: ph_toi_miniboss, ["toi_shortcut"]: ph_toi_shortcut, ["toi_b1"]: ph_toi_b1, ["toi_key_1_ut"]: ph_toi_key_door_1_ut, ["toi_b1_switch"]: ph_toi_b2_switch_room, ["toi_b2_north"]: ph_toi_b2_north, ["toi_boss_door"]: ph_toi_boss_door, ["gleeok"]: ph_gleeok, ["mutoh_entrance"]: ph_mutoh_entrance, ["mutoh_water"]: ph_mutoh_water, ["mutoh_key_doors"]: ph_mutoh_key_doors, ["mutoh_bk_chest"]: ph_mutoh_bk_chest, ["mutoh_boss_door"]: ph_mutoh_boss_door, ["bellum_warp"]: ph_totok_blue_warp, ["bellum_staircase"]: ph_totok_bellum_staircase, ["can_beat_bellum"]: ph_can_beat_bellum, ["can_beat_ghost_ship_fight"]: ph_can_beat_ghost_ship_fight, ["can_beat_bellumbeck"]: ph_can_beat_bellumbeck, ["bellumbeck_quick_finish"]: ph_bellumbeck_quick_finish, ["win_on_metals"]: ph_win_on_metals, ["totok_1f"]: ph_totok_1f, ["totok_1f_chest"]: ph_totok_1f_chest, ["totok_1f_chart"]: ph_totok_1f_chart, ["totok_b1"]: ph_totok_b1, ["totok_b1_key"]: ph_totok_b1_key, ["totok_b1_phantom"]: ph_totok_b1_phantom, ["totok_b1_bow"]: ph_totok_b1_bow, ["totok_b2"]: ph_totok_b2, ["totok_b2_key"]: ph_totok_b2_key, ["totok_b2_phantom"]: ph_totok_b2_phantom, ["totok_b2_chu"]: ph_totok_b2_chu, ["totok_b3"]: ph_totok_b3, ["totok_b3_nw"]: ph_totok_b3_nw, ["totok_b3_se"]: ph_totok_b3_se, ["totok_b3_sw"]: ph_totok_b3_sw, ["totok_b3_bow"]: ph_totok_b3_bow, ["totok_b3_key"]: ph_totok_b3_key, ["totok_b3_phantom"]: ph_totok_b3_phantom, ["totok_b35"]: ph_totok_b35, ["totok_b4"]: ph_totok_b4, ["totok_b4_key"]: ph_totok_b4_key, ["totok_b4_eyes"]: ph_totok_b4_eyes, ["totok_b4_phantom"]: ph_totok_b4_phantom, ["totok_b5"]: ph_totok_b5, ["totok_b5_alt"]: ph_totok_b5_alt, ["totok_b5_chest"]: ph_totok_b5_chest, ["totok_b5_alt_chest"]: ph_totok_b5_alt_chest, ["totok_b6"]: ph_totok_b6, ["totok_b6_bow"]: ph_totok_b6_bow, ["totok_b6_phantom"]: ph_totok_b6_phantom, ["totok_b6_crest"]: ph_totok_b6_crest, ["totok_b7"]: ph_totok_b7, ["totok_b7_crystal"]: ph_totok_b7_crystal, ["totok_b7_switch_chest"]: ph_totok_b7_switch_chest, ["totok_b8"]: ph_totok_b8, ["totok_b8_phantom"]: ph_totok_b8_phantom, ["totok_b9"]: ph_totok_b9, ["totok_b7_phantom"]: ph_totok_b7_phantom, ["totok_b9_phantom"]: ph_totok_b9_phantom, ["totok_b9_ghosts"]: ph_totok_b9_ghosts, ["totok_b9_corner_chest"]: ph_totok_b9_corner_chest, ["totok_b8_2_crystal_chest"]: ph_totok_b8_2_crystal_chest, ["totok_b10"]: ph_totok_b10, ["totok_b10_key"]: ph_totok_b10_key, ["totok_b10_phantom"]: ph_totok_b10_phantom, ["totok_b10_eye"]: ph_totok_b10_eye, ["totok_b10_hammer"]: ph_totok_b10_hammer, ["totok_b11"]: ph_totok_b11, ["totok_b11_phantom"]: ph_totok_b11_phantom, ["totok_b11_eyes"]: ph_totok_b11_eyes, ["totok_b12"]: ph_totok_b12, ["totok_b12_nw"]: ph_totok_b12_nw, ["totok_b12_ne"]: ph_totok_b12_ne, ["totok_b12_phantom"]: ph_totok_b12_phantom, ["totok_b12_ghost"]: ph_totok_b12_ghost, ["totok_b12_hammer"]: ph_totok_b12_hammer, ["totok_b13"]: ph_totok_b13, ["totok_b13_chest"]: ph_totok_b13_chest, ["b13_door"]: ph_totok_b13_door, ["has"]: ph_has, ["gust_ledge"]: ph_gust_ledge});
  is_ut = P.Has("_is_ut");
  is_not_ut = P.Has("_is_not_ut");
  ut_glitched = P.Has("_UT_Glitched_Logic");
  hard_logic = P.bor([P.OptionFilter(PhantomHourglassLogic, 0, "gt")], ut_glitched);
  glitched_logic = P.bor([P.OptionFilter(PhantomHourglassLogic, 1, "gt")], ut_glitched);
  normal_logic = [P.OptionFilter(PhantomHourglassLogic, 0)];
  not_glitched_logic = [P.OptionFilter(PhantomHourglassLogic, 1, "le")];
  keysanity = [P.OptionFilter(PhantomHourglassKeyRandomization, 2)];
  smart_keys = P.band(is_ut, [P.OptionFilter(PhantomHourglassUTSmartKeys, 1)]);
  vanilla_keys = [P.OptionFilter(PhantomHourglassKeyRandomization, 0)];
  keys_own_dungeon = [P.OptionFilter(PhantomHourglassKeyRandomization, 1, "le")];
  pedestals_vanilla = [P.OptionFilter(PhantomHourglassRandomizePedestalItems, 0)];
  pedestals_abstract_vanilla = [P.OptionFilter(PhantomHourglassRandomizePedestalItems, 1)];
  pedestals_vanilla_any = [P.OptionFilter(PhantomHourglassRandomizePedestalItems, 1, "le")];
  pedestals_own_dungeon = [P.OptionFilter(PhantomHourglassRandomizePedestalItems, 2)];
  pedestals_anywhere = [P.OptionFilter(PhantomHourglassRandomizePedestalItems, 3)];
  pedestals_not_vanilla = [P.OptionFilter(PhantomHourglassRandomizePedestalItems, 0, "gt")];
  vanilla_caves = [P.OptionFilter(PhantomHourglassShuffleCaves, 0)];
  vanilla_dungeons = [P.OptionFilter(PhantomHourglassShuffleDungeonEntrances, 0)];
  vanilla_bosses = [P.OptionFilter(PhantomHourglassShuffleBosses, 0)];
  randomize_minigames = [P.OptionFilter(PhantomHourglassRandomizeMinigames, 0, "gt")];
  has_sword = P.bor(P.Has("Sword (Progressive)"), P.Has("Oshus' Sword"));
  has_phantom_sword = P.bor(P.Has("Sword (Progressive)", 2), P.band(has_sword, P.Has("Phantom Sword")));
  has_shield = P.Has("Shield");
  has_shovel = P.Has("Shovel");
  has_bow = P.bor(P.Has("Bow (Progressive)"), P.Has("Bow"));
  has_bombs = P.bor(P.Has("Bombs (Progressive)"), P.Has("Bomb Bag"));
  has_chus = P.bor(P.Has("Bombchus (Progressive)"), P.Has("Bombchu Bag"));
  has_grapple = P.Has("Grappling Hook");
  has_hammer = P.Has("Hammer");
  has_boomerang = P.Has("Boomerang");
  has_ph = P.Has("Phantom Hourglass");
  has_phantom_blade = P.Has("Phantom Blade");
  has_triforce_crest = P.bor(P.Has("Triforce Crest"), [P.OptionFilter(PhantomHourglassTriforceCrestRandomization, 0)]);
  has_courage_crest = P.Has("Courage Crest");
  has_cannon = P.Has("Cannon");
  has_salvage = P.Has("Salvage Arm");
  has_fishing_rod = P.bor(P.Has("Fishing Rod"), P.Has("Fishing Rod (Progressive)"));
  has_lure = P.bor(P.Has("Big Catch Lure"), P.Has("Fishing Rod (Progressive)", 2));
  has_swordfish_shadows = P.bor(P.Has("Swordfish Shadows"), P.Has("Fishing Rod (Progressive)", 3));
  can_catch_rsf = P.bor(has_lure, has_swordfish_shadows);
  can_catch_stowfish = P.band(has_swordfish_shadows, P.bor(has_lure, ut_glitched));
  has_rsf = has_fish("Rusty Swordfish");
  has_neptoona = has_fish("Legendary Neptoona");
  has_stowfish = P.band(has_fish("Stowfish"), P.HasGroup("Normal Fish"));
  has_cyclone_slate = P.Has("Cyclone Slate");
  has_frog_x = has_frog("X", "SW");
  has_frog_n = has_frog("N", "NW");
  has_frog_se = P.bor(has_frog("Omega", "SE"), has_frog("W", "SE"));
  has_frog_square = has_frog("Square", "NE");
  has_frog_phi = has_frog("Phi", "SW");
  has_explosives = P.bor(has_bombs, has_chus);
  has_swordless_cave_damage = P.Or(has_bombs, has_bow, has_grapple, has_hammer);
  has_swordless_damage = P.bor(has_swordless_cave_damage, has_chus);
  has_cave_damage = P.Or(has_sword, has_swordless_cave_damage);
  has_damage = P.bor(has_cave_damage, has_chus);
  has_fire_sword = P.band(has_sword, has_spirit("Power", 2));
  has_super_shield = P.band(has_spirit("Wisdom", 2), has_shield);
  has_beam_sword = P.band(has_sword, has_spirit("Courage", 2));
  has_stun_sword = P.band(has_sword, P.bor(has_boomerang, has_super_shield));
  can_cut_bamboo = P.bor(has_sword, has_explosives);
  clever_pots = hard_logic;
  clever_bombs = P.bor(has_bombs, hard_logic);
  can_kill_bat = P.bor(has_damage, has_boomerang);
  can_kill_dark_yook = P.Or(has_sword, has_bow, has_hammer, has_grapple);
  can_kill_yook = P.bor(can_kill_dark_yook, hard_logic);
  can_kill_blue_chu = P.bor(P.bor(has_swordless_cave_damage, has_beam_sword), has_stun_sword);
  can_kill_phantom_eyes = P.bor(has_swordless_damage, clever_pots);
  can_kill_eye_brute = P.bor(P.bor(P.bor(hard_logic, has_hammer), has_chus), P.band(has_bow, has_sword));
  can_kill_bubble = P.bor(P.bor(has_swordless_damage, has_stun_sword), has_fire_sword);
  can_steal_from_phantom = P.bor(can_kill_bat, clever_pots);
  has_range = P.Or(has_boomerang, has_bow, has_grapple);
  has_beam_range = P.bor(has_range, has_beam_sword);
  has_mid_range = P.bor(P.bor(has_range, has_beam_sword), has_hammer);
  has_short_range = P.bor(has_mid_range, clever_bombs);
  has_pot_range = P.bor(has_short_range, clever_pots);
  cucco_dig = P.band(has_shovel, has_grapple);
  lazy_cuccos = has_grapple;
  can_hit_switches = P.bor(can_kill_bat, clever_pots);
  can_hit_spin_switches = P.bor(has_sword, P.band(hard_logic, P.bor(has_explosives, has_boomerang)));
  can_hit_spiral_switches = P.bor(P.bor(has_boomerang, has_hammer), has_explosives);
  quick_switches = P.bor(has_boomerang, P.band(has_bow, hard_logic));
  tricky_switches = P.bor(has_short_range, clever_pots);
  hammer_glitch = P.band(has_hammer, glitched_logic);
  bombchu_switches = P.bor(has_chus, hammer_glitch);
  boomerang_glitch = P.band(has_boomerang, glitched_logic);
  arrow_glitch = P.band(has_bow, glitched_logic);
  chu_glitch = P.band(has_chus, glitched_logic);
  sword_glitch = P.band(has_sword, glitched_logic);
  grapple_glitch = P.band(has_grapple, glitched_logic);
  sword_scroll_clip = P.band(P.band(has_sword, glitched_logic), P.Has("Swordsman's Scroll"));
  ut_vanilla_keys = P.band(smart_keys, vanilla_keys);
  ut_keys_own_dungeon = P.band(smart_keys, keys_own_dungeon);
  boss_keys_vanilla = [P.OptionFilter(PhantomHourglassRandomizeBossKeys, [0, 3], "in")];
  boss_keys_own_dungeon = [P.OptionFilter(PhantomHourglassRandomizeBossKeys, 2, "ne")];
  ut_boss_keys_own_dungeon = P.band(boss_keys_own_dungeon, smart_keys);
  open_post_dungeon = [P.OptionFilter(PhantomHourglassOpenPostDungeonLocations, 1)];
  can_farm_rupees = P.Or(P.And(P.Has("_has_treasure_teller"), P.Or(P.band(P.Has("_can_farm_totok"), has_phantom_sword), P.band(randomize_minigames, P.HasAny("_can_play_archery", "_can_play_cannon_game", "_can_play_goron_race")))), P.band(P.Has("_can_play_harrow"), [P.OptionFilter(PhantomHourglassRandomizeHarrow, 1)]));
  shop_restocks = [P.OptionFilter(PhantomHourglassShopsanity, "restocks", "contains")];
  shop_potions = [P.OptionFilter(PhantomHourglassShopsanity, "potions", "contains")];
  beedle_bronze = P.bor(P.HasBeedlePoints(1), has_rupees(80));
  phantom_grapple = P.band(has_grapple, P.bor(ut_glitched, [P.OptionFilter(PhantomHourglassPhantomCombatDifficulty, 3)]));
  phantom_stun = P.band(P.bor(ut_glitched, [P.OptionFilter(PhantomHourglassPhantomCombatDifficulty, 2, "ge")]), P.Or(has_bow, has_hammer, has_fire_sword));
  phantom_traps = P.bor(ut_glitched, [P.OptionFilter(PhantomHourglassPhantomCombatDifficulty, 1, "ge")]);
  can_kill_phantoms = P.bor(P.bor(has_phantom_sword, phantom_grapple), phantom_stun);
  can_kill_phantoms_traps = P.bor(can_kill_phantoms, phantom_traps);
  can_pass_sea_monster = P.bor(has_cannon, [P.OptionFilter(PhantomHourglassSkipOceanFights, 1)]);
  goal_midway = [P.OptionFilter(PhantomHourglassGoal, P.attr(PhantomHourglassGoal, "option_triforce_door"))];
  goal_bellumbeck = [P.OptionFilter(PhantomHourglassBellumAccess, 4, "ne"), P.OptionFilter(PhantomHourglassGoal, 0, "ne")];
  bellum_access_b13 = [P.OptionFilter(PhantomHourglassBellumAccess, 0)];
  bellum_access_staircase_plus = [P.OptionFilter(PhantomHourglassBellumAccess, 1, "ge")];
  bellum_access_warp = [P.OptionFilter(PhantomHourglassBellumAccess, 2)];
  bellum_access_wreck = [P.OptionFilter(PhantomHourglassBellumAccess, 3)];
  has_go_mode = P.band(is_ut, P.Has("_required_dungeon", P.FromOption(PhantomHourglassDungeonsRequired), P.kw({options: [P.OptionFilter(PhantomHourglassGoal, 1)]})));
  has_metals = P.bor(P.band(P.HasGroup("Metals", P.FromWorldAttr("required_metals")), P.Filtered(P.HasRequiredSpirits(), P.kw({options: [P.OptionFilter(PhantomHourglassBossRewardPool, 1)], filtered_resolution: true}))), has_go_mode);
  win_on_metals = P.Filtered(has_metals, P.kw({options: [P.OptionFilter(PhantomHourglassBellumAccess, P.attr(PhantomHourglassBellumAccess, "option_zauz"))]}));
  ember_grapple_chest = P.bor(has_grapple, sword_glitch);
  oshus_gem = P.bor(P.band(has_phantom_blade, has_ph), P.Has("_beat_tow"));
  can_defeat_bellum = P.And(has_grapple, has_phantom_sword, has_bow, has_spirit("Courage"));
  can_defeat_bellumbeck = P.band(has_phantom_sword, has_spirit("Courage"));
  bannan_scroll = P.band(P.Has("_wayfarer_trade"), can_pass_sea_monster);
  bannan_sea_monster = P.And(require_sea_chart("NW"), P.bor(can_pass_sea_monster, ut_glitched));
  ghost_ship_access = P.And(require_sea_chart("NW"), P.bor([P.OptionFilter(PhantomHourglassFogSettings, 2)], P.band(P.band(has_spirit("Power"), has_spirit("Wisdom")), has_spirit("Courage"))));
  goron_chus = P.bor(P.band(has_shovel, P.bor(P.bor(has_bow, has_grapple), P.band(has_hammer, hard_logic))), P.band(has_hammer, glitched_logic));
  ice_field = P.bor(P.Has("_beat_toi"), P.band(can_kill_dark_yook, has_bombs));
  ruins_water = P.Has("_ruins_lower_water");
  unlock_ambush = P.bor(P.Has("_beat_ghost_ship"), open_post_dungeon);
  pirate_ambush_nw = P.band(P.band(P.band(P.Has("_beat_cubus_sisters"), P.Has("_beat_ghost_ship")), vanilla_dungeons), vanilla_bosses);
  mp_rat = P.bor(can_kill_bat, P.band(clever_pots, vanilla_caves));
  can_reach_mp2 = P.Or(has_small_keys("Mountain Passage", 2), P.Filtered(P.Or(P.And(P.bor(smart_keys, is_not_ut), mp_rat), P.Filtered(has_small_keys("Mountain Passage", 1), P.kw({options: vanilla_caves}))), P.kw({options: keys_own_dungeon})), savescum_keys("Mountain Passage", 1));
  mp2_top = P.bor(has_small_keys("Mountain Passage", 2), P.band(ut_glitched, has_small_keys("Mountain Passage", 1)));
  mp2_bypass_fore = P.Or(has_small_keys("Mountain Passage", 3), savescum_keys("Mountain Passage", 2), P.And(P.bor(P.Filtered(P.Or(), P.kw({options: vanilla_caves})), keys_own_dungeon), has_small_keys("Mountain Passage", 2), P.bor(is_not_ut, smart_keys)));
  mp2_bypass = P.Or(has_small_keys("Mountain Passage", 3), savescum_keys("Mountain Passage", 2), hard_logic);
  mp3 = P.Or(has_small_keys("Mountain Passage", 3), savescum_keys("Mountain Passage", 1), P.band(has_small_keys("Mountain Passage", 1), ut_keys_own_dungeon), P.band(P.band(keys_own_dungeon, is_not_ut), mp_rat));
  mp3_back = P.Or(has_small_keys("Mountain Passage", 3), P.band(has_small_keys("Mountain Passage", 2), P.bor(P.Filtered(P.Or(), P.kw({options: vanilla_caves})), keys_own_dungeon)), savescum_keys("Mountain Passage", 1));
  tof_maze = P.bor(has_small_keys("Temple of Fire"), P.band(ut_keys_own_dungeon, can_kill_bat));
  tof_3f = P.And(P.bor(has_small_keys("Temple of Fire", 2), ut_keys_own_dungeon), P.bor(P.bor(P.bor(has_boomerang, has_hammer), clever_bombs), P.band(P.band(hard_logic, has_chus), P.bor(has_bow, has_grapple))));
  tof_key_drop = P.bor(has_boomerang, P.band(has_grapple, hard_logic));
  tof_key_door = P.bor(has_small_keys("Temple of Fire", 3), P.band(ut_keys_own_dungeon, tof_key_drop));
  tof_bk = P.bor(has_boss_key("Temple of Fire"), P.band(has_boomerang, ut_boss_keys_own_dungeon));
  tow_key_ut = P.band(P.band(is_ut, has_shovel), P.bor(vanilla_keys, P.band(has_bombs, keys_own_dungeon)));
  tow_key = P.bor(has_small_keys("Temple of Wind"), tow_key_ut);
  tow_bk = P.band(has_bombs, P.bor(has_boss_key("Temple of Wind"), P.band(ut_boss_keys_own_dungeon, tow_key_ut)));
  toc_door_1 = P.And(has_damage, P.Or(toc_key_doors(3, 1), P.band(P.band(ut_keys_own_dungeon, not_glitched_logic), P.bor(has_explosives, vanilla_keys))));
  toc_door_2 = P.Or(toc_key_doors(3, 3, 2), P.band(toc_key_doors(3, 2), pedestals_vanilla_any), P.band(is_ut, P.Or(P.band(savescum_keys("Temple of Courage", 1), has_hammer), P.band(P.band(not_glitched_logic, smart_keys), P.Or(P.band(P.band(P.band(keys_own_dungeon, has_explosives), has_grapple), has_bow), P.band(vanilla_keys, P.bor(has_explosives, P.band(has_bow, has_grapple))))))));
  toc_all_checks_door_3 = P.Or(P.band(P.band(keys_own_dungeon, has_bow), has_explosives), P.band(vanilla_keys, P.bor(hammer_glitch, P.band(has_bow, P.bor(has_grapple, has_explosives)))));
  toc_door_3 = P.Or(toc_key_doors(3, 3, 3), P.band(is_ut, P.Or(P.band(smart_keys, toc_all_checks_door_3), P.band(savescum_keys("Temple of Courage", 1), has_hammer), P.band(savescum_keys("Temple of Courage", 2), has_grapple))));
  gs_barrel = P.bor(P.bor(P.bor(P.bor(has_hammer, has_boomerang), has_grapple), has_shape_crystals("Ghost Ship", "Round")), P.band(has_bombs, hard_logic));
  gs_triangle = P.bor(has_shape_crystals("Ghost Ship", "Triangle"), P.band(smart_keys, pedestals_vanilla_any));
  gt_bk = P.bor(has_boss_key("Goron Temple"), P.band(ut_boss_keys_own_dungeon, has_chus));
  toi = "Temple of Ice";
  toi_all_doors_ut = P.band(P.band(P.band(P.band(P.band(smart_keys, keys_own_dungeon), has_grapple), has_explosives), has_bow), quick_switches);
  toi_3f_boomerang = P.band(quick_switches, P.bor(has_boomerang, has_grapple));
  toi_door_1 = P.bor(toi_key_doors(3, 1), P.band(is_ut, P.Or(savescum_keys(toi, 1), P.band(smart_keys, P.Or(toi_all_doors_ut, P.And(P.band(toi_3f_boomerang, not_glitched_logic), P.bor(vanilla_keys, P.band(keys_own_dungeon, P.bor(P.band(P.bor(has_explosives, has_boomerang), hard_logic), has_bombs)))))))));
  toi_door_2 = P.Or(toi_key_doors(3, 2), P.band(is_ut, P.Or(P.Filtered(P.band(keys_own_dungeon, quick_switches), P.kw({options: not_glitched_logic})), savescum_keys(toi, 1), toi_all_doors_ut)));
  toi_b2 = P.band(P.band(has_bow, has_grapple), P.Or(P.band(quick_switches, P.Has("_toi_b1_switch")), P.band(chu_glitch, has_boomerang)));
  toi_door_3 = P.Or(toi_key_doors(3, 3), toi_all_doors_ut, P.And(ut_glitched, has_small_keys("Temple of Ice", 1), has_hammer, has_grapple, has_explosives));
  toi_bk = P.bor(has_boss_key(toi), P.band(ut_boss_keys_own_dungeon, toi_all_doors_ut));
  gleeok = P.band(has_grapple, P.bor(P.bor(P.bor(has_sword, P.Has("Bombs (Progressive)", 2)), has_hammer), P.band(P.Has("Bomb Bag"), P.Has("Bomb Bag Upgrade"))));
  mt = "Mutoh's Temple";
  mutoh_entrance = P.Or(has_explosives, P.band(has_hammer, hard_logic), P.band(has_boomerang, P.bor(has_bow, has_sword)));
  mutoh_water = P.Or(P.band(P.band(has_explosives, has_beam_sword), glitched_logic), arrow_glitch, P.And(has_bow, P.bor(has_boomerang, has_beam_sword), P.bor(mt_keys(2, 1), ut_keys_own_dungeon)));
  mutoh_bk_chest = P.Or(has_small_keys(mt, 2), ut_keys_own_dungeon, savescum_keys(mt, 1));
  mutoh_bk = P.bor(has_boss_key(mt), P.band(ut_boss_keys_own_dungeon, mutoh_bk_chest));
  time_logic_none = P.bor(ut_glitched, [P.OptionFilter(PhantomHourglassTimeLogic, 5)]);
  time_require_ph = P.bor(ut_glitched, [P.OptionFilter(PhantomHourglassTimeRequiresHourglass, 1)]);
  totok = "Temple of the Ocean King";
  ut_pedestals_vanilla = P.band(smart_keys, pedestals_vanilla);
  totok_1f = has_floor_time(0);
  totok_1f_chest = has_floor_time(0, 5);
  totok_b1 = P.band(has_floor_time(1), has_spirit("Power"));
  totok_b1_key = P.Or(P.band(P.bor(has_explosives, has_grapple), has_floor_time(1, 15)), P.band(has_boomerang, has_floor_time(1, 25)));
  totok_b1_phantom = P.Or(P.band(has_phantom_sword, has_floor_time(1, 10)), P.band(can_kill_phantoms, has_floor_time(1, 30)));
  totok_b1_bow = P.band(P.band(has_bow, has_grapple), has_floor_time(1, 12));
  totok_b1_all_checks_ut = P.And(ut_keys_own_dungeon, has_spirit("Power"), totok_b1_bow, totok_b1_key, totok_b1_phantom);
  totok_1f_chart = P.band(has_floor_time(0, 15), P.Or(totok_keys(1), totok_b1_all_checks_ut));
  totok_b2 = P.band(has_floor_time(2), P.bor(totok_keys(2), totok_b1_all_checks_ut));
  totok_b2_key = P.Or(P.band(has_explosives, has_floor_time(2, 15)), P.band(boomerang_glitch, has_floor_time(2, 20)), P.band(clever_pots, has_floor_time(2, 70)));
  totok_b2_phantom = P.band(P.band(has_phantom_sword, P.bor(has_mid_range, has_explosives)), has_floor_time(2, 20));
  totok_b2_chu = P.band(bombchu_switches, has_floor_time(2, 20));
  totok_b2_all_checks_ut = P.And(totok_b1_all_checks_ut, totok_b2_phantom, totok_b2_chu, totok_b2_key);
  totok_b3 = P.band(has_floor_time(3), P.bor(totok_keys(3), totok_b2_all_checks_ut));
  totok_b3_nw = has_floor_time(3, 5);
  totok_b3_se = has_floor_time(3, 10);
  totok_b3_bow = P.band(has_bow, P.bor(P.band(has_shovel, has_floor_time(3, 20)), has_floor_time(3, 25)));
  totok_b3_key = P.band(can_steal_from_phantom, has_floor_time(3, 5));
  totok_b3_phantom = P.band(has_grapple, P.Or(P.band(has_phantom_sword, P.Or(P.band(has_shovel, has_floor_time(3, 15)), has_floor_time(3, 20))), P.band(can_kill_phantoms_traps, has_floor_time(3, 35))));
  totok_b35 = has_floor_time(4);
  totok_b4 = P.band(has_spirit("Wisdom"), has_floor_time(4));
  totok_b4_key = P.Or(P.band(boomerang_glitch, has_floor_time(4, 6)), P.band(bombchu_switches, P.Or(P.band(has_bow, has_floor_time(4, 12)), P.band(has_pot_range, has_floor_time(4, 20)))), P.band(has_bombs, P.Or(P.band(has_bow, has_floor_time(4, 20)), P.band(has_pot_range, has_floor_time(4, 40)))));
  totok_b4_eyes = P.band(can_kill_phantom_eyes, P.Or(P.band(has_bow, has_floor_time(4, 25)), P.band(has_pot_range, has_floor_time(4, 40))));
  totok_b4_phantom = P.band(has_phantom_sword, P.Or(P.band(has_bow, has_floor_time(4, 15)), P.band(has_pot_range, has_floor_time(4, 25))));
  totok_b4_all_checks_ut = P.And(totok_b2_all_checks_ut, has_spirit("Wisdom"), totok_b3_phantom, totok_b3_bow, totok_b4_phantom, totok_b4_eyes, totok_b4_key);
  totok_b3_sw = P.band(has_floor_time(3, 7), P.bor(totok_keys(4), totok_b4_all_checks_ut));
  totok_b5 = P.band(has_floor_time(5), P.bor(totok_deep_keys(5), totok_b4_all_checks_ut));
  totok_b5_alt = P.band(bombchu_switches, totok_b5);
  totok_b5_chest = P.band(P.band(can_kill_bubble, has_pot_range), has_floor_time(5, 25));
  totok_b5_alt_chest = P.band(P.bor(has_shovel, has_grapple), has_floor_time(5, 7));
  totok_b6 = has_floor_time(6);
  totok_b6_bow = P.band(has_bow, has_floor_time(6, 10));
  totok_b6_phantom = P.band(has_phantom_sword, has_floor_time(6, 15));
  totok_b6_crest = P.band(has_sea_chart("SW"), has_floor_time(6, 10));
  totok_b7 = P.band(has_triforce_crest, has_floor_time(7));
  totok_b7_crystal = P.Or(P.band(has_grapple, has_floor_time("7_g")), P.band(can_hit_switches, has_floor_time("7_e")));
  totok_b7_switch_chest = P.band(has_range, P.bor(has_floor_time("7_g", 15), has_floor_time("7_e", 30)));
  totok_b7_phantom = P.Or(P.band(has_phantom_sword, has_floor_time("7_e", 20)), P.band(can_kill_phantoms, has_floor_time("7_e", 70)));
  totok_b8 = has_floor_time(8);
  totok_b8_phantom = P.Or(P.band(has_phantom_sword, has_floor_time(8, 25)), P.band(can_kill_phantoms, has_floor_time(8, 45)));
  totok_b8_2_crystals_chest = P.And(P.bor(has_explosives, pedestals_not_vanilla), P.Or(ut_pedestals_vanilla, P.band(totok_shape_crystals("Round", "B8"), totok_shape_crystals("Triangle", "B8"))), P.Or(P.band(pedestals_not_vanilla, has_floor_time("8_2c", 15)), P.band(pedestals_vanilla, has_floor_time("8_2c", 30))));
  totok_b9 = P.Or(P.band(bombchu_switches, has_floor_time("9_1c")), P.And(P.bor(totok_shape_crystals("Triangle", "B8"), ut_pedestals_vanilla), P.bor(has_explosives, pedestals_not_vanilla), has_floor_time("9_2c")), P.And(P.band(totok_shape_crystals("Square", "West"), pedestals_not_vanilla), P.bor(totok_shape_crystals("Round", "B8"), has_hammer), has_floor_time("8_2c", 5)));
  totok_b9_abstract_triangle = P.band(totok_shape_crystals("Triangle", "B8"), pedestals_not_vanilla);
  totok_b9_phantom = P.Or(P.band(P.bor(bombchu_switches, totok_b9_abstract_triangle), totok_b9_routes(9)), totok_b9_routes("9_1c"));
  totok_b9_crystal = P.band(can_steal_from_phantom, has_floor_time(9, 10));
  totok_b9_wizzrobes = P.bor(has_floor_time("9_1c", 30), P.band(bombchu_switches, has_floor_time(9, 30)));
  totok_b9_corner_chest = P.Or(P.bor(P.bor(has_hammer, ut_pedestals_vanilla), P.band(totok_shape_crystals("Round", "B8"), has_floor_time("8_2c"))), P.band(P.bor(totok_b9_square_crystal("West"), has_grapple), P.bor(has_floor_time(9, 25), has_floor_time("9_2c"))));
  totok_b9_all_crystals = P.And(totok_b9_square_crystal("Center"), totok_shape_crystals("Round", "B9"), totok_shape_crystals("Triangle", "B9"));
  totok_b10_inner = P.bor(has_explosives, P.band(grapple_glitch, has_hammer));
  totok_b10 = P.band(P.bor(ut_pedestals_vanilla, totok_b9_all_crystals), has_floor_time(10));
  totok_b10_key = P.band(can_steal_from_phantom, has_floor_time(10, 10));
  totok_b10_phantom = P.band(totok_b10_inner, P.Or(P.band(has_phantom_sword, has_floor_time(10, 30)), P.band(can_kill_phantoms_traps, has_floor_time(10, 45))));
  totok_b10_eyes = P.band(P.band(totok_b10_inner, has_grapple), P.Or(P.band(has_chus, has_floor_time(10, 40)), has_floor_time(10, 45)));
  totok_b10_hammer = P.band(P.band(has_hammer, totok_b10_inner), P.Or(P.band(has_chus, has_floor_time(10, 20)), has_floor_time(10, 35)));
  totok_b10_all_checks_ut = P.And(totok_b4_all_checks_ut, has_triforce_crest, has_spirit("Courage"), has_sea_chart("SW"), has_hammer, totok_b10_inner, has_shovel);
  totok_b11 = P.band(P.band(totok_b10_inner, has_floor_time(11)), P.bor(totok_deep_keys(6), totok_b10_all_checks_ut));
  totok_b11_phantom = P.band(has_phantom_sword, has_floor_time(11, 10));
  totok_b11_eyes = has_floor_time(11, 25);
  totok_b12 = totok_b12_routes();
  totok_b12_nw = totok_b12_routes(12, 15);
  totok_b12_ne = totok_b12_routes(35, 15);
  totok_b12_phantom = P.band(has_phantom_sword, totok_b12_routes(55, 40));
  totok_b12_gem = P.band(can_steal_from_phantom, totok_b12_routes(15, 5));
  totok_b12_wizzrobes = P.Or(P.band(P.band(pedestals_not_vanilla, has_force_gems(12, 2)), totok_b12_routes(20, 20)), P.band(totok_b12_routes(50, 70), pedestals_vanilla));
  totok_b12_hammer = has_floor_time("12_h", 10);
  totok_b13 = P.And(P.Or(P.band(can_steal_from_phantom, pedestals_vanilla), has_force_gems(12, 3)), has_floor_time(13));
  totok_b13_chest = has_floor_time(13, 5);
  totok_b13_door = P.band(P.band(has_phantom_sword, has_floor_time(13, 30)), P.bor(bellum_access_staircase_plus, P.Filtered(has_metals, P.kw({options: bellum_access_b13}))));
  return make_overworld_logic(world);
}
};
