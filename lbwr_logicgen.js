// Traduit automatiquement de la logique du pack PopTracker « ALBW Auto PopTracker » (scripts/logic).
window.ALBWLogic = function (env) {
const { Tracker, AccessibilityLevel, AutoTracker, has_crack_map, tonumber, print, T, A, O } = env;
// ----- control.lua -----
function has(item) {
return (Tracker.ProviderCountForCode(item) === 1);
}
function hasNo(item) {
return (Tracker.ProviderCountForCode(item) === 0);
}
function hasAny(items) {
for (const [_, item] of Object.entries(items)) {
if (T(has(item))) {
return true;
}
}
return false;
}
function hasAll(items) {
for (const [_, item] of Object.entries(items)) {
if (T(!T(has(item)))) {
return false;
}
}
return true;
}
function hasNone(items) {
for (const [_, item] of Object.entries(items)) {
if (T(has(item))) {
return false;
}
}
return true;
}
function best(accessibility_levels) {
let best = AccessibilityLevel.None;
for (const [_, level] of Object.entries(accessibility_levels)) {
if (T((level === AccessibilityLevel.Normal))) {
return AccessibilityLevel.Normal;
} else if (T(A((level === AccessibilityLevel.SequenceBreak), () => (best !== AccessibilityLevel.Normal)))) {
best = AccessibilityLevel.SequenceBreak;
} else if (T(A(A((level === AccessibilityLevel.Inspect), () => (best !== AccessibilityLevel.Normal)), () => (best !== AccessibilityLevel.SequenceBreak)))) {
best = AccessibilityLevel.Inspect;
}
}
return best;
}
function worst(accessibility_levels) {
let worst = AccessibilityLevel.Normal;
for (const [_, level] of Object.entries(accessibility_levels)) {
if (T((level === AccessibilityLevel.None))) {
return AccessibilityLevel.None;
} else if (T(A((level === AccessibilityLevel.Inspect), () => (worst !== AccessibilityLevel.None)))) {
worst = AccessibilityLevel.Inspect;
} else if (T(A(A((level === AccessibilityLevel.SequenceBreak), () => (worst !== AccessibilityLevel.None)), () => (worst !== AccessibilityLevel.Inspect)))) {
worst = AccessibilityLevel.SequenceBreak;
}
}
return worst;
}
function break_skull() {
return hasAny(["sword", "bow", "boomerang", "hookshot", "power_glove", "boots", "hammer", "bombs", "frod", "irod", "srod"]);
}
function weather_vane(vane) {
return hasAll(["bell", vane]);
}
function weather_vane_lorule(vane) {
return A(has(vane), () => warpLorule());
}
function count(item) {
return Tracker.ProviderCountForCode(item);
}
function has_amount(item, amount) {
return (Tracker.ProviderCountForCode(item) >= amount);
}
function true_for(logic) {
if (T(has(logic))) {
return AccessibilityLevel.Normal;
} else {
return AccessibilityLevel.SequenceBreak;
}
}
function attack() {
return O(hasAny(["fsword", "bow", "bombs", "frod", "irod", "hammer", "boots", "nicetrod", "nicehookshot", "superlamp", "supernet"]), () => (A(has("lamp_net_on"), () => hasAny(["lamp", "net"]))));
}
function shield() {
return A(has("fsword"), () => has("shield"));
}
function attack_bowproof() {
return O(hasAny(["fsword", "bombs", "frod", "irod", "hammer", "boots", "nicetrod", "nicehookshot", "superlamp", "supernet"]), () => (A(has("lamp_net_on"), () => hasAny(["lamp", "net"]))));
}
function attack_iceproof() {
return O(hasAny(["fsword", "bow", "bombs", "frod", "hammer", "boots", "nicetrod", "nicehookshot", "superlamp", "supernet"]), () => (A(has("lamp_net_on"), () => hasAny(["lamp", "net"]))));
}
function fire_enemy() {
return O(hasAny(["fsword", "bow", "bombs", "irod", "hammer", "boots", "nicetrod", "nicehookshot", "supernet"]), () => hasAll(["lamp_net_on", "net"]));
}
function progression_enemies_floor() {
return hasAny(["bombs", "hammer", "progression_enemies_on"]);
}
function margomill() {
return O(has("bombs"), () => (A(has("trod"), () => attack_iceproof())));
}
function knucklemaster() {
if (T(O(has("msword"), () => (A(has("swordless"), () => attack_bowproof()))))) {
return AccessibilityLevel.Normal;
} else if (T(attack_bowproof())) {
return AccessibilityLevel.SequenceBreak;
}
return AccessibilityLevel.None;
}
function stun() {
return hasAny(["boomerang", "hookshot"]);
}
function boom_hook_fire() {
return hasAny(["boomerang", "hookshot", "frod"]);
}
function boulder() {
return hasAny(["bombs", "hammer"]);
}
function boost() {
return hasAny(["frod", "nicebombs"]);
}
function fakeFlippers() {
return A(has("boots"), () => boost());
}
function beeFakeFlippers() {
return A(has("boots"), () => (O(hasAny(["bombs", "frod"]), () => beeBoost())));
}
function notCracksanity() {
return !T(has("cracksanity"));
}
function shieldRodClip() {
return hasAll(["fsword", "trod", "shield"]);
}
function escape() {
return hasAny(["bell", "bombs", "frod"]);
}
function dungeon_escape() {
return hasAny(["scoot", "bombs", "frod"]);
}
function fire() {
return hasAny(["lamp", "frod"]);
}
function canExtinguishTorches() {
return hasAny(["sword", "bombs", "trod", "irod", "net"]);
}
function bawbs() {
return hasAny(["progression_enemies_on", "bombs"]);
}
function switch_() {
return hasAny(["fsword", "bow", "boomerang", "hookshot", "bombs", "irod", "hammer", "boots"]);
}
function switchBootless() {
return hasAny(["fsword", "bow", "boomerang", "hookshot", "bombs", "irod", "hammer"]);
}
function farSwitch() {
return hasAny(["bow", "boomerang", "hookshot", "bombs"]);
}
function shielded_switch() {
return hasAny(["fsword", "bow", "boomerang", "hookshot", "bombs", "hammer", "boots"]);
}
function lampless() {
if (T(has("lamp"))) {
return AccessibilityLevel.Normal;
} else {
return true_for("lampless");
}
}
function hellBoost() {
return O(hasAny(["frod", "bombs"]), () => beeBoost());
}
function beeBoost() {
return A(A(cutGrass(), () => hasAny(["beeBoost_show", "hell"])), () => !T(has("bee_badge")));
}
function cutGrass() {
return hasAny(["fsword", "boomerang", "bombs", "frod", "irod", "lamp", "boots"]);
}
function access_ep_boss() {
return A(A(attack(), () => ep_big_key()), () => (O(ep_small_keys(2), () => (A(ep_small_keys(1), () => hasAny(["bombs", "irod"]))))));
}
function access_ep_boss_glitched() {
if (T(access_ep_boss())) {
return true;
}
return A(ep_small_keys(1), () => (O(has("msword"), () => (hasAll(["fsword", "great_spin"])))));
}
function access_ep_boss_advanced() {
if (T(access_ep_boss_glitched())) {
return true;
}
return A(A(attack(), () => ep_small_keys(1)), () => has("trod"));
}
function yuga_eastern() {
if (T(access_ep_boss())) {
if (T(has("bow"))) {
return AccessibilityLevel.Normal;
}
}
if (T(access_ep_boss())) {
if (T(O(O(has("bombs"), () => hasAny(["msword", "niceirod"])), () => (A(hasAny(["boomerang", "hookshot"]), () => attack()))))) {
return true_for("hard");
}
}
if (T(access_ep_boss_glitched())) {
if (T(O(O(hasAny(["bow", "bombs"]), () => hasAny(["msword", "niceirod"])), () => (A(hasAny(["boomerang", "hookshot"]), () => attack()))))) {
return true_for("glitched");
}
}
if (T(access_ep_boss_advanced())) {
if (T(O(O(hasAny(["bow", "bombs"]), () => hasAny(["msword", "niceirod"])), () => (A(hasAny(["boomerang", "hookshot"]), () => attack()))))) {
return true_for("advanced");
}
if (T(has("irod"))) {
return true_for("hell");
}
}
return AccessibilityLevel.None;
}
function crack() {
return hasAll(["quake_on", "merge"]);
}
function loruleDeathEastTop() {
if (T(hasAll(["power_glove", "merge", "hookshot", "quake_on"]))) {
return true;
}
if (T(has("bell"))) {
if (T(A(hasAny(["wv_death_hyrule", "wv_hera"]), () => hasAll(["merge", "quake_on", "hookshot"])))) {
return true;
}
if (T(O(hasAll(["merge", "quake_on"]), () => has("yuga")))) {
if (T(O(has("wv_ice"), () => hasAll(["wv_death_lorule", "merge"])))) {
return true;
}
}
}
}
function darkRuins() {
if (T(O(crack(), () => (A(hasAll(["yuga", "bell", "wv_dark"]), () => (O(has("merge"), () => dark_palace()))))))) {
return AccessibilityLevel.Normal;
} else if (T(hasAll(["yuga", "bell", "wv_graveyard"]))) {
if (T(A(boost(), () => hasAny(["flippers", "hookshot"])))) {
return true_for("glitched");
} else if (T(fakeFlippers())) {
return true_for("advanced");
} else if (T(beeFakeFlippers())) {
return true_for("hell");
}
}
return AccessibilityLevel.None;
}
function dark_palace() {
return O(O(O(O(O(O(O(O(O(hasAll(["label_power_pd", "power"]), () => hasAll(["label_wisdom_pd", "wisdom"])), () => hasAll(["label_courage_pd", "courage"])), () => hasAll(["label_gulley_pd", "gulley"])), () => hasAll(["label_oren_pd", "oren"])), () => hasAll(["label_seres_pd", "seres"])), () => hasAll(["label_osfala_pd", "osfala"])), () => hasAll(["label_impa_pd", "impa"])), () => hasAll(["label_irene_pd", "irene"])), () => hasAll(["label_rosso_pd", "rosso"]));
}
function turtleLake() {
if (T(O(crack(), () => hasAll(["yuga", "bell", "wv_turtle", "flippers"])))) {
return true;
} else if (T(darkRuins())) {
if (T(has("flippers"))) {
return true_for("glitched");
} else if (T(fakeFlippers())) {
return true_for("advanced");
} else if (T(beeFakeFlippers())) {
return true_for("hell");
}
}
}
function thB1DoorOpen() {
if (T(A(has("merge"), () => switch_()))) {
return true;
} else if (T(has("boots"))) {
if (T(hasAny(["boomerang", "irod"]))) {
return has("glitched");
} else if (T(has("bombs"))) {
return has("hell");
}
}
return false;
}
function thB2DoorOpen() {
if (T(A(A(thB1DoorOpen(), () => has("merge")), () => hasAny(["progression_enemies_on", "bombs"])))) {
return true;
} else if (T(A((O(has("merge"), () => dungeon_escape())), () => adv_th_statue_clip()))) {
return has("advanced");
} else if (T(has("bombs"))) {
return has("hell");
}
return false;
}
function thB1B2DoorsOpen() {
return A(thB1DoorOpen(), () => thB2DoorOpen());
}
function thDrainWaterB3() {
if (T(A(thB1B2DoorsOpen(), () => hasAll(["merge", "flippers"])))) {
return true;
}
if (T(has("trod"))) {
if (T(adv_th_statue_clip())) {
return has("advanced");
} else if (T(hell_th_statue_clip())) {
return has("hell");
}
}
return false;
}
function thEscapeEquipment() {
return A(A(A(hasAll(["merge"]), () => tt_small_key()), () => thB1B2DoorsOpen()), () => thDrainWaterB3());
}
function adv_th_statue_clip() {
return A(has("merge"), () => hasAny(["bow", "boomerang", "irod", "bombs"]));
}
function hell_th_statue_clip() {
return O(O(has("bombs"), () => (A(has("msword"), () => (hasAny(["merge", "boomerang", "irod", "great_spin"]))))), () => adv_th_statue_clip());
}
function thEscape() {
if (T(A(hasAll(["merge", "flippers"]), () => attack()))) {
return AccessibilityLevel.Normal;
} else if (T(A(has("trod"), () => hasAny(["bombs", "irod"])))) {
return true_for("advanced");
} else {
return AccessibilityLevel.None;
}
}
function crack_clip() {
return O(O(has("boomerang"), () => hasAll(["nice_items_off", "hookshot"])), () => shieldRodClip());
}
function advanced_misery_mire_oob() {
if (T(access_misery_mire())) {
if (T(has("nicebombs"))) {
return true;
}
if (T(hasAll(["irod", "trod", "frod"]))) {
return true;
}
if (T(A(hasAll(["irod", "trod"]), () => crack_clip()))) {
return true;
}
}
if (T(A(hasAll(["cracksanity", "frod"]), () => hasAny(["crack_mire_sw", "crack_mire_middle"])))) {
return true;
}
if (T(A(A(hasAll(["cracksanity"]), () => hasAny(["crack_mire_sw", "crack_mire_middle"])), () => crack_clip()))) {
return true;
}
return false;
}
function hell_misery_mire_oob() {
if (T(advanced_misery_mire_oob())) {
return true;
}
if (T(A(access_misery_mire(), () => has("bombs")))) {
return true;
}
if (T(A((O(A(access_misery_mire(), () => hasAll(["irod", "trod"])), () => (A(has("merge"), () => (O(hasAll(["not_cracksanity", "quake_on"]), () => (A(has("cracksanity"), () => hasAny(["crack_mire_sw", "crack_mire_middle"]))))))))), () => (O(has("frod"), () => (A(has("trod"), () => crack_clip()))))))) {
return true;
}
return false;
}
function access_central_lorule() {
return A(has("merge"), () => (O(hasAny(["crack_lc", "crack_vacant_house", "crack_thieves_town", "crack_swamp_pillar_lorule", "crack_left_lorule_paradox", "crack_right_lorule_paradox"]), () => (A(warpLorule(), () => (O(hasAny(["wv_vacant_house", "wv_blacksmith", "wv_thieves", "wv_lorule_castle"]), () => (A(has("wv_swamp"), () => hasAny(["hookshot", "flippers"]))))))))));
}
function warpLorule() {
if (T(!T(has("bell")))) {
return false;
}
if (T(misery_mire_zaganaga())) {
return true;
}
return A(hasAll(["merge"]), () => (O((A(notCracksanity(), () => has("quake_on"))), () => hasAny(["crack_hc", "crack_vacant_house", "crack_skull_woods_pillar", "crack_destroyed_house", "crack_lorule_dm_west", "crack_lofi", "crack_rom_lorule", "crack_philosopher", "crack_graveyard_lorule", "crack_waterfall_lorule", "crack_kus_domain", "crack_n-shaped_house", "crack_thieves_town", "crack_dark_ruins_pillar", "crack_dark_ruins_se", "crack_river_lorule", "crack_swamp_pillar_lorule", "crack_lake_lorule", "crack_lorule_hotfoot", "crack_left_lorule_paradox", "crack_right_lorule_paradox", "crack_mire_exit", "crack_mire_north", "crack_mire_pillar_left", "crack_mire_pillar_right", "crack_mire_middle", "crack_mire_sw", "crack_zaganaga", "crack_lc"]))));
}
function claimDesertPrize() {
return O(O(O(O(O(O(O(O(O(hasAll(["label_power_dp", "power"]), () => hasAll(["label_wisdom_dp", "wisdom"])), () => hasAll(["label_courage_dp", "courage"])), () => hasAll(["label_gulley_dp", "gulley"])), () => hasAll(["label_oren_dp", "oren"])), () => hasAll(["label_seres_dp", "seres"])), () => hasAll(["label_osfala_dp", "osfala"])), () => hasAll(["label_impa_dp", "impa"])), () => hasAll(["label_irene_dp", "irene"])), () => hasAll(["label_rosso_dp", "rosso"]));
}
function can_get_potions() {
if (T(!T(has("bottle")))) {
return AccessibilityLevel.None;
}
return best([access_milk_bar(), access_witch_house()]);
}
function sanctuary() {
if (T(!T(hs_small_key()))) {
return AccessibilityLevel.None;
}
let normal = AccessibilityLevel.None;
if (T(attack())) {
normal = AccessibilityLevel.Normal;
}
let hard = AccessibilityLevel.Normal;
if (T(!T(has("lamp")))) {
if (T(has("frod"))) {
normal = worst([normal, true_for("lampless")]);
} else {
normal = AccessibilityLevel.None;
hard = AccessibilityLevel.None;
}
}
return best([normal, hard]);
}
function barrier_skip() {
return A(A(A(hell_access_central_lorule(), () => hasAll(["boots", "trod", "bombs"])), () => hasAny(["hookshot", "boomerang"])), () => !T(lc_requirement()));
}
function yuga2() {
return attack_bowproof();
}
function lc_requirement() {
let requirement = null;
if (T(has("lc_requirement_7"))) {
requirement = 7;
} else if (T(has("lc_requirement_6"))) {
requirement = 6;
} else if (T(has("lc_requirement_5"))) {
requirement = 5;
} else if (T(has("lc_requirement_4"))) {
requirement = 4;
} else if (T(has("lc_requirement_3"))) {
requirement = 3;
} else if (T(has("lc_requirement_2"))) {
requirement = 2;
} else if (T(has("lc_requirement_1"))) {
requirement = 1;
} else {
requirement = 0;
}
return (count("sage") >= requirement);
}
function canEnterLC() {
if (T(A(lc_requirement(), () => access_central_lorule()))) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "crack_hc", "lc_trials_door_open"])))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_lc", "lc_trials_door_open", "merge"]))) {
return true;
}
return false;
}
function advanced_canEnterLC() {
if (T(canEnterLC())) {
return true;
}
if (T(A(lc_requirement(), () => advanced_access_central_lorule()))) {
return true;
}
return false;
}
function hell_canEnterLC() {
if (T(advanced_canEnterLC())) {
return true;
}
if (T(A(lc_requirement(), () => hell_access_central_lorule()))) {
return true;
}
return false;
}
function lc2F() {
if (T(attack())) {
return AccessibilityLevel.Normal;
}
if (T(A(notCracksanity(), () => hasAll(["crack_hc", "lc_trials_door_open"])))) {
return AccessibilityLevel.Normal;
} else if (T(hasAll(["cracksanity", "crack_lc", "lc_trials_door_open"]))) {
return AccessibilityLevel.Normal;
}
return true_for("hard");
}
function advanced_lc3F4F() {
if (T(A(hasAll(["nicebombs", "trod"]), () => hasAny(["bow", "merge"])))) {
return true_for("advanced");
}
return AccessibilityLevel.None;
}
function yg_requirement() {
return true;
}
function lc_trials() {
return A(A(has("merge"), () => lc_requirement()), () => (O(has("trials_skipped"), () => hasAll(["merge", "hookshot", "bombs", "$fire"]))));
}
function can_reach_final_boss() {
if (T(lc_requirement())) {
if (T(A(has("merge"), () => (O(hasAll(["not_cracksanity", "crack_hc"]), () => hasAll(["cracksanity", "crack_lc"])))))) {
return AccessibilityLevel.Normal;
}
if (T(A(access_central_lorule(), () => has("lc_trials_door_open")))) {
return AccessibilityLevel.Normal;
}
if (T(A(advanced_access_central_lorule(), () => hasAny(["lc_trials_door_open", "fsword"])))) {
return true_for("advanced");
}
if (T(A(hell_access_central_lorule(), () => hasAny(["lc_trials_door_open", "fsword"])))) {
return true_for("hell");
}
}
return AccessibilityLevel.None;
}
function can_finish(_) {
let obj = Tracker.FindObjectForCode("gomode");
if (T(A(A(has("bow_of_light"), () => ((can_reach_final_boss() === AccessibilityLevel.Normal))), () => (O(has("fsword"), () => (A(has("net"), () => has("hard")))))))) {
obj.Active = true;
} else {
obj.Active = false;
}
}
function can_skip_trials() {
if (T(A(A(lc_requirement(), () => yg_requirement()), () => hasAll(["merge", "sword"])))) {
if (T(has("bombs"))) {
return true_for("advanced");
} else if (T(has("niceirod"))) {
return AccessibilityLevel.SequenceBreak;
}
}
return AccessibilityLevel.None;
}
function forceShowMaiamais() {
if (T((Tracker.FindObjectForCode("shuffle_maiamai_rewards").CurrentStage === 0))) {
return false;
}
if (T((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("maiamai_limit").CurrentStage))) {
return false;
}
return true;
}
function motherMaiamai() {
if (T((Tracker.FindObjectForCode("nice_items").CurrentStage === 1))) {
return true;
}
if (T((Tracker.FindObjectForCode("nice_items").CurrentStage === 0))) {
return false;
}
return (Tracker.FindObjectForCode("shuffle_maiamai_rewards").CurrentStage !== 0);
}
function canGetLastUpgradeItem() {
if (T((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("maiamai_limit").CurrentStage))) {
return true;
}
return false;
}
function canUpgradeItemBow() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_bow").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_bow").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemBoomerang() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_boomerang").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_boomerang").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemHookshot() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_hookshot").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_hookshot").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemHammer() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_hammer").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_hammer").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemBombs() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_bombs").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_bombs").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemFireRod() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_fire_rod").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_fire_rod").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemIceRod() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_ice_rod").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_ice_rod").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemTornadoRod() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_tornado_rod").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_tornado_rod").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function canUpgradeItemSandRod() {
if (T(((Tracker.FindObjectForCode("requirement_maiamai_sand_rod").CurrentStage === 0)))) {
return AccessibilityLevel.Inspect;
}
if (T(((Tracker.FindObjectForCode("maiamai").CurrentStage >= Tracker.FindObjectForCode("requirement_maiamai_sand_rod").CurrentStage)))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function inspect_crack_lorule() {
return A(has("merge"), () => (O(O(hasAll(["quake_on", "not_cracksanity"]), () => (hasAll(["cracksanity", "quake_on"]))), () => (A(hasAll(["crack_hc", "cracksanity"]), () => hasNone(["crack_vacant_house", "crack_skull_woods_pillar", "crack_destroyed_house", "crack_lorule_dm_west", "crack_lofi", "crack_rom_lorule", "crack_philosopher", "crack_graveyard_lorule", "crack_waterfall_lorule", "crack_kus_domain", "crack_n-shaped_house", "crack_thieves_town", "crack_dark_ruins_pillar", "crack_dark_ruins_se", "crack_river_lorule", "crack_swamp_pillar_lorule", "crack_lake_lorule", "crack_lorule_hotfoot", "crack_left_lorule_paradox", "crack_right_lorule_paradox", "crack_mire_exit", "crack_mire_north", "crack_mire_pillar_left", "crack_mire_pillar_right", "crack_mire_middle", "crack_mire_sw", "crack_zaganaga", "crack_lc"]))))));
}
function inspect_down_crack_lorule() {
return hasAll(["merge", "quake_on"]);
}
function ep_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("ep_small_keys", tonumber(amount)));
}
function hg_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("hg_small_keys", tonumber(amount)));
}
function th_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("th_small_keys", tonumber(amount)));
}
function hs_small_key() {
return hasAny(["keysy_small", "hs_small_key"]);
}
function ls_small_key() {
return hasAny(["keysy_small", "ls_small_key"]);
}
function pd_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("pd_small_keys", tonumber(amount)));
}
function sp_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("sp_small_keys", tonumber(amount)));
}
function sw_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("sw_small_keys", tonumber(amount)));
}
function tt_small_key() {
return hasAny(["keysy_small", "tt_small_key"]);
}
function tr_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("tr_small_keys", tonumber(amount)));
}
function dp_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("dp_small_keys", tonumber(amount)));
}
function ir_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("ir_small_keys", tonumber(amount)));
}
function lc_small_keys(amount) {
return O(has("keysy_small"), () => has_amount("lc_small_keys", tonumber(amount)));
}
function ep_big_key() {
return hasAny(["keysy_big", "ep_big_key"]);
}
function hg_big_key() {
return hasAny(["keysy_big", "hg_big_key"]);
}
function th_big_key() {
return hasAny(["keysy_big", "th_big_key"]);
}
function pd_big_key() {
return hasAny(["keysy_big", "pd_big_key"]);
}
function sp_big_key() {
return hasAny(["keysy_big", "sp_big_key"]);
}
function sw_big_key() {
return hasAny(["keysy_big", "sw_big_key"]);
}
function tt_big_key() {
return hasAny(["keysy_big", "tt_big_key"]);
}
function tr_big_key() {
return hasAny(["keysy_big", "tr_big_key"]);
}
function dp_big_key() {
return hasAny(["keysy_big", "dp_big_key"]);
}
function ir_big_key() {
return hasAny(["keysy_big", "ir_big_key"]);
}
function noAPConnection() {
return (AutoTracker.GetConnectionState("AP") < 2);
}
function access_ghosts() {
let ghosts = Tracker.FindObjectForCode("hint_ghosts");
if (T(!T(ghosts))) {
return false;
}
if (T((ghosts.CurrentStage === 0))) {
return false;
}
if (T((ghosts.CurrentStage === 1))) {
return true;
}
return has("hint_glasses");
}
function hearts(amount) {
return true;
}
function rupees(amount) {
let treacherous_tower = Tracker.FindObjectForCode("@Lorule Mountain/Treacherous Tower");
if (T(treacherous_tower)) {
return treacherous_tower.AccessibilityLevel;
} else {
print("Treacherous Tower object not found");
}
}
function canDestroyCurtain() {
return hasAny(["fsword", "lamp", "frod", "bombs", "boots"]);
}
function canBreakFloorTiles() {
return hasAny(["bombs", "hammer"]);
}
function canGreatSpin() {
return hasAll(["fsword", "great_spin"]);
}
function moldorm() {
return has("hammer");
}
function gemesaur() {
return A(has("bombs"), () => (O(has("lamp"), () => hasAll(["frod", "lampless"]))));
}
function aarghus() {
return A(has("hookshot"), () => attack());
}
function misery_mire_zaganaga() {
return has("crack_zaganaga");
}
function access_eastern_palace() {
return access_eastern_ruins_upper();
}
function eastern_compass() {
return true;
}
function ice_compass() {
return true;
}
function access_house_of_gales() {
if (T(has("trod"))) {
return access_house_of_gales_island();
}
return AccessibilityLevel.None;
}
function can_hit_hog_1f_switch() {
if (T(farSwitch())) {
return true;
}
if (T(has("irod"))) {
return true;
}
if (T(canGreatSpin())) {
return true;
}
if (T(A(has("merge"), () => hasAny(["fsword", "hammer"])))) {
return true;
}
return false;
}
function ravio_shop() {
if (T(has("ravio_shop_open"))) {
return AccessibilityLevel.Normal;
}
return best([access_hyrule_field()]);
}
function cracks() {
if (T(hasAll(["merge", "quake_on"]))) {
return true;
}
return false;
}
function cracksInspect() {
if (T(A(cracks(), () => !T(has_crack_map())))) {
return true;
}
return false;
}
let AntiLoop = [];
function check(name) {
if (T(AntiLoop[name])) {
return false;
}
AntiLoop[name] = true;
return true;
}
function free(name) {
AntiLoop[name] = null;
}
function access_hera() {
if (T(!T(check("access_hera")))) {
return AccessibilityLevel.None;
}
let dm_west_top_way = AccessibilityLevel.None;
if (T(has("hammer"))) {
dm_west_top_way = AccessibilityLevel.Normal;
}
let result = worst([access_dm_west_top(), dm_west_top_way]);
free("access_hera");
return result;
}
function warpHyrule() {
if (T(!T(has("bell")))) {
return AccessibilityLevel.None;
}
if (T(!T(check("warpHyrule")))) {
return AccessibilityLevel.None;
}
let result = best([DP(2), DP(7), access_hyrule_field(), access_kakariko_village(), access_cucco_house_rear(), access_waterfall_ledge(), access_cucco_dungeon_ledge(), access_eastern_ruins_upper(), access_eastern_ruins_east_ledge(), access_zora_domain_area(), access_waterfall_cave_shallow_water(), access_house_of_gales_island(), access_graveyard_ledge_hyrule(), access_hyrule_castle_courtyard(), access_hyrule_castle_roof(), access_lost_woods(), access_master_sword_area(), access_southern_ruins_pillars(), access_moldorm_ledge(), access_death_mountain_base(), access_death_west_ledge(), access_death_second_floor(), access_death_third_floor(), access_death_top_left_ledge(), access_spectacle_rock(), access_dm_west_top(), access_dm_east_top(), access_bouldering_ledge_left(), access_bouldering_ledge_bottom(), access_bouldering_ledge_right(), access_rosso_ore_mine()]);
free("warpHyrule");
return result;
}
function access_hyrule_field() {
return AccessibilityLevel.Normal;
}
function access_irene() {
return access_hyrule_field();
}
function access_kakariko_village() {
return access_hyrule_field();
}
function access_lake_hylia_area() {
return access_hyrule_field();
}
function access_sanctuary_area() {
return access_hyrule_field();
}
function access_southern_ruins() {
return access_hyrule_field();
}
function access_eastern_ruins() {
return access_hyrule_field();
}
function access_eastern_ruins_upper() {
if (T(!T(check("access_eastern_ruins_upper")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("power_glove"))) {
hyrule_way = best([hyrule_way, true_for("hard")]);
}
if (T(farSwitch())) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(hasAny(["ice_rod", "merge"]))) {
hyrule_way = AccessibilityLevel.Normal;
}
let east_ledge_way = AccessibilityLevel.None;
if (T(has("merge"))) {
east_ledge_way = AccessibilityLevel.Normal;
}
let warp_way = AccessibilityLevel.None;
if (T(has("wv_eastern"))) {
warp_way = warpHyrule();
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_eastern_ruins_east_ledge(), east_ledge_way]), access_witch_cave(), access_merge_mini_dungeon(), access_eastern_ruins_bomb_cave_upper(), warp_way]);
free("access_eastern_ruins_upper");
return result;
}
function access_eastern_ruins_east_ledge() {
if (T(!T(check("access_eastern_ruins_east_ledge")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("power_glove"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let eastern_ruins_upper_way = AccessibilityLevel.None;
if (T(has("merge"))) {
eastern_ruins_upper_way = AccessibilityLevel.Normal;
}
if (T(has("trod"))) {
eastern_ruins_upper_way = best([eastern_ruins_upper_way, true_for("glitched")]);
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_eastern_ruins_upper(), eastern_ruins_upper_way])]);
free("access_eastern_ruins_east_ledge");
return result;
}
function access_witch_cave() {
if (T(!T(check("access_witch_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let eastern_ruins_upper_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
eastern_ruins_upper_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_eastern_ruins_upper(), eastern_ruins_upper_way])]);
free("access_witch_cave");
return result;
}
function access_zora_domain_area() {
if (T(has("crack_zoras_domain"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_zora_domain_area")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(beeBoost())) {
hyrule_way = best([hyrule_way, true_for("hell")]);
}
if (T(has("merge"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), access_zora_domain()]);
free("access_zora_domain_area");
return result;
}
function access_waterfall_cave_shallow_water() {
if (T(!T(check("access_waterfall_cave_shallow_water")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let zora_river_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
zora_river_way = AccessibilityLevel.Normal;
}
let zora_domain_area_way = true_for("glitched");
if (T(has("flippers"))) {
zora_domain_area_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_zora_river(), zora_river_way]), worst([access_zora_domain_area(), zora_domain_area_way]), access_waterfall_cave()]);
free("access_waterfall_cave_shallow_water");
return result;
}
function access_waterfall_cave() {
return access_waterfall_cave_shallow_water();
}
function access_blacksmith_house() {
return access_hyrule_field();
}
function access_blacksmith_cave() {
if (T(!T(check("access_blacksmith_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("titansmitt"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(hasAny(["frod", "nicebombs"]))) {
hyrule_way = best([hyrule_way, true_for("glitched")]);
}
if (T(beeBoost())) {
hyrule_way = best([hyrule_way, true_for("hell")]);
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_blacksmith_cave");
return result;
}
function access_lost_woods() {
if (T(!T(check("access_lost_woods")))) {
return AccessibilityLevel.None;
}
let result = best([access_hyrule_field(), access_master_sword_area()]);
free("access_lost_woods");
return result;
}
function access_hyrule_castle_courtyard() {
if (T(!T(check("access_hyrule_castle_courtyard")))) {
return AccessibilityLevel.None;
}
let hyrule_way = true_for("swordless");
if (T(has("msword"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(barrier_skip())) {
hyrule_way = best([hyrule_way, AccessibilityLevel.SequenceBreak]);
}
let result = best([worst([access_hyrule_field(), hyrule_way]), access_hyrule_castle_interior(), access_hyrule_castle_right_room(), access_hyrule_castle_left_room(), access_hyrule_castle_roof()]);
free("access_hyrule_castle_courtyard");
return result;
}
function access_fortune_teller() {
return access_hyrule_field();
}
function access_kakariko_jail_cell() {
return access_hyrule_field();
}
function access_well_upper() {
if (T(!T(check("access_well_upper")))) {
return AccessibilityLevel.None;
}
let hyrule_way = true_for("hard");
if (T(has("power_glove"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_well_upper");
return result;
}
function access_well_lower() {
if (T(!T(check("access_well_lower")))) {
return AccessibilityLevel.None;
}
let result = best([access_hyrule_field(), access_well_upper()]);
free("access_well_lower");
return result;
}
function access_milk_bar() {
return access_hyrule_field();
}
function access_bee_guy_house() {
return access_hyrule_field();
}
function access_kakariko_item_shop() {
return access_hyrule_field();
}
function access_lakeside_item_shop() {
return access_hyrule_field();
}
function access_item_seller_cave() {
if (T(!T(check("access_item_seller_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_item_seller_cave");
return result;
}
function access_flippers_dungeon() {
if (T(!T(check("access_flippers_dungeon")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("titansmitt"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(hasAll(["irod", "fsword"]))) {
hyrule_way = best([hyrule_way, true_for("glitched")]);
}
if (T(has("irod"))) {
hyrule_way = best([hyrule_way, true_for("hell")]);
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_flippers_dungeon");
return result;
}
function access_southern_ruins_bomb_cave() {
if (T(!T(check("access_southern_ruins_bomb_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), access_southern_ruins_pillars()]);
free("access_southern_ruins_bomb_cave");
return result;
}
function access_lake_dark_cave() {
return access_hyrule_field();
}
function access_ice_rod_cave() {
if (T(!T(check("access_ice_rod_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_ice_rod_cave");
return result;
}
function access_sanctuary() {
if (T(!T(check("access_sanctuary")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(hasAny(["sword", "bombs", "frod", "irod", "lamp", "boots"]))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_sanctuary");
return result;
}
function access_moldorm_cave() {
if (T(!T(check("access_moldorm_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = true_for("glitched");
if (T(has("power_glove"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let moldorm_cave_top_way = AccessibilityLevel.None;
if (T(has("titansmitt"))) {
moldorm_cave_top_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_moldorm_cave_top(), moldorm_cave_top_way]), access_death_mountain_base()]);
free("access_moldorm_cave");
return result;
}
function access_rosso_house() {
if (T(has("crack_rossos_house"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_rosso_house")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("rosso"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_rosso_house");
return result;
}
function access_rosso_cave() {
if (T(!T(check("access_rosso_cave")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("hammer"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(has("boomerang"))) {
hyrule_way = best([hyrule_way, true_for("glitched")]);
}
if (T(A(has("hookshot"), () => !T(has("nicehookshot"))))) {
hyrule_way = best([hyrule_way, worst([true_for("glitched"), true_for("nice_mode_off")])]);
}
if (T(A(A(shield(), () => has("trod")), () => !T(has("nicetrod"))))) {
hyrule_way = best([hyrule_way, worst([true_for("advanced"), true_for("nice_mode_off")])]);
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_rosso_cave");
return result;
}
function access_tornado_rod_dungeon() {
if (T(!T(check("access_tornado_rod_dungeon")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_tornado_rod_dungeon");
return result;
}
function access_house_of_gales_island() {
if (T(!T(check("access_house_of_gales_island")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(hasAll(["hookshot", "irod"]))) {
hyrule_way = best([hyrule_way, true_for("advanced")]);
}
if (T(A(has("boots"), () => hasAny(["frod", "nicebombs"])))) {
hyrule_way = best([hyrule_way, true_for("advanced")]);
}
if (T(beeBoost())) {
hyrule_way = best([hyrule_way, true_for("hell")]);
}
let warp_way = AccessibilityLevel.None;
if (T(has("wv_gales"))) {
warp_way = warpHyrule();
}
let result = best([worst([access_hyrule_field(), hyrule_way]), warp_way]);
free("access_house_of_gales_island");
return result;
}
function access_bridge_shallow_water() {
if (T(has("crack_river"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_bridge_shallow_water")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(hasAny(["frod", "nicebombs"]))) {
hyrule_way = best([hyrule_way, true_for("glitched")]);
}
if (T(beeBoost())) {
hyrule_way = best([hyrule_way, true_for("hell")]);
}
let lake_hylia_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
lake_hylia_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_lake_hylia(), lake_hylia_way])]);
free("access_bridge_shallow_water");
return result;
}
function access_witch_house() {
return access_hyrule_field();
}
function access_sanctuary_church() {
if (T(has("crack_sanctuary"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_sanctuary_church")))) {
return AccessibilityLevel.None;
}
let result = worst([access_sanctuary(), sanctuary()]);
free("access_sanctuary_church");
return result;
}
function access_cucco_dungeon_ledge() {
if (T(has("crack_left_hyrule_paradox"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_cucco_dungeon_ledge")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("merge"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), access_cucco_dungeon()]);
free("access_cucco_dungeon_ledge");
return result;
}
function access_cucco_dungeon() {
return access_cucco_dungeon_ledge();
}
function access_waterfall_ledge() {
if (T(has("crack_waterfall"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_waterfall_ledge")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
hyrule_way = AccessibilityLevel.Normal;
}
if (T(A(has("boots"), () => hasAny(["frod", "nicebombs"])))) {
hyrule_way = best([hyrule_way, true_for("advanced")]);
}
if (T(has("boots"))) {
hyrule_way = best([hyrule_way, true_for("hell")]);
}
let zora_river_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
zora_river_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_zora_river(), zora_river_way])]);
free("access_waterfall_ledge");
return result;
}
function access_cucco_house() {
return access_hyrule_field();
}
function access_cucco_house_rear() {
return access_cucco_house();
}
function access_woman_house() {
if (T(has("crack_stylish_woman"))) {
return AccessibilityLevel.Normal;
}
return access_hyrule_field();
}
function access_stylish_woman_house() {
return AccessibilityLevel.None;
}
function access_maiamai_cave() {
return access_hyrule_field();
}
function access_zora_river() {
if (T(!T(check("access_zora_river")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let waterfall_ledge_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
waterfall_ledge_way = AccessibilityLevel.Normal;
}
let waterfall_cave_shallow_water_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
waterfall_cave_shallow_water_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_field(), hyrule_way]), worst([access_waterfall_ledge(), waterfall_ledge_way]), worst([access_waterfall_cave_shallow_water(), waterfall_cave_shallow_water_way])]);
free("access_zora_river");
return result;
}
function access_lake_hylia() {
if (T(!T(check("access_lake_hylia")))) {
return AccessibilityLevel.None;
}
let hyrule_way = AccessibilityLevel.None;
if (T(has("flippers"))) {
hyrule_way = AccessibilityLevel.Normal;
}
let result = worst([access_hyrule_field(), hyrule_way]);
free("access_lake_hylia");
return result;
}
function access_merge_mini_dungeon() {
return access_eastern_ruins_upper();
}
function access_eastern_ruins_bomb_cave_upper() {
if (T(!T(check("access_eastern_ruins_bomb_cave_upper")))) {
return AccessibilityLevel.None;
}
let east_ledge_way = AccessibilityLevel.None;
if (T(has("bombs"))) {
east_ledge_way = AccessibilityLevel.Normal;
}
let result = worst([access_eastern_ruins_east_ledge(), east_ledge_way]);
free("access_eastern_ruins_bomb_cave_upper");
return result;
}
function access_eastern_ruins_bomb_cave_lower() {
if (T(!T(check("access_eastern_ruins_bomb_cave_lower")))) {
return AccessibilityLevel.None;
}
let bomb_cave_upper_way = true_for("hard");
if (T(has("merge"))) {
bomb_cave_upper_way = AccessibilityLevel.Normal;
}
let result = worst([access_eastern_ruins_bomb_cave_upper(), bomb_cave_upper_way]);
free("access_eastern_ruins_bomb_cave_lower");
return result;
}
function access_zora_domain() {
return access_zora_domain_area();
}
function access_graveyard_ledge_hyrule() {
if (T(has("crack_graveyard"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_graveyard_ledge_hyrule")))) {
return AccessibilityLevel.None;
}
let result = access_graveyard_ledge_cave();
free("access_graveyard_ledge_hyrule");
return result;
}
function access_graveyard_ledge_cave() {
return access_graveyard_ledge_hyrule();
}
function access_hyrule_castle_left_room() {
return access_hyrule_castle_courtyard();
}
function access_hyrule_castle_right_room() {
return access_hyrule_castle_courtyard();
}
function access_hyrule_castle_interior() {
if (T(!T(check("access_hyrule_castle_interior")))) {
return AccessibilityLevel.None;
}
let result = best([access_hyrule_castle_courtyard(), access_hyrule_castle_roof()]);
free("access_hyrule_castle_interior");
return result;
}
function access_hyrule_castle_roof() {
return access_hyrule_castle_interior();
}
function access_hyrule_castle_dungeon() {
if (T(!T(check("access_hyrule_castle_dungeon")))) {
return AccessibilityLevel.None;
}
let hyrule_roof_way = AccessibilityLevel.None;
if (T(hearts(6))) {
hyrule_roof_way = AccessibilityLevel.Normal;
}
let crack_hc_way = AccessibilityLevel.None;
if (T(A(has("crack_hc"), () => yuga2()))) {
crack_hc_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_hyrule_castle_roof(), hyrule_roof_way]), crack_hc_way]);
free("access_hyrule_castle_dungeon");
return result;
}
function access_master_sword_area() {
if (T(!T(check("access_master_sword_area")))) {
return AccessibilityLevel.None;
}
let lost_woods_way = AccessibilityLevel.None;
if (T(O(hasAll(["ped_requirement_3", "power", "wisdom", "courage"]), () => hasAll(["ped_requirement_2", "power", "wisdom"])))) {
lost_woods_way = AccessibilityLevel.Normal;
}
let result = worst([access_lost_woods(), lost_woods_way]);
free("access_master_sword_area");
return result;
}
function access_southern_ruins_pillars() {
return access_southern_ruins_bomb_cave();
}
function access_moldorm_cave_top() {
if (T(!T(check("access_moldorm_cave_top")))) {
return AccessibilityLevel.None;
}
let moldorm_cave_way = AccessibilityLevel.None;
if (T(has("titansmitt"))) {
moldorm_cave_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_moldorm_cave(), moldorm_cave_way]), access_moldorm_ledge()]);
free("access_moldorm_cave_top");
return result;
}
function access_death_mountain_base() {
if (T(has("crack_dm_west"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_death_mountain_base")))) {
return AccessibilityLevel.None;
}
let result = best([access_moldorm_cave(), access_death_bomb_cave(), access_death_wv_cave_left(), access_death_fairy_cave(), access_donkey_cave_lower(), access_death_second_floor()]);
free("access_death_mountain_base");
return result;
}
function access_moldorm_ledge() {
return access_moldorm_cave_top();
}
function access_death_bomb_cave() {
if (T(!T(check("access_death_bomb_cave")))) {
return AccessibilityLevel.None;
}
let death_mountain_way = AccessibilityLevel.None;
if (T(hasAll(["bombs", "merge"]))) {
death_mountain_way = AccessibilityLevel.Normal;
}
let death_second_floor_way = AccessibilityLevel.None;
if (T(A(has("bombs"), () => hasAny(["boomerang", "hookshot"])))) {
death_second_floor_way = true_for("glitched");
}
let result = best([worst([access_death_mountain_base(), death_mountain_way]), worst([access_death_second_floor(), death_second_floor_way])]);
free("access_death_bomb_cave");
return result;
}
function access_death_wv_cave_left() {
return access_death_mountain_base();
}
function access_death_fairy_cave() {
if (T(!T(check("access_death_fairy_cave")))) {
return AccessibilityLevel.None;
}
let death_mountain_way = AccessibilityLevel.None;
if (T(has("merge"))) {
death_mountain_way = AccessibilityLevel.Normal;
}
let death_second_floor_way = AccessibilityLevel.None;
if (T(hasAny(["frod", "nicebombs", "boomerang", "hookshot"]))) {
death_second_floor_way = true_for("glitched");
}
if (T(has("bombs"))) {
death_second_floor_way = best([death_second_floor_way, true_for("hell")]);
}
let result = best([worst([access_death_mountain_base(), death_mountain_way]), worst([access_death_second_floor(), death_second_floor_way])]);
free("access_death_fairy_cave");
return result;
}
function access_donkey_cave_lower() {
if (T(!T(check("access_donkey_cave_lower")))) {
return AccessibilityLevel.None;
}
let donkey_upper_way = AccessibilityLevel.None;
if (T(has("merge"))) {
donkey_upper_way = AccessibilityLevel.Normal;
}
if (T(has("bluemail"))) {
donkey_upper_way = worst([can_get_potions(), true_for("advanced")]);
}
let result = best([access_death_mountain_base(), worst([access_donkey_cave_upper(), donkey_upper_way])]);
free("access_donkey_cave_lower");
return result;
}
function access_donkey_cave_upper() {
if (T(!T(check("access_donkey_cave_upper")))) {
return AccessibilityLevel.None;
}
let donkey_lower_way = AccessibilityLevel.None;
if (T(has("merge"))) {
donkey_lower_way = AccessibilityLevel.Normal;
}
if (T(has("bluemail"))) {
donkey_lower_way = worst([can_get_potions(), true_for("advanced")]);
}
let result = best([worst([access_donkey_cave_lower(), donkey_lower_way]), access_death_west_ledge(), access_death_second_floor()]);
free("access_donkey_cave_upper");
return result;
}
function access_death_west_ledge() {
if (T(!T(check("access_death_west_ledge")))) {
return AccessibilityLevel.None;
}
let death_third_floor_way = AccessibilityLevel.None;
if (T(hasAny(["frod", "nicebombs"]))) {
death_third_floor_way = true_for("glitched");
}
let result = best([access_donkey_cave_upper(), worst([access_death_third_floor(), death_third_floor_way])]);
free("access_death_west_ledge");
return result;
}
function access_death_second_floor() {
if (T(!T(check("access_death_second_floor")))) {
return AccessibilityLevel.None;
}
let result = best([access_donkey_cave_upper(), access_death_west_ledge(), access_amida_cave_lower(), access_death_third_floor()]);
free("access_death_second_floor");
return result;
}
function access_amida_cave_lower() {
if (T(!T(check("access_amida_cave_lower")))) {
return AccessibilityLevel.None;
}
let result = best([access_death_second_floor(), access_death_third_floor(), access_amida_cave_upper()]);
free("access_amida_cave_lower");
return result;
}
function access_death_third_floor() {
if (T(!T(check("access_death_third_floor")))) {
return AccessibilityLevel.None;
}
let restult = best([access_amida_cave_lower(), access_amida_cave_upper(), access_death_top_left_ledge(), access_spectacle_rock(), access_dm_west_top()]);
free("access_death_third_floor");
return restult;
}
function access_amida_cave_upper() {
if (T(!T(check("access_amida_cave_upper")))) {
return AccessibilityLevel.None;
}
let amida_lower_way = AccessibilityLevel.None;
if (T(has("boots"))) {
amida_lower_way = true_for("glitched");
}
let result = best([worst([access_amida_cave_lower(), amida_lower_way]), access_death_third_floor(), access_death_top_left_ledge()]);
free("access_amida_cave_upper");
return result;
}
function access_death_top_left_ledge() {
if (T(!T(check("access_death_top_left_ledge")))) {
return AccessibilityLevel.None;
}
let dm_west_top_way = AccessibilityLevel.None;
if (T(has("merge"))) {
dm_west_top_way = AccessibilityLevel.Normal;
}
let result = best([access_amida_cave_upper(), worst([access_dm_west_top(), dm_west_top_way])]);
free("access_death_top_left_ledge");
return result;
}
function access_spectacle_rock() {
if (T(!T(check("access_spectacle_rock")))) {
return AccessibilityLevel.None;
}
let result = best([access_death_top_left_ledge(), access_spectacle_rock_cave_left(), access_dm_west_top()]);
free("access_spectacle_rock");
return result;
}
function access_dm_west_top() {
if (T(!T(check("access_dm_west_top")))) {
return AccessibilityLevel.None;
}
let top_left_ledge_way = AccessibilityLevel.None;
if (T(has("merge"))) {
top_left_ledge_way = AccessibilityLevel.Normal;
}
let warp_way = AccessibilityLevel.None;
if (T(has("wv_hera"))) {
warp_way = warpHyrule();
}
let dm_east_top_way = AccessibilityLevel.None;
if (T(has("hookshot"))) {
dm_east_top_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_death_top_left_ledge(), top_left_ledge_way]), access_spectacle_rock_cave_right(), warp_way, worst([access_dm_east_top(), dm_east_top_way])]);
free("access_dm_west_top");
return result;
}
function access_spectacle_rock_cave_left() {
return access_spectacle_rock();
}
function access_spectacle_rock_cave_right() {
if (T(!T(check("access_spectacle_rock_cave_right")))) {
return AccessibilityLevel.None;
}
let result = best([access_spectacle_rock_cave_left(), access_dm_west_top()]);
free("access_spectacle_rock_cave_right");
return result;
}
function access_dm_east_top() {
if (T(!T(check("access_dm_east_top")))) {
return AccessibilityLevel.None;
}
let dm_west_top_way = AccessibilityLevel.None;
if (T(has("hookshot"))) {
dm_west_top_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_dm_west_top(), dm_west_top_way]), access_hookshot_dungeon(), access_fire_cave_top()]);
free("access_dm_east_top");
return result;
}
function access_fire_cave_top() {
if (T(!T(check("access_fire_cave_top")))) {
return AccessibilityLevel.None;
}
let result = best([access_dm_east_top(), access_fire_cave_bottom()]);
free("access_fire_cave_top");
return result;
}
function access_hookshot_dungeon() {
return access_dm_east_top();
}
function access_bouldering_ledge_right() {
if (T(!T(check("access_bouldering_ledge_right")))) {
return AccessibilityLevel.None;
}
let dm_east_top_way = AccessibilityLevel.None;
if (T(hasAll(["trod", "boots"]))) {
dm_east_top_way = true_for("glitched");
}
let bouldering_ledge_way = AccessibilityLevel.None;
if (T(hasAll(["merge"]))) {
bouldering_ledge_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_dm_east_top(), dm_east_top_way]), worst([access_bouldering_ledge_left(), bouldering_ledge_way])]);
free("access_bouldering_ledge_right");
return result;
}
function access_rosso_ore_mine() {
if (T(has("crack_rom"))) {
return AccessibilityLevel.Normal;
}
if (T(!T(check("access_rosso_ore_mine")))) {
return AccessibilityLevel.None;
}
let dm_east_top_way = AccessibilityLevel.None;
if (T(hasAll(["trod", "boots"]))) {
dm_east_top_way = true_for("glitched");
}
let bouldering_ledge_way = AccessibilityLevel.None;
if (T(hasAll(["nicebombs"]))) {
bouldering_ledge_way = true_for("glitched");
}
let result = best([worst([access_dm_east_top(), dm_east_top_way]), access_fire_cave_bottom(), worst([access_bouldering_ledge_left(), bouldering_ledge_way]), worst([access_bouldering_ledge_right(), bouldering_ledge_way])]);
free("access_rosso_ore_mine");
return result;
}
function access_fire_cave_center() {
if (T(!T(check("access_fire_cave_center")))) {
return AccessibilityLevel.None;
}
let fire_cave_middle_way = AccessibilityLevel.None;
if (T(has("merge"))) {
fire_cave_middle_way = AccessibilityLevel.Normal;
}
let result = best([access_fire_cave_top(), worst([access_fire_cave_middle(), fire_cave_middle_way])]);
free("access_fire_cave_center");
return result;
}
function access_fire_cave_middle() {
if (T(!T(check("access_fire_cave_middle")))) {
return AccessibilityLevel.None;
}
let fire_cave_center_way = AccessibilityLevel.None;
if (T(has("merge"))) {
fire_cave_center_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_fire_cave_center(), fire_cave_center_way]), access_bouldering_ledge_left(), access_bouldering_ledge_bottom()]);
free("access_fire_cave_middle");
return result;
}
function access_fire_cave_bottom() {
if (T(!T(check("access_fire_cave_bottom")))) {
return AccessibilityLevel.None;
}
let fire_cave_center_way = AccessibilityLevel.None;
if (T(has("merge"))) {
fire_cave_center_way = AccessibilityLevel.Normal;
}
let result = best([worst([access_fire_cave_center(), fire_cave_center_way]), access_rosso_ore_mine()]);
free("access_fire_cave_bottom");
return result;
}
function access_bouldering_ledge_left() {
if (T(!T(check("access_bouldering_ledge_left")))) {
return AccessibilityLevel.None;
}
let bouldering_ledge_way = AccessibilityLevel.None;
if (T(has("merge"))) {
bouldering_ledge_way = AccessibilityLevel.Normal;
}
let results = best([access_fire_cave_middle(), worst([access_bouldering_ledge_right(), bouldering_ledge_way])]);
free("access_bouldering_ledge_left");
return results;
}
function access_bouldering_ledge_bottom() {
if (T(!T(check("access_bouldering_ledge_bottom")))) {
return AccessibilityLevel.None;
}
let results = best([access_fire_cave_middle(), access_bouldering_ledge_left(), access_bouldering_ledge_right()]);
free("access_bouldering_ledge_bottom");
return results;
}
function access_floating_island_hyrule() {
if (T(has("crack_hyfi"))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function access_desert_palace() {
return AccessibilityLevel.None;
}
function reverseDP(section) {
let ret = AccessibilityLevel.Normal;
if (T((section == null))) {
section = 99;
} else {
section = tonumber(section);
}
if (T((section <= 0))) {
if (T(!T((A(attack(), () => has("srod")))))) {
return AccessibilityLevel.None;
}
}
if (T((section <= 1))) {
if (T(A(!T(attack()), () => !T((A(has("glitched"), () => hearts(9))))))) {
return AccessibilityLevel.None;
}
}
if (T((section === 2))) {
ret = true_for("glitched");
}
if (T((section <= 3))) {

}
if (T((section <= 4))) {

}
if (T((section <= 5))) {
if (T(!T(has("srod")))) {
return AccessibilityLevel.None;
}
}
if (T((section <= 6))) {
if (T(!T(hearts(9)))) {
return AccessibilityLevel.None;
}
}
if (T(!T(has("crack_desert_palace")))) {
return AccessibilityLevel.None;
}
return ret;
}
function DP(section) {
let back = reverseDP(section);
let fwd = AccessibilityLevel.None;
if (T((section == null))) {
section = 99;
} else {
section = tonumber(section);
}
if (T((access_desert_palace() === AccessibilityLevel.Normal))) {
fwd = AccessibilityLevel.Normal;
}
if (T((access_desert_palace() === AccessibilityLevel.SequenceBreak))) {
fwd = best([fwd, true_for("glitched")]);
}
if (T((section >= 1))) {
if (T(!T(has("srod")))) {
fwd = AccessibilityLevel.None;
}
if (T(!T(attack()))) {
fwd = AccessibilityLevel.None;
}
if (T(has("merge"))) {

} else if (T(has("trod"))) {
fwd = worst([fwd, true_for("hell")]);
} else {
return back;
}
}
if (T((section >= 2))) {
if (T(!T(dp_small_keys(2)))) {
return back;
}
if (T(!T(has("titansmitt")))) {
return back;
}
}
if (T((section >= 3))) {
if (T(!T(hearts(9)))) {
return back;
}
}
if (T((section >= 4))) {
if (T(!T(has("srod")))) {
fwd = AccessibilityLevel.None;
}
if (T(!T(attack()))) {
fwd = AccessibilityLevel.None;
}
if (T(has("merge"))) {

} else if (T(has("boots"))) {
fwd = worst([fwd, true_for("glitched")]);
} else {
return back;
}
}
if (T((section >= 5))) {
if (T(A(hasAll(["merge", "srod"]), () => dp_small_keys(4)))) {

} else if (T(hasAll(["boots", "trod"]))) {
fwd = worst([fwd, true_for("advanced")]);
} else {
return back;
}
}
if (T((section >= 6))) {
if (T(A(A(dp_big_key(), () => dp_small_keys(5)), () => has("bombs")))) {

} else if (T(A(A(dp_big_key(), () => dp_small_keys(5)), () => has("progression_enemies_on")))) {

} else if (T(has("trod"))) {
fwd = worst([fwd, true_for("advanced")]);
} else {
return back;
}
}
if (T((section >= 7))) {

}
return best([back, fwd]);
}
function access_desert_palace_weather_vane() {
return access_desert_palace();
}
function access_dark_palace() {
return AccessibilityLevel.None;
}
function access_dark_ruins() {
return access_dark_palace();
}
function access_ice_ruins_foyer() {
if (T(!T(check("access_ice_ruins_foyer")))) {
return AccessibilityLevel.None;
}
let center_way = AccessibilityLevel.None;
if (T(has("frod"))) {
center_way = AccessibilityLevel.Normal;
}
let result = best([worst([center_way, access_ice_ruins()])]);
free("access_ice_ruins_foyer");
return result;
}
function access_ldm_east_top() {
return access_ice_ruins_foyer();
}
function access_ice_ruins() {
if (T(!T(has("frod")))) {
return AccessibilityLevel.None;
}
return access_ice_ruins_foyer();
}
// ----- access_hyrule.lua -----
function access_desert() {
if (T(hasAll(["not_cracksanity", "merge", "quake_on"]))) {
return true;
}
if (T(weather_vane("wv_desert"))) {
return true;
}
if (T(A(hasAll(["cracksanity", "merge"]), () => hasAny(["crack_desert_north", "crack_desert_pillar_left", "crack_desert_pillar_right", "crack_desert_middle", "crack_desert_sw"])))) {
return true;
}
if (T(hasAll(["cracksanity", "merge", "crack_desert_palace", "scoot"]))) {
return true;
}
return false;
}
// ----- access_death_mountain.lua -----
function access_dm_west_base() {
if (T(has("power_glove"))) {
return true;
}
if (T(weather_vane("wv_death_hyrule"))) {
return true;
}
if (T(weather_vane("wv_hera"))) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
if (T(weather_vane_lorule("wv_treacherous_tower"))) {
return true;
}
if (T(A(has("hookshot"), () => (O(weather_vane_lorule("wv_death_lorule"), () => weather_vane_lorule("wv_ice")))))) {
return true;
}
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(has("crack_dm_west"))) {
return true;
}
if (T(A(has("crack_rom"), () => has("hookshot")))) {
return true;
}
}
return false;
}
function access_dm_west_top() {
if (T(A(access_dm_west_base(), () => has("merge")))) {
return true;
}
if (T(A(weather_vane("wv_death_hyrule"), () => has("merge")))) {
return true;
}
if (T(weather_vane("wv_hera"))) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
if (T(weather_vane_lorule("wv_treacherous_tower"))) {
return true;
}
if (T(A(has("hookshot"), () => (O(weather_vane_lorule("wv_death_lorule"), () => weather_vane_lorule("wv_ice")))))) {
return true;
}
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(has("crack_dm_west"))) {
return true;
}
if (T(hasAll(["crack_rom", "hookshot"]))) {
return true;
}
}
return false;
}
function adv_glitched_access_dm_west_top() {
if (T(access_dm_west_top())) {
return true;
}
if (T(hasAny(["bottle", "bluemail"]))) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
if (T(A(A(weather_vane_lorule("wv_treacherous_tower"), () => has("hookshot")), () => boost()))) {
return true;
}
}
return false;
}
function hell_access_dm_west_top() {
if (T(adv_glitched_access_dm_west_top())) {
return true;
}
if (T(A(A(notCracksanity(), () => weather_vane_lorule("wv_treacherous_tower")), () => hasAll(["merge", "quake_on", "hookshot", "bombs"])))) {
return true;
}
return false;
}
function access_dm_east_top() {
if (T(hasAll(["power_glove", "merge", "hookshot"]))) {
return true;
}
if (T(A(weather_vane("wv_death_hyrule"), () => hasAll(["merge", "hookshot"])))) {
return true;
}
if (T(A(weather_vane("wv_death_hyrule"), () => has("hookshot")))) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on", "hookshot"])))) {
if (T(weather_vane_lorule("wv_treacherous_tower"))) {
return true;
}
if (T(weather_vane_lorule("wv_death_lorule"))) {
return true;
}
if (T(weather_vane_lorule("wv_ice"))) {
return true;
}
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(hasAll(["crack_dm_west", "hookshot"]))) {
return true;
}
if (T(has("crack_rom"))) {
return true;
}
}
return false;
}
function adv_glitched_access_dm_east_top() {
if (T(access_dm_east_top())) {
return true;
}
if (T(A(hasAny(["bottle", "bluemail"]), () => has("hookshot")))) {
return true;
}
if (T(A(weather_vane("wv_hera"), () => has("hookshot")))) {
return true;
}
return false;
}
function access_dm_east_bottom() {
if (T(hasAll(["power_glove", "merge", "hookshot"]))) {
return true;
}
if (T(A(weather_vane("wv_death_hyrule"), () => hasAll(["merge", "hookshot"])))) {
return true;
}
if (T(A(weather_vane("wv_hera"), () => hasAll(["merge", "hookshot"])))) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on", "hookshot"])))) {
if (T(weather_vane_lorule("wv_treacherous_tower"))) {
return true;
}
if (T(weather_vane_lorule("wv_death_lorule"))) {
return true;
}
if (T(weather_vane_lorule("wv_ice"))) {
return true;
}
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(hasAll(["crack_dm_west", "hookshot"]))) {
return true;
}
if (T(has("crack_rom"))) {
return true;
}
}
return false;
}
function adv_glitched_access_dm_east_bottom() {
if (T(access_dm_east_bottom())) {
return true;
}
if (T(A(A(hasAny(["bottle", "bluemail"]), () => has("hookshot")), () => (O(has("merge"), () => (O(hasAll(["trod", "boots"]), () => has("nicebombs")))))))) {
return true;
}
if (T(A(A(weather_vane("wv_hera"), () => has("hookshot")), () => (O(hasAll(["trod", "boots"]), () => has("nicebombs")))))) {
return true;
}
return false;
}
function access_ldm_west() {
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
if (T(has("power_glove"))) {
return true;
}
if (T(weather_vane("wv_death_hyrule"))) {
return true;
}
if (T(weather_vane("wv_hera"))) {
return true;
}
}
if (T(weather_vane_lorule("wv_treacherous_tower"))) {
return true;
}
if (T(A(weather_vane_lorule("wv_death_lorule"), () => has("hookshot")))) {
return true;
}
if (T(A(weather_vane_lorule("wv_ice"), () => hasAll(["merge", "hookshot"])))) {
return true;
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(has("crack_lorule_dm_west"))) {
return true;
}
if (T(A(has("crack_rom_lorule"), () => has("hookshot")))) {
return true;
}
if (T(A(has("crack_lofi"), () => hasAll(["trod", "hookshot"])))) {
return true;
}
}
return false;
}
function glitched_access_ldm_west() {
if (T(access_ldm_west())) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
return true;
}
if (T(A(has("crack_lofi"), () => hasAll(["boots", "hookshot"])))) {
return true;
}
return false;
}
function access_ldm_east_base() {
if (T(A(notCracksanity(), () => hasAll(["merge", "hookshot", "quake_on"])))) {
if (T(hasAll(["power_glove"]))) {
return true;
}
if (T(weather_vane("wv_death_hyrule"))) {
return true;
}
if (T(weather_vane("wv_hera"))) {
return true;
}
}
if (T(weather_vane_lorule("wv_death_lorule"))) {
return true;
}
if (T(A(weather_vane_lorule("wv_ice"), () => has("merge")))) {
return true;
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(has("crack_rom_lorule"))) {
return true;
}
if (T(hasAll(["crack_lofi", "trod"]))) {
return true;
}
}
return false;
}
function glitched_access_ldm_east_base() {
if (T(access_ldm_east_base())) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on", "hookshot"])))) {
return true;
}
if (T(A(A(has("hookshot"), () => weather_vane_lorule("wv_treacherous_tower")), () => (O(boost(), () => has("trod")))))) {
return true;
}
if (T(A(hasAll(["cracksanity", "crack_lorule_dm_west", "hookshot", "merge"]), () => (O(boost(), () => has("trod")))))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_lofi", "boots", "merge"]))) {
return true;
}
return false;
}
function hell_access_ldm_east_base() {
if (T(glitched_access_ldm_east_base())) {
return true;
}
if (T(A(hasAll(["bombs", "hookshot"]), () => weather_vane_lorule("wv_treacherous_tower")))) {
return true;
}
if (T(hasAll(["bombs", "cracksanity", "crack_lorule_dm_west", "hookshot", "merge"]))) {
return true;
}
return false;
}
function access_ldm_east_top() {
if (T(notCracksanity())) {
if (T(hasAll(["power_glove", "merge", "hookshot", "quake_on"]))) {
return true;
}
if (T(A(weather_vane("wv_death_hyrule"), () => hasAll(["merge", "hookshot", "quake_on"])))) {
return true;
}
if (T(A(weather_vane("wv_hera"), () => hasAll(["hookshot", "merge", "quake_on"])))) {
return true;
}
}
if (T(A(weather_vane_lorule("wv_death_lorule"), () => has("merge")))) {
return true;
}
if (T(weather_vane_lorule("wv_ice"))) {
return true;
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(has("crack_rom_lorule"))) {
return true;
}
if (T(A(has("crack_lofi"), () => has("trod")))) {
return true;
}
}
return false;
}
function glitched_access_ldm_east_top() {
if (T(access_ldm_east_top())) {
return true;
}
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on", "hookshot"])))) {
return true;
}
if (T(A(A(has("hookshot"), () => weather_vane_lorule("wv_treacherous_tower")), () => (O(boost(), () => has("trod")))))) {
return true;
}
if (T(A(hasAll(["cracksanity", "crack_lorule_dm_west", "hookshot"]), () => (O(boost(), () => has("trod")))))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_lofi", "boots"]))) {
return true;
}
return false;
}
function hell_access_ldm_east_top() {
if (T(glitched_access_ldm_east_top())) {
return true;
}
if (T(A(hasAll(["bombs", "hookshot"]), () => weather_vane_lorule("wv_treacherous_tower")))) {
return true;
}
if (T(hasAll(["bombs", "cracksanity", "crack_lorule_dm_west", "hookshot"]))) {
return true;
}
return false;
}
// ----- access_lorule.lua -----
function access_central_lorule() {
if (T(A(A(notCracksanity(), () => has("merge")), () => hasAny(["quake_on", "crack_hc"])))) {
return true;
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(hasAny(["crack_lc", "crack_vacant_house", "crack_left_lorule_paradox", "crack_right_lorule_paradox", "crack_swamp_pillar_lorule", "crack_thieves_town"]))) {
return true;
}
}
if (T(O(O(O(O(weather_vane_lorule("wv_vacant_house"), () => weather_vane_lorule("wv_lorule_castle")), () => weather_vane_lorule("wv_thieves")), () => weather_vane_lorule("wv_blacksmith")), () => (A(weather_vane_lorule("wv_swamp"), () => hasAny(["hookshot", "flippers"])))))) {
return true;
}
return false;
}
function advanced_access_central_lorule() {
if (T(A(access_misery_mire(), () => advanced_misery_mire_oob()))) {
return true;
}
return false;
}
function hell_access_central_lorule() {
if (T(advanced_access_central_lorule())) {
return true;
}
if (T(A(access_misery_mire(), () => hell_misery_mire_oob()))) {
return true;
}
return false;
}
function access_dark_ruins() {
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
return true;
}
if (T(hasAll(["cracksanity", "merge"]))) {
if (T(O(hasAny(["crack_dark_ruins_pillar", "crack_kus_domain", "crack_dark_ruins_se"]), () => (hasAll(["crack_waterfall_lorule", "flippers"]))))) {
return true;
}
}
if (T(A(weather_vane_lorule("wv_dark"), () => (O(has("merge"), () => dark_palace()))))) {
return true;
}
return false;
}
function glitched_access_dark_ruins() {
if (T(access_dark_ruins())) {
return true;
}
if (T(A(A((access_lorule_graveyard() === AccessibilityLevel.Normal), () => boost()), () => hasAny(["flippers", "hookshot"])))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_lorule_hotfoot", "scroll", "nicebombs"]))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_lake_lorule", "flippers", "scroll", "nicebombs"]))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_river_lorule", "flippers", "scroll", "nicebombs"]))) {
return true;
}
if (T(A(weather_vane_lorule("wv_turtle"), () => hasAll(["flippers", "scroll", "nicebombs"])))) {
return true;
}
return false;
}
function advanced_access_dark_ruins() {
if (T(glitched_access_dark_ruins())) {
return true;
}
if (T(A(A((access_lorule_graveyard() === AccessibilityLevel.Normal), () => boost()), () => hasAny(["boots", "hookshot"])))) {
return true;
}
return false;
}
function hell_access_dark_ruins() {
if (T(advanced_access_dark_ruins())) {
return true;
}
if (T(A(A((access_lorule_graveyard() === AccessibilityLevel.Normal), () => hellBoost()), () => hasAny(["boots", "hookshot"])))) {
return true;
}
if (T(hasAll(["cracksanity", "crack_lorule_hotfoot", "scroll", "bombs"]))) {
return true;
}
return false;
}
function access_lorule_graveyard() {
if (T(A(A(A(A(notCracksanity(), () => hasAll(["merge", "quake_on"])), () => hasAny(["frod", "lamp"])), () => hs_small_key()), () => attack()))) {
return lampless();
}
if (T(A(hasAll(["cracksanity", "merge"]), () => hasAny(["crack_philosopher", "crack_graveyard_lorule"])))) {
return AccessibilityLevel.Normal;
}
if (T(weather_vane_lorule("wv_graveyard"))) {
return AccessibilityLevel.Normal;
}
return AccessibilityLevel.None;
}
function lampless_access_lorule_graveyard() {
if (T(A(A(notCracksanity(), () => hasAll(["merge", "quake_on", "frod"])), () => hs_small_key()))) {
return true;
}
return false;
}
function access_skull_woods_area() {
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
return true;
}
if (T(A(hasAll(["cracksanity", "merge"]), () => hasAny(["crack_n-shaped_house", "crack_skull_woods_pillar", "crack_destroyed_house"])))) {
return true;
}
if (T(weather_vane_lorule("wv_skull"))) {
return true;
}
return false;
}
function access_turtleWV() {
if (T(weather_vane_lorule("wv_turtle"))) {
return true;
}
if (T(hasAll(["not_cracksanity", "flippers", "quake_on", "merge"]))) {
return true;
}
if (T(A(hasAll(["cracksanity", "flippers", "irod", "merge"]), () => hasAny(["crack_lake_lorule", "crack_river_lorule", "crack_lorule_hotfoot"])))) {
return true;
}
return false;
}
function advanced_access_turtleWV() {
if (T(access_turtleWV())) {
return true;
}
if (T(A(hasAll(["not_cracksanity", "merge", "quake_on"]), () => fakeFlippers()))) {
return true;
}
if (T(A(A(hasAll(["cracksanity", "merge"]), () => has("crack_lorule_hotfoot")), () => fakeFlippers()))) {
return true;
}
if (T(A(advanced_access_dark_ruins(), () => fakeFlippers()))) {
return true;
}
return false;
}
function hell_access_turtleWV() {
if (T(advanced_access_turtleWV())) {
return true;
}
if (T(A(A(notCracksanity(), () => hasAll(["merge", "quake_on"])), () => beeFakeFlippers()))) {
return true;
}
if (T(A(A(hasAll(["cracksanity"]), () => has("crack_lorule_hotfoot")), () => beeFakeFlippers()))) {
return true;
}
if (T(A(hell_access_dark_ruins(), () => beeFakeFlippers()))) {
return true;
}
return false;
}
function enterTR() {
return A(hasAll(["irod", "merge"]), () => access_turtleWV());
}
function advanced_enterTR() {
return A(hasAll(["irod", "merge"]), () => advanced_access_turtleWV());
}
function hell_enterTR() {
return A(hasAll(["irod", "merge"]), () => hell_access_turtleWV());
}
function has_mire_prize() {
if (T(O(O(O(O(O(O(O(O(O(hasAll(["label_power_dp", "power"]), () => hasAll(["label_wisdom_dp", "wisdom"])), () => hasAll(["label_courage_dp", "courage"])), () => hasAll(["label_gulley_dp", "gulley"])), () => hasAll(["label_oren_dp", "oren"])), () => hasAll(["label_seres_dp", "seres"])), () => hasAll(["label_osfala_dp", "osfala"])), () => hasAll(["label_impa_dp", "impa"])), () => hasAll(["label_irene_dp", "irene"])), () => hasAll(["label_rosso_dp", "rosso"])))) {
return true;
}
return false;
}
function access_misery_mire() {
if (T(A(notCracksanity(), () => hasAll(["merge", "quake_on"])))) {
return true;
}
if (T(O(A(hasAll(["cracksanity", "merge"]), () => (O(hasAny(["crack_mire_exit", "crack_mire_pillar_right", "crack_mire_north", "crack_mire_middle", "crack_mire_sw"]), () => (hasAll(["crack_mire_pillar_left", "flippers"]))))), () => (A(has("crack_zaganaga"), () => has_mire_prize()))))) {
return true;
}
if (T(weather_vane_lorule("wv_mire"))) {
return true;
}
return false;
}
var dharkstare;
var access_death_cave_ledge;
var glitched_access_hera;
var glitched_access_dark_palace;
var advanced_access_hera;
var advanced_access_dark_palace;
var hell_access_hera;
var hell_access_dark_palace;
dharkstare = () => has("frod");
access_death_cave_ledge = () => access_death_west_ledge();
glitched_access_hera = advanced_access_hera = hell_access_hera = () => AccessibilityLevel.None;
glitched_access_dark_palace = advanced_access_dark_palace = hell_access_dark_palace = () => AccessibilityLevel.None;
// ----- entrées absentes du pack -----
access_ice_ruins_foyer = () => T(loruleDeathEastTop()) ? AccessibilityLevel.Normal : AccessibilityLevel.None;
access_ice_ruins = () => has("frod") ? access_ice_ruins_foyer() : AccessibilityLevel.None;
access_desert_palace_weather_vane = () => {
  if (has("bell") && has("wv_desert")) return AccessibilityLevel.Normal;
  if (!T(access_desert())) return AccessibilityLevel.None;
  if (has("merge") && has("srod") && has("scroll")) return AccessibilityLevel.Normal;
  return true_for("glitched");
};
access_desert_palace = () => has("srod") ? access_desert_palace_weather_vane() : AccessibilityLevel.None;
access_dark_ruins = () => { const r = darkRuins(); return r === true ? AccessibilityLevel.Normal : r || AccessibilityLevel.None; };
access_dark_palace = () => has("bombs") ? access_dark_ruins() : AccessibilityLevel.None;
// maison de la femme élégante : ouverte de l'intérieur, en arrivant par sa fissure
access_stylish_woman_house = () => has("crack_stylish_woman") ? AccessibilityLevel.Normal : AccessibilityLevel.None;
return { "DP": DP, "aarghus": aarghus, "access_amida_cave_lower": access_amida_cave_lower, "access_amida_cave_upper": access_amida_cave_upper, "access_bee_guy_house": access_bee_guy_house, "access_blacksmith_cave": access_blacksmith_cave, "access_blacksmith_house": access_blacksmith_house, "access_bouldering_ledge_bottom": access_bouldering_ledge_bottom, "access_bouldering_ledge_left": access_bouldering_ledge_left, "access_bouldering_ledge_right": access_bouldering_ledge_right, "access_bridge_shallow_water": access_bridge_shallow_water, "access_central_lorule": access_central_lorule, "access_cucco_dungeon": access_cucco_dungeon, "access_cucco_dungeon_ledge": access_cucco_dungeon_ledge, "access_cucco_house": access_cucco_house, "access_cucco_house_rear": access_cucco_house_rear, "access_dark_palace": access_dark_palace, "access_dark_ruins": access_dark_ruins, "access_death_bomb_cave": access_death_bomb_cave, "access_death_cave_ledge": access_death_cave_ledge, "access_death_fairy_cave": access_death_fairy_cave, "access_death_mountain_base": access_death_mountain_base, "access_death_second_floor": access_death_second_floor, "access_death_third_floor": access_death_third_floor, "access_death_top_left_ledge": access_death_top_left_ledge, "access_death_west_ledge": access_death_west_ledge, "access_death_wv_cave_left": access_death_wv_cave_left, "access_desert": access_desert, "access_desert_palace": access_desert_palace, "access_desert_palace_weather_vane": access_desert_palace_weather_vane, "access_dm_east_bottom": access_dm_east_bottom, "access_dm_east_top": access_dm_east_top, "access_dm_west_base": access_dm_west_base, "access_dm_west_top": access_dm_west_top, "access_donkey_cave_lower": access_donkey_cave_lower, "access_donkey_cave_upper": access_donkey_cave_upper, "access_eastern_palace": access_eastern_palace, "access_eastern_ruins": access_eastern_ruins, "access_eastern_ruins_bomb_cave_lower": access_eastern_ruins_bomb_cave_lower, "access_eastern_ruins_bomb_cave_upper": access_eastern_ruins_bomb_cave_upper, "access_eastern_ruins_east_ledge": access_eastern_ruins_east_ledge, "access_eastern_ruins_upper": access_eastern_ruins_upper, "access_ep_boss": access_ep_boss, "access_ep_boss_advanced": access_ep_boss_advanced, "access_ep_boss_glitched": access_ep_boss_glitched, "access_fire_cave_bottom": access_fire_cave_bottom, "access_fire_cave_center": access_fire_cave_center, "access_fire_cave_middle": access_fire_cave_middle, "access_fire_cave_top": access_fire_cave_top, "access_flippers_dungeon": access_flippers_dungeon, "access_floating_island_hyrule": access_floating_island_hyrule, "access_fortune_teller": access_fortune_teller, "access_ghosts": access_ghosts, "access_graveyard_ledge_cave": access_graveyard_ledge_cave, "access_graveyard_ledge_hyrule": access_graveyard_ledge_hyrule, "access_hera": access_hera, "access_hookshot_dungeon": access_hookshot_dungeon, "access_house_of_gales": access_house_of_gales, "access_house_of_gales_island": access_house_of_gales_island, "access_hyrule_castle_courtyard": access_hyrule_castle_courtyard, "access_hyrule_castle_dungeon": access_hyrule_castle_dungeon, "access_hyrule_castle_interior": access_hyrule_castle_interior, "access_hyrule_castle_left_room": access_hyrule_castle_left_room, "access_hyrule_castle_right_room": access_hyrule_castle_right_room, "access_hyrule_castle_roof": access_hyrule_castle_roof, "access_hyrule_field": access_hyrule_field, "access_ice_rod_cave": access_ice_rod_cave, "access_ice_ruins": access_ice_ruins, "access_ice_ruins_foyer": access_ice_ruins_foyer, "access_irene": access_irene, "access_item_seller_cave": access_item_seller_cave, "access_kakariko_item_shop": access_kakariko_item_shop, "access_kakariko_jail_cell": access_kakariko_jail_cell, "access_kakariko_village": access_kakariko_village, "access_lake_dark_cave": access_lake_dark_cave, "access_lake_hylia": access_lake_hylia, "access_lake_hylia_area": access_lake_hylia_area, "access_lakeside_item_shop": access_lakeside_item_shop, "access_ldm_east_base": access_ldm_east_base, "access_ldm_east_top": access_ldm_east_top, "access_ldm_west": access_ldm_west, "access_lorule_graveyard": access_lorule_graveyard, "access_lost_woods": access_lost_woods, "access_maiamai_cave": access_maiamai_cave, "access_master_sword_area": access_master_sword_area, "access_merge_mini_dungeon": access_merge_mini_dungeon, "access_milk_bar": access_milk_bar, "access_misery_mire": access_misery_mire, "access_moldorm_cave": access_moldorm_cave, "access_moldorm_cave_top": access_moldorm_cave_top, "access_moldorm_ledge": access_moldorm_ledge, "access_rosso_cave": access_rosso_cave, "access_rosso_house": access_rosso_house, "access_rosso_ore_mine": access_rosso_ore_mine, "access_sanctuary": access_sanctuary, "access_sanctuary_area": access_sanctuary_area, "access_sanctuary_church": access_sanctuary_church, "access_skull_woods_area": access_skull_woods_area, "access_southern_ruins": access_southern_ruins, "access_southern_ruins_bomb_cave": access_southern_ruins_bomb_cave, "access_southern_ruins_pillars": access_southern_ruins_pillars, "access_spectacle_rock": access_spectacle_rock, "access_spectacle_rock_cave_left": access_spectacle_rock_cave_left, "access_spectacle_rock_cave_right": access_spectacle_rock_cave_right, "access_stylish_woman_house": access_stylish_woman_house, "access_tornado_rod_dungeon": access_tornado_rod_dungeon, "access_turtleWV": access_turtleWV, "access_waterfall_cave": access_waterfall_cave, "access_waterfall_cave_shallow_water": access_waterfall_cave_shallow_water, "access_waterfall_ledge": access_waterfall_ledge, "access_well_lower": access_well_lower, "access_well_upper": access_well_upper, "access_witch_cave": access_witch_cave, "access_witch_house": access_witch_house, "access_woman_house": access_woman_house, "access_zora_domain": access_zora_domain, "access_zora_domain_area": access_zora_domain_area, "access_zora_river": access_zora_river, "adv_glitched_access_dm_east_bottom": adv_glitched_access_dm_east_bottom, "adv_glitched_access_dm_east_top": adv_glitched_access_dm_east_top, "adv_glitched_access_dm_west_top": adv_glitched_access_dm_west_top, "adv_th_statue_clip": adv_th_statue_clip, "advanced_access_central_lorule": advanced_access_central_lorule, "advanced_access_dark_palace": advanced_access_dark_palace, "advanced_access_dark_ruins": advanced_access_dark_ruins, "advanced_access_hera": advanced_access_hera, "advanced_access_turtleWV": advanced_access_turtleWV, "advanced_canEnterLC": advanced_canEnterLC, "advanced_enterTR": advanced_enterTR, "advanced_lc3F4F": advanced_lc3F4F, "advanced_misery_mire_oob": advanced_misery_mire_oob, "attack": attack, "attack_bowproof": attack_bowproof, "attack_iceproof": attack_iceproof, "barrier_skip": barrier_skip, "bawbs": bawbs, "beeBoost": beeBoost, "beeFakeFlippers": beeFakeFlippers, "best": best, "boom_hook_fire": boom_hook_fire, "boost": boost, "boulder": boulder, "break_skull": break_skull, "canBreakFloorTiles": canBreakFloorTiles, "canDestroyCurtain": canDestroyCurtain, "canEnterLC": canEnterLC, "canExtinguishTorches": canExtinguishTorches, "canGetLastUpgradeItem": canGetLastUpgradeItem, "canGreatSpin": canGreatSpin, "canUpgradeItemBombs": canUpgradeItemBombs, "canUpgradeItemBoomerang": canUpgradeItemBoomerang, "canUpgradeItemBow": canUpgradeItemBow, "canUpgradeItemFireRod": canUpgradeItemFireRod, "canUpgradeItemHammer": canUpgradeItemHammer, "canUpgradeItemHookshot": canUpgradeItemHookshot, "canUpgradeItemIceRod": canUpgradeItemIceRod, "canUpgradeItemSandRod": canUpgradeItemSandRod, "canUpgradeItemTornadoRod": canUpgradeItemTornadoRod, "can_finish": can_finish, "can_get_potions": can_get_potions, "can_hit_hog_1f_switch": can_hit_hog_1f_switch, "can_reach_final_boss": can_reach_final_boss, "can_skip_trials": can_skip_trials, "claimDesertPrize": claimDesertPrize, "count": count, "crack": crack, "crack_clip": crack_clip, "cracks": cracks, "cracksInspect": cracksInspect, "cutGrass": cutGrass, "darkRuins": darkRuins, "dark_palace": dark_palace, "dharkstare": dharkstare, "dp_big_key": dp_big_key, "dp_small_keys": dp_small_keys, "dungeon_escape": dungeon_escape, "eastern_compass": eastern_compass, "enterTR": enterTR, "ep_big_key": ep_big_key, "ep_small_keys": ep_small_keys, "escape": escape, "fakeFlippers": fakeFlippers, "farSwitch": farSwitch, "fire": fire, "fire_enemy": fire_enemy, "forceShowMaiamais": forceShowMaiamais, "gemesaur": gemesaur, "glitched_access_dark_palace": glitched_access_dark_palace, "glitched_access_dark_ruins": glitched_access_dark_ruins, "glitched_access_hera": glitched_access_hera, "glitched_access_ldm_east_base": glitched_access_ldm_east_base, "glitched_access_ldm_east_top": glitched_access_ldm_east_top, "glitched_access_ldm_west": glitched_access_ldm_west, "has": has, "hasAll": hasAll, "hasAny": hasAny, "hasNo": hasNo, "hasNone": hasNone, "has_amount": has_amount, "has_mire_prize": has_mire_prize, "hearts": hearts, "hellBoost": hellBoost, "hell_access_central_lorule": hell_access_central_lorule, "hell_access_dark_palace": hell_access_dark_palace, "hell_access_dark_ruins": hell_access_dark_ruins, "hell_access_dm_west_top": hell_access_dm_west_top, "hell_access_hera": hell_access_hera, "hell_access_ldm_east_base": hell_access_ldm_east_base, "hell_access_ldm_east_top": hell_access_ldm_east_top, "hell_access_turtleWV": hell_access_turtleWV, "hell_canEnterLC": hell_canEnterLC, "hell_enterTR": hell_enterTR, "hell_misery_mire_oob": hell_misery_mire_oob, "hell_th_statue_clip": hell_th_statue_clip, "hg_big_key": hg_big_key, "hg_small_keys": hg_small_keys, "hs_small_key": hs_small_key, "ice_compass": ice_compass, "inspect_crack_lorule": inspect_crack_lorule, "inspect_down_crack_lorule": inspect_down_crack_lorule, "ir_big_key": ir_big_key, "ir_small_keys": ir_small_keys, "knucklemaster": knucklemaster, "lampless": lampless, "lampless_access_lorule_graveyard": lampless_access_lorule_graveyard, "lc2F": lc2F, "lc_requirement": lc_requirement, "lc_small_keys": lc_small_keys, "lc_trials": lc_trials, "loruleDeathEastTop": loruleDeathEastTop, "ls_small_key": ls_small_key, "margomill": margomill, "misery_mire_zaganaga": misery_mire_zaganaga, "moldorm": moldorm, "motherMaiamai": motherMaiamai, "noAPConnection": noAPConnection, "notCracksanity": notCracksanity, "pd_big_key": pd_big_key, "pd_small_keys": pd_small_keys, "progression_enemies_floor": progression_enemies_floor, "ravio_shop": ravio_shop, "reverseDP": reverseDP, "rupees": rupees, "sanctuary": sanctuary, "shield": shield, "shieldRodClip": shieldRodClip, "shielded_switch": shielded_switch, "sp_big_key": sp_big_key, "sp_small_keys": sp_small_keys, "stun": stun, "sw_big_key": sw_big_key, "sw_small_keys": sw_small_keys, "switch": switch_, "switchBootless": switchBootless, "thB1B2DoorsOpen": thB1B2DoorsOpen, "thB1DoorOpen": thB1DoorOpen, "thB2DoorOpen": thB2DoorOpen, "thDrainWaterB3": thDrainWaterB3, "thEscape": thEscape, "thEscapeEquipment": thEscapeEquipment, "th_big_key": th_big_key, "th_small_keys": th_small_keys, "tr_big_key": tr_big_key, "tr_small_keys": tr_small_keys, "true_for": true_for, "tt_big_key": tt_big_key, "tt_small_key": tt_small_key, "turtleLake": turtleLake, "warpHyrule": warpHyrule, "warpLorule": warpLorule, "weather_vane": weather_vane, "weather_vane_lorule": weather_vane_lorule, "worst": worst, "yg_requirement": yg_requirement, "yuga2": yuga2, "yuga_eastern": yuga_eastern };
};
