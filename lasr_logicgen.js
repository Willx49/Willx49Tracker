// Traduit automatiquement de la logique du pack PopTracker lasr_brooty (scripts/logic.lua, rooms.lua).
window.ALASRLogic = function (env) {
const { Tracker, tonumber, T, A, O } = env;
// ----- logic.lua -----
function has(item, amount) {
let count = Tracker.ProviderCountForCode(item);
amount = tonumber(amount);
if (T(!T(amount))) {
return (count > 0);
} else {
return (count >= amount);
}
}
function advanced() {
return has("l_adv");
}
function glitched() {
return has("l_gli");
}
function badpets() {
return has("badpets");
}
function freebook() {
return has("freebook");
}
function sword() {
return has("sword");
}
function sword2() {
return has("sword2");
}
function shield() {
return has("shield");
}
function mirror() {
return has("shield2");
}
function bracelet() {
return has("bracelet");
}
function bracelet2() {
return has("bracelet2");
}
function flippers() {
return has("flippers");
}
function hookshot() {
return has("hs");
}
function feather() {
return has("feather");
}
function boots() {
return has("boots");
}
function ocarina() {
return has("ocarina");
}
function bow() {
return has("bow");
}
function shovel() {
return has("shovel");
}
function arrows() {
return has("bow");
}
function rod() {
return has("rod");
}
function boomerang() {
return has("boomerang");
}
function bombs() {
return has("bombs");
}
function powder() {
return has("powder");
}
function dashjump() {
return (A(feather(), () => boots()));
}
function farm() {
return (O(O(O(O(O(bracelet(), () => sword()), () => rod()), () => boomerang()), () => k_octorok()), () => shovel()));
}
function instruments() {
return (A(A(A(A(A(A(A(has("cello"), () => has("conch")), () => has("bell")), () => has("harp")), () => has("marimba")), () => has("triangle")), () => has("organ")), () => has("drum")));
}
function rooster() {
return has("flyingrooster");
}
function bowwow() {
return has("bowwow");
}
function bottle() {
return has("bottles");
}
function k_3oak() {
return (O(O(O(O(sword(), () => shield()), () => arrows()), () => rod()), () => boomerang()));
}
function k_mimic() {
return sword();
}
function k_bat() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_bombred() {
return (O(O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => hookshot()), () => rod()), () => boomerang()));
}
function k_bombgreen() {
return (O(O(O(O(sword(), () => shield()), () => arrows()), () => bombs()), () => rod()));
}
function k_crow() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_darknut() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_flower() {
return (O(O(O(bowwow(), () => (A(hookshot(), () => (O(O(O(sword(), () => powder()), () => arrows()), () => bombs()))))), () => rod()), () => boomerang()));
}
function k_flowerbig() {
return (O(O(O(bowwow(), () => (A(hookshot(), () => (O(O(sword(), () => arrows()), () => bombs()))))), () => rod()), () => boomerang()));
}
function k_gibdo() {
return (O(O(O(sword(), () => arrows()), () => bombs()), () => boomerang()));
}
function k_goblin() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_goblin_heavy() {
return (O(k_goblin(), () => bracelet()));
}
function k_hardhat() {
return bombs();
}
function k_hardhat_pit() {
return (O(O(O(O(k_hardhat(), () => sword()), () => shield()), () => hookshot()), () => boomerang()));
}
function k_helmasaur() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_helmasaur_heavy() {
return (O(k_helmasaur(), () => bracelet()));
}
function k_keese() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_keese_heavy() {
return (O(k_keese(), () => bracelet()));
}
function k_likelike() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_bomber() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_minimoldorm() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_moblinspear() {
return (O(O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()), () => mirror()));
}
function k_moblinshield() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_octorok() {
return (O(O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()), () => mirror()));
}
function k_orb() {
return (O(O(O(O(O(sword(), () => hookshot()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_pairodd() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_pol() {
return (O(O(O(arrows(), () => bombs()), () => rod()), () => (A(has("ocarina"), () => has("ballad")))));
}
function k_pol_heavy() {
return (O(k_pol(), () => bracelet()));
}
function k_rope() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_rope_heavy() {
return (O(k_rope(), () => bracelet()));
}
function k_shyguy() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_spiny() {
return (A(shield(), () => (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()))));
}
function k_spiny_pit() {
return (O(O(k_spiny(), () => shield()), () => sword()));
}
function k_stalfos() {
return (O(O(O(sword(), () => arrows()), () => bombs()), () => boomerang()));
}
function k_stalfos_pit() {
return (O(O(O(O(O(k_stalfos(), () => powder()), () => hookshot()), () => rod()), () => bottle()), () => shovel()));
}
function k_stalfosyellow() {
return (O(O(O(sword(), () => arrows()), () => bombs()), () => boomerang()));
}
function k_stalfosred() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => boomerang()), () => mirror()));
}
function k_stalfosred_pit() {
return (O(O(O(O(O(k_stalfosred(), () => powder()), () => hookshot()), () => rod()), () => bottle()), () => shovel()));
}
function k_stalfosspear() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => boomerang()), () => mirror()));
}
function k_stalfosspear_heavy() {
return (O(k_stalfosspear(), () => bracelet()));
}
function k_sstalfos() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => boomerang()), () => rod()));
}
function k_star() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_urchin() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_vire() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_tektite() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_wizzrobe() {
return (O(O(O(arrows(), () => bombs()), () => rod()), () => boomerang()));
}
function k_wizzrobe_pit() {
return (O(O(O(hookshot(), () => boomerang()), () => sword()), () => shield()));
}
function k_zolg() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_zolg_heavy() {
return (O(k_zolg(), () => bracelet()));
}
function k_zolr() {
return (O(O(O(O(O(sword(), () => powder()), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_zolr_heavy() {
return (O(k_zolr(), () => bracelet()));
}
function k_zolr_pit() {
return (O(k_zolr(), () => shield()));
}
function k_grimcreeper() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_armos() {
return (A((O(sword(), () => arrows())), () => feather()));
}
function k_blaino() {
return sword();
}
function k_octopus() {
return (O(O(O(O(sword(), () => arrows()), () => boomerang()), () => rod()), () => bombs()));
}
function k_blob() {
return (A(powder(), () => sword()));
}
function k_cueball() {
return (O(O(O(sword(), () => arrows()), () => bombs()), () => boomerang()));
}
function k_dodongo() {
return bombs();
}
function k_gohma() {
return (O(arrows(), () => (A(hookshot(), () => (O(O(O(sword(), () => bombs()), () => rod()), () => boomerang()))))));
}
function k_hinox() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_kmoblin() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_lanmola() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_masterstalfos() {
return (A((O(sword(), () => boomerang())), () => bombs()));
}
function k_bones() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_smasher() {
return bracelet();
}
function k_stonehinox() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_turtle() {
return bombs();
}
function k_rover() {
return bracelet();
}
function k_evilorb() {
return (O(O(O(sword(), () => arrows()), () => rod()), () => boomerang()));
}
function k_moldorm() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_genie() {
return (A((O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang())), () => bracelet()));
}
function k_slimeeye() {
return (A(sword(), () => boots()));
}
function k_angler() {
return sword();
}
function k_slimeeel() {
return (A(hookshot(), () => (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()))));
}
function k_facade() {
return bombs();
}
function k_evileagle() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_hothead() {
return rod();
}
function k_nightmarezol() {
return powder();
}
function k_nightmareagahnim() {
return (O(sword(), () => bottle()));
}
function k_nightmaremoldorm() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_nightmareganon() {
return sword();
}
function k_nightmarelanmola() {
return (O(O(O(O(sword(), () => arrows()), () => bombs()), () => rod()), () => boomerang()));
}
function k_dethl() {
return (O(O(arrows(), () => rod()), () => boomerang()));
}
function k_nightmare() {
return (A(A(A(A(A(A(A(egg(), () => (O(has("lens"), () => freebook()))), () => k_nightmarezol()), () => k_nightmareagahnim()), () => k_nightmaremoldorm()), () => k_nightmareganon()), () => k_nightmarelanmola()), () => k_dethl()));
}
function bush() {
return (O(O(O(O(O(sword(), () => powder()), () => bracelet()), () => bombs()), () => rod()), () => boomerang()));
}
function crystal() {
return (O(sword(), () => bombs()));
}
function crystal_switch() {
return (O(O(O(O(O(sword(), () => bombs()), () => bow()), () => hookshot()), () => boomerang()), () => rod()));
}
function pot() {
return (O(O(bracelet(), () => bombs()), () => sword2()));
}
function rock() {
return bracelet();
}
function skull() {
return bracelet();
}
function obstacle() {
return (A(boots(), () => (O(sword(), () => shield()))));
}
function water() {
return (O(flippers(), () => rooster()));
}
function switch_() {
return (O(O(O(O(O(sword(), () => arrows()), () => bombs()), () => hookshot()), () => rod()), () => boomerang()));
}
function switchfar() {
return (O(O(O(O(O(arrows(), () => bombs()), () => hookshot()), () => rod()), () => boomerang()), () => has("sword", 2)));
}
function skew() {
return (A(hookshot(), () => (O(O(O(bombs(), () => feather()), () => sword()), () => shovel()))));
}
function steal() {
return (A(sword(), () => has("s_swordsteal")));
}
function bomb_arrows() {
return A(bombs(), () => bow());
}
function advanced() {
return has("l_adv");
}
function anglertunnel() {
return (O((A(A(A((O(bracelet(), () => has("openmabe"))), () => crystal()), () => (O(obstacle(), () => rooster()))), () => has("angler"))), () => (A((O(bracelet(), () => has("openmabe"))), () => water()))));
}
function anglertunnel_g() {
return (O(anglertunnel(), () => (A(A(bracelet(), () => feather()), () => sword()))));
}
function animal() {
return (A((O(bracelet(), () => has("openmabe"))), () => (O(O(hookshot(), () => obstacle()), () => water()))));
}
function armosmaze() {
return (A(bracelet(), () => (O(O(hookshot(), () => obstacle()), () => water()))));
}
function beach() {
return (O(O(O(k_urchin(), () => shield()), () => bush()), () => has("openmabe")));
}
function bottlegrotto() {
return (A(swamp(), () => (O(k_flower(), () => bracelet()))));
}
function bottlegrotto_adv() {
return (O(bottlegrotto(), () => (A(swamp_adv(), () => (O(k_flower(), () => bracelet()))))));
}
function bottlegrotto_classic() {
return (A(swamp(), () => k_flower()));
}
function bottlegrotto_classic_adv() {
return (O(bottlegrotto_classic(), () => (A(swamp_adv(), () => k_flower()))));
}
function bridge() {
return bracelet();
}
function catfishmaw() {
return (A((O(bracelet(), () => has("openmabe"))), () => flippers()));
}
function catfishmaw_g() {
return (O(catfishmaw(), () => (A(A(A(A(bracelet(), () => dashjump()), () => rooster()), () => ocarina()), () => has("fish")))));
}
function colordungeon() {
return bracelet();
}
function desert() {
return (A(A((O(bracelet(), () => has("openmabe"))), () => (O(O(hookshot(), () => obstacle()), () => water()))), () => bush()));
}
function dreamshrine() {
return bracelet();
}
function dreamshrine_g() {
return (O(dreamshrine(), () => (A(A(bush(), () => dashjump()), () => bombs()))));
}
function eagletower() {
return (A(A(A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => water()), () => has("angler")), () => (O((A(feather(), () => hookshot())), () => rooster()))), () => has("bird")));
}
function eagletower_a() {
return (O(eagletower(), () => (A(A(A(A(A(A(bracelet(), () => crystal()), () => (O(O(skew(), () => rooster()), () => obstacle()))), () => water()), () => has("angler")), () => (O((A(feather(), () => hookshot())), () => rooster()))), () => has("bird")))));
}
function eagletower_g() {
return (O(eagletower_a(), () => (A(A(A(A(feather(), () => rooster()), () => bush()), () => boots()), () => has("bird")))));
}
function egg() {
return (A(A(A(bracelet(), () => has("ocarina")), () => has("ballad")), () => instruments()));
}
function faceshrine() {
return (A(A(river(), () => (O(hookshot(), () => rooster()))), () => (O((A(has("face"), () => has("dungeon_er_off"))), () => (A(has("dungeon_er_on"), () => fs_dungeon()))))));
}
function faceshrine_g1() {
return (O(faceshrine(), () => (A(A(A(A(A(armosmaze(), () => bracelet()), () => boots()), () => feather()), () => sword()), () => has("face")))));
}
function faceshrine_g2() {
return (A(A(bracelet(), () => rooster()), () => feather()));
}
function ghostgrave() {
return bracelet();
}
function ghosthouse() {
return bracelet();
}
function heights() {
return bracelet();
}
function heights_g() {
return (bracelet());
}
function f_out() {
return (A(bracelet(), () => feather()));
}
function kanalet() {
return (A(bracelet(), () => feather()));
}
function keycavern() {
return (A(A(bracelet(), () => (O(feather(), () => water()))), () => has("slime")));
}
function mabe() {
return true;
}
function write() {
return (A((O(bush(), () => has("openmabe"))), () => (O(O(feather(), () => rooster()), () => hookshot()))));
}
function plains() {
return (O(bracelet(), () => has("openmabe")));
}
function pothole() {
return (bracelet());
}
function pothole2() {
return has("goldleaf", 5);
}
function rapids() {
return O((A(bracelet(), () => hookshot())), () => (A(water(), () => (O(bracelet(), () => has("openmabe"))))));
}
function river() {
return (A((O(bracelet(), () => has("openmabe"))), () => water()));
}
function signmaze() {
return (A(bracelet(), () => hookshot()));
}
function swamp() {
return (O((A(bush(), () => (O(O(feather(), () => rooster()), () => powder())))), () => bracelet()));
}
function swamp_adv() {
return (A(A(bush(), () => hookshot()), () => (O(O(sword(), () => shovel()), () => boots()))));
}
function tailcave() {
return has("tail");
}
function taltal_east_0() {
return (A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))));
}
function taltal_east_0_a() {
return (O(taltal_east_0(), () => (A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()))));
}
function taltal_east_0_g() {
return (O(taltal_east_0_a(), () => (A(A(bracelet(), () => crystal()), () => rooster()))));
}
function taltal_east_1() {
return (A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => water()), () => has("angler")));
}
function taltal_east_1_a() {
return (O(taltal_east_1(), () => (A(A(A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()), () => water()), () => has("angler")))));
}
function taltal_east_1_g() {
return (O(taltal_east_1_a(), () => (A(A(A(feather(), () => bush()), () => rooster()), () => boots()))));
}
function taltal_east_2() {
return (A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => (O(rooster(), () => water()))), () => has("angler")));
}
function taltal_east_2_a() {
return (O(taltal_east_2(), () => (A(A(A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()), () => water()), () => has("angler")))));
}
function taltal_east_2_g() {
return (O(taltal_east_2_a(), () => (A(A(A(A(bracelet(), () => crystal()), () => rooster()), () => water()), () => has("angler")))));
}
function taltal_river() {
return (A((O(bracelet(), () => has("openmabe"))), () => water()));
}
function taltal_west_0() {
return (A(A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => water()), () => has("angler")), () => (O(hookshot(), () => rooster()))));
}
function taltal_west_0_a() {
return (O(taltal_west_0(), () => (A(A(A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()), () => water()), () => has("angler")))));
}
function taltal_west_0_g() {
return (O(taltal_west_0_a(), () => (A(A(bush(), () => rooster()), () => feather()))));
}
function taltal_west_1() {
return (A(A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => water()), () => has("angler")), () => (O(hookshot(), () => rooster()))));
}
function taltal_west_1_a() {
return (O(taltal_west_1(), () => (A(A(A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()), () => water()), () => has("angler")))));
}
function taltal_west_1_g() {
return (O(taltal_west_1_a(), () => (A(A(bush(), () => rooster()), () => feather()))));
}
function taltal_west_2() {
return (A(A(A(A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => water()), () => has("angler")), () => (O(hookshot(), () => rooster()))), () => mirror()), () => bombs()));
}
function taltal_west_2_a() {
return (O(taltal_west_2(), () => (A(A(A(A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()), () => mirror()), () => water()), () => has("angler")))));
}
function taltal_west_2_g() {
return (O(taltal_west_2_a(), () => (A(A(bush(), () => rooster()), () => feather()))));
}
function tracy() {
return bracelet();
}
function turtlerock() {
return (A(A(A(A(A(A(A(A(A(A(bracelet(), () => crystal()), () => (O(obstacle(), () => rooster()))), () => water()), () => has("angler")), () => (O(hookshot(), () => rooster()))), () => mirror()), () => bombs()), () => has("ocarina")), () => has("soul")), () => k_turtle()));
}
function turtlerock_a() {
return (O(turtlerock(), () => (A(A(A(A(A(A(A(A(A(bracelet(), () => crystal()), () => hookshot()), () => feather()), () => mirror()), () => water()), () => has("angler")), () => has("ocarina")), () => has("soul")), () => k_turtle()))));
}
function turtlerock_g() {
return (O(turtlerock_a(), () => (A(A(A(A(A(bush(), () => rooster()), () => feather()), () => has("ocarina")), () => has("soul")), () => k_turtle()))));
}
function wasteland() {
return O(bracelet(), () => (A((O(bush(), () => has("openmabe"))), () => (O(O(feather(), () => rooster()), () => hookshot())))));
}
function woods() {
return (O(bush(), () => has("openmabe")));
}
function dampe11() {
return (A(bowwow(), () => has("horn")));
}
function dampe12() {
return (dampe11());
}
function dampe13() {
return (A(dampe12(), () => has("bell")));
}
function dampe14() {
return (A(dampe13(), () => has("bell")));
}
function dampe21() {
return (A(dampe13(), () => has("bell")));
}
function dampe22() {
return (A(dampe14(), () => has("harp")));
}
function dampe23() {
return (A(A(dampe13(), () => has("marimba")), () => (O((A(has("organ"), () => (O(has("harp"), () => has("armor2"))))), () => (A(has("drum"), () => d0_clear()))))));
}
function dampe24() {
return (A(A(A(A(dampe23(), () => has("marimba")), () => flippers()), () => k_gohma()), () => k_masterstalfos()));
}
function dampe31() {
return (A(dampe23(), () => has("triangle")));
}
function dampe32() {
return (A(dampe31(), () => has("triangle")));
}
function dampe33() {
return (A(A(dampe32(), () => has("organ")), () => bombs()));
}
function dampe34() {
return (A(dampe33(), () => has("drum")));
}
function goriya() {
return (A((O(O(shovel(), () => bow()), () => rod())), () => (O(O(O(boomerang(), () => sword()), () => bracelet()), () => (A(shovel(), () => rod()))))));
}
function tc_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd1"), () => has("bgd1")), () => has("kcd1")), () => has("atd1")), () => has("cmd1")), () => has("fsd1")), () => has("etd1")), () => has("trd1")), () => has("cdd1")));
}
function bg_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd2"), () => has("bgd2")), () => has("kcd2")), () => has("atd2")), () => has("cmd2")), () => has("fsd2")), () => has("etd2")), () => has("trd2")), () => has("cdd2")));
}
function kc_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd3"), () => has("bgd3")), () => has("kcd3")), () => has("atd3")), () => has("cmd3")), () => has("fsd3")), () => has("etd3")), () => has("trd3")), () => has("cdd3")));
}
function at_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd4"), () => has("bgd4")), () => has("kcd4")), () => has("atd4")), () => has("cmd4")), () => has("fsd4")), () => has("etd4")), () => has("trd4")), () => has("cdd4")));
}
function cm_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd5"), () => has("bgd5")), () => has("kcd5")), () => has("atd5")), () => has("cmd5")), () => has("fsd5")), () => has("etd5")), () => has("trd5")), () => has("cdd5")));
}
function fs_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd6"), () => has("bgd6")), () => has("kcd6")), () => has("atd6")), () => has("cmd6")), () => has("fsd6")), () => has("etd6")), () => has("trd6")), () => has("cdd6")));
}
function et_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd7"), () => has("bgd7")), () => has("kcd7")), () => has("atd7")), () => has("cmd7")), () => has("fsd7")), () => has("etd7")), () => has("trd7")), () => has("cdd7")));
}
function tr_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd8"), () => has("bgd8")), () => has("kcd8")), () => has("atd8")), () => has("cmd8")), () => has("fsd8")), () => has("etd8")), () => has("trd8")), () => has("cdd8")));
}
function cd_dungeon() {
return (O(O(O(O(O(O(O(O(has("tcd0"), () => has("bgd0")), () => has("kcd0")), () => has("atd0")), () => has("cmd0")), () => has("fsd0")), () => has("etd0")), () => has("trd0")), () => has("cdd0")));
}
// ----- rooms.lua -----
function has(item, amount) {
let count = Tracker.ProviderCountForCode(item);
amount = tonumber(amount);
if (T(!T(amount))) {
return (count > 0);
} else {
return (count >= amount);
}
}
function d1_6f() {
return (A(d1_8d(), () => has("d1sk", 3)));
}
function d1_8d() {
return tailcave();
}
function d2_2f() {
return (A(A(d2_4c(), () => pot()), () => (O(feather(), () => (A(rooster(), () => badpets()))))));
}
function d2_4c() {
return (A(A(A(A(d2_7d(), () => crystal_switch()), () => (O(feather(), () => (A(rooster(), () => badpets()))))), () => k_hinox()), () => has("d2sk", 3)));
}
function d2_4g() {
return (A(A(A(A(A(A(d2_2f(), () => (O(bracelet(), () => (A(boots(), () => feather()))))), () => pot()), () => k_zolr_heavy()), () => k_pol_heavy()), () => has("d2sk", 5)), () => has("d2bk")));
}
function d2_7d() {
return (O(rod(), () => powder()));
}
function d2_8c() {
return bottlegrotto();
}
function d3_3g() {
return (d3_4b());
}
function d3_4b() {
return (A(d3_7b(), () => (O(obstacle(), () => k_zolg()))));
}
function d3_4c() {
return (d3_4b());
}
function d3_7b() {
return (bracelet());
}
function d3_8b() {
return keycavern();
}
function d3_8g() {
return (A(A(A(d3_4c(), () => dashjump()), () => k_pairodd()), () => has("d3sk", 8)));
}
function d4_4c() {
return (A(d4_4e(), () => (O(O(flippers(), () => feather()), () => (A(A(has("d4sk", 5), () => k_cueball()), () => k_zolr()))))));
}
function d4_4e() {
return (A(A(A(has("d4sk", 3), () => k_spiny()), () => k_zolr()), () => (O(dashjump(), () => (A(badpets(), () => rooster()))))));
}
function d4_4e_adv() {
return (O(d4_4e(), () => (A(A(A(A(has("d4sk", 3), () => k_spiny()), () => k_zolr()), () => (O(feather(), () => flippers()))), () => (A((O(O(O(feather(), () => boots()), () => bombs()), () => (A(shovel(), () => sword())))), () => hookshot()))))));
}
function d4_4e_gli() {
return (O(d4_4e_adv(), () => (A(A((O(O(sword(), () => bow()), () => rod())), () => bombs()), () => dashjump()))));
}
function d4_5b() {
return (A(A(d4_4e(), () => flippers()), () => has("d4sk", 5)));
}
function d4_5g() {
return dashjump();
}
function d4_6c() {
return (A(A(A(d4_4c(), () => d4_4e()), () => flippers()), () => feather()));
}
function d4_8d() {
return anglertunnel();
}
function d5_3e() {
return (O((A(A(A(A(d5_7f(), () => k_gohma()), () => hookshot()), () => feather()), () => has("d5sk", 3))), () => (A(A(d5_5g(), () => feather()), () => k_star()))));
}
function d5_5g() {
return (O((A(A(A(d5_7f(), () => k_stalfosyellow()), () => k_stalfosred()), () => (O(k_masterstalfos(), () => has("faststalfos"))))), () => (A(A(A(A((O((A(A(A(A(d5_7f(), () => k_gohma()), () => hookshot()), () => feather()), () => has("d5sk", 3))), () => (A(feather(), () => k_star())))), () => has("d5sk", 3)), () => hookshot()), () => feather()), () => k_star()))));
}
function d5_7f() {
return has("d5sk", 1);
}
function d5_8h() {
return catfishmaw();
}
function d6_2a() {
return (A(A(A(faceshrine(), () => bracelet2()), () => (O(O(O(O(bombs(), () => boomerang()), () => hookshot()), () => bow()), () => sword2()))), () => pot()));
}
function d6_3a() {
return (A(bracelet(), () => (O(O(O(O(O(bracelet2(), () => arrows()), () => rod()), () => bombs()), () => boomerang()), () => hookshot()))));
}
function d6_4h() {
return (A(A(A(d6_5d(), () => has("d6sk", 2)), () => bracelet2()), () => feather()));
}
function d6_5d() {
return (A(A(A(has("d6sk", 1), () => bombs()), () => bracelet2()), () => feather()));
}
function d6_8d() {
return (A(A(river(), () => has("face")), () => (O(hookshot(), () => rooster()))));
}
function d7_2f() {
return (A(A(A(A(d7_2d(), () => k_3oak()), () => hookshot()), () => bombs()), () => has("d7bk")));
}
function d7_2d() {
return has("d7sk");
}
function d7_collapse() {
return (A(d7_2d(), () => crystal()));
}
function d7_8b() {
return eagletower();
}
function d8_4c() {
return (A(feather(), () => (O(rod(), () => (A(has("d8sk", 3), () => k_zolg()))))));
}
function d8_4c_adv() {
return (O(d8_4c(), () => (A(A(has("d8sk", 1), () => feather()), () => bomb_arrows()))));
}
function d8_6b() {
return (O(d8_4c(), () => (A(A(k_vire(), () => k_rope()), () => k_hinox()))));
}
function d8_6b_adv() {
return (O(d8_4c_adv(), () => (A(A(k_vire(), () => k_rope()), () => k_hinox()))));
}
function d8_owl_smasher() {
return A(A(feather(), () => (O(pot(), () => (A(rooster, () => badpets()))))), () => has("d8beak"));
}
function d8_8d() {
return (O(O(turtlerock(), () => turtlerock_a()), () => turtlerock_g()));
}
function d0_8c() {
return colordungeon();
}
function d0_6d(outOfLogic) {
if (T(outOfLogic)) {
return (A(A(k_goblin_heavy(), () => has("d0sk", 1)), () => k_stonehinox()));
}
return (A(A(k_goblin_heavy(), () => has("d0sk", 2)), () => k_stonehinox()));
}
function d0_clear() {
return (O((A(A(A(k_evilorb(), () => has("d0bk")), () => has("d0sk", 3)), () => switch_())), () => has("armor2")));
}
return { "advanced": advanced, "anglertunnel": anglertunnel, "anglertunnel_g": anglertunnel_g, "animal": animal, "armosmaze": armosmaze, "arrows": arrows, "at_dungeon": at_dungeon, "badpets": badpets, "beach": beach, "bg_dungeon": bg_dungeon, "bomb_arrows": bomb_arrows, "bombs": bombs, "boomerang": boomerang, "boots": boots, "bottle": bottle, "bottlegrotto": bottlegrotto, "bottlegrotto_adv": bottlegrotto_adv, "bottlegrotto_classic": bottlegrotto_classic, "bottlegrotto_classic_adv": bottlegrotto_classic_adv, "bow": bow, "bowwow": bowwow, "bracelet": bracelet, "bracelet2": bracelet2, "bridge": bridge, "bush": bush, "catfishmaw": catfishmaw, "catfishmaw_g": catfishmaw_g, "cd_dungeon": cd_dungeon, "cm_dungeon": cm_dungeon, "colordungeon": colordungeon, "crystal": crystal, "crystal_switch": crystal_switch, "d0_6d": d0_6d, "d0_8c": d0_8c, "d0_clear": d0_clear, "d1_6f": d1_6f, "d1_8d": d1_8d, "d2_2f": d2_2f, "d2_4c": d2_4c, "d2_4g": d2_4g, "d2_7d": d2_7d, "d2_8c": d2_8c, "d3_3g": d3_3g, "d3_4b": d3_4b, "d3_4c": d3_4c, "d3_7b": d3_7b, "d3_8b": d3_8b, "d3_8g": d3_8g, "d4_4c": d4_4c, "d4_4e": d4_4e, "d4_4e_adv": d4_4e_adv, "d4_4e_gli": d4_4e_gli, "d4_5b": d4_5b, "d4_5g": d4_5g, "d4_6c": d4_6c, "d4_8d": d4_8d, "d5_3e": d5_3e, "d5_5g": d5_5g, "d5_7f": d5_7f, "d5_8h": d5_8h, "d6_2a": d6_2a, "d6_3a": d6_3a, "d6_4h": d6_4h, "d6_5d": d6_5d, "d6_8d": d6_8d, "d7_2d": d7_2d, "d7_2f": d7_2f, "d7_8b": d7_8b, "d7_collapse": d7_collapse, "d8_4c": d8_4c, "d8_4c_adv": d8_4c_adv, "d8_6b": d8_6b, "d8_6b_adv": d8_6b_adv, "d8_8d": d8_8d, "d8_owl_smasher": d8_owl_smasher, "dampe11": dampe11, "dampe12": dampe12, "dampe13": dampe13, "dampe14": dampe14, "dampe21": dampe21, "dampe22": dampe22, "dampe23": dampe23, "dampe24": dampe24, "dampe31": dampe31, "dampe32": dampe32, "dampe33": dampe33, "dampe34": dampe34, "dashjump": dashjump, "desert": desert, "dreamshrine": dreamshrine, "dreamshrine_g": dreamshrine_g, "eagletower": eagletower, "eagletower_a": eagletower_a, "eagletower_g": eagletower_g, "egg": egg, "et_dungeon": et_dungeon, "f_out": f_out, "faceshrine": faceshrine, "faceshrine_g1": faceshrine_g1, "faceshrine_g2": faceshrine_g2, "farm": farm, "feather": feather, "flippers": flippers, "freebook": freebook, "fs_dungeon": fs_dungeon, "ghostgrave": ghostgrave, "ghosthouse": ghosthouse, "glitched": glitched, "goriya": goriya, "has": has, "heights": heights, "heights_g": heights_g, "hookshot": hookshot, "instruments": instruments, "k_3oak": k_3oak, "k_angler": k_angler, "k_armos": k_armos, "k_bat": k_bat, "k_blaino": k_blaino, "k_blob": k_blob, "k_bomber": k_bomber, "k_bombgreen": k_bombgreen, "k_bombred": k_bombred, "k_bones": k_bones, "k_crow": k_crow, "k_cueball": k_cueball, "k_darknut": k_darknut, "k_dethl": k_dethl, "k_dodongo": k_dodongo, "k_evileagle": k_evileagle, "k_evilorb": k_evilorb, "k_facade": k_facade, "k_flower": k_flower, "k_flowerbig": k_flowerbig, "k_genie": k_genie, "k_gibdo": k_gibdo, "k_goblin": k_goblin, "k_goblin_heavy": k_goblin_heavy, "k_gohma": k_gohma, "k_grimcreeper": k_grimcreeper, "k_hardhat": k_hardhat, "k_hardhat_pit": k_hardhat_pit, "k_helmasaur": k_helmasaur, "k_helmasaur_heavy": k_helmasaur_heavy, "k_hinox": k_hinox, "k_hothead": k_hothead, "k_keese": k_keese, "k_keese_heavy": k_keese_heavy, "k_kmoblin": k_kmoblin, "k_lanmola": k_lanmola, "k_likelike": k_likelike, "k_masterstalfos": k_masterstalfos, "k_mimic": k_mimic, "k_minimoldorm": k_minimoldorm, "k_moblinshield": k_moblinshield, "k_moblinspear": k_moblinspear, "k_moldorm": k_moldorm, "k_nightmare": k_nightmare, "k_nightmareagahnim": k_nightmareagahnim, "k_nightmareganon": k_nightmareganon, "k_nightmarelanmola": k_nightmarelanmola, "k_nightmaremoldorm": k_nightmaremoldorm, "k_nightmarezol": k_nightmarezol, "k_octopus": k_octopus, "k_octorok": k_octorok, "k_orb": k_orb, "k_pairodd": k_pairodd, "k_pol": k_pol, "k_pol_heavy": k_pol_heavy, "k_rope": k_rope, "k_rope_heavy": k_rope_heavy, "k_rover": k_rover, "k_shyguy": k_shyguy, "k_slimeeel": k_slimeeel, "k_slimeeye": k_slimeeye, "k_smasher": k_smasher, "k_spiny": k_spiny, "k_spiny_pit": k_spiny_pit, "k_sstalfos": k_sstalfos, "k_stalfos": k_stalfos, "k_stalfos_pit": k_stalfos_pit, "k_stalfosred": k_stalfosred, "k_stalfosred_pit": k_stalfosred_pit, "k_stalfosspear": k_stalfosspear, "k_stalfosspear_heavy": k_stalfosspear_heavy, "k_stalfosyellow": k_stalfosyellow, "k_star": k_star, "k_stonehinox": k_stonehinox, "k_tektite": k_tektite, "k_turtle": k_turtle, "k_urchin": k_urchin, "k_vire": k_vire, "k_wizzrobe": k_wizzrobe, "k_wizzrobe_pit": k_wizzrobe_pit, "k_zolg": k_zolg, "k_zolg_heavy": k_zolg_heavy, "k_zolr": k_zolr, "k_zolr_heavy": k_zolr_heavy, "k_zolr_pit": k_zolr_pit, "kanalet": kanalet, "kc_dungeon": kc_dungeon, "keycavern": keycavern, "mabe": mabe, "mirror": mirror, "obstacle": obstacle, "ocarina": ocarina, "plains": plains, "pot": pot, "pothole": pothole, "pothole2": pothole2, "powder": powder, "rapids": rapids, "river": river, "rock": rock, "rod": rod, "rooster": rooster, "shield": shield, "shovel": shovel, "signmaze": signmaze, "skew": skew, "skull": skull, "steal": steal, "swamp": swamp, "swamp_adv": swamp_adv, "switch": switch_, "switchfar": switchfar, "sword": sword, "sword2": sword2, "tailcave": tailcave, "taltal_east_0": taltal_east_0, "taltal_east_0_a": taltal_east_0_a, "taltal_east_0_g": taltal_east_0_g, "taltal_east_1": taltal_east_1, "taltal_east_1_a": taltal_east_1_a, "taltal_east_1_g": taltal_east_1_g, "taltal_east_2": taltal_east_2, "taltal_east_2_a": taltal_east_2_a, "taltal_east_2_g": taltal_east_2_g, "taltal_river": taltal_river, "taltal_west_0": taltal_west_0, "taltal_west_0_a": taltal_west_0_a, "taltal_west_0_g": taltal_west_0_g, "taltal_west_1": taltal_west_1, "taltal_west_1_a": taltal_west_1_a, "taltal_west_1_g": taltal_west_1_g, "taltal_west_2": taltal_west_2, "taltal_west_2_a": taltal_west_2_a, "taltal_west_2_g": taltal_west_2_g, "tc_dungeon": tc_dungeon, "tr_dungeon": tr_dungeon, "tracy": tracy, "turtlerock": turtlerock, "turtlerock_a": turtlerock_a, "turtlerock_g": turtlerock_g, "wasteland": wasteland, "water": water, "woods": woods, "write": write,
  override: o => { if (o.tc_dungeon) tc_dungeon = o.tc_dungeon; if (o.bg_dungeon) bg_dungeon = o.bg_dungeon; if (o.kc_dungeon) kc_dungeon = o.kc_dungeon; if (o.at_dungeon) at_dungeon = o.at_dungeon; if (o.cm_dungeon) cm_dungeon = o.cm_dungeon; if (o.fs_dungeon) fs_dungeon = o.fs_dungeon; if (o.et_dungeon) et_dungeon = o.et_dungeon; if (o.tr_dungeon) tr_dungeon = o.tr_dungeon; if (o.cd_dungeon) cd_dungeon = o.cd_dungeon; if (o.k_slimeeyeboots) k_slimeeyeboots = o.k_slimeeyeboots; } };
};
