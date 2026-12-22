// Auto-tracking BizHawk du paquet PopTracker « Minish Cap Randomizer » (Deoxis Hysteria, licence MIT), traduit du Lua en JavaScript.
// Les adresses sont celles de la mémoire du GBA ; tm_map.js lui fournit la mémoire lue par lua/tmcr_autotracker.lua.
const TMAUTO = (G, R) => {
G.items_codes_autotracking = {};
G.autotracker_started = function () {
G.print("Started Tracking");
G.DWS_KEY_COUNT = 0;
G.DWS_KEY_USED = 0;
G.COF_KEY_COUNT = 0;
G.COF_KEY_USED = 0;
G.FOW_KEY_COUNT = 0;
G.FOW_KEY_USED = 0;
G.TOD_KEY_COUNT = 0;
G.TOD_KEY_USED = 0;
G.POW_KEY_COUNT = 0;
G.POW_KEY_USED = 0;
G.DHC_KEY_COUNT = 0;
G.DHC_KEY_USED = 0;
G.RC_KEY_COUNT = 0;
G.RC_KEY_USED = 0;
G.BOW_VALUE = 0;
G.WildsFused = 0;
G.WildsBag = 0;
G.CloudsFused = 0;
G.CloudsBag = 0;
G.CloudsFused = 0;
G.CloudsBag = 0;
G.RedWBag = 0;
G.RedVBag = 0;
G.RedEBag = 0;
G.BlueLBag = 0;
G.BlueSBag = 0;
G.GreenGBag = 0;
G.GreenCBag = 0;
G.GreenPBag = 0;
G.fusion_count_wall = {};
G.fusion_count_used = {};
G.fusion_count = {};
G.fusion_count["redW"] = 0;
G.fusion_count["redV"] = 0;
G.fusion_count["redE"] = 0;
G.fusion_count["blueL"] = 0;
G.fusion_count["blueS"] = 0;
G.fusion_count["greenG"] = 0;
G.fusion_count["greenC"] = 0;
G.fusion_count["greenP"] = 0;
G.fusion_count_used["redW"] = 0;
G.fusion_count_used["redV"] = 0;
G.fusion_count_used["redE"] = 0;
G.fusion_count_used["blueL"] = 0;
G.fusion_count_used["blueS"] = 0;
G.fusion_count_used["greenG"] = 0;
G.fusion_count_used["greenC"] = 0;
G.fusion_count_used["greenP"] = 0;
G.fusion_count_wall["redW"] = 0;
G.fusion_count_wall["redV"] = 0;
G.fusion_count_wall["redE"] = 0;
G.fusion_count_wall["blueL"] = 0;
G.fusion_count_wall["blueS"] = 0;
G.fusion_count_wall["greenG"] = 0;
G.fusion_count_wall["greenC"] = 0;
G.fusion_count_wall["greenP"] = 0;
G.KEY_STOLEN = false;
};
G.U8_READ_CACHE = 0;
G.U8_READ_CACHE_ADDRESS = 0;
G.InvalidateReadCaches = function () {
G.U8_READ_CACHE_ADDRESS = 0;
};
G.ReadU8 = function (segment_1, address_2) {
if ((G.U8_READ_CACHE_ADDRESS !== address_2)) {
G.U8_READ_CACHE = R.method(segment_1, "ReadUInt8", address_2);
G.U8_READ_CACHE_ADDRESS = address_2;
}
return R.r1(G.U8_READ_CACHE);
};
G.isInGame = function () {
return R.r1((R.method(G.AutoTracker, "ReadU8", 0x2002b32) > 0x00));
};
G.testFlag = function (segment_3, address_4, flag_5) {
let value_6 = G.ReadU8(segment_3, address_4);
let flagTest_7 = (value_6 & flag_5);
if ((flagTest_7 !== 0)) {
return R.r1(true);
} else {
return R.r1(false);
}
};
G.updateWall = function (segment_8, code_9, address_10) {
let item_11 = R.method(G.Tracker, "FindObjectForCode", code_9);
if ((G.ReadU8(segment_8, address_10) === 0xF3)) {
item_11["Active"] = true;
} else if ((G.ReadU8(segment_8, address_10) === 0xF2)) {
item_11["Active"] = true;
} else {
item_11["Active"] = false;
}
};
G.updateWallUsedFixed = function (code_12, segment_13, locationData_14) {
let item1_15 = R.method(G.Tracker, "FindObjectForCode", "blueL");
let item2_16 = R.method(G.Tracker, "FindObjectForCode", "blueS");
if (R.t(R.or(item1_15, () => item2_16))) {
let fusion_count_wall_local_17 = 0;
G.fusion_count_wall["blueL"] = 0;
G.fusion_count_wall["blueS"] = 0;
for (let i_18 = 1, lim = R.len(locationData_14), st = 1; st > 0 ? i_18 <= lim : i_18 >= lim; i_18 += st) {
let address_19 = locationData_14[i_18][1];
let flag1_20 = 0xF3;
let flag2_21 = 0xF2;
let value_22 = G.ReadU8(segment_13, address_19);
if (((value_22 === flag1_20) || (value_22 === flag2_21))) {
fusion_count_wall_local_17 = (fusion_count_wall_local_17 + 1);
if (((fusion_count_wall_local_17 % 2) === 1)) {
G.fusion_count_wall["blueL"] = (G.fusion_count_wall["blueL"] + 1);
} else {
G.fusion_count_wall["blueS"] = (G.fusion_count_wall["blueS"] + 1);
}
}
}
let count_fusion1_23 = ((G.fusion_count["blueL"] + G.fusion_count_used["blueL"]) + G.fusion_count_wall["blueL"]);
let count_fusion2_24 = ((G.fusion_count["blueS"] + G.fusion_count_used["blueS"]) + G.fusion_count_wall["blueS"]);
if (R.t(R.method(G.fusionbluecombined, "getActive"))) {
R.method(item1_15["ItemState"], "setActive", (count_fusion1_23 + count_fusion2_24));
} else {
R.method(item1_15["ItemState"], "setActive", count_fusion1_23);
R.method(item2_16["ItemState"], "setActive", count_fusion2_24);
}
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("blueL - wall", G.fusion_count_wall["blueL"]);
G.print("blueS - wall", G.fusion_count_wall["blueS"]);
}
}
};
G.updateFusion = function (name_25, segment_26, code_27, address_28, flag_29) {
let item_30 = R.method(G.Tracker, "FindObjectForCode", code_27);
if (R.t(item_30)) {
let value_31 = G.ReadU8(segment_26, address_28);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_Fuser)) {
G.print(item_30["Name"], code_27, flag_29, value_31);
}
let flagTest_32 = (value_31 & flag_29);
if ((G.items_codes_autotracking[code_27] === undefined)) {
G.items_codes_autotracking[code_27] = false;
}
if (R.t(R.and((flagTest_32 !== 0), () => G.items_codes_autotracking[code_27]))) {
item_30["Active"] = true;
} else if ((flagTest_32 !== 0)) {
item_30["Active"] = false;
} else {
item_30["Active"] = false;
G.items_codes_autotracking[code_27] = true;
}
}
};
G.updateToggleFlag = function (segment_33, code_34, address_35, flag_36) {
let item_37 = R.method(G.Tracker, "FindObjectForCode", code_34);
if (R.t(item_37)) {
let value_38 = G.ReadU8(segment_33, address_35);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(item_37["Name"], code_34, flag_36);
}
let flagTest_39 = (value_38 & flag_36);
if ((flagTest_39 !== 0)) {
item_37["Active"] = true;
} else {
item_37["Active"] = false;
}
}
};
G.smithswordCheck = function (segment_40, code_41, address_42, flag_43) {
if (R.t(G.smithsword)) {
let value_44 = G.ReadU8(segment_40, address_42);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(G.smithsword["code"], code_41, flag_43);
}
let flagTest_45 = (value_44 & flag_43);
if ((flagTest_45 !== 0)) {
R.method(G.smithsword, "setActive", true);
} else {
R.method(G.smithsword, "setActive", false);
}
}
};
G.greenswordCheck = function (segment_46, code_47, address_48, flag_49) {
if (R.t(G.greensword)) {
let value_50 = G.ReadU8(segment_46, address_48);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(G.greensword["code"], code_47, flag_49);
}
let flagTest_51 = (value_50 & flag_49);
if ((flagTest_51 !== 0)) {
R.method(G.greensword, "setActive", true);
} else {
R.method(G.greensword, "setActive", false);
}
}
};
G.redswordCheck = function (segment_52, code_53, address_54, flag_55) {
if (R.t(G.redsword)) {
let value_56 = G.ReadU8(segment_52, address_54);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(G.redsword["code"], code_53, flag_55);
}
let flagTest_57 = (value_56 & flag_55);
if ((flagTest_57 !== 0)) {
R.method(G.redsword, "setActive", true);
} else {
R.method(G.redsword, "setActive", false);
}
}
};
G.blueswordCheck = function (segment_58, code_59, address_60, flag_61) {
if (R.t(G.bluesword)) {
let value_62 = G.ReadU8(segment_58, address_60);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(G.bluesword["code"], code_59, flag_61);
}
let flagTest_63 = (value_62 & flag_61);
if ((flagTest_63 !== 0)) {
R.method(G.bluesword, "setActive", true);
} else {
R.method(G.bluesword, "setActive", false);
}
}
};
G.fourswordCheck = function (segment_64, code_65, address_66, flag_67) {
if (R.t(G.foursword)) {
let value_68 = G.ReadU8(segment_64, address_66);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(G.foursword["code"], code_65, flag_67);
}
let flagTest_69 = (value_68 & flag_67);
if ((flagTest_69 !== 0)) {
R.method(G.foursword, "setActive", true);
} else {
R.method(G.foursword, "setActive", false);
}
}
};
G.updateSectionFlag = function (segment_70, locationRef_71, address_72, flag_73) {
let location_74 = R.method(G.Tracker, "FindObjectForCode", locationRef_71);
if (R.t(location_74)) {
if (R.t(location_74["Owner"]["ModifiedByUser"])) {
return;
}
let value_75 = G.ReadU8(segment_70, address_72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_LOCATION)) {
G.print(locationRef_71, value_75);
}
if ((((value_75 & flag_73)) !== 0)) {
location_74["AvailableChestCount"] = 0;
} else {
location_74["AvailableChestCount"] = 1;
}
} else if (R.t(G.TMC_AUTOTRACKER_DEBUG_LOCATION_NOFOUND)) {
G.print("Location not found", locationRef_71);
}
};
G.updateSectionFlagSpecial = function (locationRef_76, flag_77) {
let location_78 = R.method(G.Tracker, "FindObjectForCode", locationRef_76);
if (R.t(location_78)) {
if (R.t(location_78["Owner"]["ModifiedByUser"])) {
return;
}
location_78["AvailableChestCount"] = flag_77;
} else if (R.t(G.TMC_AUTOTRACKER_DEBUG_LOCATION_NOFOUND)) {
G.print("Location not found", locationRef_76);
}
};
G.updateDecreaseCount = function (segment_79, locationRef_80, chestData_81) {
let location_82 = R.method(G.Tracker, "FindObjectForCode", locationRef_80);
if (R.t(location_82)) {
if (R.t(location_82["Owner"]["ModifiedByUser"])) {
return;
}
let cleared_83 = 0;
for (let i_84 = 1, lim = R.len(chestData_81), st = 1; st > 0 ? i_84 <= lim : i_84 >= lim; i_84 += st) {
let address_85 = chestData_81[i_84][1];
let flag_86 = chestData_81[i_84][2];
let value_87 = G.ReadU8(segment_79, address_85);
let flagTest_88 = (value_87 & flag_86);
if ((flagTest_88 !== 0)) {
cleared_83 = (cleared_83 + 1);
}
}
location_82["AvailableChestCount"] = ((R.len(chestData_81) - cleared_83));
} else if (R.t(G.TMC_AUTOTRACKER_DEBUG_LOCATION_NOFOUND)) {
G.print("Location not found", locationRef_80);
}
};
G.updateDecreaseCountChest = function (segment_89, locationRef_90, cleared_91) {
let location_92 = R.method(G.Tracker, "FindObjectForCode", locationRef_90);
if (R.t(location_92)) {
if (R.t(location_92["Owner"]["ModifiedByUser"])) {
return;
}
location_92["AvailableChestCount"] = cleared_91;
} else if (R.t(G.TMC_AUTOTRACKER_DEBUG_LOCATION_NOFOUND)) {
G.print("Location not found", locationRef_90);
}
};
G.updateDogFood = function (segment_93, code_94, address_95, flag_96) {
let item_97 = R.method(G.Tracker, "FindObjectForCode", code_94);
if (R.t(item_97)) {
let value_98 = G.ReadU8(segment_93, address_95);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(item_97["Name"], code_94, flag_96);
}
let flagTest_99 = R.or(value_98, () => flag_96);
if (R.t(R.or(G.testFlag(segment_93, address_95, 0x10), () => G.testFlag(segment_93, address_95, 0x20)))) {
item_97["Active"] = true;
} else {
item_97["Active"] = false;
}
}
};
G.updateLLRKey = function (segment_100, code_101, address_102, flag_103) {
let item_104 = R.method(G.Tracker, "FindObjectForCode", code_101);
if (R.t(item_104)) {
let value_105 = G.ReadU8(segment_100, address_102);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(item_104["Name"], code_101, flag_103);
}
let flagTest_106 = R.or(value_105, () => flag_103);
if (R.t(R.or(G.testFlag(segment_100, address_102, 0x40), () => G.testFlag(segment_100, address_102, 0x80)))) {
item_104["Active"] = true;
} else {
item_104["Active"] = false;
}
}
};
G.updateMush = function (segment_107, code_108, address_109, flag_110) {
let item_111 = R.method(G.Tracker, "FindObjectForCode", code_108);
if (R.t(item_111)) {
let value_112 = G.ReadU8(segment_107, address_109);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(item_111["Name"], code_108, flag_110);
}
if (R.t(R.or(G.testFlag(segment_107, address_109, 0x01), () => G.testFlag(segment_107, address_109, 0x02)))) {
item_111["Active"] = true;
} else {
item_111["Active"] = false;
}
}
};
G.graveKey = function (segment_113) {
if ((!R.t(G.isInGame()))) {
return R.r1(false);
}
G.InvalidateReadCaches();
if (R.t(G.AUTOTRACKER_ENABLE_ITEM_TRACKING)) {
G.graveKeyStolen(segment_113, "gravekey", 0x2002ac0, 0x01);
}
};
G.graveKeyStolen = function (segment_114, code_115, address_116, flag_117) {
let item_118 = R.method(G.Tracker, "FindObjectForCode", code_115);
if (R.t(item_118)) {
let value_119 = G.ReadU8(segment_114, address_116);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(item_118["Name"], code_115, flag_117);
}
let flagTest_120 = R.or(value_119, () => flag_117);
if (R.t(G.testFlag(segment_114, address_116, 0x01))) {
G.KEY_STOLEN = true;
}
}
};
G.updateGraveKey = function (segment_121, code_122, address_123, flag_124) {
let item_125 = R.method(G.Tracker, "FindObjectForCode", code_122);
if (R.t(item_125)) {
let value_126 = G.ReadU8(segment_121, address_123);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(item_125["Name"], code_122, flag_124);
}
let flagTest_127 = R.or(value_126, () => flag_124);
if (R.t(R.or(G.testFlag(segment_121, address_123, 0x01), () => G.testFlag(segment_121, address_123, 0x02)))) {
item_125["Active"] = true;
}
}
};
G.updateBooks = function (segment_128, code_129, address_130) {
let item_131 = R.method(G.Tracker, "FindObjectForCode", code_129);
let booksObtained_132 = 0;
let booksUsed_133 = 0;
let bookFlags_134 = {1: 0x04, 2: 0x10, 3: 0x40};
let usedBooks_135 = {1: 0x08, 2: 0x20, 3: 0x80};
for (let j_136 = 1, lim = 3, st = 1; st > 0 ? j_136 <= lim : j_136 >= lim; j_136 += st) {
if ((G.testFlag(segment_128, address_130, bookFlags_134[j_136]) === true)) {
booksObtained_132 = (booksObtained_132 + 1);
}
if ((G.testFlag(segment_128, address_130, usedBooks_135[j_136]) === true)) {
booksUsed_133 = (booksUsed_133 + 1);
}
}
if (R.t(item_131)) {
item_131["CurrentStage"] = (booksObtained_132 + booksUsed_133);
}
};
G.updateSwords = function (segment_137) {
let item_138 = G.sword["InfoStage"];
if ((((G.ReadU8(segment_137, 0x2002b33) === 0x01) || (G.ReadU8(segment_137, 0x2002b33) === 0x41)) || (G.ReadU8(segment_137, 0x2002b33) === 0x81))) {
R.method(G.sword, "setActive", 4);
} else if ((((G.ReadU8(segment_137, 0x2002b33) === 0x11) || (G.ReadU8(segment_137, 0x2002b33) === 0x51)) || (G.ReadU8(segment_137, 0x2002b33) === 0x91))) {
R.method(G.sword, "setActive", 5);
} else if ((G.ReadU8(segment_137, 0x2002b32) === 0x05)) {
R.method(G.sword, "setActive", 1);
} else if ((G.ReadU8(segment_137, 0x2002b32) === 0x15)) {
R.method(G.sword, "setActive", 2);
} else if ((G.ReadU8(segment_137, 0x2002b32) === 0x55)) {
R.method(G.sword, "setActive", 3);
} else {
R.method(G.sword, "setActive", 0);
}
};
G.updateBow = function (segment_139) {
let item_140 = R.method(G.Tracker, "FindObjectForCode", "bow");
if (R.t(G.testFlag(segment_139, 0x2002b34, 0x04))) {
item_140["CurrentStage"] = 1;
G.BOW_VALUE = 1;
}
if (R.t(G.testFlag(segment_139, 0x2002b34, 0x10))) {
item_140["CurrentStage"] = 2;
}
if (((!R.t(G.testFlag(segment_139, 0x2002b34, 0x04))) && (!R.t(G.testFlag(segment_139, 0x2002b34, 0x10))))) {
item_140["CurrentStage"] = 0;
G.BOW_VALUE = 0;
}
};
G.updateBoomerang = function (segment_141) {
let item_142 = R.method(G.Tracker, "FindObjectForCode", "boomerang");
if (R.t(G.testFlag(segment_141, 0x2002b34, 0x40))) {
item_142["CurrentStage"] = 1;
}
if (R.t(G.testFlag(segment_141, 0x2002b35, 0x01))) {
item_142["CurrentStage"] = 2;
}
if (((!R.t(G.testFlag(segment_141, 0x2002b34, 0x40))) && (!R.t(G.testFlag(segment_141, 0x2002b35, 0x01))))) {
item_142["CurrentStage"] = 0;
}
};
G.updateShield = function (segment_143) {
let item_144 = R.method(G.Tracker, "FindObjectForCode", "shield");
if (R.t(G.testFlag(segment_143, 0x2002b35, 0x04))) {
item_144["CurrentStage"] = 1;
}
if (R.t(G.testFlag(segment_143, 0x2002b35, 0x10))) {
item_144["CurrentStage"] = 2;
}
if (((!R.t(G.testFlag(segment_143, 0x2002b35, 0x10))) && (!R.t(G.testFlag(segment_143, 0x2002b35, 0x04))))) {
item_144["CurrentStage"] = 0;
}
};
G.updateLamp = function (segment_145) {
let item_146 = R.method(G.Tracker, "FindObjectForCode", "lamp");
if (R.t(G.testFlag(segment_145, 0x2002b35, 0x40))) {
item_146["CurrentStage"] = 1;
} else {
item_146["CurrentStage"] = 0;
}
};
G.updateBottles = function (segment_147) {
let item_148 = R.method(G.Tracker, "FindObjectForCode", "bottle");
let value_149 = G.ReadU8(segment_147, 0x2002b39);
if ((value_149 === 0x01)) {
item_148["CurrentStage"] = 1;
} else if ((value_149 === 0x05)) {
item_148["CurrentStage"] = 2;
} else if ((value_149 === 0x15)) {
item_148["CurrentStage"] = 3;
} else if ((value_149 === 0x55)) {
item_148["CurrentStage"] = 4;
} else {
item_148["CurrentStage"] = 0;
}
};
G.updateBeams = function (segment_150) {
let item_151 = R.method(G.Tracker, "FindObjectForCode", "beam");
if (R.t(G.testFlag(segment_150, 0x2002b45, 0x01))) {
item_151["Active"] = true;
} else if (R.t(G.testFlag(segment_150, 0x2002b45, 0x40))) {
item_151["Active"] = true;
} else {
item_151["Active"] = false;
}
};
G.updateBombs = function (segment_152) {
let item_153 = R.method(G.Tracker, "FindObjectForCode", "bombs");
if (R.t(item_153)) {
item_153["CurrentStage"] = G.ReadU8(segment_152, 0x2002aee);
}
if ((G.ReadU8(segment_152, 0x2002aee) === 0x00)) {
item_153["CurrentStage"] = 0;
}
};
G.updateQuiver = function (segment_154) {
let item_155 = R.method(G.Tracker, "FindObjectForCode", "quiver");
if (R.t(item_155)) {
item_155["CurrentStage"] = G.ReadU8(segment_154, 0x2002aef);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Bow value =", G.BOW_VALUE, G.ReadU8(segment_154, 0x2002aef));
}
}
if ((G.ReadU8(segment_154, 0x2002aef) === 0x00)) {
item_155["CurrentStage"] = 0;
}
};
G.updateWallet = function (segment_156) {
let item_157 = R.method(G.Tracker, "FindObjectForCode", "wallet");
if (R.t(item_157)) {
item_157["CurrentStage"] = G.ReadU8(segment_156, 0x2002ae8);
}
if ((G.ReadU8(segment_156, 0x2002ae8) === 0x00)) {
item_157["CurrentStage"] = 0;
}
};
G.updateScrolls = function (segment_158) {
let item_159 = R.method(G.Tracker, "FindObjectForCode", "sevenscrolls");
let count_160 = 0;
if (R.t(G.testFlag(segment_158, 0x2002b44, 0x01))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b44, 0x04))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b44, 0x10))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b44, 0x40))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b45, 0x01))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b45, 0x04))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b45, 0x10))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b45, 0x40))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b4e, 0x40))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b4f, 0x01))) {
count_160 = (count_160 + 1);
}
if (R.t(G.testFlag(segment_158, 0x2002b4f, 0x04))) {
count_160 = (count_160 + 1);
}
item_159["AcquiredCount"] = count_160;
};
G.updateGoldFallsUsed = function (segment_161, address_162, flag_163) {
let item_164 = R.method(G.Tracker, "FindObjectForCode", "falls");
if (R.t(G.testFlag(segment_161, address_162, flag_163))) {
R.method(G.falls, "setActive", 1);
}
};
G.updateGoldFalls = function (segment_165) {
let item_166 = R.method(G.Tracker, "FindObjectForCode", "falls");
if ((G.ReadU8(segment_165, 0x2002b58) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b59) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b5a) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b5b) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b5c) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b5d) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b5e) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b5f) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b60) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b61) === 0x6d)) {
R.method(G.falls, "setActive", 1);
} else if ((G.ReadU8(segment_165, 0x2002b62) === 0x6d)) {
R.method(G.falls, "setActive", 1);
}
};
G.updateRedW = function (segment_167, flag_168) {
if ((G.ReadU8(segment_167, 0x2002b58) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b6b));
}
} else if ((G.ReadU8(segment_167, 0x2002b59) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b6c));
}
} else if ((G.ReadU8(segment_167, 0x2002b5a) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b6d));
}
} else if ((G.ReadU8(segment_167, 0x2002b5b) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b6e));
}
} else if ((G.ReadU8(segment_167, 0x2002b5c) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b6f));
}
} else if ((G.ReadU8(segment_167, 0x2002b5d) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b70));
}
} else if ((G.ReadU8(segment_167, 0x2002b5e) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b71));
}
} else if ((G.ReadU8(segment_167, 0x2002b5f) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b72));
}
} else if ((G.ReadU8(segment_167, 0x2002b60) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b73));
}
} else if ((G.ReadU8(segment_167, 0x2002b61) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b74));
}
} else if ((G.ReadU8(segment_167, 0x2002b62) === flag_168)) {
G.RedWBag = G.ReadU8(segment_167, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W in Bag", G.ReadU8(segment_167, 0x2002b75));
}
} else {
G.RedWBag = 0;
}
G.fusion_count["redW"] = G.RedWBag;
R.method(G.redW, "setActive", (G.fusion_count_used["redW"] + G.fusion_count["redW"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red W Obtained", G.RedWBag);
}
};
G.updateRedV = function (segment_169, flag_170) {
if ((G.ReadU8(segment_169, 0x2002b58) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b6b));
}
} else if ((G.ReadU8(segment_169, 0x2002b59) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b6c));
}
} else if ((G.ReadU8(segment_169, 0x2002b5a) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b6d));
}
} else if ((G.ReadU8(segment_169, 0x2002b5b) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b6e));
}
} else if ((G.ReadU8(segment_169, 0x2002b5c) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b6f));
}
} else if ((G.ReadU8(segment_169, 0x2002b5d) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b70));
}
} else if ((G.ReadU8(segment_169, 0x2002b5e) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b71));
}
} else if ((G.ReadU8(segment_169, 0x2002b5f) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b72));
}
} else if ((G.ReadU8(segment_169, 0x2002b60) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b73));
}
} else if ((G.ReadU8(segment_169, 0x2002b61) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b74));
}
} else if ((G.ReadU8(segment_169, 0x2002b62) === flag_170)) {
G.RedVBag = G.ReadU8(segment_169, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V in Bag", G.ReadU8(segment_169, 0x2002b75));
}
} else {
G.RedVBag = 0;
}
G.fusion_count["redV"] = G.RedVBag;
R.method(G.redV, "setActive", (G.fusion_count_used["redV"] + G.fusion_count["redV"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red V Obtained", G.RedVBag);
}
};
G.updateRedE = function (segment_171, flag_172) {
if ((G.ReadU8(segment_171, 0x2002b58) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b6b));
}
} else if ((G.ReadU8(segment_171, 0x2002b59) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b6c));
}
} else if ((G.ReadU8(segment_171, 0x2002b5a) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b6d));
}
} else if ((G.ReadU8(segment_171, 0x2002b5b) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b6e));
}
} else if ((G.ReadU8(segment_171, 0x2002b5c) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b6f));
}
} else if ((G.ReadU8(segment_171, 0x2002b5d) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b70));
}
} else if ((G.ReadU8(segment_171, 0x2002b5e) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b71));
}
} else if ((G.ReadU8(segment_171, 0x2002b5f) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b72));
}
} else if ((G.ReadU8(segment_171, 0x2002b60) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b73));
}
} else if ((G.ReadU8(segment_171, 0x2002b61) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b74));
}
} else if ((G.ReadU8(segment_171, 0x2002b62) === flag_172)) {
G.RedEBag = G.ReadU8(segment_171, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E in Bag", G.ReadU8(segment_171, 0x2002b75));
}
} else {
G.RedEBag = 0;
}
G.fusion_count["redE"] = G.RedEBag;
R.method(G.redE, "setActive", (G.fusion_count_used["redE"] + G.fusion_count["redE"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Red E Obtained", G.RedEBag);
}
};
G.updateBlueL = function (segment_173, flag_174) {
if ((G.ReadU8(segment_173, 0x2002b58) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b6b));
}
} else if ((G.ReadU8(segment_173, 0x2002b59) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b6c));
}
} else if ((G.ReadU8(segment_173, 0x2002b5a) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b6d));
}
} else if ((G.ReadU8(segment_173, 0x2002b5b) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b6e));
}
} else if ((G.ReadU8(segment_173, 0x2002b5c) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b6f));
}
} else if ((G.ReadU8(segment_173, 0x2002b5d) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b70));
}
} else if ((G.ReadU8(segment_173, 0x2002b5e) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b71));
}
} else if ((G.ReadU8(segment_173, 0x2002b5f) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b72));
}
} else if ((G.ReadU8(segment_173, 0x2002b60) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b73));
}
} else if ((G.ReadU8(segment_173, 0x2002b61) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b74));
}
} else if ((G.ReadU8(segment_173, 0x2002b62) === flag_174)) {
G.BlueLBag = G.ReadU8(segment_173, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L in Bag", G.ReadU8(segment_173, 0x2002b75));
}
} else {
G.BlueLBag = 0;
}
G.fusion_count["blueL"] = G.BlueLBag;
R.method(G.blueL, "setActive", ((G.fusion_count_used["blueL"] + G.fusion_count["blueL"]) + G.fusion_count_wall["blueL"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue L Obtained", G.BlueLBag);
}
};
G.updateBlueS = function (segment_175, flag_176) {
if ((G.ReadU8(segment_175, 0x2002b58) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b6b));
}
} else if ((G.ReadU8(segment_175, 0x2002b59) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b6c));
}
} else if ((G.ReadU8(segment_175, 0x2002b5a) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b6d));
}
} else if ((G.ReadU8(segment_175, 0x2002b5b) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b6e));
}
} else if ((G.ReadU8(segment_175, 0x2002b5c) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b6f));
}
} else if ((G.ReadU8(segment_175, 0x2002b5d) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b70));
}
} else if ((G.ReadU8(segment_175, 0x2002b5e) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b71));
}
} else if ((G.ReadU8(segment_175, 0x2002b5f) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b72));
}
} else if ((G.ReadU8(segment_175, 0x2002b60) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b73));
}
} else if ((G.ReadU8(segment_175, 0x2002b61) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b74));
}
} else if ((G.ReadU8(segment_175, 0x2002b62) === flag_176)) {
G.BlueSBag = G.ReadU8(segment_175, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S in Bag", G.ReadU8(segment_175, 0x2002b75));
}
} else {
G.BlueSBag = 0;
}
G.fusion_count["blueS"] = G.BlueSBag;
R.method(G.blueS, "setActive", ((G.fusion_count_used["blueS"] + G.fusion_count["blueS"]) + G.fusion_count_wall["blueS"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Blue S Obtained", G.BlueSBag);
}
};
G.updateGreenG = function (segment_177, flag_178) {
if ((G.ReadU8(segment_177, 0x2002b58) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b6b));
}
} else if ((G.ReadU8(segment_177, 0x2002b59) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b6c));
}
} else if ((G.ReadU8(segment_177, 0x2002b5a) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b6d));
}
} else if ((G.ReadU8(segment_177, 0x2002b5b) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b6e));
}
} else if ((G.ReadU8(segment_177, 0x2002b5c) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b6f));
}
} else if ((G.ReadU8(segment_177, 0x2002b5d) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b70));
}
} else if ((G.ReadU8(segment_177, 0x2002b5e) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b71));
}
} else if ((G.ReadU8(segment_177, 0x2002b5f) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b72));
}
} else if ((G.ReadU8(segment_177, 0x2002b60) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b73));
}
} else if ((G.ReadU8(segment_177, 0x2002b61) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b74));
}
} else if ((G.ReadU8(segment_177, 0x2002b62) === flag_178)) {
G.GreenGBag = G.ReadU8(segment_177, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G in Bag", G.ReadU8(segment_177, 0x2002b75));
}
} else {
G.GreenGBag = 0;
}
G.fusion_count["greenG"] = G.GreenGBag;
R.method(G.greenG, "setActive", (G.fusion_count_used["greenG"] + G.fusion_count["greenG"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green G Obtained", G.GreenGBag);
}
};
G.updateGreenC = function (segment_179, flag_180) {
if ((G.ReadU8(segment_179, 0x2002b58) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b6b));
}
} else if ((G.ReadU8(segment_179, 0x2002b59) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b6c));
}
} else if ((G.ReadU8(segment_179, 0x2002b5a) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b6d));
}
} else if ((G.ReadU8(segment_179, 0x2002b5b) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b6e));
}
} else if ((G.ReadU8(segment_179, 0x2002b5c) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b6f));
}
} else if ((G.ReadU8(segment_179, 0x2002b5d) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b70));
}
} else if ((G.ReadU8(segment_179, 0x2002b5e) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b71));
}
} else if ((G.ReadU8(segment_179, 0x2002b5f) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b72));
}
} else if ((G.ReadU8(segment_179, 0x2002b60) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b73));
}
} else if ((G.ReadU8(segment_179, 0x2002b61) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b74));
}
} else if ((G.ReadU8(segment_179, 0x2002b62) === flag_180)) {
G.GreenCBag = G.ReadU8(segment_179, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C in Bag", G.ReadU8(segment_179, 0x2002b75));
}
} else {
G.GreenCBag = 0;
}
G.fusion_count["greenC"] = G.GreenCBag;
R.method(G.greenC, "setActive", (G.fusion_count_used["greenC"] + G.fusion_count["greenC"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green C Obtained", G.GreenCBag);
}
};
G.updateGreenP = function (segment_181, flag_182) {
if ((G.ReadU8(segment_181, 0x2002b58) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b6b));
}
} else if ((G.ReadU8(segment_181, 0x2002b59) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b6c));
}
} else if ((G.ReadU8(segment_181, 0x2002b5a) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b6d));
}
} else if ((G.ReadU8(segment_181, 0x2002b5b) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b6e));
}
} else if ((G.ReadU8(segment_181, 0x2002b5c) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b6f));
}
} else if ((G.ReadU8(segment_181, 0x2002b5d) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b70));
}
} else if ((G.ReadU8(segment_181, 0x2002b5e) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b71));
}
} else if ((G.ReadU8(segment_181, 0x2002b5f) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b72));
}
} else if ((G.ReadU8(segment_181, 0x2002b60) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b73));
}
} else if ((G.ReadU8(segment_181, 0x2002b61) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b74));
}
} else if ((G.ReadU8(segment_181, 0x2002b62) === flag_182)) {
G.GreenPBag = G.ReadU8(segment_181, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("green P in Bag", G.ReadU8(segment_181, 0x2002b75));
}
} else {
G.GreenPBag = 0;
}
G.fusion_count["greenP"] = G.GreenPBag;
R.method(G.greenP, "setActive", (G.fusion_count_used["greenP"] + G.fusion_count["greenP"]));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Green P Obtained", G.GreenPBag);
}
};
G.updateFusionUsedFixed = function (code_183, segment_184, locationData_185) {
let item_186 = R.method(G.Tracker, "FindObjectForCode", code_183);
if (R.t(item_186)) {
G.fusion_count_used[code_183] = 0;
for (let i_187 = 1, lim = R.len(locationData_185), st = 1; st > 0 ? i_187 <= lim : i_187 >= lim; i_187 += st) {
let address_188 = locationData_185[i_187][1];
let flag_189 = locationData_185[i_187][2];
let value_190 = G.ReadU8(segment_184, address_188);
let flagTest_191 = (value_190 & flag_189);
if ((flagTest_191 !== 0)) {
G.fusion_count_used[code_183] = (G.fusion_count_used[code_183] + 1);
}
}
if (((code_183 === "blueL") || (code_183 === "blueS"))) {
G.count_fusion = ((G.fusion_count[code_183] + G.fusion_count_used[code_183]) + G.fusion_count_wall[code_183]);
} else {
G.count_fusion = (G.fusion_count[code_183] + G.fusion_count_used[code_183]);
}
R.method(item_186["ItemState"], "setActive", G.count_fusion);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print(R.cat("--tracking ", R.cat(code_183, "--")));
G.print("sac:", G.fusion_count[code_183]);
G.print("used:", G.fusion_count_used[code_183]);
G.print("wall:", G.fusion_count_wall[code_183]);
G.print("total:", G.count_fusion);
G.print("------------------");
}
}
};
G.updateWildsUsedFixed = function (segment_192, locationData_193) {
let item_194 = R.method(G.Tracker, "FindObjectForCode", "wilds");
if (R.t(item_194)) {
G.WildsFused = 0;
for (let i_195 = 1, lim = R.len(locationData_193), st = 1; st > 0 ? i_195 <= lim : i_195 >= lim; i_195 += st) {
let address_196 = locationData_193[i_195][1];
let flag_197 = locationData_193[i_195][2];
let value_198 = G.ReadU8(segment_192, address_196);
let flagTest_199 = (value_198 & flag_197);
if ((flagTest_199 !== 0)) {
G.WildsFused = (G.WildsFused + 1);
}
}
R.method(G.wilds, "setActive", (G.WildsFused + G.WildsBag));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds Used", G.WildsFused);
}
}
};
G.updateWilds = function (segment_200, code_201, flag_202) {
let item_203 = R.method(G.Tracker, "FindObjectForCode", code_201);
if ((G.ReadU8(segment_200, 0x2002b58) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b6b));
}
} else if ((G.ReadU8(segment_200, 0x2002b59) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b6c));
}
} else if ((G.ReadU8(segment_200, 0x2002b5a) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b6d));
}
} else if ((G.ReadU8(segment_200, 0x2002b5b) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b6e));
}
} else if ((G.ReadU8(segment_200, 0x2002b5c) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b6f));
}
} else if ((G.ReadU8(segment_200, 0x2002b5d) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b70));
}
} else if ((G.ReadU8(segment_200, 0x2002b5e) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b71));
}
} else if ((G.ReadU8(segment_200, 0x2002b5f) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b72));
}
} else if ((G.ReadU8(segment_200, 0x2002b60) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b73));
}
} else if ((G.ReadU8(segment_200, 0x2002b61) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b74));
}
} else if ((G.ReadU8(segment_200, 0x2002b62) === flag_202)) {
G.WildsBag = G.ReadU8(segment_200, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds in Bag", G.ReadU8(segment_200, 0x2002b75));
}
} else {
G.WildsBag = 0;
}
R.method(G.wilds, "setActive", (G.WildsFused + G.WildsBag));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Wilds Obtained", G.WildsBag);
}
};
G.updateCloudsUsedFixed = function (segment_204, locationData_205) {
let item_206 = R.method(G.Tracker, "FindObjectForCode", "clouds");
if (R.t(item_206)) {
G.CloudsFused = 0;
for (let i_207 = 1, lim = R.len(locationData_205), st = 1; st > 0 ? i_207 <= lim : i_207 >= lim; i_207 += st) {
let address_208 = locationData_205[i_207][1];
let flag_209 = locationData_205[i_207][2];
let value_210 = G.ReadU8(segment_204, address_208);
let flagTest_211 = (value_210 & flag_209);
if ((flagTest_211 !== 0)) {
G.CloudsFused = (G.CloudsFused + 1);
}
}
R.method(G.clouds, "setActive", (G.CloudsFused + G.CloudsBag));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds Fused", G.CloudsFused);
}
}
};
G.updateClouds = function (segment_212, code_213, flag_214) {
if ((G.ReadU8(segment_212, 0x2002b58) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b6b);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b6b));
}
} else if ((G.ReadU8(segment_212, 0x2002b59) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b6c);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b6c));
}
} else if ((G.ReadU8(segment_212, 0x2002b5a) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b6d);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b6d));
}
} else if ((G.ReadU8(segment_212, 0x2002b5b) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b6e);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b6e));
}
} else if ((G.ReadU8(segment_212, 0x2002b5c) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b6f);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b6f));
}
} else if ((G.ReadU8(segment_212, 0x2002b5d) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b70);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b70));
}
} else if ((G.ReadU8(segment_212, 0x2002b5e) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b71);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b71));
}
} else if ((G.ReadU8(segment_212, 0x2002b5f) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b72);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b72));
}
} else if ((G.ReadU8(segment_212, 0x2002b60) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b73);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b73));
}
} else if ((G.ReadU8(segment_212, 0x2002b61) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b74);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b74));
}
} else if ((G.ReadU8(segment_212, 0x2002b62) === flag_214)) {
G.CloudsBag = G.ReadU8(segment_212, 0x2002b75);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.ReadU8(segment_212, 0x2002b75));
}
} else {
G.CloudsBag = 0;
}
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds in Bag", G.CloudsBag);
}
R.method(G.clouds, "setActive", (G.CloudsBag + G.CloudsFused));
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Clouds Obtained", G.CloudsFused);
}
};
G.updateHearts = function (segment_215, address_216) {
let item_217 = R.method(G.Tracker, "FindObjectForCode", "hearts");
if (R.t(item_217)) {
item_217["CurrentStage"] = (Math.floor(G.ReadU8(segment_215, address_216) / 8) - 1);   // la case 0 = 1 coeur
}
};
G.updateBigKeys = function (segment_218, code_219) {
if ((code_219 === "dws_bigkey")) {
if (R.t(G.testFlag(segment_218, 0x2002D45, 0x02))) {
G.updateToggleFlag(segment_218, "dws_bigkey", 0x2002D45, 0x02);
} else {
G.updateToggleFlag(segment_218, "dws_bigkey", 0x2002ead, 0x04);
}
} else if ((code_219 === "cof_bigkey")) {
if (R.t(G.testFlag(segment_218, 0x2002D5A, 0x40))) {
G.updateToggleFlag(segment_218, "cof_bigkey", 0x2002D5A, 0x40);
} else {
G.updateToggleFlag(segment_218, "cof_bigkey", 0x2002eae, 0x04);
}
} else if ((code_219 === "fow_bigkey")) {
if (R.t(G.testFlag(segment_218, 0x2002D70, 0x40))) {
G.updateToggleFlag(segment_218, "fow_bigkey", 0x2002D70, 0x40);
} else {
G.updateToggleFlag(segment_218, "fow_bigkey", 0x2002eaf, 0x04);
}
} else if ((code_219 === "tod_bigkey")) {
if (R.t(G.testFlag(segment_218, 0x2002D89, 0x10))) {
G.updateToggleFlag(segment_218, "tod_bigkey", 0x2002D89, 0x10);
} else {
G.updateToggleFlag(segment_218, "tod_bigkey", 0x2002eb0, 0x04);
}
} else if ((code_219 === "pow_bigkey")) {
if (R.t(G.testFlag(segment_218, 0x2002DA2, 0x40))) {
G.updateToggleFlag(segment_218, "pow_bigkey", 0x2002DA2, 0x40);
} else if (R.t(G.testFlag(segment_218, 0x2002DA4, 0x04))) {
G.updateToggleFlag(segment_218, "pow_bigkey", 0x2002DA4, 0x04);
} else {
G.updateToggleFlag(segment_218, "pow_bigkey", 0x2002eb1, 0x04);
}
} else if ((code_219 === "dhc_bigkey")) {
if (R.t(G.testFlag(segment_218, 0x2002DBE, 0x20))) {
G.updateToggleFlag(segment_218, "dhc_bigkey", 0x2002DBE, 0x20);
} else {
G.updateToggleFlag(segment_218, "dhc_bigkey", 0x2002eb2, 0x04);
}
}
};
G.updateSmallKeys = function (segment_220, code_221, address_222) {
let item_223 = R.method(G.Tracker, "FindObjectForCode", code_221);
if ((code_221 === "dws_smallkey")) {
G.DWS_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002d3f, 0x40))) {
G.DWS_KEY_USED = (G.DWS_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d41, 0x04))) {
G.DWS_KEY_USED = (G.DWS_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d43, 0x10))) {
G.DWS_KEY_USED = (G.DWS_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d44, 0x20))) {
G.DWS_KEY_USED = (G.DWS_KEY_USED + 1);
}
G.DWS_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.DWS_KEY_COUNT + G.DWS_KEY_USED);
} else if ((code_221 === "cof_smallkey")) {
G.COF_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002d56, 0x10))) {
G.COF_KEY_USED = (G.COF_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d57, 0x20))) {
G.COF_KEY_USED = (G.COF_KEY_USED + 1);
}
G.COF_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.COF_KEY_COUNT + G.COF_KEY_USED);
} else if ((code_221 === "fow_smallkey")) {
G.FOW_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002d6f, 0x20))) {
G.FOW_KEY_USED = (G.FOW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d71, 0x10))) {
G.FOW_KEY_USED = (G.FOW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d72, 0x40))) {
G.FOW_KEY_USED = (G.FOW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d72, 0x80))) {
G.FOW_KEY_USED = (G.FOW_KEY_USED + 1);
}
G.FOW_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.FOW_KEY_COUNT + G.FOW_KEY_USED);
} else if ((code_221 === "tod_smallkey")) {
G.TOD_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002d89, 0x04))) {
G.TOD_KEY_USED = (G.TOD_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d8a, 0x01))) {
G.TOD_KEY_USED = (G.TOD_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d8c, 0x02))) {
G.TOD_KEY_USED = (G.TOD_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d90, 0x08))) {
G.TOD_KEY_USED = (G.TOD_KEY_USED + 1);
}
G.TOD_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.TOD_KEY_COUNT + G.TOD_KEY_USED);
} else if ((code_221 === "pow_smallkey")) {
G.POW_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002da3, 0x10))) {
G.POW_KEY_USED = (G.POW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002da3, 0x80))) {
G.POW_KEY_USED = (G.POW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002da5, 0x04))) {
G.POW_KEY_USED = (G.POW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002da5, 0x08))) {
G.POW_KEY_USED = (G.POW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002da6, 0x08))) {
G.POW_KEY_USED = (G.POW_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002da9, 0x04))) {
G.POW_KEY_USED = (G.POW_KEY_USED + 1);
}
G.POW_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.POW_KEY_COUNT + G.POW_KEY_USED);
} else if ((code_221 === "dhc_smallkey")) {
G.DHC_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002dbb, 0x20))) {
G.DHC_KEY_USED = (G.DHC_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002dbc, 0x10))) {
G.DHC_KEY_USED = (G.DHC_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002dbc, 0x20))) {
G.DHC_KEY_USED = (G.DHC_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002dbc, 0x40))) {
G.DHC_KEY_USED = (G.DHC_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002dbc, 0x80))) {
G.DHC_KEY_USED = (G.DHC_KEY_USED + 1);
}
G.DHC_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.DHC_KEY_COUNT + G.DHC_KEY_USED);
} else if ((code_221 === "rc_smallkey")) {
G.RC_KEY_USED = 0;
if (R.t(G.testFlag(segment_220, 0x2002d00, 0x80))) {
G.RC_KEY_USED = (G.RC_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d01, 0x01))) {
G.RC_KEY_USED = (G.RC_KEY_USED + 1);
}
if (R.t(G.testFlag(segment_220, 0x2002d12, 0x08))) {
G.RC_KEY_USED = (G.RC_KEY_USED + 1);
}
G.RC_KEY_COUNT = G.ReadU8(segment_220, address_222);
item_223["AcquiredCount"] = (G.RC_KEY_COUNT + G.RC_KEY_USED);
} else {
item_223["AcquiredCount"] = 0;
}
};
G.updatefigurine = function (segment_224, code_225, address_226) {
let item_227 = R.method(G.Tracker, "FindObjectForCode", code_225);
item_227["AcquiredCount"] = G.ReadU8(segment_224, address_226);
if (R.t(G.TMC_AUTOTRACKER_DEBUG_ITEM)) {
G.print("Figurne: ", item_227["AcquiredCount"]);
}
};
G.updateSpin = function (segment_228) {
let item_229 = R.method(G.Tracker, "FindObjectForCode", "spinattack");
if (R.t(G.testFlag(segment_228, 0x2002b44, 0x01))) {
item_229["CurrentStage"] = 1;
} else {
item_229["CurrentStage"] = 0;
}
};
G.updateRoll = function (segment_230) {
let item_231 = R.method(G.Tracker, "FindObjectForCode", "rollattack");
if (R.t(G.testFlag(segment_230, 0x2002b44, 0x04))) {
item_231["CurrentStage"] = 1;
} else {
item_231["CurrentStage"] = 0;
}
};
G.updateDash = function (segment_232) {
let item_233 = R.method(G.Tracker, "FindObjectForCode", "dashattack");
if (R.t(G.testFlag(segment_232, 0x2002b44, 0x10))) {
item_233["CurrentStage"] = 1;
} else {
item_233["CurrentStage"] = 0;
}
};
G.updateRock = function (segment_234) {
let item_235 = R.method(G.Tracker, "FindObjectForCode", "rockbreaker");
if (R.t(G.testFlag(segment_234, 0x2002b44, 0x40))) {
item_235["CurrentStage"] = 1;
} else {
item_235["CurrentStage"] = 0;
}
};
G.updateBeam = function (segment_236) {
let item_237 = R.method(G.Tracker, "FindObjectForCode", "swordbeam");
if (R.t(G.testFlag(segment_236, 0x2002b45, 0x01))) {
item_237["CurrentStage"] = 1;
} else {
item_237["CurrentStage"] = 0;
}
};
G.updateGreat = function (segment_238) {
let item_239 = R.method(G.Tracker, "FindObjectForCode", "greatspin");
if (R.t(G.testFlag(segment_238, 0x2002b45, 0x04))) {
item_239["CurrentStage"] = 1;
} else {
item_239["CurrentStage"] = 0;
}
};
G.updateDown = function (segment_240) {
let item_241 = R.method(G.Tracker, "FindObjectForCode", "downthrust");
if (R.t(G.testFlag(segment_240, 0x2002b45, 0x10))) {
item_241["CurrentStage"] = 1;
} else {
item_241["CurrentStage"] = 0;
}
};
G.updatePeril = function (segment_242) {
let item_243 = R.method(G.Tracker, "FindObjectForCode", "perilbeam");
if (R.t(G.testFlag(segment_242, 0x2002b45, 0x40))) {
item_243["CurrentStage"] = 1;
} else {
item_243["CurrentStage"] = 0;
}
};
G.updateFast = function (segment_244) {
let item_245 = R.method(G.Tracker, "FindObjectForCode", "fastspin");
if (R.t(G.testFlag(segment_244, 0x2002b4e, 0x40))) {
item_245["CurrentStage"] = 1;
} else {
item_245["CurrentStage"] = 0;
}
};
G.updateSplit = function (segment_246) {
let item_247 = R.method(G.Tracker, "FindObjectForCode", "fastsplit");
if (R.t(G.testFlag(segment_246, 0x2002b4f, 0x01))) {
item_247["CurrentStage"] = 1;
} else {
item_247["CurrentStage"] = 0;
}
};
G.updateLong = function (segment_248) {
let item_249 = R.method(G.Tracker, "FindObjectForCode", "longspin");
if (R.t(G.testFlag(segment_248, 0x2002b4f, 0x04))) {
item_249["CurrentStage"] = 1;
} else {
item_249["CurrentStage"] = 0;
}
};
G.figurine = function (segment_250) {
if ((!R.t(G.isInGame()))) {
return R.r1(false);
}
G.InvalidateReadCaches();
if (R.t(G.AUTOTRACKER_ENABLE_ITEM_TRACKING)) {
G.updatefigurine(segment_250, "figurine", 0x2002af0);
}
};
G.UpdateCucco = function (segment_251) {
let count_252 = 0;
if (R.t(G.testFlag(segment_251, 0x2002ca5, 0x08))) {
count_252 = (count_252 + 1);
}
if (R.t(G.testFlag(segment_251, 0x2002ca5, 0x10))) {
count_252 = (count_252 + 2);
}
if (R.t(G.testFlag(segment_251, 0x2002ca5, 0x20))) {
count_252 = (count_252 + 4);
}
if (R.t(G.testFlag(segment_251, 0x2002ca5, 0x40))) {
count_252 = (count_252 + 8);
}
if ((count_252 >= 1)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 1 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 1 Gift", 1);
}
if ((count_252 >= 2)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 2 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 2 Gift", 1);
}
if ((count_252 >= 3)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 3 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 3 Gift", 1);
}
if ((count_252 >= 4)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 4 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 4 Gift", 1);
}
if ((count_252 >= 5)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 5 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 5 Gift", 1);
}
if ((count_252 >= 6)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 6 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 6 Gift", 1);
}
if ((count_252 >= 7)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 7 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 7 Gift", 1);
}
if ((count_252 >= 8)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 8 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 8 Gift", 1);
}
if ((count_252 >= 9)) {
G.updateSectionFlagSpecial("@Town - Anju/Round 9 Gift", 0);
} else {
G.updateSectionFlagSpecial("@Town - Anju/Round 9 Gift", 1);
}
};
G.UpdateGoronShop = function (segment_253) {
let count_254 = 0;
let left_255 = 1;
let center_256 = 1;
let right_257 = 1;
if (R.t(G.testFlag(segment_253, 0x2002ca3, 0x40))) {
count_254 = (count_254 + 1);
}
if (R.t(G.testFlag(segment_253, 0x2002ca3, 0x80))) {
count_254 = (count_254 + 1);
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x01))) {
count_254 = (count_254 + 1);
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x02))) {
count_254 = (count_254 + 1);
}
if ((count_254 === 0)) {
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x04))) {
left_255 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x08))) {
center_256 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x10))) {
right_257 = 0;
}
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Left", left_255);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Center", G.Center);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Right", G.Right);
} else if ((count_254 > 0)) {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Left", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Center", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Right", 0);
} else {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Left", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Center", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 1 - Item Right", 1);
}
if ((count_254 === 1)) {
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x04))) {
left_255 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x08))) {
center_256 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x10))) {
right_257 = 0;
}
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Left", left_255);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Center", G.Center);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Right", G.Right);
} else if ((count_254 > 1)) {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Left", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Center", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Right", 0);
} else {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Left", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Center", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 2 - Item Right", 1);
}
if ((count_254 === 2)) {
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x04))) {
left_255 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x08))) {
center_256 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x10))) {
right_257 = 0;
}
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Left", left_255);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Center", G.Center);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Right", G.Right);
} else if ((count_254 > 2)) {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Left", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Center", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Right", 0);
} else {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Left", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Center", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 3 - Item Right", 1);
}
if ((count_254 === 3)) {
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x04))) {
left_255 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x08))) {
center_256 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x10))) {
right_257 = 0;
}
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Left", left_255);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Center", G.Center);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Right", G.Right);
} else if ((count_254 > 3)) {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Left", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Center", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Right", 0);
} else {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Left", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Center", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 4 - Item Right", 1);
}
if ((count_254 === 4)) {
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x04))) {
left_255 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x08))) {
center_256 = 0;
}
if (R.t(G.testFlag(segment_253, 0x2002ca4, 0x10))) {
right_257 = 0;
}
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Left", left_255);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Center", G.Center);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Right", G.Right);
} else if ((count_254 > 4)) {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Left", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Center", 0);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Right", 0);
} else {
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Left", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Center", 1);
G.updateSectionFlagSpecial("@Town - Goron Shop/Set 5 - Item Right", 1);
}
};
G.updateItemsFromMemorySegment = function (segment_258) {
if ((!R.t(G.isInGame()))) {
return R.r1(false);
}
G.InvalidateReadCaches();
if (R.t(G.AUTOTRACKER_ENABLE_ITEM_TRACKING)) {
G.updateToggleFlag(segment_258, "remote", 0x2002b34, 0x01);
G.updateToggleFlag(segment_258, "gust", 0x2002b36, 0x04);
G.updateToggleFlag(segment_258, "cane", 0x2002b36, 0x10);
G.updateToggleFlag(segment_258, "mitts", 0x2002b36, 0x40);
G.updateToggleFlag(segment_258, "cape", 0x2002b37, 0x01);
G.updateToggleFlag(segment_258, "boots", 0x2002b37, 0x04);
G.updateToggleFlag(segment_258, "ocarina", 0x2002b37, 0x40);
G.updateToggleFlag(segment_258, "trophy", 0x2002b41, 0x04);
G.updateToggleFlag(segment_258, "carlov", 0x2002b41, 0x10);
G.updateToggleFlag(segment_258, "grip", 0x2002b43, 0x01);
G.updateToggleFlag(segment_258, "bracelets", 0x2002b43, 0x04);
G.updateToggleFlag(segment_258, "flippers", 0x2002b43, 0x10);
G.updateToggleFlag(segment_258, "spinattack", 0x2002b44, 0x01);
G.updateToggleFlag(segment_258, "rollattack", 0x2002b44, 0x04);
G.updateToggleFlag(segment_258, "dashattack", 0x2002b44, 0x10);
G.updateToggleFlag(segment_258, "rockbreaker", 0x2002b44, 0x40);
G.updateToggleFlag(segment_258, "swordbeam", 0x2002b45, 0x01);
G.updateToggleFlag(segment_258, "greatspin", 0x2002b45, 0x04);
G.updateToggleFlag(segment_258, "downthrust", 0x2002b45, 0x10);
G.updateToggleFlag(segment_258, "perilbeam", 0x2002b45, 0x40);
G.updateToggleFlag(segment_258, "fastspin", 0x2002b4e, 0x40);
G.updateToggleFlag(segment_258, "fastsplit", 0x2002b4f, 0x01);
G.updateToggleFlag(segment_258, "longspin", 0x2002b4f, 0x04);
G.updateToggleFlag(segment_258, "jabber", 0x2002b48, 0x40);
G.updateToggleFlag(segment_258, "bowandfly", 0x2002b4e, 0x01);
G.updateToggleFlag(segment_258, "mittsButterfly", 0x2002b4e, 0x04);
G.updateToggleFlag(segment_258, "flippersButterfly", 0x2002b4e, 0x10);
G.updateToggleFlag(segment_258, "earth", 0x2002b42, 0x01);
G.updateToggleFlag(segment_258, "fire", 0x2002b42, 0x04);
G.updateToggleFlag(segment_258, "water", 0x2002b42, 0x10);
G.updateToggleFlag(segment_258, "wind", 0x2002b42, 0x40);
G.smithswordCheck(segment_258, "smithsword", 0x2002b32, 0x04);
G.greenswordCheck(segment_258, "greensword", 0x2002b32, 0x10);
G.redswordCheck(segment_258, "redsword", 0x2002b32, 0x40);
G.blueswordCheck(segment_258, "bluesword", 0x2002b33, 0x01);
G.fourswordCheck(segment_258, "foursword", 0x2002b33, 0x10);
G.updateLLRKey(segment_258, "llrkey", 0x2002b3f, 0x40);
G.updateDogFood(segment_258, "dogbottle", 0x2002b3f, 0x10);
G.updateMush(segment_258, "mushroom", 0x2002b40, 0x01);
G.updateBooks(segment_258, "books", 0x2002b40);
G.updateGraveKey(segment_258, "gravekey", 0x2002b41, 0x01);
G.updateSwords(segment_258);
G.updateBow(segment_258);
G.updateBoomerang(segment_258);
G.updateShield(segment_258);
G.updateLamp(segment_258);
G.updateBottles(segment_258);
G.updateScrolls(segment_258);
if (R.t(R.method(G.fusiongoldcombined, "getActive"))) {
G.updateClouds(segment_258, "clouds", 0x65);
} else {
G.updateGoldFalls(segment_258);
G.updateWilds(segment_258, "wilds", 0x6a);
G.updateClouds(segment_258, "clouds", 0x65);
}
G.updateRedW(segment_258, 0x6e);
G.updateRedV(segment_258, 0x6f);
G.updateRedE(segment_258, 0x70);
G.updateBlueL(segment_258, 0x71);
G.updateBlueS(segment_258, 0x72);
G.updateGreenG(segment_258, 0x74);
G.updateGreenC(segment_258, 0x73);
G.updateGreenP(segment_258, 0x75);
}
if (R.t(G.AUTOTRACKER_ENABLE_LOCATION_TRACKING)) {
G.updateSectionFlag(segment_258, "@Hylia - Fifi/Gift", 0x2002b3f, 0x20);
}
};
G.updateGearFromMemory = function (segment_259) {
if ((!R.t(G.isInGame()))) {
return R.r1(false);
}
G.InvalidateReadCaches();
if (R.t(G.AUTOTRACKER_ENABLE_ITEM_TRACKING)) {
G.updateBombs(segment_259);
G.updateQuiver(segment_259);
G.updateWallet(segment_259);
G.updateHearts(segment_259, 0x2002aeb);
}
if (R.t(G.AUTOTRACKER_ENABLE_LOCATION_TRACKING)) {

}
};
G.updateLocations = function (segment_260) {
if ((!R.t(G.isInGame()))) {
return R.r1(false);
}
G.InvalidateReadCaches();
if (R.t(G.AUTOTRACKER_ENABLE_ITEM_TRACKING)) {
G.updateToggleFlag(segment_260, "dws", 0x2002c9c, 0x04);
G.updateToggleFlag(segment_260, "cof", 0x2002c9c, 0x08);
G.updateToggleFlag(segment_260, "fow", 0x2002c9c, 0x10);
G.updateToggleFlag(segment_260, "tod", 0x2002c9c, 0x20);
G.updateToggleFlag(segment_260, "pow", 0x2002c9c, 0x40);
G.updateToggleFlag(segment_260, "rc", 0x2002d02, 0x04);
G.updateToggleFlag(segment_260, "dhc", 0x2002ca6, 0x20);
G.updateSectionFlag(segment_260, "@DeepWoods/Prize", 0x2002c9c, 0x04);
G.updateSectionFlag(segment_260, "@Cave Of Flame/Prize", 0x2002c9c, 0x08);
G.updateSectionFlag(segment_260, "@Fortress/Prize", 0x2002c9c, 0x10);
G.updateSectionFlag(segment_260, "@Droplet/Prize", 0x2002c9c, 0x20);
G.updateSectionFlag(segment_260, "@Palace/Prize", 0x2002c9c, 0x40);
G.updateSectionFlag(segment_260, "@Royal Crypt/Prize", 0x2002d02, 0x04);
if (G.has("fusiongold_vanilla")) {
if (R.t(R.method(G.fusiongoldcombined, "getActive"))) {
G.updateCloudsUsedFixed(segment_260, {1: {1: 0x2002c81, 2: 0x02}, 2: {1: 0x2002c81, 2: 0x04}, 3: {1: 0x2002c81, 2: 0x08}, 4: {1: 0x2002c81, 2: 0x10}, 5: {1: 0x2002c81, 2: 0x20}, 6: {1: 0x2002c81, 2: 0x40}, 7: {1: 0x2002c81, 2: 0x80}, 8: {1: 0x2002c82, 2: 0x01}, 9: {1: 0x2002c82, 2: 0x02}});
} else {
G.updateGoldFallsUsed(segment_260, 0x2002c82, 0x02);
G.updateWildsUsedFixed(segment_260, {1: {1: 0x2002c81, 2: 0x40}, 2: {1: 0x2002c81, 2: 0x80}, 3: {1: 0x2002c82, 2: 0x01}});
G.updateCloudsUsedFixed(segment_260, {1: {1: 0x2002c81, 2: 0x02}, 2: {1: 0x2002c81, 2: 0x04}, 3: {1: 0x2002c81, 2: 0x08}, 4: {1: 0x2002c81, 2: 0x10}, 5: {1: 0x2002c81, 2: 0x20}});
}
}
}
if (R.t(G.AUTOTRACKER_ENABLE_FUSER_TRACKING)) {
if (G.has("fusionred_vanilla")) {
if (R.t(R.method(G.fusionredcombined, "getActive"))) {
G.updateFusionUsedFixed("redW", segment_260, {1: {1: 0x2002c82, 2: 0x04}, 2: {1: 0x2002c82, 2: 0x08}, 3: {1: 0x2002c82, 2: 0x10}, 4: {1: 0x2002c82, 2: 0x20}, 5: {1: 0x2002c82, 2: 0x40}, 6: {1: 0x2002c82, 2: 0x80}, 7: {1: 0x2002c83, 2: 0x01}, 8: {1: 0x2002c83, 2: 0x02}, 9: {1: 0x2002c83, 2: 0x04}, 10: {1: 0x2002c83, 2: 0x08}, 11: {1: 0x2002c83, 2: 0x10}, 12: {1: 0x2002c83, 2: 0x20}, 13: {1: 0x2002c83, 2: 0x40}, 14: {1: 0x2002c84, 2: 0x01}, 15: {1: 0x2002c84, 2: 0x02}, 16: {1: 0x2002c84, 2: 0x04}, 17: {1: 0x2002c83, 2: 0x80}, 18: {1: 0x2002c84, 2: 0x08}, 19: {1: 0x2002c84, 2: 0x10}, 20: {1: 0x2002c84, 2: 0x20}, 21: {1: 0x2002c84, 2: 0x40}, 22: {1: 0x2002c84, 2: 0x80}, 23: {1: 0x2002c85, 2: 0x01}, 24: {1: 0x2002c85, 2: 0x02}});
} else {
G.updateFusionUsedFixed("redW", segment_260, {1: {1: 0x2002c82, 2: 0x04}, 2: {1: 0x2002c82, 2: 0x08}, 3: {1: 0x2002c82, 2: 0x10}, 4: {1: 0x2002c82, 2: 0x20}, 5: {1: 0x2002c82, 2: 0x40}, 6: {1: 0x2002c82, 2: 0x80}, 7: {1: 0x2002c83, 2: 0x01}, 8: {1: 0x2002c83, 2: 0x02}, 9: {1: 0x2002c83, 2: 0x04}});
G.updateFusionUsedFixed("redV", segment_260, {1: {1: 0x2002c83, 2: 0x08}, 2: {1: 0x2002c83, 2: 0x10}, 3: {1: 0x2002c83, 2: 0x20}, 4: {1: 0x2002c83, 2: 0x40}, 5: {1: 0x2002c84, 2: 0x01}, 6: {1: 0x2002c84, 2: 0x02}, 7: {1: 0x2002c84, 2: 0x04}});
G.updateFusionUsedFixed("redE", segment_260, {1: {1: 0x2002c83, 2: 0x80}, 2: {1: 0x2002c84, 2: 0x08}, 3: {1: 0x2002c84, 2: 0x10}, 4: {1: 0x2002c84, 2: 0x20}, 5: {1: 0x2002c84, 2: 0x40}, 6: {1: 0x2002c84, 2: 0x80}, 7: {1: 0x2002c85, 2: 0x01}, 8: {1: 0x2002c85, 2: 0x02}});
}
}
if (G.has("fusionblue_vanilla")) {
if (R.t(R.method(G.fusionbluecombined, "getActive"))) {
G.updateFusionUsedFixed("blueL", segment_260, {1: {1: 0x2002c85, 2: 0x04}, 2: {1: 0x2002c85, 2: 0x08}, 3: {1: 0x2002c85, 2: 0x10}, 4: {1: 0x2002c85, 2: 0x80}, 5: {1: 0x2002c86, 2: 0x01}, 6: {1: 0x2002c86, 2: 0x10}, 7: {1: 0x2002c86, 2: 0x20}, 8: {1: 0x2002c86, 2: 0x40}, 9: {1: 0x2002c87, 2: 0x01}, 10: {1: 0x2002c87, 2: 0x02}, 11: {1: 0x2002c87, 2: 0x04}, 12: {1: 0x2002c87, 2: 0x08}});
} else {
G.updateFusionUsedFixed("blueL", segment_260, {1: {1: 0x2002c85, 2: 0x04}, 2: {1: 0x2002c85, 2: 0x08}, 3: {1: 0x2002c85, 2: 0x10}, 4: {1: 0x2002c85, 2: 0x80}, 5: {1: 0x2002c86, 2: 0x01}, 6: {1: 0x2002c86, 2: 0x10}});
G.updateFusionUsedFixed("blueS", segment_260, {1: {1: 0x2002c86, 2: 0x20}, 2: {1: 0x2002c86, 2: 0x40}, 3: {1: 0x2002c87, 2: 0x01}, 4: {1: 0x2002c87, 2: 0x02}, 5: {1: 0x2002c87, 2: 0x04}, 6: {1: 0x2002c87, 2: 0x08}});
}
}
if (G.has("fusiongreen_vanilla")) {
if (R.t(R.method(G.fusiongreencombined, "getActive"))) {
G.updateFusionUsedFixed("greenC", segment_260, {1: {1: 0x2002c87, 2: 0x10}, 2: {1: 0x2002c87, 2: 0x20}, 3: {1: 0x2002c87, 2: 0x40}, 4: {1: 0x2002c87, 2: 0x80}, 5: {1: 0x2002c88, 2: 0x01}, 6: {1: 0x2002c88, 2: 0x02}, 7: {1: 0x2002c88, 2: 0x04}, 8: {1: 0x2002c88, 2: 0x08}, 9: {1: 0x2002c88, 2: 0x10}, 10: {1: 0x2002c88, 2: 0x20}, 11: {1: 0x2002c88, 2: 0x40}, 12: {1: 0x2002c88, 2: 0x80}, 13: {1: 0x2002c89, 2: 0x01}, 14: {1: 0x2002c89, 2: 0x02}, 15: {1: 0x2002c89, 2: 0x04}, 16: {1: 0x2002c8c, 2: 0x10}, 17: {1: 0x2002c8c, 2: 0x80}, 18: {1: 0x2002c8a, 2: 0x80}, 19: {1: 0x2002c8b, 2: 0x01}, 20: {1: 0x2002c8b, 2: 0x02}, 21: {1: 0x2002c8b, 2: 0x04}, 22: {1: 0x2002c8b, 2: 0x08}, 23: {1: 0x2002c8b, 2: 0x10}, 24: {1: 0x2002c8b, 2: 0x20}, 25: {1: 0x2002c8b, 2: 0x40}, 26: {1: 0x2002c8b, 2: 0x80}, 27: {1: 0x2002c8c, 2: 0x01}, 28: {1: 0x2002c8c, 2: 0x02}, 29: {1: 0x2002c8c, 2: 0x04}, 30: {1: 0x2002c8c, 2: 0x08}, 31: {1: 0x2002c8c, 2: 0x40}, 32: {1: 0x2002c8d, 2: 0x02}, 33: {1: 0x2002c8d, 2: 0x10}, 34: {1: 0x2002c89, 2: 0x08}, 35: {1: 0x2002c89, 2: 0x10}, 36: {1: 0x2002c89, 2: 0x20}, 37: {1: 0x2002c89, 2: 0x40}, 38: {1: 0x2002c89, 2: 0x80}, 39: {1: 0x2002c8a, 2: 0x01}, 40: {1: 0x2002c8a, 2: 0x02}, 41: {1: 0x2002c8a, 2: 0x04}, 42: {1: 0x2002c8a, 2: 0x08}, 43: {1: 0x2002c8a, 2: 0x10}, 44: {1: 0x2002c8a, 2: 0x20}, 45: {1: 0x2002c8a, 2: 0x40}, 46: {1: 0x2002c8c, 2: 0x20}, 47: {1: 0x2002c8d, 2: 0x01}, 48: {1: 0x2002c8d, 2: 0x04}, 49: {1: 0x2002c8d, 2: 0x08}});
} else {
G.updateFusionUsedFixed("greenC", segment_260, {1: {1: 0x2002c87, 2: 0x10}, 2: {1: 0x2002c87, 2: 0x20}, 3: {1: 0x2002c87, 2: 0x40}, 4: {1: 0x2002c87, 2: 0x80}, 5: {1: 0x2002c88, 2: 0x01}, 6: {1: 0x2002c88, 2: 0x02}, 7: {1: 0x2002c88, 2: 0x04}, 8: {1: 0x2002c88, 2: 0x08}, 9: {1: 0x2002c88, 2: 0x10}, 10: {1: 0x2002c88, 2: 0x20}, 11: {1: 0x2002c88, 2: 0x40}, 12: {1: 0x2002c88, 2: 0x80}, 13: {1: 0x2002c89, 2: 0x01}, 14: {1: 0x2002c89, 2: 0x02}, 15: {1: 0x2002c89, 2: 0x04}, 16: {1: 0x2002c8c, 2: 0x10}, 17: {1: 0x2002c8c, 2: 0x80}});
G.updateFusionUsedFixed("greenP", segment_260, {1: {1: 0x2002c8a, 2: 0x80}, 2: {1: 0x2002c8b, 2: 0x01}, 3: {1: 0x2002c8b, 2: 0x02}, 4: {1: 0x2002c8b, 2: 0x04}, 5: {1: 0x2002c8b, 2: 0x08}, 6: {1: 0x2002c8b, 2: 0x10}, 7: {1: 0x2002c8b, 2: 0x20}, 8: {1: 0x2002c8b, 2: 0x40}, 9: {1: 0x2002c8b, 2: 0x80}, 10: {1: 0x2002c8c, 2: 0x01}, 11: {1: 0x2002c8c, 2: 0x02}, 12: {1: 0x2002c8c, 2: 0x04}, 13: {1: 0x2002c8c, 2: 0x08}, 14: {1: 0x2002c8c, 2: 0x40}, 15: {1: 0x2002c8d, 2: 0x02}, 16: {1: 0x2002c8d, 2: 0x10}});
G.updateFusionUsedFixed("greenG", segment_260, {1: {1: 0x2002c89, 2: 0x08}, 2: {1: 0x2002c89, 2: 0x10}, 3: {1: 0x2002c89, 2: 0x20}, 4: {1: 0x2002c89, 2: 0x40}, 5: {1: 0x2002c89, 2: 0x80}, 6: {1: 0x2002c8a, 2: 0x01}, 7: {1: 0x2002c8a, 2: 0x02}, 8: {1: 0x2002c8a, 2: 0x04}, 9: {1: 0x2002c8a, 2: 0x08}, 10: {1: 0x2002c8a, 2: 0x10}, 11: {1: 0x2002c8a, 2: 0x20}, 12: {1: 0x2002c8a, 2: 0x40}, 13: {1: 0x2002c8c, 2: 0x20}, 14: {1: 0x2002c8d, 2: 0x01}, 15: {1: 0x2002c8d, 2: 0x04}, 16: {1: 0x2002c8d, 2: 0x08}});
}
}
if (G.has("fusionred_vanilla")) {
G.updateFusion("RedW", segment_260, "fusions0a", 0x2002c82, 0x04);
G.updateFusion("RedW", segment_260, "fusions0b", 0x2002c82, 0x08);
G.updateFusion("RedW", segment_260, "fusions0c", 0x2002c82, 0x10);
G.updateFusion("RedW", segment_260, "fusions0d", 0x2002c82, 0x20);
G.updateFusion("RedW", segment_260, "fusions0e", 0x2002c82, 0x40);
G.updateFusion("RedW", segment_260, "fusions0f", 0x2002c82, 0x80);
G.updateFusion("RedW", segment_260, "fusions10", 0x2002c83, 0x01);
G.updateFusion("RedW", segment_260, "fusions11", 0x2002c83, 0x02);
G.updateFusion("RedW", segment_260, "fusions12", 0x2002c83, 0x04);
G.updateFusion("RedV", segment_260, "fusions13", 0x2002c83, 0x08);
G.updateFusion("RedV", segment_260, "fusions14", 0x2002c83, 0x10);
G.updateFusion("RedV", segment_260, "fusions15", 0x2002c83, 0x20);
G.updateFusion("RedV", segment_260, "fusions16", 0x2002c83, 0x40);
G.updateFusion("RedV", segment_260, "fusions18", 0x2002c84, 0x01);
G.updateFusion("RedV", segment_260, "fusions19", 0x2002c84, 0x02);
G.updateFusion("RedV", segment_260, "fusions1a", 0x2002c84, 0x04);
G.updateFusion("RedE", segment_260, "fusions17", 0x2002c83, 0x80);
G.updateFusion("RedE", segment_260, "fusions1b", 0x2002c84, 0x08);
G.updateFusion("RedE", segment_260, "fusions1c", 0x2002c84, 0x10);
G.updateFusion("RedE", segment_260, "fusions1d", 0x2002c84, 0x20);
G.updateFusion("RedE", segment_260, "fusions1e", 0x2002c84, 0x40);
G.updateFusion("RedE", segment_260, "fusions1f", 0x2002c84, 0x80);
G.updateFusion("RedE", segment_260, "fusions20", 0x2002c85, 0x01);
G.updateFusion("RedE", segment_260, "fusions21", 0x2002c85, 0x02);
}
if (G.has("fusionblue_vanilla")) {
G.updateFusion("BlueL", segment_260, "fusions22", 0x2002c85, 0x04);
G.updateFusion("BlueL", segment_260, "fusions23", 0x2002c85, 0x08);
G.updateFusion("BlueL", segment_260, "fusions24", 0x2002c85, 0x10);
G.updateFusion("BlueL", segment_260, "fusions27", 0x2002c85, 0x80);
G.updateFusion("BlueL", segment_260, "fusions28", 0x2002c86, 0x01);
G.updateFusion("BlueL", segment_260, "fusions2c", 0x2002c86, 0x10);
G.updateFusion("BlueS", segment_260, "fusions2d", 0x2002c86, 0x20);
G.updateFusion("BlueS", segment_260, "fusions2e", 0x2002c86, 0x40);
G.updateFusion("BlueS", segment_260, "fusions30", 0x2002c87, 0x01);
G.updateFusion("BlueS", segment_260, "fusions31", 0x2002c87, 0x02);
G.updateFusion("BlueS", segment_260, "fusions32", 0x2002c87, 0x04);
G.updateFusion("BlueS", segment_260, "fusions33", 0x2002c87, 0x08);
}
if (G.has("fusiongreen_vanilla")) {
G.updateFusion("GreenC", segment_260, "fusions34", 0x2002c87, 0x10);
G.updateFusion("GreenC", segment_260, "fusions35", 0x2002c87, 0x20);
G.updateFusion("GreenC", segment_260, "fusions36", 0x2002c87, 0x40);
G.updateFusion("GreenC", segment_260, "fusions37", 0x2002c87, 0x80);
G.updateFusion("GreenC", segment_260, "fusions38", 0x2002c88, 0x01);
G.updateFusion("GreenC", segment_260, "fusions39", 0x2002c88, 0x02);
G.updateFusion("GreenC", segment_260, "fusions3a", 0x2002c88, 0x04);
G.updateFusion("GreenC", segment_260, "fusions3b", 0x2002c88, 0x08);
G.updateFusion("GreenC", segment_260, "fusions3c", 0x2002c88, 0x10);
G.updateFusion("GreenC", segment_260, "fusions3d", 0x2002c88, 0x20);
G.updateFusion("GreenC", segment_260, "fusions3e", 0x2002c88, 0x40);
G.updateFusion("GreenC", segment_260, "fusions3f", 0x2002c88, 0x80);
G.updateFusion("GreenC", segment_260, "fusions40", 0x2002c89, 0x01);
G.updateFusion("GreenC", segment_260, "fusions41", 0x2002c89, 0x02);
G.updateFusion("GreenC", segment_260, "fusions42", 0x2002c89, 0x04);
G.updateFusion("GreenC", segment_260, "fusions5c", 0x2002c8c, 0x10);
G.updateFusion("GreenC", segment_260, "fusions5f", 0x2002c8c, 0x80);
G.updateFusion("GreenG", segment_260, "fusions43", 0x2002c89, 0x08);
G.updateFusion("GreenG", segment_260, "fusions44", 0x2002c89, 0x10);
G.updateFusion("GreenG", segment_260, "fusions45", 0x2002c89, 0x20);
G.updateFusion("GreenG", segment_260, "fusions46", 0x2002c89, 0x40);
G.updateFusion("GreenG", segment_260, "fusions47", 0x2002c89, 0x80);
G.updateFusion("GreenG", segment_260, "fusions48", 0x2002c8a, 0x01);
G.updateFusion("GreenG", segment_260, "fusions49", 0x2002c8a, 0x02);
G.updateFusion("GreenG", segment_260, "fusions4a", 0x2002c8a, 0x04);
G.updateFusion("GreenG", segment_260, "fusions4b", 0x2002c8a, 0x08);
G.updateFusion("GreenG", segment_260, "fusions4c", 0x2002c8a, 0x10);
G.updateFusion("GreenG", segment_260, "fusions4d", 0x2002c8a, 0x20);
G.updateFusion("GreenG", segment_260, "fusions4e", 0x2002c8a, 0x40);
G.updateFusion("GreenG", segment_260, "fusions5d", 0x2002c8c, 0x20);
G.updateFusion("GreenG", segment_260, "fusions60", 0x2002c8d, 0x01);
G.updateFusion("GreenG", segment_260, "fusions62", 0x2002c8d, 0x04);
G.updateFusion("GreenG", segment_260, "fusions63", 0x2002c8d, 0x08);
G.updateFusion("GreenP", segment_260, "fusions4f", 0x2002c8a, 0x80);
G.updateFusion("GreenP", segment_260, "fusions50", 0x2002c8b, 0x01);
G.updateFusion("GreenP", segment_260, "fusions51", 0x2002c8b, 0x02);
G.updateFusion("GreenP", segment_260, "fusions52", 0x2002c8b, 0x04);
G.updateFusion("GreenP", segment_260, "fusions53", 0x2002c8b, 0x08);
G.updateFusion("GreenP", segment_260, "fusions54", 0x2002c8b, 0x10);
G.updateFusion("GreenP", segment_260, "fusions55", 0x2002c8b, 0x20);
G.updateFusion("GreenP", segment_260, "fusions56", 0x2002c8b, 0x40);
G.updateFusion("GreenP", segment_260, "fusions57", 0x2002c8b, 0x80);
G.updateFusion("GreenP", segment_260, "fusions58", 0x2002c8c, 0x01);
G.updateFusion("GreenP", segment_260, "fusions59", 0x2002c8c, 0x02);
G.updateFusion("GreenP", segment_260, "fusions5a", 0x2002c8c, 0x04);
G.updateFusion("GreenP", segment_260, "fusions5b", 0x2002c8c, 0x08);
G.updateFusion("GreenP", segment_260, "fusions5e", 0x2002c8c, 0x40);
G.updateFusion("GreenP", segment_260, "fusions61", 0x2002c8d, 0x02);
G.updateFusion("GreenP", segment_260, "fusions64", 0x2002c8d, 0x10);
}
}
if (R.t(G.AUTOTRACKER_ENABLE_LOCATION_TRACKING)) {
G.updateSectionFlag(segment_260, "@Wind Ruins - Octo Golden/Kill", 0x2002ca2, 0x02);
G.updateSectionFlag(segment_260, "@Crenel - Middle Tektite Golden/Kill", 0x2002ca2, 0x04);
G.updateSectionFlag(segment_260, "@Castor Wilds - Rope Golden/Kill", 0x2002ca2, 0x08);
G.updateSectionFlag(segment_260, "@Eastern Hills - Rope Golden/Kill", 0x2002ca2, 0x10);
G.updateSectionFlag(segment_260, "@Castle - Rope Golden/Kill", 0x2002ca2, 0x20);
G.updateSectionFlag(segment_260, "@Veil Falls - Tektite Golden/Kill", 0x2002ca2, 0x40);
G.updateSectionFlag(segment_260, "@Crenel - Top Tektite Golden/Kill", 0x2002ca2, 0x80);
G.updateSectionFlag(segment_260, "@Minish Woods North - Octo Golden/Kill", 0x2002ca3, 0x01);
G.updateSectionFlag(segment_260, "@Western Woods - Octo Golden/Kill", 0x2002ca3, 0x02);
G.updateSectionFlag(segment_260, "@Clouds - Top Right Fusion/Fusion", 0x2002c81, 0x02);
G.updateSectionFlag(segment_260, "@Clouds - Bottom Left Fusion/Fusion", 0x2002c81, 0x04);
G.updateSectionFlag(segment_260, "@Clouds - Top Left Fusion/Fusion", 0x2002c81, 0x08);
G.updateSectionFlag(segment_260, "@Clouds - Central Fusion/Fusion", 0x2002c81, 0x10);
G.updateSectionFlag(segment_260, "@Clouds - Bottom Right Fusion/Fusion", 0x2002c81, 0x20);
G.updateDecreaseCount(segment_260, "@Castor Wilds - Fusions/Fusions", {1: {1: 0x2002c81, 2: 0x40}, 2: {1: 0x2002c81, 2: 0x80}, 3: {1: 0x2002c82, 2: 0x01}});
G.updateSectionFlag(segment_260, "@Veil Falls - Source of the Flow Cave/Fusion", 0x2002c82, 0x02);
G.updateSectionFlag(segment_260, "@Crenel - Climbing Wall Chest/Chest", 0x2002cd4, 0x01);
G.updateSectionFlag(segment_260, "@Crenel - Great Fairy/Gift", 0x2002cf0, 0x01);
G.updateSectionFlag(segment_260, "@Crenel - Mines/Chest", 0x2002d11, 0x08);
G.updateDecreaseCount(segment_260, "@Crenel - Mines/Digging", {1: {1: 0x2002cf3, 2: 0x02}, 2: {1: 0x2002cf3, 2: 0x04}, 3: {1: 0x2002cf3, 2: 0x08}, 4: {1: 0x2002cf3, 2: 0x10}, 5: {1: 0x2002cf3, 2: 0x20}, 6: {1: 0x2002cf3, 2: 0x40}, 7: {1: 0x2002cf3, 2: 0x80}, 8: {1: 0x2002cf4, 2: 0x01}});
G.updateSectionFlag(segment_260, "@Crenel - Mitts Cave/Heart Piece", 0x2002d04, 0x20);
G.updateSectionFlag(segment_260, "@Crenel - Beanstalk/Heart Piece", 0x2002d0c, 0x08);
G.updateDecreaseCount(segment_260, "@Crenel - Beanstalk/Rupees", {1: {1: 0x2002d0e, 2: 0x40}, 2: {1: 0x2002d0e, 2: 0x80}, 3: {1: 0x2002d0f, 2: 0x01}, 4: {1: 0x2002d0f, 2: 0x02}, 5: {1: 0x2002d0f, 2: 0x04}, 6: {1: 0x2002d0f, 2: 0x08}, 7: {1: 0x2002d0f, 2: 0x10}, 8: {1: 0x2002d0f, 2: 0x20}});
G.updateSectionFlag(segment_260, "@Crenel - Rainy Minish Path Chest/Chest", 0x2002d10, 0x40);
G.updateDecreaseCount(segment_260, "@Crenel - Dojo/Chests", {1: {1: 0x2002d1c, 2: 0x02}, 2: {1: 0x2002d1c, 2: 0x04}});
G.updateSectionFlag(segment_260, "@Crenel - Dojo/Heart Piece", 0x2002d2c, 0x01);
G.updateSectionFlag(segment_260, "@Crenel - Bridge Cave/Chest", 0x2002d23, 0x80);
G.updateSectionFlag(segment_260, "@Crenel - Fairy/Heart Piece", 0x2002d2b, 0x20);
G.updateSectionFlag(segment_260, "@Crenel - Mines Cave/Chest", 0x2002d23, 0x20);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 8/Digging", 0x2002cf4, 0x01);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 1/Digging", 0x2002cf3, 0x02);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 7/Digging", 0x2002cf3, 0x80);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 6/Digging", 0x2002cf3, 0x40);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 5/Digging", 0x2002cf3, 0x20);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 4/Digging", 0x2002cf3, 0x10);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 2/Digging", 0x2002cf3, 0x04);
G.updateSectionFlag(segment_260, "@Crenel - Mines - Digging Spot 3/Digging", 0x2002cf3, 0x08);
G.updateSectionFlag(segment_260, "@Crenel Base - Vine Rupee/Rupee", 0x2002cc5, 0x02);
G.updateSectionFlag(segment_260, "@Crenel Base - Chest/Chest", 0x2002cd4, 0x02);
G.updateSectionFlag(segment_260, "@Crenel Base - Minish Crack/Chest", 0x2002cde, 0x02);
G.updateSectionFlag(segment_260, "@Crenel Base - Spring Water Path Chest/Chest", 0x2002d10, 0x80);
G.updateSectionFlag(segment_260, "@Crenel Base - Heart Piece Cave/Heart Piece", 0x2002d24, 0x01);
G.updateDecreaseCount(segment_260, "@Crenel Base - Heart Piece Cave/Chests", {1: {1: 0x2002d24, 2: 0x02}, 2: {1: 0x2002d24, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Crenel Base - Fairy/Rupees", {1: {1: 0x2002d24, 2: 0x08}, 2: {1: 0x2002d24, 2: 0x10}, 3: {1: 0x2002d24, 2: 0x20}});
G.updateSectionFlag(segment_260, "@Crenel Base - Minish Hole/Chest", 0x2002d28, 0x01);
G.updateSectionFlag(segment_260, "@Castor Wilds - Platform Chest/Chest", 0x2002cbd, 0x10);
G.updateSectionFlag(segment_260, "@Castor Wilds - Diving Spots/Diving Top", 0x2002cc0, 0x04);
G.updateSectionFlag(segment_260, "@Castor Wilds - Diving Spots/Diving Middle", 0x2002cc0, 0x08);
G.updateSectionFlag(segment_260, "@Castor Wilds - Diving Spots/Diving Bottom", 0x2002cc0, 0x10);
G.updateSectionFlag(segment_260, "@Castor Wilds - Mulldozers/Big Chest", 0x2002cde, 0x01);
G.updateSectionFlag(segment_260, "@Castor Wilds - Northern Minish Crack/Chest", 0x2002cde, 0x08);
G.updateSectionFlag(segment_260, "@Castor Wilds - Western Minish Crack/Chest", 0x2002cde, 0x10);
G.updateSectionFlag(segment_260, "@Castor Wilds - Vine Minish Crack/Chest", 0x2002cde, 0x20);
G.updateSectionFlag(segment_260, "@Castor Wilds - Mulldozers/Left Chest", 0x2002cf0, 0x20);
G.updateDecreaseCount(segment_260, "@Castor Wilds - Mitts Cave/Chests", {1: {1: 0x2002d04, 2: 0x01}, 2: {1: 0x2002d04, 2: 0x02}});
G.updateSectionFlag(segment_260, "@Castor Wilds - South Lake Cave/Chest", 0x2002d22, 0x10);
G.updateSectionFlag(segment_260, "@Castor Wilds - North Cave/Chest", 0x2002d22, 0x40);
G.updateSectionFlag(segment_260, "@Castor Wilds - Northeast Lake Cave/Heart Piece", 0x2002d23, 0x01);
G.updateSectionFlag(segment_260, "@Castor Wilds - Darknut/Kill", 0x2002d23, 0x04);
G.updateSectionFlag(segment_260, "@Castor Wilds - Dojo/Heart Piece", 0x2002d2b, 0x80);
G.updateSectionFlag(segment_260, "@Castor Wilds - Water Minish Hole/Heart Piece", 0x2002d2c, 0x10);
G.updateSectionFlag(segment_260, "@Castor Wilds - Water Minish Hole/Chest", 0x2002d2c, 0x20);
G.updateDecreaseCount(segment_260, "@Wind Ruins - Armos Kill/Chests", {1: {1: 0x2002cc2, 2: 0x08}, 2: {1: 0x2002cc2, 2: 0x10}});
G.updateSectionFlag(segment_260, "@Wind Ruins - Pre FOW/Chest", 0x2002cd2, 0x10);
G.updateSectionFlag(segment_260, "@Wind Ruins - 4 Pillars/Chest", 0x2002cd4, 0x04);
G.updateSectionFlag(segment_260, "@Wind Ruins - Minish Hole/Chest", 0x2002cde, 0x04);
G.updateSectionFlag(segment_260, "@Wind Ruins - Minish Crack/Chest", 0x2002cf0, 0x10);
G.updateSectionFlag(segment_260, "@Wind Ruins - Beanstalk/Big Chest", 0x2002d0c, 0x80);
G.updateSectionFlag(segment_260, "@Wind Ruins - Bombable Wall/Chest", 0x2002d22, 0x80);
G.updateSectionFlag(segment_260, "@Wind Ruins - Minish Wall Hole/Heart Piece", 0x2002d2b, 0x40);
G.updateSectionFlag(segment_260, "@Royal Valley - Lost Woods Secret/Chest (Left Left Left Up Up Up)", 0x2002cc7, 0x04);
G.updateSectionFlag(segment_260, "@Royal Valley - Northwest Grave/Chest", 0x2002cd3, 0x04);
G.updateSectionFlag(segment_260, "@Royal Valley - Northwest Grave/Heart Piece", 0x2002d27, 0x20);
G.updateSectionFlag(segment_260, "@Royal Valley - Northeast Grave/Chest", 0x2002cd3, 0x08);
G.updateSectionFlag(segment_260, "@Royal Valley - Northeast Grave/Grave Chest", 0x2002d27, 0x40);
G.updateSectionFlag(segment_260, "@Royal Valley - Dampe/Gift", 0x2002ce9, 0x02);
G.updateSectionFlag(segment_260, "@Royal Valley - Great Fairy/Gift", 0x2002cef, 0x40);
G.updateSectionFlag(segment_260, "@Pre Royal Valley - Chest/Chest", 0x2002cd3, 0x20);
G.updateSectionFlag(segment_260, "@Royal Crypt/King Gustaf", 0x2002d02, 0x04);
G.updateSectionFlag(segment_260, "@Royal Crypt/Left Path", 0x2002d12, 0x40);
G.updateSectionFlag(segment_260, "@Royal Crypt/Right Path", 0x2002d12, 0x80);
G.updateSectionFlag(segment_260, "@Royal Crypt/First Gibdos", 0x2002d14, 0x10);
G.updateSectionFlag(segment_260, "@Royal Crypt/Other Gibdos", 0x2002d14, 0x20);
G.updateSectionFlag(segment_260, "@Crypt - King Gustaf/Gift", 0x2002d02, 0x04);
G.updateSectionFlag(segment_260, "@Crypt - Left Path/Chest", 0x2002d12, 0x40);
G.updateSectionFlag(segment_260, "@Crypt - Right Path/Chest", 0x2002d12, 0x80);
G.updateSectionFlag(segment_260, "@Crypt - Gibdos/First Kill", 0x2002d14, 0x10);
G.updateSectionFlag(segment_260, "@Crypt - Gibdos/Second Kill", 0x2002d14, 0x20);
G.updateSectionFlag(segment_260, "@Trilby Highlands - Business Scrub/Item", 0x2002ca7, 0x04);
G.updateSectionFlag(segment_260, "@Trilby Highlands - Northern Chest/Chest", 0x2002cd2, 0x40);
G.updateSectionFlag(segment_260, "@Trilby Highlands - Rocks Chest/Chest", 0x2002cd3, 0x10);
G.updateDecreaseCount(segment_260, "@Trilby Highlands - Mitts Cave/Chests", {1: {1: 0x2002d04, 2: 0x80}, 2: {1: 0x2002d05, 2: 0x02}});
G.updateSectionFlag(segment_260, "@Trilby Highlands - Fusion Mitts Cave/Chest", 0x2002d05, 0x01);
G.updateSectionFlag(segment_260, "@Trilby Highlands - Bomb Wall/Chest", 0x2002d1d, 0x20);
G.updateDecreaseCount(segment_260, "@Trilby Highlands - Rupee Cave/Rupees", {1: {1: 0x2002d20, 2: 0x10}, 2: {1: 0x2002d20, 2: 0x20}, 3: {1: 0x2002d20, 2: 0x40}, 4: {1: 0x2002d20, 2: 0x80}, 5: {1: 0x2002d21, 2: 0x01}, 6: {1: 0x2002d21, 2: 0x02}, 7: {1: 0x2002d21, 2: 0x04}, 8: {1: 0x2002d21, 2: 0x08}, 9: {1: 0x2002d21, 2: 0x10}, 10: {1: 0x2002d21, 2: 0x20}, 11: {1: 0x2002d21, 2: 0x40}, 12: {1: 0x2002d21, 2: 0x80}, 13: {1: 0x2002d22, 2: 0x01}, 14: {1: 0x2002d22, 2: 0x02}, 15: {1: 0x2002d22, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Western Woods - North Digging Spots/Buried Treasure", {1: {1: 0x2002cce, 2: 0x08}, 2: {1: 0x2002cce, 2: 0x10}, 3: {1: 0x2002cce, 2: 0x20}, 4: {1: 0x2002cce, 2: 0x40}, 5: {1: 0x2002cce, 2: 0x80}, 6: {1: 0x2002ccf, 2: 0x01}});
G.updateDecreaseCount(segment_260, "@Western Woods - South Digging Spots/Buried Treasure", {1: {1: 0x2002ccf, 2: 0x02}, 2: {1: 0x2002ccf, 2: 0x04}});
G.updateSectionFlag(segment_260, "@Western Woods - Chest/Freestanding Chest", 0x2002ccf, 0x10);
G.updateSectionFlag(segment_260, "@Western Woods - Percy's House/Percy Reward", 0x2002ce3, 0x80);
G.updateSectionFlag(segment_260, "@Western Woods - Percy's House/Moblin Reward", 0x2002ce4, 0x04);
G.updateSectionFlag(segment_260, "@Western Woods - Tree/Heart Piece", 0x2002cef, 0x01);
G.updateSectionFlag(segment_260, "@Western Woods - Beanstalk/Chest", 0x2002d0d, 0x08);
G.updateDecreaseCount(segment_260, "@Western Woods - Beanstalk/Rupees", {1: {1: 0x2002d0d, 2: 0x10}, 2: {1: 0x2002d0d, 2: 0x20}, 3: {1: 0x2002d0d, 2: 0x40}, 4: {1: 0x2002d0d, 2: 0x80}, 5: {1: 0x2002d0e, 2: 0x01}, 6: {1: 0x2002d0e, 2: 0x02}, 7: {1: 0x2002d0e, 2: 0x04}, 8: {1: 0x2002d0e, 2: 0x08}, 9: {1: 0x2002d0f, 2: 0x40}, 10: {1: 0x2002d0f, 2: 0x80}, 11: {1: 0x2002d10, 2: 0x01}, 12: {1: 0x2002d10, 2: 0x02}, 13: {1: 0x2002d10, 2: 0x04}, 14: {1: 0x2002d10, 2: 0x08}, 15: {1: 0x2002d10, 2: 0x10}, 16: {1: 0x2002d10, 2: 0x20}});
G.updateSectionFlag(segment_260, "@Castle - Moat/Left Chest", 0x2002cbe, 0x04);
G.updateSectionFlag(segment_260, "@Castle - Moat/Right Chest", 0x2002cbe, 0x08);
G.updateSectionFlag(segment_260, "@Castle - Dojo/Heart Piece", 0x2002d2c, 0x08);
G.updateSectionFlag(segment_260, "@Castle - Right Fountain/Dry Fountain", 0x2002d0e, 0x10);
G.updateSectionFlag(segment_260, "@Castle - Right Fountain/Minish Hole", 0x2002d28, 0x10);
G.updateSectionFlag(segment_260, "@Castle - Left Fountain/Minish Hole", 0x2002d28, 0x20);
G.updateSectionFlag(segment_260, "@North Field - Digging Spot/Digging", 0x2002ccd, 0x20);
G.updateSectionFlag(segment_260, "@North Field - Top Left Tree/Chest", 0x2002d1c, 0x10);
G.updateSectionFlag(segment_260, "@North Field - Top Right Tree/Chest", 0x2002d1c, 0x20);
G.updateSectionFlag(segment_260, "@North Field - Bottom Left Tree/Chest", 0x2002d1c, 0x40);
G.updateSectionFlag(segment_260, "@North Field - Bottom Right Tree/Chest", 0x2002d1c, 0x80);
G.updateSectionFlag(segment_260, "@North Field - Tingle Chest/Big Chest", 0x2002d1d, 0x01);
G.updateSectionFlag(segment_260, "@North Field - Cave/Heart Piece", 0x2002d2b, 0x08);
G.updateSectionFlag(segment_260, "@Town - Eastern Shops/Simon's Simulations", 0x2002c9c, 0x02);
G.updateSectionFlag(segment_260, "@Town - Anju/Round 10 Gift", 0x2002ca5, 0x80);
G.UpdateCucco(segment_260);
G.UpdateGoronShop(segment_260);
G.updateSectionFlag(segment_260, "@Town - Hearth Ledge/Chest", 0x2002cd5, 0x01);
G.updateSectionFlag(segment_260, "@Town - School/Roof Chest", 0x2002cd5, 0x02);
G.updateSectionFlag(segment_260, "@Town - School/Pull the Statue", 0x2002cfc, 0x40);
G.updateSectionFlag(segment_260, "@Town - Bell/Heart Piece", 0x2002cd5, 0x20);
G.updateSectionFlag(segment_260, "@Town - Cafe/Lady Next to Cafe - Gift", 0x2002cd6, 0x40);
G.updateSectionFlag(segment_260, "@Town - Inn/Right Pot", 0x2002ce0, 0x80);
G.updateSectionFlag(segment_260, "@Town - Inn/Back Door - Heart Piece", 0x2002cf3, 0x01);
G.updateSectionFlag(segment_260, "@Town - Stockwell's Shop/Dog Food Bottle", 0x2002ce6, 0x08);
G.updateSectionFlag(segment_260, "@Town - Library/Yellow Minish - Gift", 0x2002ceb, 0x01);
G.updateSectionFlag(segment_260, "@Town - Eastern Shops/Figurine House Heart Piece", 0x2002cf2, 0x10);
G.updateDecreaseCount(segment_260, "@Town - Eastern Shops/Figurine House", {1: {1: 0x2002cf2, 2: 0x20}, 2: {1: 0x2002cf2, 2: 0x40}, 3: {1: 0x2002cf2, 2: 0x80}});
G.updateSectionFlag(segment_260, "@Town - Digging Cave/Basement Left - Chest", 0x2002cfc, 0x80);
G.updateDecreaseCount(segment_260, "@Town - Digging Cave/Chests", {1: {1: 0x2002d04, 2: 0x04}, 2: {1: 0x2002d04, 2: 0x08}, 3: {1: 0x2002d04, 2: 0x10}});
G.updateSectionFlag(segment_260, "@Town - Mayor's House Basement/Chest", 0x2002cfd, 0x01);
G.updateSectionFlag(segment_260, "@Town - Hyrule Well/Bottom Chest", 0x2002cfd, 0x02);
G.updateSectionFlag(segment_260, "@Town - Hyrule Well/Center Chest", 0x2002cfd, 0x04);
G.updateSectionFlag(segment_260, "@Town - Fountain/Mulldozers", 0x2002cfd, 0x80);
G.updateSectionFlag(segment_260, "@Town - Fountain/Chest", 0x2002cfe, 0x01);
G.updateSectionFlag(segment_260, "@Town - Fountain/Heart Piece", 0x2002d14, 0x08);
G.updateSectionFlag(segment_260, "@Town - Flippers Cave/Under the Waterfall", 0x2002cfe, 0x08);
G.updateSectionFlag(segment_260, "@Town - Flippers Cave/Scissor Beetles", 0x2002cfe, 0x10);
G.updateSectionFlag(segment_260, "@Town - Flippers Cave/Frozen Chest", 0x2002cfe, 0x20);
G.updateSectionFlag(segment_260, "@Town - Stockwell's Shop/Attic Chest", 0x2002d0a, 0x80);
G.updateSectionFlag(segment_260, "@Town - School Gardens/Heart Piece", 0x2002d0b, 0x40);
G.updateDecreaseCount(segment_260, "@Town - School Gardens/Garden Chests", {1: {1: 0x2002d0b, 2: 80}, 2: {1: 0x2002d0c, 2: 0x01}, 3: {1: 0x2002d0c, 2: 0x02}});
G.updateSectionFlag(segment_260, "@Town - School Gardens/Minish Path Chest", 0x2002d11, 0x01);
G.updateSectionFlag(segment_260, "@Town - Bakery Attic/Chest", 0x2002d13, 0x20);
G.updateSectionFlag(segment_260, "@Town - Waterfall/Waterfall", 0x2002d1d, 0x40);
G.updateSectionFlag(segment_260, "@South Field - Tingle/Gift", 0x2002ca3, 0x04);
G.updateSectionFlag(segment_260, "@South Field - Near Link's House Chest/Chest", 0x2002cd3, 0x02);
G.updateSectionFlag(segment_260, "@South Field - Smith's House/Chests", 0x2002cde, 0x40);
G.updateSectionFlag(segment_260, "@South Field - Tree Heart Piece/Heart Piece", 0x2002cee, 0x80);
G.updateDecreaseCount(segment_260, "@South Field - Rupee Cave/Rupees", {1: {1: 0x2002d1e, 2: 0x20}, 2: {1: 0x2002d1e, 2: 0x40}, 3: {1: 0x2002d1e, 2: 0x80}, 4: {1: 0x2002d1f, 2: 0x01}, 5: {1: 0x2002d1f, 2: 0x02}, 6: {1: 0x2002d1f, 2: 0x04}, 7: {1: 0x2002d1f, 2: 0x08}, 8: {1: 0x2002d1f, 2: 0x10}, 9: {1: 0x2002d1f, 2: 0x20}, 10: {1: 0x2002d1f, 2: 0x40}, 11: {1: 0x2002d1f, 2: 0x80}, 12: {1: 0x2002d20, 2: 0x01}, 13: {1: 0x2002d20, 2: 0x02}, 14: {1: 0x2002d20, 2: 0x04}, 15: {1: 0x2002d20, 2: 0x08}});
G.updateSectionFlag(segment_260, "@South Field - Minish Flippers Hole/Heart Piece", 0x2002d2c, 0x02);
G.updateSectionFlag(segment_260, "@Veil Falls - Heart Piece/Heart Piece", 0x2002cd0, 0x01);
G.updateSectionFlag(segment_260, "@Veil Falls - Upper Rocks/Digging", 0x2002cd0, 0x80);
G.updateSectionFlag(segment_260, "@Veil Falls - Upper Rocks/Chest", 0x2002cd3, 0x80);
G.updateSectionFlag(segment_260, "@Veil Falls - South Digging Spot/Digging", 0x2002cda, 0x80);
G.updateSectionFlag(segment_260, "@Veil Falls - Mitts Cave/Chest", 0x2002d05, 0x04);
G.updateSectionFlag(segment_260, "@Veil Falls - Mitts Cave/Heart Piece", 0x2002d05, 0x20);
G.updateSectionFlag(segment_260, "@Veil Falls - Source of the Flow Cave/Bombable Wall First Chest", 0x2002d25, 0x10);
G.updateSectionFlag(segment_260, "@Veil Falls - Source of the Flow Cave/Bombable Wall Second Chest", 0x2002cd0, 0x02);
G.updateSectionFlag(segment_260, "@Veil Falls - Upper Cave/Freestanding Chest", 0x2002d25, 0x01);
G.updateSectionFlag(segment_260, "@Veil Falls - Upper Cave/Bomb Wall Chest", 0x2002d25, 0x04);
G.updateDecreaseCount(segment_260, "@Veil Falls - Upper Cave/Downstairs Rupees", {1: {1: 0x2002d25, 2: 0x20}, 2: {1: 0x2002d25, 2: 0x40}, 3: {1: 0x2002d25, 2: 0x80}, 4: {1: 0x2002d26, 2: 0x01}, 5: {1: 0x2002d26, 2: 0x02}, 6: {1: 0x2002d26, 2: 0x04}, 7: {1: 0x2002d26, 2: 0x08}, 8: {1: 0x2002d26, 2: 0x10}, 9: {1: 0x2002d26, 2: 0x20}});
G.updateDecreaseCount(segment_260, "@Veil Falls - Upper Cave/Underwater Rupees", {1: {1: 0x2002d26, 2: 0x40}, 2: {1: 0x2002d26, 2: 0x80}, 3: {1: 0x2002d27, 2: 0x01}, 4: {1: 0x2002d27, 2: 0x02}, 5: {1: 0x2002d27, 2: 0x04}, 6: {1: 0x2002d27, 2: 0x08}});
G.updateSectionFlag(segment_260, "@Veil Falls - Upper Waterfall/Heart Piece", 0x2002d27, 0x10);
G.updateSectionFlag(segment_260, "@Veil Falls - Biggoron/Mirror Shield", 0x2002cd1, 0x10);
G.updateSectionFlag(segment_260, "@Veil Falls South - Heart Piece/Heart Piece", 0x2002cd1, 0x02);
G.updateSectionFlag(segment_260, "@Veil Falls South - Mitts Cave/Left Chest", 0x2002d05, 0x08);
G.updateSectionFlag(segment_260, "@Veil Falls South - Mitts Cave/Right Chest", 0x2002d05, 0x10);
G.updateSectionFlag(segment_260, "@Veil Falls South - Rupees/Rupee 1", 0x2002cd0, 0x04);
G.updateSectionFlag(segment_260, "@Veil Falls South - Rupees/Rupee 2", 0x2002cd0, 0x08);
G.updateSectionFlag(G.segmemt, "@Veil Falls South - Rupees/Rupee 3", 0x2002cd0, 0x10);
G.updateSectionFlag(segment_260, "@Veil Falls South - North Ranch Chest/Chest", 0x2002cd3, 0x40);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Digging Spot/Digging (Above Tree)", 0x2002ccb, 0x20);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Malon's Pot/Pot", 0x2002ce5, 0x20);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Minish Crack/Chest", 0x2002cf2, 0x04);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Bonk the Tree/Chest", 0x2002d11, 0x02);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Bonk the Tree/Heart Piece", 0x2002d13, 0x04);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Cave/Chest", 0x2002d1d, 0x80);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Cave/Hidden Chest (Bomb Wall)", 0x2002d1e, 0x04);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Dried Up Pond/Big Chest", 0x2002d1e, 0x10);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Goron Quest/Big Chest", 0x2002d2a, 0x40);
G.updateSectionFlag(segment_260, "@Lon Lon Ranch - Goron Quest/Chest", 0x2002d2a, 0x80);
G.updateSectionFlag(segment_260, "@Eastern Hills - Farm/Chest", 0x2002cd2, 0x04);
G.updateSectionFlag(segment_260, "@Eastern Hills - Mitts Cave/Rupee", 0x2002d04, 0x40);
G.updateSectionFlag(segment_260, "@Eastern Hills - Beanstalk/Heart Piece", 0x2002d0d, 0x01);
G.updateDecreaseCount(segment_260, "@Eastern Hills - Beanstalk/Chests", {1: {1: 0x2002d0d, 2: 0x02}, 2: {1: 0x2002d0d, 2: 0x04}});
G.updateSectionFlag(segment_260, "@Eastern Hills - Bombable Wall/Chest", 0x2002d22, 0x08);
G.updateSectionFlag(segment_260, "@Hylia - Lon Lon Ranch - North Heart Piece/Heart Piece", 0x2002ccb, 0x10);
G.updateSectionFlag(segment_260, "@Hylia - Cape Heart Piece/Heart Piece", 0x2002cbd, 0x01);
G.updateSectionFlag(segment_260, "@Hylia - Pond Heart Piece/Diving", 0x2002cbd, 0x02);
G.updateSectionFlag(segment_260, "@Hylia - Southern/Heart Piece", 0x2002cbd, 0x04);
G.updateSectionFlag(segment_260, "@Hylia - Librari/Gift", 0x2002cf2, 0x08);
G.updateSectionFlag(segment_260, "@Hylia - Middle Island Cave/Chest", 0x2002d02, 0x40);
G.updateDecreaseCount(segment_260, "@Hylia - Treasure Cave/Chest", {1: {1: 0x2002d02, 2: 0x80}, 2: {1: 0x2002d03, 2: 0x02}, 3: {1: 0x2002d03, 2: 0x04}, 4: {1: 0x2002d03, 2: 0x08}, 5: {1: 0x2002d03, 2: 0x10}, 6: {1: 0x2002d03, 2: 0x20}, 7: {1: 0x2002d03, 2: 0x40}});
G.updateSectionFlag(segment_260, "@Hylia - Treasure Cave/Beanstalk - Heart Piece", 0x2002d0c, 0x10);
G.updateDecreaseCount(segment_260, "@Hylia - Treasure Cave/Beanstalk - Chest", {1: {1: 0x2002d0c, 2: 0x20}, 2: {1: 0x2002d0c, 2: 0x40}});
G.updateSectionFlag(segment_260, "@Hylia - Lake Cabin/Chest", 0x2002d11, 0x10);
G.updateSectionFlag(segment_260, "@Hylia - North Minish Hole/Chest", 0x2002d2a, 0x04);
G.updateSectionFlag(segment_260, "@Hylia - Dojo/Heart Piece", 0x2002d2c, 0x04);
G.updateSectionFlag(segment_260, "@Hylia - Minish Woods - North Minish Hole/Chest", 0x2002d28, 0x04);
G.updateSectionFlag(segment_260, "@Minish Woods - Great Fairy/Gift", 0x2002cef, 0x80);
G.updateSectionFlag(segment_260, "@Minish Woods - Post Minish Village/Chest", 0x2002cdb, 0x08);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Flippers Cave/Middle Chest", 0x2002d2a, 0x08);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Flippers Cave/Right Chest", 0x2002d2a, 0x10);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Flippers Cave/Left Chest", 0x2002d2a, 0x20);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Flippers Cave/Left Heart Piece", 0x2002d2b, 0x04);
G.updateSectionFlag(segment_260, "@Minish Woods - Belari/Gift 2nd Item", 0x2002cf2, 0x01);
G.updateSectionFlag(segment_260, "@Minish Woods - Pre Minish Village - Minish Hole/Chest", 0x2002cf0, 0x08);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Village/Heart Piece", 0x2002cf4, 0x04);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Village/Barrel", 0x2002cf5, 0x04);
G.updateSectionFlag(segment_260, "@Minish Woods - Minish Village/Chest", 0x2002d11, 0x04);
G.updateSectionFlag(segment_260, "@Minish Woods - Entrance/Chest", 0x2002cd3, 0x01);
G.updateSectionFlag(segment_260, "@Minish Woods - Shrine Heart Piece/Heart Piece", 0x2002cc3, 0x10);
G.updateSectionFlag(segment_260, "@Minish Woods - Pre Stump Chest/Chest", 0x2002cd2, 0x20);
G.updateSectionFlag(segment_260, "@Minish Woods - Pre Shrine Chest/Chest", 0x2002cd2, 0x80);
G.updateDecreaseCount(segment_260, "@Minish Woods - Like Like Cave/Chests", {1: {1: 0x2002d02, 2: 0x10}, 2: {1: 0x2002d02, 2: 0x20}});
G.updateSectionFlag(segment_260, "@Minish Woods North - Heart Piece/Heart Piece", 0x2002cc3, 0x08);
G.updateSectionFlag(segment_260, "@Minish Woods North - Cross the Pond/Chest", 0x2002cd2, 0x08);
G.updateSectionFlag(segment_260, "@Minish Woods North - Mitts Cave/Chest", 0x2002d02, 0x08);
G.updateSectionFlag(segment_260, "@Clouds - Top Left South Chest/Chest", 0x2002cd7, 0x20);
G.updateDecreaseCount(segment_260, "@Clouds - Top Left North Chests/Chests", {1: {1: 0x2002cd7, 2: 0x40}, 2: {1: 0x2002cd7, 2: 0x80}});
G.updateSectionFlag(segment_260, "@Clouds - Top Left North Chests/Digging", 0x2002cd8, 0x04);
G.updateSectionFlag(segment_260, "@Clouds - Kill Piranhas (North)/Kill", 0x2002cda, 0x02);
G.updateSectionFlag(segment_260, "@Clouds - Kill Piranhas (South)/Kill", 0x2002cda, 0x08);
G.updateSectionFlag(segment_260, "@Clouds - Bottom Left Chest/Chest", 0x2002cd8, 0x01);
G.updateSectionFlag(segment_260, "@Clouds - Southeast South Digging Spot/Digging", 0x2002cd9, 0x01);
G.updateSectionFlag(segment_260, "@Clouds - Southeast North Digging Spot/Digging", 0x2002cd8, 0x20);
G.updateSectionFlag(segment_260, "@Clouds - South Digging Spot/Digging", 0x2002cd8, 0x80);
G.updateSectionFlag(segment_260, "@Clouds - Center Right/Chest", 0x2002cd8, 0x02);
G.updateSectionFlag(segment_260, "@Clouds - Center Digging Spot/Digging", 0x2002cd8, 0x10);
G.updateSectionFlag(segment_260, "@Clouds - Center Left/Chest", 0x2002cd7, 0x10);
G.updateSectionFlag(segment_260, "@Clouds - Right Chest/Chest", 0x2002cd7, 0x08);
G.updateSectionFlag(segment_260, "@Clouds - Top Right Digging Spot/Digging", 0x2002cd8, 0x08);
G.updateSectionFlag(segment_260, "@Clouds - Bottom Left Digging Spot/Digging", 0x2002cd8, 0x40);
G.updateDecreaseCount(segment_260, "@Wind Tribe House/1F Chests", {1: {1: 0x2002cdc, 2: 0x20}, 2: {1: 0x2002cdc, 2: 0x40}});
G.updateSectionFlag(segment_260, "@Wind Tribe House/2F Chest", 0x2002cdc, 0x80);
G.updateDecreaseCount(segment_260, "@Wind Tribe House/3F Chests", {1: {1: 0x2002cdd, 2: 0x01}, 2: {1: 0x2002cdd, 2: 0x02}, 3: {1: 0x2002cdd, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Wind Tribe House/4F Chests", {1: {1: 0x2002cdd, 2: 0x40}, 2: {1: 0x2002cdd, 2: 0x80}});
G.updateSectionFlag(segment_260, "@Wind Tribe House/2F Save Gregal", 0x2002ce8, 0x20);
G.updateSectionFlag(segment_260, "@Wind Tribe House/2F Gregal's Gift", 0x2002ce8, 0x40);
G.updateSectionFlag(segment_260, "@DeepWoods/Slug Room", 0x2002d43, 0x20);
G.updateSectionFlag(segment_260, "@DeepWoods/Upstairs Chest", 0x2002d45, 0x04);
G.updateSectionFlag(segment_260, "@DeepWoods/Barrel Room Northwest", 0x2002d41, 0x08);
G.updateSectionFlag(segment_260, "@DeepWoods/West Side Big Chest", 0x2002d41, 0x02);
G.updateSectionFlag(segment_260, "@DeepWoods/Two Statue Room", 0x2002d40, 0x80);
G.updateSectionFlag(segment_260, "@DeepWoods/Mulldozer Key", 0x2002d42, 0x01);
G.updateSectionFlag(segment_260, "@DeepWoods/Two Lamp Chest", 0x2002d40, 0x10);
G.updateSectionFlag(segment_260, "@DeepWoods/Basement Switch Big Chest", 0x2002d44, 0x04);
G.updateSectionFlag(segment_260, "@DeepWoods/Basement Switch Chest", 0x2002d44, 0x02);
G.updateSectionFlag(segment_260, "@DeepWoods/Blue Warp Heart Piece", 0x2002d45, 0x80);
G.updateDecreaseCount(segment_260, "@DeepWoods/Puffstool Room", {1: {1: 0x2002d40, 2: 0x04}, 2: {1: 0x2002d40, 2: 0x08}});
G.updateSectionFlag(segment_260, "@DeepWoods/Madderpillar Chest", 0x2002d3f, 0x08);
G.updateSectionFlag(segment_260, "@DeepWoods/Madderpillar Heart Piece", 0x2002d46, 0x04);
G.updateSectionFlag(segment_260, "@DeepWoods/Basement Big Chest", 0x2002d43, 0x80);
G.updateSectionFlag(segment_260, "@DeepWoods/Green Chu", 0x2002d44, 0x80);
G.updateSectionFlag(segment_260, "@Deepwoods - Slug Room/Chest", 0x2002d43, 0x20);
G.updateSectionFlag(segment_260, "@Deepwoods - Upstairs Room/Chest", 0x2002d45, 0x04);
G.updateSectionFlag(segment_260, "@Deepwoods - Barrel Room Northwest/Chest", 0x2002d41, 0x08);
G.updateSectionFlag(segment_260, "@Deepwoods - West Side/Big Chest", 0x2002d41, 0x02);
G.updateSectionFlag(segment_260, "@Deepwoods - Two Statue Room/Chest", 0x2002d40, 0x80);
G.updateSectionFlag(segment_260, "@Deepwoods - Mulldozer Key/Kill", 0x2002d42, 0x01);
G.updateSectionFlag(segment_260, "@Deepwoods - Two Lamp/Chest", 0x2002d40, 0x10);
G.updateSectionFlag(segment_260, "@Deepwoods - Basement Switch Room Big Chest/Big Chest", 0x2002d44, 0x04);
G.updateSectionFlag(segment_260, "@Deepwoods - Basement Switch Room Chest/Chest", 0x2002d44, 0x02);
G.updateSectionFlag(segment_260, "@Deepwoods - Blue Warp/Heart Piece", 0x2002d45, 0x80);
G.updateDecreaseCount(segment_260, "@Deepwoods - Puffstool Room/Chest", {1: {1: 0x2002d40, 2: 0x04}, 2: {1: 0x2002d40, 2: 0x08}});
G.updateSectionFlag(segment_260, "@Deepwoods - Madderpillar Fight/Kill", 0x2002d3f, 0x08);
G.updateSectionFlag(segment_260, "@Deepwoods - Madderpillar Heart Piece/Heart Piece", 0x2002d46, 0x04);
G.updateSectionFlag(segment_260, "@Deepwoods - Basement Big Chest/Big Chest", 0x2002d43, 0x80);
G.updateSectionFlag(segment_260, "@Deepwoods - Green Chu/Heart", 0x2002d44, 0x80);
G.updateSectionFlag(segment_260, "@Cave Of Flame/Spiny Beetle Fight", 0x2002d5a, 0x04);
G.updateDecreaseCount(segment_260, "@Cave Of Flame/Rupees", {1: {1: 0x2002d5b, 2: 0x40}, 2: {1: 0x2002d5b, 2: 0x80}, 3: {1: 0x2002d5c, 2: 0x01}, 4: {1: 0x2002d5c, 2: 0x02}, 5: {1: 0x2002d5c, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Cave Of Flame/Big Chest Room", {1: {1: 0x2002d59, 2: 0x02}, 2: {1: 0x2002d59, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Cave Of Flame/First Rollobite Room", {1: {1: 0x2002d58, 2: 0x40}, 2: {1: 0x2002d58, 2: 0x80}});
G.updateSectionFlag(segment_260, "@Cave Of Flame/Bombable Wall Heart Piece", 0x2002d5b, 0x10);
G.updateSectionFlag(segment_260, "@Cave Of Flame/Spiny Chu Fight", 0x2002d57, 0x02);
G.updateSectionFlag(segment_260, "@Cave Of Flame/Spiny Chu Pillar Chest", 0x2002d57, 0x01);
G.updateDecreaseCount(segment_260, "@Cave Of Flame/Pre Lava Basement Room", {1: {1: 0x2002d59, 2: 0x10}, 2: {1: 0x2002d59, 2: 0x20}});
G.updateSectionFlag(segment_260, "@Cave Of Flame/Blade Chest", 0x2002d5a, 0x01);
G.updateDecreaseCount(segment_260, "@Cave Of Flame/Lava Basement (Left,Right)", {1: {1: 0x2002d5a, 2: 0x80}, 2: {1: 0x2002d5b, 2: 0x01}});
G.updateSectionFlag(segment_260, "@Cave Of Flame/Lava Basement Big Chest", 0x2002d5b, 0x02);
G.updateSectionFlag(segment_260, "@Cave Of Flame/Gleerok", 0x2002d5b, 0x04);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Spiny Beetle Fight/Kill", 0x2002d5a, 0x04);
G.updateDecreaseCount(segment_260, "@Cave Of Flame - Rupees/Rupees", {1: {1: 0x2002d5b, 2: 0x40}, 2: {1: 0x2002d5b, 2: 0x80}, 3: {1: 0x2002d5c, 2: 0x01}, 4: {1: 0x2002d5c, 2: 0x02}, 5: {1: 0x2002d5c, 2: 0x04}});
G.updateSectionFlag(segment_260, "@Cave Of Flame - Big Chest Room Big Chest/Big Chest", 0x2002d59, 0x04);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Big Chest Room Chest/Chest", 0x2002d59, 0x02);
G.updateSectionFlag(segment_260, "@Cave Of Flame - First Rollobite Room Pillar/Chest", 0x2002d58, 0x40);
G.updateSectionFlag(segment_260, "@Cave Of Flame - First Rollobite Room/Chest", 0x2002d58, 0x80);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Bombable Wall/Heart Piece", 0x2002d5b, 0x10);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Spiny Chu Fight/Kill", 0x2002d57, 0x02);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Spiny Chu Pillar Chest/Chest", 0x2002d57, 0x01);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Pre Lava Basement Room Block Chest/Chest", 0x2002d59, 0x10);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Pre Lava Basement Room Ledge/Chest", 0x2002d59, 0x20);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Blade Chest/Chest", 0x2002d5a, 0x01);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Lava Basement Left/Chest", 0x2002d5a, 0x80);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Lava Basement Right/Chest", 0x2002d5b, 0x01);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Lava Basement Big Chest/Big Chest", 0x2002d5b, 0x02);
G.updateSectionFlag(segment_260, "@Cave Of Flame - Gleerok/Heart", 0x2002d5b, 0x04);
G.updateSectionFlag(segment_260, "@Fortress/Entrance Far Left", 0x2002d05, 0x80);
G.updateSectionFlag(segment_260, "@Fortress/Wizzrobe Fight", 0x2002d74, 0x08);
G.updateSectionFlag(segment_260, "@Fortress/Entrance Large Rupee", 0x2002d05, 0x40);
G.updateDecreaseCount(segment_260, "@Fortress/Left Side Mitts Chests", {1: {1: 0x2002d06, 2: 0x01}, 2: {1: 0x2002d07, 2: 0x20}});
G.updateDecreaseCount(segment_260, "@Fortress/Left Side Rupees", {1: {1: 0x2002d06, 2: 0x20}, 2: {1: 0x2002d06, 2: 0x40}, 3: {1: 0x2002d06, 2: 0x80}, 4: {1: 0x2002d07, 2: 0x01}, 5: {1: 0x2002d07, 2: 0x04}, 6: {1: 0x2002d07, 2: 0x08}});
G.updateDecreaseCount(segment_260, "@Fortress/Left Side Rupees Grabbable", {1: {1: 0x2002d07, 2: 0x02}});
G.updateSectionFlag(segment_260, "@Fortress/Eyegores", 0x2002d6f, 0x10);
G.updateSectionFlag(segment_260, "@Fortress/Left Side Key Drop", 0x2002d73, 0x80);
G.updateDecreaseCount(segment_260, "@Fortress/Right Side Two Lever Room", {1: {1: 0x2002d73, 2: 0x20}, 2: {1: 0x2002d73, 2: 0x40}});
G.updateDecreaseCount(segment_260, "@Fortress/Right Side Mitts Chests", {1: {1: 0x2002d06, 2: 0x04}, 2: {1: 0x2002d07, 2: 0x40}});
G.updateSectionFlag(segment_260, "@Fortress/Right Side Key Drop", 0x2002d74, 0x02);
G.updateSectionFlag(segment_260, "@Fortress/Right Side Heart Piece", 0x2002d74, 0x80);
G.updateSectionFlag(segment_260, "@Fortress/Pedestal Chest", 0x2002d73, 0x02);
G.updateSectionFlag(segment_260, "@Fortress/Center Path Switch", 0x2002d06, 0x02);
G.updateSectionFlag(segment_260, "@Fortress/Bombable Wall Big Chest", 0x2002d08, 0x01);
G.updateSectionFlag(segment_260, "@Fortress/Bombable Wall Small Chest", 0x2002d08, 0x02);
G.updateSectionFlag(segment_260, "@Fortress/Clone Puzzle Key Drop", 0x2002d71, 0x40);
G.updateSectionFlag(segment_260, "@Fortress/Minish Dirt Room Key Drop", 0x2002d08, 0x10);
G.updateSectionFlag(segment_260, "@Fortress/Right Side Moldorm Top Pot", 0x2002d06, 0x08);
G.updateSectionFlag(segment_260, "@Fortress/Right Side Moldorm Bottom Pot", 0x2002d06, 0x10);
G.updateSectionFlag(segment_260, "@Fortress/Skull Room Chest", 0x2002d73, 0x04);
G.updateSectionFlag(segment_260, "@Fortress/Mazaal", 0x2002d72, 0x04);
G.updateSectionFlag(segment_260, "@Fortress/FOW Reward", 0x2002d74, 0x20);
G.updateSectionFlag(segment_260, "@Fortress - Far Left Entrance Room/Chest", 0x2002d05, 0x80);
G.updateSectionFlag(segment_260, "@Fortress - Entrance Rupee/Rupee", 0x2002d05, 0x40);
G.updateSectionFlag(segment_260, "@Fortress - Wizzrobe Fight/Kill", 0x2002d74, 0x08);
G.updateSectionFlag(segment_260, "@Fortress - Left Side 2nd Floor Mitts/Chest", 0x2002d06, 0x01);
G.updateDecreaseCount(segment_260, "@Fortress - Left Side Left Rupees/Rupees", {1: {1: 0x2002d06, 2: 0x20}, 2: {1: 0x2002d06, 2: 0x40}, 3: {1: 0x2002d06, 2: 0x80}, 4: {1: 0x2002d07, 2: 0x01}});
G.updateDecreaseCount(segment_260, "@Fortress - Left Side Right Rupees/Rupees", {1: {1: 0x2002d07, 2: 0x04}, 2: {1: 0x2002d07, 2: 0x08}});
G.updateDecreaseCount(segment_260, "@Fortress - Left Side Right Rupees/Rupees Grabbable", {1: {1: 0x2002d07, 2: 0x02}});
G.updateSectionFlag(segment_260, "@Fortress - Left Side 3rd Floor Mitts/Chest", 0x2002d07, 0x20);
G.updateSectionFlag(segment_260, "@Fortress - Eyegores/Kill", 0x2002d6f, 0x10);
G.updateSectionFlag(segment_260, "@Fortress - Left Side Key/Drop", 0x2002d73, 0x80);
G.updateSectionFlag(segment_260, "@Fortress - Two Lever Room Left/Chest", 0x2002d73, 0x20);
G.updateSectionFlag(segment_260, "@Fortress - Two Lever Room Right/Chest", 0x2002d73, 0x40);
G.updateSectionFlag(segment_260, "@Fortress - Right Side 2nd Floor Mitts/Chest", 0x2002d06, 0x04);
G.updateSectionFlag(segment_260, "@Fortress - Right Side 3rd Floor Mitts/Chest", 0x2002d07, 0x40);
G.updateSectionFlag(segment_260, "@Fortress - Right Side Key/Drop", 0x2002d74, 0x02);
G.updateSectionFlag(segment_260, "@Fortress - Right Side Heart Piece/Heart Piece", 0x2002d74, 0x80);
G.updateSectionFlag(segment_260, "@Fortress - Pedestal/Big Chest", 0x2002d73, 0x02);
G.updateSectionFlag(segment_260, "@Fortress - Center Path Switch/Drop", 0x2002d06, 0x02);
G.updateSectionFlag(segment_260, "@Fortress - Bombable Wall Big Chest/Big Chest", 0x2002d08, 0x01);
G.updateSectionFlag(segment_260, "@Fortress - Bombable Wall Chest/Chest", 0x2002d08, 0x02);
G.updateSectionFlag(segment_260, "@Fortress - Clone Puzzle Key/Drop", 0x2002d71, 0x40);
G.updateSectionFlag(segment_260, "@Fortress - Minish Dirt Room Key/Drop", 0x2002d08, 0x10);
G.updateSectionFlag(segment_260, "@Fortress - Right Side Top Moldorm Pot/Drop", 0x2002d06, 0x08);
G.updateSectionFlag(segment_260, "@Fortress - Right Side Left Moldorm Pot/Drop", 0x2002d06, 0x10);
G.updateSectionFlag(segment_260, "@Fortress - Skull Room/Big Chest", 0x2002d73, 0x04);
G.updateSectionFlag(segment_260, "@Fortress - Mazaal/Heart", 0x2002d72, 0x04);
G.updateSectionFlag(segment_260, "@Droplet/First Ice Block", 0x2002d8e, 0x04);
G.updateSectionFlag(segment_260, "@Droplet/Locked Ice Block", 0x2002d8d, 0x80);
G.updateSectionFlag(segment_260, "@Droplet/Post Madderpillar Chest", 0x2002d92, 0x80);
G.updateSectionFlag(segment_260, "@Droplet/Underwater Pot", 0x2002d93, 0x04);
G.updateSectionFlag(segment_260, "@Droplet/Overhang Chest", 0x2002d8b, 0x80);
G.updateDecreaseCount(segment_260, "@Droplet/Left Path Rupees", {1: {1: 0x2002d94, 2: 0x20}, 2: {1: 0x2002d94, 2: 0x40}, 3: {1: 0x2002d94, 2: 0x80}, 4: {1: 0x2002d95, 2: 0x01}, 5: {1: 0x2002d95, 2: 0x02}});
G.updateDecreaseCount(segment_260, "@Droplet/Right Path Rupees", {1: {1: 0x2002d95, 2: 0x10}, 2: {1: 0x2002d95, 2: 0x20}, 3: {1: 0x2002d95, 2: 0x40}});
G.updateDecreaseCount(segment_260, "@Droplet/Right Path Rupees Grabbable", {1: {1: 0x2002d95, 2: 0x04}, 2: {1: 0x2002d95, 2: 0x08}});
G.updateDecreaseCount(segment_260, "@Droplet/Upper Water Rupees", {1: {1: 0x2002d96, 2: 0x20}, 2: {1: 0x2002d96, 2: 0x40}, 3: {1: 0x2002d96, 2: 0x80}, 4: {1: 0x2002d97, 2: 0x01}, 5: {1: 0x2002d97, 2: 0x02}, 6: {1: 0x2002d97, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Droplet/Lower Water Rupees", {1: {1: 0x2002d95, 2: 0x80}, 2: {1: 0x2002d96, 2: 0x01}, 3: {1: 0x2002d96, 2: 0x02}, 4: {1: 0x2002d96, 2: 0x04}, 5: {1: 0x2002d96, 2: 0x08}, 6: {1: 0x2002d96, 2: 0x10}});
G.updateSectionFlag(segment_260, "@Droplet/Ice Puzzle Free Chest", 0x2002d8f, 0x08);
G.updateSectionFlag(segment_260, "@Droplet/Ice Puzzle Frozen Chest", 0x2002d8f, 0x04);
G.updateSectionFlag(segment_260, "@Droplet/Post Ice Puzzle Frozen Chest", 0x2002d93, 0x40);
G.updateDecreaseCount(segment_260, "@Droplet/Right Path Ice Walkway Chests", {1: {1: 0x2002d8b, 2: 0x01}, 2: {1: 0x2002d8b, 2: 0x04}});
G.updateSectionFlag(segment_260, "@Droplet/Right Path Ice Walkway Pot", 0x2002d8b, 0x02);
G.updateSectionFlag(segment_260, "@Droplet/Basement Frozen Chest", 0x2002d8d, 0x10);
G.updateSectionFlag(segment_260, "@Droplet/Blue Chu", 0x2002d8c, 0x80);
G.updateSectionFlag(segment_260, "@Droplet/Post Blue Chu Frozen Chest", 0x2002d92, 0x40);
G.updateSectionFlag(segment_260, "@Droplet/Dark Maze Bottom/Chest", 0x2002d8f, 0x80);
G.updateSectionFlag(segment_260, "@Droplet/Dark Maze Top Right", 0x2002d8f, 0x20);
G.updateSectionFlag(segment_260, "@Droplet/Dark Maze Top Left", 0x2002d8f, 0x40);
G.updateSectionFlag(segment_260, "@Droplet/Dark Maze Bomb Wall", 0x2002d91, 0x80);
G.updateSectionFlag(segment_260, "@Droplet/Octo", 0x2002d8c, 0x01);
G.updateSectionFlag(segment_260, "@Droplet - First Ice Block/Ice Block", 0x2002d8e, 0x04);
G.updateSectionFlag(segment_260, "@Droplet - Key Locked Ice Block/Ice Block", 0x2002d8d, 0x80);
G.updateSectionFlag(segment_260, "@Droplet - Post Madderpillar/Chest", 0x2002d92, 0x80);
G.updateSectionFlag(segment_260, "@Droplet - Underwater Pot/Drop", 0x2002d93, 0x04);
G.updateSectionFlag(segment_260, "@Droplet - Overhang/Chest", 0x2002d8b, 0x80);
G.updateDecreaseCount(segment_260, "@Droplet - Left Path/Rupees", {1: {1: 0x2002d94, 2: 0x20}, 2: {1: 0x2002d94, 2: 0x40}, 3: {1: 0x2002d94, 2: 0x80}, 4: {1: 0x2002d95, 2: 0x01}, 5: {1: 0x2002d95, 2: 0x02}});
G.updateDecreaseCount(segment_260, "@Droplet - Right Path/Rupees", {1: {1: 0x2002d95, 2: 0x10}, 2: {1: 0x2002d95, 2: 0x20}, 3: {1: 0x2002d95, 2: 0x40}});
G.updateDecreaseCount(segment_260, "@Droplet - Right Path/Rupees Grabbable", {1: {1: 0x2002d95, 2: 0x04}, 2: {1: 0x2002d95, 2: 0x08}});
G.updateDecreaseCount(segment_260, "@Droplet - Upper Underwater/Rupees", {1: {1: 0x2002d96, 2: 0x20}, 2: {1: 0x2002d96, 2: 0x40}, 3: {1: 0x2002d96, 2: 0x80}, 4: {1: 0x2002d97, 2: 0x01}, 5: {1: 0x2002d97, 2: 0x02}, 6: {1: 0x2002d97, 2: 0x04}});
G.updateDecreaseCount(segment_260, "@Droplet - Lower Underwater/Rupees", {1: {1: 0x2002d95, 2: 0x80}, 2: {1: 0x2002d96, 2: 0x01}, 3: {1: 0x2002d96, 2: 0x02}, 4: {1: 0x2002d96, 2: 0x04}, 5: {1: 0x2002d96, 2: 0x08}, 6: {1: 0x2002d96, 2: 0x10}});
G.updateSectionFlag(segment_260, "@Droplet - Ice Puzzle/Chest", 0x2002d8f, 0x08);
G.updateSectionFlag(segment_260, "@Droplet - Ice Puzzle Frozen/Chest", 0x2002d8f, 0x04);
G.updateSectionFlag(segment_260, "@Droplet - Post Ice Puzzle/Chest", 0x2002d93, 0x40);
G.updateSectionFlag(segment_260, "@Droplet - Right Path Ice Walkway First/Chest", 0x2002d8b, 0x01);
G.updateSectionFlag(segment_260, "@Droplet - Right Path Ice Walkway Second/Chest", 0x2002d8b, 0x04);
G.updateSectionFlag(segment_260, "@Droplet - Right Path Ice Walkway Pot/Drop", 0x2002d8b, 0x02);
G.updateSectionFlag(segment_260, "@Droplet - Basement Frozen/Chest", 0x2002d8d, 0x10);
G.updateSectionFlag(segment_260, "@Droplet - Blue Chu/Kill", 0x2002d8c, 0x80);
G.updateSectionFlag(segment_260, "@Droplet - Post Blue Chu Frozen/Chest", 0x2002d92, 0x40);
G.updateSectionFlag(segment_260, "@Droplet - Dark Maze Bottom/Chest", 0x2002d8f, 0x80);
G.updateSectionFlag(segment_260, "@Droplet - Dark Maze Bombable Wall/Chest", 0x2002d91, 0x80);
G.updateSectionFlag(segment_260, "@Droplet - Dark Maze Top Right/Chest", 0x2002d8f, 0x20);
G.updateSectionFlag(segment_260, "@Droplet - Dark Maze Top Left/Chest", 0x2002d8f, 0x40);
G.updateSectionFlag(segment_260, "@Droplet - Octo/Heart", 0x2002d8c, 0x01);
G.updateSectionFlag(segment_260, "@Palace/Firebar Grate", 0x2002daa, 0x40);
G.updateSectionFlag(segment_260, "@Palace/Wizzrobe Platform Fight", 0x2002daa, 0x10);
G.updateSectionFlag(segment_260, "@Palace/Pot Puzzle Key", 0x2002da7, 0x02);
G.updateDecreaseCount(segment_260, "@Palace/Rupees", {1: {1: 0x2002da7, 2: 0x04}, 2: {1: 0x2002da7, 2: 0x08}, 3: {1: 0x2002da7, 2: 0x10}, 4: {1: 0x2002da7, 2: 0x20}, 5: {1: 0x2002da7, 2: 0x40}});
G.updateSectionFlag(segment_260, "@Palace/Moblin Archer Chest", 0x2002da4, 0x80);
G.updateSectionFlag(segment_260, "@Palace/Flail Soldiers", 0x2002da4, 0x02);
G.updateSectionFlag(segment_260, "@Palace/Spark Chest", 0x2002da3, 0x40);
G.updateSectionFlag(segment_260, "@Palace/Pre Big Key Door Big Chest", 0x2002da2, 0x10);
G.updateSectionFlag(segment_260, "@Palace/Roller Chest", 0x2002da9, 0x80);
G.updateSectionFlag(segment_260, "@Palace/Dark Room Big", 0x2002dab, 0x02);
G.updateSectionFlag(segment_260, "@Palace/Dark Room Small", 0x2002dab, 0x04);
G.updateSectionFlag(segment_260, "@Palace/Fire Wizzrobe Fight", 0x2002da6, 0x80);
G.updateSectionFlag(segment_260, "@Palace/Twin Wizzrobe Fight", 0x2002da9, 0x40);
G.updateSectionFlag(segment_260, "@Palace/Heart Piece", 0x2002dac, 0x01);
G.updateSectionFlag(segment_260, "@Palace/Switch Chest", 0x2002da5, 0x80);
G.updateSectionFlag(segment_260, "@Palace/Bombarossa Maze", 0x2002da2, 0x20);
G.updateSectionFlag(segment_260, "@Palace/Block Maze Room", 0x2002da5, 0x02);
G.updateSectionFlag(segment_260, "@Palace/Block Maze Detour", 0x2002da2, 0x80);
G.updateSectionFlag(segment_260, "@Palace/Gyorg", 0x2002dab, 0x20);
G.updateSectionFlag(segment_260, "@Palace - Firebar Grate/Chest", 0x2002daa, 0x40);
G.updateSectionFlag(segment_260, "@Palace - Wizzrobe Platform Fight/Kill", 0x2002daa, 0x10);
G.updateSectionFlag(segment_260, "@Palace - Pot Puzzle Key/Drop", 0x2002da7, 0x02);
G.updateDecreaseCount(segment_260, "@Palace - Rupees/Rupees", {1: {1: 0x2002da7, 2: 0x04}, 2: {1: 0x2002da7, 2: 0x08}, 3: {1: 0x2002da7, 2: 0x10}, 4: {1: 0x2002da7, 2: 0x20}, 5: {1: 0x2002da7, 2: 0x40}});
G.updateSectionFlag(segment_260, "@Palace - Moblin Archer Chest/Chest", 0x2002da4, 0x80);
G.updateSectionFlag(segment_260, "@Palace - Flail Soldiers/Drop", 0x2002da4, 0x02);
G.updateSectionFlag(segment_260, "@Palace - Spark/Chest", 0x2002da3, 0x40);
G.updateSectionFlag(segment_260, "@Palace - Pre Big Key Door/Big Chest", 0x2002da2, 0x10);
G.updateSectionFlag(segment_260, "@Palace - Roller/Chest", 0x2002da9, 0x80);
G.updateSectionFlag(segment_260, "@Palace - Dark Room Big Chest/Big Chest", 0x2002dab, 0x02);
G.updateSectionFlag(segment_260, "@Palace - Dark Room Chest/Chest", 0x2002dab, 0x04);
G.updateSectionFlag(segment_260, "@Palace - Firerobe Fight/Kill", 0x2002da6, 0x80);
G.updateSectionFlag(segment_260, "@Palace - Twin Wizzrobe Fight/Kill", 0x2002da9, 0x40);
G.updateSectionFlag(segment_260, "@Palace - Heart Piece/Heart Piece", 0x2002dac, 0x01);
G.updateSectionFlag(segment_260, "@Palace - Switch/Chest", 0x2002da5, 0x80);
G.updateSectionFlag(segment_260, "@Palace - Bombarossa Maze/Chest", 0x2002da2, 0x20);
G.updateSectionFlag(segment_260, "@Palace - Block Maze Room/Chest", 0x2002da5, 0x02);
G.updateSectionFlag(segment_260, "@Palace - Block Maze Room Detour/Chest", 0x2002da2, 0x80);
G.updateSectionFlag(segment_260, "@Palace - Gyorg/Heart", 0x2002dab, 0x20);
G.updateSectionFlag(segment_260, "@DHC/Win", 0x2002ca6, 0x20);
G.updateSectionFlag(segment_260, "@DHC/Blade Chest", 0x2002dc0, 0x20);
G.updateSectionFlag(segment_260, "@DHC/Platform Chest", 0x2002dc1, 0x08);
G.updateSectionFlag(segment_260, "@DHC/Stone King", 0x2002dc2, 0x02);
G.updateSectionFlag(segment_260, "@DHC/Post Throne Big Chest", 0x2002dbf, 0x80);
G.updateSectionFlag(segment_260, "@DHC/Northeast Tower", 0x2002dbb, 0x80);
G.updateSectionFlag(segment_260, "@DHC/Southeast Tower", 0x2002dbc, 0x02);
G.updateSectionFlag(segment_260, "@DHC/Southwest Tower", 0x2002dbc, 0x01);
G.updateSectionFlag(segment_260, "@DHC/Northwest Tower", 0x2002dbb, 0x40);
G.updateSectionFlag(segment_260, "@DHC/Big Block Chest", 0x2002dbc, 0x08);
G.updateSectionFlag(segment_260, "@DHC/Vaati", 0x2002ca6, 0x20);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Pull the Pedestal/Win", 0x2002ca6, 0x20);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Blade/Chest", 0x2002dc0, 0x20);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Platform/Big Chest", 0x2002dc1, 0x08);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Stone King/Gift", 0x2002dc2, 0x02);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Post Throne/Big Chest", 0x2002dbf, 0x80);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Northeast Tower/Chest", 0x2002dbb, 0x80);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Southeast Tower/Chest", 0x2002dbc, 0x02);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Southwest Tower/Chest", 0x2002dbc, 0x01);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Northwest Tower/Chest", 0x2002dbb, 0x40);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Big Block/Big Chest", 0x2002dbc, 0x08);
G.updateSectionFlag(segment_260, "@Dark Hyrule Castle - Vaati/Kill", 0x2002ca6, 0x20);
}
};
G.updateKeys = function (segment_261) {
if ((!R.t(G.isInGame()))) {
return R.r1(false);
}
G.InvalidateReadCaches();
if (R.t(G.AUTOTRACKER_ENABLE_ITEM_TRACKING)) {
G.updateBigKeys(segment_261, "dws_bigkey");
G.updateBigKeys(segment_261, "cof_bigkey");
G.updateBigKeys(segment_261, "fow_bigkey");
G.updateBigKeys(segment_261, "tod_bigkey");
G.updateBigKeys(segment_261, "pow_bigkey");
G.updateBigKeys(segment_261, "dhc_bigkey");
G.updateToggleFlag(segment_261, "dws_map", 0x2002ead, 0x01);
G.updateToggleFlag(segment_261, "cof_map", 0x2002eae, 0x01);
G.updateToggleFlag(segment_261, "fow_map", 0x2002eaf, 0x01);
G.updateToggleFlag(segment_261, "tod_map", 0x2002eb0, 0x01);
G.updateToggleFlag(segment_261, "pow_map", 0x2002eb1, 0x01);
G.updateToggleFlag(segment_261, "dhc_map", 0x2002eb2, 0x01);
G.updateToggleFlag(segment_261, "dws_compass", 0x2002ead, 0x02);
G.updateToggleFlag(segment_261, "cof_compass", 0x2002eae, 0x02);
G.updateToggleFlag(segment_261, "fow_compass", 0x2002eaf, 0x02);
G.updateToggleFlag(segment_261, "tod_compass", 0x2002eb0, 0x02);
G.updateToggleFlag(segment_261, "pow_compass", 0x2002eb1, 0x02);
G.updateToggleFlag(segment_261, "dhc_compass", 0x2002eb2, 0x02);
G.updateSmallKeys(segment_261, "dws_smallkey", 0x2002e9d);
G.updateSmallKeys(segment_261, "cof_smallkey", 0x2002e9e);
G.updateSmallKeys(segment_261, "fow_smallkey", 0x2002e9f);
G.updateSmallKeys(segment_261, "tod_smallkey", 0x2002ea0);
G.updateSmallKeys(segment_261, "pow_smallkey", 0x2002ea1);
G.updateSmallKeys(segment_261, "dhc_smallkey", 0x2002ea2);
G.updateSmallKeys(segment_261, "rc_smallkey", 0x2002ea3);
}
if (R.t(G.AUTOTRACKER_ENABLE_LOCATION_TRACKING)) {
G.updateSectionFlag(segment_261, "@Town - Carlov/Gift", 0x2002ea5, 0x02);
G.updateSectionFlag(segment_261, "@Town - Eastern Shops/Rem", 0x2002ea4, 0x08);
G.updateSectionFlag(segment_261, "@Town - Julietta's House/Item", 0x2002ea4, 0x10);
G.updateSectionFlag(segment_261, "@Town - Dr. Left's House/Item", 0x2002ea4, 0x20);
G.updateSectionFlag(segment_261, "@Town - Swiftblade's Dojo/Spin Attack", 0x2002ea5, 0x10);
G.updateSectionFlag(segment_261, "@Town - Swiftblade's Dojo/Rock Breaker", 0x2002ea5, 0x20);
G.updateSectionFlag(segment_261, "@Town - Swiftblade's Dojo/Dash Attack", 0x2002ea5, 0x40);
G.updateSectionFlag(segment_261, "@Town - Swiftblade's Dojo/Down Thrust", 0x2002ea5, 0x80);
G.updateSectionFlag(segment_261, "@Town - Stockwell's Shop/Wallet Spot (80 Rupees)", 0x2002ea7, 0x01);
G.updateSectionFlag(segment_261, "@Town - Stockwell's Shop/Boomerang Spot (300 Rupees)", 0x2002ea7, 0x02);
G.updateSectionFlag(segment_261, "@Town - Stockwell's Shop/Quiver Spot (600 Rupees)", 0x2002ea7, 0x04);
G.updateSectionFlag(segment_261, "@Town - Stockwell's Shop/Bombag Spot (600 Rupees)", 0x2002ea8, 0x04);
G.updateSectionFlag(segment_261, "@Minish Woods North - Syrup's Hut/Item (60 Rupees)", 0x2002ea4, 0x04);
G.updateSectionFlag(segment_261, "@Minish Woods - Belari/Gift 1st Item", 0x2002ea5, 0x01);
G.updateSectionFlag(segment_261, "@Hylia - Lake Cabin/Item", 0x2002ea4, 0x40);
G.updateSectionFlag(segment_261, "@Hylia - Dojo/Waveblade", 0x2002ea6, 0x04);
G.updateSectionFlag(segment_261, "@Crenel - Mines/Melari", 0x2002ea4, 0x80);
G.updateSectionFlag(segment_261, "@Crenel - Business Scrub/Scrub", 0x2002ea5, 0x04);
G.updateSectionFlag(segment_261, "@Crenel - Dojo/Grayblade", 0x2002ea6, 0x01);
G.updateSectionFlag(segment_261, "@Castle - Dojo/Grimblade", 0x2002ea6, 0x02);
G.updateSectionFlag(segment_261, "@Castor Wilds - Dojo/Swiftblade", 0x2002ea6, 0x08);
G.updateSectionFlag(segment_261, "@Castor Wilds - Dojo Waterfall/Scarblade", 0x2002ea6, 0x10);
G.updateSectionFlag(segment_261, "@Castor Wilds - Joy Butterfly/Joy Butterfly", 0x2002ea7, 0x10);
G.updateSectionFlag(segment_261, "@Veil Falls South - Dojo Waterfall/Splitblade", 0x2002ea6, 0x20);
G.updateSectionFlag(segment_261, "@North Field - Dojo Waterfall/Greatblade", 0x2002ea6, 0x40);
G.updateSectionFlag(segment_261, "@Wind Ruins - Joy Butterfly/Joy Butterfly", 0x2002ea7, 0x08);
G.updateSectionFlag(segment_261, "@Royal Valley - Joy Butterfly/Joy Butterfly", 0x2002ea7, 0x20);
G.updateSectionFlag(segment_261, "@DHC/Pedestal Two Elements", 0x2002ea7, 0x80);
G.updateSectionFlag(segment_261, "@DHC/Pedestal Three Elements", 0x2002ea8, 0x01);
G.updateSectionFlag(segment_261, "@DHC/Pedestal Four Elements", 0x2002ea8, 0x02);
G.updateSectionFlag(segment_261, "@Dark Hyrule Castle - Pedestal Items/Two Elements", 0x2002ea7, 0x80);
G.updateSectionFlag(segment_261, "@Dark Hyrule Castle - Pedestal Items/Three Elements", 0x2002ea8, 0x01);
G.updateSectionFlag(segment_261, "@Dark Hyrule Castle - Pedestal Items/Four Elements", 0x2002ea8, 0x02);
}
};
G.UpdateWallLocation = function (segment_262) {
if (R.t(G.AUTOTRACKER_ENABLE_FUSER_TRACKING)) {
G.updateWall(segment_262, "fusions29", 0x2002c40);
G.updateWall(segment_262, "fusions25", 0x2002c67);
G.updateWall(segment_262, "fusions2b", 0x2002c68);
G.updateWall(segment_262, "fusions2f", 0x2002c69);
G.updateWall(segment_262, "fusions26", 0x2002c6a);
G.updateWall(segment_262, "fusions2a", 0x2002c6b);
if (G.has("fusionblue_vanilla")) {
G.updateWallUsedFixed("blueL", segment_262, {1: {1: 0x2002c40}, 2: {1: 0x2002c67}, 3: {1: 0x2002c68}, 4: {1: 0x2002c69}, 5: {1: 0x2002c6a}, 6: {1: 0x2002c6b}});
}
}
};
R.method(G.ScriptHost, "AddMemoryWatch", "Wall fusions", 0x2002c40, 0x2c, G.UpdateWallLocation);
R.method(G.ScriptHost, "AddMemoryWatch", "TMC Locations and Bosses", 0x2002c81, 0x200, G.updateLocations);
R.method(G.ScriptHost, "AddMemoryWatch", "TMC Item Data", 0x2002b30, 0x46, G.updateItemsFromMemorySegment);
R.method(G.ScriptHost, "AddMemoryWatch", "TMC Item Upgrades", 0x2002ae4, 0x0c, G.updateGearFromMemory);
R.method(G.ScriptHost, "AddMemoryWatch", "Graveyard Key", 0x2002ac0, 0x01, G.graveKey);
R.method(G.ScriptHost, "AddMemoryWatch", "TMC Keys", 0x2002d00, 0x200, G.updateKeys);
R.method(G.ScriptHost, "AddMemoryWatch", "TMC figurine", 0x2002af0, 0x01, G.figurine);
};
