// Logique du paquet PopTracker « Oracle of Ages Randomizer » (Brooty, Dranzior), traduite du Lua en JavaScript.
const OOARLOGIC = (G, R) => {
// scripts/utils.lua
(function () {
G.dump_table = function (o_1, depth_2) {
if ((depth_2 === undefined)) {
depth_2 = 0;
}
if ((G.type(o_1) === "table")) {
let tabs_3 = R.method(("\t"), "rep", depth_2);
let tabs2_4 = R.method(("\t"), "rep", (depth_2 + 1));
let s_5 = "{\n";
for (const [k_6, v_7] of R.iter(G.pairs(o_1))) {
if ((G.type(k_6) !== "number")) {
k_6 = R.cat("\"", R.cat(k_6, "\""));
}
s_5 = R.cat(s_5, R.cat(tabs2_4, R.cat("[", R.cat(k_6, R.cat("] = ", R.cat(G.dump_table(v_7, (depth_2 + 1)), ",\n"))))));
}
return R.r1(R.cat(s_5, R.cat(tabs_3, "}")));
} else {
return R.r1(G.tostring(o_1));
}
};
})();
// scripts/logic/logic_helper.lua
(function () {
G.default = function (val_1, default_val_2) {
if ((val_1 === undefined)) {
return R.r1(default_val_2);
} else {
return R.r1(val_1);
}
};
G.ooa_has_sword = function (accept_biggoron_3) {
accept_biggoron_3 = G.default(accept_biggoron_3, true);
return R.r1(G.Any(G.Has("Progressive Sword"), G.All(accept_biggoron_3, G.Has("Biggoron's Sword"))));
};
G.ooa_has_noble_sword = function () {
return R.r1(G.Has("Progressive Sword", 2));
};
G.ooa_has_shield = function () {
return R.r1(G.Has("Progressive Shield"));
};
G.ooa_has_feather = function () {
return R.r1(G.Has("Feather"));
};
G.ooa_has_satchel = function (level_4) {
level_4 = G.default(level_4, 1);
return R.r1(G.Has("Seed Satchel", level_4));
};
G.ooa_has_seedshooter = function () {
return R.r1(G.Has("Seed Shooter"));
};
G.ooa_has_boomerang = function () {
return R.r1(G.Has("Boomerang"));
};
G.ooa_has_cane = function () {
return R.r1(G.Has("Cane of Somaria"));
};
G.ooa_has_bracelet = function () {
return R.r1(G.Has("Progressive Bracelet"));
};
G.ooa_has_glove = function () {
return R.r1(G.Has("Progressive Bracelet", 2));
};
G.ooa_has_shovel = function () {
return R.r1(G.Has("Shovel"));
};
G.ooa_has_flippers = function () {
return R.r1(G.Has("Progressive Flippers"));
};
G.ooa_has_siren_suit = function () {
return R.r1(G.Has("Progressive Flippers", 2));
};
G.ooa_has_switch_hook = function () {
return R.r1(G.Has("Progressive Hook"));
};
G.ooa_has_long_hook = function () {
return R.r1(G.Has("Progressive Hook", 2));
};
G.ooa_has_ember_seeds = function () {
return R.r1(G.Any(G.Has("Ember Seeds"), G.All(G.Has("_wild_ember_seeds"), G.ooa_option_medium_logic())));
};
G.ooa_has_scent_seeds = function () {
return R.r1(G.Has("Scent Seeds"));
};
G.ooa_has_pegasus_seeds = function () {
return R.r1(G.Has("Pegasus Seeds"));
};
G.ooa_has_mystery_seeds = function () {
return R.r1(G.Any(G.Has("Mystery Seeds"), G.All(G.Has("_wild_mystery_seeds"), G.ooa_option_medium_logic())));
};
G.ooa_has_gale_seeds = function () {
return R.r1(G.Has("Gale Seeds"));
};
G.ooa_has_small_keys = function (dungeon_id_5, amount_6) {
if (((dungeon_id_5 === 6))) {
dungeon_id_5 = "6_2";
}
if (((dungeon_id_5 === 9))) {
dungeon_id_5 = "6_1";
}
amount_6 = G.default(amount_6, 1);
return R.r1((R.or(G.Has(R.cat("d", R.cat(dungeon_id_5, "sk")), amount_6), () => G.Has(R.cat("d", R.cat(dungeon_id_5, "mk"))))));
};
G.ooa_has_boss_key = function (dungeon_id_7) {
if ((((dungeon_id_7 === 6) || (dungeon_id_7 === 9)))) {
return R.r1(G.Any(G.Has("d6bk"), G.All(G.Has("master_key_boss"), G.Has("d6_1mk"))));
}
return R.r1(G.Any(G.Has(R.cat("d", R.cat(dungeon_id_7, "bk"))), G.All(G.Has("master_key_boss"), G.Has(R.cat("d", R.cat(dungeon_id_7, "mk"))))));
};
G.ooa_option_medium_logic = function () {
return R.r1(G.Any(G.Has("l_med"), G.Has("l_hard"), G.AccessibilityLevel["SequenceBreak"]));
};
G.ooa_option_hard_logic = function () {
return R.r1(G.Any(G.Has("l_hard"), G.AccessibilityLevel["SequenceBreak"]));
};
G.ooa_is_companion_ricky = function () {
return R.r1(G.Has("nuun_ricky"));
};
G.ooa_is_companion_moosh = function () {
return R.r1(G.Has("nuun_moosh"));
};
G.ooa_is_companion_dimitri = function () {
return R.r1(G.Has("nuun_dimitri"));
};
G.ooa_has_essences = function (target_count_8) {
G.essenceCount = 0;
for (let var_9 = 1, lim = 8, st = 1; st > 0 ? var_9 <= lim : var_9 >= lim; var_9 += st) {
if (((R.method(G.Tracker, "ProviderCountForCode", R.cat("d", var_9)) > 0))) {
G.essenceCount = (G.essenceCount + 1);
}
}
return R.r1((G.essenceCount >= target_count_8));
};
G.ooa_has_essences_for_maku_seed = function () {
return R.r1(G.ooa_has_essences(R.method(G.Tracker, "FindObjectForCode", "allessence")["CurrentStage"]));
};
G.ooa_has_slates = function (target_count_10) {
return R.r1(G.Has("Slate", target_count_10));
};
G.ooa_has_enough_slates = function () {
return R.r1(G.ooa_has_slates(R.method(G.Tracker, "FindObjectForCode", "requiredslates")["CurrentStage"]));
};
G.ooa_has_rupees = function (amount_11) {
G.rupees = R.method(G.Tracker, "FindObjectForCode", "RupeesCount")["AcquiredCount"];
return R.r1(G.Any(G.All(G.ooa_can_farm_rupees(), (G.rupees >= amount_11)), G.AccessibilityLevel["Inspect"]));
};
G.ooa_can_farm_rupees = function () {
return R.r1(G.Any(G.ooa_has_sword(), G.ooa_has_shovel()));
};
G.ooa_can_trigger_switch = function () {
return R.r1(G.Any(G.ooa_has_boomerang(), G.ooa_has_bombs(), G.ooa_has_bombchus(), G.ooa_has_seedshooter(), G.All(G.ooa_has_satchel(), G.Any(G.ooa_has_ember_seeds(), G.ooa_has_scent_seeds(), G.ooa_has_mystery_seeds())), G.ooa_has_sword(), G.ooa_has_switch_hook(), G.ooa_can_punch()));
};
G.ooa_can_trigger_far_switch = function () {
return R.r1(G.Any(G.ooa_has_boomerang(), G.ooa_has_bombs(), G.ooa_has_bombchus(), G.ooa_has_seedshooter(), G.ooa_has_switch_hook(), G.All(G.ooa_option_medium_logic(), G.ooa_has_sword(false), G.Has("Energy Ring"))));
};
G.ooa_has_bombs = function (amount_12) {
amount_12 = G.default(amount_12, 1);
return R.r1(G.Has("Bombs (10)", amount_12));
};
G.ooa_has_bombchus = function (amount_13) {
amount_13 = G.default(amount_13, 1);
return R.r1(G.Has("Bombchus (10)", amount_13));
};
G.ooa_has_explosives = function (amount_14) {
if ((!R.t(amount_14))) {
amount_14 = 1;
}
return R.r1(R.or(G.ooa_has_bombs(amount_14), () => G.ooa_has_bombchus(amount_14)));
};
G.ooa_has_flute = function () {
return R.r1(G.Has("Flute"));
};
G.ooa_can_summon_ricky = function () {
return R.r1(G.All(G.ooa_has_flute(), G.ooa_is_companion_ricky()));
};
G.ooa_can_summon_moosh = function () {
return R.r1(G.All(G.ooa_has_flute(), G.ooa_is_companion_moosh()));
};
G.ooa_can_summon_dimitri = function () {
return R.r1(G.All(G.ooa_has_flute(), G.ooa_is_companion_dimitri()));
};
G.ooa_can_open_portal = function () {
return R.r1(G.Has("Progressive Harp"));
};
G.ooa_can_go_back_to_present = function () {
return R.r1(G.Has("Progressive Harp", 2));
};
G.ooa_can_switch_past_and_present = function () {
return R.r1(G.Has("Progressive Harp", 3));
};
G.ooa_can_jump_1_wide_liquid = function (can_summon_companion_15) {
return R.r1(G.Any(G.ooa_has_feather(), G.All(G.ooa_option_medium_logic(), can_summon_companion_15, G.ooa_can_summon_ricky())));
};
G.ooa_can_jump_2_wide_liquid = function () {
return R.r1(G.Any(G.All(G.ooa_has_feather(), G.ooa_can_use_pegasus_seeds()), G.All(G.ooa_option_hard_logic(), G.ooa_has_feather(), G.ooa_has_bombs())));
};
G.ooa_can_jump_3_wide_liquid = function () {
return R.r1(G.Any(G.All(G.ooa_option_hard_logic(), G.ooa_has_feather(), G.ooa_can_use_pegasus_seeds(), G.ooa_has_bombs())));
};
G.ooa_can_jump_1_wide_pit = function (can_summon_companion_16) {
return R.r1(G.Any(G.ooa_has_feather(), G.All(can_summon_companion_16, G.Any(G.ooa_can_summon_moosh(), G.ooa_can_summon_ricky()))));
};
G.ooa_can_jump_2_wide_pit = function (can_summon_companion_17) {
return R.r1(G.Any(G.All(G.ooa_has_feather(), G.Any(G.ooa_option_medium_logic(), G.ooa_can_use_pegasus_seeds())), G.All(can_summon_companion_17, G.ooa_can_summon_moosh())));
};
G.ooa_can_jump_3_wide_pit = function (can_summon_companion_18) {
return R.r1(G.Any(G.All(G.ooa_option_medium_logic(), G.ooa_has_feather(), G.ooa_can_use_pegasus_seeds()), G.All(can_summon_companion_18, G.ooa_can_summon_moosh())));
};
G.ooa_can_jump_4_wide_pit = function (can_summon_companion_19) {
return R.r1(G.All(can_summon_companion_19, G.ooa_can_summon_moosh()));
};
G.ooa_can_use_seeds = function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.ooa_has_satchel()));
};
G.ooa_has_seed_kind_count = function (count_20) {
G.seedCount = 0;
if (R.t(G.Has("Ember Seeds"))) {
G.seedCount = (G.seedCount + 1);
}
if (R.t(G.Has("Mystery Seeds"))) {
G.seedCount = (G.seedCount + 1);
}
if (R.t(G.Has("Scent Seeds"))) {
G.seedCount = (G.seedCount + 1);
}
if (R.t(G.Has("Pegasus Seeds"))) {
G.seedCount = (G.seedCount + 1);
}
if (R.t(G.Has("Gale Seeds"))) {
G.seedCount = (G.seedCount + 1);
}
if (((G.seedCount >= count_20))) {
return R.r1(G.AccessibilityLevel["Normal"]);
}
return R.r1(G.AccessibilityLevel["None"]);
};
G.ooa_can_use_ember_seeds = function (accept_mystery_seeds_21) {
return R.r1(G.All(G.ooa_can_use_seeds(), G.Any(G.ooa_has_ember_seeds(), G.All(accept_mystery_seeds_21, G.ooa_option_medium_logic(), G.ooa_has_mystery_seeds()))));
};
G.ooa_can_use_scent_seeds_offensively = function () {
return R.r1(G.All(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_has_satchel())), G.ooa_has_scent_seeds()));
};
G.ooa_can_use_scent_seeds_for_smell = function () {
return R.r1(G.All(G.ooa_has_satchel(), G.ooa_has_scent_seeds()));
};
G.ooa_can_use_pegasus_seeds = function () {
return R.r1(G.All(G.ooa_has_satchel(), G.ooa_has_pegasus_seeds()));
};
G.ooa_can_use_pegasus_seeds_for_stun = function () {
return R.r1(G.All(G.ooa_has_seedshooter(), G.ooa_has_pegasus_seeds()));
};
G.ooa_can_warp_using_gale_seeds = function () {
return R.r1(G.All(G.ooa_has_satchel(), G.ooa_has_gale_seeds()));
};
G.ooa_can_use_gale_seeds_offensively = function (ranged_22) {
ranged_22 = G.default(ranged_22, false);
return R.r1(G.All(G.ooa_has_gale_seeds(), G.ooa_option_medium_logic(), G.Any(G.ooa_has_seedshooter(), G.All(((!R.t(ranged_22))), G.ooa_has_satchel(), G.Any(G.ooa_option_hard_logic(), G.ooa_has_feather())))));
};
G.ooa_can_use_mystery_seeds = function () {
return R.r1(G.All(G.ooa_can_use_seeds(), G.ooa_has_mystery_seeds()));
};
G.ooa_can_break_bush = function (can_summon_companion_23) {
can_summon_companion_23 = G.default(can_summon_companion_23, false);
G.var = G.Any(G.ooa_has_sword(), G.ooa_has_bracelet(), G.ooa_has_switch_hook(), G.All(can_summon_companion_23, G.ooa_has_flute()), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_has_bombs(2), G.ooa_has_bombchus(), G.ooa_can_use_ember_seeds(false), G.All(G.ooa_has_seedshooter(), G.ooa_has_gale_seeds()))));
return R.r1(G.var);
};
G.ooa_can_break_tingle_balloon = function () {
return R.r1(G.All(G.Any(G.ooa_has_sword(), G.ooa_has_boomerang(), G.ooa_can_punch()), G.ooa_has_feather()));
};
G.ooa_can_harvest_regrowing_bush = function (Allow_bombs_24) {
Allow_bombs_24 = G.default(Allow_bombs_24, true);
return R.r1(G.Any(G.ooa_has_sword(), G.All(Allow_bombs_24, G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()))));
};
G.ooa_can_break_pot = function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.ooa_has_noble_sword(), G.ooa_has_switch_hook(), G.Has("Biggoron's Sword")));
};
G.ooa_can_break_flowers = function (can_summon_companion_25) {
return R.r1(G.Any(G.ooa_has_sword(), G.All(can_summon_companion_25, G.ooa_has_flute()), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_has_bombs(2), G.ooa_has_bombchus(), G.ooa_can_use_ember_seeds(false), G.All(G.ooa_has_seedshooter(), G.ooa_has_gale_seeds())))));
};
G.ooa_can_break_crystal = function () {
return R.r1(G.Any(G.ooa_has_sword(), G.ooa_has_bombs(), G.ooa_has_bracelet(), G.All(G.ooa_option_medium_logic(), G.Any(G.Has("Expert's Ring"), G.ooa_has_bombchus()))));
};
G.ooa_can_break_sign = function () {
return R.r1(G.Any(G.ooa_has_noble_sword(), G.Has("Biggoron's Sword"), G.ooa_has_bracelet(), G.ooa_can_use_ember_seeds(false)));
};
G.ooa_can_harvest_tree = function (can_use_companion_26) {
return R.r1(G.Any(G.All(G.ooa_can_use_seeds(), G.Any(G.ooa_has_sword(), G.All(can_use_companion_26, G.ooa_option_medium_logic(), G.ooa_can_summon_dimitri()), G.All(G.ooa_can_punch()))), G.AccessibilityLevel["Inspect"]));
};
G.ooa_can_push_enemy = function () {
return R.r1(G.Any(G.ooa_has_shield()));
};
G.ooa_can_kill_normal_enemy = function (can_kill_with_hook_27, pit_available_28) {
can_kill_with_hook_27 = G.default(can_kill_with_hook_27, false);
pit_available_28 = G.default(pit_available_28, false);
G.canPush = G.AccessibilityLevel["None"];
if (R.t(pit_available_28)) {
G.canPush = G.ooa_can_push_enemy();
}
return R.r1(G.Any(G.canPush, G.ooa_has_sword(), G.ooa_can_kill_normal_using_satchel(), G.ooa_can_kill_normal_using_seedshooter(), G.All(G.ooa_option_medium_logic(), G.ooa_has_bombs(4)), G.All(G.ooa_option_medium_logic(), G.ooa_has_cane()), G.ooa_can_punch(), G.All(can_kill_with_hook_27, G.ooa_has_switch_hook())));
};
G.ooa_can_kill_moldorm = function (pit_available_29) {
pit_available_29 = G.default(pit_available_29, false);
G.canPush = G.AccessibilityLevel["None"];
if (R.t(pit_available_29)) {
G.canPush = G.ooa_can_push_enemy();
}
return R.r1(G.Any(G.canPush, G.ooa_has_sword(), G.ooa_can_use_scent_seeds_offensively(), G.All(G.ooa_option_medium_logic(), G.ooa_has_bombs(4)), G.All(G.ooa_option_medium_logic(), G.ooa_has_cane()), G.ooa_can_punch(), G.ooa_has_switch_hook()));
};
G.ooa_can_kill_wizzrobes = function (pit_available_30) {
pit_available_30 = G.default(pit_available_30, false);
G.canPush = G.AccessibilityLevel["None"];
if (R.t(pit_available_30)) {
G.canPush = G.ooa_can_push_enemy();
}
return R.r1(G.Any(G.canPush, G.ooa_has_sword(), G.ooa_can_kill_normal_using_satchel(), G.ooa_can_kill_normal_using_seedshooter(), G.All(G.ooa_option_medium_logic(), G.ooa_has_bombs(4)), G.ooa_can_punch()));
};
G.ooa_generic_boss_and_miniboss_kill = function () {
return R.r1(G.Any(G.ooa_has_sword(), G.ooa_can_use_scent_seeds_offensively(), G.ooa_can_punch(), G.ooa_has_switch_hook()));
};
G.ooa_can_kill_underwater = function (can_kill_with_hook_31) {
can_kill_with_hook_31 = G.default(can_kill_with_hook_31, false);
return R.r1(G.Any(G.ooa_has_sword(), G.ooa_can_kill_normal_using_seedshooter(), G.ooa_can_punch(), G.All(can_kill_with_hook_31, G.ooa_has_switch_hook())));
};
G.ooa_can_kill_normal_using_satchel = function () {
return R.r1(G.All(G.ooa_can_fight_using_seed(), G.Any(G.ooa_has_ember_seeds(), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_has_scent_seeds(), G.ooa_has_mystery_seeds(), G.All(G.ooa_has_gale_seeds(), G.ooa_has_feather()))), G.All(G.ooa_option_hard_logic(), G.ooa_has_gale_seeds()))));
};
G.ooa_can_kill_normal_using_seedshooter = function () {
return R.r1(G.All(G.ooa_can_fight_using_seed(), G.ooa_has_seedshooter(), G.Any(G.ooa_has_ember_seeds(), G.ooa_has_scent_seeds(), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_has_mystery_seeds(), G.ooa_has_gale_seeds())))));
};
G.ooa_can_kill_armored_enemy = function () {
return R.r1(G.Any(G.ooa_has_sword(), G.All(G.ooa_can_fight_using_seed(), G.ooa_has_scent_seeds(), G.Any(G.ooa_has_seedshooter(), G.ooa_option_medium_logic())), G.All(G.ooa_option_medium_logic(), G.ooa_has_cane()), G.ooa_can_punch()));
};
G.ooa_can_kill_stalfos = function () {
return R.r1(G.Any(G.ooa_can_kill_normal_enemy()));
};
G.ooa_can_kill_pols_voice = function (ranged_32) {
ranged_32 = G.default(ranged_32, false);
return R.r1(G.Any(G.ooa_can_open_portal(), G.ooa_has_flute(), G.ooa_has_bombs(), G.ooa_can_use_gale_seeds_offensively(ranged_32)));
};
G.ooa_can_kill_armos = function (ranged_33) {
ranged_33 = G.default(ranged_33, false);
return R.r1(G.Any(G.ooa_has_bombs(), G.ooa_can_use_scent_seeds_offensively()));
};
G.ooa_can_punch = function () {
return R.r1(G.All(G.ooa_option_medium_logic(), G.Any(G.Has("Fist Ring"), G.Has("Expert's Ring"))));
};
G.ooa_can_trigger_lever = function () {
return R.r1(G.Any(G.ooa_can_trigger_lever_from_minecart(), G.All(G.ooa_has_satchel(), G.Any(G.ooa_can_use_scent_seeds_for_smell(), G.ooa_can_use_mystery_seeds(), G.ooa_can_use_ember_seeds())), G.ooa_has_switch_hook()));
};
G.ooa_can_trigger_lever_from_minecart = function () {
return R.r1(G.Any(G.ooa_has_sword(), G.ooa_has_boomerang(), G.ooa_has_seedshooter()));
};
G.ooa_can_flip_spiked_beetle = function () {
return R.r1(G.Any(G.ooa_has_shield(), G.All(G.ooa_option_medium_logic(), G.ooa_has_shovel())));
};
G.ooa_can_kill_spiked_beetle = function () {
return R.r1(G.Any(G.All(G.ooa_can_flip_spiked_beetle(), G.Any(G.ooa_has_sword(), G.ooa_can_kill_normal_using_satchel(), G.ooa_can_kill_normal_using_seedshooter())), G.ooa_can_use_gale_seeds_offensively()));
};
G.ooa_can_swim = function (can_summon_companion_34) {
return R.r1(G.Any(G.ooa_has_flippers(), G.All(can_summon_companion_34, G.ooa_can_summon_dimitri())));
};
G.ooa_can_swim_deepwater = function (can_summon_companion_35) {
return R.r1(G.Any(G.ooa_has_siren_suit(), G.All(can_summon_companion_35, G.ooa_can_summon_dimitri())));
};
G.ooa_can_dive = function () {
return R.r1(G.ooa_has_siren_suit());
};
G.ooa_can_remove_rockslide = function (can_summon_companion_36) {
return R.r1(G.Any(G.ooa_has_bombs(), G.All(can_summon_companion_36, G.ooa_can_summon_ricky())));
};
G.ooa_can_remove_dirt = function (can_summon_companion_37) {
return R.r1(G.Any(G.ooa_has_shovel(), G.All(can_summon_companion_37, G.ooa_has_flute())));
};
G.ooa_can_meet_maple = function () {
return R.r1(G.ooa_can_kill_normal_enemy());
};
G.ooa_can_toss_ring = function () {
return R.r1(G.All(G.ooa_option_medium_logic(), G.ooa_has_bracelet(), G.Has("Toss Ring")));
};
G.ooa_can_harvest_gasha = function (count_38) {
let gashasHarvested_39 = G.GashasHarvested();
let gashasPlanted_40 = G.GashasPlanted();
if (((gashasPlanted_40 < G.tonumber(count_38)))) {
return R.r1(false);
}
let gashaSetting_41 = R.method(G.Tracker, "FindObjectForCode", "deterministic_gasha_locations");
if ((((gashaSetting_41 === undefined) || (gashasHarvested_39 >= gashaSetting_41["CurrentStage"])))) {
return R.r1(false);
}
return R.r1(G.All(G.ooa_has_sword(), ((gashasPlanted_40 > gashasHarvested_39))));
};
G.ooa_option_lynna_gardener = function () {
return R.r1(G.Has("lynna_gardener_on"));
};
G.ooa_has_rupees_for_vasu = function () {
G.amount = R.method(G.Tracker, "FindObjectForCode", "vasu_rupee_ring_check")["AcquiredCount"];
G.rupees = R.method(G.Tracker, "FindObjectForCode", "RupeesCount")["AcquiredCount"];
return R.r1(G.Any(G.All(G.ooa_can_farm_rupees(), (G.rupees >= G.amount)), G.All(G.ooa_can_farm_rupees(), G.AccessibilityLevel["SequenceBreak"])));
};
G.ooa_can_fight_using_seed = function () {
return R.r1(G.Any(G.ooa_has_satchel(2), G.All(G.ooa_has_satchel(), G.AccessibilityLevel["SequenceBreak"]), G.All(G.ooa_has_seedshooter(), G.AccessibilityLevel["SequenceBreak"])));
};
G.ooa_can_buy_from_shop = function () {
G.rupee_requirement = G.math["min"]((R.method(G.Tracker, "FindObjectForCode", "total_shop_price")["AcquiredCount"] * 0.5), 1000);
return R.r1(G.ooa_has_rupees(G.rupee_requirement));
};
G.ooa_goal_is = function (goal_42) {
return R.r1(G.Has(goal_42));
};
G.ooa_ER_inside_lock_fully_blocked = function () {
return R.r1(false);
};
G.ooa_ER_inside_lock_fully_open = function () {
return R.r1(true);
};
G.ooa_can_travel_underwater = function () {
return R.r1(R.or(G.ooa_has_siren_suit(), () => G.ooa_option_suitless_underwater()));
};
G.ooa_option_suitless_underwater = function () {
return R.r1(false);
};
})();
// scripts/logic/CustomItemsBehavior.lua
(function () {
G.HasProgressive = function (item_1, level_2) {
item_1 = R.cat(item_1, level_2);
let count_3 = R.method(G.Tracker, "ProviderCountForCode", item_1);
return R.r1((count_3 >= 1));
};
G.HasItem_CustomBehavior["Progressive Shield"] = function (level_4) {
return R.r1(G.HasProgressive("shield", level_4));
};
G.HasItem_CustomBehavior["Progressive Sword"] = function (level_5) {
return R.r1(G.HasProgressive("sword", level_5));
};
G.HasItem_CustomBehavior["Progressive Hook"] = function (level_6) {
return R.r1(G.HasProgressive("hook", level_6));
};
G.HasItem_CustomBehavior["Progressive Bracelet"] = function (level_7) {
return R.r1(G.HasProgressive("bracelet", level_7));
};
G.HasItem_CustomBehavior["Progressive Flippers"] = function (level_8) {
return R.r1(G.HasProgressive("swim", level_8));
};
G.HasItem_CustomBehavior["Progressive Harp"] = function (level_9) {
return R.r1(G.HasProgressive("song", level_9));
};
G.HasItem_CustomBehavior["Seed Satchel"] = function (level_10) {
return R.r1(G.HasProgressive("satchel", level_10));
};
G.HasItem_CustomBehavior["Bombs (10)"] = function (level_11) {
return R.r1(G.HasProgressive("bombs", level_11));
};
G.HasItem_CustomBehavior["Bombchus (10)"] = function (level_12) {
return R.r1(G.HasProgressive("bombchus", level_12));
};
G.HasItem_CustomBehavior["_d3_S_crystal"] = function (level_13) {
return R.r1(G.Any(G.ooa_can_kill_moldorm(true), G.ooa_has_bracelet()));
};
G.HasItem_CustomBehavior["_d3_E_crystal"] = function (level_14) {
return R.r1(G.All(G.Any(G.ooa_can_kill_moldorm(true), G.ooa_has_bracelet()), G.ooa_has_bombs()));
};
G.HasItem_CustomBehavior["_d3_N_crystal"] = function (level_15) {
return R.r1(G.All(G.ooa_has_small_keys(3, 1), G.Any(G.ooa_has_seedshooter(), G.ooa_has_boomerang(), G.All(G.ooa_option_hard_logic(), G.ooa_has_switch_hook()))));
};
G.HasItem_CustomBehavior["_d3_W_crystal"] = function (level_16) {
return R.r1(G.All(G.ooa_has_small_keys(3, 1), G.ooa_can_kill_pols_voice(true)));
};
})();
// scripts/logic/generated/location_definitions.lua
(function () {
G.Menu = G.OoALocation["New"]("Menu");
G.advance_shop = G.OoALocation["New"]("advance_shop");
G.ambis_palace_chest = G.OoALocation["New"]("ambis_palace_chest");
G.ambis_palace_tree = G.OoALocation["New"]("ambis_palace_tree");
G.balloon_guys_gift = G.OoALocation["New"]("balloon_guys_gift");
G.balloon_guys_secret = G.OoALocation["New"]("balloon_guys_secret");
G.balloon_guys_upgrade = G.OoALocation["New"]("balloon_guys_upgrade");
G.beaten_game = G.OoALocation["New"]("beaten_game");
G.big_bang_game = G.OoALocation["New"]("big_bang_game");
G.black_tower_heartpiece = G.OoALocation["New"]("black_tower_heartpiece");
G.black_tower_worker = G.OoALocation["New"]("black_tower_worker");
G.bomb_fairy = G.OoALocation["New"]("bomb_fairy");
G.bomb_goron_head = G.OoALocation["New"]("bomb_goron_head");
G.build_raft = G.OoALocation["New"]("build_raft");
G.chevals_invention = G.OoALocation["New"]("chevals_invention");
G.chevals_test = G.OoALocation["New"]("chevals_test");
G.crescent_island_tree = G.OoALocation["New"]("crescent_island_tree");
G.crescent_past_east = G.OoALocation["New"]("crescent_past_east");
G.crescent_past_middle = G.OoALocation["New"]("crescent_past_middle");
G.crescent_past_spot = G.OoALocation["New"]("crescent_past_spot");
G.crescent_past_waters = G.OoALocation["New"]("crescent_past_waters");
G.crescent_past_west = G.OoALocation["New"]("crescent_past_west");
G.crescent_present_east = G.OoALocation["New"]("crescent_present_east");
G.crescent_present_islet_spot = G.OoALocation["New"]("crescent_present_islet_spot");
G.crescent_present_vine_spot = G.OoALocation["New"]("crescent_present_vine_spot");
G.crescent_present_west = G.OoALocation["New"]("crescent_present_west");
G.crown_ledge = G.OoALocation["New"]("crown_ledge");
G.d0_basement = G.OoALocation["New"]("d0_basement");
G.d0_behind_the_door = G.OoALocation["New"]("d0_behind_the_door");
G.d0_exit = G.OoALocation["New"]("d0_exit");
G.d0_key_chest = G.OoALocation["New"]("d0_key_chest");
G.d11_basement = G.OoALocation["New"]("d11_basement");
G.d11_bridge_puzzle_1 = G.OoALocation["New"]("d11_bridge_puzzle_1");
G.d11_bridge_puzzle_2 = G.OoALocation["New"]("d11_bridge_puzzle_2");
G.d11_color_room = G.OoALocation["New"]("d11_color_room");
G.d11_entrance = G.OoALocation["New"]("d11_entrance");
G.d11_minecart_room = G.OoALocation["New"]("d11_minecart_room");
G.d11_pots_puzzle_1 = G.OoALocation["New"]("d11_pots_puzzle_1");
G.d11_pots_puzzle_2 = G.OoALocation["New"]("d11_pots_puzzle_2");
G.d11_reward = G.OoALocation["New"]("d11_reward");
G.d11_shoot_eyes = G.OoALocation["New"]("d11_shoot_eyes");
G.d11_statue_1_puzzle = G.OoALocation["New"]("d11_statue_1_puzzle");
G.d11_statue_2_puzzle = G.OoALocation["New"]("d11_statue_2_puzzle");
G.d11_statue_3_puzzle = G.OoALocation["New"]("d11_statue_3_puzzle");
G.d11_water_puzzle_1f = G.OoALocation["New"]("d11_water_puzzle_1f");
G.d11_water_puzzle_b1f = G.OoALocation["New"]("d11_water_puzzle_b1f");
G.d1_basement = G.OoALocation["New"]("d1_basement");
G.d1_boss = G.OoALocation["New"]("d1_boss");
G.d1_crossroad = G.OoALocation["New"]("d1_crossroad");
G.d1_crystal_room = G.OoALocation["New"]("d1_crystal_room");
G.d1_east_terrace = G.OoALocation["New"]("d1_east_terrace");
G.d1_ghini_drop = G.OoALocation["New"]("d1_ghini_drop");
G.d1_miniboss = G.OoALocation["New"]("d1_miniboss");
G.d1_one_button_chest = G.OoALocation["New"]("d1_one_button_chest");
G.d1_pot_chest = G.OoALocation["New"]("d1_pot_chest");
G.d1_two_button_chest = G.OoALocation["New"]("d1_two_button_chest");
G.d1_west_terrace = G.OoALocation["New"]("d1_west_terrace");
G.d1_wide_room = G.OoALocation["New"]("d1_wide_room");
G.d2_basement = G.OoALocation["New"]("d2_basement");
G.d2_basement_chest = G.OoALocation["New"]("d2_basement_chest");
G.d2_basement_drop = G.OoALocation["New"]("d2_basement_drop");
G.d2_bombed_terrace = G.OoALocation["New"]("d2_bombed_terrace");
G.d2_boss = G.OoALocation["New"]("d2_boss");
G.d2_color_room = G.OoALocation["New"]("d2_color_room");
G.d2_ladder_chest = G.OoALocation["New"]("d2_ladder_chest");
G.d2_miniboss = G.OoALocation["New"]("d2_miniboss");
G.d2_moblin_drop = G.OoALocation["New"]("d2_moblin_drop");
G.d2_moblin_platform = G.OoALocation["New"]("d2_moblin_platform");
G.d2_rope_room = G.OoALocation["New"]("d2_rope_room");
G.d2_statue_puzzle = G.OoALocation["New"]("d2_statue_puzzle");
G.d2_thwomp_shelf = G.OoALocation["New"]("d2_thwomp_shelf");
G.d2_thwomp_tunnel = G.OoALocation["New"]("d2_thwomp_tunnel");
G.d3_1F_spinner = G.OoALocation["New"]("d3_1F_spinner");
G.d3_B1F_east = G.OoALocation["New"]("d3_B1F_east");
G.d3_B1F_spinner = G.OoALocation["New"]("d3_B1F_spinner");
G.d3_E_crystal = G.OoALocation["New"]("d3_E_crystal");
G.d3_N_crystal = G.OoALocation["New"]("d3_N_crystal");
G.d3_S_crystal = G.OoALocation["New"]("d3_S_crystal");
G.d3_W_crystal = G.OoALocation["New"]("d3_W_crystal");
G.d3_armos_drop = G.OoALocation["New"]("d3_armos_drop");
G.d3_between_two_bridge_room = G.OoALocation["New"]("d3_between_two_bridge_room");
G.d3_boss = G.OoALocation["New"]("d3_boss");
G.d3_bridge_chest = G.OoALocation["New"]("d3_bridge_chest");
G.d3_bush_beetle_room = G.OoALocation["New"]("d3_bush_beetle_room");
G.d3_conveyor_belt_room = G.OoALocation["New"]("d3_conveyor_belt_room");
G.d3_crossing_bridge_room_1 = G.OoALocation["New"]("d3_crossing_bridge_room_1");
G.d3_crossing_bridge_room_2 = G.OoALocation["New"]("d3_crossing_bridge_room_2");
G.d3_crossroad = G.OoALocation["New"]("d3_crossroad");
G.d3_mimic_room = G.OoALocation["New"]("d3_mimic_room");
G.d3_miniboss = G.OoALocation["New"]("d3_miniboss");
G.d3_moldorm_drop = G.OoALocation["New"]("d3_moldorm_drop");
G.d3_pitfall = G.OoALocation["New"]("d3_pitfall");
G.d3_pols_voice_chest = G.OoALocation["New"]("d3_pols_voice_chest");
G.d3_post_subterror = G.OoALocation["New"]("d3_post_subterror");
G.d3_six_blocs_drop = G.OoALocation["New"]("d3_six_blocs_drop");
G.d3_statue_drop = G.OoALocation["New"]("d3_statue_drop");
G.d3_torch_chest = G.OoALocation["New"]("d3_torch_chest");
G.d4_boss = G.OoALocation["New"]("d4_boss");
G.d4_color_tile_drop = G.OoALocation["New"]("d4_color_tile_drop");
G.d4_cube_chest = G.OoALocation["New"]("d4_cube_chest");
G.d4_first_chest = G.OoALocation["New"]("d4_first_chest");
G.d4_first_crystal_switch = G.OoALocation["New"]("d4_first_crystal_switch");
G.d4_large_floor_puzzle = G.OoALocation["New"]("d4_large_floor_puzzle");
G.d4_lava_pot_chest = G.OoALocation["New"]("d4_lava_pot_chest");
G.d4_minecart_A = G.OoALocation["New"]("d4_minecart_A");
G.d4_minecart_B = G.OoALocation["New"]("d4_minecart_B");
G.d4_minecart_C = G.OoALocation["New"]("d4_minecart_C");
G.d4_minecart_D = G.OoALocation["New"]("d4_minecart_D");
G.d4_minecart_chest = G.OoALocation["New"]("d4_minecart_chest");
G.d4_miniboss = G.OoALocation["New"]("d4_miniboss");
G.d4_second_crystal_switch = G.OoALocation["New"]("d4_second_crystal_switch");
G.d4_small_floor_puzzle = G.OoALocation["New"]("d4_small_floor_puzzle");
G.d5_blue_peg_chest = G.OoALocation["New"]("d5_blue_peg_chest");
G.d5_boss = G.OoALocation["New"]("d5_boss");
G.d5_crossroads = G.OoALocation["New"]("d5_crossroads");
G.d5_dark_room = G.OoALocation["New"]("d5_dark_room");
G.d5_diamond_chest = G.OoALocation["New"]("d5_diamond_chest");
G.d5_eyes_chest = G.OoALocation["New"]("d5_eyes_chest");
G.d5_like_like_chest = G.OoALocation["New"]("d5_like_like_chest");
G.d5_miniboss = G.OoALocation["New"]("d5_miniboss");
G.d5_owl_puzzle = G.OoALocation["New"]("d5_owl_puzzle");
G.d5_red_peg_chest = G.OoALocation["New"]("d5_red_peg_chest");
G.d5_six_statue_puzzle = G.OoALocation["New"]("d5_six_statue_puzzle");
G.d5_switch_A = G.OoALocation["New"]("d5_switch_A");
G.d5_three_statue_puzzle = G.OoALocation["New"]("d5_three_statue_puzzle");
G.d5_two_statue_puzzle = G.OoALocation["New"]("d5_two_statue_puzzle");
G.d6_boss = G.OoALocation["New"]("d6_boss");
G.d6_canal_expanded = G.OoALocation["New"]("d6_canal_expanded");
G.d6_miniboss = G.OoALocation["New"]("d6_miniboss");
G.d6_past_color_room = G.OoALocation["New"]("d6_past_color_room");
G.d6_past_diamond_chest = G.OoALocation["New"]("d6_past_diamond_chest");
G.d6_past_pool_chest = G.OoALocation["New"]("d6_past_pool_chest");
G.d6_past_rope_chest = G.OoALocation["New"]("d6_past_rope_chest");
G.d6_past_spear_chest = G.OoALocation["New"]("d6_past_spear_chest");
G.d6_past_stalfos_chest = G.OoALocation["New"]("d6_past_stalfos_chest");
G.d6_past_wizzrobe = G.OoALocation["New"]("d6_past_wizzrobe");
G.d6_present_beamos_chest = G.OoALocation["New"]("d6_present_beamos_chest");
G.d6_present_channel_chest = G.OoALocation["New"]("d6_present_channel_chest");
G.d6_present_cube_chest = G.OoALocation["New"]("d6_present_cube_chest");
G.d6_present_diamond_chest = G.OoALocation["New"]("d6_present_diamond_chest");
G.d6_present_handmaster_room = G.OoALocation["New"]("d6_present_handmaster_room");
G.d6_present_orb_room = G.OoALocation["New"]("d6_present_orb_room");
G.d6_present_rng_chest = G.OoALocation["New"]("d6_present_rng_chest");
G.d6_present_rope_chest = G.OoALocation["New"]("d6_present_rope_chest");
G.d6_present_spinner_chest = G.OoALocation["New"]("d6_present_spinner_chest");
G.d6_present_vire_chest = G.OoALocation["New"]("d6_present_vire_chest");
G.d6_wall_A_bombed = G.OoALocation["New"]("d6_wall_A_bombed");
G.d6_wall_B_bombed = G.OoALocation["New"]("d6_wall_B_bombed");
G.d7_boss = G.OoALocation["New"]("d7_boss");
G.d7_boxed_chest = G.OoALocation["New"]("d7_boxed_chest");
G.d7_cane_and_diamond_puzzle = G.OoALocation["New"]("d7_cane_and_diamond_puzzle");
G.d7_crab_chest = G.OoALocation["New"]("d7_crab_chest");
G.d7_diamond_puzzle = G.OoALocation["New"]("d7_diamond_puzzle");
G.d7_drain = G.OoALocation["New"]("d7_drain");
G.d7_flood = G.OoALocation["New"]("d7_flood");
G.d7_flower_room = G.OoALocation["New"]("d7_flower_room");
G.d7_hallway_chest = G.OoALocation["New"]("d7_hallway_chest");
G.d7_island_chest = G.OoALocation["New"]("d7_island_chest");
G.d7_left_wing = G.OoALocation["New"]("d7_left_wing");
G.d7_miniboss = G.OoALocation["New"]("d7_miniboss");
G.d7_miniboss_chest = G.OoALocation["New"]("d7_miniboss_chest");
G.d7_post_hallway_chest = G.OoALocation["New"]("d7_post_hallway_chest");
G.d7_right_wing = G.OoALocation["New"]("d7_right_wing");
G.d7_spike_chest = G.OoALocation["New"]("d7_spike_chest");
G.d7_stairway_chest = G.OoALocation["New"]("d7_stairway_chest");
G.d7_terrace = G.OoALocation["New"]("d7_terrace");
G.d8_1f_single_chest = G.OoALocation["New"]("d8_1f_single_chest");
G.d8_b3f_single_chest = G.OoALocation["New"]("d8_b3f_single_chest");
G.d8_blade_trap = G.OoALocation["New"]("d8_blade_trap");
G.d8_blue_peg_chest = G.OoALocation["New"]("d8_blue_peg_chest");
G.d8_boss = G.OoALocation["New"]("d8_boss");
G.d8_floor_puzzle = G.OoALocation["New"]("d8_floor_puzzle");
G.d8_ghini_chest = G.OoALocation["New"]("d8_ghini_chest");
G.d8_maze_chest = G.OoALocation["New"]("d8_maze_chest");
G.d8_miniboss = G.OoALocation["New"]("d8_miniboss");
G.d8_ne_slate_chest = G.OoALocation["New"]("d8_ne_slate_chest");
G.d8_nw_chest = G.OoALocation["New"]("d8_nw_chest");
G.d8_nw_slate_chest = G.OoALocation["New"]("d8_nw_slate_chest");
G.d8_sarcophagus_chest = G.OoALocation["New"]("d8_sarcophagus_chest");
G.d8_se_slate_chest = G.OoALocation["New"]("d8_se_slate_chest");
G.d8_stalfos = G.OoALocation["New"]("d8_stalfos");
G.d8_sw_slate_chest = G.OoALocation["New"]("d8_sw_slate_chest");
G.d8_tile_room = G.OoALocation["New"]("d8_tile_room");
G.defeat_great_moblin = G.OoALocation["New"]("defeat_great_moblin");
G.deku_forest = G.OoALocation["New"]("deku_forest");
G.deku_forest_cave_east = G.OoALocation["New"]("deku_forest_cave_east");
G.deku_forest_cave_west = G.OoALocation["New"]("deku_forest_cave_west");
G.deku_forest_heartpiece = G.OoALocation["New"]("deku_forest_heartpiece");
G.deku_forest_soldier = G.OoALocation["New"]("deku_forest_soldier");
G.deku_forest_tree = G.OoALocation["New"]("deku_forest_tree");
G.drop_under_tree = G.OoALocation["New"]("drop_under_tree");
G.elder_secret = G.OoALocation["New"]("elder_secret");
G.enter_d7_with_suit = G.OoALocation["New"]("enter_d7_with_suit");
G.fairies_coast_chest = G.OoALocation["New"]("fairies_coast_chest");
G.fairies_woods = G.OoALocation["New"]("fairies_woods");
G.fairies_woods_chest = G.OoALocation["New"]("fairies_woods_chest");
G.fairies_woods_secret = G.OoALocation["New"]("fairies_woods_secret");
G.fairies_woods_spot = G.OoALocation["New"]("fairies_woods_spot");
G.first_goron_dance = G.OoALocation["New"]("first_goron_dance");
G.fishers_island_cave = G.OoALocation["New"]("fishers_island_cave");
G.forest_of_time = G.OoALocation["New"]("forest_of_time");
G.ganon_beaten = G.OoALocation["New"]("ganon_beaten");
G.gasha_farmer = G.OoALocation["New"]("gasha_farmer");
G.goron_dance__with_letter = G.OoALocation["New"]("goron_dance__with_letter");
G.goron_diamond_cave = G.OoALocation["New"]("goron_diamond_cave");
G.goron_elder = G.OoALocation["New"]("goron_elder");
G.goron_shooting_gallery = G.OoALocation["New"]("goron_shooting_gallery");
G.goron_shooting_gallery_price = G.OoALocation["New"]("goron_shooting_gallery_price");
G.gorons_hiding_place = G.OoALocation["New"]("gorons_hiding_place");
G.graveyard_door = G.OoALocation["New"]("graveyard_door");
G.graveyard_poe_trade = G.OoALocation["New"]("graveyard_poe_trade");
G.happy_mask_salesman_trade = G.OoALocation["New"]("happy_mask_salesman_trade");
G.hidden_shop = G.OoALocation["New"]("hidden_shop");
G.hidden_tokay_cave = G.OoALocation["New"]("hidden_tokay_cave");
G.inside_advance_shop = G.OoALocation["New"]("inside_advance_shop");
G.inside_black_tower_ruins = G.OoALocation["New"]("inside_black_tower_ruins");
G.inside_cave_behind_moblin_keep_back = G.OoALocation["New"]("inside_cave_behind_moblin_keep_back");
G.inside_cave_behind_moblin_keep_front = G.OoALocation["New"]("inside_cave_behind_moblin_keep_front");
G.inside_cheval_grave = G.OoALocation["New"]("inside_cheval_grave");
G.inside_crescent_pot_grotto_left = G.OoALocation["New"]("inside_crescent_pot_grotto_left");
G.inside_crescent_pot_grotto_right = G.OoALocation["New"]("inside_crescent_pot_grotto_right");
G.inside_crown_ledge_to_upper_ridge_cave_back = G.OoALocation["New"]("inside_crown_ledge_to_upper_ridge_cave_back");
G.inside_crown_ledge_to_upper_ridge_cave_front = G.OoALocation["New"]("inside_crown_ledge_to_upper_ridge_cave_front");
G.inside_crystal_tokay_cave = G.OoALocation["New"]("inside_crystal_tokay_cave");
G.inside_d0 = G.OoALocation["New"]("inside_d0");
G.inside_d1 = G.OoALocation["New"]("inside_d1");
G.inside_d11 = G.OoALocation["New"]("inside_d11");
G.inside_d2 = G.OoALocation["New"]("inside_d2");
G.inside_d3 = G.OoALocation["New"]("inside_d3");
G.inside_d4 = G.OoALocation["New"]("inside_d4");
G.inside_d5 = G.OoALocation["New"]("inside_d5");
G.inside_d6_past = G.OoALocation["New"]("inside_d6_past");
G.inside_d6_present = G.OoALocation["New"]("inside_d6_present");
G.inside_d7 = G.OoALocation["New"]("inside_d7");
G.inside_d8 = G.OoALocation["New"]("inside_d8");
G.inside_deku_forest_heart_cave_bush_stairs = G.OoALocation["New"]("inside_deku_forest_heart_cave_bush_stairs");
G.inside_deku_forest_heart_cave_stairs = G.OoALocation["New"]("inside_deku_forest_heart_cave_stairs");
G.inside_deku_forest_push_block_cave_stairs = G.OoALocation["New"]("inside_deku_forest_push_block_cave_stairs");
G.inside_east_ridge_lower_to_upper_cave_base = G.OoALocation["New"]("inside_east_ridge_lower_to_upper_cave_base");
G.inside_east_ridge_lower_to_upper_cave_top = G.OoALocation["New"]("inside_east_ridge_lower_to_upper_cave_top");
G.inside_flipper_tokay_bomb_cave = G.OoALocation["New"]("inside_flipper_tokay_bomb_cave");
G.inside_flipper_tokay_cave_stairs = G.OoALocation["New"]("inside_flipper_tokay_cave_stairs");
G.inside_gasha_farmer_house = G.OoALocation["New"]("inside_gasha_farmer_house");
G.inside_goron_face_bomb_cave = G.OoALocation["New"]("inside_goron_face_bomb_cave");
G.inside_goron_shooting_gallery = G.OoALocation["New"]("inside_goron_shooting_gallery");
G.inside_grave_under_the_tree = G.OoALocation["New"]("inside_grave_under_the_tree");
G.inside_happy_mask_shop = G.OoALocation["New"]("inside_happy_mask_shop");
G.inside_hero_trials_cave = G.OoALocation["New"]("inside_hero_trials_cave");
G.inside_hidden_entrance_shop = G.OoALocation["New"]("inside_hidden_entrance_shop");
G.inside_left_bippin_blossom_door = G.OoALocation["New"]("inside_left_bippin_blossom_door");
G.inside_long_hook_pot_cave = G.OoALocation["New"]("inside_long_hook_pot_cave");
G.inside_lost_shield_tokay_cave = G.OoALocation["New"]("inside_lost_shield_tokay_cave");
G.inside_lower_tingle_cave = G.OoALocation["New"]("inside_lower_tingle_cave");
G.inside_lynna_city_shop = G.OoALocation["New"]("inside_lynna_city_shop");
G.inside_mamamu_yan_house = G.OoALocation["New"]("inside_mamamu_yan_house");
G.inside_mayors_house = G.OoALocation["New"]("inside_mayors_house");
G.inside_moblin_keep_sewer_exit = G.OoALocation["New"]("inside_moblin_keep_sewer_exit");
G.inside_mystery_seed_cave_back_left_stairs = G.OoALocation["New"]("inside_mystery_seed_cave_back_left_stairs");
G.inside_mystery_seed_cave_back_right_stairs = G.OoALocation["New"]("inside_mystery_seed_cave_back_right_stairs");
G.inside_mystery_seed_cave_front_stairs = G.OoALocation["New"]("inside_mystery_seed_cave_front_stairs");
G.inside_nayrus_house = G.OoALocation["New"]("inside_nayrus_house");
G.inside_old_zora_cave = G.OoALocation["New"]("inside_old_zora_cave");
G.inside_palace_front_door = G.OoALocation["New"]("inside_palace_front_door");
G.inside_palace_left_door = G.OoALocation["New"]("inside_palace_left_door");
G.inside_palace_right_door = G.OoALocation["New"]("inside_palace_right_door");
G.inside_palace_secret_entrance = G.OoALocation["New"]("inside_palace_secret_entrance");
G.inside_past_chicken_hut_stairs = G.OoALocation["New"]("inside_past_chicken_hut_stairs");
G.inside_past_fairy_queen_cave = G.OoALocation["New"]("inside_past_fairy_queen_cave");
G.inside_past_goron_city_lower = G.OoALocation["New"]("inside_past_goron_city_lower");
G.inside_past_goron_city_upper = G.OoALocation["New"]("inside_past_goron_city_upper");
G.inside_past_goron_dance_hall_lower = G.OoALocation["New"]("inside_past_goron_dance_hall_lower");
G.inside_past_goron_dance_hall_middle = G.OoALocation["New"]("inside_past_goron_dance_hall_middle");
G.inside_past_library = G.OoALocation["New"]("inside_past_library");
G.inside_past_mermaid_cave_front_porch = G.OoALocation["New"]("inside_past_mermaid_cave_front_porch");
G.inside_past_top_left_symmetry_house = G.OoALocation["New"]("inside_past_top_left_symmetry_house");
G.inside_past_top_right_symmetry_house = G.OoALocation["New"]("inside_past_top_right_symmetry_house");
G.inside_past_underwater_drifting_island_cave = G.OoALocation["New"]("inside_past_underwater_drifting_island_cave");
G.inside_past_underwater_sea_of_storms_cave = G.OoALocation["New"]("inside_past_underwater_sea_of_storms_cave");
G.inside_past_underwater_zora_duplex_left = G.OoALocation["New"]("inside_past_underwater_zora_duplex_left");
G.inside_past_underwater_zora_duplex_right = G.OoALocation["New"]("inside_past_underwater_zora_duplex_right");
G.inside_past_zora_palace = G.OoALocation["New"]("inside_past_zora_palace");
G.inside_patch_cave = G.OoALocation["New"]("inside_patch_cave");
G.inside_postman_house = G.OoALocation["New"]("inside_postman_house");
G.inside_present_east_ridge_upper_to_lower_cave_base = G.OoALocation["New"]("inside_present_east_ridge_upper_to_lower_cave_base");
G.inside_present_east_ridge_upper_to_lower_cave_top = G.OoALocation["New"]("inside_present_east_ridge_upper_to_lower_cave_top");
G.inside_present_goron_city_lower = G.OoALocation["New"]("inside_present_goron_city_lower");
G.inside_present_goron_city_stairs = G.OoALocation["New"]("inside_present_goron_city_stairs");
G.inside_present_goron_city_upper = G.OoALocation["New"]("inside_present_goron_city_upper");
G.inside_present_goron_dance_hall_lower = G.OoALocation["New"]("inside_present_goron_dance_hall_lower");
G.inside_present_goron_dance_hall_middle = G.OoALocation["New"]("inside_present_goron_dance_hall_middle");
G.inside_present_library = G.OoALocation["New"]("inside_present_library");
G.inside_present_mermaid_cave_front_porch = G.OoALocation["New"]("inside_present_mermaid_cave_front_porch");
G.inside_present_underwater_sea_of_storms_cave = G.OoALocation["New"]("inside_present_underwater_sea_of_storms_cave");
G.inside_present_underwater_zora_duplex_left = G.OoALocation["New"]("inside_present_underwater_zora_duplex_left");
G.inside_present_underwater_zora_duplex_right = G.OoALocation["New"]("inside_present_underwater_zora_duplex_right");
G.inside_present_zora_palace = G.OoALocation["New"]("inside_present_zora_palace");
G.inside_rafton_house_left = G.OoALocation["New"]("inside_rafton_house_left");
G.inside_rafton_house_right = G.OoALocation["New"]("inside_rafton_house_right");
G.inside_restoration_wall_base_cave = G.OoALocation["New"]("inside_restoration_wall_base_cave");
G.inside_right_bippin_blossom_door = G.OoALocation["New"]("inside_right_bippin_blossom_door");
G.inside_sad_boi_house = G.OoALocation["New"]("inside_sad_boi_house");
G.inside_symmetry_town_hall = G.OoALocation["New"]("inside_symmetry_town_hall");
G.inside_syrup_hut = G.OoALocation["New"]("inside_syrup_hut");
G.inside_talus_waterfall_cave_front = G.OoALocation["New"]("inside_talus_waterfall_cave_front");
G.inside_talus_waterfall_cave_left = G.OoALocation["New"]("inside_talus_waterfall_cave_left");
G.inside_talus_waterfall_cave_right = G.OoALocation["New"]("inside_talus_waterfall_cave_right");
G.inside_target_carts = G.OoALocation["New"]("inside_target_carts");
G.inside_toilet_hand_house = G.OoALocation["New"]("inside_toilet_hand_house");
G.inside_tokay_chef_house = G.OoALocation["New"]("inside_tokay_chef_house");
G.inside_tokay_shop = G.OoALocation["New"]("inside_tokay_shop");
G.inside_tokkey_dive_spot = G.OoALocation["New"]("inside_tokkey_dive_spot");
G.inside_town_shooting_gallery = G.OoALocation["New"]("inside_town_shooting_gallery");
G.inside_treasure_hunting_goron_cave = G.OoALocation["New"]("inside_treasure_hunting_goron_cave");
G.inside_underwater_hero_trials_cave = G.OoALocation["New"]("inside_underwater_hero_trials_cave");
G.inside_underwater_maze_cave = G.OoALocation["New"]("inside_underwater_maze_cave");
G.inside_upper_ridge_present_northeast_cave_left = G.OoALocation["New"]("inside_upper_ridge_present_northeast_cave_left");
G.inside_upper_ridge_present_northeast_cave_right = G.OoALocation["New"]("inside_upper_ridge_present_northeast_cave_right");
G.inside_upper_tingle_stairs = G.OoALocation["New"]("inside_upper_tingle_stairs");
G.inside_vasus_shop = G.OoALocation["New"]("inside_vasus_shop");
G.inside_wild_tokay_game = G.OoALocation["New"]("inside_wild_tokay_game");
G.inside_wild_tokay_museum = G.OoALocation["New"]("inside_wild_tokay_museum");
G.inside_zora_crypt_cave = G.OoALocation["New"]("inside_zora_crypt_cave");
G.king_zoras_permission = G.OoALocation["New"]("king_zoras_permission");
G.king_zoras_saved = G.OoALocation["New"]("king_zoras_saved");
G.king_zoras_secret = G.OoALocation["New"]("king_zoras_secret");
G.library_island_past = G.OoALocation["New"]("library_island_past");
G.library_island_present = G.OoALocation["New"]("library_island_present");
G.library_past_old_man = G.OoALocation["New"]("library_past_old_man");
G.library_present_old_man = G.OoALocation["New"]("library_present_old_man");
G.library_secret = G.OoALocation["New"]("library_secret");
G.lynna_city = G.OoALocation["New"]("lynna_city");
G.lynna_city_chest = G.OoALocation["New"]("lynna_city_chest");
G.lynna_city_comedian_trade = G.OoALocation["New"]("lynna_city_comedian_trade");
G.lynna_shooting_gallery = G.OoALocation["New"]("lynna_shooting_gallery");
G.lynna_shop = G.OoALocation["New"]("lynna_shop");
G.lynna_village = G.OoALocation["New"]("lynna_village");
G.lynna_village_toilet_spot = G.OoALocation["New"]("lynna_village_toilet_spot");
G.maku_path_heartpiece = G.OoALocation["New"]("maku_path_heartpiece");
G.maku_seed = G.OoALocation["New"]("maku_seed");
G.maku_tree = G.OoALocation["New"]("maku_tree");
G.mamamu_yan_secret = G.OoALocation["New"]("mamamu_yan_secret");
G.mamamu_yan_trade = G.OoALocation["New"]("mamamu_yan_trade");
G.maple_trade = G.OoALocation["New"]("maple_trade");
G.mayor_plens_house = G.OoALocation["New"]("mayor_plens_house");
G.mayor_plens_secret = G.OoALocation["New"]("mayor_plens_secret");
G.nayrus_house_harp_spot = G.OoALocation["New"]("nayrus_house_harp_spot");
G.nuun = G.OoALocation["New"]("nuun");
G.nuun__dimitri_ = G.OoALocation["New"]("nuun__dimitri_");
G.nuun__moosh_ = G.OoALocation["New"]("nuun__moosh_");
G.nuun__ricky_ = G.OoALocation["New"]("nuun__ricky_");
G.nuun_highlands_cave = G.OoALocation["New"]("nuun_highlands_cave");
G.nuun_highlands_spot = G.OoALocation["New"]("nuun_highlands_spot");
G.nuun_highlands_top = G.OoALocation["New"]("nuun_highlands_top");
G.old_zora_trade = G.OoALocation["New"]("old_zora_trade");
G.open_library = G.OoALocation["New"]("open_library");
G.outside_advance_shop = G.OoALocation["New"]("outside_advance_shop");
G.outside_advisor_house = G.OoALocation["New"]("outside_advisor_house");
G.outside_black_tower_ruins = G.OoALocation["New"]("outside_black_tower_ruins");
G.outside_cave_behind_moblin_keep_back = G.OoALocation["New"]("outside_cave_behind_moblin_keep_back");
G.outside_cave_behind_moblin_keep_front = G.OoALocation["New"]("outside_cave_behind_moblin_keep_front");
G.outside_cave_left_of_treasure_hunting_goron = G.OoALocation["New"]("outside_cave_left_of_treasure_hunting_goron");
G.outside_cheval_grave = G.OoALocation["New"]("outside_cheval_grave");
G.outside_cheval_house = G.OoALocation["New"]("outside_cheval_house");
G.outside_crescent_pot_grotto_left = G.OoALocation["New"]("outside_crescent_pot_grotto_left");
G.outside_crescent_pot_grotto_right = G.OoALocation["New"]("outside_crescent_pot_grotto_right");
G.outside_crown_ledge_to_upper_ridge_cave_back = G.OoALocation["New"]("outside_crown_ledge_to_upper_ridge_cave_back");
G.outside_crown_ledge_to_upper_ridge_cave_front = G.OoALocation["New"]("outside_crown_ledge_to_upper_ridge_cave_front");
G.outside_crystal_tokay_cave = G.OoALocation["New"]("outside_crystal_tokay_cave");
G.outside_d0 = G.OoALocation["New"]("outside_d0");
G.outside_d1 = G.OoALocation["New"]("outside_d1");
G.outside_d11 = G.OoALocation["New"]("outside_d11");
G.outside_d2 = G.OoALocation["New"]("outside_d2");
G.outside_d3 = G.OoALocation["New"]("outside_d3");
G.outside_d4 = G.OoALocation["New"]("outside_d4");
G.outside_d5 = G.OoALocation["New"]("outside_d5");
G.outside_d6_past = G.OoALocation["New"]("outside_d6_past");
G.outside_d6_present = G.OoALocation["New"]("outside_d6_present");
G.outside_d7 = G.OoALocation["New"]("outside_d7");
G.outside_d8 = G.OoALocation["New"]("outside_d8");
G.outside_deku_forest_heart_cave_bush_stairs = G.OoALocation["New"]("outside_deku_forest_heart_cave_bush_stairs");
G.outside_deku_forest_heart_cave_stairs = G.OoALocation["New"]("outside_deku_forest_heart_cave_stairs");
G.outside_deku_forest_push_block_cave_stairs = G.OoALocation["New"]("outside_deku_forest_push_block_cave_stairs");
G.outside_east_ridge_lower_to_upper_cave_base = G.OoALocation["New"]("outside_east_ridge_lower_to_upper_cave_base");
G.outside_east_ridge_lower_to_upper_cave_top = G.OoALocation["New"]("outside_east_ridge_lower_to_upper_cave_top");
G.outside_empty_cave_by_echo_portal_under_rock = G.OoALocation["New"]("outside_empty_cave_by_echo_portal_under_rock");
G.outside_empty_cave_left_of_target_carts = G.OoALocation["New"]("outside_empty_cave_left_of_target_carts");
G.outside_empty_cave_right_of_target_carts = G.OoALocation["New"]("outside_empty_cave_right_of_target_carts");
G.outside_flipper_tokay_bomb_cave = G.OoALocation["New"]("outside_flipper_tokay_bomb_cave");
G.outside_flipper_tokay_cave_stairs = G.OoALocation["New"]("outside_flipper_tokay_cave_stairs");
G.outside_gasha_farmer_house = G.OoALocation["New"]("outside_gasha_farmer_house");
G.outside_generous_old_man_bush = G.OoALocation["New"]("outside_generous_old_man_bush");
G.outside_goron_face_bomb_cave = G.OoALocation["New"]("outside_goron_face_bomb_cave");
G.outside_goron_shooting_gallery = G.OoALocation["New"]("outside_goron_shooting_gallery");
G.outside_grave_under_the_tree = G.OoALocation["New"]("outside_grave_under_the_tree");
G.outside_greedy_old_man_bush = G.OoALocation["New"]("outside_greedy_old_man_bush");
G.outside_happy_mask_shop = G.OoALocation["New"]("outside_happy_mask_shop");
G.outside_hero_trials_cave = G.OoALocation["New"]("outside_hero_trials_cave");
G.outside_hidden_entrance_shop = G.OoALocation["New"]("outside_hidden_entrance_shop");
G.outside_know_it_all_birds_house = G.OoALocation["New"]("outside_know_it_all_birds_house");
G.outside_left_bippin_blossom_door = G.OoALocation["New"]("outside_left_bippin_blossom_door");
G.outside_long_hook_pot_cave = G.OoALocation["New"]("outside_long_hook_pot_cave");
G.outside_lost_shield_tokay_cave = G.OoALocation["New"]("outside_lost_shield_tokay_cave");
G.outside_lower_tingle_cave = G.OoALocation["New"]("outside_lower_tingle_cave");
G.outside_lynna_city_shop = G.OoALocation["New"]("outside_lynna_city_shop");
G.outside_mamamu_yan_house = G.OoALocation["New"]("outside_mamamu_yan_house");
G.outside_mayors_house = G.OoALocation["New"]("outside_mayors_house");
G.outside_moblin_keep_sewer_exit = G.OoALocation["New"]("outside_moblin_keep_sewer_exit");
G.outside_mystery_seed_cave_back_left_stairs = G.OoALocation["New"]("outside_mystery_seed_cave_back_left_stairs");
G.outside_mystery_seed_cave_back_right_stairs = G.OoALocation["New"]("outside_mystery_seed_cave_back_right_stairs");
G.outside_mystery_seed_cave_front_stairs = G.OoALocation["New"]("outside_mystery_seed_cave_front_stairs");
G.outside_nayrus_house = G.OoALocation["New"]("outside_nayrus_house");
G.outside_nuun_fairy_cave = G.OoALocation["New"]("outside_nuun_fairy_cave");
G.outside_old_zora_cave = G.OoALocation["New"]("outside_old_zora_cave");
G.outside_palace_front_door = G.OoALocation["New"]("outside_palace_front_door");
G.outside_palace_left_door = G.OoALocation["New"]("outside_palace_left_door");
G.outside_palace_right_door = G.OoALocation["New"]("outside_palace_right_door");
G.outside_palace_secret_entrance = G.OoALocation["New"]("outside_palace_secret_entrance");
G.outside_past_behind_moblin_keep_cave = G.OoALocation["New"]("outside_past_behind_moblin_keep_cave");
G.outside_past_bottom_left_symmetry_house = G.OoALocation["New"]("outside_past_bottom_left_symmetry_house");
G.outside_past_bottom_right_symmetry_house = G.OoALocation["New"]("outside_past_bottom_right_symmetry_house");
G.outside_past_chicken_hut_front = G.OoALocation["New"]("outside_past_chicken_hut_front");
G.outside_past_chicken_hut_stairs = G.OoALocation["New"]("outside_past_chicken_hut_stairs");
G.outside_past_drifting_island_house = G.OoALocation["New"]("outside_past_drifting_island_house");
G.outside_past_east_ridge_fairy_cave = G.OoALocation["New"]("outside_past_east_ridge_fairy_cave");
G.outside_past_fairy_queen_cave = G.OoALocation["New"]("outside_past_fairy_queen_cave");
G.outside_past_goron_city_lower = G.OoALocation["New"]("outside_past_goron_city_lower");
G.outside_past_goron_city_upper = G.OoALocation["New"]("outside_past_goron_city_upper");
G.outside_past_goron_dance_hall_lower = G.OoALocation["New"]("outside_past_goron_dance_hall_lower");
G.outside_past_goron_dance_hall_middle = G.OoALocation["New"]("outside_past_goron_dance_hall_middle");
G.outside_past_library = G.OoALocation["New"]("outside_past_library");
G.outside_past_mermaid_cave_front_porch = G.OoALocation["New"]("outside_past_mermaid_cave_front_porch");
G.outside_past_top_left_symmetry_house = G.OoALocation["New"]("outside_past_top_left_symmetry_house");
G.outside_past_top_right_symmetry_house = G.OoALocation["New"]("outside_past_top_right_symmetry_house");
G.outside_past_underwater_drifting_island_cave = G.OoALocation["New"]("outside_past_underwater_drifting_island_cave");
G.outside_past_underwater_sea_of_storms_cave = G.OoALocation["New"]("outside_past_underwater_sea_of_storms_cave");
G.outside_past_underwater_zora_duplex_left = G.OoALocation["New"]("outside_past_underwater_zora_duplex_left");
G.outside_past_underwater_zora_duplex_right = G.OoALocation["New"]("outside_past_underwater_zora_duplex_right");
G.outside_past_underwater_zora_house = G.OoALocation["New"]("outside_past_underwater_zora_house");
G.outside_past_zora_palace = G.OoALocation["New"]("outside_past_zora_palace");
G.outside_patch_cave = G.OoALocation["New"]("outside_patch_cave");
G.outside_petrified_kids_house = G.OoALocation["New"]("outside_petrified_kids_house");
G.outside_poe_grave = G.OoALocation["New"]("outside_poe_grave");
G.outside_postman_house = G.OoALocation["New"]("outside_postman_house");
G.outside_present_bottom_left_symmetry_house = G.OoALocation["New"]("outside_present_bottom_left_symmetry_house");
G.outside_present_bottom_right_symmetry_house = G.OoALocation["New"]("outside_present_bottom_right_symmetry_house");
G.outside_present_chicken_hut = G.OoALocation["New"]("outside_present_chicken_hut");
G.outside_present_drifting_island_house = G.OoALocation["New"]("outside_present_drifting_island_house");
G.outside_present_east_ridge_base_fairy_cave = G.OoALocation["New"]("outside_present_east_ridge_base_fairy_cave");
G.outside_present_east_ridge_upper_to_lower_cave_base = G.OoALocation["New"]("outside_present_east_ridge_upper_to_lower_cave_base");
G.outside_present_east_ridge_upper_to_lower_cave_top = G.OoALocation["New"]("outside_present_east_ridge_upper_to_lower_cave_top");
G.outside_present_fairy_queen_cave = G.OoALocation["New"]("outside_present_fairy_queen_cave");
G.outside_present_goron_city_lower = G.OoALocation["New"]("outside_present_goron_city_lower");
G.outside_present_goron_city_stairs = G.OoALocation["New"]("outside_present_goron_city_stairs");
G.outside_present_goron_city_upper = G.OoALocation["New"]("outside_present_goron_city_upper");
G.outside_present_goron_dance_hall_lower = G.OoALocation["New"]("outside_present_goron_dance_hall_lower");
G.outside_present_goron_dance_hall_middle = G.OoALocation["New"]("outside_present_goron_dance_hall_middle");
G.outside_present_library = G.OoALocation["New"]("outside_present_library");
G.outside_present_mermaid_cave_front_porch = G.OoALocation["New"]("outside_present_mermaid_cave_front_porch");
G.outside_present_top_left_symmetry_house = G.OoALocation["New"]("outside_present_top_left_symmetry_house");
G.outside_present_top_right_symmetry_house = G.OoALocation["New"]("outside_present_top_right_symmetry_house");
G.outside_present_underwater_sea_of_storms_cave = G.OoALocation["New"]("outside_present_underwater_sea_of_storms_cave");
G.outside_present_underwater_zora_duplex_left = G.OoALocation["New"]("outside_present_underwater_zora_duplex_left");
G.outside_present_underwater_zora_duplex_right = G.OoALocation["New"]("outside_present_underwater_zora_duplex_right");
G.outside_present_underwater_zora_house = G.OoALocation["New"]("outside_present_underwater_zora_house");
G.outside_present_west_ridge_fairy_cave = G.OoALocation["New"]("outside_present_west_ridge_fairy_cave");
G.outside_present_zora_palace = G.OoALocation["New"]("outside_present_zora_palace");
G.outside_rafton_house_left = G.OoALocation["New"]("outside_rafton_house_left");
G.outside_rafton_house_right = G.OoALocation["New"]("outside_rafton_house_right");
G.outside_restoration_wall_base_cave = G.OoALocation["New"]("outside_restoration_wall_base_cave");
G.outside_right_bippin_blossom_door = G.OoALocation["New"]("outside_right_bippin_blossom_door");
G.outside_sad_boi_house = G.OoALocation["New"]("outside_sad_boi_house");
G.outside_southern_fairy_cave = G.OoALocation["New"]("outside_southern_fairy_cave");
G.outside_symmetry_town_hall = G.OoALocation["New"]("outside_symmetry_town_hall");
G.outside_syrup_hut = G.OoALocation["New"]("outside_syrup_hut");
G.outside_talus_waterfall_cave_front = G.OoALocation["New"]("outside_talus_waterfall_cave_front");
G.outside_talus_waterfall_cave_left = G.OoALocation["New"]("outside_talus_waterfall_cave_left");
G.outside_talus_waterfall_cave_right = G.OoALocation["New"]("outside_talus_waterfall_cave_right");
G.outside_target_carts = G.OoALocation["New"]("outside_target_carts");
G.outside_toilet_hand_house = G.OoALocation["New"]("outside_toilet_hand_house");
G.outside_tokay_chef_house = G.OoALocation["New"]("outside_tokay_chef_house");
G.outside_tokay_shop = G.OoALocation["New"]("outside_tokay_shop");
G.outside_tokkey_dive_spot = G.OoALocation["New"]("outside_tokkey_dive_spot");
G.outside_town_shooting_gallery = G.OoALocation["New"]("outside_town_shooting_gallery");
G.outside_treasure_hunting_goron_cave = G.OoALocation["New"]("outside_treasure_hunting_goron_cave");
G.outside_troys_house = G.OoALocation["New"]("outside_troys_house");
G.outside_underwater_hero_trials_cave = G.OoALocation["New"]("outside_underwater_hero_trials_cave");
G.outside_underwater_maze_cave = G.OoALocation["New"]("outside_underwater_maze_cave");
G.outside_upper_ridge_present_northeast_cave_left = G.OoALocation["New"]("outside_upper_ridge_present_northeast_cave_left");
G.outside_upper_ridge_present_northeast_cave_right = G.OoALocation["New"]("outside_upper_ridge_present_northeast_cave_right");
G.outside_upper_tingle_stairs = G.OoALocation["New"]("outside_upper_tingle_stairs");
G.outside_vasus_shop = G.OoALocation["New"]("outside_vasus_shop");
G.outside_wild_tokay_game = G.OoALocation["New"]("outside_wild_tokay_game");
G.outside_wild_tokay_museum = G.OoALocation["New"]("outside_wild_tokay_museum");
G.outside_zora_crypt_cave = G.OoALocation["New"]("outside_zora_crypt_cave");
G.patch = G.OoALocation["New"]("patch");
G.patch_broken_sword_ceremony = G.OoALocation["New"]("patch_broken_sword_ceremony");
G.patch_tuni_nut_ceremony = G.OoALocation["New"]("patch_tuni_nut_ceremony");
G.piratian_captain = G.OoALocation["New"]("piratian_captain");
G.place_tuni_nut = G.OoALocation["New"]("place_tuni_nut");
G.pool_in_d6_entrance = G.OoALocation["New"]("pool_in_d6_entrance");
G.postman_trade = G.OoALocation["New"]("postman_trade");
G.princess_zelda_rescue = G.OoALocation["New"]("princess_zelda_rescue");
G.rafton_trade = G.OoALocation["New"]("rafton_trade");
G.raftons_raft = G.OoALocation["New"]("raftons_raft");
G.redirect_waterfall = G.OoALocation["New"]("redirect_waterfall");
G.rescue_nayru = G.OoALocation["New"]("rescue_nayru");
G.restoration_wall = G.OoALocation["New"]("restoration_wall");
G.restoration_wall_heartpiece = G.OoALocation["New"]("restoration_wall_heartpiece");
G.ridge_NE_cave_present = G.OoALocation["New"]("ridge_NE_cave_present");
G.ridge_base_bomb_past = G.OoALocation["New"]("ridge_base_bomb_past");
G.ridge_base_chest = G.OoALocation["New"]("ridge_base_chest");
G.ridge_base_past_east = G.OoALocation["New"]("ridge_base_past_east");
G.ridge_base_past_west = G.OoALocation["New"]("ridge_base_past_west");
G.ridge_base_present = G.OoALocation["New"]("ridge_base_present");
G.ridge_bush_cave = G.OoALocation["New"]("ridge_bush_cave");
G.ridge_diamonds_past = G.OoALocation["New"]("ridge_diamonds_past");
G.ridge_east_tree = G.OoALocation["New"]("ridge_east_tree");
G.ridge_mid_past = G.OoALocation["New"]("ridge_mid_past");
G.ridge_mid_present = G.OoALocation["New"]("ridge_mid_present");
G.ridge_mid_present_spot = G.OoALocation["New"]("ridge_mid_present_spot");
G.ridge_move_vine_seed = G.OoALocation["New"]("ridge_move_vine_seed");
G.ridge_upper_heartpiece = G.OoALocation["New"]("ridge_upper_heartpiece");
G.ridge_upper_past = G.OoALocation["New"]("ridge_upper_past");
G.ridge_upper_past_spot = G.OoALocation["New"]("ridge_upper_past_spot");
G.ridge_upper_present = G.OoALocation["New"]("ridge_upper_present");
G.ridge_west_base_spot = G.OoALocation["New"]("ridge_west_base_spot");
G.ridge_west_cave_chest = G.OoALocation["New"]("ridge_west_cave_chest");
G.ridge_west_heartpiece = G.OoALocation["New"]("ridge_west_heartpiece");
G.ridge_west_past = G.OoALocation["New"]("ridge_west_past");
G.ridge_west_present = G.OoALocation["New"]("ridge_west_present");
G.ridge_west_tree = G.OoALocation["New"]("ridge_west_tree");
G.sad_boi_trade = G.OoALocation["New"]("sad_boi_trade");
G.sea_cleaned = G.OoALocation["New"]("sea_cleaned");
G.sea_of_no_return = G.OoALocation["New"]("sea_of_no_return");
G.sea_of_storms_past = G.OoALocation["New"]("sea_of_storms_past");
G.sea_of_storms_present = G.OoALocation["New"]("sea_of_storms_present");
G.sea_of_storms_spot = G.OoALocation["New"]("sea_of_storms_spot");
G.shore_present = G.OoALocation["New"]("shore_present");
G.south_lynna_tree = G.OoALocation["New"]("south_lynna_tree");
G.south_shore_dirt = G.OoALocation["New"]("south_shore_dirt");
G.south_shore_past_spot = G.OoALocation["New"]("south_shore_past_spot");
G.starting_item = G.OoALocation["New"]("starting_item");
G.symmetry_city_brother = G.OoALocation["New"]("symmetry_city_brother");
G.symmetry_city_heartpiece = G.OoALocation["New"]("symmetry_city_heartpiece");
G.symmetry_city_secret = G.OoALocation["New"]("symmetry_city_secret");
G.symmetry_city_tree = G.OoALocation["New"]("symmetry_city_tree");
G.symmetry_middle_man_trade = G.OoALocation["New"]("symmetry_middle_man_trade");
G.symmetry_past = G.OoALocation["New"]("symmetry_past");
G.symmetry_present = G.OoALocation["New"]("symmetry_present");
G.syrup_shop = G.OoALocation["New"]("syrup_shop");
G.talus_lake_past_spot = G.OoALocation["New"]("talus_lake_past_spot");
G.talus_peak_past_spot = G.OoALocation["New"]("talus_peak_past_spot");
G.talus_peak_present_spot = G.OoALocation["New"]("talus_peak_present_spot");
G.talus_peaks = G.OoALocation["New"]("talus_peaks");
G.talus_peaks_chest = G.OoALocation["New"]("talus_peaks_chest");
G.target_carts_1 = G.OoALocation["New"]("target_carts_1");
G.target_carts_2 = G.OoALocation["New"]("target_carts_2");
G.toilet_hand_trade = G.OoALocation["New"]("toilet_hand_trade");
G.tokay_bomb_cave = G.OoALocation["New"]("tokay_bomb_cave");
G.tokay_chef_trade = G.OoALocation["New"]("tokay_chef_trade");
G.tokay_chicken_hut = G.OoALocation["New"]("tokay_chicken_hut");
G.tokay_crystal_cave_chest = G.OoALocation["New"]("tokay_crystal_cave_chest");
G.tokay_market_1 = G.OoALocation["New"]("tokay_market_1");
G.tokay_market_2 = G.OoALocation["New"]("tokay_market_2");
G.tokay_pot_cave = G.OoALocation["New"]("tokay_pot_cave");
G.tokay_stolen_flippers = G.OoALocation["New"]("tokay_stolen_flippers");
G.tokay_stolen_harp = G.OoALocation["New"]("tokay_stolen_harp");
G.tokay_stolen_satchel = G.OoALocation["New"]("tokay_stolen_satchel");
G.tokay_stolen_shovel = G.OoALocation["New"]("tokay_stolen_shovel");
G.tokay_stolen_sword = G.OoALocation["New"]("tokay_stolen_sword");
G.tokkeys_composition = G.OoALocation["New"]("tokkeys_composition");
G.trade_goron_vase = G.OoALocation["New"]("trade_goron_vase");
G.trade_lava_juice = G.OoALocation["New"]("trade_lava_juice");
G.trade_rock_brisket = G.OoALocation["New"]("trade_rock_brisket");
G.treasure_hunting_goron = G.OoALocation["New"]("treasure_hunting_goron");
G.troy_secret = G.OoALocation["New"]("troy_secret");
G.under_crescent_island = G.OoALocation["New"]("under_crescent_island");
G.under_moblin_keep = G.OoALocation["New"]("under_moblin_keep");
G.vasus_gift = G.OoALocation["New"]("vasus_gift");
G.vasus_rupee_ring_gift = G.OoALocation["New"]("vasus_rupee_ring_gift");
G.vasus_slayers_ring_gift = G.OoALocation["New"]("vasus_slayers_ring_gift");
G.vasus_victory_ring_gift = G.OoALocation["New"]("vasus_victory_ring_gift");
G.veran_beaten = G.OoALocation["New"]("veran_beaten");
G.wild_tokay_game = G.OoALocation["New"]("wild_tokay_game");
G.wild_tokay_secret = G.OoALocation["New"]("wild_tokay_secret");
G.yoll_graveyard = G.OoALocation["New"]("yoll_graveyard");
G.yoll_graveyard_heartpiece = G.OoALocation["New"]("yoll_graveyard_heartpiece");
G.yoll_graveyard_spot = G.OoALocation["New"]("yoll_graveyard_spot");
G.zora_NW_cave = G.OoALocation["New"]("zora_NW_cave");
G.zora_king_gift = G.OoALocation["New"]("zora_king_gift");
G.zora_palace_chest = G.OoALocation["New"]("zora_palace_chest");
G.zora_seas_chest = G.OoALocation["New"]("zora_seas_chest");
G.zora_village_chest = G.OoALocation["New"]("zora_village_chest");
G.zora_village_past = G.OoALocation["New"]("zora_village_past");
G.zora_village_past_spot = G.OoALocation["New"]("zora_village_past_spot");
G.zora_village_present = G.OoALocation["New"]("zora_village_present");
G.zora_village_tree = G.OoALocation["New"]("zora_village_tree");
G.zoras_reward = G.OoALocation["New"]("zoras_reward");
})();
// scripts/logic/generated/overworld.lua
(function () {
R.method(G.Menu, "connect_one_way_entrance", G.forest_of_time);
R.method(G.black_tower_worker, "connect_one_way_entrance", G.maple_trade, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(G.ooa_option_medium_logic()), G.Has("Touching Book")));
});
R.method(G.forest_of_time, "connect_one_way_entrance", G.starting_item);
R.method(G.forest_of_time, "connect_two_ways_entrance", G.outside_nayrus_house);
R.method(G.inside_nayrus_house, "connect_one_way_entrance", G.nayrus_house_harp_spot);
R.method(G.forest_of_time, "connect_two_ways_entrance", G.lynna_city, function () {
return R.r1(G.Any(G.ooa_can_break_bush(), G.ooa_option_lynna_gardener()));
});
R.method(G.lynna_city, "connect_one_way_entrance", G.south_lynna_tree, function () {
return R.r1(G.ooa_can_harvest_tree(true));
});
R.method(G.lynna_city, "connect_one_way_entrance", G.lynna_city_chest, function () {
return R.r1(G.ooa_can_use_ember_seeds(false));
});
R.method(G.lynna_village, "connect_one_way_entrance", G.lynna_city_chest, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_lynna_city_shop);
R.method(G.inside_lynna_city_shop, "connect_one_way_entrance", G.lynna_shop, function () {
return R.r1(G.ooa_can_buy_from_shop());
});
R.method(G.lynna_village, "connect_one_way_entrance", G.outside_hidden_entrance_shop, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.inside_hidden_entrance_shop, "connect_one_way_entrance", G.hidden_shop, function () {
return R.r1(G.ooa_can_buy_from_shop());
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_mayors_house);
R.method(G.inside_mayors_house, "connect_one_way_entrance", G.mayor_plens_house, function () {
return R.r1(G.ooa_has_long_hook());
});
R.method(G.inside_mayors_house, "connect_one_way_entrance", G.mayor_plens_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_mamamu_yan_house);
R.method(G.inside_mamamu_yan_house, "connect_one_way_entrance", G.mamamu_yan_trade, function () {
return R.r1(G.Has("Doggie Mask"));
});
R.method(G.mamamu_yan_trade, "connect_one_way_entrance", G.mamamu_yan_secret, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.Has("secret_locations_on")));
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_vasus_shop);
R.method(G.inside_vasus_shop, "connect_one_way_entrance", G.vasus_gift);
R.method(G.inside_vasus_shop, "connect_one_way_entrance", G.vasus_victory_ring_gift);
R.method(G.lynna_city, "connect_one_way_entrance", G.lynna_city_comedian_trade, function () {
return R.r1(G.Has("Cheesy Mustache"));
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_petrified_kids_house);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_know_it_all_birds_house);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_troys_house);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_left_bippin_blossom_door);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_right_bippin_blossom_door);
R.method(G.inside_left_bippin_blossom_door, "connect_two_ways_entrance", G.inside_right_bippin_blossom_door);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_black_tower_ruins, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.inside_black_tower_ruins, "connect_one_way_entrance", G.princess_zelda_rescue, function () {
return R.r1(R.and(G.ooa_has_feather(), () => G.Has("secret_locations_on")));
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.lynna_village);
R.method(G.forest_of_time, "connect_one_way_entrance", G.lynna_village, function () {
return R.r1(G.ooa_can_open_portal());
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_town_shooting_gallery);
R.method(G.inside_town_shooting_gallery, "connect_one_way_entrance", G.lynna_shooting_gallery, function () {
return R.r1(G.ooa_has_sword());
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_advance_shop, function () {
return R.r1(G.Has("advanceshop"));
});
R.method(G.inside_advance_shop, "connect_one_way_entrance", G.advance_shop, function () {
return R.r1(G.All(G.ooa_can_buy_from_shop(), G.Has("advanceshop")));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_postman_house);
R.method(G.inside_postman_house, "connect_one_way_entrance", G.postman_trade, function () {
return R.r1(G.Has("Poe Clock"));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_sad_boi_house);
R.method(G.inside_sad_boi_house, "connect_one_way_entrance", G.sad_boi_trade, function () {
return R.r1(G.Has("Funny Joke"));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_gasha_farmer_house);
R.method(G.inside_gasha_farmer_house, "connect_one_way_entrance", G.gasha_farmer);
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_toilet_hand_house);
R.method(G.inside_toilet_hand_house, "connect_one_way_entrance", G.toilet_hand_trade, function () {
return R.r1(G.Has("Stationery"));
});
R.method(G.lynna_village, "connect_one_way_entrance", G.black_tower_worker);
R.method(G.lynna_village, "connect_one_way_entrance", G.black_tower_heartpiece, function () {
return R.r1(G.ooa_can_remove_dirt(false));
});
R.method(G.lynna_village, "connect_one_way_entrance", G.ambis_palace_tree, function () {
return R.r1(G.ooa_can_harvest_tree(false));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_palace_front_door, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present(), G.All(G.ooa_option_hard_logic(), G.ooa_can_use_pegasus_seeds(), G.Any(G.ooa_can_use_scent_seeds_for_smell(), G.ooa_can_open_portal(), G.ooa_has_flute()))));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_palace_left_door, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_palace_right_door, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_palace_secret_entrance, function () {
return R.r1(G.ooa_can_break_bush(false));
});
R.method(G.inside_palace_front_door, "connect_two_ways_entrance", G.inside_palace_secret_entrance, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.inside_palace_front_door, "connect_two_ways_entrance", G.inside_palace_left_door);
R.method(G.inside_palace_front_door, "connect_two_ways_entrance", G.inside_palace_right_door);
R.method(G.inside_palace_front_door, "connect_one_way_entrance", G.ambis_palace_chest);
R.method(G.ambis_palace_chest, "connect_one_way_entrance", G.rescue_nayru, function () {
return R.r1(G.All(G.ooa_has_switch_hook(), G.ooa_can_use_mystery_seeds(), G.Any(G.ooa_has_sword(), G.ooa_can_punch())));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_rafton_house_left);
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_rafton_house_right, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_rafton_house_right, function () {
return R.r1(G.All(G.ooa_can_swim(true), G.ooa_can_switch_past_and_present()));
});
R.method(G.inside_rafton_house_right, "connect_two_ways_entrance", G.inside_rafton_house_left);
R.method(G.inside_rafton_house_right, "connect_one_way_entrance", G.build_raft, function () {
return R.r1(G.All(G.Has("Cheval Rope"), G.Has("Island Chart")));
});
R.method(G.build_raft, "connect_one_way_entrance", G.rafton_trade, function () {
return R.r1(G.Has("Magic Oar"));
});
R.method(G.outside_rafton_house_right, "connect_two_ways_entrance", G.raftons_raft, function () {
return R.r1(G.Has("_raft_built"));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_d0, function () {
return R.r1(G.ooa_can_remove_dirt(false));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_advisor_house);
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_cheval_house, function () {
return R.r1(G.All(G.ooa_can_jump_1_wide_liquid(false), G.ooa_can_swim(false)));
});
R.method(G.d0_exit, "connect_two_ways_entrance", G.maku_tree, function () {
return R.r1(G.ooa_can_kill_normal_enemy());
});
R.method(G.rescue_nayru, "connect_one_way_entrance", G.maku_tree);
R.method(G.maku_tree, "connect_one_way_entrance", G.maku_seed, function () {
return R.r1(G.ooa_has_essences_for_maku_seed());
});
R.method(G.maku_seed, "connect_one_way_entrance", G.veran_beaten, function () {
return R.r1(G.All(G.ooa_can_use_mystery_seeds(), G.ooa_has_switch_hook(), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()), G.Any(G.ooa_has_sword(), G.ooa_can_punch())));
});
R.method(G.veran_beaten, "connect_one_way_entrance", G.ganon_beaten, function () {
return R.r1(G.Any(G.All(G.ooa_has_noble_sword(), G.ooa_has_seedshooter(), G.ooa_can_use_ember_seeds(false), G.ooa_can_use_mystery_seeds(), G.ooa_has_feather()), G.All(G.ooa_option_medium_logic(), G.ooa_has_feather(), G.ooa_has_sword(false), G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_has_feather(), G.ooa_can_use_seeds(), G.Any(G.ooa_has_ember_seeds(), G.ooa_has_mystery_seeds(), G.ooa_has_scent_seeds(), G.ooa_has_gale_seeds()))))));
});
R.method(G.maku_seed, "connect_one_way_entrance", G.beaten_game, function () {
return R.r1(G.ooa_goal_is("goal_makuseed"));
});
R.method(G.veran_beaten, "connect_one_way_entrance", G.beaten_game, function () {
return R.r1(G.ooa_goal_is("goal_veran"));
});
R.method(G.ganon_beaten, "connect_one_way_entrance", G.beaten_game, function () {
return R.r1(G.ooa_goal_is("goal_ganon"));
});
R.method(G.forest_of_time, "connect_two_ways_entrance", G.shore_present, function () {
return R.r1(G.Has("Ricky's Gloves"));
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.shore_present, function () {
return R.r1(G.Any(G.ooa_can_swim_deepwater(true), G.ooa_has_bracelet(), G.All(G.Any(G.ooa_can_go_back_to_present(), G.ooa_can_break_bush(true)), G.ooa_can_jump_1_wide_pit(true))));
});
R.method(G.shore_present, "connect_one_way_entrance", G.south_shore_dirt, function () {
return R.r1(G.ooa_can_remove_dirt(true));
});
R.method(G.shore_present, "connect_two_ways_entrance", G.outside_lower_tingle_cave);
R.method(G.inside_lower_tingle_cave, "connect_one_way_entrance", G.inside_upper_tingle_stairs, function () {
return R.r1(G.ooa_has_seedshooter());
});
R.method(G.shore_present, "connect_one_way_entrance", G.outside_upper_tingle_stairs, function () {
return R.r1(G.Any(G.ooa_can_summon_ricky(), G.Has("Ricky's Gloves"), G.ooa_can_go_back_to_present()));
});
R.method(G.outside_upper_tingle_stairs, "connect_one_way_entrance", G.shore_present, function () {
return R.r1(G.ooa_can_jump_1_wide_pit(true));
});
R.method(G.outside_upper_tingle_stairs, "connect_one_way_entrance", G.balloon_guys_gift, function () {
return R.r1(G.ooa_can_break_tingle_balloon());
});
R.method(G.balloon_guys_gift, "connect_one_way_entrance", G.balloon_guys_upgrade, function () {
return R.r1(G.ooa_has_seed_kind_count(3));
});
R.method(G.balloon_guys_upgrade, "connect_one_way_entrance", G.balloon_guys_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.shore_present, "connect_one_way_entrance", G.outside_cheval_house, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.outside_cheval_house, "connect_one_way_entrance", G.shore_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.forest_of_time, "connect_two_ways_entrance", G.yoll_graveyard, function () {
return R.r1(G.ooa_can_use_ember_seeds(false));
});
R.method(G.yoll_graveyard, "connect_one_way_entrance", G.outside_cheval_grave, function () {
return R.r1(G.Any(G.ooa_can_kill_normal_enemy(true), G.ooa_can_jump_3_wide_pit(true)));
});
R.method(G.outside_cheval_grave, "connect_one_way_entrance", G.yoll_graveyard, function () {
return R.r1(G.Any(G.All(G.ooa_can_jump_1_wide_pit(false), G.ooa_has_bracelet()), G.ooa_can_jump_3_wide_pit(true)));
});
R.method(G.inside_cheval_grave, "connect_one_way_entrance", G.chevals_test, function () {
return R.r1(G.All(G.Any(G.ooa_can_jump_1_wide_liquid(false), G.ooa_can_swim(false)), G.ooa_has_bracelet()));
});
R.method(G.inside_cheval_grave, "connect_one_way_entrance", G.chevals_invention, function () {
return R.r1(G.ooa_can_swim(false));
});
R.method(G.yoll_graveyard, "connect_one_way_entrance", G.outside_grave_under_the_tree, function () {
return R.r1(G.ooa_can_use_ember_seeds(false));
});
R.method(G.outside_grave_under_the_tree, "connect_one_way_entrance", G.yoll_graveyard, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_can_use_ember_seeds(false))));
});
R.method(G.inside_grave_under_the_tree, "connect_one_way_entrance", G.drop_under_tree, function () {
return R.r1(G.ooa_can_use_ember_seeds(true));
});
R.method(G.yoll_graveyard, "connect_one_way_entrance", G.yoll_graveyard_heartpiece, function () {
return R.r1(G.ooa_has_bracelet());
});
R.method(G.yoll_graveyard, "connect_one_way_entrance", G.graveyard_door, function () {
return R.r1(G.Has("Graveyard Key"));
});
R.method(G.graveyard_door, "connect_two_ways_entrance", G.outside_syrup_hut, function () {
return R.r1(G.Any(G.ooa_can_jump_2_wide_liquid(), G.ooa_can_swim(true), G.ooa_has_long_hook()));
});
R.method(G.inside_syrup_hut, "connect_one_way_entrance", G.syrup_shop, function () {
return R.r1(G.ooa_can_buy_from_shop());
});
R.method(G.graveyard_door, "connect_two_ways_entrance", G.graveyard_poe_trade, function () {
return R.r1(G.ooa_has_bracelet());
});
R.method(G.graveyard_poe_trade, "connect_two_ways_entrance", G.outside_poe_grave);
R.method(G.graveyard_door, "connect_two_ways_entrance", G.outside_d1);
R.method(G.lynna_city, "connect_two_ways_entrance", G.fairies_woods, function () {
return R.r1(G.Any(G.ooa_can_swim(true), G.ooa_has_bracelet(), G.ooa_can_switch_past_and_present(), G.All(G.ooa_option_hard_logic(), G.ooa_has_switch_hook())));
});
R.method(G.deku_forest, "connect_one_way_entrance", G.fairies_woods, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.fairies_woods, "connect_one_way_entrance", G.fairies_woods_chest, function () {
return R.r1(G.Any(G.ooa_can_jump_1_wide_pit(true), G.ooa_has_switch_hook()));
});
R.method(G.deku_forest, "connect_one_way_entrance", G.fairies_woods_chest, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.fairies_woods, "connect_two_ways_entrance", G.outside_happy_mask_shop);
R.method(G.inside_happy_mask_shop, "connect_one_way_entrance", G.happy_mask_salesman_trade, function () {
return R.r1(G.Has("Tasty Meat"));
});
R.method(G.fairies_woods, "connect_one_way_entrance", G.fairies_woods_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.deku_forest, function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.ooa_can_switch_past_and_present()));
});
R.method(G.deku_forest, "connect_two_ways_entrance", G.outside_deku_forest_push_block_cave_stairs, function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.ooa_can_jump_1_wide_pit(false), G.ooa_can_switch_past_and_present()));
});
R.method(G.inside_deku_forest_push_block_cave_stairs, "connect_one_way_entrance", G.deku_forest_cave_east);
R.method(G.deku_forest, "connect_two_ways_entrance", G.outside_deku_forest_heart_cave_stairs);
R.method(G.deku_forest, "connect_one_way_entrance", G.outside_deku_forest_heart_cave_bush_stairs, function () {
return R.r1(G.ooa_can_use_ember_seeds(false));
});
R.method(G.outside_deku_forest_heart_cave_bush_stairs, "connect_one_way_entrance", G.deku_forest, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_can_use_ember_seeds(false))));
});
R.method(G.inside_deku_forest_heart_cave_bush_stairs, "connect_one_way_entrance", G.inside_deku_forest_heart_cave_stairs);
R.method(G.inside_deku_forest_heart_cave_bush_stairs, "connect_one_way_entrance", G.deku_forest_heartpiece);
R.method(G.deku_forest, "connect_two_ways_entrance", G.outside_restoration_wall_base_cave, function () {
return R.r1(G.Any(G.ooa_can_jump_1_wide_pit(false), G.ooa_can_switch_past_and_present()));
});
R.method(G.inside_restoration_wall_base_cave, "connect_one_way_entrance", G.restoration_wall_heartpiece, function () {
return R.r1(G.ooa_can_jump_1_wide_pit(false));
});
R.method(G.deku_forest, "connect_two_ways_entrance", G.outside_mystery_seed_cave_front_stairs, function () {
return R.r1(G.Any(G.ooa_can_jump_1_wide_pit(false), G.All(G.ooa_has_bracelet(), G.ooa_can_use_ember_seeds(false)), G.All(G.ooa_has_switch_hook(), G.ooa_option_medium_logic()), G.ooa_can_switch_past_and_present()));
});
R.method(G.fairies_woods, "connect_one_way_entrance", G.outside_mystery_seed_cave_back_left_stairs, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present()));
});
R.method(G.fairies_woods, "connect_one_way_entrance", G.outside_mystery_seed_cave_back_right_stairs, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present()));
});
R.method(G.fairies_woods, "connect_one_way_entrance", G.outside_mystery_seed_cave_front_stairs, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present()));
});
R.method(G.fairies_woods, "connect_one_way_entrance", G.outside_deku_forest_push_block_cave_stairs, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present()));
});
R.method(G.outside_mystery_seed_cave_back_left_stairs, "connect_one_way_entrance", G.fairies_woods, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present()));
});
R.method(G.outside_mystery_seed_cave_back_right_stairs, "connect_one_way_entrance", G.fairies_woods, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present()));
});
R.method(G.outside_mystery_seed_cave_front_stairs, "connect_one_way_entrance", G.fairies_woods, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present()));
});
R.method(G.outside_deku_forest_push_block_cave_stairs, "connect_one_way_entrance", G.fairies_woods, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present()));
});
R.method(G.deku_forest, "connect_one_way_entrance", G.outside_mystery_seed_cave_back_right_stairs, function () {
return R.r1(G.All(G.ooa_can_warp_using_gale_seeds(), G.ooa_option_medium_logic()));
});
R.method(G.outside_mystery_seed_cave_back_right_stairs, "connect_one_way_entrance", G.deku_forest_tree, function () {
return R.r1(G.ooa_can_harvest_tree(false));
});
R.method(G.inside_mystery_seed_cave_front_stairs, "connect_two_ways_entrance", G.inside_mystery_seed_cave_back_left_stairs);
R.method(G.inside_mystery_seed_cave_front_stairs, "connect_one_way_entrance", G.deku_forest_cave_west, function () {
return R.r1(G.ooa_has_bracelet());
});
R.method(G.inside_mystery_seed_cave_front_stairs, "connect_one_way_entrance", G.inside_mystery_seed_cave_back_right_stairs, function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.All(G.ooa_can_jump_1_wide_pit(false), G.ooa_option_medium_logic(), G.Any(G.ooa_has_sword(), (R.and(G.ooa_has_satchel(), () => G.ooa_can_use_ember_seeds(false))), (R.and(G.ooa_has_seedshooter(), () => G.ooa_can_use_ember_seeds(false))), (R.and(G.ooa_has_seedshooter(), () => G.ooa_has_gale_seeds())), G.ooa_has_bombchus())), G.All(G.ooa_has_switch_hook(), G.ooa_option_medium_logic()), G.ooa_can_jump_4_wide_pit(false)));
});
R.method(G.inside_mystery_seed_cave_back_right_stairs, "connect_one_way_entrance", G.inside_mystery_seed_cave_front_stairs, function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.All(G.ooa_can_break_bush(false), G.ooa_can_jump_1_wide_pit(false)), G.ooa_can_jump_4_wide_pit(false)));
});
R.method(G.outside_mystery_seed_cave_back_left_stairs, "connect_one_way_entrance", G.outside_mystery_seed_cave_back_right_stairs, function () {
return R.r1(G.ooa_can_warp_using_gale_seeds());
});
R.method(G.deku_forest, "connect_one_way_entrance", G.deku_forest_soldier, function () {
return R.r1(G.All(G.ooa_can_use_mystery_seeds()));
});
R.method(G.deku_forest, "connect_one_way_entrance", G.outside_d2, function () {
return R.r1(G.ooa_has_explosives());
});
R.method(G.outside_d2, "connect_one_way_entrance", G.deku_forest, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_has_explosives(1))));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_lost_shield_tokay_cave, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.inside_lost_shield_tokay_cave, "connect_two_ways_entrance", G.hidden_tokay_cave, function () {
return R.r1(G.ooa_can_swim(false));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.crescent_past_waters, function () {
return R.r1(G.ooa_can_swim_deepwater(false));
});
R.method(G.raftons_raft, "connect_one_way_entrance", G.crescent_past_waters);
R.method(G.crescent_past_waters, "connect_one_way_entrance", G.crescent_past_west);
R.method(G.crescent_past_waters, "connect_one_way_entrance", G.crescent_past_east);
R.method(G.crescent_past_waters, "connect_one_way_entrance", G.tokay_stolen_harp);
R.method(G.crescent_past_west, "connect_one_way_entrance", G.tokay_stolen_shovel);
R.method(G.crescent_past_west, "connect_two_ways_entrance", G.outside_crystal_tokay_cave);
R.method(G.inside_crystal_tokay_cave, "connect_one_way_entrance", G.tokay_stolen_sword, function () {
return R.r1(G.Any(G.ooa_has_shovel(), G.ooa_can_break_crystal()));
});
R.method(G.tokay_stolen_sword, "connect_one_way_entrance", G.tokay_crystal_cave_chest, function () {
return R.r1(G.ooa_can_jump_1_wide_pit(false));
});
R.method(G.crescent_past_west, "connect_one_way_entrance", G.crescent_present_west, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.crescent_present_west, "connect_one_way_entrance", G.crescent_past_west, function () {
return R.r1(G.ooa_can_open_portal());
});
R.method(G.crescent_past_west, "connect_one_way_entrance", G.crescent_past_east, function () {
return R.r1(G.ooa_can_break_bush());
});
R.method(G.crescent_present_west, "connect_one_way_entrance", G.crescent_past_east, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.crescent_past_east, "connect_two_ways_entrance", G.outside_past_chicken_hut_stairs, function () {
return R.r1(G.ooa_has_bracelet());
});
R.method(G.inside_past_chicken_hut_stairs, "connect_one_way_entrance", G.tokay_chicken_hut);
R.method(G.tokay_chicken_hut, "connect_one_way_entrance", G.tokay_bomb_cave, function () {
return R.r1(G.ooa_has_explosives());
});
R.method(G.crescent_past_east, "connect_one_way_entrance", G.outside_wild_tokay_game, function () {
return R.r1(G.ooa_has_explosives());
});
R.method(G.outside_wild_tokay_game, "connect_one_way_entrance", G.crescent_past_east, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_has_explosives(1))));
});
R.method(G.inside_wild_tokay_game, "connect_one_way_entrance", G.wild_tokay_game, function () {
return R.r1(G.ooa_has_bracelet());
});
R.method(G.crescent_past_east, "connect_two_ways_entrance", G.outside_past_chicken_hut_front);
R.method(G.crescent_past_east, "connect_two_ways_entrance", G.outside_long_hook_pot_cave);
R.method(G.inside_long_hook_pot_cave, "connect_one_way_entrance", G.tokay_pot_cave, function () {
return R.r1(G.ooa_has_long_hook());
});
R.method(G.crescent_past_east, "connect_two_ways_entrance", G.outside_tokay_shop);
R.method(G.inside_tokay_shop, "connect_one_way_entrance", G.tokay_market_1, function () {
return R.r1(G.ooa_can_use_mystery_seeds());
});
R.method(G.inside_tokay_shop, "connect_one_way_entrance", G.tokay_market_2, function () {
return R.r1(G.All(G.ooa_can_use_scent_seeds_for_smell(), G.ooa_can_use_scent_seeds_offensively()));
});
R.method(G.crescent_past_east, "connect_one_way_entrance", G.crescent_past_middle, function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.ooa_can_jump_1_wide_pit(false), G.ooa_can_switch_past_and_present()));
});
R.method(G.outside_crescent_pot_grotto_left, "connect_two_ways_entrance", G.tokay_stolen_harp);
R.method(G.inside_crescent_pot_grotto_right, "connect_one_way_entrance", G.inside_crescent_pot_grotto_left, function () {
return R.r1(G.Any(G.ooa_has_switch_hook(), G.All(G.Any(G.ooa_can_jump_1_wide_liquid(false), G.ooa_can_swim(false)), G.ooa_has_noble_sword(), G.ooa_option_medium_logic()), G.All(G.ooa_can_jump_1_wide_pit(false), G.ooa_has_bracelet(), G.ooa_can_swim(false))));
});
R.method(G.inside_crescent_pot_grotto_left, "connect_one_way_entrance", G.inside_crescent_pot_grotto_right, function () {
return R.r1(G.All(G.ooa_can_break_pot(), G.Any(G.ooa_can_jump_1_wide_liquid(false), G.ooa_can_swim(false))));
});
R.method(G.outside_crescent_pot_grotto_right, "connect_two_ways_entrance", G.crescent_past_middle);
R.method(G.crescent_past_middle, "connect_one_way_entrance", G.outside_flipper_tokay_bomb_cave, function () {
return R.r1(G.ooa_has_explosives());
});
R.method(G.outside_flipper_tokay_bomb_cave, "connect_one_way_entrance", G.crescent_past_middle, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_has_explosives(1))));
});
R.method(G.inside_flipper_tokay_bomb_cave, "connect_one_way_entrance", G.tokay_stolen_flippers, function () {
return R.r1(G.Any(G.ooa_can_swim(false), G.All(G.ooa_has_bombs(), G.ooa_can_jump_1_wide_liquid(false))));
});
R.method(G.inside_flipper_tokay_bomb_cave, "connect_one_way_entrance", G.inside_flipper_tokay_cave_stairs, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.Any(G.ooa_can_swim(false), G.All(G.ooa_has_bombs(), G.ooa_can_jump_1_wide_liquid(false)))));
});
R.method(G.inside_flipper_tokay_cave_stairs, "connect_one_way_entrance", G.inside_flipper_tokay_bomb_cave, function () {
return R.r1(G.Any(G.ooa_can_swim(false), G.All(G.ooa_has_bombs(), G.ooa_can_jump_1_wide_liquid(false))));
});
R.method(G.inside_flipper_tokay_cave_stairs, "connect_one_way_entrance", G.tokay_stolen_flippers, function () {
return R.r1(G.Any(G.All(G.ooa_has_bombs(), G.ooa_can_jump_1_wide_liquid(false)), G.All(G.ooa_can_swim(false), G.ooa_option_medium_logic()), G.All(G.ooa_has_bracelet(), G.ooa_option_medium_logic())));
});
R.method(G.outside_flipper_tokay_cave_stairs, "connect_two_ways_entrance", G.tokay_stolen_satchel);
R.method(G.outside_flipper_tokay_cave_stairs, "connect_one_way_entrance", G.crescent_past_east);
R.method(G.crescent_present_east, "connect_one_way_entrance", G.tokay_stolen_satchel, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.crescent_present_west, function () {
return R.r1(G.ooa_can_swim_deepwater(true));
});
R.method(G.tokay_stolen_harp, "connect_one_way_entrance", G.crescent_present_west, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present(), G.All(G.ooa_has_shovel(), G.ooa_can_open_portal())));
});
R.method(G.crescent_present_west, "connect_two_ways_entrance", G.outside_d3);
R.method(G.crescent_present_west, "connect_two_ways_entrance", G.outside_southern_fairy_cave);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_underwater_maze_cave, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.inside_underwater_maze_cave, "connect_two_ways_entrance", G.under_crescent_island, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.crescent_past_east, "connect_two_ways_entrance", G.crescent_present_east, function () {
return R.r1(G.ooa_can_open_portal());
});
R.method(G.crescent_past_west, "connect_one_way_entrance", G.crescent_present_east, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.crescent_present_east, "connect_two_ways_entrance", G.outside_tokay_chef_house);
R.method(G.inside_tokay_chef_house, "connect_one_way_entrance", G.tokay_chef_trade, function () {
return R.r1(G.Has("Stink Bag"));
});
R.method(G.crescent_past_west, "connect_one_way_entrance", G.crescent_island_tree, function () {
return R.r1(G.All(G.Any(G.ooa_has_bracelet(), G.ooa_can_switch_past_and_present()), G.Has("Scent Seedling"), G.ooa_can_harvest_tree(false), G.Any(G.ooa_can_open_portal(), G.All(G.ooa_option_hard_logic(), G.ooa_can_dive(), G.ooa_can_warp_using_gale_seeds()))));
});
R.method(G.crescent_present_east, "connect_two_ways_entrance", G.outside_wild_tokay_museum);
R.method(G.inside_wild_tokay_museum, "connect_one_way_entrance", G.wild_tokay_secret, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.Has("secret_locations_on")));
});
R.method(G.crescent_present_east, "connect_two_ways_entrance", G.outside_present_chicken_hut);
R.method(G.fairies_woods, "connect_one_way_entrance", G.nuun, function () {
return R.r1(G.All(G.ooa_can_use_ember_seeds(false), G.ooa_has_seedshooter()));
});
R.method(G.nuun, "connect_one_way_entrance", G.fairies_woods, function () {
return R.r1(G.ooa_can_trigger_lever());
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.nuun, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.nuun, "connect_two_ways_entrance", G.nuun__ricky_, function () {
return R.r1(G.ooa_is_companion_ricky());
});
R.method(G.nuun, "connect_two_ways_entrance", G.nuun__moosh_, function () {
return R.r1(G.ooa_is_companion_moosh());
});
R.method(G.nuun, "connect_two_ways_entrance", G.nuun__dimitri_, function () {
return R.r1(G.ooa_is_companion_dimitri());
});
R.method(G.nuun__ricky_, "connect_one_way_entrance", G.nuun_highlands_cave, function () {
return R.r1(G.Any(G.ooa_can_summon_ricky(), G.ooa_can_go_back_to_present()));
});
R.method(G.nuun__moosh_, "connect_one_way_entrance", G.nuun_highlands_cave, function () {
return R.r1(G.Any(G.ooa_can_summon_moosh(), G.ooa_can_go_back_to_present(), G.All(G.ooa_can_break_bush(), G.ooa_can_jump_3_wide_pit(false))));
});
R.method(G.nuun__dimitri_, "connect_one_way_entrance", G.nuun_highlands_cave, function () {
return R.r1(G.ooa_can_summon_dimitri());
});
R.method(G.nuun__ricky_, "connect_one_way_entrance", G.nuun_highlands_top, function () {
return R.r1(G.Any(G.ooa_can_summon_ricky(), G.All(G.ooa_can_go_back_to_present(), G.ooa_option_medium_logic()), G.All(G.ooa_can_jump_1_wide_pit(false), G.Any(G.ooa_has_sword(), G.ooa_has_switch_hook(), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_has_bombs(2), G.ooa_has_bombchus(), (R.and(G.ooa_has_seedshooter(), () => G.ooa_can_use_ember_seeds(false))), (R.and(G.ooa_has_seedshooter(), () => G.ooa_has_gale_seeds()))))))));
});
R.method(G.nuun__moosh_, "connect_one_way_entrance", G.nuun_highlands_top, function () {
return R.r1(G.Any(G.ooa_can_summon_moosh(), G.All(G.ooa_can_go_back_to_present(), G.ooa_option_medium_logic()), G.All(G.ooa_can_break_bush(), G.ooa_can_jump_3_wide_pit(false))));
});
R.method(G.nuun__dimitri_, "connect_one_way_entrance", G.nuun_highlands_top, function () {
return R.r1(G.Any(G.ooa_can_summon_dimitri(), G.All(G.ooa_can_go_back_to_present(), G.ooa_option_medium_logic()), G.All(G.Has("Swimmer's Ring"), G.ooa_can_swim(false), G.ooa_option_medium_logic())));
});
R.method(G.nuun_highlands_top, "connect_one_way_entrance", G.nuun__moosh_, function () {
return R.r1(G.All(G.ooa_is_companion_ricky(), G.ooa_can_jump_1_wide_pit(true)));
});
R.method(G.nuun_highlands_top, "connect_one_way_entrance", G.nuun__ricky_, function () {
return R.r1(G.All(G.ooa_is_companion_moosh(), G.ooa_can_break_bush(true)));
});
R.method(G.nuun_highlands_top, "connect_one_way_entrance", G.nuun__dimitri_, function () {
return R.r1(G.ooa_is_companion_dimitri());
});
R.method(G.nuun_highlands_top, "connect_two_ways_entrance", G.outside_nuun_fairy_cave);
R.method(G.nuun, "connect_two_ways_entrance", G.symmetry_present, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present(), G.ooa_has_flute(), G.All(G.ooa_is_companion_moosh(), G.ooa_can_break_bush(), G.ooa_can_jump_3_wide_pit(false), G.ooa_option_hard_logic())));
});
R.method(G.symmetry_present, "connect_one_way_entrance", G.symmetry_city_tree, function () {
return R.r1(G.ooa_can_harvest_tree(false));
});
R.method(G.symmetry_present, "connect_two_ways_entrance", G.outside_d4, function () {
return R.r1(G.Has("_tuni_nut_placed"));
});
R.method(G.symmetry_present, "connect_two_ways_entrance", G.outside_present_top_left_symmetry_house, function () {
return R.r1(G.Has("_tuni_nut_placed"));
});
R.method(G.symmetry_present, "connect_two_ways_entrance", G.outside_present_top_right_symmetry_house, function () {
return R.r1(G.Has("_tuni_nut_placed"));
});
R.method(G.symmetry_present, "connect_two_ways_entrance", G.outside_present_bottom_left_symmetry_house, function () {
return R.r1(G.Has("_tuni_nut_placed"));
});
R.method(G.symmetry_present, "connect_two_ways_entrance", G.outside_present_bottom_right_symmetry_house, function () {
return R.r1(G.Has("_tuni_nut_placed"));
});
R.method(G.symmetry_present, "connect_one_way_entrance", G.symmetry_past, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present(), G.All(G.ooa_can_open_portal(), G.ooa_can_break_bush(false))));
});
R.method(G.symmetry_past, "connect_one_way_entrance", G.symmetry_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.symmetry_past, "connect_two_ways_entrance", G.outside_past_top_left_symmetry_house);
R.method(G.symmetry_past, "connect_two_ways_entrance", G.outside_past_top_right_symmetry_house);
R.method(G.inside_past_top_left_symmetry_house, "connect_one_way_entrance", G.symmetry_city_brother);
R.method(G.inside_past_top_right_symmetry_house, "connect_one_way_entrance", G.symmetry_city_brother);
R.method(G.symmetry_past, "connect_two_ways_entrance", G.outside_symmetry_town_hall);
R.method(G.inside_symmetry_town_hall, "connect_one_way_entrance", G.place_tuni_nut, function () {
return R.r1(G.Has("Tuni Nut"));
});
R.method(G.place_tuni_nut, "connect_one_way_entrance", G.symmetry_city_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.inside_symmetry_town_hall, "connect_one_way_entrance", G.symmetry_middle_man_trade, function () {
return R.r1(G.Has("Dumbbell"));
});
R.method(G.symmetry_past, "connect_one_way_entrance", G.symmetry_city_heartpiece, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.symmetry_past, "connect_two_ways_entrance", G.outside_tokkey_dive_spot, function () {
return R.r1(G.ooa_can_swim(false));
});
R.method(G.inside_tokkey_dive_spot, "connect_one_way_entrance", G.tokkeys_composition, function () {
return R.r1(G.All(G.ooa_can_open_portal()));
});
R.method(G.symmetry_past, "connect_two_ways_entrance", G.outside_past_bottom_left_symmetry_house);
R.method(G.symmetry_past, "connect_two_ways_entrance", G.outside_past_bottom_right_symmetry_house);
R.method(G.symmetry_past, "connect_one_way_entrance", G.talus_peaks, function () {
return R.r1(G.All(G.ooa_can_go_back_to_present()));
});
R.method(G.talus_peaks, "connect_one_way_entrance", G.outside_talus_waterfall_cave_front, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present(), G.All(G.ooa_has_bracelet(), G.ooa_can_open_portal())));
});
R.method(G.outside_talus_waterfall_cave_front, "connect_one_way_entrance", G.symmetry_past, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.talus_peaks, "connect_one_way_entrance", G.bomb_fairy, function () {
return R.r1(G.All(G.ooa_has_bombs(), G.Has("_redirect_waterfall")));
});
R.method(G.outside_talus_waterfall_cave_front, "connect_one_way_entrance", G.bomb_fairy, function () {
return R.r1(G.All(G.ooa_has_bombs(), G.ooa_can_go_back_to_present(), G.Has("_redirect_waterfall")));
});
R.method(G.inside_talus_waterfall_cave_front, "connect_two_ways_entrance", G.inside_talus_waterfall_cave_right);
R.method(G.inside_talus_waterfall_cave_front, "connect_two_ways_entrance", G.inside_talus_waterfall_cave_left);
R.method(G.outside_talus_waterfall_cave_right, "connect_two_ways_entrance", G.outside_talus_waterfall_cave_left, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.ooa_option_medium_logic()));
});
R.method(G.outside_talus_waterfall_cave_right, "connect_one_way_entrance", G.redirect_waterfall);
R.method(G.outside_talus_waterfall_cave_front, "connect_one_way_entrance", G.restoration_wall, function () {
return R.r1(G.All(G.Has("_redirect_waterfall"), G.ooa_can_open_portal(), G.Any(G.ooa_can_swim(false), G.ooa_can_jump_3_wide_liquid())));
});
R.method(G.restoration_wall, "connect_one_way_entrance", G.bomb_fairy, function () {
return R.r1(G.All(G.Has("_redirect_waterfall"), G.ooa_has_bombs(), G.ooa_can_open_portal(), G.Any(G.ooa_can_swim(false), G.ooa_can_jump_3_wide_liquid())));
});
R.method(G.restoration_wall, "connect_one_way_entrance", G.talus_peaks_chest, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.fairies_woods, "connect_two_ways_entrance", G.restoration_wall, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.restoration_wall, "connect_one_way_entrance", G.outside_talus_waterfall_cave_front);
R.method(G.restoration_wall, "connect_two_ways_entrance", G.outside_patch_cave);
R.method(G.outside_patch_cave, "connect_one_way_entrance", G.symmetry_past);
R.method(G.inside_patch_cave, "connect_one_way_entrance", G.patch, function () {
return R.r1(G.Any(G.ooa_has_sword(), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_has_shield(), G.ooa_has_boomerang(), G.ooa_has_switch_hook())), G.All(G.ooa_option_hard_logic(), G.Any(G.ooa_can_use_scent_seeds_for_smell(), G.ooa_has_shovel()))));
});
R.method(G.patch, "connect_one_way_entrance", G.patch_tuni_nut_ceremony, function () {
return R.r1(G.Has("Cracked Tuni Nut"));
});
R.method(G.patch, "connect_one_way_entrance", G.patch_broken_sword_ceremony, function () {
return R.r1(G.Has("Broken Sword"));
});
R.method(G.outside_present_goron_city_upper, "connect_two_ways_entrance", G.ridge_west_present);
R.method(G.ridge_west_past, "connect_one_way_entrance", G.ridge_west_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.ridge_upper_present, "connect_one_way_entrance", G.ridge_west_present);
R.method(G.crown_ledge, "connect_one_way_entrance", G.ridge_west_present);
R.method(G.ridge_west_present, "connect_two_ways_entrance", G.outside_present_goron_city_stairs);
R.method(G.inside_present_goron_city_lower, "connect_two_ways_entrance", G.inside_present_goron_city_upper);
R.method(G.inside_present_goron_city_stairs, "connect_one_way_entrance", G.inside_present_goron_city_upper);
R.method(G.inside_present_goron_city_lower, "connect_one_way_entrance", G.gorons_hiding_place, function () {
return R.r1(G.ooa_has_bombs());
});
R.method(G.inside_present_goron_city_lower, "connect_one_way_entrance", G.ridge_base_chest);
R.method(G.inside_present_goron_city_stairs, "connect_one_way_entrance", G.ridge_west_cave_chest);
R.method(G.inside_present_goron_city_lower, "connect_one_way_entrance", G.ridge_west_heartpiece, function () {
return R.r1(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()));
});
R.method(G.ridge_west_present, "connect_one_way_entrance", G.under_moblin_keep, function () {
return R.r1(G.All(G.ooa_can_jump_1_wide_pit(false), G.ooa_can_swim(false)));
});
R.method(G.ridge_west_present, "connect_one_way_entrance", G.defeat_great_moblin, function () {
return R.r1(G.All(G.ooa_can_use_pegasus_seeds(), G.ooa_has_bracelet()));
});
R.method(G.ridge_west_present, "connect_two_ways_entrance", G.outside_present_west_ridge_fairy_cave);
R.method(G.under_moblin_keep, "connect_one_way_entrance", G.inside_moblin_keep_sewer_exit, function () {
return R.r1(G.ooa_has_bombs());
});
R.method(G.outside_moblin_keep_sewer_exit, "connect_one_way_entrance", G.ridge_west_present);
R.method(G.defeat_great_moblin, "connect_one_way_entrance", G.outside_cave_behind_moblin_keep_front);
R.method(G.inside_cave_behind_moblin_keep_front, "connect_two_ways_entrance", G.inside_cave_behind_moblin_keep_back, function () {
return R.r1(G.ooa_can_jump_2_wide_pit(false));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_old_zora_cave, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present(), G.All(G.ooa_can_jump_1_wide_pit(false), G.Any(G.ooa_can_jump_4_wide_pit(false), G.ooa_has_switch_hook(), G.ooa_can_swim_deepwater(false)))));
});
R.method(G.inside_old_zora_cave, "connect_one_way_entrance", G.old_zora_trade, function () {
return R.r1(G.Has("Sea Ukulele"));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.outside_past_goron_city_lower, function () {
return R.r1(G.All(G.Any(G.ooa_can_switch_past_and_present(), G.ooa_can_jump_1_wide_pit(false)), G.Any(G.ooa_can_jump_4_wide_pit(false), G.ooa_has_switch_hook())));
});
R.method(G.outside_past_goron_city_lower, "connect_one_way_entrance", G.outside_present_goron_city_lower, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.outside_present_goron_city_lower, "connect_one_way_entrance", G.outside_past_goron_city_lower, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.inside_past_goron_city_lower, "connect_one_way_entrance", G.goron_elder, function () {
return R.r1(G.Has("Bomb Flower"));
});
R.method(G.ridge_west_present, "connect_one_way_entrance", G.ridge_west_past, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present(), G.All(G.ooa_can_open_portal(), G.ooa_has_bracelet())));
});
R.method(G.goron_elder, "connect_one_way_entrance", G.inside_past_goron_city_upper);
R.method(G.outside_past_goron_city_upper, "connect_two_ways_entrance", G.ridge_west_past);
R.method(G.ridge_west_past, "connect_one_way_entrance", G.outside_past_goron_city_lower);
R.method(G.ridge_west_past, "connect_one_way_entrance", G.ridge_west_tree, function () {
return R.r1(G.ooa_can_harvest_tree(false));
});
R.method(G.ridge_west_past, "connect_two_ways_entrance", G.outside_past_behind_moblin_keep_cave);
R.method(G.outside_cave_behind_moblin_keep_back, "connect_two_ways_entrance", G.crown_ledge);
R.method(G.crown_ledge, "connect_two_ways_entrance", G.outside_crown_ledge_to_upper_ridge_cave_front);
R.method(G.crown_ledge, "connect_one_way_entrance", G.outside_d5, function () {
return R.r1(G.Has("Crown Key"));
});
R.method(G.outside_d5, "connect_one_way_entrance", G.crown_ledge, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.Has("Crown Key"))));
});
R.method(G.inside_crown_ledge_to_upper_ridge_cave_front, "connect_two_ways_entrance", G.inside_crown_ledge_to_upper_ridge_cave_back);
R.method(G.ridge_upper_present, "connect_one_way_entrance", G.outside_treasure_hunting_goron_cave, function () {
return R.r1(G.Any(G.All(G.ooa_can_open_portal(), G.ooa_has_bracelet()), G.ooa_can_switch_past_and_present()));
});
R.method(G.outside_treasure_hunting_goron_cave, "connect_one_way_entrance", G.ridge_upper_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.outside_treasure_hunting_goron_cave, "connect_one_way_entrance", G.crown_ledge, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.outside_treasure_hunting_goron_cave, "connect_two_ways_entrance", G.outside_cave_left_of_treasure_hunting_goron);
R.method(G.inside_treasure_hunting_goron_cave, "connect_one_way_entrance", G.treasure_hunting_goron, function () {
return R.r1(G.All(G.ooa_has_bombs(2), G.ooa_has_satchel(), G.ooa_can_use_ember_seeds(false)));
});
R.method(G.outside_crown_ledge_to_upper_ridge_cave_back, "connect_two_ways_entrance", G.ridge_upper_present);
R.method(G.ridge_upper_past, "connect_one_way_entrance", G.ridge_upper_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.ridge_upper_present, "connect_two_ways_entrance", G.outside_empty_cave_by_echo_portal_under_rock);
R.method(G.ridge_upper_present, "connect_two_ways_entrance", G.outside_present_east_ridge_upper_to_lower_cave_top);
R.method(G.ridge_upper_present, "connect_two_ways_entrance", G.outside_upper_ridge_present_northeast_cave_left);
R.method(G.inside_present_east_ridge_upper_to_lower_cave_top, "connect_one_way_entrance", G.inside_present_east_ridge_upper_to_lower_cave_base);
R.method(G.inside_present_east_ridge_upper_to_lower_cave_base, "connect_one_way_entrance", G.inside_present_east_ridge_upper_to_lower_cave_top, function () {
return R.r1(G.ooa_can_jump_3_wide_pit(false));
});
R.method(G.inside_upper_ridge_present_northeast_cave_right, "connect_one_way_entrance", G.inside_upper_ridge_present_northeast_cave_left);
R.method(G.outside_upper_ridge_present_northeast_cave_right, "connect_one_way_entrance", G.ridge_upper_heartpiece);
R.method(G.ridge_upper_present, "connect_one_way_entrance", G.ridge_upper_past, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.ridge_upper_past, "connect_one_way_entrance", G.outside_goron_face_bomb_cave, function () {
return R.r1(G.ooa_has_explosives());
});
R.method(G.outside_goron_face_bomb_cave, "connect_one_way_entrance", G.ridge_upper_past, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_has_explosives())));
});
R.method(G.inside_goron_face_bomb_cave, "connect_one_way_entrance", G.bomb_goron_head);
R.method(G.ridge_upper_past, "connect_two_ways_entrance", G.outside_east_ridge_lower_to_upper_cave_top);
R.method(G.inside_east_ridge_lower_to_upper_cave_top, "connect_two_ways_entrance", G.inside_east_ridge_lower_to_upper_cave_base, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.ridge_upper_past, "connect_one_way_entrance", G.outside_upper_ridge_present_northeast_cave_right, function () {
return R.r1(G.All(G.ooa_can_go_back_to_present(), G.ooa_can_break_bush()));
});
R.method(G.outside_upper_ridge_present_northeast_cave_right, "connect_one_way_entrance", G.ridge_upper_past, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.ooa_can_break_bush()));
});
R.method(G.outside_present_east_ridge_upper_to_lower_cave_base, "connect_two_ways_entrance", G.ridge_base_present, function () {
return R.r1(G.Any(G.ooa_option_medium_logic(), G.ooa_can_kill_normal_enemy()));
});
R.method(G.ridge_base_past_east, "connect_one_way_entrance", G.ridge_base_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.ridge_base_past_west, "connect_one_way_entrance", G.ridge_base_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.ridge_base_present, "connect_two_ways_entrance", G.outside_present_mermaid_cave_front_porch);
R.method(G.ridge_base_present, "connect_two_ways_entrance", G.outside_present_east_ridge_base_fairy_cave);
R.method(G.ridge_base_present, "connect_two_ways_entrance", G.outside_present_goron_dance_hall_lower);
R.method(G.ridge_base_present, "connect_one_way_entrance", G.outside_greedy_old_man_bush, function () {
return R.r1(G.ooa_can_use_ember_seeds(false));
});
R.method(G.outside_greedy_old_man_bush, "connect_one_way_entrance", G.ridge_base_present, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_can_use_ember_seeds(false))));
});
R.method(G.inside_present_mermaid_cave_front_porch, "connect_one_way_entrance", G.outside_d6_present, function () {
return R.r1(G.Has("Old Mermaid Key"));
});
R.method(G.outside_d6_present, "connect_one_way_entrance", G.inside_present_mermaid_cave_front_porch, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.Has("Old Mermaid Key"))));
});
R.method(G.inside_present_mermaid_cave_front_porch, "connect_one_way_entrance", G.pool_in_d6_entrance, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.outside_east_ridge_lower_to_upper_cave_base, "connect_two_ways_entrance", G.ridge_base_past_west);
R.method(G.ridge_base_present, "connect_one_way_entrance", G.ridge_base_past_west, function () {
return R.r1(G.Any(G.ooa_can_switch_past_and_present(), G.All(G.ooa_can_open_portal(), G.ooa_can_break_bush())));
});
R.method(G.lynna_village, "connect_two_ways_entrance", G.ridge_base_past_west, function () {
return R.r1(G.All(G.ooa_can_swim_deepwater(false), G.Any(G.ooa_can_jump_1_wide_pit(false), G.ooa_can_switch_past_and_present())));
});
R.method(G.inside_east_ridge_lower_to_upper_cave_base, "connect_one_way_entrance", G.ridge_base_bomb_past, function () {
return R.r1(G.ooa_has_explosives());
});
R.method(G.inside_east_ridge_lower_to_upper_cave_base, "connect_one_way_entrance", G.ridge_diamonds_past, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.ridge_base_past_west, "connect_two_ways_entrance", G.outside_past_mermaid_cave_front_porch, function () {
return R.r1(G.ooa_can_swim(false));
});
R.method(G.inside_past_mermaid_cave_front_porch, "connect_one_way_entrance", G.outside_d6_past, function () {
return R.r1(G.All(G.Any(G.ooa_can_swim(false), G.ooa_can_jump_1_wide_pit(false)), G.Has("Mermaid Key")));
});
R.method(G.outside_d6_past, "connect_one_way_entrance", G.inside_past_mermaid_cave_front_porch, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.Has("Mermaid Key")), G.Any(G.ooa_can_swim(false), G.ooa_can_jump_1_wide_pit(false))));
});
R.method(G.ridge_base_past_west, "connect_two_ways_entrance", G.outside_past_goron_dance_hall_lower, function () {
return R.r1(G.ooa_can_swim(false));
});
R.method(G.outside_past_goron_dance_hall_lower, "connect_one_way_entrance", G.outside_generous_old_man_bush, function () {
return R.r1(G.ooa_can_use_ember_seeds(false));
});
R.method(G.outside_generous_old_man_bush, "connect_one_way_entrance", G.outside_past_goron_dance_hall_lower, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_can_use_ember_seeds(false))));
});
R.method(G.inside_present_goron_dance_hall_lower, "connect_one_way_entrance", G.trade_rock_brisket, function () {
return R.r1(R.and(G.Has("Rock Brisket"), () => G.Has("Brother Emblem")));
});
R.method(G.inside_present_goron_dance_hall_lower, "connect_one_way_entrance", G.first_goron_dance, function () {
return R.r1(G.ooa_has_rupees(10));
});
R.method(G.inside_present_goron_dance_hall_lower, "connect_two_ways_entrance", G.inside_present_goron_dance_hall_middle, function () {
return R.r1(G.All(G.Has("Brother Emblem"), G.Any(G.ooa_has_switch_hook(), G.ooa_can_jump_3_wide_pit(false))));
});
R.method(G.inside_present_goron_dance_hall_middle, "connect_two_ways_entrance", G.goron_diamond_cave, function () {
return R.r1(G.Any(G.ooa_has_switch_hook(), G.ooa_can_jump_3_wide_pit(false)));
});
R.method(G.inside_present_goron_dance_hall_middle, "connect_two_ways_entrance", G.big_bang_game, function () {
return R.r1(G.Has("Goronade"));
});
R.method(G.inside_present_goron_dance_hall_middle, "connect_two_ways_entrance", G.ridge_NE_cave_present);
R.method(G.ridge_NE_cave_present, "connect_one_way_entrance", G.inside_upper_ridge_present_northeast_cave_left);
R.method(G.inside_past_goron_dance_hall_lower, "connect_one_way_entrance", G.goron_dance__with_letter, function () {
return R.r1(R.and(G.ooa_has_rupees(10), () => G.Has("Letter of Introduction")));
});
R.method(G.inside_past_goron_dance_hall_lower, "connect_one_way_entrance", G.trade_goron_vase, function () {
return R.r1(R.and(G.Has("Goron Vase"), () => G.Has("Brother Emblem")));
});
R.method(G.inside_past_goron_dance_hall_lower, "connect_one_way_entrance", G.inside_past_goron_dance_hall_middle, function () {
return R.r1(G.All(G.Has("Brother Emblem"), G.ooa_can_jump_2_wide_pit(false)));
});
R.method(G.inside_past_goron_dance_hall_middle, "connect_one_way_entrance", G.trade_lava_juice, function () {
return R.r1(G.Has("Lava Juice"));
});
R.method(G.inside_past_goron_dance_hall_middle, "connect_one_way_entrance", G.ridge_bush_cave, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.outside_present_goron_dance_hall_middle, "connect_two_ways_entrance", G.ridge_mid_present);
R.method(G.ridge_mid_past, "connect_one_way_entrance", G.ridge_mid_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.ridge_mid_present, "connect_two_ways_entrance", G.outside_empty_cave_right_of_target_carts);
R.method(G.ridge_mid_present, "connect_one_way_entrance", G.outside_target_carts, function () {
return R.r1(G.All(G.ooa_has_switch_hook(), G.Has("_access_cart")));
});
R.method(G.outside_target_carts, "connect_one_way_entrance", G.ridge_mid_present);
R.method(G.outside_target_carts, "connect_two_ways_entrance", G.outside_empty_cave_left_of_target_carts);
R.method(G.goron_shooting_gallery, "connect_one_way_entrance", G.outside_target_carts, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.inside_target_carts, "connect_two_ways_entrance", G.target_carts_1);
R.method(G.target_carts_1, "connect_two_ways_entrance", G.target_carts_2);
R.method(G.inside_target_carts, "connect_one_way_entrance", G.troy_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.ridge_mid_present, "connect_one_way_entrance", G.ridge_base_present);
R.method(G.outside_past_goron_dance_hall_middle, "connect_two_ways_entrance", G.ridge_mid_past);
R.method(G.ridge_upper_past, "connect_one_way_entrance", G.ridge_mid_past);
R.method(G.ridge_mid_present, "connect_one_way_entrance", G.ridge_mid_past, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.ridge_mid_past, "connect_one_way_entrance", G.ridge_move_vine_seed, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.outside_target_carts, "connect_one_way_entrance", G.outside_goron_shooting_gallery, function () {
return R.r1(G.All(G.ooa_can_open_portal(), G.ooa_has_bracelet()));
});
R.method(G.ridge_mid_present, "connect_one_way_entrance", G.outside_goron_shooting_gallery, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.inside_goron_shooting_gallery, "connect_one_way_entrance", G.goron_shooting_gallery_price, function () {
return R.r1(G.ooa_has_sword());
});
R.method(G.goron_shooting_gallery_price, "connect_one_way_entrance", G.elder_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.ridge_mid_past, "connect_one_way_entrance", G.ridge_east_tree, function () {
return R.r1(G.All(G.ooa_can_harvest_tree(false), G.ooa_option_medium_logic(), G.ooa_can_warp_using_gale_seeds()));
});
R.method(G.ridge_mid_present, "connect_one_way_entrance", G.ridge_east_tree, function () {
return R.r1(G.All(G.ooa_can_harvest_tree(false), G.ooa_can_switch_past_and_present()));
});
R.method(G.outside_goron_shooting_gallery, "connect_one_way_entrance", G.outside_past_east_ridge_fairy_cave);
R.method(G.outside_past_east_ridge_fairy_cave, "connect_one_way_entrance", G.ridge_east_tree, function () {
return R.r1(G.ooa_can_harvest_tree(false));
});
R.method(G.outside_past_east_ridge_fairy_cave, "connect_one_way_entrance", G.outside_past_goron_dance_hall_lower);
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_present_drifting_island_house, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.zora_village_present, function () {
return R.r1(G.Any(G.All(G.ooa_can_dive(), G.ooa_has_switch_hook(), G.ooa_can_switch_past_and_present()), G.All(G.Has("_sea_cleaned"), G.ooa_can_swim_deepwater(true))));
});
R.method(G.outside_present_fairy_queen_cave, "connect_one_way_entrance", G.zora_village_present, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.zora_village_past, "connect_one_way_entrance", G.zora_village_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.zora_village_tree, function () {
return R.r1(G.All(G.ooa_can_harvest_tree(false), G.ooa_can_swim_deepwater(true)));
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.zora_village_chest, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.fairies_coast_chest, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.outside_zora_crypt_cave, "connect_one_way_entrance", G.fairies_coast_chest, function () {
return R.r1(G.ooa_can_swim(true));
});
R.method(G.zora_village_present, "connect_two_ways_entrance", G.outside_present_underwater_zora_duplex_left, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.zora_village_present, "connect_two_ways_entrance", G.outside_present_underwater_zora_duplex_right, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.zora_village_present, "connect_two_ways_entrance", G.outside_present_underwater_zora_house, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.zora_village_present, "connect_two_ways_entrance", G.outside_present_zora_palace, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.outside_zora_crypt_cave, function () {
return R.r1(G.All(G.ooa_has_explosives(), G.ooa_can_dive()));
});
R.method(G.outside_zora_crypt_cave, "connect_one_way_entrance", G.zora_village_present, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.ooa_has_explosives()), G.ooa_can_dive()));
});
R.method(G.zora_village_present, "connect_two_ways_entrance", G.library_island_present, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.outside_d7, function () {
return R.r1(G.Has("_got_permission_from_king_zora"));
});
R.method(G.outside_d7, "connect_one_way_entrance", G.zora_village_present, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.Has("_got_permission_from_king_zora"))));
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.zoras_reward, function () {
return R.r1(G.Has("_finished_d7"));
});
R.method(G.inside_present_zora_palace, "connect_one_way_entrance", G.zora_palace_chest, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.zora_palace_chest, "connect_one_way_entrance", G.zora_king_gift, function () {
return R.r1(G.Has("_saved_king_zora"));
});
R.method(G.zora_king_gift, "connect_one_way_entrance", G.king_zoras_permission, function () {
return R.r1(G.Has("_sea_cleaned"));
});
R.method(G.king_zoras_permission, "connect_one_way_entrance", G.king_zoras_secret, function () {
return R.r1(G.All(G.Has("secret_locations_on"), G.Has("_finished_d7")));
});
R.method(G.inside_zora_crypt_cave, "connect_one_way_entrance", G.zora_NW_cave, function () {
return R.r1(G.ooa_has_glove());
});
R.method(G.outside_past_fairy_queen_cave, "connect_one_way_entrance", G.outside_present_fairy_queen_cave, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.outside_present_fairy_queen_cave, "connect_one_way_entrance", G.outside_past_fairy_queen_cave, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.inside_present_underwater_zora_duplex_left, "connect_two_ways_entrance", G.inside_present_underwater_zora_duplex_right, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.library_island_present, "connect_one_way_entrance", G.library_island_past, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.library_island_past, "connect_one_way_entrance", G.library_island_present, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.library_island_present, "connect_two_ways_entrance", G.outside_present_library, function () {
return R.r1(G.Has("_library_open"));
});
R.method(G.inside_present_library, "connect_one_way_entrance", G.library_present_old_man);
R.method(G.outside_present_drifting_island_house, "connect_one_way_entrance", G.outside_past_drifting_island_house, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.ooa_can_swim(false)));
});
R.method(G.outside_past_drifting_island_house, "connect_one_way_entrance", G.outside_present_drifting_island_house, function () {
return R.r1(G.All(G.ooa_can_go_back_to_present(), G.ooa_can_dive()));
});
R.method(G.outside_past_drifting_island_house, "connect_two_ways_entrance", G.outside_past_underwater_drifting_island_cave, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.inside_past_underwater_drifting_island_cave, "connect_one_way_entrance", G.fishers_island_cave, function () {
return R.r1(G.All(G.ooa_has_long_hook(), G.ooa_can_travel_underwater()));
});
R.method(G.raftons_raft, "connect_one_way_entrance", G.zora_village_tree, function () {
return R.r1(G.Has("_sea_cleaned"));
});
R.method(G.raftons_raft, "connect_one_way_entrance", G.zora_village_past_spot, function () {
return R.r1(G.Has("_sea_cleaned"));
});
R.method(G.zora_village_present, "connect_one_way_entrance", G.zora_village_past, function () {
return R.r1(G.ooa_can_switch_past_and_present());
});
R.method(G.zora_village_past, "connect_two_ways_entrance", G.outside_past_zora_palace);
R.method(G.zora_village_past, "connect_two_ways_entrance", G.outside_past_underwater_zora_duplex_left);
R.method(G.zora_village_past, "connect_two_ways_entrance", G.outside_past_underwater_zora_duplex_right);
R.method(G.zora_village_past, "connect_two_ways_entrance", G.outside_past_underwater_zora_house);
R.method(G.inside_past_underwater_zora_duplex_left, "connect_two_ways_entrance", G.inside_past_underwater_zora_duplex_right, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.zora_village_past, "connect_one_way_entrance", G.zora_seas_chest, function () {
return R.r1(G.All(G.Has("_sea_cleaned"), G.ooa_can_dive(), G.ooa_can_switch_past_and_present()));
});
R.method(G.zora_village_past, "connect_two_ways_entrance", G.library_island_past, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.inside_past_zora_palace, "connect_one_way_entrance", G.king_zoras_saved, function () {
return R.r1(G.All(G.Has("King Zora's Potion"), G.ooa_can_travel_underwater()));
});
R.method(G.raftons_raft, "connect_one_way_entrance", G.library_island_past, function () {
return R.r1(G.Has("_sea_cleaned"));
});
R.method(G.library_island_past, "connect_one_way_entrance", G.outside_past_fairy_queen_cave, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.inside_past_fairy_queen_cave, "connect_one_way_entrance", G.sea_cleaned, function () {
return R.r1(G.Has("Fairy Powder"));
});
R.method(G.library_island_past, "connect_one_way_entrance", G.open_library, function () {
return R.r1(G.Has("Library Key"));
});
R.method(G.open_library, "connect_one_way_entrance", G.library_island_past);
R.method(G.open_library, "connect_one_way_entrance", G.outside_past_library);
R.method(G.outside_past_library, "connect_one_way_entrance", G.open_library, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.Has("Library Key"))));
});
R.method(G.inside_past_library, "connect_one_way_entrance", G.library_past_old_man, function () {
return R.r1(G.Has("Book of Seals"));
});
R.method(G.library_past_old_man, "connect_one_way_entrance", G.library_secret, function () {
return R.r1(G.Has("secret_locations_on"));
});
R.method(G.lynna_city, "connect_one_way_entrance", G.piratian_captain, function () {
return R.r1(G.All(G.ooa_can_dive(), G.Has("Zora Scale")));
});
R.method(G.piratian_captain, "connect_two_ways_entrance", G.outside_past_underwater_sea_of_storms_cave, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.inside_past_underwater_sea_of_storms_cave, "connect_one_way_entrance", G.sea_of_storms_past, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.piratian_captain, "connect_one_way_entrance", G.outside_present_underwater_sea_of_storms_cave, function () {
return R.r1(G.All(G.ooa_can_go_back_to_present(), G.ooa_can_dive(), G.Has("secret_locations_on")));
});
R.method(G.outside_present_underwater_sea_of_storms_cave, "connect_one_way_entrance", G.piratian_captain, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.ooa_can_dive(), G.Has("secret_locations_on")));
});
R.method(G.outside_present_underwater_sea_of_storms_cave, "connect_one_way_entrance", G.sea_of_storms_spot, function () {
return R.r1(G.ooa_has_shovel());
});
R.method(G.inside_present_underwater_sea_of_storms_cave, "connect_one_way_entrance", G.sea_of_storms_present, function () {
return R.r1(G.ooa_can_travel_underwater());
});
R.method(G.crescent_past_waters, "connect_one_way_entrance", G.outside_hero_trials_cave, function () {
return R.r1(G.Has("Tokay Eyeball"));
});
R.method(G.outside_hero_trials_cave, "connect_one_way_entrance", G.crescent_past_waters, function () {
return R.r1(G.All((G.ooa_ER_inside_lock_fully_blocked() === false), G.Any(G.ooa_ER_inside_lock_fully_open(), G.All(G.Has("Tokay Eyeball"), G.ooa_can_swim_deepwater(false)))));
});
R.method(G.inside_hero_trials_cave, "connect_two_ways_entrance", G.inside_underwater_hero_trials_cave, function () {
return R.r1(G.All(G.ooa_can_break_pot(), G.ooa_can_dive(), G.ooa_has_explosives(), G.ooa_can_jump_1_wide_pit(false), G.ooa_can_kill_normal_enemy(), G.Any(G.ooa_has_cane(), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_can_kill_normal_enemy(false), G.ooa_can_push_enemy(), G.ooa_has_boomerang(), G.ooa_has_switch_hook(), G.ooa_can_use_pegasus_seeds_for_stun())))));
});
R.method(G.outside_underwater_hero_trials_cave, "connect_two_ways_entrance", G.outside_d8, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.outside_d8, "connect_one_way_entrance", G.sea_of_no_return, function () {
return R.r1(G.ooa_has_glove());
});
R.method(G.crescent_past_waters, "connect_one_way_entrance", G.crescent_past_spot, function () {
return R.r1(G.All(G.ooa_has_shovel()));
});
R.method(G.symmetry_past, "connect_one_way_entrance", G.talus_lake_past_spot, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.ooa_has_bracelet()));
});
R.method(G.outside_restoration_wall_base_cave, "connect_one_way_entrance", G.talus_peak_past_spot, function () {
return R.r1(G.All(G.ooa_has_shovel(), G.ooa_has_bracelet()));
});
R.method(G.zora_village_past, "connect_one_way_entrance", G.zora_village_past_spot, function () {
return R.r1(G.All(G.ooa_can_break_bush(), G.ooa_can_dive()));
});
R.method(G.lynna_village, "connect_one_way_entrance", G.lynna_village_toilet_spot);
R.method(G.lynna_village, "connect_one_way_entrance", G.south_shore_past_spot, function () {
return R.r1(G.All(G.ooa_has_shovel(), G.ooa_can_jump_1_wide_pit(false), G.Any(G.ooa_can_swim(false), G.ooa_can_jump_2_wide_liquid())));
});
R.method(G.outside_past_goron_city_lower, "connect_one_way_entrance", G.ridge_west_base_spot, function () {
return R.r1(G.ooa_can_break_bush());
});
R.method(G.outside_treasure_hunting_goron_cave, "connect_one_way_entrance", G.ridge_upper_past_spot, function () {
return R.r1(G.All(G.ooa_has_shovel(), G.ooa_can_break_bush(false)));
});
R.method(G.yoll_graveyard, "connect_one_way_entrance", G.yoll_graveyard_spot);
R.method(G.talus_peaks, "connect_one_way_entrance", G.talus_peak_present_spot, function () {
return R.r1(G.All(G.ooa_can_break_bush(false), G.ooa_can_switch_past_and_present()));
});
R.method(G.deku_forest, "connect_one_way_entrance", G.fairies_woods_spot, function () {
return R.r1(G.All(G.ooa_can_break_bush(false), G.ooa_can_go_back_to_present()));
});
R.method(G.nuun_highlands_top, "connect_one_way_entrance", G.nuun_highlands_spot, function () {
return R.r1(G.ooa_has_shovel());
});
R.method(G.ridge_mid_present, "connect_one_way_entrance", G.ridge_mid_present_spot, function () {
return R.r1(G.ooa_has_bracelet());
});
R.method(G.lynna_city, "connect_one_way_entrance", G.crescent_present_islet_spot, function () {
return R.r1(G.All(G.ooa_can_break_bush(), G.ooa_can_swim_deepwater(true)));
});
R.method(G.crescent_present_east, "connect_one_way_entrance", G.crescent_present_vine_spot, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.ooa_can_open_portal()));
});
R.method(G.lynna_city, "connect_two_ways_entrance", G.outside_d11);
R.method(G.inside_vasus_shop, "connect_one_way_entrance", G.vasus_rupee_ring_gift, function () {
return R.r1(G.ooa_has_rupees_for_vasu());
});
R.method(G.inside_vasus_shop, "connect_one_way_entrance", G.vasus_slayers_ring_gift, function () {
return R.r1(G.ooa_can_kill_normal_enemy(true));
});
})();
// scripts/logic/generated/d0.lua
(function () {
R.method(G.inside_d0, "connect_one_way_entrance", G.d0_key_chest, function () {
return R.r1(G.Any(G.ooa_can_kill_normal_enemy(), G.All(G.ooa_option_medium_logic(), G.ooa_has_shovel())));
});
R.method(G.inside_d0, "connect_two_ways_entrance", G.d0_behind_the_door, function () {
return R.r1(G.ooa_has_small_keys(0, 1));
});
R.method(G.d0_behind_the_door, "connect_one_way_entrance", G.d0_basement);
R.method(G.d0_behind_the_door, "connect_one_way_entrance", G.maku_path_heartpiece, function () {
return R.r1(G.ooa_can_kill_normal_enemy());
});
R.method(G.d0_behind_the_door, "connect_two_ways_entrance", G.d0_exit, function () {
return R.r1(G.ooa_can_kill_normal_enemy());
});
})();
// scripts/logic/generated/d1.lua
(function () {
R.method(G.inside_d1, "connect_one_way_entrance", G.d1_east_terrace, function () {
return R.r1(G.ooa_can_kill_normal_enemy(true));
});
R.method(G.d1_east_terrace, "connect_one_way_entrance", G.d1_ghini_drop);
R.method(G.d1_east_terrace, "connect_one_way_entrance", G.d1_crossroad);
R.method(G.d1_east_terrace, "connect_one_way_entrance", G.d1_crystal_room, function () {
return R.r1(G.All(G.ooa_can_use_ember_seeds(false), G.ooa_can_break_crystal()));
});
R.method(G.inside_d1, "connect_one_way_entrance", G.d1_west_terrace, function () {
return R.r1(G.ooa_can_break_pot());
});
R.method(G.d1_west_terrace, "connect_one_way_entrance", G.d1_basement, function () {
return R.r1(G.ooa_can_use_ember_seeds(true));
});
R.method(G.inside_d1, "connect_one_way_entrance", G.d1_pot_chest, function () {
return R.r1(G.ooa_can_break_pot());
});
R.method(G.d1_ghini_drop, "connect_one_way_entrance", G.d1_wide_room, function () {
return R.r1(G.ooa_has_small_keys(1, 2));
});
R.method(G.d1_wide_room, "connect_one_way_entrance", G.d1_two_button_chest);
R.method(G.d1_wide_room, "connect_one_way_entrance", G.d1_one_button_chest);
R.method(G.d1_wide_room, "connect_one_way_entrance", G.d1_boss, function () {
return R.r1(G.All(G.ooa_has_boss_key(1), G.ooa_has_bracelet(), G.ooa_generic_boss_and_miniboss_kill()));
});
R.method(G.d1_wide_room, "connect_two_ways_entrance", G.d1_miniboss, function () {
return R.r1(G.All(G.ooa_can_break_bush(), G.ooa_generic_boss_and_miniboss_kill(), G.ooa_has_small_keys(1, 2)));
});
R.method(G.d1_west_terrace, "connect_one_way_entrance", G.d1_miniboss, function () {
return R.r1(G.ooa_has_small_keys(1, 2));
});
R.method(G.d1_miniboss, "connect_one_way_entrance", G.d1_basement, function () {
return R.r1(G.All(G.ooa_has_small_keys(1, 3), G.ooa_can_use_ember_seeds(true)));
});
})();
// scripts/logic/generated/d2.lua
(function () {
R.method(G.inside_d2, "connect_one_way_entrance", G.d2_bombed_terrace, function () {
return R.r1(G.All(G.ooa_can_kill_spiked_beetle(), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus())));
});
R.method(G.inside_d2, "connect_one_way_entrance", G.d2_moblin_drop, function () {
return R.r1(G.All(G.ooa_can_kill_spiked_beetle(), G.ooa_can_kill_normal_enemy()));
});
R.method(G.inside_d2, "connect_one_way_entrance", G.d2_miniboss, function () {
return R.r1(G.Any(G.All(G.ooa_has_small_keys(2, 2), G.ooa_can_kill_normal_enemy(true, true)), G.All(G.ooa_can_jump_2_wide_pit(false), G.ooa_can_kill_spiked_beetle())));
});
R.method(G.d2_miniboss, "connect_one_way_entrance", G.d2_bombed_terrace, function () {
return R.r1(G.All(G.ooa_can_jump_2_wide_pit(false), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus())));
});
R.method(G.d2_miniboss, "connect_one_way_entrance", G.d2_moblin_drop, function () {
return R.r1(G.All(G.ooa_can_jump_2_wide_pit(false), G.ooa_can_kill_normal_enemy()));
});
R.method(G.d2_miniboss, "connect_one_way_entrance", G.d2_basement, function () {
return R.r1(G.ooa_generic_boss_and_miniboss_kill());
});
R.method(G.d2_basement, "connect_one_way_entrance", G.d2_thwomp_tunnel);
R.method(G.d2_basement, "connect_one_way_entrance", G.d2_thwomp_shelf, function () {
return R.r1(G.Any(G.ooa_can_jump_1_wide_pit(false), G.All(G.ooa_option_hard_logic(), G.ooa_has_cane(), G.Any(G.ooa_has_bombchus(), G.ooa_has_bombs(), G.ooa_can_use_pegasus_seeds()))));
});
R.method(G.d2_basement, "connect_one_way_entrance", G.d2_basement_drop, function () {
return R.r1(G.ooa_has_feather());
});
R.method(G.d2_basement, "connect_one_way_entrance", G.d2_basement_chest, function () {
return R.r1(G.All(G.ooa_has_feather(), G.ooa_can_trigger_lever_from_minecart(), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()), G.ooa_can_kill_normal_enemy()));
});
R.method(G.d2_basement, "connect_one_way_entrance", G.d2_moblin_platform, function () {
return R.r1(G.All(G.ooa_has_feather(), G.ooa_has_small_keys(2, 3)));
});
R.method(G.d2_moblin_platform, "connect_one_way_entrance", G.d2_statue_puzzle, function () {
return R.r1(G.Any(G.ooa_has_bracelet(), G.ooa_has_cane(), G.All(G.ooa_option_hard_logic(), G.ooa_can_push_enemy(), G.ooa_has_switch_hook())));
});
R.method(G.inside_d2, "connect_one_way_entrance", G.d2_rope_room, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(true, true), G.ooa_has_small_keys(2, 4)));
});
R.method(G.inside_d2, "connect_one_way_entrance", G.d2_ladder_chest, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(true), G.ooa_has_small_keys(2, 4), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus())));
});
R.method(G.d2_statue_puzzle, "connect_one_way_entrance", G.d2_color_room, function () {
return R.r1(G.ooa_has_small_keys(2, 5));
});
R.method(G.d2_color_room, "connect_one_way_entrance", G.d2_boss, function () {
return R.r1(G.All(G.ooa_has_boss_key(2), G.Any(G.ooa_has_bombs(), G.ooa_option_hard_logic())));
});
})();
// scripts/logic/generated/d3.lua
(function () {
R.method(G.inside_d3, "connect_one_way_entrance", G.d3_pols_voice_chest, function () {
return R.r1(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()));
});
R.method(G.d3_six_blocs_drop, "connect_one_way_entrance", G.d3_pols_voice_chest, function () {
return R.r1(G.All(G.ooa_can_break_bush(), G.ooa_can_kill_pols_voice()));
});
R.method(G.inside_d3, "connect_one_way_entrance", G.d3_1F_spinner, function () {
return R.r1(G.Any(G.ooa_can_kill_moldorm(true), G.ooa_has_bracelet()));
});
R.method(G.d3_1F_spinner, "connect_one_way_entrance", G.d3_S_crystal);
R.method(G.d3_1F_spinner, "connect_one_way_entrance", G.d3_E_crystal, function () {
return R.r1(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()));
});
R.method(G.d3_E_crystal, "connect_one_way_entrance", G.d3_statue_drop, function () {
return R.r1(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()));
});
R.method(G.inside_d3, "connect_one_way_entrance", G.d3_pitfall, function () {
return R.r1(G.ooa_has_small_keys(3, 1));
});
R.method(G.d3_pitfall, "connect_one_way_entrance", G.d3_W_crystal, function () {
return R.r1(G.ooa_can_kill_pols_voice(true));
});
R.method(G.d3_pitfall, "connect_one_way_entrance", G.d3_N_crystal, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.ooa_has_boomerang(), G.All(G.ooa_option_hard_logic(), G.ooa_has_switch_hook())));
});
R.method(G.d3_pitfall, "connect_one_way_entrance", G.d3_armos_drop, function () {
return R.r1(G.ooa_can_kill_armos());
});
R.method(G.d3_W_crystal, "connect_one_way_entrance", G.d3_six_blocs_drop, function () {
return R.r1(G.All(G.Any(G.ooa_has_bombchus(), G.ooa_has_bombs(), G.All(G.ooa_has_scent_seeds(), G.ooa_has_seedshooter()), G.ooa_has_switch_hook(), G.All(G.ooa_has_cane(), G.ooa_has_bracelet(), G.ooa_option_medium_logic())), G.Any(G.ooa_has_bombchus(), G.ooa_has_bombs(), G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.Any(G.ooa_has_switch_hook(), G.ooa_has_boomerang())))));
});
R.method(G.d3_six_blocs_drop, "connect_one_way_entrance", G.d3_conveyor_belt_room, function () {
return R.r1(G.ooa_can_kill_armos());
});
R.method(G.d3_pitfall, "connect_one_way_entrance", G.d3_B1F_spinner, function () {
return R.r1(G.All(G.Has("_d3_S_crystal"), G.Has("_d3_E_crystal"), G.Has("_d3_N_crystal"), G.Has("_d3_W_crystal")));
});
R.method(G.d3_B1F_spinner, "connect_one_way_entrance", G.d3_crossroad);
R.method(G.d3_B1F_spinner, "connect_one_way_entrance", G.d3_torch_chest, function () {
return R.r1(G.All(G.ooa_can_use_ember_seeds(true), G.ooa_has_seedshooter()));
});
R.method(G.d3_pitfall, "connect_two_ways_entrance", G.d3_crossing_bridge_room_1, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.ooa_can_jump_3_wide_pit(false), G.All(G.ooa_option_medium_logic(), G.ooa_can_toss_ring()), G.All(G.ooa_option_hard_logic(), G.ooa_has_boomerang())));
});
R.method(G.d3_crossing_bridge_room_1, "connect_two_ways_entrance", G.d3_between_two_bridge_room, function () {
return R.r1(G.ooa_has_small_keys(3, 4));
});
R.method(G.d3_between_two_bridge_room, "connect_two_ways_entrance", G.d3_crossing_bridge_room_2, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.ooa_can_jump_4_wide_pit(false), G.All(G.ooa_can_jump_3_wide_pit(false), G.ooa_has_sword(), G.ooa_option_medium_logic()), G.All(G.ooa_option_hard_logic(), G.ooa_has_feather(), G.Any(G.ooa_has_sword(), G.All(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()), G.Any(G.ooa_can_use_ember_seeds(true), G.ooa_can_use_scent_seeds_offensively()))), G.Any(G.ooa_can_jump_3_wide_pit(false), G.ooa_has_switch_hook(), G.All(G.ooa_has_bracelet(), G.ooa_has_small_keys(3, 4))))));
});
R.method(G.d3_crossing_bridge_room_1, "connect_one_way_entrance", G.d3_bridge_chest);
R.method(G.d3_post_subterror, "connect_two_ways_entrance", G.d3_between_two_bridge_room, function () {
return R.r1(G.All(G.ooa_can_jump_3_wide_pit(false)));
});
R.method(G.d3_B1F_spinner, "connect_one_way_entrance", G.d3_miniboss, function () {
return R.r1(G.All(G.ooa_generic_boss_and_miniboss_kill(), G.ooa_has_shovel()));
});
R.method(G.d3_miniboss, "connect_one_way_entrance", G.d3_B1F_east, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_has_sword())));
});
R.method(G.d3_crossing_bridge_room_2, "connect_one_way_entrance", G.d3_post_subterror);
R.method(G.d3_B1F_spinner, "connect_one_way_entrance", G.d3_post_subterror, function () {
return R.r1(G.All(G.ooa_generic_boss_and_miniboss_kill(), G.ooa_has_shovel()));
});
R.method(G.d3_post_subterror, "connect_one_way_entrance", G.d3_moldorm_drop, function () {
return R.r1(G.ooa_can_kill_moldorm(true));
});
R.method(G.d3_crossing_bridge_room_2, "connect_one_way_entrance", G.d3_boss, function () {
return R.r1(G.All(G.ooa_has_boss_key(3), G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_can_use_seeds())), G.Any(G.ooa_has_ember_seeds(), G.ooa_has_scent_seeds())));
});
R.method(G.inside_d3, "connect_one_way_entrance", G.d3_bush_beetle_room, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(true), G.ooa_has_small_keys(3, 3)));
});
R.method(G.d3_bush_beetle_room, "connect_one_way_entrance", G.d3_mimic_room, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(false), G.ooa_has_small_keys(3, 4)));
});
})();
// scripts/logic/generated/d4.lua
(function () {
R.method(G.inside_d4, "connect_one_way_entrance", G.d4_first_chest, function () {
return R.r1(G.All(G.Any(G.ooa_can_kill_stalfos(), G.ooa_can_push_enemy()), G.Any(G.ooa_has_switch_hook(), G.ooa_can_jump_1_wide_liquid(false))));
});
R.method(G.d4_first_chest, "connect_one_way_entrance", G.d4_cube_chest, function () {
return R.r1(G.ooa_has_feather());
});
R.method(G.inside_d4, "connect_one_way_entrance", G.d4_minecart_A, function () {
return R.r1(G.All(G.ooa_has_small_keys(4, 1), G.ooa_can_jump_1_wide_liquid(false)));
});
R.method(G.d4_minecart_A, "connect_one_way_entrance", G.d4_first_crystal_switch, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_has_boomerang())));
});
R.method(G.d4_minecart_A, "connect_one_way_entrance", G.d4_minecart_chest, function () {
return R.r1(G.Any(G.ooa_can_trigger_lever(), G.All(G.ooa_option_hard_logic(), G.ooa_has_bracelet())));
});
R.method(G.d4_minecart_A, "connect_one_way_entrance", G.d4_minecart_B, function () {
return R.r1(G.All(G.ooa_can_trigger_lever_from_minecart(), G.ooa_has_bracelet(), G.ooa_can_kill_stalfos(), G.ooa_has_small_keys(4, 2)));
});
R.method(G.d4_minecart_B, "connect_one_way_entrance", G.d4_second_crystal_switch, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_has_boomerang())));
});
R.method(G.d4_minecart_B, "connect_one_way_entrance", G.d4_minecart_C, function () {
return R.r1(G.ooa_has_small_keys(4, 3));
});
R.method(G.d4_minecart_C, "connect_one_way_entrance", G.d4_color_tile_drop, function () {
return R.r1(G.Any(G.ooa_can_kill_normal_using_seedshooter(), G.All(G.ooa_option_medium_logic(), G.ooa_has_sword())));
});
R.method(G.d4_color_tile_drop, "connect_one_way_entrance", G.d4_minecart_D, function () {
return R.r1(G.ooa_has_small_keys(4, 4));
});
R.method(G.d4_minecart_D, "connect_one_way_entrance", G.d4_miniboss, function () {
return R.r1(G.ooa_generic_boss_and_miniboss_kill());
});
R.method(G.d4_miniboss, "connect_one_way_entrance", G.d4_small_floor_puzzle, function () {
return R.r1(G.ooa_has_bombs());
});
R.method(G.d4_minecart_D, "connect_one_way_entrance", G.d4_large_floor_puzzle, function () {
return R.r1(G.All(G.ooa_can_jump_1_wide_liquid(false), G.ooa_has_switch_hook()));
});
R.method(G.d4_miniboss, "connect_one_way_entrance", G.d4_large_floor_puzzle, function () {
return R.r1(G.All(G.ooa_option_hard_logic(), G.ooa_can_jump_3_wide_liquid(), G.ooa_has_cane(), G.ooa_has_noble_sword()));
});
R.method(G.d4_large_floor_puzzle, "connect_one_way_entrance", G.d4_boss, function () {
return R.r1(G.All(G.ooa_has_boss_key(4), G.ooa_has_switch_hook(), G.Any(G.ooa_has_sword(), G.ooa_can_punch(), G.ooa_has_boomerang())));
});
R.method(G.d4_large_floor_puzzle, "connect_one_way_entrance", G.d4_lava_pot_chest, function () {
return R.r1(G.All(G.ooa_has_small_keys(4, 5), G.ooa_has_bracelet(), G.ooa_has_switch_hook()));
});
})();
// scripts/logic/generated/d5.lua
(function () {
R.method(G.inside_d5, "connect_one_way_entrance", G.d5_switch_A, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(), G.Any(G.ooa_can_trigger_switch(), G.All(G.ooa_option_hard_logic(), G.ooa_has_bracelet()))));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_blue_peg_chest);
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_dark_room, function () {
return R.r1(G.All(G.ooa_can_trigger_switch(), G.Any(G.ooa_has_cane(), G.ooa_has_switch_hook(), G.All(G.ooa_option_medium_logic(), G.Any(G.ooa_can_kill_normal_enemy(false), G.ooa_can_push_enemy(), G.ooa_has_boomerang(), G.ooa_can_use_pegasus_seeds_for_stun())))));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_like_like_chest, function () {
return R.r1(G.Any(G.ooa_can_trigger_far_switch(), G.All(G.ooa_option_hard_logic(), G.ooa_has_bracelet()), G.All(G.ooa_option_hard_logic(), G.ooa_has_feather(), G.Any(G.ooa_can_use_ember_seeds(false), G.ooa_can_use_scent_seeds_for_smell(), G.ooa_can_use_mystery_seeds()))));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_eyes_chest, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_medium_logic(), G.ooa_can_use_pegasus_seeds(), G.ooa_has_feather(), G.ooa_can_use_mystery_seeds(), G.ooa_can_toss_ring())));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_two_statue_puzzle, function () {
return R.r1(G.All(G.ooa_can_break_pot(), G.ooa_has_cane(), G.ooa_has_feather(), G.Any(G.ooa_has_seedshooter(), G.ooa_has_boomerang(), G.All(G.ooa_option_medium_logic(), G.ooa_can_jump_2_wide_pit(false), G.ooa_has_sword(false)), G.All(G.ooa_option_hard_logic(), G.ooa_can_jump_2_wide_pit(false), G.Any(G.ooa_can_use_ember_seeds(false), G.ooa_can_use_scent_seeds_for_smell(), G.ooa_can_use_mystery_seeds())))));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_boss, function () {
return R.r1(G.All(G.ooa_has_boss_key(5), G.ooa_has_cane(), G.ooa_has_sword()));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_miniboss, function () {
return R.r1(G.All(G.ooa_can_jump_2_wide_pit(false), G.ooa_has_bracelet(), G.ooa_has_small_keys(5, 2)));
});
R.method(G.d5_miniboss, "connect_one_way_entrance", G.d5_crossroads, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(false), G.Any(G.ooa_has_cane(), G.All(G.ooa_option_hard_logic(), G.ooa_can_jump_3_wide_pit(false)), G.All(G.ooa_option_hard_logic(), G.ooa_has_sword(), G.ooa_has_switch_hook()))));
});
R.method(G.d5_crossroads, "connect_one_way_entrance", G.d5_diamond_chest, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_three_statue_puzzle, function () {
return R.r1(G.All(G.ooa_has_cane(), G.ooa_has_small_keys(5, 5)));
});
R.method(G.d5_switch_A, "connect_one_way_entrance", G.d5_six_statue_puzzle, function () {
return R.r1(G.All(G.ooa_has_ember_seeds(), G.ooa_has_seedshooter(), G.ooa_has_small_keys(5, 5), G.ooa_can_jump_1_wide_pit(false)));
});
R.method(G.d5_crossroads, "connect_one_way_entrance", G.d5_red_peg_chest, function () {
return R.r1(G.All(G.ooa_can_trigger_far_switch(), G.ooa_has_small_keys(5, 5)));
});
R.method(G.d5_red_peg_chest, "connect_one_way_entrance", G.d5_owl_puzzle, function () {
return R.r1(G.Any(G.ooa_option_medium_logic(), G.ooa_has_cane()));
});
})();
// scripts/logic/generated/d6.lua
(function () {
R.method(G.inside_d6_past, "connect_one_way_entrance", G.d6_wall_A_bombed, function () {
return R.r1(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()));
});
R.method(G.d6_wall_A_bombed, "connect_one_way_entrance", G.d6_past_wizzrobe, function () {
return R.r1(G.ooa_can_kill_wizzrobes());
});
R.method(G.d6_wall_A_bombed, "connect_one_way_entrance", G.d6_past_pool_chest, function () {
return R.r1(G.All(G.ooa_can_use_ember_seeds(true), G.ooa_can_swim(false)));
});
R.method(G.d6_wall_A_bombed, "connect_one_way_entrance", G.d6_canal_expanded, function () {
return R.r1(G.All(G.ooa_can_use_ember_seeds(false), G.ooa_has_seedshooter()));
});
R.method(G.d6_canal_expanded, "connect_one_way_entrance", G.d6_past_rope_chest, function () {
return R.r1(G.All(G.ooa_can_dive(), G.ooa_can_kill_underwater(true)));
});
R.method(G.inside_d6_past, "connect_one_way_entrance", G.d6_past_color_room, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(true), G.Any(G.ooa_has_feather(), G.All(G.ooa_option_medium_logic(), G.ooa_can_use_mystery_seeds()))));
});
R.method(G.inside_d6_past, "connect_one_way_entrance", G.d6_past_stalfos_chest, function () {
return R.r1(G.All(G.ooa_can_use_ember_seeds(false), G.Any(G.ooa_option_hard_logic(), G.ooa_can_use_scent_seeds_for_smell(), G.All(G.ooa_can_jump_1_wide_pit(false), G.ooa_can_kill_stalfos()))));
});
R.method(G.inside_d6_past, "connect_one_way_entrance", G.d6_wall_B_bombed, function () {
return R.r1(G.All(G.ooa_has_cane(), G.ooa_has_bracelet(), G.ooa_can_jump_1_wide_pit(false), G.ooa_has_small_keys(9, 1), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus())));
});
R.method(G.d6_wall_B_bombed, "connect_one_way_entrance", G.d6_past_spear_chest, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.d6_wall_B_bombed, "connect_one_way_entrance", G.d6_past_diamond_chest, function () {
return R.r1(G.All(G.ooa_can_dive(), G.ooa_has_switch_hook()));
});
R.method(G.d6_wall_B_bombed, "connect_one_way_entrance", G.d6_boss, function () {
return R.r1(G.All(G.ooa_has_boss_key(9), G.ooa_can_dive(), G.ooa_has_small_keys(9, 3), G.ooa_has_seedshooter(), G.Any(G.ooa_has_sword(), G.All(G.ooa_has_seedshooter(), G.Any(G.ooa_has_scent_seeds(), G.ooa_has_ember_seeds())), G.ooa_can_punch())));
});
R.method(G.inside_d6_present, "connect_one_way_entrance", G.d6_present_diamond_chest, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.inside_d6_present, "connect_one_way_entrance", G.d6_present_orb_room, function () {
return R.r1(G.Any(G.ooa_can_swim(false), G.ooa_can_jump_3_wide_liquid(), G.ooa_has_switch_hook()));
});
R.method(G.d6_present_orb_room, "connect_one_way_entrance", G.d6_present_rope_chest, function () {
return R.r1(G.All(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_can_jump_2_wide_pit(false), G.ooa_has_sword()), G.ooa_can_jump_3_wide_pit(false)), G.Any(G.ooa_can_use_scent_seeds_for_smell(), G.All(G.ooa_has_bombchus(), G.ooa_option_hard_logic()))));
});
R.method(G.d6_present_orb_room, "connect_one_way_entrance", G.d6_present_handmaster_room, function () {
return R.r1(G.Any(G.ooa_has_seedshooter(), G.All(G.ooa_option_hard_logic(), G.ooa_can_jump_2_wide_pit(false), G.ooa_has_sword()), G.ooa_can_jump_4_wide_pit(false)));
});
R.method(G.d6_present_handmaster_room, "connect_one_way_entrance", G.d6_present_cube_chest, function () {
return R.r1(G.All(G.ooa_has_switch_hook(), G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus(2)), G.Any(G.ooa_option_hard_logic(), G.ooa_can_jump_1_wide_pit(false))));
});
R.method(G.d6_present_handmaster_room, "connect_one_way_entrance", G.d6_present_spinner_chest, function () {
return R.r1(G.All(G.Has("_d6_wall_B_bombed"), G.Any(G.ooa_has_switch_hook(), G.ooa_can_jump_1_wide_pit(false))));
});
R.method(G.inside_d6_present, "connect_one_way_entrance", G.d6_present_beamos_chest, function () {
return R.r1(G.All(G.Has("_d6_canal_expanded"), G.ooa_has_feather(), G.Any(G.ooa_can_swim(false), G.All(G.ooa_has_small_keys(6, 3), G.ooa_has_switch_hook()))));
});
R.method(G.d6_present_beamos_chest, "connect_one_way_entrance", G.d6_present_rng_chest, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.ooa_can_kill_normal_enemy(true), G.ooa_has_small_keys(6, 3)));
});
R.method(G.inside_d6_present, "connect_one_way_entrance", G.d6_present_channel_chest, function () {
return R.r1(G.All(G.Has("_d6_canal_expanded"), G.ooa_has_switch_hook(), G.ooa_has_small_keys(6, 3)));
});
R.method(G.d6_present_spinner_chest, "connect_one_way_entrance", G.d6_miniboss, function () {
return R.r1(G.All(G.Any(G.ooa_has_sword(), G.Has("Expert's Ring"), G.ooa_option_medium_logic()), G.ooa_has_small_keys(6, 3), G.ooa_has_switch_hook()));
});
R.method(G.d6_miniboss, "connect_one_way_entrance", G.d6_present_vire_chest, function () {
return R.r1(G.ooa_has_bombs());
});
})();
// scripts/logic/generated/d7.lua
(function () {
R.method(G.inside_d7, "connect_one_way_entrance", G.enter_d7_with_suit, function () {
return R.r1(G.ooa_can_dive());
});
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_spike_chest);
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_crab_chest, function () {
return R.r1(G.Any(G.ooa_can_kill_underwater(), G.All(G.Has("_d7_drain"), G.ooa_can_kill_normal_enemy())));
});
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_diamond_puzzle, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_flower_room, function () {
return R.r1(G.All(G.ooa_has_long_hook(), G.ooa_has_feather()));
});
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_stairway_chest, function () {
return R.r1(G.Any(G.ooa_has_long_hook(), G.All(G.Has("_d7_drain"), G.ooa_has_cane(), G.ooa_has_switch_hook())));
});
R.method(G.d7_stairway_chest, "connect_one_way_entrance", G.d7_right_wing, function () {
return R.r1(G.ooa_can_kill_moldorm());
});
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_drain, function () {
return R.r1(G.Any(G.ooa_has_small_keys(7, 3)));
});
R.method(G.d7_drain, "connect_one_way_entrance", G.d7_boxed_chest);
R.method(G.d7_drain, "connect_one_way_entrance", G.d7_cane_and_diamond_puzzle, function () {
return R.r1(G.All(G.ooa_has_long_hook(), G.ooa_has_cane()));
});
R.method(G.enter_d7_with_suit, "connect_one_way_entrance", G.d7_flood, function () {
return R.r1(G.All(G.ooa_has_long_hook(), G.ooa_has_small_keys(7, 4)));
});
R.method(G.d7_flood, "connect_one_way_entrance", G.d7_terrace);
R.method(G.d7_flood, "connect_one_way_entrance", G.d7_left_wing);
R.method(G.d7_flood, "connect_one_way_entrance", G.d7_boss, function () {
return R.r1(G.ooa_has_boss_key(7));
});
R.method(G.d7_flood, "connect_one_way_entrance", G.d7_hallway_chest, function () {
return R.r1(G.ooa_has_small_keys(7, 5));
});
R.method(G.d7_stairway_chest, "connect_one_way_entrance", G.d7_miniboss, function () {
return R.r1(G.All(G.ooa_has_feather(), G.ooa_has_small_keys(7, 6), G.Any(G.ooa_has_sword(), G.ooa_has_boomerang(), G.All(G.ooa_has_seedshooter(), G.ooa_has_scent_seeds()))));
});
R.method(G.d7_miniboss, "connect_one_way_entrance", G.d7_miniboss_chest, function () {
return R.r1(G.ooa_has_small_keys(7, 7));
});
R.method(G.d7_flood, "connect_one_way_entrance", G.d7_post_hallway_chest, function () {
return R.r1(G.ooa_has_small_keys(7, 7));
});
R.method(G.d7_drain, "connect_one_way_entrance", G.d7_island_chest, function () {
return R.r1(G.All(G.ooa_has_small_keys(7, 7), G.ooa_has_switch_hook()));
});
})();
// scripts/logic/generated/d8.lua
(function () {
R.method(G.inside_d8, "connect_one_way_entrance", G.d8_1f_single_chest, function () {
return R.r1(G.All(G.Any(G.ooa_has_bombs(), G.ooa_has_bombchus()), G.Any(G.ooa_can_kill_normal_enemy(true), G.ooa_has_boomerang(), G.ooa_can_use_pegasus_seeds_for_stun())));
});
R.method(G.d8_1f_single_chest, "connect_one_way_entrance", G.d8_nw_chest, function () {
return R.r1(G.All(G.ooa_has_small_keys(8, 1), G.ooa_has_switch_hook(), G.ooa_has_cane(), G.ooa_can_use_ember_seeds(true), G.ooa_has_seedshooter()));
});
R.method(G.d8_nw_chest, "connect_one_way_entrance", G.d8_ghini_chest, function () {
return R.r1(G.ooa_can_kill_normal_enemy());
});
R.method(G.d8_ghini_chest, "connect_one_way_entrance", G.d8_blue_peg_chest, function () {
return R.r1(G.ooa_has_small_keys(8, 2));
});
R.method(G.d8_blue_peg_chest, "connect_one_way_entrance", G.d8_blade_trap, function () {
return R.r1(G.Any(G.All(G.ooa_has_feather(), G.ooa_can_use_pegasus_seeds()), G.All(G.Any(G.ooa_has_feather(), G.ooa_can_use_pegasus_seeds()), G.ooa_option_medium_logic()), G.ooa_option_hard_logic()));
});
R.method(G.d8_blue_peg_chest, "connect_one_way_entrance", G.d8_sarcophagus_chest, function () {
return R.r1(G.ooa_has_glove());
});
R.method(G.d8_blue_peg_chest, "connect_one_way_entrance", G.d8_stalfos, function () {
return R.r1(G.ooa_can_kill_stalfos());
});
R.method(G.d8_blue_peg_chest, "connect_one_way_entrance", G.d8_miniboss, function () {
return R.r1(G.All(G.ooa_has_feather(), G.ooa_has_sword(), G.ooa_has_small_keys(8, 4)));
});
R.method(G.d8_miniboss, "connect_one_way_entrance", G.d8_maze_chest, function () {
return R.r1(G.ooa_has_feather());
});
R.method(G.d8_maze_chest, "connect_one_way_entrance", G.d8_nw_slate_chest);
R.method(G.d8_maze_chest, "connect_one_way_entrance", G.d8_ne_slate_chest, function () {
return R.r1(G.All(G.ooa_has_feather(), G.ooa_can_swim(false), G.ooa_can_use_ember_seeds(false)));
});
R.method(G.d8_maze_chest, "connect_one_way_entrance", G.d8_b3f_single_chest, function () {
return R.r1(G.ooa_has_glove());
});
R.method(G.d8_b3f_single_chest, "connect_one_way_entrance", G.d8_tile_room, function () {
return R.r1(G.ooa_has_feather());
});
R.method(G.d8_tile_room, "connect_one_way_entrance", G.d8_se_slate_chest);
R.method(G.d8_tile_room, "connect_one_way_entrance", G.d8_boss, function () {
return R.r1(G.All(G.ooa_has_enough_slates(), G.ooa_has_boss_key(8), G.ooa_has_glove(), G.ooa_has_sword()));
});
R.method(G.d8_blue_peg_chest, "connect_one_way_entrance", G.d8_floor_puzzle, function () {
return R.r1(G.ooa_has_small_keys(8, 5));
});
R.method(G.d8_maze_chest, "connect_one_way_entrance", G.d8_sw_slate_chest, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.ooa_has_small_keys(8, 5)));
});
})();
// scripts/logic/generated/d11.lua
(function () {
R.method(G.inside_d11, "connect_one_way_entrance", G.d11_entrance, function () {
return R.r1(G.All(G.ooa_can_break_pot(), G.ooa_can_use_ember_seeds(true)));
});
R.method(G.d11_entrance, "connect_one_way_entrance", G.d11_pots_puzzle_1, function () {
return R.r1(G.All(G.ooa_has_bracelet(), G.ooa_has_cane()));
});
R.method(G.d11_entrance, "connect_one_way_entrance", G.d11_statue_1_puzzle, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 1), G.ooa_can_jump_2_wide_pit(false), G.Any(G.ooa_has_bombchus(), G.All(G.ooa_has_bombs(), G.ooa_can_break_pot()))));
});
R.method(G.d11_entrance, "connect_one_way_entrance", G.d11_bridge_puzzle_1, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 2), G.ooa_can_jump_2_wide_pit(false), G.ooa_can_use_pegasus_seeds(), G.ooa_has_seedshooter()));
});
R.method(G.d11_entrance, "connect_one_way_entrance", G.d11_shoot_eyes, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 3), G.ooa_can_jump_2_wide_pit(false), G.ooa_has_seedshooter(), G.ooa_has_satchel(), G.Any(G.ooa_can_use_ember_seeds(false), G.ooa_can_use_scent_seeds_for_smell())));
});
R.method(G.d11_shoot_eyes, "connect_one_way_entrance", G.d11_statue_2_puzzle, function () {
return R.r1(G.ooa_can_kill_normal_enemy());
});
R.method(G.d11_statue_2_puzzle, "connect_one_way_entrance", G.d11_pots_puzzle_2, function () {
return R.r1(G.All(G.ooa_has_switch_hook(), G.ooa_has_small_keys(11, 4), G.ooa_has_bracelet()));
});
R.method(G.d11_statue_2_puzzle, "connect_one_way_entrance", G.d11_statue_3_puzzle, function () {
return R.r1(G.ooa_has_switch_hook());
});
R.method(G.d11_statue_2_puzzle, "connect_one_way_entrance", G.d11_bridge_puzzle_2, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 5), G.ooa_has_cane(), G.ooa_can_use_pegasus_seeds()));
});
R.method(G.d11_statue_2_puzzle, "connect_one_way_entrance", G.d11_color_room, function () {
return R.r1(G.ooa_has_cane());
});
R.method(G.d11_statue_2_puzzle, "connect_one_way_entrance", G.d11_water_puzzle_1f, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 6), G.ooa_can_dive(), G.ooa_can_trigger_switch()));
});
R.method(G.d11_water_puzzle_1f, "connect_one_way_entrance", G.d11_water_puzzle_b1f, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 7), G.ooa_has_switch_hook()));
});
R.method(G.d11_water_puzzle_b1f, "connect_one_way_entrance", G.d11_basement, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 8), G.ooa_has_bracelet(), G.ooa_has_bombs(), G.ooa_has_cane()));
});
R.method(G.d11_water_puzzle_b1f, "connect_one_way_entrance", G.d11_minecart_room, function () {
return R.r1(G.All(G.ooa_has_small_keys(11, 8), G.ooa_has_bracelet(), G.ooa_has_bombs()));
});
R.method(G.d11_minecart_room, "connect_one_way_entrance", G.d11_reward, function () {
return R.r1(G.All(G.ooa_can_kill_normal_enemy(), G.ooa_has_long_hook(), G.ooa_can_use_pegasus_seeds()));
});
})();
// scripts/logic/generated/entrances.lua
(function () {
R.method(G.outside_nayrus_house, "connect_two_ways", G.inside_nayrus_house);
R.method(G.outside_lower_tingle_cave, "connect_two_ways", G.inside_lower_tingle_cave);
R.method(G.outside_upper_tingle_stairs, "connect_two_ways", G.inside_upper_tingle_stairs);
R.method(G.outside_vasus_shop, "connect_two_ways", G.inside_vasus_shop);
R.method(G.outside_lynna_city_shop, "connect_two_ways", G.inside_lynna_city_shop);
R.method(G.outside_hidden_entrance_shop, "connect_two_ways", G.inside_hidden_entrance_shop);
R.method(G.outside_mayors_house, "connect_two_ways", G.inside_mayors_house);
R.method(G.outside_mamamu_yan_house, "connect_two_ways", G.inside_mamamu_yan_house);
R.method(G.outside_black_tower_ruins, "connect_two_ways", G.inside_black_tower_ruins);
R.method(G.outside_left_bippin_blossom_door, "connect_two_ways", G.inside_left_bippin_blossom_door);
R.method(G.outside_right_bippin_blossom_door, "connect_two_ways", G.inside_right_bippin_blossom_door);
R.method(G.outside_happy_mask_shop, "connect_two_ways", G.inside_happy_mask_shop);
R.method(G.outside_cheval_grave, "connect_two_ways", G.inside_cheval_grave);
R.method(G.outside_syrup_hut, "connect_two_ways", G.inside_syrup_hut);
R.method(G.outside_grave_under_the_tree, "connect_two_ways", G.inside_grave_under_the_tree);
R.method(G.outside_present_goron_city_lower, "connect_two_ways", G.inside_present_goron_city_lower);
R.method(G.outside_present_goron_city_upper, "connect_two_ways", G.inside_present_goron_city_upper);
R.method(G.outside_present_goron_city_stairs, "connect_two_ways", G.inside_present_goron_city_stairs);
R.method(G.outside_moblin_keep_sewer_exit, "connect_two_ways", G.inside_moblin_keep_sewer_exit);
R.method(G.outside_cave_behind_moblin_keep_front, "connect_two_ways", G.inside_cave_behind_moblin_keep_front);
R.method(G.outside_cave_behind_moblin_keep_back, "connect_two_ways", G.inside_cave_behind_moblin_keep_back);
R.method(G.outside_crown_ledge_to_upper_ridge_cave_front, "connect_two_ways", G.inside_crown_ledge_to_upper_ridge_cave_front);
R.method(G.outside_crown_ledge_to_upper_ridge_cave_back, "connect_two_ways", G.inside_crown_ledge_to_upper_ridge_cave_back);
R.method(G.outside_present_east_ridge_upper_to_lower_cave_top, "connect_two_ways", G.inside_present_east_ridge_upper_to_lower_cave_top);
R.method(G.outside_present_east_ridge_upper_to_lower_cave_base, "connect_two_ways", G.inside_present_east_ridge_upper_to_lower_cave_base);
R.method(G.outside_upper_ridge_present_northeast_cave_left, "connect_two_ways", G.inside_upper_ridge_present_northeast_cave_left);
R.method(G.outside_upper_ridge_present_northeast_cave_right, "connect_two_ways", G.inside_upper_ridge_present_northeast_cave_right);
R.method(G.outside_present_goron_dance_hall_lower, "connect_two_ways", G.inside_present_goron_dance_hall_lower);
R.method(G.outside_present_goron_dance_hall_middle, "connect_two_ways", G.inside_present_goron_dance_hall_middle);
R.method(G.outside_present_mermaid_cave_front_porch, "connect_two_ways", G.inside_present_mermaid_cave_front_porch);
R.method(G.outside_target_carts, "connect_two_ways", G.inside_target_carts);
R.method(G.outside_present_underwater_sea_of_storms_cave, "connect_two_ways", G.inside_present_underwater_sea_of_storms_cave);
R.method(G.outside_present_underwater_zora_duplex_left, "connect_two_ways", G.inside_present_underwater_zora_duplex_left);
R.method(G.outside_present_underwater_zora_duplex_right, "connect_two_ways", G.inside_present_underwater_zora_duplex_right);
R.method(G.outside_present_zora_palace, "connect_two_ways", G.inside_present_zora_palace);
R.method(G.outside_zora_crypt_cave, "connect_two_ways", G.inside_zora_crypt_cave);
R.method(G.outside_present_library, "connect_two_ways", G.inside_present_library);
R.method(G.outside_wild_tokay_museum, "connect_two_ways", G.inside_wild_tokay_museum);
R.method(G.outside_tokay_chef_house, "connect_two_ways", G.inside_tokay_chef_house);
R.method(G.outside_underwater_maze_cave, "connect_two_ways", G.inside_underwater_maze_cave);
R.method(G.outside_town_shooting_gallery, "connect_two_ways", G.inside_town_shooting_gallery);
R.method(G.outside_advance_shop, "connect_two_ways", G.inside_advance_shop);
R.method(G.outside_postman_house, "connect_two_ways", G.inside_postman_house);
R.method(G.outside_sad_boi_house, "connect_two_ways", G.inside_sad_boi_house);
R.method(G.outside_gasha_farmer_house, "connect_two_ways", G.inside_gasha_farmer_house);
R.method(G.outside_toilet_hand_house, "connect_two_ways", G.inside_toilet_hand_house);
R.method(G.outside_rafton_house_left, "connect_two_ways", G.inside_rafton_house_left);
R.method(G.outside_rafton_house_right, "connect_two_ways", G.inside_rafton_house_right);
R.method(G.outside_deku_forest_heart_cave_stairs, "connect_two_ways", G.inside_deku_forest_heart_cave_stairs);
R.method(G.outside_deku_forest_push_block_cave_stairs, "connect_two_ways", G.inside_deku_forest_push_block_cave_stairs);
R.method(G.outside_deku_forest_heart_cave_bush_stairs, "connect_two_ways", G.inside_deku_forest_heart_cave_bush_stairs);
R.method(G.outside_mystery_seed_cave_front_stairs, "connect_two_ways", G.inside_mystery_seed_cave_front_stairs);
R.method(G.outside_mystery_seed_cave_back_left_stairs, "connect_two_ways", G.inside_mystery_seed_cave_back_left_stairs);
R.method(G.outside_mystery_seed_cave_back_right_stairs, "connect_two_ways", G.inside_mystery_seed_cave_back_right_stairs);
R.method(G.outside_past_top_left_symmetry_house, "connect_two_ways", G.inside_past_top_left_symmetry_house);
R.method(G.outside_past_top_right_symmetry_house, "connect_two_ways", G.inside_past_top_right_symmetry_house);
R.method(G.outside_symmetry_town_hall, "connect_two_ways", G.inside_symmetry_town_hall);
R.method(G.outside_tokkey_dive_spot, "connect_two_ways", G.inside_tokkey_dive_spot);
R.method(G.outside_talus_waterfall_cave_front, "connect_two_ways", G.inside_talus_waterfall_cave_front);
R.method(G.outside_talus_waterfall_cave_left, "connect_two_ways", G.inside_talus_waterfall_cave_left);
R.method(G.outside_talus_waterfall_cave_right, "connect_two_ways", G.inside_talus_waterfall_cave_right);
R.method(G.outside_patch_cave, "connect_two_ways", G.inside_patch_cave);
R.method(G.outside_restoration_wall_base_cave, "connect_two_ways", G.inside_restoration_wall_base_cave);
R.method(G.outside_palace_front_door, "connect_two_ways", G.inside_palace_front_door);
R.method(G.outside_palace_left_door, "connect_two_ways", G.inside_palace_left_door);
R.method(G.outside_palace_right_door, "connect_two_ways", G.inside_palace_right_door);
R.method(G.outside_palace_secret_entrance, "connect_two_ways", G.inside_palace_secret_entrance);
R.method(G.outside_old_zora_cave, "connect_two_ways", G.inside_old_zora_cave);
R.method(G.outside_past_goron_city_lower, "connect_two_ways", G.inside_past_goron_city_lower);
R.method(G.outside_past_goron_city_upper, "connect_two_ways", G.inside_past_goron_city_upper);
R.method(G.outside_treasure_hunting_goron_cave, "connect_two_ways", G.inside_treasure_hunting_goron_cave);
R.method(G.outside_goron_face_bomb_cave, "connect_two_ways", G.inside_goron_face_bomb_cave);
R.method(G.outside_east_ridge_lower_to_upper_cave_top, "connect_two_ways", G.inside_east_ridge_lower_to_upper_cave_top);
R.method(G.outside_east_ridge_lower_to_upper_cave_base, "connect_two_ways", G.inside_east_ridge_lower_to_upper_cave_base);
R.method(G.outside_past_mermaid_cave_front_porch, "connect_two_ways", G.inside_past_mermaid_cave_front_porch);
R.method(G.outside_past_goron_dance_hall_lower, "connect_two_ways", G.inside_past_goron_dance_hall_lower);
R.method(G.outside_past_goron_dance_hall_middle, "connect_two_ways", G.inside_past_goron_dance_hall_middle);
R.method(G.outside_goron_shooting_gallery, "connect_two_ways", G.inside_goron_shooting_gallery);
R.method(G.outside_past_underwater_sea_of_storms_cave, "connect_two_ways", G.inside_past_underwater_sea_of_storms_cave);
R.method(G.outside_past_underwater_drifting_island_cave, "connect_two_ways", G.inside_past_underwater_drifting_island_cave);
R.method(G.outside_past_underwater_zora_duplex_left, "connect_two_ways", G.inside_past_underwater_zora_duplex_left);
R.method(G.outside_past_underwater_zora_duplex_right, "connect_two_ways", G.inside_past_underwater_zora_duplex_right);
R.method(G.outside_past_zora_palace, "connect_two_ways", G.inside_past_zora_palace);
R.method(G.outside_past_fairy_queen_cave, "connect_two_ways", G.inside_past_fairy_queen_cave);
R.method(G.outside_past_library, "connect_two_ways", G.inside_past_library);
R.method(G.outside_lost_shield_tokay_cave, "connect_two_ways", G.inside_lost_shield_tokay_cave);
R.method(G.outside_hero_trials_cave, "connect_two_ways", G.inside_hero_trials_cave);
R.method(G.outside_crystal_tokay_cave, "connect_two_ways", G.inside_crystal_tokay_cave);
R.method(G.outside_flipper_tokay_cave_stairs, "connect_two_ways", G.inside_flipper_tokay_cave_stairs);
R.method(G.outside_flipper_tokay_bomb_cave, "connect_two_ways", G.inside_flipper_tokay_bomb_cave);
R.method(G.outside_crescent_pot_grotto_right, "connect_two_ways", G.inside_crescent_pot_grotto_right);
R.method(G.outside_crescent_pot_grotto_left, "connect_two_ways", G.inside_crescent_pot_grotto_left);
R.method(G.outside_long_hook_pot_cave, "connect_two_ways", G.inside_long_hook_pot_cave);
R.method(G.outside_past_chicken_hut_stairs, "connect_two_ways", G.inside_past_chicken_hut_stairs);
R.method(G.outside_wild_tokay_game, "connect_two_ways", G.inside_wild_tokay_game);
R.method(G.outside_tokay_shop, "connect_two_ways", G.inside_tokay_shop);
R.method(G.outside_underwater_hero_trials_cave, "connect_two_ways", G.inside_underwater_hero_trials_cave);
})();
// scripts/logic/custom_path/dungeon_entrance.lua
(function () {
let Dungeons_1 = {1: {1: G.outside_d0, 2: G.inside_d0, 3: "makupath", 4: "0"}, 2: {1: G.outside_d1, 2: G.inside_d1, 3: "spiritsgrave", 4: "1"}, 3: {1: G.outside_d2, 2: G.inside_d2, 3: "wingdungeonpast", 4: "2"}, 4: {1: G.outside_d3, 2: G.inside_d3, 3: "moonlitgrotto", 4: "3"}, 5: {1: G.outside_d4, 2: G.inside_d4, 3: "skulldungeon", 4: "4"}, 6: {1: G.outside_d5, 2: G.inside_d5, 3: "crowndungeon", 4: "5"}, 7: {1: G.outside_d6_past, 2: G.inside_d6_past, 3: "mermaidscavepast", 4: "6p"}, 8: {1: G.outside_d6_present, 2: G.inside_d6_present, 3: "mermaidscavepresent", 4: "6"}, 9: {1: G.outside_d7, 2: G.inside_d7, 3: "jabujabusbelly", 4: "7"}, 10: {1: G.outside_d8, 2: G.inside_d8, 3: "ancienttomb", 4: "8"}, 11: {1: G.outside_d11, 2: G.inside_d11, 3: "heroscave", 4: "11"}};
for (const [__2, entrance_3] of R.iter(G.ipairs(Dungeons_1))) {
R.method(entrance_3[1], "connect_two_ways", entrance_3[2], function () {
return R.r1(G.Has("dungeon_er_off"));
});
for (const [__4, inside_5] of R.iter(G.ipairs(Dungeons_1))) {
R.method(entrance_3[1], "connect_two_ways", inside_5[2], function () {
return R.r1(G.All(G.Has("dungeon_er_on"), G.Has(R.cat(entrance_3[3], inside_5[4]))));
});
}
}
})();
// scripts/logic/custom_path/overworld_custom_path.lua
(function () {
G.StartLocation = G.OoALocation["New"]("StartLocation");
R.method(G.StartLocation, "connect_one_way_entrance", G.Menu);
G.Carpenter = G.OoALocation["New"]("Carpenter");
R.method(G.nuun, "connect_one_way", G.Carpenter, function () {
return R.r1(G.Any(G.ooa_can_go_back_to_present(), G.ooa_has_flute(), G.All(G.ooa_is_companion_moosh(), G.ooa_can_break_bush(), G.ooa_can_jump_3_wide_pit(false), G.ooa_option_hard_logic())));
});
R.method(G.ridge_move_vine_seed, "connect_one_way", G.outside_target_carts, function () {
return R.r1(G.ooa_can_go_back_to_present());
});
R.method(G.place_tuni_nut, "connect_one_way", G.outside_d4);
R.method(G.open_library, "connect_one_way", G.outside_present_library);
R.method(G.redirect_waterfall, "connect_one_way_entrance", G.bomb_fairy, function () {
return R.r1(G.ooa_has_bombs());
});
R.method(G.redirect_waterfall, "connect_one_way_entrance", G.restoration_wall, function () {
return R.r1(G.All(G.ooa_can_open_portal(), G.Any(G.ooa_can_swim(false), G.ooa_can_jump_3_wide_liquid())));
});
R.method(G.lynna_village, "connect_one_way_entrance", G.black_tower_heartpiece, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.ridge_west_present, "connect_one_way_entrance", G.ridge_west_heartpiece, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
R.method(G.crescent_past_east, "connect_one_way_entrance", G.tokay_chicken_hut, function () {
return R.r1(G.AccessibilityLevel["Inspect"]);
});
G.MakuSeed_toggle = G.OoALocation["New"]("MakuSeed_toggle");
R.method(G.maku_seed, "insertIntermediateAfterCheck", G.veran_beaten, G.MakuSeed_toggle, function () {
return R.r1(G.Has("makuseed_toggle"));
});
G.TurningSeedling_toggle = G.OoALocation["New"]("TurningSeedling_toggle");
R.method(G.crescent_past_west, "insertIntermediateAfterCheck", G.crescent_island_tree, G.TurningSeedling_toggle, function () {
return R.r1(G.Has("turningseedling_toggle"));
});
G.NayruRescued_toggle = G.OoALocation["New"]("NayruRescued_toggle");
R.method(G.rescue_nayru, "insertIntermediateAfterCheck", G.maku_tree, G.NayruRescued_toggle, function () {
return R.r1(G.Has("Nayru"));
});
G.DekuForestShield40 = G.OoALocation["New"]("DekuForestShield40");
R.method(G.deku_forest, "connect_one_way", G.DekuForestShield40, function () {
return R.r1(G.All(G.Any(G.All(G.ooa_can_use_ember_seeds(false), G.ooa_has_bracelet()), G.ooa_has_switch_hook(), G.Has("Feather")), G.AccessibilityLevel["SequenceBreak"]));
});
R.method(G.fairies_woods, "connect_one_way", G.DekuForestShield40, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.AccessibilityLevel["SequenceBreak"]));
});
G.DekuForestShield80 = G.OoALocation["New"]("DekuForestShield80");
R.method(G.deku_forest, "connect_one_way", G.DekuForestShield80, function () {
return R.r1(G.All(G.Any(G.ooa_can_use_ember_seeds(false), G.All(G.ooa_has_switch_hook(), G.ooa_has_bracelet()), G.Has("Feather")), G.AccessibilityLevel["SequenceBreak"]));
});
R.method(G.fairies_woods, "connect_one_way", G.DekuForestShield80, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.AccessibilityLevel["SequenceBreak"]));
});
G.DekuForestShield150 = G.OoALocation["New"]("DekuForestShield150");
R.method(G.deku_forest, "connect_one_way", G.DekuForestShield150, function () {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
});
R.method(G.fairies_woods, "connect_one_way", G.DekuForestShield150, function () {
return R.r1(G.All(G.ooa_can_switch_past_and_present(), G.AccessibilityLevel["SequenceBreak"]));
});
G.D3ScentSeedBush = G.OoALocation["New"]("D3ScentSeedBush");
R.method(G.d3_pitfall, "connect_one_way", G.D3ScentSeedBush, function () {
return R.r1(G.All(G.ooa_can_harvest_regrowing_bush(), G.AccessibilityLevel["SequenceBreak"]));
});
})();
// scripts/logic/gashas.lua
(function () {
let gasha_count_1 = 15;
G.GashaIDToItem = {};
G.AddToGashaMap = function (location_2) {
G.GashaIDToItem[location_2] = R.method(G.Tracker, "FindObjectForCode", location_2);
};
G.CreateGashaMap = function () {
G.AddToGashaMap("PlantedLynnaVillageGashaSpot");
G.AddToGashaMap("PlantedFairies'WoodsGashaSpot");
G.AddToGashaMap("PlantedSouthernShoreGashaSpot");
G.AddToGashaMap("PlantedSeaofStorms(Present)GashaSpot");
G.AddToGashaMap("PlantedZoraVilageGashaSpot");
G.AddToGashaMap("PlantedDekuForestGashaSpot");
G.AddToGashaMap("PlantedCrescentIslandEast(Present)GashaSpot");
G.AddToGashaMap("PlantedTalusPeeks(Past)GashaSpot");
G.AddToGashaMap("PlantedRollingRidge(PastUpper)GashaSpot");
G.AddToGashaMap("PlantedNuunHighlandsGashaSpot");
G.AddToGashaMap("PlantedYollGraveyardGashaSpot");
G.AddToGashaMap("PlantedTalusPeeks(Present)GashaSpot");
G.AddToGashaMap("PlantedRollingRidge(PresentEast)GashaSpot");
G.AddToGashaMap("PlantedRollingRidge(PastWest)GashaSpot");
G.AddToGashaMap("PlantedCrescentIslandWest(Past)GashaSpot");
G.AddToGashaMap("PlantedCrescentIslandWest(Present)GashaSpot");
};
G.CreateGashaMap();
G.GashasPlanted = function () {
let n_3 = 0;
for (const [__4, item_5] of R.iter(G.pairs(G.GashaIDToItem))) {
if (R.t((item_5["Active"]))) {
n_3 = (n_3 + 1);
}
}
return R.r1(n_3);
};
G.CanPlantGasha = function (location_6) {
let ownedGashas_7 = R.method(G.Tracker, "ProviderCountForCode", "gashaseeds");
let gashasPlanted_8 = G.GashasPlanted();
let gashaSetting_9 = R.method(G.Tracker, "FindObjectForCode", "deterministic_gasha_locations");
if ((((gashaSetting_9 === undefined) || (gashasPlanted_8 >= gashaSetting_9["CurrentStage"])))) {
return R.r1(false);
}
if (((ownedGashas_7 > gashasPlanted_8))) {
return R.r1(G.CanReach(location_6));
} else {
return R.r1(false);
}
};
G.GashasHarvested = function () {
let harvested_10 = 0;
for (let i_11 = 1, lim = gasha_count_1, st = 1; st > 0 ? i_11 <= lim : i_11 >= lim; i_11 += st) {
let section_12 = R.method(G.Tracker, "FindObjectForCode", R.cat("@Overworld_Past/Lynna Village/Gasha Spots/Gasha Nut #", i_11));
if (((section_12 !== undefined))) {
harvested_10 = (harvested_10 + section_12["AvailableChestCount"]);
}
}
return R.r1((gasha_count_1 - harvested_10));
};
G.HasPlanted = function (code_13) {
let section_14 = R.method(G.Tracker, "FindObjectForCode", code_13);
if (((section_14 === undefined))) {
return R.r1(false);
}
return R.r1(G.All(section_14["Active"], G.ooa_has_sword()));
};
G.CanSeeGasha = function (count_15) {
let gashaSetting_16 = R.method(G.Tracker, "FindObjectForCode", "deterministic_gasha_locations");
return R.r1((((gashaSetting_16 !== undefined) && (gashaSetting_16["CurrentStage"] >= G.tonumber(count_15))) && (G.GashasHarvested() < gashaSetting_16["CurrentStage"])));
};
G.HideIfCollected = function (code_17) {
let section_18 = R.method(G.Tracker, "FindObjectForCode", code_17);
if (((section_18 === undefined))) {
return R.r1(true);
}
return R.r1((!R.t(section_18["Active"])));
};
})();
};
