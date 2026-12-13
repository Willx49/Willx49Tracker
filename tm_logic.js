// Logique du paquet PopTracker « Minish Cap Randomizer » (Deoxis Hysteria, licence MIT), traduite du Lua en JavaScript.
const TMLOGIC = (G, R) => {
// scripts/logic/common/Access.lua
(function () {
G.AccessEasternHills = function () {
if (((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("SHFWindCrest") === 1)) || (((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("AccessMinishWoods") === 1)))))) {
return R.r1(1);
} else if ((((G.function_Cached("CanDestroyTrees") === 2) || (((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("AccessMinishWoods") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessLonLon = function () {
if ((((G.function_Cached("LakeWindCrest") === 1) || (((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("MinishWindCrest") === 1))) && ((((G.has("llrkey") || G.has("cape")) || (G.function_Cached("LonLonNorthShortcut") === 1)) || ((G.has("flippers") && G.has("mitts")))))))))) {
return R.r1(1);
} else if (((((G.function_Cached("CanDestroyTrees") === 2) && ((((G.has("llrkey") || G.has("cape")) || (G.function_Cached("LonLonNorthShortcut") === 1)) || ((G.has("flippers") && G.has("mitts"))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessSouthLake = function () {
if ((((((G.function_Cached("AccessLonLon") === 1) && (G.function_Cached("CapeExtension") === 1))) || (((G.function_Cached("AccessNorthMinish") === 1) && G.has("mitts")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2))) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2))))) || (((((G.function_Cached("AccessNorthMinish") === 1) || (G.function_Cached("AccessNorthMinish") === 2))) && G.has("mitts"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessTreasureCave = function () {
if (((((G.function_Cached("AccessMinishWoods") === 1) && G.has("mitts")) && G.has("cape")))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessMinishWoods") === 2) && G.has("mitts")) && G.has("cape")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessMinishWoods = function () {
if (((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("CanDestroyTrees") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessNorthMinish = function () {
if ((((G.function_Cached("AccessMinishWoods") === 1) && ((((G.has("flippers") || G.has("cape")) || (G.function_Cached("LonLonSouthShortcut") === 1)) || (((G.function_Cached("AccessLonLon") === 1) && G.has("cane")))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2))) && ((((G.has("flippers") || G.has("cape")) || (G.function_Cached("LonLonSouthShortcut") === 1)) || (((((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2))) && G.has("cane")))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessBelari = function () {
if ((((((G.function_Cached("AccessMinishWoods") === 1) && (((G.function_Cached("OverworldBlocks") === 1) || (G.function_Cached("CompleteDeepwood") === 1))))) || (G.function_Cached("MinishWindCrest") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessMinishWoods") === 2) && (((G.function_Cached("OverworldBlocks") === 1) || (G.function_Cached("CompleteDeepwood") === 1))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessTrilby = function () {
if (((((((((G.function_Cached("WesternShortcut") === 1) || G.has("flippers")) || G.has("cape")) || (((G.function_Cached("HasSword") === 1) && (G.function_Cached("HasSpin") === 1)))) || (G.function_Cached("GuardSkip") === 1)) || (((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || G.has("grip")))))) || (((G.function_Cached("SwampWindCrest") === 1) && ((((G.function_Cached("HasBow") === 1) || G.has("boots")) || G.has("cape")))))))) {
return R.r1(1);
} else if (((G.function_Cached("GuardSkip") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessWestern = function () {
if (((((G.function_Cached("WesternShortcut") === 1) || (((G.function_Cached("AccessTrilby") === 1) && (((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)) || (G.function_Cached("TrilbyShortcut") === 1)))))) || (((G.function_Cached("SwampWindCrest") === 1) && ((((G.function_Cached("HasBow") === 1) || G.has("boots")) || G.has("cape")))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.AccessCrenel = function () {
if (((((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("LowerBean") === 1)) && ((G.has("grip") || ((((((G.function_Cached("BombWalls") === 1) || G.has("cape"))) && (G.function_Cached("CrenelDust") === 1)) && (((G.function_Cached("UpperBean") === 1) || (((G.function_Cached("BombWalls") === 1) && (G.function_Cached("OverworldBlocks") === 1))))))))))) || (G.function_Cached("CrenelWindCrest") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessTrilby") === 1) || (G.function_Cached("AccessTrilby") === 2))) && (G.function_Cached("LowerBean") === 1)) && ((G.has("grip") || ((((((G.function_Cached("BombWalls") === 1) || G.has("cape"))) && (((G.function_Cached("CrenelDust") === 1) || (G.function_Cached("CrenelDust") === 2)))) && (((G.function_Cached("UpperBean") === 1) || (((G.function_Cached("BombWalls") === 1) && (G.function_Cached("OverworldBlocks") === 1))))))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessMelari = function () {
if ((((G.function_Cached("CrenelWindCrest") === 1) || (((G.function_Cached("AccessCrenel") === 1) && ((((G.has("cane") && ((G.has("grip") || (G.function_Cached("CrenelMushroom") === 1))))) || (((G.has("grip") && (((G.has("cape") || (G.function_Cached("LightArrowBreak") === 1)) || G.has("gust")))) && (G.function_Cached("CrenelSwitch") === 1)))))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessCrenel") === 1) || (G.function_Cached("AccessCrenel") === 2))) && ((((G.has("cane") && ((G.has("grip") || (((G.function_Cached("CrenelMushroom") === 1) || (G.function_Cached("CrenelMushroom") === 2))))))) || (((G.has("grip") && (((G.has("cape") || (((G.function_Cached("LightArrowBreak") === 1) || (G.function_Cached("LightArrowBreak") === 2)))) || G.has("gust")))) && (((G.function_Cached("CrenelSwitch") === 1) || (G.function_Cached("CrenelSwitch") === 2))))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessSwamp = function () {
if ((((G.function_Cached("SwampWindCrest") === 1) || (((G.function_Cached("AccessWestern") === 1) && ((G.has("boots") || G.has("cape")))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.GotScrolls = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "sevenscrolls") >= 7))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.AccessRuins = function () {
if (((((G.function_Cached("AcceesRuinsFusion") === 1) && (G.function_Cached("AccessSwamp") === 1)) && ((G.has("cape") || ((G.has("boots") && ((((G.has("flippers") || (G.function_Cached("HasBow") === 1)) || (G.function_Cached("SwampShortcut") === 1)) || (G.function_Cached("SwampWindCrest") === 1)))))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("AcceesRuinsFusion") === 1) || (G.function_Cached("AcceesRuinsFusion") === 2))) && (G.function_Cached("AccessSwamp") === 1)) && ((G.has("cape") || ((G.has("boots") && ((((G.has("flippers") || (G.function_Cached("HasBow") === 1)) || (G.function_Cached("SwampShortcut") === 1)) || (G.function_Cached("SwampWindCrest") === 1)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessValley = function () {
if (((((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))) && (((G.function_Cached("OverworldBlocks") === 1) || (G.function_Cached("CapeExtension") === 1))))) {
return R.r1(1);
} else if (((((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))) && (G.function_Cached("CapeExtension") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessCrypt = function () {
if ((((((G.function_Cached("AccessValley") === 1) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("Graveyard") === 1)) && (G.function_Cached("CryptEntrance") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("Graveyard") === 1)) && (G.function_Cached("CryptEntrance") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessFalls = function () {
if (((((((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("FallsFusion") === 1)) && (G.function_Cached("DarkRooms") === 1)) && G.has("grip"))) || (G.function_Cached("FallsWindCrest") === 1)) || ((G.has("grip") && (((G.function_Cached("CloudWindCrest") === 1) || (((G.function_Cached("StrangerFusion") === 1) && (G.function_Cached("OpenWindTribe") === 1)))))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("FallsFusion") === 1) || (G.function_Cached("FallsFusion") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && G.has("grip")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessClouds = function () {
if ((((((G.function_Cached("AccessFalls") === 1) && G.has("grip"))) || (G.function_Cached("CloudWindCrest") === 1)) || (((G.function_Cached("StrangerFusion") === 1) && (G.function_Cached("OpenWindTribe") === 1))))) {
return R.r1(1);
} else if (((G.function_Cached("AccessFalls") === 2) && G.has("grip"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessCloudsWindTribe = function () {
if ((((G.function_Cached("AccessClouds") === 1) && (((G.has("cape") || G.has("mitts")) || G.has("fusiongold_complet")))))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && (((G.has("cape") || G.has("mitts")) || G.has("fusiongold_complet")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessWindTribe = function () {
if ((((((G.function_Cached("StrangerFusion") === 1) && (G.function_Cached("OpenWindTribe") === 1))) || (((G.function_Cached("AccessCloudsWindTribe") === 1) && (G.function_Cached("CloudFusions") === 1)))) || (G.function_Cached("CloudWindCrest") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("StrangerFusion") === 1) && (G.function_Cached("OpenWindTribe") === 1))) || ((((G.function_Cached("AccessCloudsWindTribe") === 1) || (G.function_Cached("AccessCloudsWindTribe") === 2))) && ((G.function_Cached("CloudFusions") === 1))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessDeepwood = function () {
if (((G.function_Cached("AccessMinishWoods") === 1) && (G.function_Cached("Festari") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessMinishWoods") === 2) && (G.function_Cached("Festari") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessCoF = function () {
if ((G.function_Cached("AccessMelari") === 1)) {
return R.r1(1);
} else if ((G.function_Cached("AccessMelari") === 2)) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoFBasementAccess = function () {
if ((((G.function_Cached("CoFRedWarp") === 1) || (((((((G.function_Cached("CoFBlueWarp") === 1) || (((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1))) && (G.function_Cached("CoFSpikeBeetle") === 1)) && (G.function_Cached("CoF1stDoor") === 1)) && (G.function_Cached("HasSword") === 1))))) && (G.function_Cached("CoF2ndDoor") === 1)) && G.has("cane")) && (G.function_Cached("HasSword") === 1)))))) {
return R.r1(1);
} else if ((((G.function_Cached("CoFRedWarp") === 1) || (((((((G.function_Cached("CoFBlueWarp") === 1) || ((((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))) && (((G.function_Cached("CoF1stDoor") === 1) || (G.function_Cached("CoF1stDoor") === 2)))) && (G.function_Cached("HasSword") === 1))))) && (((G.function_Cached("CoF2ndDoor") === 1) || (G.function_Cached("CoF2ndDoor") === 2)))) && G.has("cane")) && (G.function_Cached("HasSword") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessFortress = function () {
if ((((G.function_Cached("AccessRuins") === 1) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessRuins") === 2) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessDroplets = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && (G.function_Cached("CapeExtension") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2))) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessPalace = function () {
if (((G.function_Cached("AccessWindTribe") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessWindTribe") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessDHC = function () {
if ((((G.function_Cached("DhcDungeons") === 1) && G.has("dhc_open")))) {
return R.r1(1);
} else if ((((G.function_Cached("DhcDungeons") === 1) && G.has("dhc_open_fast")))) {
return R.r1(1);
} else if (((((G.function_Cached("DhcDungeons") === 1) && G.has("dhc_fast_vaati")) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("DhcDungeons") === 1) && G.has("dhc_closed")) || G.has("dhc_ped"))) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("DhcDungeons") === 2) && G.has("dhc_open")))) {
return R.r1(2);
} else if (((((((G.function_Cached("DhcDungeons") === 2) && G.has("dhc_closed")) || G.has("dhc_ped"))) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(2);
} else if ((((G.function_Cached("DhcDungeons") === 2) && G.has("dhc_open_fast")))) {
return R.r1(2);
} else if (((((G.function_Cached("DhcDungeons") === 2) && G.has("dhc_fast_vaati")) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCBlackKnight = function () {
if ((((G.function_Cached("DHCBlackKnightFight") === 1) && ((((G.function_Cached("DHCBlueWarp") === 1) || (((((G.function_Cached("DHCRedWarp") === 1) && (G.function_Cached("DHCChainSoldiers") === 1)) && (G.function_Cached("DHCGrateRoom") === 1)) && (G.function_Cached("OverworldBlocks") === 1)))) || (((((((((((G.function_Cached("DHC1stDoor") === 1) && (G.function_Cached("DHC2ndCanon") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("DHCThrone") === 1)) && (G.function_Cached("CanSplit4") === 1)) && (G.function_Cached("DHCOutsideSwitch") === 1)) && (G.function_Cached("DHCSwitchPuzzles") === 1)) && (G.function_Cached("DHCChainSoldiers") === 1)) && (G.function_Cached("DHCGrateRoom") === 1)) && (G.function_Cached("OverworldBlocks") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("DHCBlackKnightFight") === 1) || (G.function_Cached("DHCBlackKnightFight") === 2))) && ((((G.function_Cached("DHCBlueWarp") === 1) || (((((G.function_Cached("DHCRedWarp") === 1) && (((G.function_Cached("DHCChainSoldiers") === 1) || (G.function_Cached("DHCChainSoldiers") === 2)))) && (((G.function_Cached("DHCGrateRoom") === 1) || (G.function_Cached("DHCGrateRoom") === 2)))) && (G.function_Cached("OverworldBlocks") === 1)))) || (((((((((((((G.function_Cached("DHC1stDoor") === 1) || (G.function_Cached("DHC1stDoor") === 2))) && (G.function_Cached("DHC2ndCanon") === 1)) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("DHCThrone") === 1) || (G.function_Cached("DHCThrone") === 2)))) && (G.function_Cached("CanSplit4") === 1)) && (((G.function_Cached("DHCOutsideSwitch") === 1) || (G.function_Cached("DHCOutsideSwitch") === 2)))) && (((G.function_Cached("DHCSwitchPuzzles") === 1) || (G.function_Cached("DHCSwitchPuzzles") === 2)))) && (G.function_Cached("DHCChainSoldiers") === 1)) && (G.function_Cached("DHCGrateRoom") === 1)) && (G.function_Cached("OverworldBlocks") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCSouthTowers = function () {
if (((((((G.function_Cached("DHCBlueWarp") === 1) && (((G.function_Cached("OverworldBlocks") === 1) || G.has("cape")))) || (((((G.function_Cached("DHCRedWarp") === 1) && (G.function_Cached("DHCChainSoldiers") === 1)) && (G.function_Cached("DHCGrateRoom") === 1)) && (G.function_Cached("OverworldBlocks") === 1)))) || (((((((((((G.function_Cached("DHC1stDoor") === 1) && (G.function_Cached("DHC2ndCanon") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("DHCThrone") === 1)) && (G.function_Cached("CanSplit4") === 1)) && (G.function_Cached("DHCOutsideSwitch") === 1)) && (G.function_Cached("DHCSwitchPuzzles") === 1)) && (G.function_Cached("DHCChainSoldiers") === 1)) && (G.function_Cached("DHCGrateRoom") === 1)) && (G.function_Cached("OverworldBlocks") === 1))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("DHCBlueWarp") === 1) && (((G.function_Cached("OverworldBlocks") === 1) || G.has("cape")))) || (((((G.function_Cached("DHCRedWarp") === 1) && (((G.function_Cached("DHCChainSoldiers") === 1) || (G.function_Cached("DHCChainSoldiers") === 2)))) && (((G.function_Cached("DHCGrateRoom") === 1) || (G.function_Cached("DHCGrateRoom") === 2)))) && (G.function_Cached("OverworldBlocks") === 1)))) || (((((((((((((G.function_Cached("DHC1stDoor") === 1) || (G.function_Cached("DHC1stDoor") === 2))) && (G.function_Cached("DHC2ndCanon") === 1)) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("DHCThrone") === 1) || (G.function_Cached("DHCThrone") === 2)))) && (G.function_Cached("CanSplit4") === 1)) && (((G.function_Cached("DHCOutsideSwitch") === 1) || (G.function_Cached("DHCOutsideSwitch") === 2)))) && (((G.function_Cached("DHCSwitchPuzzles") === 1) || (G.function_Cached("DHCSwitchPuzzles") === 2)))) && (G.function_Cached("DHCChainSoldiers") === 1)) && (G.function_Cached("DHCGrateRoom") === 1)) && (G.function_Cached("OverworldBlocks") === 1))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Json_AccessDeepwood = function () {
if (((G.function_Cached("AccessDeepwood") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessDeepwood") === 2))) {
return R.r2(1, G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("AccessDeepwood") === 3))) {
return R.r2(1, G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(0);
}
};
G.Json_AccessCoF = function () {
if (((G.function_Cached("AccessCoF") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessCoF") === 2))) {
return R.r2(1, G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("AccessCoF") === 3))) {
return R.r2(1, G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(0);
}
};
G.Json_AccessFortress = function () {
if (((G.function_Cached("AccessFortress") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessFortress") === 2))) {
return R.r2(1, G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("AccessFortress") === 3))) {
return R.r2(1, G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(0);
}
};
G.Json_AccessDroplets = function () {
if (((G.function_Cached("AccessDroplets") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessDroplets") === 2))) {
return R.r2(1, G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("AccessDroplets") === 3))) {
return R.r2(1, G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(0);
}
};
G.Json_AccessPalace = function () {
if (((G.function_Cached("AccessPalace") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessPalace") === 2))) {
return R.r2(1, G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("AccessPalace") === 3))) {
return R.r2(1, G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(0);
}
};
G.Json_AccessCrypt = function () {
if (((G.function_Cached("AccessCrypt") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessCrypt") === 2))) {
return R.r2(1, G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("AccessCrypt") === 3))) {
return R.r2(1, G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Beam.lua
(function () {
G.Beam = function () {
if (G.has("swordbeam")) {
return R.r1(1);
} else if (G.has("perilbeam")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/CaveOfFlame.lua
(function () {
G.CoF1stDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "cof_smallkey") >= 2)) {
return R.r1(1);
} else if (((G.function_Cached("CoFNoBlueWarp") === 1) && (R.method(G.Tracker, "ProviderCountForCode", "cof_smallkey") >= 1))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (((G.function_Cached("CoFNoBlueWarp") === 1) && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 27))) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "cof_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF2ndDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "cof_smallkey") >= 2)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if ((((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "cof_smallkey") >= 1)) && (G.function_Cached("CoFBlueWarp") === 1)))) {
return R.r1(2);
} else if ((((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1)) && (G.function_Cached("CoFBlueWarp") === 1)))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoFBossDoor = function () {
if (((G.has("cof_bigkey") && ((G.has("big_key_shuffle") || G.has("big_key_vanilla")))))) {
return R.r1(1);
} else if (((G.has("ud_bigkey") && G.has("big_key_universal")))) {
return R.r1(1);
} else if ((G.has("big_key_none"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Common.lua
(function () {
G.FusionsRed = function () {
if (((G.has("fusionred_vanilla") || G.has("fusionred_complet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FusionsRedLibrary = function () {
if (((((G.has("fusionred_vanilla") && (G.function_Cached("LibraryWorld") === 1))) || G.has("fusionred_complet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FusionsBlue = function () {
if (((G.has("fusionblue_vanilla") || G.has("fusionblue_complet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FusionsBlueLibrary = function () {
if (((((G.has("fusionblue_vanilla") && (G.function_Cached("LibraryWorld") === 1))) || G.has("fusionblue_complet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FusionsGreen = function () {
if (((G.has("fusiongreen_vanilla") || G.has("fusiongreen_complet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FusionsGreenLibrary = function () {
if (((((G.has("fusiongreen_vanilla") && (G.function_Cached("LibraryWorld") === 1))) || G.has("fusiongreen_complet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FusionsRedWNumber = function () {
let count_fusion_1 = 0;
if (G.has("fusions0a")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions0b")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions0c")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions0d")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions0e")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions0f")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions10")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions11")) {
count_fusion_1 = (count_fusion_1 + 1);
}
if (G.has("fusions12")) {
count_fusion_1 = (count_fusion_1 + 1);
}
return R.r1(count_fusion_1);
};
G.FusionsGoldCloudNumber = function () {
let TopRight_2 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Top Right Fusion/Fusion");
let TopLeft_3 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Top Left Fusion/Fusion");
let BottomRight_4 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Bottom Right Fusion/Fusion");
let BottomLeft_5 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Bottom Left Fusion/Fusion");
let Central_6 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Central Fusion/Fusion");
let Swamp_7 = R.method(G.Tracker, "FindObjectForCode", "@Castor Wilds - Fusions/Fusions");
let Fall_8 = R.method(G.Tracker, "FindObjectForCode", "@Veil Falls - Source of the Flow Cave/Fusion");
let compte_9 = 0;
if ((TopRight_2["AvailableChestCount"] === 0)) {
compte_9 = (1 + compte_9);
}
if ((TopLeft_3["AvailableChestCount"] === 0)) {
compte_9 = (1 + compte_9);
}
if ((BottomRight_4["AvailableChestCount"] === 0)) {
compte_9 = (1 + compte_9);
}
if ((BottomLeft_5["AvailableChestCount"] === 0)) {
compte_9 = (1 + compte_9);
}
if ((Central_6["AvailableChestCount"] === 0)) {
compte_9 = (1 + compte_9);
}
if (R.t(R.method(G.fusiongoldcombined, "getActive"))) {
if ((Fall_8["AvailableChestCount"] === 0)) {
compte_9 = (1 + compte_9);
}
if ((Swamp_7["AvailableChestCount"] === 0)) {
compte_9 = (3 + compte_9);
} else if ((Swamp_7["AvailableChestCount"] === 1)) {
compte_9 = (2 + compte_9);
} else if ((Swamp_7["AvailableChestCount"] === 2)) {
compte_9 = (1 + compte_9);
}
}
return R.r1(compte_9);
};
G.FusionsGoldSwampNumber = function () {
let TopRight_10 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Top Right Fusion/Fusion");
let TopLeft_11 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Top Left Fusion/Fusion");
let BottomRight_12 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Bottom Right Fusion/Fusion");
let BottomLeft_13 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Bottom Left Fusion/Fusion");
let Central_14 = R.method(G.Tracker, "FindObjectForCode", "@Clouds - Central Fusion/Fusion");
let Swamp_15 = R.method(G.Tracker, "FindObjectForCode", "@Castor Wilds - Fusions/Fusions");
let Fall_16 = R.method(G.Tracker, "FindObjectForCode", "@Veil Falls - Source of the Flow Cave/Fusion");
let compte_17 = 0;
if ((Swamp_15["AvailableChestCount"] === 0)) {
compte_17 = 3;
} else if ((Swamp_15["AvailableChestCount"] === 1)) {
compte_17 = 2;
} else if ((Swamp_15["AvailableChestCount"] === 2)) {
compte_17 = 1;
}
if (R.t(R.method(G.fusiongoldcombined, "getActive"))) {
if ((TopRight_10["AvailableChestCount"] === 0)) {
compte_17 = (1 + compte_17);
}
if ((TopLeft_11["AvailableChestCount"] === 0)) {
compte_17 = (1 + compte_17);
}
if ((BottomRight_12["AvailableChestCount"] === 0)) {
compte_17 = (1 + compte_17);
}
if ((BottomLeft_13["AvailableChestCount"] === 0)) {
compte_17 = (1 + compte_17);
}
if ((Central_14["AvailableChestCount"] === 0)) {
compte_17 = (1 + compte_17);
}
if ((Fall_16["AvailableChestCount"] === 0)) {
compte_17 = (1 + compte_17);
}
}
return R.r1(compte_17);
};
G.FusionsRedVNumber = function () {
let count_fusion_18 = 0;
if (G.has("fusions13")) {
count_fusion_18 = (count_fusion_18 + 1);
}
if (G.has("fusions14")) {
count_fusion_18 = (count_fusion_18 + 1);
}
if (G.has("fusions15")) {
count_fusion_18 = (count_fusion_18 + 1);
}
if (G.has("fusions16")) {
count_fusion_18 = (count_fusion_18 + 1);
}
if (G.has("fusions18")) {
count_fusion_18 = (count_fusion_18 + 1);
}
if (G.has("fusions19")) {
count_fusion_18 = (count_fusion_18 + 1);
}
if (G.has("fusions1a")) {
count_fusion_18 = (count_fusion_18 + 1);
}
return R.r1(count_fusion_18);
};
G.FusionsRedENumber = function () {
let count_fusion_19 = 0;
if (G.has("fusions17")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions1b")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions1c")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions1d")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions1e")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions1f")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions20")) {
count_fusion_19 = (count_fusion_19 + 1);
}
if (G.has("fusions21")) {
count_fusion_19 = (count_fusion_19 + 1);
}
return R.r1(count_fusion_19);
};
G.FusionsBlueSNumber = function () {
let count_fusion_20 = 0;
let count_fusion2_21 = 0;
if (G.has("fusions2d")) {
count_fusion_20 = (count_fusion_20 + 1);
}
if (G.has("fusions2e")) {
count_fusion_20 = (count_fusion_20 + 1);
}
if (G.has("fusions30")) {
count_fusion_20 = (count_fusion_20 + 1);
}
if (G.has("fusions31")) {
count_fusion_20 = (count_fusion_20 + 1);
}
if (G.has("fusions32")) {
count_fusion_20 = (count_fusion_20 + 1);
}
if (G.has("fusions33")) {
count_fusion_20 = (count_fusion_20 + 1);
}
if (G.has("fusions25")) {
count_fusion2_21 = (count_fusion2_21 + 1);
}
if (G.has("fusions26")) {
count_fusion2_21 = (count_fusion2_21 + 1);
}
if (G.has("fusions29")) {
count_fusion2_21 = (count_fusion2_21 + 1);
}
if (G.has("fusions2a")) {
count_fusion2_21 = (count_fusion2_21 + 1);
}
if (G.has("fusions2b")) {
count_fusion2_21 = (count_fusion2_21 + 1);
}
if (G.has("fusions2f")) {
count_fusion2_21 = (count_fusion2_21 + 1);
}
G.count_fusion3 = G.math["floor"]((count_fusion2_21 / 2));
if (R.t(R.method(G.fusiongreencombined, "getActive"))) {
count_fusion_20 = (count_fusion_20 + count_fusion2_21);
} else {
count_fusion_20 = (count_fusion_20 + G.count_fusion3);
}
return R.r1(count_fusion_20);
};
G.FusionsBlueLNumber = function () {
let count_fusion_22 = 0;
let count_fusion2_23 = 0;
if (G.has("fusions22")) {
count_fusion_22 = (count_fusion_22 + 1);
}
if (G.has("fusions23")) {
count_fusion_22 = (count_fusion_22 + 1);
}
if (G.has("fusions24")) {
count_fusion_22 = (count_fusion_22 + 1);
}
if (G.has("fusions27")) {
count_fusion_22 = (count_fusion_22 + 1);
}
if (G.has("fusions28")) {
count_fusion_22 = (count_fusion_22 + 1);
}
if (G.has("fusions2c")) {
count_fusion_22 = (count_fusion_22 + 1);
}
if (G.has("fusions25")) {
count_fusion2_23 = (count_fusion2_23 + 1);
}
if (G.has("fusions26")) {
count_fusion2_23 = (count_fusion2_23 + 1);
}
if (G.has("fusions29")) {
count_fusion2_23 = (count_fusion2_23 + 1);
}
if (G.has("fusions2a")) {
count_fusion2_23 = (count_fusion2_23 + 1);
}
if (G.has("fusions2b")) {
count_fusion2_23 = (count_fusion2_23 + 1);
}
if (G.has("fusions2f")) {
count_fusion2_23 = (count_fusion2_23 + 1);
}
G.count_fusion3 = G.math["ceil"]((count_fusion2_23 / 2));
if (R.t(R.method(G.fusiongreencombined, "getActive"))) {
count_fusion_22 = (count_fusion_22 + count_fusion2_23);
} else {
count_fusion_22 = (count_fusion_22 + G.count_fusion3);
}
return R.r1(count_fusion_22);
};
G.FusionsBlueWallNumber = function () {
let count_fusion2_24 = 0;
if (G.has("fusions25")) {
count_fusion2_24 = (count_fusion2_24 + 1);
}
if (G.has("fusions26")) {
count_fusion2_24 = (count_fusion2_24 + 1);
}
if (G.has("fusions29")) {
count_fusion2_24 = (count_fusion2_24 + 1);
}
if (G.has("fusions2a")) {
count_fusion2_24 = (count_fusion2_24 + 1);
}
if (G.has("fusions2b")) {
count_fusion2_24 = (count_fusion2_24 + 1);
}
if (G.has("fusions2f")) {
count_fusion2_24 = (count_fusion2_24 + 1);
}
G.count_fusion3 = G.math["ceil"]((count_fusion2_24 / 2));
G.count_fusion4 = G.math["floor"]((count_fusion2_24 / 2));
G.count_fusion = (G.count_fusion3 - G.count_fusion4);
if (R.t(R.method(G.fusiongreencombined, "getActive"))) {
return R.r1((G.count_fusion - count_fusion2_24));
} else if (((G.count_fusion === 0))) {
return R.r1((G.FusionsBlueLNumber() - G.count_fusion3));
} else {
return R.r1((G.FusionsBlueSNumber() - G.count_fusion4));
}
};
G.FusionsGreenCNumber = function () {
let count_fusion_25 = 0;
if (G.has("fusions34")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions35")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions36")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions37")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions38")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions39")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions3a")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions3b")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions3c")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions3d")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions3e")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions3f")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions40")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions41")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions42")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions5c")) {
count_fusion_25 = (count_fusion_25 + 1);
}
if (G.has("fusions5f")) {
count_fusion_25 = (count_fusion_25 + 1);
}
return R.r1(count_fusion_25);
};
G.FusionsGreenGNumber = function () {
let count_fusion_26 = 0;
if (G.has("fusions43")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions44")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions45")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions46")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions47")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions48")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions49")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions4a")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions4b")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions4c")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions4d")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions4e")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions5d")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions60")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions62")) {
count_fusion_26 = (count_fusion_26 + 1);
}
if (G.has("fusions63")) {
count_fusion_26 = (count_fusion_26 + 1);
}
return R.r1(count_fusion_26);
};
G.FusionsGreenPNumber = function () {
let count_fusion_27 = 0;
if (G.has("fusions4f")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions50")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions51")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions52")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions53")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions54")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions55")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions56")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions57")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions58")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions59")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions5a")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions5b")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions5e")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions61")) {
count_fusion_27 = (count_fusion_27 + 1);
}
if (G.has("fusions64")) {
count_fusion_27 = (count_fusion_27 + 1);
}
return R.r1(count_fusion_27);
};
G.FusionsRedNumber = function (code_28) {
if ((G.function_data_fusion[code_28] !== undefined)) {
return R.r1(G.function_data_fusion[code_28]);
}
if ((G.has("fusionred_removed") || G.has("fusionred_complet"))) {
G.function_data_fusion[code_28] = 1;
return R.r1(1);
}
if (R.t(R.method(G.fusionredcombined, "getActive"))) {
let count_Fuser_29 = ((G.function_Cached("FusionsRedWNumber") + G.function_Cached("FusionsRedVNumber")) + G.function_Cached("FusionsRedENumber"));
if ((R.method(G.redW, "getActive") === R.method(G.redW, "getActiveCount"))) {
G.function_data_fusion[code_28] = 1;
return R.r1(1);
} else if ((count_Fuser_29 < R.method(G.redW, "getActive"))) {
G.function_data_fusion[code_28] = 2;
return R.r1(2);
} else {
G.function_data_fusion[code_28] = 0;
return R.r1(0);
}
} else {
if (((R.method(G.redW, "getActive") === R.method(G.redW, "getActiveCount")) && (code_28 === "redW"))) {
G.function_data_fusion[code_28] = 1;
return R.r1(1);
} else if (((R.method(G.redV, "getActive") === R.method(G.redV, "getActiveCount")) && (code_28 === "redV"))) {
G.function_data_fusion[code_28] = 1;
return R.r1(1);
} else if (((R.method(G.redE, "getActive") === R.method(G.redE, "getActiveCount")) && (code_28 === "redE"))) {
G.function_data_fusion[code_28] = 1;
return R.r1(1);
} else if (((G.has("fusionred_out_on") && (G.function_Cached("FusionsRedWNumber") < R.method(G.redW, "getActive"))) && (code_28 === "redW"))) {
G.function_data_fusion[code_28] = 2;
return R.r1(2);
} else if (((G.has("fusionred_out_on") && (G.function_Cached("FusionsRedVNumber") < R.method(G.redV, "getActive"))) && (code_28 === "redV"))) {
G.function_data_fusion[code_28] = 2;
return R.r1(2);
} else if (((G.has("fusionred_out_on") && (G.function_Cached("FusionsRedENumber") < R.method(G.redE, "getActive"))) && (code_28 === "redE"))) {
G.function_data_fusion[code_28] = 2;
return R.r1(2);
} else {
G.function_data_fusion[code_28] = 0;
return R.r1(0);
}
}
};
G.FusionsBlueNumber = function (code_30) {
if ((G.function_data_fusion[code_30] !== undefined)) {
return R.r1(G.function_data_fusion[code_30]);
}
if ((G.has("fusionblue_removed") || G.has("fusionblue_complet"))) {
G.function_data_fusion[code_30] = 1;
return R.r1(1);
}
let info_fuze_31 = 0;
if (R.t(R.method(G.fusionbluecombined, "getActive"))) {
let count_Fuser_32 = (G.function_Cached("FusionsBlueLNumber") + G.function_Cached("FusionsBlueSNumber"));
if ((R.method(G.blueL, "getActive") === R.method(G.blueL, "getActiveCount"))) {
G.function_data_fusion[code_30] = 1;
return R.r1(1);
} else if ((count_Fuser_32 < R.method(G.blueL, "getActive"))) {
G.function_data_fusion[code_30] = 2;
return R.r1(2);
} else {
G.function_data_fusion[code_30] = 0;
return R.r1(0);
}
} else {
let count_fusion2_33 = 0;
if (G.has("fusions25")) {
count_fusion2_33 = (count_fusion2_33 + 1);
}
if (G.has("fusions26")) {
count_fusion2_33 = (count_fusion2_33 + 1);
}
if (G.has("fusions29")) {
count_fusion2_33 = (count_fusion2_33 + 1);
}
if (G.has("fusions2a")) {
count_fusion2_33 = (count_fusion2_33 + 1);
}
if (G.has("fusions2b")) {
count_fusion2_33 = (count_fusion2_33 + 1);
}
if (G.has("fusions2f")) {
count_fusion2_33 = (count_fusion2_33 + 1);
}
G.count_fusion3 = G.math["ceil"]((count_fusion2_33 / 2));
G.count_fusion4 = G.math["floor"]((count_fusion2_33 / 2));
G.count_fusion = (G.count_fusion3 - G.count_fusion4);
if (R.t(R.method(G.fusiongreencombined, "getActive"))) {
G.info_Fuser = (R.method(G.blueL, "getActive") - count_fusion2_33);
} else if (((G.count_fusion === 0))) {
G.info_Fuser = (R.method(G.blueL, "getActive") - G.count_fusion3);
} else {
G.info_Fuser = (R.method(G.blueS, "getActive") - G.count_fusion4);
}
if (((R.method(G.blueL, "getActive") === R.method(G.blueL, "getActiveCount")) && (code_30 === "blueL"))) {
G.function_data_fusion[code_30] = 1;
return R.r1(1);
} else if (((R.method(G.blueS, "getActive") === R.method(G.blueS, "getActiveCount")) && (code_30 === "blueS"))) {
G.function_data_fusion[code_30] = 1;
return R.r1(1);
} else if ((((R.method(G.blueL, "getActive") === R.method(G.blueL, "getActiveCount")) && (R.method(G.blueS, "getActive") === R.method(G.blueS, "getActiveCount"))) && (code_30 === "blueWall"))) {
G.function_data_fusion[code_30] = 1;
return R.r1(1);
} else if (((G.has("fusionblue_out_on") && (G.function_Cached("FusionsBlueLNumber") < R.method(G.blueL, "getActive"))) && (code_30 === "blueL"))) {
G.function_data_fusion[code_30] = 2;
return R.r1(2);
} else if (((G.has("fusionblue_out_on") && (G.function_Cached("FusionsBlueSNumber") < R.method(G.blueS, "getActive"))) && (code_30 === "blueS"))) {
G.function_data_fusion[code_30] = 2;
return R.r1(2);
} else if (((G.has("fusionblue_out_on") && (G.function_Cached("FusionsBlueWallNumber") < G.info_Fuser)) && (code_30 === "blueWall"))) {
G.function_data_fusion[code_30] = 2;
return R.r1(2);
} else {
G.function_data_fusion[code_30] = 0;
return R.r1(0);
}
}
};
G.FusionsGreenNumber = function (code_34) {
if ((G.function_data_fusion[code_34] !== undefined)) {
return R.r1(G.function_data_fusion[code_34]);
}
if ((G.has("fusiongreen_removed") || G.has("fusiongreen_complet"))) {
G.function_data_fusion[code_34] = 1;
return R.r1(1);
}
if (R.t(R.method(G.fusiongreencombined, "getActive"))) {
let count_Fuser_35 = ((G.function_Cached("FusionsGreenCNumber") + G.function_Cached("FusionsGreenGNumber")) + G.function_Cached("FusionsGreenPNumber"));
if ((R.method(G.greenC, "getActive") === R.method(G.greenC, "getActiveCount"))) {
G.function_data_fusion[code_34] = 1;
return R.r1(1);
} else if ((count_Fuser_35 < R.method(G.greenC, "getActive"))) {
G.function_data_fusion[code_34] = 2;
return R.r1(2);
} else {
G.function_data_fusion[code_34] = 0;
return R.r1(0);
}
} else {
if (((R.method(G.greenC, "getActive") === R.method(G.greenC, "getActiveCount")) && (code_34 === "greenC"))) {
G.function_data_fusion[code_34] = 1;
return R.r1(1);
} else if (((R.method(G.greenG, "getActive") === R.method(G.greenG, "getActiveCount")) && (code_34 === "greenG"))) {
G.function_data_fusion[code_34] = 1;
return R.r1(1);
} else if (((R.method(G.greenP, "getActive") === R.method(G.greenP, "getActiveCount")) && (code_34 === "greenP"))) {
G.function_data_fusion[code_34] = 1;
return R.r1(1);
} else if (((G.has("fusiongreen_out_on") && (G.function_Cached("FusionsGreenCNumber") < R.method(G.greenC, "getActive"))) && (code_34 === "greenC"))) {
G.function_data_fusion[code_34] = 2;
return R.r1(2);
} else if (((G.has("fusiongreen_out_on") && (G.function_Cached("FusionsGreenGNumber") < R.method(G.greenG, "getActive"))) && (code_34 === "greenG"))) {
G.function_data_fusion[code_34] = 2;
return R.r1(2);
} else if (((G.has("fusiongreen_out_on") && (G.function_Cached("FusionsGreenPNumber") < R.method(G.greenP, "getActive"))) && (code_34 === "greenP"))) {
G.function_data_fusion[code_34] = 2;
return R.r1(2);
} else {
G.function_data_fusion[code_34] = 0;
return R.r1(0);
}
}
};
G.FusionsGold = function () {
if (((G.has("fusiongold_vanilla") || G.has("fusiongold_complet")))) {
if ((((G.goldflag === false) || (G.goldflag === undefined)))) {
R.method(G.fusionredcombined, "updateMax");
R.method(G.fusiongreencombined, "updateMax");
G.goldflag = true;
}
return R.r1(1);
} else {
if ((((G.goldflag === true) || (G.goldflag === undefined)))) {
R.method(G.fusionredcombined, "updateMax");
R.method(G.fusiongreencombined, "updateMax");
G.goldflag = false;
}
return R.r1(0);
}
};
G.CloudTopFallVisibility = function () {
if ((G.function_Cached("FusionsGold") === 1)) {
return R.r1(1);
} else if (R.t(R.and(G.function_Cached("OpenWindTribe"), () => (G.function_Cached("StrangerFusion") === 1)))) {
return R.r1(1);
} else if (G.has("cloudwindcrest_yes")) {
return R.r1(1);
} else if (G.has("fallswindcrest_yes")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Sword1 = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "sword5") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "sword4") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "sword3") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "sword2") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "sword") > 0)) {
return R.r1(1);
} else if (G.has("smithsword")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Sword2 = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "sword5") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "sword4") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "sword3") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "sword2") > 0)) {
return R.r1(1);
} else if (G.has("greensword")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Sword3 = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "sword5") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "sword4") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "sword3") > 0)) {
return R.r1(1);
} else if (G.has("redsword")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Sword4 = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "sword5") > 0) && G.has("progressiveitems"))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "sword4") > 0)) {
return R.r1(1);
} else if (G.has("bluesword")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Sword5 = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "sword5") > 0)) {
return R.r1(1);
} else if (G.has("foursword")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.GotSwords = function () {
if (G.has("sword0needed")) {
return R.r1(1);
} else if (((G.function_Cached("Sword1") === 1) && G.has("sword1needed"))) {
return R.r1(1);
} else if (((G.function_Cached("Sword2") === 1) && G.has("sword2needed"))) {
return R.r1(1);
} else if (((G.function_Cached("Sword3") === 1) && G.has("sword3needed"))) {
return R.r1(1);
} else if (((G.function_Cached("Sword4") === 1) && G.has("sword4needed"))) {
return R.r1(1);
} else if (((G.function_Cached("Sword5") === 1) && G.has("sword5needed"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.GotElements = function () {
let CountElement_36 = 0;
if (G.has("water")) {
CountElement_36 = (CountElement_36 + 1);
}
if (G.has("fire")) {
CountElement_36 = (CountElement_36 + 1);
}
if (G.has("wind")) {
CountElement_36 = (CountElement_36 + 1);
}
if (G.has("earth")) {
CountElement_36 = (CountElement_36 + 1);
}
if (G.has("element0Needed")) {
return R.r1(1);
} else if ((G.has("element1Needed") && (CountElement_36 >= 1))) {
return R.r1(1);
} else if ((G.has("element2Needed") && (CountElement_36 >= 2))) {
return R.r1(1);
} else if ((G.has("element3Needed") && (CountElement_36 >= 3))) {
return R.r1(1);
} else if ((G.has("element4Needed") && (CountElement_36 >= 4))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.GotFigurine = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "figurine") >= R.method(G.Tracker, "ProviderCountForCode", "figurine_option"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.GotDungeons = function () {
let CountDungeons_37 = 0;
if (G.has("dws")) {
CountDungeons_37 = (CountDungeons_37 + 1);
}
if (G.has("cof")) {
CountDungeons_37 = (CountDungeons_37 + 1);
}
if (G.has("fow")) {
CountDungeons_37 = (CountDungeons_37 + 1);
}
if (G.has("tod")) {
CountDungeons_37 = (CountDungeons_37 + 1);
}
if (G.has("rc")) {
CountDungeons_37 = (CountDungeons_37 + 1);
}
if (G.has("pow")) {
CountDungeons_37 = (CountDungeons_37 + 1);
}
if (((CountDungeons_37 >= 0) && G.has("dungeons0"))) {
return R.r1(1);
} else if (((CountDungeons_37 >= 1) && G.has("dungeons1"))) {
return R.r1(1);
} else if (((CountDungeons_37 >= 2) && G.has("dungeons2"))) {
return R.r1(1);
} else if (((CountDungeons_37 >= 3) && G.has("dungeons3"))) {
return R.r1(1);
} else if (((CountDungeons_37 >= 4) && G.has("dungeons4"))) {
return R.r1(1);
} else if (((CountDungeons_37 >= 5) && G.has("dungeons5"))) {
return R.r1(1);
} else if (((CountDungeons_37 >= 6) && G.has("dungeons6"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CompletePed = function () {
if ((((((G.function_Cached("GotSwords") === 1) && (G.function_Cached("GotElements") === 1)) && (G.function_Cached("GotDungeons") === 1)) && (G.function_Cached("GotFigurine") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasSword = function () {
if (((((((G.function_Cached("Sword1") === 1) || (G.function_Cached("Sword2") === 1)) || (G.function_Cached("Sword3") === 1)) || (G.function_Cached("Sword4") === 1)) || (G.function_Cached("Sword5") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasWhiteSword = function () {
if ((((((G.function_Cached("Sword2") === 1) || (G.function_Cached("Sword3") === 1)) || (G.function_Cached("Sword4") === 1)) || (G.function_Cached("Sword5") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasSpin = function () {
if ((G.has("spinattack"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CanSplit2 = function () {
if ((((G.function_Cached("Sword3") === 1) && G.has("spinattack")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CanSplit3 = function () {
if ((((G.function_Cached("Sword4") === 1) && G.has("spinattack")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CanSplit4 = function () {
if ((((G.function_Cached("Sword5") === 1) && G.has("spinattack")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasBottle = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "bottle") > 0))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasBow = function () {
if (((G.has("bow") || G.has("lights")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasLightBow = function () {
if ((G.has("lights"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasBoomerang = function () {
if (((G.has("boomerang") || G.has("magicboomerang")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasMagicBoomerang = function () {
if ((G.has("magicboomerang"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasShield = function () {
if (((G.has("shield") || G.has("mirrorshield")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasMirrorShield = function () {
if ((G.has("mirrorshield"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasBiggoronShield = function () {
if (((G.has("biggoron_mirror") && (G.function_Cached("HasMirrorShield") === 1)))) {
return R.r1(1);
} else if (((G.has("biggoron_shield") && (G.function_Cached("HasShield") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasBeam = function () {
if ((((G.function_Cached("HasSword") === 1) && ((((G.has("swordbeam") && (G.function_Cached("HasBottle") === 1))) || G.has("perilbeam")))))) {
return R.r1(1);
} else if ((((G.has("beam_out_on") && (G.function_Cached("HasSword") === 1)) && G.has("swordbeam")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ShopBombBag = function () {
if ((G.has("shopbag_extra_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CanDownThrust = function () {
if (((((G.function_Cached("HasSword") === 1) && G.has("downthrust")) && G.has("cape")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.HasDamageSource = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_yes") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("weaponsbow_yes") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasMadderDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_boss") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasChuDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_boss") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasHelmasaurDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_yes") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("weaponsgust_yes") && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("weaponsbow_yes") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && G.has("gust")))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasGleerokDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbow_boss") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_boss") && G.has("bombs30")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && G.has("bombs30")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasWizrobeDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbow_yes") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_yes") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("weaponslamp_yes") && G.has("lamp")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && G.has("lamp")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasDarknutDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_boss") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasMazaalDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbow_boss") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_boss") && G.has("bombs30")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && G.has("bombs30")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasScissorDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_boss") && G.has("bombs30")))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs30")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasGhiniDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (((G.has("weaponsbombs_yes") && G.has("bombs")))) {
return R.r1(1);
} else if (((G.has("weaponsgust_yes") && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("weaponsbow_yes") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((G.has("damage_source_out_on") && G.has("bombs")))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && G.has("gust")))) {
return R.r1(2);
} else if (((G.has("damage_source_out_on") && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.HasGoldOctorokDamage = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else if (R.t((R.and(G.has("weaponsmirrorshield_yes"), () => G.function_Cached("HasMirrorShield"))))) {
return R.r1(1);
} else if (R.t((R.and(G.has("damage_source_out_on"), () => G.function_Cached("HasMirrorShield"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ShopBack = function () {
if (((G.function_Cached("TownDog") === 1))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("grabbable_allow") && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SchoolHP = function () {
if (((G.has("cane") && (G.function_Cached("CanSplit4") === 1)))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("cane")) && G.has("gust")))) {
return R.r1(1);
} else if ((((G.has("grabbable_allow") && G.has("cane")) && G.has("gust")))) {
return R.r1(2);
} else if ((G.has("cane"))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.MusicHouseHP = function () {
if (((G.function_Cached("MusicHouse") === 1))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (((G.function_Cached("HasBoomerang") === 1) || G.has("gust")))))) {
return R.r1(1);
} else if (((G.has("grabbable_allow") && (((G.function_Cached("HasBoomerang") === 1) || G.has("gust")))))) {
return R.r1(2);
} else {
return R.r1(3);
}
};
G.FountainHP = function () {
if ((G.has("cape"))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && ((G.has("gust") || (((G.function_Cached("HasBoomerang") === 1) && (((G.function_Cached("LightArrowBreak") === 1) || G.has("cane")))))))))) {
return R.r1(1);
} else if (((G.has("grabbable_hard") && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && ((G.has("gust") || (((G.function_Cached("HasBoomerang") === 1) && ((((G.function_Cached("LightArrowBreak") === 1) || (G.function_Cached("LightArrowBreak") === 2)) || G.has("cane")))))))))) {
return R.r1(2);
} else if (((G.has("grabbable_allow") && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LowerFallsItems = function () {
if (((((G.function_Cached("AccessMinishWoods") === 1) && G.has("cane")) && ((G.has("flippers") || G.has("cape")))))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("FallsFusion") === 1)) && (G.function_Cached("DarkRooms") === 1)) && G.has("gust")))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") && (G.function_Cached("AccessFalls") === 1)) && G.has("grip")) && G.has("gust")))) {
return R.r1(1);
} else if ((((((G.has("grabbable_hard") && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("FallsFusion") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (((G.function_Cached("HasMagicBoomerang") === 1) || G.has("gust")))))) {
return R.r1(1);
} else if (((((G.has("grabbable_hard") && (G.function_Cached("AccessFalls") === 1)) && G.has("grip")) && (((G.function_Cached("HasMagicBoomerang") === 1) || G.has("gust")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2))) && G.has("cane")) && ((G.has("flippers") || G.has("cape")))))) {
return R.r1(2);
} else if ((((((((G.has("grabbable_easy") || G.has("grabbable_allow"))) && (G.function_Cached("OverworldBlocks") === 1)) && (((G.function_Cached("FallsFusion") === 1) || (G.function_Cached("FallsFusion") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && G.has("gust")))) {
return R.r1(2);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_allow"))) && (((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2)))) && G.has("grip")) && G.has("gust")))) {
return R.r1(2);
} else if ((((((((G.has("grabbable_hard") || G.has("grabbable_allow"))) && (G.function_Cached("OverworldBlocks") === 1)) && (((G.function_Cached("FallsFusion") === 1) || (G.function_Cached("FallsFusion") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((G.function_Cached("HasMagicBoomerang") === 1) || G.has("gust")))))) {
return R.r1(2);
} else if (((((((G.has("grabbable_hard") || G.has("grabbable_allow"))) && (((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2)))) && G.has("grip")) && (((G.function_Cached("HasMagicBoomerang") === 1) || G.has("gust")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LakeIslandHP = function () {
if ((G.has("cape"))) {
return R.r1(1);
} else if (((G.has("grabbable_easy") && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(1);
} else if (((G.has("grabbable_hard") && (((G.function_Cached("HasMagicBoomerang") === 1) || G.has("gust")))))) {
return R.r1(1);
} else if (((G.has("grabbable_allow") && (((G.function_Cached("HasMagicBoomerang") === 1) || G.has("gust")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LakeSouthHP = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && (G.function_Cached("CapeExtension") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessSouthLake") === 1) && ((G.has("cape") || G.has("flippers")))))) {
return R.r1(1);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("AccessLonLon") === 1)) && (G.function_Cached("LakeShortcut") === 1)) && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("AccessSouthLake") === 1)) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessLonLon") === 2) || (G.function_Cached("AccessLonLon") === 1))) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2)))))) {
return R.r1(2);
} else if ((((G.function_Cached("AccessSouthLake") === 2) && ((G.has("cape") || G.has("flippers")))))) {
return R.r1(2);
} else if ((((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && (((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2)))) && (G.function_Cached("LakeShortcut") === 1)) && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(2);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && (((G.function_Cached("AccessSouthLake") === 1) || (G.function_Cached("AccessSouthLake") === 2)))) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))) {
return R.r1(2);
} else if ((((G.function_Cached("AccessSouthLake") === 1) || (G.function_Cached("AccessSouthLake") === 2)))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.MinishNorthHP = function () {
if (((G.function_Cached("AccessNorthMinish") === 1))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("AccessMinishWoods") === 1)) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))) {
return R.r1(1);
} else if (((G.has("grabbable_hard") && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("AccessNorthMinish") === 2))) {
return R.r1(2);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))) {
return R.r1(2);
} else if (((((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2))) && ((G.has("grabbable_allow") && (G.function_Cached("HasBoomerang") === 1))))) {
return R.r1(2);
} else if ((((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.MinishSouthHP = function () {
if (((G.function_Cached("AccessMinishWoods") === 1))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("AccessBelari") === 1)) && G.has("gust")))) {
return R.r1(1);
} else if (((G.function_Cached("AccessMinishWoods") === 2))) {
return R.r1(2);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && (((G.function_Cached("AccessBelari") === 1) || (G.function_Cached("AccessBelari") === 2)))) && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelWaterCaveHP = function () {
if ((((G.has("bombs") || G.has("cape")) || G.has("flippers")))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")) || (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(1);
} else if (((G.has("grabbable_hard") && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_allow")) && G.has("gust")) || (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(2);
} else if (((G.has("grabbable_allow") && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LeftGraveHP = function () {
if ((((G.function_Cached("CanSplit4") === 1) || (G.function_Cached("CanSplit3") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("grabbable_hard") && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_allow") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(2);
} else if (((G.has("grabbable_allow") && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FallsHP = function () {
if ((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("CapeExtension") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessFalls") === 1) && G.has("grip")) && ((G.has("flippers") || (((G.function_Cached("DarkRooms") === 1) && (G.function_Cached("CapeExtension") === 1)))))))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("OverworldBlocks") === 1)) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))) {
return R.r1(1);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("AccessFalls") === 1)) && G.has("grip")) && (((G.function_Cached("DarkRooms") === 1) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))))) {
return R.r1(1);
} else if ((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2)))))) {
return R.r1(2);
} else if (((((((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2))) && G.has("grip")) && ((G.has("flippers") || (((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2)))))))))) {
return R.r1(2);
} else if (((((G.has("grabbable_allow")) && (G.function_Cached("OverworldBlocks") === 1)) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))) {
return R.r1(2);
} else if ((((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && (((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2)))) && G.has("grip")) && (((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && ((G.has("gust") || (G.function_Cached("HasMagicBoomerang") === 1)))))))) {
return R.r1(2);
} else if (((G.function_Cached("OverworldBlocks") === 1))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.DeepwoodMadderHP = function () {
if (((((G.function_Cached("DeepwoodPreMadderpillar") === 1) && (G.function_Cached("DeepwoodMadderpillarDoor") === 1)) && (G.function_Cached("DeepwoodWeb") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && ((((((G.function_Cached("DeepwoodPreMadderpillar") === 1) && (G.function_Cached("DeepwoodMadderpillarDoor") === 1)) && (G.function_Cached("DeepwoodWeb") === 1))) || (G.has("gust") && (((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 1))))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2))) && (((G.function_Cached("DeepwoodMadderpillarDoor") === 1) || (G.function_Cached("DeepwoodMadderpillarDoor") === 2)))) && (G.function_Cached("DeepwoodWeb") === 1)))) {
return R.r1(2);
} else if ((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && ((((((((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2))) && (((G.function_Cached("DeepwoodMadderpillarDoor") === 1) || (G.function_Cached("DeepwoodMadderpillarDoor") === 2)))) && (G.function_Cached("DeepwoodWeb") === 1))) || (G.has("gust") && (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) || (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2))))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoFRupees = function () {
if ((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1))) && (G.function_Cached("CoFSpikeBeetle") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(1);
} else if (((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))))) {
return R.r1(2);
} else if (((G.has("grabbable_allow") && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWLeftRupee = function () {
if ((((G.function_Cached("FoWEyeSwitch") === 1) && (G.function_Cached("FoWStalfosFight") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(1);
} else if ((((G.function_Cached("FoWEyeSwitch") === 1) && (G.function_Cached("FoWStalfosFight") === 2)))) {
return R.r1(2);
} else if ((((G.has("grabbable_allow")) && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWEntranceRupee = function () {
if ((G.has("mitts"))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(1);
} else if ((((G.has("grabbable_allow")) && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWHP = function () {
if (((G.function_Cached("FoWCloneSwitch") === 1))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && G.has("gust")))) {
return R.r1(1);
} else if ((((G.has("grabbable_allow")) && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDRightRupees = function () {
if (((G.function_Cached("ToD2ndRupeePath") === 1))) {
return R.r1(1);
} else if ((((G.has("grabbable_hard") && G.has("gust")) && (G.function_Cached("ToDLilypadEnd") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("ToD2ndRupeePath") === 2))) {
return R.r1(2);
} else if ((((((G.has("grabbable_hard") || G.has("grabbable_allow"))) && G.has("gust")) && (((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWRupees = function () {
if (((G.function_Cached("PoWJump") === 1))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("PoWJump") === 2))) {
return R.r1(2);
} else if ((((G.has("grabbable_allow")) && (G.function_Cached("HasMagicBoomerang") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWDrop = function () {
if (((((G.has("cape") && (G.function_Cached("PoWPlatformClones") === 1)) && G.has("cane")) && (G.function_Cached("PoWPotPuzzle") === 1)))) {
return R.r1(1);
} else if ((((((G.has("grabbable_easy") && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoWBlueWarp") === 1)))) && (G.function_Cached("DarkRooms") === 1)) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("HasBoomerang") === 1) && (((G.function_Cached("LightArrowBreak") === 1) || G.has("cane")))))))) {
return R.r1(1);
} else if (((((G.has("grabbable_easy") && (G.function_Cached("PoWRedWarp") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && ((G.has("gust") || (((G.function_Cached("HasBoomerang") === 1) && (((G.function_Cached("LightArrowBreak") === 1) || G.has("cane")))))))))) {
return R.r1(1);
} else if ((((((G.has("grabbable_hard") && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoWBlueWarp") === 1)))) && (G.function_Cached("DarkRooms") === 1)) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(1);
} else if (((((G.has("grabbable_hard") && (G.function_Cached("PoWRedWarp") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && ((G.has("gust") || (G.function_Cached("HasBoomerang") === 1)))))) {
return R.r1(1);
} else if (((((G.has("cape") && (((G.function_Cached("PoWPlatformClones") === 1) || (G.function_Cached("PoWPlatformClones") === 2)))) && G.has("cane")) && (((G.function_Cached("PoWPotPuzzle") === 1) || (G.function_Cached("PoWPotPuzzle") === 2)))))) {
return R.r1(2);
} else if ((((((((G.has("grabbable_easy") || G.has("grabbable_allow"))) && (((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))) || (G.function_Cached("PoWBlueWarp") === 1)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("HasBoomerang") === 1) && ((((G.function_Cached("LightArrowBreak") === 1) || (G.function_Cached("LightArrowBreak") === 2)) || G.has("cane")))))))) {
return R.r1(2);
} else if (((((((G.has("grabbable_easy") || G.has("grabbable_allow"))) && (G.function_Cached("PoWRedWarp") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && ((G.has("gust") || (((G.function_Cached("HasBoomerang") === 1) && ((((G.function_Cached("LightArrowBreak") === 1) || (G.function_Cached("LightArrowBreak") === 2)) || G.has("cane")))))))))) {
return R.r1(2);
} else if ((((((((G.has("grabbable_hard") || G.has("grabbable_allow"))) && (((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))) || (G.function_Cached("PoWBlueWarp") === 1)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(2);
} else if (((((((G.has("grabbable_hard") || G.has("grabbable_allow"))) && (G.function_Cached("PoWRedWarp") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && ((G.has("gust") || (G.function_Cached("HasBoomerang") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWHP = function () {
if ((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoWBlueWarp") === 1)))))) {
return R.r1(1);
} else if ((((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))) {
return R.r1(1);
} else if ((((((((G.has("grabbable_easy") || G.has("grabbable_hard"))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1)))) && (G.function_Cached("PoWJump") === 1)) && (G.function_Cached("PoW1stDoor") === 1)) && ((G.has("gust") || (G.function_Cached("HasBoomerang") === 1)))))) {
return R.r1(1);
} else if ((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && (((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))) || (G.function_Cached("PoWBlueWarp") === 1)))))) {
return R.r1(2);
} else if (((((((((G.has("grabbable_easy") || G.has("grabbable_hard")) || G.has("grabbable_allow"))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoW1stDoor") === 1) || (G.function_Cached("PoW1stDoor") === 2)))) && ((G.has("gust") || (G.function_Cached("HasBoomerang") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.GuardSkip = function () {
if (((G.has("guardskip_on") && G.has("boots")))) {
return R.r1(1);
} else if (((G.has("guardskip_out_on") && G.has("boots")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LikeLike = function () {
if ((G.has("likelike_on"))) {
return R.r1(1);
} else if (((G.has("likelike_off") && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((G.has("likelike_out_on"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.BlowDust = function () {
if (((G.has("blowdust_on") && ((G.has("bombs") || G.has("gust")))))) {
return R.r1(1);
} else if (((G.has("blowdust_off") && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("blowdust_out_on") && G.has("bombs")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelMushroom = function () {
if (((G.has("crenelmushroom_on") && ((G.has("bombs") || G.has("gust")))))) {
return R.r1(1);
} else if (((G.has("crenelmushroom_off") && (G.has("bombs"))))) {
return R.r1(1);
} else if (((G.has("crenelmushroom_out_on") && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LightArrowBreak = function () {
if (((G.has("lightarrowbreak_on") && G.has("lights")))) {
return R.r1(1);
} else if (((G.has("lightarrowbreak_out_on") && G.has("lights")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Bobombs = function () {
if (((G.has("bobombs_on") && ((((G.function_Cached("HasSword") === 1) || G.has("gust")) || G.has("bombs")))))) {
return R.r1(1);
} else if (((G.has("bobombs_out_on") && ((((G.function_Cached("HasSword") === 1) || G.has("gust")) || G.has("bombs")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBeam = function () {
if (((G.has("crenelbeam_on") && (G.function_Cached("HasBeam") === 1)))) {
return R.r1(1);
} else if ((G.has("crenelbeam_out_on") && (((G.function_Cached("HasBeam") === 1) || (G.function_Cached("HasBeam") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DownThrustBeetle = function () {
if (((G.has("downstrikebeetle_on") && (G.function_Cached("CanDownThrust") === 1)))) {
return R.r1(1);
} else if (((G.has("downstrikebeetle_out_on") && (G.function_Cached("CanDownThrust") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CapeExtension = function () {
if (((G.has("capeextension_on") && ((G.has("flippers") || G.has("cape")))))) {
return R.r1(1);
} else if (((G.has("capeextension_off") && G.has("flippers")))) {
return R.r1(1);
} else if (((G.has("capeextension_out_on") && G.has("cape")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DarkRooms = function () {
if ((G.has("darkrooms_on"))) {
return R.r1(1);
} else if (((G.has("darkrooms_off") && G.has("lamp")))) {
return R.r1(1);
} else if ((G.has("darkrooms_out_on"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LakeMinish = function () {
if (((G.has("lakeminish_on") && (G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 1)))) {
return R.r1(1);
} else if (((G.has("lakeminish_out_on") && (G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CabinSwim = function () {
if (((G.has("cabinswim_on") && ((G.has("flippers") || G.has("gust")))))) {
return R.r1(1);
} else if (((G.has("cabinswim_off") && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("cabinswim_out_on") && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CloudsKill = function () {
if ((G.has("cloudskill_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else if ((G.has("cloudskill_out_on"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWPot = function () {
if (((G.has("fowpot_on") && G.has("gust")))) {
return R.r1(1);
} else if (((G.has("fowpot_out_on") && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWJump = function () {
if (((G.has("powjump_on") && G.has("cape")))) {
return R.r1(1);
} else if ((G.has("cane"))) {
return R.r1(1);
} else if (((G.has("powjump_out_on") && G.has("cape")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWPotPuzzleOOL = function () {
if (((G.has("powpotpuzzleool_on") && (((((((G.function_Cached("HasSword") === 1) || (G.function_Cached("HasBoomerang") === 1)) || G.has("bombs")) || (G.function_Cached("HasBow") === 1))) && ((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoWBlueWarp") === 1))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))))))) {
return R.r1(1);
} else if (((G.has("powpotpuzzleool_out_on") && (((((((G.function_Cached("HasSword") === 1) || (G.function_Cached("HasBoomerang") === 1)) || G.has("bombs")) || (G.function_Cached("HasBow") === 1))) && ((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))) || (G.function_Cached("PoWBlueWarp") === 1))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))))))) {
return R.r1(2);
} else if ((((G.has("powpotpuzzleool_out_on") && ((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2)))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCCanonHit = function () {
if ((((G.has("dhccanonhit_on") && G.has("bombs")) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit4") === 1))) {
return R.r1(1);
} else if ((((G.has("dhccanonhit_out_on") && G.has("bombs")) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCBladePuzzleShuffle = function () {
if (((G.has("dhcbladepuzzleshuffle_on") && (((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)))))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit4") === 1))) {
return R.r1(1);
} else if ((((G.has("dhcbladepuzzleshuffle_out_on") && G.has("dhcbladepuzzleshuffle_off")) && (((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCSwitchHit = function () {
if ((((G.has("dhcswitchhit_on") && (G.function_Cached("HasSword") === 1)) && (G.function_Cached("HasSpin") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit4") === 1))) {
return R.r1(1);
} else if ((((G.has("dhcswitchhit_out_on") && (G.function_Cached("HasSword") === 1)) && (G.function_Cached("HasSpin") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DrLeftClones = function () {
if ((G.has("clonetrick_on") && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit2") === 1))) {
return R.r1(1);
} else if ((G.has("clonetrick_out_on") && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(2);
}
};
G.FoWLeftDropClones = function () {
if ((G.has("clonetrick_on") && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit2") === 1))) {
return R.r1(1);
} else if ((G.has("clonetrick_out_on") && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(2);
}
};
G.FoWStatueDropClones = function () {
if ((G.has("clonetrick_on") && (((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1))))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit2") === 1))) {
return R.r1(1);
} else if ((G.has("clonetrick_out_on") && (((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1))))) {
return R.r1(2);
}
};
G.PoWPlatformClones = function () {
if ((G.has("clonetrick_on") && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit3") === 1))) {
return R.r1(1);
} else if ((G.has("clonetrick_out_on") && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(2);
}
};
G.PoWPeahatClones = function () {
if ((G.has("clonetrick_on") && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(1);
} else if ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)))) {
return R.r1(1);
} else if ((G.has("clonetrick_out_on") && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(2);
}
};
G.CloneSwitchesWithBomb = function () {
if (((G.has("cloneswitcheswithbomb_on") && G.has("HasSword")) && G.has("bombs"))) {
return R.r1(1);
} else if (((G.has("cloneswitcheswithbomb_out_on") && G.has("HasSword")) && G.has("bombs"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.StrangerFusion = function () {
if (((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0f")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CryptDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("crypt_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("crypt_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("crypt_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("crypt_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("crypt_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("crypt_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("crypt_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DeepwoodDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("dws_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("dws_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("dws_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("dws_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("dws_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("dws_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("dws_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CofDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("cof_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("cof_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("cof_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("cof_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("cof_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("cof_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("cof_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FowDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("fow_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("fow_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("fow_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("fow_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("fow_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("fow_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("fow_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.TodDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("tod_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("tod_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("tod_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("tod_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("tod_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("tod_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("tod_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.PowDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("pow_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("pow_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("pow_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("pow_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("pow_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("pow_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("pow_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DhcDungeons = function () {
if ((G.has("dungeonser_off"))) {
return R.r1(1);
} else if ((G.has("dhc_dws"))) {
return R.r1(G.function_Cached("AccessDeepwood"));
} else if ((G.has("dhc_cof"))) {
return R.r1(G.function_Cached("AccessCoF"));
} else if ((G.has("dhc_fow"))) {
return R.r1(G.function_Cached("AccessFortress"));
} else if ((G.has("dhc_tod"))) {
return R.r1(G.function_Cached("AccessDroplets"));
} else if ((G.has("dhc_crypt"))) {
return R.r1(G.function_Cached("AccessCrypt"));
} else if ((G.has("dhc_pow"))) {
return R.r1(G.function_Cached("AccessPalace"));
} else if ((G.has("dhc_dhc"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/DarkHyruleCastle.lua
(function () {
G.DHC1stDoor = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "dhc_smallkey") >= 1) && (G.function_Cached("DHCNoWarps") === 1))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "dhc_smallkey") >= 5)) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 24) && (G.function_Cached("DHCNoWarps") === 1))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "dhc_smallkey") >= 1))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1)) && (G.function_Cached("DHCNoWarps") === 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 5))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCBigBlock = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "dhc_smallkey") >= 5)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if ((((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "dhc_smallkey") >= 4)) && (G.function_Cached("DHCRedWarp") === 1)))) {
return R.r1(2);
} else if ((((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 4)) && (G.function_Cached("DHCRedWarp") === 1)))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 5)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCBossDoor = function () {
if (((G.has("dhc_bigkey") && (((G.has("big_key_shuffle") || G.has("big_key_vanilla")) || G.has("require_reward_bk_dhc")))))) {
return R.r1(1);
} else if ((((G.has("ud_bigkey") && G.has("big_key_universal")) && G.hasnot("require_reward_bk_dhc")))) {
return R.r1(1);
} else if ((G.has("big_key_none"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Deepwood.lua
(function () {
G.Deepwood1stDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 1)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 25)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.function_Cached("DeepwoodBlueWarp") === 1)) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood2ndDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_vanilla") && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 2))) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && G.has("dws_warps_blue")) && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 2))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && G.has("dws_warps_blue")) && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodMadderpillarDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.function_Cached("DeepwoodMadderpillarWeb") === 1)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && G.has("dws_warps_blue")) && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 3))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && G.has("dws_warps_blue")) && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 3))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodBasementDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.function_Cached("Deepwood2ndDoor") === 1)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && G.has("dws_warps_blue")) && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 2))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && G.has("dws_warps_blue")) && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodBossDoor = function () {
if (((G.has("dws_bigkey") && ((G.has("big_key_shuffle") || G.has("big_key_vanilla")))))) {
return R.r1(1);
} else if (((G.has("ud_bigkey") && G.has("big_key_universal")))) {
return R.r1(1);
} else if ((G.has("big_key_none"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Droplet.lua
(function () {
G.ToDRightBlock = function () {
return R.r1(1);
};
G.ToDLeftBlock = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1) && G.hasnot("tod_bigkey"))) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDBigDoor = function () {
if (((G.has("tod_bigkey") && ((G.has("big_key_shuffle") || G.has("big_key_vanilla")))))) {
return R.r1(1);
} else if (((G.has("ud_bigkey") && G.has("big_key_universal")))) {
return R.r1(1);
} else if ((G.has("big_key_none"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDWestDoor = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 3))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1)))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDDarkDoor = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 3))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1)))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDEitherDoor = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 3))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 27)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1)))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDChuDoor = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 4))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1)))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Elements.lua
(function () {
G.OneElement = function () {
if (((((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) || (R.method(G.Tracker, "ProviderCountForCode", "fire") > 0)) || (R.method(G.Tracker, "ProviderCountForCode", "water") > 0)) || (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.TwoElements = function () {
if ((((((((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "fire") > 0)) || ((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "water") > 0))) || ((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0))) || ((R.method(G.Tracker, "ProviderCountForCode", "fire") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "water") > 0))) || ((R.method(G.Tracker, "ProviderCountForCode", "fire") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0))) || ((R.method(G.Tracker, "ProviderCountForCode", "water") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ThreeElements = function () {
if (((((((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "fire") > 0)) && (R.method(G.Tracker, "ProviderCountForCode", "water") > 0)) || (((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "fire") > 0)) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0))) || (((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "water") > 0)) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0))) || (((R.method(G.Tracker, "ProviderCountForCode", "fire") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "water") > 0)) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FourElements = function () {
if (((((R.method(G.Tracker, "ProviderCountForCode", "earth") > 0) && (R.method(G.Tracker, "ProviderCountForCode", "fire") > 0)) && (R.method(G.Tracker, "ProviderCountForCode", "water") > 0)) && (R.method(G.Tracker, "ProviderCountForCode", "wind") > 0))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/FortressOfWind.lua
(function () {
G.FoWLeftDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWRightDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 2)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 26)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWMiddleDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 3)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 27)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 2))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWLastDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "fow_smallkey") >= 3)))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 3)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWBossDoor = function () {
if (((G.has("fow_bigkey") && ((G.has("big_key_shuffle") || G.has("big_key_vanilla")))))) {
return R.r1(1);
} else if (((G.has("ud_bigkey") && G.has("big_key_universal")))) {
return R.r1(1);
} else if ((G.has("big_key_none"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Fusion.lua
(function () {
G.Castle_Dojo_Fuser = function () {
if (((G.FusionsRedNumber("redE") === 1))) {
return R.r1(1);
} else if (((G.FusionsRedNumber("redE") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Castle_MinishCrack_Fuser = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else if ((((G.FusionsGreenNumber("greenG") === 2) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser1 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("StrangerFusion") === 1)))))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && ((((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("AccessWindTribe") === 2)) || (G.function_Cached("StrangerFusion") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser2 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("Clouds_WindTribeHouse_Fuser1") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("Clouds_WindTribeHouse_Fuser1") === 1) || (G.function_Cached("Clouds_WindTribeHouse_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser3 = function () {
if ((((G.FusionsGreenNumber("greenP") === 1) && (((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("StrangerFusion") === 1)))))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && ((((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("AccessWindTribe") === 2)) || (G.function_Cached("StrangerFusion") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser4 = function () {
if ((((G.FusionsRedNumber("redV") === 1) && (G.function_Cached("AccessWindTribe") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redV") === 1) || (G.FusionsRedNumber("redV") === 2))) && (((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("AccessWindTribe") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser5 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("AccessWindTribe") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("AccessWindTribe") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser6 = function () {
if ((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("AccessWindTribe") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("AccessWindTribe") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_WindTribeHouse_Fuser7 = function () {
if (((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("AccessWindTribe") === 1)) && (G.function_Cached("Clouds_WindTribeHouse_Fuser6") === 1)))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("AccessWindTribe") === 1) || (G.function_Cached("AccessWindTribe") === 2)))) && (((G.function_Cached("Clouds_WindTribeHouse_Fuser6") === 1) || (G.function_Cached("Clouds_WindTribeHouse_Fuser6") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fuser = function () {
G.item1 = R.method(G.Tracker, "FindObjectForCode", "@Wind Tribe House/2F Gregal's Gift");
G.item2 = R.method(G.Tracker, "FindObjectForCode", "@Wind Tribe House/3F Chests");
G.item3 = R.method(G.Tracker, "FindObjectForCode", "@Wind Tribe House/4F Chests");
let count_1 = 0;
if ((G.item1["AvailableChestCount"] !== 1)) {
count_1 = (count_1 + 1);
}
if ((G.item2["AvailableChestCount"] !== 3)) {
count_1 = (count_1 + 1);
}
if ((G.item3["AvailableChestCount"] !== 2)) {
count_1 = (count_1 + 1);
}
if ((G.function_Cached("StrangerFusion") === 0)) {
G.item4 = R.method(G.Tracker, "FindObjectForCode", "@Wind Tribe House/1F Chests");
G.item5 = R.method(G.Tracker, "FindObjectForCode", "@Wind Tribe House/2F Chest");
G.item6 = R.method(G.Tracker, "FindObjectForCode", "@Wind Tribe House/2F Save Gregal");
if ((G.item4["AvailableChestCount"] !== 2)) {
count_1 = (count_1 + 1);
}
if ((G.item5["AvailableChestCount"] !== 1)) {
count_1 = (count_1 + 1);
}
if ((G.item6["AvailableChestCount"] !== 1)) {
count_1 = (count_1 + 1);
}
}
return R.r1(count_1);
};
G.Clouds_Fuser_Fuser1 = function () {
if (((((G.FusionsRedNumber("redV") === 1) && (G.function_Cached("AccessClouds") === 1)) && (G.function_Cached("Clouds_Fuser") === 0)))) {
return R.r1(1);
} else if (((((((G.FusionsRedNumber("redV") === 1) || (G.FusionsRedNumber("redV") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))) && (G.function_Cached("Clouds_Fuser") === 0)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fuser_Fuser2 = function () {
if (((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("AccessClouds") === 1)) && (G.function_Cached("Clouds_Fuser") === 0)))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))) && (G.function_Cached("Clouds_Fuser") === 0)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Mines_Fuser1 = function () {
if ((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("AccessMelari") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("AccessMelari") === 1) || (G.function_Cached("AccessMelari") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Mines_Fuser2 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("AccessMelari") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("AccessMelari") === 1) || (G.function_Cached("AccessMelari") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Mines_Fuser3 = function () {
if ((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("CompleteCoF") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("CompleteCoF") === 1) || (G.function_Cached("CompleteCoF") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Mines_Fuser4 = function () {
if ((((G.FusionsRedNumber("redV") === 1) && (G.function_Cached("CompleteCoF") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redV") === 1) || (G.FusionsRedNumber("redV") === 2))) && (((G.function_Cached("CompleteCoF") === 1) || (G.function_Cached("CompleteCoF") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Mines_Fuser5 = function () {
if ((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("AccessMelari") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("AccessMelari") === 1) || (G.function_Cached("AccessMelari") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_DiggingCave_Fuser = function () {
if ((((G.FusionsBlueNumber("blueWall") === 1) && (G.function_Cached("Crenel_DigCave_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueWall") === 1) || (G.FusionsBlueNumber("blueWall") === 2))) && (((G.function_Cached("Crenel_DigCave_HP") === 1) || (G.function_Cached("Crenel_DigCave_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Dojo_Fuser = function () {
if ((((G.FusionsRedNumber("redW") === 1) && (G.function_Cached("Crenel_Dojo_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redW") === 1) || (G.FusionsRedNumber("redW") === 2))) && (((G.function_Cached("Crenel_Dojo_HP") === 1) || (G.function_Cached("Crenel_Dojo_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_MinishCrack_Fuser = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("CrenelBase_MinishCrack_Chest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("CrenelBase_MinishCrack_Chest") === 1) || (G.function_Cached("CrenelBase_MinishCrack_Chest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_MittsCave_Fuser = function () {
if (((((G.FusionsBlueNumber("blueWall") === 1) && (G.function_Cached("AccessMinishWoods") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else if (((((((G.FusionsBlueNumber("blueWall") === 1) || (G.FusionsBlueNumber("blueWall") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_MinishHouse_Fuser = function () {
if ((((G.FusionsBlueNumber("blueS") === 1) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueS") === 1) || (G.FusionsBlueNumber("blueS") === 2))) && (((G.function_Cached("AccessEasternHills") === 1) || (G.function_Cached("AccessEasternHills") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_Farmer_Fuser1 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_Farmer_Fuser2 = function () {
if ((((G.FusionsBlueNumber("blueWall") === 1) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueWall") === 1) || (G.FusionsBlueNumber("blueWall") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_Dojo_Fuser = function () {
if ((((G.FusionsRedNumber("redV") === 1) && (G.function_Cached("Hylia_Dojo_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redV") === 1) || (G.FusionsRedNumber("redV") === 2))) && (((G.function_Cached("Hylia_Dojo_HP") === 1) || (G.function_Cached("Hylia_Dojo_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_TreasureCave_Fuser = function () {
if ((((G.FusionsBlueNumber("blueWall") === 1) && (G.function_Cached("Hylia_CapeCave_Chest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueWall") === 1) || (G.FusionsBlueNumber("blueWall") === 2))) && (((G.function_Cached("Hylia_CapeCave_Chest") === 1) || (G.function_Cached("Hylia_CapeCave_Chest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_Fifi_Fuser = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("AccessLonLon") === 1)) && G.has("cane")))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2)))) && G.has("cane")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_Librari_Fuser = function () {
if ((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 1) || (G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_MinishHouseWindCrest_Fuser = function () {
if ((((G.FusionsRedNumber("redW") === 1) && G.has("ocarina")))) {
return R.r1(1);
} else if ((((G.FusionsRedNumber("redW") === 2) && G.has("ocarina")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_DavidJr_Fuser1 = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("AccessLonLon") === 1)) && (((G.has("cane") && (G.function_Cached("AccessEasternHills") === 1)) || G.has("open_tingle_yes")))))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2)))) && (((G.has("cane") && (((G.function_Cached("AccessEasternHills") === 1) || (G.function_Cached("AccessEasternHills") === 2)))) || G.has("open_tingle_yes")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_DavidJr_Fuser2 = function () {
if (((((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("AccessLonLon") === 1)) && (((G.has("cane") && (G.function_Cached("AccessEasternHills") === 1)) || G.has("open_tingle_yes")))) && (G.function_Cached("HasMagicBoomerang") === 1)) && (G.function_Cached("Hylia_DavidJr_Fuser1") === 1)))) {
return R.r1(1);
} else if (((((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2)))) && (((G.has("cane") && (((G.function_Cached("AccessEasternHills") === 1) || (G.function_Cached("AccessEasternHills") === 2)))) || G.has("open_tingle_yes")))) && (G.function_Cached("HasMagicBoomerang") === 1)) && (((G.function_Cached("Hylia_DavidJr_Fuser1") === 1) || (G.function_Cached("Hylia_DavidJr_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_MinishCrack_Fuser = function () {
if ((((G.FusionsBlueNumber("blueL") === 1) && (G.function_Cached("Hylia_NorthMinishHole_Chest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueL") === 1) || (G.FusionsBlueNumber("blueL") === 2))) && (((G.function_Cached("Hylia_NorthMinishHole_Chest") === 1) || (G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_GoronQuest_Fuser1 = function () {
if (((((G.FusionsBlueNumber("blueS") === 1) && (G.function_Cached("GoronCave") === 1)) && ((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))))) {
return R.r1(1);
} else if (((((((G.FusionsBlueNumber("blueS") === 1) || (G.FusionsBlueNumber("blueS") === 2))) && (((G.function_Cached("GoronCave") === 1) || (G.function_Cached("GoronCave") === 2)))) && ((((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("CanDestroyTrees") === 2))) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_GoronQuest_Fuser2 = function () {
if ((((G.FusionsRedNumber("redW") === 1) && (G.function_Cached("LonLon_GoronCaveFusion_BigChest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redW") === 1) || (G.FusionsRedNumber("redW") === 2))) && (((G.function_Cached("LonLon_GoronCaveFusion_BigChest") === 1) || (G.function_Cached("LonLon_GoronCaveFusion_BigChest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_Ankle_Fuser = function () {
if (((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("LonLon_Cave_Chest") === 1)) && (((G.has("cane") && (G.function_Cached("AccessEasternHills") === 1)) || G.has("open_tingle_yes")))))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("LonLon_Cave_Chest") === 1) || (G.function_Cached("LonLon_Cave_Chest") === 2)))) && (((G.has("cane") && (((G.function_Cached("AccessEasternHills") === 1) || (G.function_Cached("AccessEasternHills") === 2)))) || G.has("open_tingle_yes")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MittCave_Fuser = function () {
if ((((G.FusionsBlueNumber("blueWall") === 1) && (G.function_Cached("WitchDiggingCave_Chest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueWall") === 1) || (G.FusionsBlueNumber("blueWall") === 2))) && (((G.function_Cached("WitchDiggingCave_Chest") === 1) || (G.function_Cached("WitchDiggingCave_Chest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishVillage_Fuser1 = function () {
if (((((G.FusionsRedNumber("redE") === 1) && G.has("flippers")) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if (((((((G.FusionsRedNumber("redE") === 1) || (G.FusionsRedNumber("redE") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishVillage_Fuser2 = function () {
if ((((((G.FusionsRedNumber("redW") === 1) && (G.function_Cached("AccessMinishWoods") === 1)) && G.has("flippers")) && (G.function_Cached("MinishWoods_MinishVillage_Fuser1") === 1)))) {
return R.r1(1);
} else if ((((((((G.FusionsRedNumber("redW") === 1) || (G.FusionsRedNumber("redW") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) && G.has("flippers")) && (((G.function_Cached("MinishWoods_MinishVillage_Fuser1") === 1) || (G.function_Cached("MinishWoods_MinishVillage_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishVillage_Fuser3 = function () {
if ((((G.FusionsRedNumber("redE") === 1) && (G.function_Cached("MinishVillage_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redE") === 1) || (G.FusionsRedNumber("redE") === 2))) && (((G.function_Cached("MinishVillage_HP") === 1) || (G.function_Cached("MinishVillage_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_Belari_Fuser = function () {
if ((((G.FusionsRedNumber("redW") === 1) && (G.function_Cached("MinishWoods_BombMinish_NPC1") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redW") === 1) || (G.FusionsRedNumber("redW") === 2))) && (((G.function_Cached("MinishWoods_BombMinish_NPC1") === 1) || (G.function_Cached("MinishWoods_BombMinish_NPC1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_Scrub_Fuser1 = function () {
if ((((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("AccessMinishWoods") === 1)) && (G.function_Cached("Scrubs") === 1)) && ((G.has("fusions27") || G.has("fusionblue_complet")))))) {
return R.r1(1);
} else if ((((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) && (G.function_Cached("Scrubs") === 1)) && ((G.has("fusions27") || G.has("fusionblue_complet")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_Scrub_Fuser2 = function () {
if (((((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("AccessMinishWoods") === 1)) && (G.function_Cached("Scrubs") === 1)) && ((G.has("fusions27") || G.has("fusionblue_complet")))) && (G.function_Cached("MinishWoods_Scrub_Fuser1") === 1)))) {
return R.r1(1);
} else if (((((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2)))) && (G.function_Cached("Scrubs") === 1)) && ((G.has("fusions27") || G.has("fusionblue_complet")))) && (((G.function_Cached("MinishWoods_Scrub_Fuser1") === 1) || (G.function_Cached("MinishWoods_Scrub_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.NorthField_MinishCrack_Fuser = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("BonkedTrees") === 1)) && (G.function_Cached("CanDestroyTrees") === 1)))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (G.function_Cached("BonkedTrees") === 1)) && (((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("CanDestroyTrees") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_MinishHole_Fuser = function () {
if ((((G.FusionsRedNumber("redE") === 1) && (G.function_Cached("AccessRuins") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redE") === 1) || (G.FusionsRedNumber("redE") === 2))) && (((G.function_Cached("AccessRuins") === 1) || (G.function_Cached("AccessRuins") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthHyruleField_Tingle_Fuser1 = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("AccessEasternHills") === 1)) && G.has("cane")))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("AccessEasternHills") === 1) || (G.function_Cached("AccessEasternHills") === 2)))) && G.has("cane")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthHyruleField_Tingle_Fuser2 = function () {
if (((((((G.FusionsRedNumber("redW") === 1) && (G.function_Cached("AccessEasternHills") === 1)) && G.has("cane")) && (G.function_Cached("HasMagicBoomerang") === 1)) && (G.function_Cached("SouthHyruleField_Tingle_Fuser1") === 1)))) {
return R.r1(1);
} else if (((((((((G.FusionsRedNumber("redW") === 1) || (G.FusionsRedNumber("redW") === 2))) && (((G.function_Cached("AccessEasternHills") === 1) || (G.function_Cached("AccessEasternHills") === 2)))) && G.has("cane")) && (G.function_Cached("HasMagicBoomerang") === 1)) && (((G.function_Cached("SouthHyruleField_Tingle_Fuser1") === 1) || (G.function_Cached("SouthHyruleField_Tingle_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthHyruleField_SmithsHouse_Fuser1 = function () {
if (((G.FusionsRedNumber("redV") === 1))) {
return R.r1(1);
} else if (((G.FusionsRedNumber("redV") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthHyruleField_SmithsHouse_Fuser2 = function () {
if ((((G.FusionsGreenNumber("greenP") === 1) && (((((G.has("fusionred_vanilla") && G.has("fusions16"))) || G.has("fusionred_complet")) || G.has("fusionred_removed")))))) {
return R.r1(1);
} else if ((((G.FusionsGreenNumber("greenP") === 2) && (((((G.has("fusionred_vanilla") && G.has("fusions16"))) || G.has("fusionred_complet")) || G.has("fusionred_removed")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthField_MinishHouse_Fuser = function () {
if (((((G.FusionsRedNumber("redV") === 1) && (G.function_Cached("CanDestroyTrees") === 1)) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else if (((((((G.FusionsRedNumber("redV") === 1) || (G.FusionsRedNumber("redV") === 2))) && (((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("CanDestroyTrees") === 2)))) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Swamp_BusinessScrub_Fuser = function () {
if (((((G.FusionsBlueNumber("blueL") === 1) && (G.function_Cached("AccessSwamp") === 1)) && (G.function_Cached("Scrubs") === 1)))) {
return R.r1(1);
} else if (((((G.FusionsBlueNumber("blueL") === 2) && (G.function_Cached("AccessSwamp") === 1)) && (G.function_Cached("Scrubs") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Inn_Fuser1 = function () {
if (((G.FusionsRedNumber("redE") === 1))) {
return R.r1(1);
} else if (((G.FusionsRedNumber("redE") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Inn_Fuser2 = function () {
if ((((G.FusionsRedNumber("redE") === 1) && G.has("fusions1b")))) {
return R.r1(1);
} else if ((((G.FusionsRedNumber("redE") === 2) && G.has("fusions1b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Inn_Fuser3 = function () {
if ((((G.FusionsRedNumber("redV") === 1) && G.has("fusions1b")))) {
return R.r1(1);
} else if ((((G.FusionsRedNumber("redV") === 2) && G.has("fusions1b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Inn_Fuser4 = function () {
if ((((G.FusionsRedNumber("redW") === 1) && G.has("fusions1b")))) {
return R.r1(1);
} else if ((((G.FusionsRedNumber("redW") === 2) && G.has("fusions1b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_School_Fuser = function () {
if (((G.FusionsGreenNumber("greenP") === 1))) {
return R.r1(1);
} else if (((G.FusionsGreenNumber("greenP") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Library_Fuser1 = function () {
if (((((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("Library") === 1)) && G.has("cane")) && G.has("book3")) && G.has("grip")))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenP") === 2) && (G.function_Cached("Library") === 1)) && G.has("cane")) && G.has("book3")) && G.has("grip")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Library_Fuser2 = function () {
if ((((G.FusionsBlueNumber("blueL") === 1) && (G.function_Cached("Library") === 1)))) {
return R.r1(1);
} else if ((((G.FusionsBlueNumber("blueL") === 2) && (G.function_Cached("Library") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Cafe_Fuser1 = function () {
if (((G.FusionsGreenNumber("greenC") === 1))) {
return R.r1(1);
} else if (((G.FusionsGreenNumber("greenC") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Cafe_Fuser2 = function () {
if (((G.FusionsBlueNumber("blueS") === 1))) {
return R.r1(1);
} else if (((G.FusionsBlueNumber("blueS") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_NearPostOffice_Fuser = function () {
if ((((G.FusionsRedNumber("redW") === 1) && G.has("fusions1b")))) {
return R.r1(1);
} else if ((((G.FusionsRedNumber("redW") === 2) && G.has("fusions1b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Stranger_Fuser = function () {
if (((G.FusionsRedNumber("redW") === 1))) {
return R.r1(1);
} else if (((G.FusionsRedNumber("redW") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Mayor_Fuser = function () {
if (((G.FusionsRedNumber("redE") === 1))) {
return R.r1(1);
} else if (((G.FusionsRedNumber("redE") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Postman_Fuser = function () {
if (((G.FusionsBlueNumber("blueL") === 1))) {
return R.r1(1);
} else if (((G.FusionsBlueNumber("blueL") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_TreeHouse_Fuser = function () {
if ((((G.FusionsRedNumber("redE") === 1) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsRedNumber("redE") === 1) || (G.FusionsRedNumber("redE") === 2))) && (((G.function_Cached("AccessWestern") === 1) || (G.function_Cached("AccessWestern") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_Knuckle_Fuser = function () {
if (((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("Trilby_DigCave_RightChest") === 1)) && (((G.has("cane") && (G.function_Cached("AccessEasternHills") === 1)) || G.has("open_tingle_yes")))))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("Trilby_DigCave_RightChest") === 1) || (G.function_Cached("Trilby_DigCave_RightChest") === 2)))) && ((G.has("cane") && ((((G.function_Cached("AccessEasternHills") === 2) || (G.function_Cached("AccessEasternHills") === 1)) || G.has("open_tingle_yes")))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_MittsCave_Fuser = function () {
if ((((G.FusionsBlueNumber("blueWall") === 1) && (G.function_Cached("Trilby_DigCave_RightChest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueWall") === 1) || (G.FusionsBlueNumber("blueWall") === 2))) && (((G.function_Cached("Trilby_DigCave_RightChest") === 1) || (G.function_Cached("Trilby_DigCave_RightChest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_MinishHouse_Fuser = function () {
if ((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("Trilby_DigCave_RightChest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("Trilby_DigCave_RightChest") === 1) || (G.function_Cached("Trilby_DigCave_RightChest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_Dampe_Fuser1 = function () {
if ((((G.FusionsBlueNumber("blueS") === 1) && (G.function_Cached("Valley_Dampe_NPC") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueS") === 1) || (G.FusionsBlueNumber("blueS") === 2))) && (((G.function_Cached("Valley_Dampe_NPC") === 1) || (G.function_Cached("Valley_Dampe_NPC") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_Dampe_Fuser2 = function () {
if (R.t((R.and(((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("Valley_Dampe_NPC") === 1)), () => G.function_Cached("Valley_Dampe_Fuser1"))))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("Valley_Dampe_NPC") === 1) || (G.function_Cached("Valley_Dampe_NPC") === 2)))) && (((G.function_Cached("Valley_Dampe_Fuser1") === 1) || (G.function_Cached("Valley_Dampe_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_NortheastGrave_Fuser1 = function () {
if ((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 1) || (G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_NortheastGrave_Fuser2 = function () {
if (((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 1)) && (G.function_Cached("Valley_NortheastGrave_Fuser1") === 1)))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 1) || (G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 2)))) && (((G.function_Cached("Valley_NortheastGrave_Fuser1") === 1) || (G.function_Cached("Valley_NortheastGrave_Fuser1") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_Spekter_Fuser1 = function () {
if ((((G.FusionsBlueNumber("blueS") === 1) && (G.function_Cached("Valley_GraveyardLeftGrave_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueS") === 1) || (G.FusionsBlueNumber("blueS") === 2))) && (((G.function_Cached("Valley_GraveyardLeftGrave_HP") === 1) || (G.function_Cached("Valley_GraveyardLeftGrave_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_Spekter_Fuser2 = function () {
if ((((G.FusionsBlueNumber("blueL") === 1) && (G.function_Cached("Valley_GraveyardLeftGrave_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueL") === 1) || (G.FusionsBlueNumber("blueL") === 2))) && (((G.function_Cached("Valley_GraveyardLeftGrave_HP") === 1) || (G.function_Cached("Valley_GraveyardLeftGrave_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WesternWoods_MinishHouse_Fuser = function () {
if ((((G.FusionsBlueNumber("blueL") === 1) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsBlueNumber("blueL") === 1) || (G.FusionsBlueNumber("blueL") === 2))) && (((G.function_Cached("AccessWestern") === 1) || (G.function_Cached("AccessWestern") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishVillage_Fuser4 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("MinishVillage_HP") === 1)))) {
return R.r1(1);
} else if ((((((G.FusionsGreenNumber("greenG") === 1) || (G.FusionsGreenNumber("greenG") === 2))) && (((G.function_Cached("MinishVillage_HP") === 1) || (G.function_Cached("MinishVillage_HP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishVillage_Fuser5 = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("MinishVillage_HP") === 1)) && G.has("fusions4b")))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenP") === 1) || (G.FusionsGreenNumber("greenP") === 2))) && (((G.function_Cached("MinishVillage_HP") === 1) || (G.function_Cached("MinishVillage_HP") === 2)))) && G.has("fusions4b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishVillage_Fuser6 = function () {
if (((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("MinishVillage_HP") === 1)) && G.has("fusions57")))) {
return R.r1(1);
} else if (((((((G.FusionsGreenNumber("greenC") === 1) || (G.FusionsGreenNumber("greenC") === 2))) && (((G.function_Cached("MinishVillage_HP") === 1) || (G.function_Cached("MinishVillage_HP") === 2)))) && G.has("fusions57")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Library_Fuser3 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("Library") === 1)))) {
return R.r1(1);
} else if ((((G.FusionsGreenNumber("greenG") === 2) && (G.function_Cached("Library") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Library_Fuser4 = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("Library") === 1)) && G.has("fusions4b")))) {
return R.r1(1);
} else if (((((G.FusionsGreenNumber("greenP") === 2) && (G.function_Cached("Library") === 1)) && G.has("fusions4b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Library_Fuser5 = function () {
if (((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("Library") === 1)) && G.has("fusions57")))) {
return R.r1(1);
} else if (((((G.FusionsGreenNumber("greenC") === 2) && (G.function_Cached("Library") === 1)) && G.has("fusions57")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_MinishHouse_Fuser1 = function () {
if ((((G.FusionsGreenNumber("greenG") === 1) && (G.function_Cached("Fountain") === 1)))) {
return R.r1(1);
} else if ((((G.FusionsGreenNumber("greenG") === 2) && (G.function_Cached("Fountain") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_MinishHouse_Fuser2 = function () {
if (((((G.FusionsGreenNumber("greenP") === 1) && (G.function_Cached("Fountain") === 1)) && G.has("fusions4b")))) {
return R.r1(1);
} else if (((((G.FusionsGreenNumber("greenP") === 2) && (G.function_Cached("Fountain") === 1)) && G.has("fusions4b")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_MinishHouse_Fuser3 = function () {
if (((((G.FusionsGreenNumber("greenC") === 1) && (G.function_Cached("Fountain") === 1)) && G.has("fusions57")))) {
return R.r1(1);
} else if (((((G.FusionsGreenNumber("greenC") === 2) && (G.function_Cached("Fountain") === 1)) && G.has("fusions57")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.General_FusionsSharedRedV_Fuser = function () {
if ((G.FusionsRedNumber("redV") === 1)) {
return R.r1(1);
} else if ((G.FusionsRedNumber("redV") === 2)) {
return R.r1(2);
} else if ((G.FusionsRedNumber("redV") === 3)) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.General_FusionsSharedBlueS_Fuser = function () {
if ((G.FusionsBlueNumber("blueS") === 1)) {
return R.r1(1);
} else if ((G.FusionsBlueNumber("blueS") === 2)) {
return R.r1(2);
} else if ((G.FusionsBlueNumber("blueS") === 3)) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.General_FusionsSharedGreenC_Fuser = function () {
if ((G.FusionsGreenNumber("greenC") === 1)) {
return R.r1(1);
} else if ((G.FusionsGreenNumber("greenC") === 2)) {
return R.r1(2);
} else if ((G.FusionsGreenNumber("greenC") === 3)) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.General_FusionsSharedGreenG_Fuser = function () {
if ((G.FusionsGreenNumber("greenG") === 1)) {
return R.r1(1);
} else if ((G.FusionsGreenNumber("greenC") === 2)) {
return R.r1(2);
} else if ((G.FusionsGreenNumber("greenC") === 3)) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.General_FusionsSharedGreenP_Fuser = function () {
if ((G.FusionsGreenNumber("greenP") === 1)) {
return R.r1(1);
} else if ((G.FusionsGreenNumber("greenP") === 2)) {
return R.r1(2);
} else if ((G.FusionsGreenNumber("greenP") === 3)) {
return R.r1(3);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Overworld.lua
(function () {
G.RuinsFusion = function () {
if ((G.has("fusiongold_complet"))) {
return R.r1(1);
} else if (R.t((R.and((R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 9), () => R.method(G.fusiongoldcombined, "getActive"))))) {
return R.r1(1);
} else if ((((R.method(G.Tracker, "ProviderCountForCode", "wilds") >= 3) && (!R.t(R.method(G.fusiongoldcombined, "getActive")))))) {
return R.r1(1);
} else if (R.t((R.and((G.has("fusiongold_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 3)), () => R.method(G.fusiongoldcombined, "getActive"))))) {
return R.r1(2);
} else if (((G.has("fusiongold_out_on") && (G.function_Cached("FusionsGoldSwampNumber") < R.method(G.Tracker, "ProviderCountForCode", "wilds"))))) {
return R.r1(2);
} else if (R.t((R.and(R.and(G.has("fusiongold_out_on"), () => R.method(G.fusiongoldcombined, "getActive")), () => (G.function_Cached("FusionsGoldSwampNumber") < R.method(G.Tracker, "ProviderCountForCode", "clouds")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AcceesRuinsFusion = function () {
if ((G.has("fusiongold_complet"))) {
return R.r1(1);
} else if (R.t((R.and((R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 9), () => R.method(G.fusiongoldcombined, "getActive"))))) {
return R.r1(1);
} else if ((((R.method(G.Tracker, "ProviderCountForCode", "wilds") >= 3) && (!R.t(R.method(G.fusiongoldcombined, "getActive")))))) {
return R.r1(1);
} else if (R.t((R.and(R.and((G.has("fusiongold_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 3)), () => R.method(G.fusiongoldcombined, "getActive")), () => (G.function_Cached("FusionsGoldSwampNumber") < R.method(G.Tracker, "ProviderCountForCode", "clouds")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CloudFusions = function () {
if (R.t((R.or(R.or((((R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 5) && (R.method(G.fusiongoldcombined, "getActive") === false))), () => (R.and((R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 9), () => R.method(G.fusiongoldcombined, "getActive")))), () => G.has("fusiongold_complet"))))) {
return R.r1(1);
} else if (R.t((R.and(R.and(R.and(G.has("fusiongold_out_on"), () => R.method(G.fusiongoldcombined, "getActive")), () => (G.function_Cached("FusionsGoldCloudNumber") < R.method(G.Tracker, "ProviderCountForCode", "clouds"))), () => (((R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 6) || (((R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 5) && G.has("fallswindcrest_yes"))))))))) {
return R.r1(2);
} else if (((G.has("fusiongold_out_on") && (G.function_Cached("FusionsGoldCloudNumber") < R.method(G.Tracker, "ProviderCountForCode", "clouds"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.OpenWindTribe = function () {
if ((G.has("open_wind_tribe_yes"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CryptDoor = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "rc_smallkey") >= 1))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 26))) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CryptBlocks = function () {
if (((R.method(G.Tracker, "ProviderCountForCode", "rc_smallkey") >= 3))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28))) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 3))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FallsFusion = function () {
if (((G.has("fusiongold_complet") && (G.function_Cached("OverworldBlocks") === 1)))) {
return R.r1(1);
} else if (R.t(R.and((R.or((((R.method(G.fusiongoldcombined, "getActive") === false) && G.has("falls", 1))), () => (R.and(R.method(G.fusiongoldcombined, "getActive"), () => (R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 4))))), () => (G.function_Cached("OverworldBlocks") === 1)))) {
return R.r1(1);
} else if (R.t(R.and(R.and(R.and(G.has("fusiongold_out_on"), () => R.method(G.fusiongoldcombined, "getActive")), () => (R.method(G.Tracker, "ProviderCountForCode", "clouds") >= 1)), () => (G.function_Cached("OverworldBlocks") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodPreMadderpillar = function () {
if ((((G.function_Cached("DeepwoodBlueWarp") === 1) || (((G.function_Cached("Deepwood1stDoor") === 1) && (((((G.function_Cached("Deepwood2ndDoor") === 1) || (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 2)) || G.has("gust")) || (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 26)))))))) {
return R.r1(1);
} else if ((((G.function_Cached("DeepwoodBlueWarp") === 1) || (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) && (((((((G.function_Cached("Deepwood2ndDoor") === 1) || (G.function_Cached("Deepwood2ndDoor") === 2))) || (R.method(G.Tracker, "ProviderCountForCode", "dws_smallkey") >= 2)) || (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2)) || G.has("gust")))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDMainRoom = function () {
if (((((G.function_Cached("ToDBigDoor") === 1) || (((G.function_Cached("ToDBlueWarp") === 1) && (G.function_Cached("ToDScissorBeetles") === 1)))) || (((((G.function_Cached("ToDRedWarp") === 1) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("ToDWeb") === 1)) && (G.function_Cached("ToDMadderpillars") === 1)))))) {
return R.r1(1);
} else if (((((G.function_Cached("ToDBigDoor") === 1) || (((G.function_Cached("ToDBlueWarp") === 1) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))))) || (((((G.function_Cached("ToDRedWarp") === 1) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("ToDWeb") === 1)) && (((G.function_Cached("ToDMadderpillars") === 1) || (G.function_Cached("ToDMadderpillars") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDLeftPath = function () {
if ((((((G.has("flippers") && (G.function_Cached("ToDWestDoor") === 1)) && (G.function_Cached("ToDLeftMushroomSwitch") === 1)) && (G.function_Cached("ToDLeftPillars") === 1)) && (G.function_Cached("ToDLeftIceRoom") === 1)))) {
return R.r1(1);
} else if ((((((G.has("flippers") && (((G.function_Cached("ToDWestDoor") === 1) || (G.function_Cached("ToDWestDoor") === 2)))) && (G.function_Cached("ToDLeftMushroomSwitch") === 1)) && (G.function_Cached("ToDLeftPillars") === 1)) && (((G.function_Cached("ToDLeftIceRoom") === 1) || (G.function_Cached("ToDLeftIceRoom") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDLilypadEnd = function () {
if ((((((G.function_Cached("ToDBlueWarp") === 1) && (G.function_Cached("ToDScissorBeetles") === 1))) || (((G.function_Cached("ToDMainRoom") === 1) && ((((G.function_Cached("ToDLeftPath") === 1) || (((G.function_Cached("ToDRightPath") === 1) && G.has("cape")))) || (G.function_Cached("ToDEitherPath") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("ToDBlueWarp") === 1) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2))))) || (((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && ((((((G.function_Cached("ToDLeftPath") === 1) || (G.function_Cached("ToDLeftPath") === 2))) || (((((G.function_Cached("ToDRightPath") === 1) || (G.function_Cached("ToDRightPath") === 2))) && G.has("cape")))) || (G.function_Cached("ToDEitherPath") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDRightPath = function () {
if ((((((((G.function_Cached("ToDRightIceBlock") === 1) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDDarkMaze") === 1)) && (G.function_Cached("ToDDarkDoor") === 1)))) {
return R.r1(1);
} else if ((((((((((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1)) && (((G.function_Cached("ToDDarkDoor") === 1) || (G.function_Cached("ToDDarkDoor") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDEitherPath_settings = function () {
if ((((((((((G.function_Cached("ToDEitherDoor") === 1) && G.has("flippers")) && (G.function_Cached("ToDLeftPillars") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDDarkMaze") === 1)) && G.has("cape")))) {
return R.r1(1);
} else if ((((((((((((G.function_Cached("ToDEitherDoor") === 1) || (G.function_Cached("ToDEitherDoor") === 2))) && G.has("flippers")) && (G.function_Cached("ToDLeftPillars") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1)) && G.has("cape")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDEitherPath = function () {
if (((((((((((G.function_Cached("ToDEitherDoor") === 1) && G.has("flippers")) && (G.function_Cached("ToDLeftPillars") === 1)) && (G.function_Cached("ToDRightIceBlock") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDDarkMaze") === 1)) && G.has("cape")))) {
return R.r1(1);
} else if (((((((((((((G.function_Cached("ToDEitherDoor") === 1) || (G.function_Cached("ToDEitherDoor") === 2))) && G.has("flippers")) && (G.function_Cached("ToDLeftPillars") === 1)) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2)))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1)) && G.has("cape")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDDarkMazeDoor = function () {
if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 4))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "tod_smallkey") >= 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToD2ndRupeePath = function () {
if ((((((G.function_Cached("ToDMainRoom") === 1) && ((((((G.function_Cached("ToDLeftPath") === 1) && G.has("cape"))) || (G.function_Cached("ToDRightPath") === 1)) || (G.function_Cached("ToDEitherPath") === 1))))) || (((((G.function_Cached("ToDBlueWarp") === 1) && (G.function_Cached("ToDScissorBeetles") === 1)) && G.has("cape")) && (G.function_Cached("DarkRooms") === 1)))))) {
return R.r1(1);
} else if ((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && ((((((((G.function_Cached("ToDLeftPath") === 1) || (G.function_Cached("ToDLeftPath") === 2))) && G.has("cape"))) || (((G.function_Cached("ToDRightPath") === 1) || (G.function_Cached("ToDRightPath") === 2)))) || (G.function_Cached("ToDEitherPath") === 1))))) || (((((G.function_Cached("ToDBlueWarp") === 1) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && G.has("cape")) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.AccessOcto = function () {
if (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDEastSwitch") === 1)) && (G.function_Cached("ToDWestSwitch") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDEastSwitch") === 1) || (G.function_Cached("ToDEastSwitch") === 2)))) && (((G.function_Cached("ToDWestSwitch") === 1) || (G.function_Cached("ToDWestSwitch") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoW2ndHalf = function () {
if ((((((G.function_Cached("PoWBlueWarp") === 1) && (G.function_Cached("PoWDarknut") === 1))) || (((((G.has("cape") && ((G.function_Cached("PoWPlatformClones") === 1))) && (G.function_Cached("PoWJump") === 1)) && (G.function_Cached("PoW1stDoor") === 1)) && (G.function_Cached("PoWBossDoor") === 1)))))) {
return R.r1(1);
} else if ((((((G.function_Cached("PoWBlueWarp") === 1) && (((G.function_Cached("PoWDarknut") === 1) || (G.function_Cached("PoWDarknut") === 2))))) || (((((G.has("cape") && (((G.function_Cached("PoWPlatformClones") === 1) || (G.function_Cached("PoWPlatformClones") === 2)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoW1stDoor") === 1) || (G.function_Cached("PoW1stDoor") === 2)))) && (((G.function_Cached("PoWBossDoor") === 1) || (G.function_Cached("PoWBossDoor") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LibraryWorld = function () {
if ((G.has("lakewindcrest_yes"))) {
return R.r1(1);
} else if ((G.has("open_library_yes"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Openworld.lua
(function () {
G.CanDestroyTrees = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((((G.function_Cached("HasSword") === 1) || (G.function_Cached("LightArrowBreak") === 1)) || G.has("bombs")) || G.has("lamp")))) {
return R.r1(1);
} else if (((G.function_Cached("LightArrowBreak") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.BonkedTrees = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("boots"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthFieldCrack = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("CanDestroyTrees") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("CanDestroyTrees") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.NorthFieldLadder = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((((G.function_Cached("Tingle1Fusion") === 1) && (G.function_Cached("AnkleFusion") === 1)) && (G.function_Cached("KnuckleFusion") === 1)) && (G.function_Cached("DavidJr1Fusion") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("Tingle1Fusion") === 1) || (G.function_Cached("Tingle1Fusion") === 2))) && (((G.function_Cached("AnkleFusion") === 1) || (G.function_Cached("AnkleFusion") === 2)))) && (((G.function_Cached("KnuckleFusion") === 1) || (G.function_Cached("KnuckleFusion") === 2)))) && (((G.function_Cached("DavidJr1Fusion") === 1) || (G.function_Cached("DavidJr1Fusion") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.TownDog = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.has("cape") || G.has("flippers")) || G.has("cane")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WellPillar = function () {
if (((G.has("openworld_on") && ((((((G.has("mitts") || G.has("flippers")) || G.has("cape")) || G.has("bombs")) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))))) {
return R.r1(1);
} else if ((((G.has("mitts") && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1)))) && ((G.has("flippers") || G.has("cape")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.InnLedge = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.MusicHouse = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("carlov"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DrLeft = function () {
if (((G.has("openworld_on") && (G.function_Cached("TownDog") === 1)))) {
return R.r1(1);
} else if (((((G.has("bracelets") && (G.function_Cached("TownDog") === 1)) && (G.function_Cached("BlowDust") === 1)) && ((G.function_Cached("DrLeftClones") === 1))))) {
return R.r1(1);
} else if (((((G.has("bracelets") && (G.function_Cached("TownDog") === 1)) && (((G.function_Cached("BlowDust") === 1) || (G.function_Cached("BlowDust") === 2)))) && (((G.function_Cached("DrLeftClones") === 1) || (G.function_Cached("DrLeftClones") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Julietta = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("TownDog") === 1) && (G.function_Cached("HasBottle") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Fountain = function () {
if (((G.has("openworld_on") && (G.function_Cached("TownDog") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("TownDog") === 1) && (G.function_Cached("HasBottle") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.TownMulldozers = function () {
if ((((G.has("openworld_on") && G.has("cane")) && (G.function_Cached("Fountain") === 1)))) {
return R.r1(1);
} else if ((((G.has("cane") && (G.function_Cached("Fountain") === 1)) && (G.function_Cached("HasDamageSource") === 1)))) {
return R.r1(1);
} else if ((((G.has("cane") && (G.function_Cached("Fountain") === 1)) && (G.function_Cached("HasDamageSource") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.OverworldBlocks = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("bombs"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CastleDojo = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.BombWalls = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("bombs"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.LonLonNorthShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.LonLonSecret = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.GoronCave = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.has("flippers") || G.has("cape")) || ((G.has("cane") && (G.function_Cached("AccessLonLon") === 1)))))) {
return R.r1(1);
} else if (((G.has("cane") && (G.function_Cached("AccessLonLon") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MayorCabin = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("bracelets") && (((((G.function_Cached("BonkedTrees") === 1) && (G.function_Cached("CabinSwim") === 1))) || (((G.has("flippers") && (G.function_Cached("LakeMinish") === 1)) && (G.function_Cached("CabinSwim") === 1)))))))) {
return R.r1(1);
} else if (((G.has("bracelets") && (((((G.function_Cached("BonkedTrees") === 1) && (((G.function_Cached("CabinSwim") === 1) || (G.function_Cached("CabinSwim") === 2))))) || (((G.has("flippers") && (((G.function_Cached("LakeMinish") === 1) || (G.function_Cached("LakeMinish") === 2)))) && (((G.function_Cached("CabinSwim") === 1) || (G.function_Cached("CabinSwim") === 2)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLonSouthShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.LakeShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.TrilbyShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Scrubs = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasShield") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Percy = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((((G.has("fusionred_vanilla") && G.has("fusions21"))) || G.has("fusionred_complet"))) && G.has("lamp")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.LowerBean = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasBottle") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.UpperBean = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CrenelDust = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelDojo = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CrenelSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((((G.has("bombs") || G.has("cape")) || (G.function_Cached("HasBow") === 1)) || (G.function_Cached("HasBoomerang") === 1)) || (G.function_Cached("CrenelBeam") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("CrenelBeam") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SwampDarknut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SwampShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.SwampNorthShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.SwampSouthShortcut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Festari = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("flippers") || G.has("jabber")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.RuinsArmos = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.RuinsTektites = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Graveyard = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("gravekey") && G.has("boots")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CryptEntrance = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("CanSplit3") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CryptPuzzle = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("lamp") && (G.function_Cached("HasDamageSource") === 1)))) {
return R.r1(1);
} else if (((G.has("lamp") && (G.function_Cached("HasDamageSource") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Gregal = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("gust"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DeepwoodWeb = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("gust") || G.has("lamp")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DeepwoodMulldozers = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodNWChest = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodWarpChests = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodMadderpillarFight = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasMadderDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasMadderDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodMadderpillarWeb = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CoFSpikeBeetle = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("HasDamageSource") === 1) && (((((G.function_Cached("DownThrustBeetle") === 1) || G.has("cane")) || (G.function_Cached("HasShield") === 1)) || G.has("bombs")))))) {
return R.r1(1);
} else if ((((((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2))) && ((((((G.function_Cached("DownThrustBeetle") === 1) || (G.function_Cached("DownThrustBeetle") === 2)) || G.has("cane")) || (G.function_Cached("HasShield") === 1)) || G.has("bombs")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoFHelmasaur = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasHelmasaurDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasHelmasaurDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoFChuFight = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoFChuFightBackDoor = function () {
if (((G.has("openworld_on") && G.has("cape")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWWizrobes = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasWizrobeDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasWizrobeDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWEyeSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasBow") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWStalfosFight = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWDigSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("mitts"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWCloneSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWStatueCloneSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("FoWStatueDropClones") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("FoWStatueDropClones") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWLeftDrop = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((G.function_Cached("FoWEyeSwitch") === 1) && (G.function_Cached("FoWStalfosFight") === 1)) && ((G.has("cape") || (G.function_Cached("FoWLeftDropClones") === 1)))))) {
return R.r1(1);
} else if (((((G.function_Cached("FoWEyeSwitch") === 1) && (G.function_Cached("FoWStalfosFight") === 1)) && ((G.has("cape") || (((G.function_Cached("FoWLeftDropClones") === 1) || (G.function_Cached("FoWLeftDropClones") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FoWEyegores = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasBow") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWRightDrop = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("FoWCloneSwitch") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWDarknut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDWeb = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDLeftMushroomSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("gust") || G.has("cape")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDBasementLilySpawn = function () {
if ((((G.has("openworld_on") && G.has("flippers")) && (G.function_Cached("ToDLeftMushroomSwitch") === 1)))) {
return R.r1(1);
} else if ((((G.has("flippers") && (G.function_Cached("ToDWestDoor") === 1)) && G.has("gust")))) {
return R.r1(1);
} else if ((((G.has("flippers") && (G.function_Cached("ToDWestDoor") === 2)) && G.has("gust")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDLeftPillars = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("gust"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDLeftReverse = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDLeftIceRoom = function () {
if (((G.has("openworld_on") && ((G.has("cape") || G.has("gust")))))) {
return R.r1(1);
} else if (((((G.has("gust") && (G.function_Cached("ToDBasementLilySpawn") === 1))) || G.has("cape")))) {
return R.r1(1);
} else if (((G.has("gust") && (G.function_Cached("ToDBasementLilySpawn") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDDarkMazeReverse = function () {
if (((G.has("openworld_on") && (G.function_Cached("DarkRooms") === 1)))) {
return R.r1(1);
} else if (((G.has("openworld_on") && (G.function_Cached("DarkRooms") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDRightIceBlock = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("ToDEastSwitch_settings") === 1) || G.has("lamp")))) {
return R.r1(1);
} else if (((G.function_Cached("ToDEastSwitch_settings") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDRightIce = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDScissorBeetles = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasScissorDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasScissorDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDDarkMaze = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDMadderpillars = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasMadderDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasMadderDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDEastSwitch_settings = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("CanSplit2") === 1) && (((G.function_Cached("ToDBlueWarp") === 1) || (((G.function_Cached("ToDMainRoom") === 1) && (((G.function_Cached("ToDLeftPath") === 1) || (G.function_Cached("ToDEitherPath_settings") === 1)))))))))) {
return R.r1(1);
} else if ((((G.function_Cached("CanSplit2") === 1) && (((G.function_Cached("ToDBlueWarp") === 1) || (((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((((G.function_Cached("ToDLeftPath") === 1) || (G.function_Cached("ToDLeftPath") === 2))) || (G.function_Cached("ToDEitherPath_settings") === 1)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDEastSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("CanSplit2") === 1) && (((G.function_Cached("ToDBlueWarp") === 1) || (((G.function_Cached("ToDMainRoom") === 1) && ((((G.function_Cached("ToDLeftPath") === 1) || (((G.function_Cached("ToDRightPath") === 1) && G.has("cape")))) || (G.function_Cached("ToDEitherPath") === 1)))))))))) {
return R.r1(1);
} else if ((((G.function_Cached("CanSplit2") === 1) && (((G.function_Cached("ToDBlueWarp") === 1) || (((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && ((((((G.function_Cached("ToDLeftPath") === 1) || (G.function_Cached("ToDLeftPath") === 2))) || (((((G.function_Cached("ToDRightPath") === 1) || (G.function_Cached("ToDRightPath") === 2))) && G.has("cape")))) || (G.function_Cached("ToDEitherPath") === 1)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDWestSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((((G.function_Cached("BombWalls") === 1) && (G.function_Cached("ToDWeb") === 1)) && (G.function_Cached("ToDMadderpillars") === 1)) && (G.function_Cached("CanSplit2") === 1)) && (((G.function_Cached("ToDRedWarp") === 1) || ((((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("CapeExtension") === 1)))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("BombWalls") === 1) && (G.function_Cached("ToDWeb") === 1)) && (((G.function_Cached("ToDMadderpillars") === 1) || (G.function_Cached("ToDMadderpillars") === 2)))) && (G.function_Cached("CanSplit2") === 1)) && (((G.function_Cached("ToDRedWarp") === 1) || ((((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.ToDMulldozer = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWPotPuzzle = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("bracelets") || (G.function_Cached("PoWPotPuzzleOOL") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("PoWPotPuzzleOOL") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWDarknut = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWPeahatRoom = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("PoWPeahatClones") === 1) || (G.function_Cached("CloneSwitchesWithBomb") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("PoWPeahatClones") === 2) || (G.function_Cached("CloneSwitchesWithBomb") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWShortcuts = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.PoWDoubleWiz = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasWizrobeDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasWizrobeDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWTribleWiz = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasWizrobeDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasWizrobeDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWHandRoom = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((G.has("bombs") || (G.function_Cached("HasBow") === 1)) || (G.function_Cached("HasBeam") === 1)) || (G.function_Cached("HasBoomerang") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("HasBeam") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCKing = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((((G.function_Cached("CanSplit4") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DHCFirstCanon = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("DHCCanonHit") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("DHCCanonHit") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCBladePuzzle = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("DHCBladePuzzleShuffle") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("DHCBladePuzzleShuffle") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC2ndCanon = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("DHCCanonHit") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("DHCCanonHit") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCThrone = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCOutsideSwitch = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((((G.function_Cached("HasBow") === 1) || (G.function_Cached("HasMagicBoomerang") === 1)) || (G.function_Cached("HasBeam") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("HasBeam") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCSwitchPuzzles = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("DHCSwitchHit") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("DHCSwitchHit") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCChainSoldiers = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDamageSource") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCGrateRoom = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.has("cape") && ((((G.function_Cached("HasBow") === 1) || (G.function_Cached("HasBoomerang") === 1)) || (G.function_Cached("HasBeam") === 1)))))) {
return R.r1(1);
} else if (((G.has("cape") && ((G.function_Cached("HasBeam") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCBlackKnightFight = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCTowerDarknuts = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasDarknutDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHCLampPuzzle = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if ((G.has("lamp"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DHCGhini = function () {
if ((G.has("openworld_on"))) {
return R.r1(1);
} else if (((G.function_Cached("HasGhiniDamage") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("HasGhiniDamage") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/PalaceOfWind.lua
(function () {
G.PoWFans = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 5)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 27)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 2))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWBigChest = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 6)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 3))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 3))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoW1stDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 4)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 26)) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 1) && (G.function_Cached("PoWNoWarps") === 1))) {
return R.r1(1);
} else if (((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 25) && (G.function_Cached("PoWNoWarps") === 1))) {
return R.r1(1);
} else if ((G.has("small_key_none"))) {
return R.r1(1);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 1)))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoW2ndHalf1stDoor = function () {
if ((((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 4) && (G.function_Cached("PoWNoWarps") === 1)) || (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 6)) {
return R.r1(1);
} else if ((((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 26) && (G.function_Cached("PoWNoWarps") === 1)) || (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 2))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 1)) && (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1)) && (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWRedWarpDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 5)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 27)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 3))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 2)) && (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 1)) && (G.function_Cached("PoWRedWarp") === 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 3))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2)) && (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 1)) && (G.function_Cached("PoWRedWarp") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWLastDoor = function () {
if ((R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 6)) {
return R.r1(1);
} else if ((R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 28)) {
return R.r1(1);
} else if (G.has("small_key_none")) {
return R.r1(1);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 4))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 3)) && (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "pow_smallkey") >= 2)) && (G.function_Cached("PoWRedWarp") === 1))) {
return R.r1(2);
} else if ((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 4))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 3)) && (G.function_Cached("PoWBlueWarp") === 1))) {
return R.r1(2);
} else if (((G.has("small_key_out_on") && (R.method(G.Tracker, "ProviderCountForCode", "ud_smallkey") >= 2)) && (G.function_Cached("PoWRedWarp") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.PoWBossDoor = function () {
if (((G.has("pow_bigkey") && ((G.has("big_key_shuffle") || G.has("big_key_vanilla")))))) {
return R.r1(1);
} else if (((G.has("ud_bigkey") && G.has("big_key_universal")))) {
return R.r1(1);
} else if ((G.has("big_key_none"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/common/Settings.lua
(function () {
G.Library = function () {
if (((G.function_Cached("LakeWindCrest") === 1))) {
return R.r1(1);
} else if ((G.has("open_library_yes"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CrenelWindCrest = function () {
if (((G.has("crenelwindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FallsWindCrest = function () {
if (((G.has("fallswindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CloudWindCrest = function () {
if (((G.has("cloudwindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.LakeWindCrest = function () {
if (((G.has("lakewindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.SwampWindCrest = function () {
if (((G.has("swampwindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.SHFWindCrest = function () {
if (((G.has("shfwindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.MinishWindCrest = function () {
if (((G.has("minishwindcrest_yes") && G.has("ocarina")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DeepwoodWarpSwitch = function () {
if ((G.has("dws_warps_blue"))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("BlowDust") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DeepwoodBlueWarp = function () {
if ((G.has("dws_warps_blue"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DeepwoodRedWarp = function () {
if ((G.has("dws_warps_red"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CoFNoBlueWarp = function () {
if (((G.function_Cached("CoFBlueWarp") === 1))) {
return R.r1(0);
} else {
return R.r1(1);
}
};
G.CoFBlueWarp = function () {
if ((G.has("cof_warps_blue"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.CoFRedWarp = function () {
if ((G.has("cof_warps_red"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.FoWBlueWarp = function () {
if ((G.has("fow_warps_blue"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDBlueWarp = function () {
if ((G.has("tod_warps_blue"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.ToDNoWarp = function () {
if ((G.has("tod_warps_blue"))) {
return R.r1(0);
} else if ((G.has("tod_warps_red"))) {
return R.r1(0);
} else {
return R.r1(1);
}
};
G.ToDRedWarp = function () {
if ((G.has("tod_warps_red"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.PoWNoWarps = function () {
if ((G.has("pow_warps_blue"))) {
return R.r1(0);
} else if ((G.has("pow_warps_red"))) {
return R.r1(0);
} else {
return R.r1(1);
}
};
G.PoWBlueWarp = function () {
if ((G.has("pow_warps_blue"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.PoWRedWarp = function () {
if ((G.has("pow_warps_red"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DHCNoWarps = function () {
if ((G.has("dhc_warps_blue"))) {
return R.r1(0);
} else if ((G.has("dhc_warps_red"))) {
return R.r1(0);
} else {
return R.r1(1);
}
};
G.DHCBlueWarp = function () {
if ((G.has("dhc_warps_blue"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.DHCRedWarp = function () {
if ((G.has("dhc_warps_red"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/CaveOfFlame.lua
(function () {
G.CoF_1F_SpikeBeetle_BigChest = function () {
if (((((G.function_Cached("CofDungeons") === 1) && (((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)))) && (G.function_Cached("CoFSpikeBeetle") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && ((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2)))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_1F_Item = function () {
if ((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("CoFRupees") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (((G.function_Cached("CoFRupees") === 1) || (G.function_Cached("CoFRupees") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B1_HazyRoom_BigChest = function () {
if ((((((G.function_Cached("CofDungeons") === 1) && (((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)))) && (G.function_Cached("CoFSpikeBeetle") === 1)) && (G.function_Cached("CoFHelmasaur") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && ((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2)))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))) && (((G.function_Cached("CoFHelmasaur") === 1) || (G.function_Cached("CoFHelmasaur") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B1_Rollobite_Chest = function () {
if (((((((G.function_Cached("CofDungeons") === 1) && (((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)))) && (G.function_Cached("CoFSpikeBeetle") === 1)) && (G.function_Cached("CoFHelmasaur") === 1)) && ((((((G.function_Cached("HasSword") === 1) || G.has("gust")) || G.has("cane")) || (G.function_Cached("HasBoomerang") === 1)) || G.has("bombs")))))) {
return R.r1(1);
} else if (((((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && ((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2)))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))) && (((G.function_Cached("CoFHelmasaur") === 1) || (G.function_Cached("CoFHelmasaur") === 2)))) && ((((((G.function_Cached("HasSword") === 1) || G.has("gust")) || G.has("cane")) || (G.function_Cached("HasBoomerang") === 1)) || G.has("bombs")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B1_SpikeyChus_PillarChest = function () {
if (((((G.function_Cached("CofDungeons") === 1) && G.has("cane")) && (((G.function_Cached("CoFBlueWarp") === 1) || (((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1))) && (G.function_Cached("CoFSpikeBeetle") === 1)) && (G.function_Cached("CoF1stDoor") === 1)) && (G.function_Cached("HasSword") === 1)))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && G.has("cane")) && (((G.function_Cached("CoFBlueWarp") === 1) || ((((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))) && (((G.function_Cached("CoF1stDoor") === 1) || (G.function_Cached("CoF1stDoor") === 2)))) && (G.function_Cached("HasSword") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B1_HP = function () {
if (((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("BombWalls") === 1)) && (((((G.function_Cached("CoFBlueWarp") === 1) && G.has("cane"))) || (((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1))) && (G.function_Cached("CoFSpikeBeetle") === 1)) && (G.function_Cached("CoF1stDoor") === 1)) && (G.function_Cached("HasSword") === 1)))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (G.function_Cached("BombWalls") === 1)) && (((((G.function_Cached("CoFBlueWarp") === 1) && G.has("cane"))) || ((((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))) && (((G.function_Cached("CoF1stDoor") === 1) || (G.function_Cached("CoF1stDoor") === 2)))) && (G.function_Cached("HasSword") === 1)))))))) {
return R.r1(2);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && ((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2)))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.CoF_B1_SpikeyChus_BigChest = function () {
if ((((G.function_Cached("CofDungeons") === 1) && ((((((G.function_Cached("CoFBlueWarp") === 1) && ((G.has("cane") || (G.function_Cached("CoFChuFightBackDoor") === 1)))) && (G.function_Cached("CoFChuFight") === 1))) || (((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1))) && (G.function_Cached("CoFSpikeBeetle") === 1)) && (G.function_Cached("CoF1stDoor") === 1)) && (G.function_Cached("HasSword") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && ((((((G.function_Cached("CoFBlueWarp") === 1) && ((G.has("cane") || (G.function_Cached("CoFChuFightBackDoor") === 1)))) && (((G.function_Cached("CoFChuFight") === 1) || (G.function_Cached("CoFChuFight") === 2))))) || ((((((((G.function_Cached("BombWalls") === 1) || (G.function_Cached("Bobombs") === 1)) || (G.function_Cached("Bobombs") === 2))) && (((G.function_Cached("CoFSpikeBeetle") === 1) || (G.function_Cached("CoFSpikeBeetle") === 2)))) && (((G.function_Cached("CoF1stDoor") === 1) || (G.function_Cached("CoF1stDoor") === 2)))) && (G.function_Cached("HasSword") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B2_PreLava_Chest = function () {
if (((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("CoFBasementAccess") === 1)) && G.has("cane")))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (((G.function_Cached("CoFBasementAccess") === 1) || (G.function_Cached("CoFBasementAccess") === 2)))) && G.has("cane")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B2_LavaRoom_BladeChest = function () {
if (((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("CoFBasementAccess") === 1)) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (((G.function_Cached("CoFBasementAccess") === 1) || (G.function_Cached("CoFBasementAccess") === 2)))) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B2_LavaRoom_Chest = function () {
if (((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("CoFBasementAccess") === 1)) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (((G.function_Cached("CoFBasementAccess") === 1) || (G.function_Cached("CoFBasementAccess") === 2)))) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_B2_LavaRoom_BigChest = function () {
if (((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("CoFBasementAccess") === 1)) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (((G.function_Cached("CoFBasementAccess") === 1) || (G.function_Cached("CoFBasementAccess") === 2)))) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CompleteCoF = function () {
if ((((G.function_Cached("AccessMelari") === 1) && G.has("cof")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessMelari") === 2) && G.has("cof")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CoF_BossItem = function () {
if (((((((G.function_Cached("CofDungeons") === 1) && (G.function_Cached("CoFBasementAccess") === 1)) && (G.function_Cached("CoFBossDoor") === 1)) && G.has("cane")) && (G.function_Cached("HasGleerokDamage") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("CofDungeons") === 1) || (G.function_Cached("CofDungeons") === 2))) && (((G.function_Cached("CoFBasementAccess") === 1) || (G.function_Cached("CoFBasementAccess") === 2)))) && (G.function_Cached("CoFBossDoor") === 1)) && G.has("cane")) && (((G.function_Cached("HasGleerokDamage") === 1) || (G.function_Cached("HasGleerokDamage") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/Crypt.lua
(function () {
G.Crypt_Gibdo_LeftItem = function () {
if (((G.function_Cached("CryptDungeons") === 1) && (((G.function_Cached("HasDamageSource") === 1) || G.has("lamp"))))) {
return R.r1(1);
} else if (((((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) && (((((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2))) || G.has("lamp"))))) {
return R.r1(2);
} else if (((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Crypt_Gibdo_RightItem = function () {
if (((G.function_Cached("CryptDungeons") === 1) && (((G.function_Cached("HasDamageSource") === 1) || G.has("lamp"))))) {
return R.r1(1);
} else if (((((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) && (((((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2))) || G.has("lamp"))))) {
return R.r1(2);
} else if (((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Crypt_LeftItem = function () {
if ((((G.function_Cached("CryptDungeons") === 1) && (G.function_Cached("CryptDoor") === 1)) && (G.function_Cached("CanSplit3") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) && (((G.function_Cached("CryptDoor") === 1) || (G.function_Cached("CryptDoor") === 2)))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit2") === 1))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crypt_RightItem = function () {
if ((((G.function_Cached("CryptDungeons") === 1) && (G.function_Cached("CryptDoor") === 1)) && (G.function_Cached("CanSplit3") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) && (((G.function_Cached("CryptDoor") === 1) || (G.function_Cached("CryptDoor") === 2)))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit2") === 1))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crypt_Prize = function () {
if (((((G.function_Cached("CryptDungeons") === 1) && (G.function_Cached("CryptDoor") === 1)) && (G.function_Cached("CryptBlocks") === 1)) && (G.function_Cached("CryptPuzzle") === 1))) {
return R.r1(1);
} else if (((((((G.function_Cached("CryptDungeons") === 1) || (G.function_Cached("CryptDungeons") === 2))) && (((G.function_Cached("CryptDoor") === 1) || (G.function_Cached("CryptDoor") === 2)))) && (((G.function_Cached("CryptBlocks") === 1) || (G.function_Cached("CryptBlocks") === 2)))) && (((G.function_Cached("CryptPuzzle") === 1) || (G.function_Cached("CryptPuzzle") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/Deepwood.lua
(function () {
G.Deepwood_2F_Chest = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodWeb") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (G.function_Cached("DeepwoodWeb") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_SlugTorches_Chest = function () {
if (((G.function_Cached("DeepwoodDungeons") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("DeepwoodDungeons") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_BarrelRoom_Chest = function () {
if (((((G.function_Cached("DeepwoodDungeons") === 1) && (((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 1)))) && (G.function_Cached("BlowDust") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) || (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))))) && (((G.function_Cached("BlowDust") === 1) || (G.function_Cached("BlowDust") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_West_BigChest = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 1)))))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) || (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_West_StatuePuzzle_Chest = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 1)))))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) || (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_East_MulldozerFight_Item = function () {
if ((((((G.function_Cached("DeepwoodDungeons") === 1) && (((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 1)))) && (G.function_Cached("Deepwood2ndDoor") === 1)) && (G.function_Cached("DeepwoodMulldozers") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) || (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))))) && (((G.function_Cached("Deepwood2ndDoor") === 1) || (G.function_Cached("Deepwood2ndDoor") === 2)))) && (((G.function_Cached("DeepwoodMulldozers") === 1) || (G.function_Cached("DeepwoodMulldozers") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_NorthEast_Chest = function () {
if (((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodPreMadderpillar") === 1)) && (G.function_Cached("DeepwoodNWChest") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))) && (((G.function_Cached("DeepwoodNWChest") === 1) || (G.function_Cached("DeepwoodNWChest") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_B1_SwitchRoom_BigChest = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodPreMadderpillar") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_B1_SwitchRoom_Chest = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (((((G.function_Cached("DeepwoodPreMadderpillar") === 1) && G.has("cape"))) || (((G.function_Cached("Deepwood1stDoor") === 1) && G.has("gust")))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((((((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2))) && G.has("cape"))) || (((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) && G.has("gust")))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_BlueWarp_HP = function () {
if (((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodPreMadderpillar") === 1)) && (G.function_Cached("DeepwoodWarpSwitch") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))) && (((G.function_Cached("DeepwoodWarpSwitch") === 1) || (G.function_Cached("DeepwoodWarpSwitch") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_BlueWarp_Chest = function () {
if (((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodPreMadderpillar") === 1)) && (G.function_Cached("DeepwoodWarpChests") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))) && (((G.function_Cached("DeepwoodWarpChests") === 1) || (G.function_Cached("DeepwoodWarpChests") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_Madderpillar_BigChest = function () {
if ((((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodPreMadderpillar") === 1)) && (G.function_Cached("DeepwoodMadderpillarDoor") === 1)) && (G.function_Cached("DeepwoodMadderpillarFight") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2)))) && (((G.function_Cached("DeepwoodMadderpillarDoor") === 1) || (G.function_Cached("DeepwoodMadderpillarDoor") === 2)))) && (((G.function_Cached("DeepwoodMadderpillarFight") === 1) || (G.function_Cached("DeepwoodMadderpillarFight") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Deepwood_1F_Madderpillar_HP = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (G.function_Cached("DeepwoodMadderHP") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodMadderHP") === 1) || (G.function_Cached("DeepwoodMadderHP") === 2)))))) {
return R.r1(2);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && ((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))))))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Deepwood_B1_West_BigChest = function () {
if ((((G.function_Cached("DeepwoodDungeons") === 1) && (((G.function_Cached("DeepwoodRedWarp") === 1) || ((((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 1))) && G.has("gust")) && (G.function_Cached("DeepwoodBasementDoor") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && (((G.function_Cached("DeepwoodRedWarp") === 1) || ((((((((G.function_Cached("Deepwood1stDoor") === 1) || (G.function_Cached("Deepwood1stDoor") === 2))) || (((G.function_Cached("DeepwoodPreMadderpillar") === 1) || (G.function_Cached("DeepwoodPreMadderpillar") === 2))))) && G.has("gust")) && (((G.function_Cached("DeepwoodBasementDoor") === 1) || (G.function_Cached("DeepwoodBasementDoor") === 2)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CompleteDeepwood = function () {
if ((G.has("dws"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Deepwood_BossItem = function () {
if ((((((G.function_Cached("DeepwoodDungeons") === 1) && G.has("gust")) && (G.function_Cached("HasChuDamage") === 1)) && (G.function_Cached("DeepwoodBossDoor") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("DeepwoodDungeons") === 1) || (G.function_Cached("DeepwoodDungeons") === 2))) && G.has("gust")) && (((G.function_Cached("HasChuDamage") === 1) || (G.function_Cached("HasChuDamage") === 2)))) && (G.function_Cached("DeepwoodBossDoor") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/DHC.lua
(function () {
G.Sanctuary_Pedestal_Item1 = function () {
let count_element_1 = 0;
if (G.has("water")) {
count_element_1 = (count_element_1 + 1);
}
if (G.has("fire")) {
count_element_1 = (count_element_1 + 1);
}
if (G.has("wind")) {
count_element_1 = (count_element_1 + 1);
}
if (G.has("earth")) {
count_element_1 = (count_element_1 + 1);
}
if ((((count_element_1 >= 2) && (G.function_Cached("AccessDHC") === 1)))) {
return R.r1(1);
} else if ((((count_element_1 >= 2) && (((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Sanctuary_Pedestal_Item2 = function () {
let count_element_2 = 0;
if (G.has("water")) {
count_element_2 = (count_element_2 + 1);
}
if (G.has("fire")) {
count_element_2 = (count_element_2 + 1);
}
if (G.has("wind")) {
count_element_2 = (count_element_2 + 1);
}
if (G.has("earth")) {
count_element_2 = (count_element_2 + 1);
}
if ((((count_element_2 >= 3) && (G.function_Cached("AccessDHC") === 1)))) {
return R.r1(1);
} else if ((((count_element_2 >= 3) && (((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Sanctuary_Pedestal_Item3 = function () {
let count_element_3 = 0;
if (G.has("water")) {
count_element_3 = (count_element_3 + 1);
}
if (G.has("fire")) {
count_element_3 = (count_element_3 + 1);
}
if (G.has("wind")) {
count_element_3 = (count_element_3 + 1);
}
if (G.has("earth")) {
count_element_3 = (count_element_3 + 1);
}
if ((((count_element_3 >= 4) && (G.function_Cached("AccessDHC") === 1)))) {
return R.r1(1);
} else if ((((count_element_3 >= 4) && (((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_B2_King = function () {
if ((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCKing") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (G.function_Cached("DHCKing") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_B1_BigChest = function () {
if (((G.function_Cached("AccessDHC") === 1))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_1F_Blade_Chest = function () {
if (((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCFirstCanon") === 1)) && (G.function_Cached("DHCBladePuzzle") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHCFirstCanon") === 1) || (G.function_Cached("DHCFirstCanon") === 2)))) && (((G.function_Cached("DHCBladePuzzle") === 1) || (G.function_Cached("DHCBladePuzzle") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_1F_Throne_BigChest = function () {
if (((((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHC1stDoor") === 1)) && (G.function_Cached("DHC2ndCanon") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("DHCThrone") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHC1stDoor") === 1) || (G.function_Cached("DHC1stDoor") === 2)))) && (((G.function_Cached("DHC2ndCanon") === 1) || (G.function_Cached("DHC2ndCanon") === 2)))) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("DHCThrone") === 1) || (G.function_Cached("DHCThrone") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_3F_NorthWest_Chest = function () {
if ((((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCBlackKnight") === 1)) && (G.function_Cached("DHCTowerDarknuts") === 1)) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHCBlackKnight") === 1) || (G.function_Cached("DHCBlackKnight") === 2)))) && (((G.function_Cached("DHCTowerDarknuts") === 1) || (G.function_Cached("DHCTowerDarknuts") === 2)))) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_3F_NorthEast_Chest = function () {
if (((((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCBlackKnight") === 1)) && (G.function_Cached("DHCTowerDarknuts") === 1)) && (G.function_Cached("DHCLampPuzzle") === 1)) && (G.function_Cached("DHCGhini") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHCBlackKnight") === 1) || (G.function_Cached("DHCBlackKnight") === 2)))) && (((G.function_Cached("DHCTowerDarknuts") === 1) || (G.function_Cached("DHCTowerDarknuts") === 2)))) && (G.function_Cached("DHCLampPuzzle") === 1)) && (((G.function_Cached("DHCGhini") === 1) || (G.function_Cached("DHCGhini") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_3F_SouthWest_Chest = function () {
if (((((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCBlackKnight") === 1)) && (G.function_Cached("DHCSouthTowers") === 1)) && (G.function_Cached("DHCTowerDarknuts") === 1)) && (G.function_Cached("DHCGhini") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHCBlackKnight") === 1) || (G.function_Cached("DHCBlackKnight") === 2)))) && (((G.function_Cached("DHCSouthTowers") === 1) || (G.function_Cached("DHCSouthTowers") === 2)))) && (((G.function_Cached("DHCTowerDarknuts") === 1) || (G.function_Cached("DHCTowerDarknuts") === 2)))) && (((G.function_Cached("DHCGhini") === 1) || (G.function_Cached("DHCGhini") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_3F_SouthEast_Chest = function () {
if (((((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCBlackKnight") === 1)) && (G.function_Cached("DHCSouthTowers") === 1)) && (G.function_Cached("DHCTowerDarknuts") === 1)) && (G.function_Cached("DHCSwitchPuzzles") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHCBlackKnight") === 1) || (G.function_Cached("DHCBlackKnight") === 2)))) && (((G.function_Cached("DHCSouthTowers") === 1) || (G.function_Cached("DHCSouthTowers") === 2)))) && (((G.function_Cached("DHCTowerDarknuts") === 1) || (G.function_Cached("DHCTowerDarknuts") === 2)))) && (((G.function_Cached("DHCSwitchPuzzles") === 1) || (G.function_Cached("DHCSwitchPuzzles") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_2F_BlueWarp_BigChest = function () {
if ((((((G.function_Cached("AccessDHC") === 1) && (G.function_Cached("DHCBlackKnight") === 1)) && (G.function_Cached("DHCBigBlock") === 1)) && (G.function_Cached("CanSplit4") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && (((G.function_Cached("DHCBlackKnight") === 1) || (G.function_Cached("DHCBlackKnight") === 2)))) && (((G.function_Cached("DHCBigBlock") === 1) || (G.function_Cached("DHCBigBlock") === 2)))) && (G.function_Cached("CanSplit4") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.DHC_Win = function () {
if (((((G.function_Cached("AccessDHC") === 1) && G.has("dhc_open_fast")) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessDHC") === 1) && ((G.has("dhc_closed") || G.has("dhc_ped")))) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessDHC") === 2) && G.has("dhc_open_fast")) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(2);
} else if (((((G.function_Cached("AccessDHC") === 2) && ((G.has("dhc_closed") || G.has("dhc_ped")))) && (G.function_Cached("CompletePed") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.BeatVaati = function () {
if (((((((((G.function_Cached("AccessDHC") === 1) && G.has("dhc_fast_vaati")) && (G.function_Cached("CanSplit4") === 1)) && (G.function_Cached("HasBow") === 1)) && G.has("gust")) && G.has("cane")) && (G.function_Cached("DarkRooms") === 1)))) {
return R.r1(1);
} else if ((((((((((G.function_Cached("AccessDHC") === 1) && ((((((G.function_Cached("DHC1stDoor") === 1) && (G.function_Cached("BombWalls") === 1))) || (G.function_Cached("DHCRedWarp") === 1)) || (((G.function_Cached("DHCBlueWarp") === 1) && (((G.function_Cached("OverworldBlocks") === 1) || G.has("cape")))))))) && (G.function_Cached("DHCBossDoor") === 1)) && (G.function_Cached("CanSplit4") === 1)) && (G.function_Cached("HasBow") === 1)) && G.has("gust")) && G.has("cane")) && (G.function_Cached("DarkRooms") === 1)))) {
return R.r1(1);
} else if ((((((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && ((((((((G.function_Cached("DHC1stDoor") === 1) || (G.function_Cached("DHC1stDoor") === 2))) && (G.function_Cached("BombWalls") === 1))) || (G.function_Cached("DHCRedWarp") === 1)) || (((G.function_Cached("DHCBlueWarp") === 1) && (((G.function_Cached("OverworldBlocks") === 1) || G.has("cape")))))))) && (G.function_Cached("DHCBossDoor") === 1)) && (G.function_Cached("CanSplit4") === 1)) && (G.function_Cached("HasBow") === 1)) && G.has("gust")) && G.has("cane")) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))))) {
return R.r1(2);
} else if (((((((((((G.function_Cached("AccessDHC") === 1) || (G.function_Cached("AccessDHC") === 2))) && G.has("dhc_fast_vaati")) && (G.function_Cached("CanSplit4") === 1)) && (G.function_Cached("HasBow") === 1)) && G.has("gust")) && G.has("cane")) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/Droplet.lua
(function () {
G.Droplets_Entrance_B2_EastIceblock = function () {
if (((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToDRightBlock") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (G.function_Cached("ToDRightBlock") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_Entrance_B2_WestIceblock = function () {
if (((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToDLeftBlock") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("ToDLeftBlock") === 1) || (G.function_Cached("ToDLeftBlock") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B1_UnderpassItem = function () {
if (((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToDMainRoom") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B1_Waterfall_BigChest = function () {
if (((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToDMainRoom") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B1_Waterfall_Underwater = function () {
if (((((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToDMainRoom") === 1)) && G.has("flippers")))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2)))) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B2_Waterfall_Underwater = function () {
if (((((G.function_Cached("TodDungeons") === 1) && G.has("flippers")) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDLeftMushroomSwitch") === 1))) || (((G.function_Cached("ToDLilypadEnd") === 1) && (G.function_Cached("ToDLeftReverse") === 1)))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && G.has("flippers")) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (G.function_Cached("ToDLeftMushroomSwitch") === 1))) || (((((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2))) && (G.function_Cached("ToDLeftReverse") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B2_Underwater_Pot = function () {
if ((((G.function_Cached("TodDungeons") === 1) && G.has("flippers")) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDLeftMushroomSwitch") === 1))) || (G.function_Cached("ToDLilypadEnd") === 1))))) {
return R.r1(1);
} else if ((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && G.has("flippers")) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (G.function_Cached("ToDLeftMushroomSwitch") === 1))) || (((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B2_IceMadderpillar_BigChest = function () {
if (((((G.function_Cached("TodDungeons") === 1) && G.has("gust")) && (G.function_Cached("ToDMadderpillars") === 1)) && (((G.function_Cached("ToDLilypadEnd") === 1) || (((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDBasementLilySpawn") === 1))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && G.has("gust")) && (((G.function_Cached("ToDMadderpillars") === 1) || (G.function_Cached("ToDMadderpillars") === 2)))) && (((((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2))) || (((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDBasementLilySpawn") === 1) || (G.function_Cached("ToDBasementLilySpawn") === 2))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B2_IcePlain_FrozenChest = function () {
if ((((G.function_Cached("TodDungeons") === 1) && G.has("lamp")) && (((((((G.function_Cached("ToDMainRoom") === 1) && G.has("flippers")) && (G.function_Cached("ToDWestDoor") === 1)) && (G.function_Cached("ToDLeftPillars") === 1))) || (((G.function_Cached("ToDLilypadEnd") === 1) && (((G.has("gust") || G.has("flippers")) || G.has("cape"))))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && G.has("lamp")) && (((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && G.has("flippers")) && (((G.function_Cached("ToDWestDoor") === 1) || (G.function_Cached("ToDWestDoor") === 2)))) && (G.function_Cached("ToDLeftPillars") === 1))) || (((((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2))) && (((G.has("gust") || G.has("flippers")) || G.has("cape"))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B2_IcePlain_Chest = function () {
if (((G.function_Cached("TodDungeons") === 1) && ((((((((G.function_Cached("ToDMainRoom") === 1) && G.has("flippers")) && (G.function_Cached("ToDWestDoor") === 1)) && (G.function_Cached("ToDLeftMushroomSwitch") === 1)) && (G.function_Cached("ToDLeftPillars") === 1))) || (((G.function_Cached("ToDLilypadEnd") === 1) && (((G.has("gust") || G.has("flippers")) || G.has("cape"))))))))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && ((((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && G.has("flippers")) && (((G.function_Cached("ToDWestDoor") === 1) || (G.function_Cached("ToDWestDoor") === 2)))) && (G.function_Cached("ToDLeftMushroomSwitch") === 1)) && (G.function_Cached("ToDLeftPillars") === 1))) || (((((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2))) && (((G.has("gust") || G.has("flippers")) || G.has("cape"))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_LeftPath_B2_LilypadCorner_FrozenChest = function () {
if (((((G.function_Cached("TodDungeons") === 1) && G.has("gust")) && G.has("lamp")) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDBasementLilySpawn") === 1))) || (G.function_Cached("ToDLilypadEnd") === 1))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && G.has("gust")) && G.has("lamp")) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDBasementLilySpawn") === 1) || (G.function_Cached("ToDBasementLilySpawn") === 2))))) || (((G.function_Cached("ToDLilypadEnd") === 1) || (G.function_Cached("ToDLilypadEnd") === 2))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B1_1stChest = function () {
if ((((G.function_Cached("TodDungeons") === 1) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2))))) || (((((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B1_Pot = function () {
if ((((G.function_Cached("TodDungeons") === 1) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2))))) || (((((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B3_FrozenChest = function () {
if ((((G.function_Cached("TodDungeons") === 1) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2))))) || (((((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B1_BluChu_BigChest = function () {
if ((((((G.function_Cached("TodDungeons") === 1) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDRightIce") === 1)))))) && (G.function_Cached("ToDChuDoor") === 1)) && (G.function_Cached("HasChuDamage") === 1)) && G.has("gust"))) {
return R.r1(1);
} else if ((((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2))))) || (((((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDRightIce") === 1)))))) && (((G.function_Cached("ToDChuDoor") === 1) || (G.function_Cached("ToDChuDoor") === 2)))) && (((G.function_Cached("HasChuDamage") === 1) || (G.function_Cached("HasChuDamage") === 2)))) && G.has("gust"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_FrozenChest = function () {
if (((((G.function_Cached("TodDungeons") === 1) && G.has("lamp")) && (((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && G.has("lamp")) && (((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2))))) || (((((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (G.function_Cached("ToDRightIce") === 1)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_DarkMaze_BottomChest = function () {
if (((G.function_Cached("TodDungeons") === 1) && (((((((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDDarkMaze") === 1))) || (((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1))))))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2)))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_Mulldozers_ItemDrop = function () {
if (((((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("ToDMulldozer") === 1)) && (((((((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDDarkMaze") === 1))) || (((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("ToDMulldozer") === 1) || (G.function_Cached("ToDMulldozer") === 2)))) && (((((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2)))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_DarkMaze_TopRightChest = function () {
if (((G.function_Cached("TodDungeons") === 1) && (((((((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDDarkMaze") === 1))) || (((G.function_Cached("ToD2ndRupeePath") === 1) && (G.function_Cached("ToDDarkMazeReverse") === 1))))))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2)))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (G.function_Cached("ToDDarkMazeReverse") === 1))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_DarkMaze_TopLeftChest = function () {
if (((G.function_Cached("TodDungeons") === 1) && (((((((((G.function_Cached("ToDMainRoom") === 1) && (G.function_Cached("ToDRightIceBlock") === 1)) && (G.function_Cached("ToDRightIce") === 1)) && (G.function_Cached("ToDScissorBeetles") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("ToDDarkMaze") === 1))) || (((G.function_Cached("ToD2ndRupeePath") === 1) && (((G.function_Cached("ToDDarkMazeReverse") === 1) || (((G.function_Cached("ToDDarkMazeDoor") === 1) && G.has("lamp"))))))))))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((((((((((G.function_Cached("ToDMainRoom") === 1) || (G.function_Cached("ToDMainRoom") === 2))) && (((G.function_Cached("ToDRightIceBlock") === 1) || (G.function_Cached("ToDRightIceBlock") === 2)))) && (G.function_Cached("ToDRightIce") === 1)) && (((G.function_Cached("ToDScissorBeetles") === 1) || (G.function_Cached("ToDScissorBeetles") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("ToDDarkMaze") === 1))) || (((((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))) && (((G.function_Cached("ToDDarkMazeReverse") === 1) || (((((G.function_Cached("ToDDarkMazeDoor") === 1) && (G.function_Cached("ToDDarkMazeDoor") === 2))) && G.has("lamp"))))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_UnderpassItem = function () {
if (((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToD2ndRupeePath") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("ToD2ndRupeePath") === 1) || (G.function_Cached("ToD2ndRupeePath") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_RightPath_B2_UnderpassItem1_2_5 = function () {
if (((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("ToDRightRupees") === 1))) {
return R.r1(1);
} else if (((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("ToDRightRupees") === 1) || (G.function_Cached("ToDRightRupees") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CompleteDroplets = function () {
if (G.has("tod")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Droplets_BossItem = function () {
if (((((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("AccessOcto") === 1)) && G.has("lamp")) && (((G.function_Cached("HasSword") === 1) || G.has("shield"))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("AccessOcto") === 1) || (G.function_Cached("AccessOcto") === 2)))) && G.has("lamp")) && (((G.function_Cached("HasSword") === 1) || G.has("shield"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Droplets_Prize = function () {
if (((((G.function_Cached("TodDungeons") === 1) && (G.function_Cached("AccessOcto") === 1)) && G.has("lamp")) && (((G.function_Cached("HasSword") === 1) || G.has("shield"))))) {
return R.r1(1);
} else if (((((((G.function_Cached("TodDungeons") === 1) || (G.function_Cached("TodDungeons") === 2))) && (((G.function_Cached("AccessOcto") === 1) || (G.function_Cached("AccessOcto") === 2)))) && G.has("lamp")) && (((G.function_Cached("HasSword") === 1) || G.has("shield"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/Fortress.lua
(function () {
G.Fortress_Entrance_1F_LeftChest = function () {
if ((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Entrance_1F_LeftWizrobeChest = function () {
if (((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")) && (G.function_Cached("FoWWizrobes") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")) && (((G.function_Cached("FoWWizrobes") === 1) || (G.function_Cached("FoWWizrobes") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Entrance_1F_RightItem = function () {
if ((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWEntranceRupee") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((G.function_Cached("FoWEntranceRupee") === 1) || (G.function_Cached("FoWEntranceRupee") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Left_2F_DigChest = function () {
if ((((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWEyeSwitch") === 1)) && (G.function_Cached("FoWStalfosFight") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (G.function_Cached("FoWEyeSwitch") === 1)) && (((G.function_Cached("FoWStalfosFight") === 1) || (G.function_Cached("FoWStalfosFight") === 2)))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Left_2F_Item = function () {
if (((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWEyeSwitch") === 1)) && (G.function_Cached("FoWStalfosFight") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (G.function_Cached("FoWEyeSwitch") === 1)) && (((G.function_Cached("FoWStalfosFight") === 1) || (G.function_Cached("FoWStalfosFight") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Left_2F_Item5 = function () {
if ((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWLeftRupee") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((G.function_Cached("FoWLeftRupee") === 1) || (G.function_Cached("FoWLeftRupee") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Left_3F_SwitchChest = function () {
if ((((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWEyeSwitch") === 1)) && (G.function_Cached("FoWStalfosFight") === 1)) && (G.function_Cached("FoWDigSwitch") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (G.function_Cached("FoWEyeSwitch") === 1)) && (((G.function_Cached("FoWStalfosFight") === 1) || (G.function_Cached("FoWStalfosFight") === 2)))) && (G.function_Cached("FoWDigSwitch") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Left_3F_Eyegore_BigChest = function () {
if ((((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWEyeSwitch") === 1)) && (G.function_Cached("FoWStalfosFight") === 1)) && (G.function_Cached("FoWCloneSwitch") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (G.function_Cached("FoWEyeSwitch") === 1)) && (((G.function_Cached("FoWStalfosFight") === 1) || (G.function_Cached("FoWStalfosFight") === 2)))) && (G.function_Cached("FoWCloneSwitch") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Left_3F_ItemDrop = function () {
if ((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWLeftDrop") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (G.function_Cached("FoWLeftDrop") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Middle_2F_BigChest = function () {
if ((((G.function_Cached("FowDungeons") === 1) && (((G.function_Cached("FoWEyegores") === 1) || (((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1)))))))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((G.function_Cached("FoWEyegores") === 1) || (((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Middle_2F_StatueChest = function () {
if ((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Right_2F_LeftChest = function () {
if (((G.function_Cached("FowDungeons") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("FowDungeons") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Right_2F_RightChest = function () {
if (((G.function_Cached("FowDungeons") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("FowDungeons") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Right_2F_DigChest = function () {
if ((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Right_3F_DigChest = function () {
if ((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Right_3F_ItemDrop = function () {
if ((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWRightDrop") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (G.function_Cached("FoWRightDrop") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Entrance_1F_RightHP = function () {
if ((((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWHP") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((G.function_Cached("FoWHP") === 1) || (G.function_Cached("FoWHP") === 2)))))) {
return R.r1(2);
} else if ((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2)))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Fortress_BackLeft_BigChest = function () {
if (((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || ((((G.function_Cached("FoWEyegores") === 1) && (G.function_Cached("FoWLeftDoor") === 1)) && (G.function_Cached("FoWDarknut") === 1)))))) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || ((((G.function_Cached("FoWEyegores") === 1) && (((G.function_Cached("FoWLeftDoor") === 1) || (G.function_Cached("FoWLeftDoor") === 2)))) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2)))))))) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_BackLeft_SmallChest = function () {
if ((((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || ((((G.function_Cached("FoWEyegores") === 1) && (G.function_Cached("FoWLeftDoor") === 1)) && (G.function_Cached("FoWDarknut") === 1)))))) && (G.function_Cached("BombWalls") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || ((((G.function_Cached("FoWEyegores") === 1) && (((G.function_Cached("FoWLeftDoor") === 1) || (G.function_Cached("FoWLeftDoor") === 2)))) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2)))))))) && (G.function_Cached("BombWalls") === 1)) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_BackRight_Statue_ItemDrop = function () {
if ((((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || (G.function_Cached("FoWEyegores") === 1)))) && (G.function_Cached("FoWRightDoor") === 1)) && (G.function_Cached("FoWStatueCloneSwitch") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || (G.function_Cached("FoWEyegores") === 1)))) && (((G.function_Cached("FoWRightDoor") === 1) || (G.function_Cached("FoWRightDoor") === 2)))) && (G.function_Cached("FoWStatueCloneSwitch") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_BackRight_Minish_ItemDrop = function () {
if ((((((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || (G.function_Cached("FoWEyegores") === 1)))) && (G.function_Cached("FoWRightDoor") === 1)) && (G.function_Cached("HasDamageSource") === 1)) && (G.function_Cached("FoWMiddleDoor") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || (G.function_Cached("FoWEyegores") === 1)))) && (((G.function_Cached("FoWRightDoor") === 1) || (G.function_Cached("FoWRightDoor") === 2)))) && (((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2)))) && (((G.function_Cached("FoWMiddleDoor") === 1) || (G.function_Cached("FoWMiddleDoor") === 2)))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_BackRight_DigRoom_TopPot = function () {
if (((((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || (G.function_Cached("FoWEyegores") === 1)))) && (G.function_Cached("FoWRightDoor") === 1)) && (G.function_Cached("FoWMiddleDoor") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else if (((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || (G.function_Cached("FoWEyegores") === 1)))) && (((G.function_Cached("FoWRightDoor") === 1) || (G.function_Cached("FoWRightDoor") === 2)))) && (((G.function_Cached("FoWMiddleDoor") === 1) || (G.function_Cached("FoWMiddleDoor") === 2)))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_BackRight_DigRoom_BottomPot = function () {
if ((((((((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || (G.function_Cached("FoWEyegores") === 1)))) && (G.function_Cached("FoWRightDoor") === 1)) && (G.function_Cached("HasDamageSource") === 1)) && (G.function_Cached("FoWMiddleDoor") === 1)) && G.has("mitts"))) || (((G.function_Cached("FowDungeons") === 1) && (G.function_Cached("FoWPot") === 1)))))) {
return R.r1(1);
} else if ((((((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || (G.function_Cached("FoWEyegores") === 1)))) && (((G.function_Cached("FoWRightDoor") === 1) || (G.function_Cached("FoWRightDoor") === 2)))) && (((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2)))) && (((G.function_Cached("FoWMiddleDoor") === 1) || (G.function_Cached("FoWMiddleDoor") === 2)))) && G.has("mitts"))) || (((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((G.function_Cached("FoWPot") === 1) || (G.function_Cached("FoWPot") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_BackRight_BigChest = function () {
if ((((((((G.function_Cached("FowDungeons") === 1) && (((((G.function_Cached("FoWBlueWarp") === 1) && (G.function_Cached("FoWDarknut") === 1))) || (G.function_Cached("FoWEyegores") === 1)))) && (G.function_Cached("FoWRightDoor") === 1)) && (G.function_Cached("FoWMiddleDoor") === 1)) && G.has("mitts")) && (G.function_Cached("FoWLastDoor") === 1)))) {
return R.r1(1);
} else if ((((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && (((((G.function_Cached("FoWBlueWarp") === 1) && (((G.function_Cached("FoWDarknut") === 1) || (G.function_Cached("FoWDarknut") === 2))))) || (G.function_Cached("FoWEyegores") === 1)))) && (((G.function_Cached("FoWRightDoor") === 1) || (G.function_Cached("FoWRightDoor") === 2)))) && (((G.function_Cached("FoWMiddleDoor") === 1) || (G.function_Cached("FoWMiddleDoor") === 2)))) && G.has("mitts")) && (((G.function_Cached("FoWLastDoor") === 1) || (G.function_Cached("FoWLastDoor") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CompleteFortress = function () {
if ((G.has("fow"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Fortress_BossItem = function () {
if (((((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")) && (G.function_Cached("FoWBossDoor") === 1)) && (G.function_Cached("HasMazaalDamage") === 1)) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")) && (G.function_Cached("FoWBossDoor") === 1)) && (((G.function_Cached("HasMazaalDamage") === 1) || (G.function_Cached("HasMazaalDamage") === 2)))) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Fortress_Prize = function () {
if (((((((G.function_Cached("FowDungeons") === 1) && G.has("mitts")) && (G.function_Cached("FoWBossDoor") === 1)) && (G.function_Cached("HasMazaalDamage") === 1)) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else if (((((((((G.function_Cached("FowDungeons") === 1) || (G.function_Cached("FowDungeons") === 2))) && G.has("mitts")) && (G.function_Cached("FoWBossDoor") === 1)) && (((G.function_Cached("HasMazaalDamage") === 1) || (G.function_Cached("HasMazaalDamage") === 2)))) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/dungeons/Palace.lua
(function () {
G.Palace_1stHalf_1F_GrateChest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_1F_Wizrobe_BigChest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && (((G.has("cape") || G.has("bombs")) || (G.function_Cached("HasMagicBoomerang") === 1)))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && (((G.has("cape") || G.has("bombs")) || (G.function_Cached("HasMagicBoomerang") === 1)))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_2F_Item = function () {
if (((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1)))) && (G.function_Cached("PoWRupees") === 1))) {
return R.r1(1);
} else if (((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1)))) && (((G.function_Cached("PoWRupees") === 1) || (G.function_Cached("PoWRupees") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_3F_PotPuzzle_ItemDrop = function () {
if ((((G.function_Cached("PowDungeons") === 1) && (G.function_Cached("PoWDrop") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && (((G.function_Cached("PoWDrop") === 1) || (G.function_Cached("PoWDrop") === 2)))))) {
return R.r1(2);
} else if (((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1))))))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_4F_BowMoblins_Chest = function () {
if ((((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && ((G.function_Cached("PoWPlatformClones") === 1))) && (G.function_Cached("PoWJump") === 1)) && (G.function_Cached("PoW1stDoor") === 1))) {
return R.r1(1);
} else if ((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("PoWPlatformClones") === 1) || (G.function_Cached("PoWPlatformClones") === 2)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoW1stDoor") === 1) || (G.function_Cached("PoW1stDoor") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_5F_BallAndChainSoldiers_ItemDrop = function () {
if ((((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && ((G.function_Cached("PoWPlatformClones") === 1))) && (G.function_Cached("PoWJump") === 1)) && (G.function_Cached("PoW1stDoor") === 1))) {
return R.r1(1);
} else if ((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("PoWPlatformClones") === 1) || (G.function_Cached("PoWPlatformClones") === 2)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoW1stDoor") === 1) || (G.function_Cached("PoW1stDoor") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_5F_FanLoop_Chest = function () {
if ((((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && ((G.function_Cached("PoWPlatformClones") === 1))) && (G.function_Cached("PoWJump") === 1)) && (G.function_Cached("PoWFans") === 1))) {
return R.r1(1);
} else if ((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("PoWPlatformClones") === 1) || (G.function_Cached("PoWPlatformClones") === 2)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoWFans") === 1) || (G.function_Cached("PoWFans") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_1stHalf_5F_BigChest = function () {
if ((((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && ((G.function_Cached("PoWPlatformClones") === 1))) && (G.function_Cached("PoWJump") === 1)) && (G.function_Cached("PoWBigChest") === 1))) {
return R.r1(1);
} else if ((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("PoWPlatformClones") === 1) || (G.function_Cached("PoWPlatformClones") === 2)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoWBigChest") === 1) || (G.function_Cached("PoWBigChest") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_1F_DarkRoom_BigChest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && (((G.function_Cached("PoW2ndHalf") === 1) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (G.function_Cached("DarkRooms") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && (((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_1F_DarkRoom_SmallChest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && (((G.function_Cached("PoW2ndHalf") === 1) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (G.function_Cached("DarkRooms") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && (((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_2F_ManyRollers_Chest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && (((((G.function_Cached("DarkRooms") === 1) && (G.function_Cached("PoW2ndHalf") === 1))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (G.function_Cached("PoWPeahatRoom") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && (((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (((G.function_Cached("PoWPeahatRoom") === 1) || (G.function_Cached("PoWPeahatRoom") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_2F_TwinWizrobes_Chest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && ((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoW2ndHalf") === 1))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (G.function_Cached("PoWDoubleWiz") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (((G.function_Cached("PoWDoubleWiz") === 1) || (G.function_Cached("PoWDoubleWiz") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_3F_FireWizrobes_BigChest = function () {
if ((((G.function_Cached("PowDungeons") === 1) && ((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoW2ndHalf") === 1))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (G.function_Cached("PoWTribleWiz") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)))))) && (((G.function_Cached("PoWTribleWiz") === 1) || (G.function_Cached("PoWTribleWiz") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_4F_HP = function () {
if ((((G.function_Cached("PowDungeons") === 1) && G.has("cape")) && (G.function_Cached("PoWHP") === 1))) {
return R.r1(1);
} else if ((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("PoWHP") === 1) || (G.function_Cached("PoWHP") === 2))))) {
return R.r1(2);
} else if ((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && G.has("cape")) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1)))) && (((G.function_Cached("PoWJump") === 1) || (G.function_Cached("PoWJump") === 2)))) && (((G.function_Cached("PoW1stDoor") === 1) || (G.function_Cached("PoW1stDoor") === 2))))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_4F_SwitchHit_Chest = function () {
if (((G.function_Cached("PowDungeons") === 1) && (((((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && G.has("cape")) && (G.function_Cached("PoWSwitch") === 1)) && (G.function_Cached("PoW2ndHalf") === 1))) || (((((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("PoWSwitch") === 1)) && ((G.has("cape") || (G.function_Cached("PoWHandRoom") === 1))))))))) {
return R.r1(1);
} else if (((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && (((((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && G.has("cape")) && (((G.function_Cached("PoWSwitch") === 1) || (G.function_Cached("PoWSwitch") === 2)))) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (((((G.function_Cached("PoWRedWarp") === 1) && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("PoWSwitch") === 1)) && ((G.has("cape") || (G.function_Cached("PoWHandRoom") === 1))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_5F_Bombarossa_Chest = function () {
if ((((((G.function_Cached("PowDungeons") === 1) && ((((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && G.has("cape")) && (G.function_Cached("PoW2ndHalf") === 1))) || (G.function_Cached("PoWRedWarp") === 1)))) && (G.function_Cached("PoWRedWarpDoor") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1))) {
return R.r1(1);
} else if ((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && G.has("cape")) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (((G.function_Cached("PoWRedWarpDoor") === 1) || (G.function_Cached("PoWRedWarpDoor") === 2)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_4F_BlockMaze_Chest = function () {
if (((((((G.function_Cached("PowDungeons") === 1) && ((((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && G.has("cape")) && (G.function_Cached("PoW2ndHalf") === 1))) || (G.function_Cached("PoWRedWarp") === 1)))) && (G.function_Cached("PoWRedWarpDoor") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("PoWLastDoor") === 1))) {
return R.r1(1);
} else if (((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && G.has("cape")) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (((G.function_Cached("PoWRedWarpDoor") === 1) || (G.function_Cached("PoWRedWarpDoor") === 2)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (((G.function_Cached("PoWLastDoor") === 1) || (G.function_Cached("PoWLastDoor") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_2ndHalf_5F_RightSide_Chest = function () {
if ((((((((G.function_Cached("PowDungeons") === 1) && ((((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && G.has("cape")) && (G.function_Cached("PoW2ndHalf") === 1))) || (G.function_Cached("PoWRedWarp") === 1)))) && (G.function_Cached("PoWRedWarpDoor") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("PoWLastDoor") === 1)) && G.has("cape"))) {
return R.r1(1);
} else if ((((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && G.has("cape")) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (((G.function_Cached("PoWRedWarpDoor") === 1) || (G.function_Cached("PoWRedWarpDoor") === 2)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (((G.function_Cached("PoWLastDoor") === 1) || (G.function_Cached("PoWLastDoor") === 2)))) && G.has("cape"))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CompletePalace = function () {
if (G.has("pow")) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Palace_BossItem = function () {
if (((((((((((G.function_Cached("PowDungeons") === 1) && ((((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && G.has("cape")) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoWBlueWarp") === 1))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (G.function_Cached("PoWRedWarpDoor") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("PoWLastDoor") === 1)) && G.has("cape")) && (G.function_Cached("PoWBossDoor") === 1)) && (((((G.function_Cached("CanDownThrust") === 1) || (G.function_Cached("CanSplit2") === 1)) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))))) {
return R.r1(1);
} else if (((((((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && G.has("cape")) && ((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2)) || (G.function_Cached("PoWBlueWarp") === 1))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (((G.function_Cached("PoWRedWarpDoor") === 1) || (G.function_Cached("PoWRedWarpDoor") === 2)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (((G.function_Cached("PoWLastDoor") === 1) || (G.function_Cached("PoWLastDoor") === 2)))) && G.has("cape")) && (((G.function_Cached("PoWBossDoor") === 1) || (G.function_Cached("PoWBossDoor") === 2)))) && (((((G.function_Cached("CanDownThrust") === 1) || (G.function_Cached("CanSplit2") === 1)) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Palace_Prize = function () {
if (((((((((((G.function_Cached("PowDungeons") === 1) && ((((((((G.function_Cached("DarkRooms") === 1) && (((((G.function_Cached("PoW2ndHalf1stDoor") === 1) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (G.function_Cached("PoWHandRoom") === 1)) && G.has("cape")) && (((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoWBlueWarp") === 1))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (G.function_Cached("PoWRedWarpDoor") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (G.function_Cached("PoWLastDoor") === 1)) && G.has("cape")) && (G.function_Cached("PoWBossDoor") === 1)) && (((G.function_Cached("CanDownThrust") === 1) || (G.function_Cached("CanSplit2") === 1)))))) {
return R.r1(1);
} else if (((((((((((((G.function_Cached("PowDungeons") === 1) || (G.function_Cached("PowDungeons") === 2))) && ((((((((((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))) && (((((((G.function_Cached("PoW2ndHalf1stDoor") === 1) || (G.function_Cached("PoW2ndHalf1stDoor") === 2))) && G.has("cape"))) || (G.function_Cached("PoWShortcuts") === 1)))) && (((G.function_Cached("PoWHandRoom") === 1) || (G.function_Cached("PoWHandRoom") === 2)))) && G.has("cape")) && ((((G.function_Cached("PoW2ndHalf") === 1) || (G.function_Cached("PoW2ndHalf") === 2)) || (G.function_Cached("PoWBlueWarp") === 1))))) || (G.function_Cached("PoWRedWarp") === 1)))) && (((G.function_Cached("PoWRedWarpDoor") === 1) || (G.function_Cached("PoWRedWarpDoor") === 2)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1)) && (((G.function_Cached("PoWLastDoor") === 1) || (G.function_Cached("PoWLastDoor") === 2)))) && G.has("cape")) && (((G.function_Cached("PoWBossDoor") === 1) || (G.function_Cached("PoWBossDoor") === 2)))) && (((G.function_Cached("CanDownThrust") === 1) || (G.function_Cached("CanSplit2") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Castle.lua
(function () {
G.Castle_Moat_LeftChest = function () {
if ((G.has("flippers"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Castle_Moat_RightChest = function () {
if ((G.has("flippers"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Castle_GoldenRope = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3c"))))) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Castle_RightFountainFusion_HP = function () {
if ((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions18"))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Castle_Dojo_HP = function () {
return R.r1(1);
};
G.Castle_Dojo_NPC = function () {
if ((((G.function_Cached("CastleDojo") === 1) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Castle_RightFountainFusion_MinishHoleChest = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions18"))))) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Castle_LeftFountainFusion_MinishHoleChest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions35"))))) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Clouds.lua
(function () {
G.Clouds_FreeChest = function () {
if (((G.function_Cached("AccessClouds") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessClouds") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_NorthEast_DigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_North_Kill = function () {
if (((((G.function_Cached("AccessClouds") === 1) && ((G.has("cape") || G.has("mitts")))) && (G.function_Cached("CloudsKill") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2))) && ((G.has("cape") || G.has("mitts")))) && (((G.function_Cached("CloudsKill") === 1) || (G.function_Cached("CloudsKill") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_NorthWest_Chest = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_NorthWest_DigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_NorthWest_BottomChest = function () {
if ((((G.function_Cached("AccessClouds") === 1) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_Chest = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_DigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_MiddleChest = function () {
if ((((G.function_Cached("AccessClouds") === 1) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_MiddleDigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_Kill = function () {
if (((((G.function_Cached("AccessClouds") === 1) && ((G.has("cape") || G.has("mitts")))) && (G.function_Cached("CloudsKill") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2))) && ((G.has("cape") || G.has("mitts")))) && (((G.function_Cached("CloudsKill") === 1) || (G.function_Cached("CloudsKill") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_RightChest = function () {
if ((((G.function_Cached("AccessClouds") === 1) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_South_RightDigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_SouthEast_BottomDigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_SouthEast_TopDigSpot = function () {
if ((((G.function_Cached("AccessClouds") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessClouds") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fusion_TopRight = function () {
if (((((G.function_Cached("CloudFusions") === 1) && (G.function_Cached("AccessClouds") === 1)) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CloudFusions") === 1) || (G.function_Cached("CloudFusions") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fusion_TopLeft = function () {
if (((((G.function_Cached("CloudFusions") === 1) && (G.function_Cached("AccessClouds") === 1)) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CloudFusions") === 1) || (G.function_Cached("CloudFusions") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fusion_BottomRight = function () {
if (((((G.function_Cached("CloudFusions") === 1) && (G.function_Cached("AccessClouds") === 1)) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CloudFusions") === 1) || (G.function_Cached("CloudFusions") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fusion_BottomLeft = function () {
if (((((G.function_Cached("CloudFusions") === 1) && (G.function_Cached("AccessClouds") === 1)) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(1);
} else if (((((((G.function_Cached("CloudFusions") === 1) || (G.function_Cached("CloudFusions") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))) && ((G.has("cape") || G.has("mitts")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Clouds_Fusion_Center = function () {
if ((((G.function_Cached("CloudFusions") === 1) && (G.function_Cached("AccessClouds") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("CloudFusions") === 1) || (G.function_Cached("CloudFusions") === 2))) && (((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Crenel.lua
(function () {
G.Crenel_VineTop_GoldenTektite = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3b"))))) && (G.function_Cached("AccessCrenel") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3b"))))) && (G.function_Cached("AccessCrenel") === 2)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_BridgeCave_Chest = function () {
if ((((G.function_Cached("AccessCrenel") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessCrenel") === 2) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_FairyCave_HP = function () {
if ((((G.function_Cached("AccessCrenel") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessCrenel") === 2) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_BelowCoF_GoldenTektite = function () {
if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0d"))))) && (G.function_Cached("AccessCrenel") === 1)) && (G.function_Cached("HasSword") === 1)) && ((((G.has("grip") || G.has("bombs")) || (G.function_Cached("CrenelMushroom") === 1)) || (G.function_Cached("CrenelWindCrest") === 1)))))) {
return R.r1(1);
} else if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0d"))))) && (((G.function_Cached("AccessCrenel") === 1) || (G.function_Cached("AccessCrenel") === 2)))) && (G.function_Cached("HasSword") === 1)) && ((((G.has("grip") || G.has("bombs")) || (((G.function_Cached("CrenelMushroom") === 1) || (G.function_Cached("CrenelMushroom") === 2)))) || (G.function_Cached("CrenelWindCrest") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Scrub_NPC = function () {
if ((((((G.function_Cached("AccessCrenel") === 1) && (G.function_Cached("BombWalls") === 1)) && ((((G.has("grip") || G.has("bombs")) || (G.function_Cached("CrenelMushroom") === 1)) || (G.function_Cached("CrenelWindCrest") === 1)))) && (G.function_Cached("Scrubs") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessCrenel") === 1) || (G.function_Cached("AccessCrenel") === 2))) && (G.function_Cached("BombWalls") === 1)) && ((((G.has("grip") || G.has("bombs")) || (((G.function_Cached("CrenelMushroom") === 1) || (G.function_Cached("CrenelMushroom") === 2)))) || (G.function_Cached("CrenelWindCrest") === 1)))) && (G.function_Cached("Scrubs") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Dojo_Chest = function () {
if (((((G.function_Cached("AccessCrenel") === 1) && G.has("grip")) && (G.function_Cached("CrenelDojo") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessCrenel") === 2) && G.has("grip")) && (G.function_Cached("CrenelDojo") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Dojo_HP = function () {
if (((((G.function_Cached("AccessCrenel") === 1) && G.has("grip")) && (G.function_Cached("CrenelDojo") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessCrenel") === 2) && G.has("grip")) && (G.function_Cached("CrenelDojo") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Dojo_NPC = function () {
if ((((((G.function_Cached("AccessCrenel") === 1) && G.has("grip")) && (G.function_Cached("CrenelDojo") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessCrenel") === 2) && G.has("grip")) && (G.function_Cached("CrenelDojo") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_GreatFairy_NPC = function () {
if ((((((G.function_Cached("AccessCrenel") === 1) && G.has("grip")) && (G.function_Cached("BombWalls") === 1)) && ((G.has("bombs") || (G.function_Cached("HasBottle") === 1)))))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessCrenel") === 2) && G.has("grip")) && (G.function_Cached("BombWalls") === 1)) && ((G.has("bombs") || (G.function_Cached("HasBottle") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_ClimbFusion_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions62"))))) && (G.function_Cached("AccessCrenel") === 1)) && G.has("grip")))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions62"))))) && (G.function_Cached("AccessCrenel") === 2)) && G.has("grip")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_DigCave_HP = function () {
if (((((G.function_Cached("AccessCrenel") === 1) && G.has("grip")) && G.has("mitts")))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessCrenel") === 2) && G.has("grip")) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_BeanstalkFusion_HP = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1a"))))) && (G.function_Cached("AccessCrenel") === 1)) && G.has("grip")))) {
return R.r1(1);
} else if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1a"))))) && (G.function_Cached("AccessCrenel") === 2)) && G.has("grip")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_BeanstalkFusion_Item = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1a"))))) && (G.function_Cached("AccessCrenel") === 1)) && G.has("grip")))) {
return R.r1(1);
} else if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1a"))))) && (G.function_Cached("AccessCrenel") === 2)) && G.has("grip")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_RainPathFusion_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions43"))))) && (G.function_Cached("AccessCrenel") === 1)) && G.has("grip")))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions43"))))) && (G.function_Cached("AccessCrenel") === 2)) && G.has("grip")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_UpperBlock_Chest = function () {
if (((G.function_Cached("AccessMelari") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessMelari") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_MinesPathFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions45"))))) && (G.function_Cached("AccessMelari") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions45"))))) && (G.function_Cached("AccessMelari") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Melari_Mining = function () {
if ((((G.function_Cached("AccessMelari") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessMelari") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Crenel_Melari_NPC = function () {
if (((G.function_Cached("CompleteCoF") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/CrenelBase.lua
(function () {
G.CrenelBase_EntranceVine = function () {
if ((G.function_Cached("AccessTrilby") === 1)) {
return R.r1(1);
} else if ((G.function_Cached("AccessTrilby") === 2)) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_FairyCave_Item = function () {
if ((((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1))) || ((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || G.has("grip")))) && (G.function_Cached("BombWalls") === 1))))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessTrilby") === 2) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_GreenWaterFusion_Chest = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4f"))))) && (G.function_Cached("AccessTrilby") === 1)) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1))) {
return R.r1(1);
} else if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4f"))))) && (G.function_Cached("CrenelWindCrest") === 1)) && (((G.function_Cached("UpperBean") === 1) || G.has("grip")))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1))) {
return R.r1(1);
} else if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4f"))))) && (G.function_Cached("AccessTrilby") === 2)) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("OverworldBlocks") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_WestFusion_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions63"))))) && (G.function_Cached("AccessTrilby") === 1)) && (G.function_Cached("LowerBean") === 1)) && (((G.function_Cached("BombWalls") === 1) || G.has("cape"))))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions63"))))) && (G.function_Cached("CrenelWindCrest") === 1)) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape"))))))))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions63"))))) && (G.function_Cached("AccessTrilby") === 2)) && (G.function_Cached("LowerBean") === 1)) && (((G.function_Cached("BombWalls") === 1) || G.has("cape"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_WaterCave_Chest = function () {
if (((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)) && ((G.has("bombs") || G.has("cape"))))) {
return R.r1(1);
} else if (((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))))))) && (G.function_Cached("BombWalls") === 1)) && ((G.has("bombs") || G.has("cape"))))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessTrilby") === 2) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)) && ((G.has("bombs") || G.has("cape"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_WaterCave_HP = function () {
if ((((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("CrenelWaterCaveHP") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))))))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("CrenelWaterCaveHP") === 1))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessTrilby") === 1) || (G.function_Cached("AccessTrilby") === 2))) && (G.function_Cached("LowerBean") === 1)) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("CrenelWaterCaveHP") === 1) || (G.function_Cached("CrenelWaterCaveHP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_MinishVineHole_Chest = function () {
if (((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("LowerBean") === 1)) && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))) && (G.function_Cached("CrenelDust") === 1))) {
return R.r1(1);
} else if ((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))))))) && (G.function_Cached("CrenelDust") === 1))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessTrilby") === 1) || (G.function_Cached("AccessTrilby") === 2))) && (G.function_Cached("LowerBean") === 1)) && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))) && (((G.function_Cached("CrenelDust") === 1) || (G.function_Cached("CrenelDust") === 2))))) {
return R.r1(2);
} else if ((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))))))) && (((G.function_Cached("CrenelDust") === 1) || (G.function_Cached("CrenelDust") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.CrenelBase_MinishCrack_Chest = function () {
if (((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("LowerBean") === 1)) && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))) && (G.function_Cached("CrenelDust") === 1))) {
return R.r1(1);
} else if ((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))))))) && (G.function_Cached("CrenelDust") === 1))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessTrilby") === 1) || (G.function_Cached("AccessTrilby") === 2))) && (G.function_Cached("LowerBean") === 1)) && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))) && (((G.function_Cached("CrenelDust") === 1) || (G.function_Cached("CrenelDust") === 2))))) {
return R.r1(2);
} else if ((((G.function_Cached("CrenelWindCrest") === 1) && (((G.function_Cached("UpperBean") === 1) || ((G.has("grip") && (((G.function_Cached("BombWalls") === 1) || G.has("cape")))))))) && (((G.function_Cached("CrenelDust") === 1) || (G.function_Cached("CrenelDust") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Falls.lua
(function () {
G.Falls_Entrance_HP = function () {
if (((G.function_Cached("FallsHP") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("FallsHP") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("FallsHP") === 3))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Falls_WaterDigCaveFusion_HP = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1f"))))) && (((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("CapeExtension") === 1))) || ((((G.function_Cached("AccessFalls") === 1) && G.has("grip")) && ((G.has("flippers") || ((G.has("cape") && (G.function_Cached("DarkRooms") === 1)))))))))) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1f"))))) && (((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2))))) || ((((((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2))) && G.has("grip")) && ((G.has("flippers") || ((G.has("cape") && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))))))))))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_WaterDigCaveFusion_Chest = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1f"))))) && (((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("CapeExtension") === 1))) || ((((G.function_Cached("AccessFalls") === 1) && G.has("grip")) && ((G.has("flippers") || ((G.has("cape") && (G.function_Cached("DarkRooms") === 1)))))))))) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1f"))))) && (((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2))))) || ((((((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2))) && G.has("grip")) && ((G.has("flippers") || ((G.has("cape") && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))))))))))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_1stCave_Chest = function () {
if (((((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("FallsFusion") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("BombWalls") === 1))) || ((((G.function_Cached("AccessFalls") === 1) && G.has("grip")) && (G.function_Cached("BombWalls") === 1))))) {
return R.r1(1);
} else if (((((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("FallsFusion") === 2) || (G.function_Cached("FallsFusion") === 1)))) && (((G.function_Cached("DarkRooms") === 2) || (G.function_Cached("DarkRooms") === 1)))) && (G.function_Cached("BombWalls") === 1))) || ((((G.function_Cached("AccessFalls") === 2) && G.has("grip")) && (G.function_Cached("BombWalls") === 1))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_Cliff_Chest = function () {
if ((((((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("FallsFusion") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) || ((((((G.function_Cached("AccessFalls") === 1) && G.has("grip")) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))))) {
return R.r1(1);
} else if ((((((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("FallsFusion") === 2) || (G.function_Cached("FallsFusion") === 1)))) && (((G.function_Cached("DarkRooms") === 2) || (G.function_Cached("DarkRooms") === 1)))) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))) || ((((((((G.function_Cached("AccessFalls") === 1) || (G.function_Cached("AccessFalls") === 2))) && G.has("grip")) && (G.function_Cached("BombWalls") === 1)) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (((G.function_Cached("CanSplit3") === 1) || (G.function_Cached("CanSplit4") === 1))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_SouthDigSpot = function () {
if (((((((G.function_Cached("OverworldBlocks") === 1) && (G.function_Cached("FallsFusion") === 1)) && (G.function_Cached("DarkRooms") === 1)) && G.has("mitts"))) || ((((G.function_Cached("AccessFalls") === 1) && G.has("grip")) && G.has("mitts"))))) {
return R.r1(1);
} else if (((((((G.function_Cached("OverworldBlocks") === 1) && (((G.function_Cached("FallsFusion") === 2) || (G.function_Cached("FallsFusion") === 1)))) && (((G.function_Cached("DarkRooms") === 2) || (G.function_Cached("DarkRooms") === 1)))) && G.has("mitts"))) || ((((G.function_Cached("AccessFalls") === 2) && G.has("grip")) && G.has("mitts"))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_GoldenTektite = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4a"))))) && G.has("golden_enemy_on")) && (G.function_Cached("AccessFalls") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4a"))))) && G.has("golden_enemy_on")) && (G.function_Cached("AccessFalls") === 2)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_NorthDigSpot = function () {
if ((((G.function_Cached("AccessFalls") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessFalls") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_RockFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions61"))))) && (G.function_Cached("AccessFalls") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions61"))))) && (G.function_Cached("AccessFalls") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_WaterfallFusion_HP = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions13"))))) && (G.function_Cached("AccessFalls") === 1)) && G.has("flippers")))) {
return R.r1(1);
} else if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions13"))))) && (G.function_Cached("AccessFalls") === 2)) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_RupeeCave_Item = function () {
if (((G.function_Cached("AccessFalls") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessFalls") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_RupeeCave_Underwater = function () {
if ((((G.function_Cached("AccessFalls") === 1) && G.has("flippers")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessFalls") === 2) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_TopCave_BombWall_Chest = function () {
if ((((G.function_Cached("AccessFalls") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessFalls") === 2) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_TopCave_Chest = function () {
if (((G.function_Cached("AccessFalls") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessFalls") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Falls_Biggoron = function () {
if (((((G.function_Cached("AccessClouds") === 1) && (G.function_Cached("HasBiggoronShield") === 1)) && ((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0e")))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessClouds") === 1) || (G.function_Cached("AccessClouds") === 2))) && (G.function_Cached("HasBiggoronShield") === 1)) && ((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0e")))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/FallsLower.lua
(function () {
G.FallsLower_LonLonFusion_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions60"))))) && (G.function_Cached("AccessMinishWoods") === 1)) && G.has("cane")))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions60"))))) && (G.function_Cached("AccessMinishWoods") === 2)) && G.has("cane")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FallsLower_HP = function () {
if ((((G.function_Cached("AccessMinishWoods") === 1) && G.has("cane")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessMinishWoods") === 2) && G.has("cane")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FallsLower_WaterfallFusion_DojoNPC = function () {
if ((((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1d"))))) && (G.function_Cached("AccessMinishWoods") === 1)) && G.has("cane")) && G.has("flippers")) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1d"))))) && (G.function_Cached("AccessMinishWoods") === 2)) && G.has("cane")) && G.has("flippers")) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FallsLower_RockItem1 = function () {
if (((G.function_Cached("LowerFallsItems") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("LowerFallsItems") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("Falls_Entrance_HP") === 1))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.FallsLower_RockItem2 = function () {
if (((G.function_Cached("LowerFallsItems") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("LowerFallsItems") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("Falls_Entrance_HP") === 1))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.FallsLower_RockItem3 = function () {
if (((G.function_Cached("LowerFallsItems") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("LowerFallsItems") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("Falls_Entrance_HP") === 1))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.FallsLower_DigCave_LeftChest = function () {
if ((((((G.function_Cached("AccessMinishWoods") === 1) && G.has("cane")) && ((G.has("cape") || G.has("flippers")))) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessMinishWoods") === 2) && G.has("cane")) && ((G.has("cape") || G.has("flippers")))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.FallsLower_DigCave_RightChest = function () {
if ((((((G.function_Cached("AccessMinishWoods") === 1) && G.has("cane")) && ((G.has("cape") || G.has("flippers")))) && G.has("mitts")))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessMinishWoods") === 2) && G.has("cane")) && ((G.has("cape") || G.has("flippers")))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Hills.lua
(function () {
G.Hills_GoldenRope = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions55"))))) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Hills_Fusion_Chest = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions16"))))) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions16"))))) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_BeanstalkFusion_LeftChest = function () {
if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions2e"))))) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions2e"))))) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_BeanstalkFusion_HP = function () {
if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions2e"))))) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions2e"))))) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Hills_BeanstalkFusion_RightChest = function () {
if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions2e"))))) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions2e"))))) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Hills_BombCave_Chest = function () {
if ((((G.function_Cached("AccessEasternHills") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessEasternHills") === 2) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hills_FarmDigCave_Item = function () {
if ((((G.function_Cached("AccessMinishWoods") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessMinishWoods") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Hylia.lua
(function () {
G.Hylia_SunkenHP = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && G.has("flippers")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessLonLon") === 2) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_DogNPC = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && G.has("dogbottle")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessLonLon") === 2) && G.has("dogbottle")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_SmallIsland_HP = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && (G.function_Cached("LakeIslandHP") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessLonLon") === 1) || (G.function_Cached("AccessLonLon") === 2))) && (((G.function_Cached("LakeIslandHP") === 1) || (G.function_Cached("LakeIslandHP") === 2)))))) {
return R.r1(2);
} else if (((G.function_Cached("AccessLonLon") === 1))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Hylia_CapeCave_Chest = function () {
if (((G.function_Cached("AccessTreasureCave") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessTreasureCave") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_CapeCave_LonLonHP = function () {
if (((G.function_Cached("AccessTreasureCave") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessTreasureCave") === 2))) {
return R.r1(2);
} else if ((((G.function_Cached("AccessLonLon") === 2) || (G.function_Cached("AccessLonLon") === 1)))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Hylia_BeanstalkFusion_HP = function () {
if ((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions23"))))) && (G.function_Cached("AccessTreasureCave") === 1)) && (G.function_Cached("FusionsBlue") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions23"))))) && (G.function_Cached("AccessTreasureCave") === 2)) && (G.function_Cached("FusionsBlue") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_BeanstalkFusion_Chest = function () {
if ((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions23"))))) && (G.function_Cached("AccessTreasureCave") === 1)) && (G.function_Cached("FusionsBlue") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions23"))))) && (G.function_Cached("AccessTreasureCave") === 2)) && (G.function_Cached("FusionsBlue") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_MiddleIslandFusion_DigCaveChest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions34"))))) && ((((G.function_Cached("AccessLonLon") === 1) && G.has("mitts")) && (G.function_Cached("CapeExtension") === 1)))))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions34"))))) && ((((((G.function_Cached("AccessLonLon") === 2) || (G.function_Cached("AccessLonLon") === 1))) && G.has("mitts")) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2)))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_BottomHP = function () {
if (((G.function_Cached("LakeSouthHP") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("LakeSouthHP") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("LakeSouthHP") === 3))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Hylia_Dojo_HP = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("LakeShortcut") === 1)))))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessLonLon") === 2) || (G.function_Cached("AccessLonLon") === 1))) && (((((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2))) || (G.function_Cached("LakeShortcut") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_Dojo_NPC = function () {
if ((((((G.function_Cached("AccessLonLon") === 1) && G.has("10hearts")) && (G.function_Cached("HasSword") === 1)) && (((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("LakeShortcut") === 1)))))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessLonLon") === 2) || (G.function_Cached("AccessLonLon") === 1))) && G.has("10hearts")) && (G.function_Cached("HasSword") === 1)) && (((((G.function_Cached("CapeExtension") === 1) || (G.function_Cached("CapeExtension") === 2))) || (G.function_Cached("LakeShortcut") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_CrackFusion_LibrariNPC = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions12"))))) && (G.function_Cached("LakeWindCrest") === 1)) && ((G.has("flippers") || G.has("cape")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Hylia_NorthMinishHole_Chest = function () {
if (((((G.function_Cached("AccessSouthLake") === 1) && (((G.function_Cached("BonkedTrees") === 1) || (G.function_Cached("LakeMinish") === 1)))) && G.has("flippers")))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessSouthLake") === 2) || (G.function_Cached("AccessSouthLake") === 1))) && ((((G.function_Cached("BonkedTrees") === 1) || (G.function_Cached("LakeMinish") === 1)) || (G.function_Cached("LakeMinish") === 2)))) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_SouthMinishHole_Chest = function () {
if (((((G.function_Cached("AccessSouthLake") === 1) && (((G.function_Cached("BonkedTrees") === 1) || (G.function_Cached("LakeMinish") === 1)))) && G.has("flippers")))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessSouthLake") === 2) || (G.function_Cached("AccessSouthLake") === 1))) && ((((G.function_Cached("BonkedTrees") === 1) || (G.function_Cached("LakeMinish") === 1)) || (G.function_Cached("LakeMinish") === 2)))) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_CabinPathFusion_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions51"))))) && (G.function_Cached("AccessSouthLake") === 1)) && (((((G.function_Cached("BonkedTrees") === 1) && (G.function_Cached("CabinSwim") === 1))) || ((((G.function_Cached("LakeMinish") === 1) && G.has("flippers")) && (G.function_Cached("CabinSwim") === 1)))))))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions51"))))) && (((G.function_Cached("AccessSouthLake") === 1) || (G.function_Cached("AccessSouthLake") === 2)))) && (((((G.function_Cached("BonkedTrees") === 1) && (((G.function_Cached("CabinSwim") === 1) || (G.function_Cached("CabinSwim") === 2))))) || ((((((G.function_Cached("LakeMinish") === 1) || (G.function_Cached("LakeMinish") === 2))) && G.has("flippers")) && (((G.function_Cached("CabinSwim") === 1) || (G.function_Cached("CabinSwim") === 2)))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Hylia_MayorCabin_Item = function () {
if ((((G.function_Cached("AccessSouthLake") === 1) && (G.function_Cached("MayorCabin") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessSouthLake") === 1) || (G.function_Cached("AccessSouthLake") === 2))) && (((G.function_Cached("MayorCabin") === 1) || (G.function_Cached("MayorCabin") === 2)))))) {
return R.r1(2);
} else if (((((G.function_Cached("AccessSouthLake") === 1) || (G.function_Cached("AccessSouthLake") === 2))))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/LonLon.lua
(function () {
G.LonLon_RanchPot = function () {
if (((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("CanDestroyTrees") === 2) || (G.function_Cached("LakeWindCrest") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_PuddleFusion_BigChest = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1e"))))) && (G.function_Cached("AccessLonLon") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1e"))))) && (G.function_Cached("AccessLonLon") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_Cave_Chest = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessLonLon") === 2) && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_CaveSecret_Chest = function () {
if ((((((G.function_Cached("AccessLonLon") === 1) && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("LonLonSecret") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessLonLon") === 2) && ((((G.function_Cached("CanSplit2") === 1) || (G.function_Cached("CanSplit3") === 1)) || (G.function_Cached("CanSplit4") === 1)))) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("LonLonSecret") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_Path_FusionChest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions50"))))) && (G.function_Cached("AccessLonLon") === 1)) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions50"))))) && (G.function_Cached("AccessLonLon") === 2)) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_Path_HP = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessLonLon") === 2) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_DigSpot = function () {
if (((((G.function_Cached("AccessLonLon") === 1) && ((G.has("cane") || G.has("cape")))) && G.has("mitts")))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessLonLon") === 2) && ((G.has("cane") || G.has("cape")))) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_NorthMinishCrack_Chest = function () {
if ((((G.function_Cached("AccessLonLon") === 1) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessLonLon") === 2) && ((G.has("cane") || G.has("cape")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_GoronCaveFusion_SmallChest = function () {
if (G.has("fusionblue_vanilla")) {
G.GoronNumber = 0;
if ((G.has("fusions25"))) {
G.GoronNumber = (G.GoronNumber + 1);
}
if ((G.has("fusions26"))) {
G.GoronNumber = (G.GoronNumber + 1);
}
if ((G.has("fusions29"))) {
G.GoronNumber = (G.GoronNumber + 1);
}
if ((G.has("fusions2a"))) {
G.GoronNumber = (G.GoronNumber + 1);
}
if ((G.has("fusions2b"))) {
G.GoronNumber = (G.GoronNumber + 1);
}
if ((G.has("fusions2f"))) {
G.GoronNumber = (G.GoronNumber + 1);
}
} else if (G.has("fusionblue_complet")) {
G.GoronNumber = 6;
} else {
G.GoronNumber = 0;
}
if (((((G.GoronNumber >= 4) && (G.function_Cached("GoronCave") === 1)) && ((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))))) {
return R.r1(1);
} else if (((((G.GoronNumber >= 4) && (((G.function_Cached("GoronCave") === 1) || (G.function_Cached("GoronCave") === 2)))) && (((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("CanDestroyTrees") === 2)) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.LonLon_GoronCaveFusion_BigChest = function () {
if (G.has("fusionblue_vanilla")) {
let GoronNumber_1 = 0;
if ((G.has("fusions25"))) {
GoronNumber_1 = (GoronNumber_1 + 1);
}
if ((G.has("fusions26"))) {
GoronNumber_1 = (GoronNumber_1 + 1);
}
if ((G.has("fusions29"))) {
GoronNumber_1 = (GoronNumber_1 + 1);
}
if ((G.has("fusions2a"))) {
GoronNumber_1 = (GoronNumber_1 + 1);
}
if ((G.has("fusions2b"))) {
GoronNumber_1 = (GoronNumber_1 + 1);
}
if ((G.has("fusions2f"))) {
GoronNumber_1 = (GoronNumber_1 + 1);
}
} else if (G.has("fusionblue_complet")) {
G.GoronNumber = 6;
} else {
G.GoronNumber = 0;
}
if (((((G.GoronNumber >= 6) && (G.function_Cached("GoronCave") === 1)) && ((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))))) {
return R.r1(1);
} else if (((((G.GoronNumber >= 6) && (((G.function_Cached("GoronCave") === 1) || (G.function_Cached("GoronCave") === 2)))) && (((((G.function_Cached("CanDestroyTrees") === 1) || (G.function_Cached("CanDestroyTrees") === 2)) || (G.function_Cached("LakeWindCrest") === 1)) || (G.function_Cached("MinishWindCrest") === 1)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/MinishWoods.lua
(function () {
G.MinishWoods_GreatFairy_NPC = function () {
if ((((G.function_Cached("AccessMinishWoods") === 1) && G.has("cane")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessMinishWoods") === 2) && G.has("cane")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_GoldenOcto = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions56"))))) && (G.function_Cached("AccessNorthMinish") === 1)) && (G.function_Cached("HasGoldOctorokDamage") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions56"))))) && (((G.function_Cached("AccessNorthMinish") === 1) || (G.function_Cached("AccessNorthMinish") === 2)))) && (((G.function_Cached("HasGoldOctorokDamage") === 1) || (G.function_Cached("HasGoldOctorokDamage") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_WitchHut_Item = function () {
if (((G.function_Cached("AccessNorthMinish") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessNorthMinish") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WitchDiggingCave_Chest = function () {
if ((((G.function_Cached("AccessNorthMinish") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessNorthMinish") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_NorthFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions44"))))) && (G.function_Cached("AccessNorthMinish") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions44"))))) && (G.function_Cached("AccessNorthMinish") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_TopHP = function () {
if (((G.function_Cached("MinishNorthHP") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("MinishNorthHP") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("MinishNorthHP") === 3))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.MinishWoods_WestFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions47"))))) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions47"))))) && (G.function_Cached("AccessMinishWoods") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_LikeLikeDiggingCave_LeftChest = function () {
if (((((G.function_Cached("AccessMinishWoods") === 1) && G.has("mitts")) && (G.function_Cached("LikeLike") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2))) && G.has("mitts")) && (((G.function_Cached("LikeLike") === 1) || (G.function_Cached("LikeLike") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_LikeLikeDiggingCave_RightChest = function () {
if (((((G.function_Cached("AccessMinishWoods") === 1) && G.has("mitts")) && (G.function_Cached("LikeLike") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessMinishWoods") === 1) || (G.function_Cached("AccessMinishWoods") === 2))) && G.has("mitts")) && (((G.function_Cached("LikeLike") === 1) || (G.function_Cached("LikeLike") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_EastFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions46"))))) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions46"))))) && (G.function_Cached("AccessMinishWoods") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_SouthFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions39"))))) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions39"))))) && (G.function_Cached("AccessMinishWoods") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_BottomHP = function () {
if (((G.function_Cached("MinishSouthHP") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("MinishSouthHP") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_CrackFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4e"))))) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4e"))))) && (G.function_Cached("AccessMinishWoods") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_MinishPathFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions37"))))) && (G.function_Cached("AccessMinishWoods") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions37"))))) && (G.function_Cached("AccessMinishWoods") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishVillage_BarrelHouse_Item = function () {
if (((G.function_Cached("AccessMinishWoods") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessMinishWoods") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishVillage_HP = function () {
if (((G.function_Cached("AccessMinishWoods") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessMinishWoods") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_BombMinish_NPC1 = function () {
if (((G.function_Cached("AccessBelari") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessBelari") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_BombMinish_NPC2 = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1c"))))) && (G.function_Cached("AccessBelari") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions1c"))))) && (G.function_Cached("AccessBelari") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_PostVillageFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions38"))))) && (G.function_Cached("AccessBelari") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions38"))))) && (G.function_Cached("AccessBelari") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_FlipperHole_MiddleChest = function () {
if ((((G.function_Cached("AccessBelari") === 1) && G.has("flippers")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessBelari") === 2) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_FlipperHole_RightChest = function () {
if ((((G.function_Cached("AccessBelari") === 1) && G.has("flippers")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessBelari") === 2) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_FlipperHole_LeftChest = function () {
if ((((G.function_Cached("AccessBelari") === 1) && G.has("flippers")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessBelari") === 2) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.MinishWoods_FlipperHole_HP = function () {
if ((((G.function_Cached("AccessBelari") === 1) && G.has("flippers")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessBelari") === 2) && G.has("flippers")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/NorthField.lua
(function () {
G.NorthField_DigSpot = function () {
if ((G.has("mitts"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthField_HP = function () {
if ((((G.function_Cached("OverworldBlocks") === 1) || (G.function_Cached("CapeExtension") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("CapeExtension") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.NorthField_TreeFusion_TopLeftChest = function () {
if ((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions59"))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthField_TreeFusion_TopRightChest = function () {
if ((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions40"))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthField_TreeFusion_BottomLeftChest = function () {
if ((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4d"))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthField_TreeFusion_BottomRightChest = function () {
if ((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5a"))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthField_TreeFusion_CenterBigChest = function () {
if ((((G.has("fusiongreen_complet") || (((((G.has("fusiongreen_vanilla") && G.has("fusions59")) && G.has("fusions40")) && G.has("fusions5a")) && G.has("fusions4d"))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.NorthField_WaterfallFusion_DojoNPC = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions15"))))) && G.has("flippers")) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Ruins.lua
(function () {
G.Ruins_ButterflyFusion_Item = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions20"))))) && (G.function_Cached("AccessRuins") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions20"))))) && (G.function_Cached("AccessRuins") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_BombCave_Chest = function () {
if ((((G.function_Cached("AccessRuins") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessRuins") === 2) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_MinishHome_Chest = function () {
if (((G.function_Cached("AccessRuins") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessRuins") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_PillarsFusion_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions64"))))) && (G.function_Cached("AccessRuins") === 1)) && (G.function_Cached("RuinsArmos") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions64"))))) && (G.function_Cached("AccessRuins") === 2)) && (G.function_Cached("RuinsArmos") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_BeanStalkFusion_BigChest = function () {
if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions17"))))) && (G.function_Cached("AccessRuins") === 1)) && (G.function_Cached("RuinsArmos") === 1)) && (G.function_Cached("RuinsTektites") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions17"))))) && (((G.function_Cached("AccessRuins") === 1) || (G.function_Cached("AccessRuins") === 2)))) && (G.function_Cached("RuinsArmos") === 1)) && (((G.function_Cached("RuinsTektites") === 1) || (G.function_Cached("RuinsTektites") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_CrackFusion_Chest = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions41"))))) && (G.function_Cached("AccessRuins") === 1)) && (G.function_Cached("RuinsArmos") === 1)) && (G.function_Cached("RuinsTektites") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions41"))))) && (((G.function_Cached("AccessRuins") === 1) || (G.function_Cached("AccessRuins") === 2)))) && (G.function_Cached("RuinsArmos") === 1)) && (((G.function_Cached("RuinsTektites") === 1) || (G.function_Cached("RuinsTektites") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_MinishCave_HP = function () {
if (((((G.function_Cached("AccessRuins") === 1) && (G.function_Cached("RuinsArmos") === 1)) && (G.function_Cached("RuinsTektites") === 1)))) {
return R.r1(1);
} else if (((((((G.function_Cached("AccessRuins") === 1) || (G.function_Cached("AccessRuins") === 2))) && (G.function_Cached("RuinsArmos") === 1)) && (((G.function_Cached("RuinsTektites") === 1) || (G.function_Cached("RuinsTektites") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_ArmosKill_Chest = function () {
if ((((G.function_Cached("AccessRuins") === 1) && (G.function_Cached("HasDamageSource") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessRuins") === 1) || (G.function_Cached("AccessRuins") === 2))) && (((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_GoldenOcto = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions54"))))) && (G.function_Cached("AccessRuins") === 1)) && (G.function_Cached("HasGoldOctorokDamage") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions54"))))) && (((G.function_Cached("AccessRuins") === 1) || (G.function_Cached("AccessRuins") === 2)))) && (((G.function_Cached("HasGoldOctorokDamage") === 1) || (G.function_Cached("HasGoldOctorokDamage") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Ruins_NearFoWFusion_Chest = function () {
if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0a"))))) && (G.function_Cached("AccessRuins") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0a"))))) && (G.function_Cached("AccessRuins") === 2)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/SouthField.lua
(function () {
G.Smith_House_Chest = function () {
return R.r1(1);
};
G.Smith_Floor_Item1 = function () {
return R.r1(1);
};
G.Smith_Floor_Item2 = function () {
return R.r1(1);
};
G.SouthField_PuddleFusion_Item = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions58"))))) && (((((G.function_Cached("CanDestroyTrees") === 1) || G.has("cape")) || G.has("flippers")) || (G.function_Cached("AccessWestern") === 1)))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.SouthField_Fusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions53"))))) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions53"))))) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthField_TreeFusion_HP = function () {
if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions32"))))) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions32"))))) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.SouthField_MinishSize_WaterHole_HP = function () {
if ((((G.has("flippers") && (G.function_Cached("CanDestroyTrees") === 1)) && (G.function_Cached("BonkedTrees") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.SouthField_Tingle_NPC = function () {
if ((((G.has("cane") && G.has("trophy")) && (G.function_Cached("AccessEasternHills") === 1)))) {
return R.r1(1);
} else if ((((G.has("cane") && G.has("trophy")) && (G.function_Cached("AccessEasternHills") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Swamp.lua
(function () {
G.Swamp_ButterflyFusion_Item = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions10"))))) && (G.function_Cached("AccessSwamp") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_CenterCave_DarknutChest = function () {
if ((((G.function_Cached("AccessSwamp") === 1) && (G.function_Cached("SwampDarknut") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessSwamp") === 1) && (((G.function_Cached("SwampDarknut") === 1) || (G.function_Cached("SwampDarknut") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Swamp_CenterChest = function () {
if ((((G.function_Cached("AccessSwamp") === 1) && (G.function_Cached("HasBow") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_GoldenRope = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions49"))))) && (G.function_Cached("AccessSwamp") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_NearWaterfall_CaveHP = function () {
if (((((G.function_Cached("AccessSwamp") === 1) && (((G.function_Cached("SwampNorthShortcut") === 1) || (G.function_Cached("HasBow") === 1)))) && ((G.has("cape") || G.has("flippers")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_WaterfallFusion_DojoNPC = function () {
if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions0c"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.function_Cached("SwampNorthShortcut") === 1) || (G.function_Cached("HasBow") === 1)))) && G.has("flippers")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_NorthCave_Chest = function () {
if ((((G.function_Cached("AccessSwamp") === 1) && (((G.function_Cached("SwampNorthShortcut") === 1) || (G.function_Cached("HasBow") === 1)))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_DiggingCave_Chest = function () {
if ((((G.function_Cached("AccessSwamp") === 1) && G.has("mitts")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_Underwater = function () {
if ((((G.function_Cached("AccessSwamp") === 1) && G.has("flippers")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_SouthCave_Chest = function () {
if ((((G.function_Cached("AccessSwamp") === 1) && (((((G.has("flippers") || G.has("cape")) || (((G.function_Cached("HasBow") === 1) && G.has("boots")))) || (((G.function_Cached("SwampShortcut") === 1) && (G.function_Cached("SwampSouthShortcut") === 1)))) || (((G.function_Cached("SwampWindCrest") === 1) && (((G.function_Cached("HasBow") === 1) || (G.function_Cached("SwampSouthShortcut") === 1)))))))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_Dojo_HP = function () {
if ((((((G.function_Cached("AccessSwamp") === 1) && (((G.has("cape") || (G.function_Cached("HasBow") === 1)) || ((G.has("boots") && G.has("flippers"))))))) || (((G.function_Cached("SwampWindCrest") === 1) && G.has("boots")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_Dojo_NPC = function () {
if ((((((((G.function_Cached("AccessSwamp") === 1) && (((G.has("cape") || (G.function_Cached("HasBow") === 1)) || ((G.has("boots") && G.has("flippers")))))) && (G.function_Cached("GotScrolls") === 1)) && (G.function_Cached("HasSword") === 1))) || (((((G.function_Cached("SwampWindCrest") === 1) && G.has("boots")) && (G.function_Cached("GotScrolls") === 1)) && (G.function_Cached("HasSword") === 1)))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_MinishFusion_NorthCrack_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4b"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_Minish_Mulldozer_BigChest = function () {
if ((((((G.function_Cached("AccessSwamp") === 1) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))) && ((G.has("flippers") || G.has("gust")))) && (G.function_Cached("HasDamageSource") === 1)))) {
return R.r1(1);
} else if ((((((G.function_Cached("AccessSwamp") === 1) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))) && ((G.has("flippers") || G.has("gust")))) && (((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Swamp_MinishFusion_NorthWestCrack_Chest = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5b"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))) && ((G.has("flippers") || G.has("gust")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_MinishFusion_WestCrack_Chest = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions57"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_MinishFusion_VineCrack_Chest = function () {
if ((((((G.has("fusiongreen_complet") || (((G.has("fusiongreen_vanilla") && G.has("fusions3e")) && G.has("fusions57"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_MinishFusion_WaterHole_Chest = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions57"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))) && G.has("flippers")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_MinishFusion_WaterHole_HP = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions57"))))) && (G.function_Cached("AccessSwamp") === 1)) && (((G.has("boots") || G.has("cape")) || (G.function_Cached("HasBow") === 1)))) && G.has("flippers")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Swamp_Fusion = function () {
if (((((G.function_Cached("AccessSwamp") === 1) && ((G.has("boots") || G.has("cape")))) && (G.function_Cached("RuinsFusion") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessSwamp") === 1) && ((G.has("boots") || G.has("cape")))) && (G.function_Cached("RuinsFusion") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Town.lua
(function () {
G.Town_CafeLady_NPC = function () {
return R.r1(1);
};
G.Town_Shop_80Item = function () {
return R.r1(1);
};
G.Town_Shop_300Item = function () {
if ((G.has("wallet"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Shop_600Item = function () {
if ((G.has("wallet3"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Shop_Extra600Item = function () {
if (((G.has("shopbag_extra_on") && G.has("wallet3")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Shop_BehindCounterItem = function () {
if (((G.function_Cached("ShopBack") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("ShopBack") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Shop_AtticChest = function () {
if (((G.function_Cached("TownDog") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Bakery_AtticChest = function () {
if (((G.function_Cached("TownDog") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Inn_BackdoorHP = function () {
if (((G.function_Cached("TownDog") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Inn_LedgeChest = function () {
if (((G.function_Cached("InnLedge") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Inn_Pot = function () {
return R.r1(1);
};
G.Town_Well_RightChest = function () {
return R.r1(1);
};
G.Town_GoronShop_Set1_Item_Right = function () {
if (((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions33")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set1_Item_Center = function () {
if (((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set1_Item_Right") === 1)))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set1_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set1_Item_Left = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set1_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set1_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set2_Item_Right = function () {
if (((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set1_Item_Left") === 1)))) {
return R.r1(1);
} else if (((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set1_Item_Left") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set2_Item_Center = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set2_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set2_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set2_Item_Left = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set2_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set2_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set3_Item_Right = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set2_Item_Left") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else if (((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set2_Item_Left") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set3_Item_Center = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set3_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set3_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set3_Item_Left = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set3_Item_Center") === 1)) && G.has("wallet2")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set3_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set4_Item_Right = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set3_Item_Left") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else if (((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set3_Item_Left") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set4_Item_Center = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set4_Item_Right") === 1)) && G.has("wallet2")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set4_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set4_Item_Left = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set4_Item_Center") === 1)) && G.has("wallet2")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set4_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set5_Item_Right = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set4_Item_Left") === 1)) && G.has("wallet2")))) {
return R.r1(1);
} else if (((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set4_Item_Left") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set5_Item_Center = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set5_Item_Right") === 1)) && G.has("wallet2")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set5_Item_Right") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_GoronShop_Set5_Item_Left = function () {
if ((((G.has("goron_eu") && (G.function_Cached("Town_GoronShop_Set5_Item_Center") === 1)) && G.has("wallet3")))) {
return R.r1(1);
} else if ((((G.has("goron_jp") && (G.function_Cached("Town_GoronShop_Set5_Item_Center") === 1)) && G.has("wallet")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Dojo_NPC1 = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Dojo_NPC2 = function () {
if (((G.function_Cached("HasWhiteSword") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Dojo_NPC3 = function () {
if ((((G.function_Cached("HasSword") === 1) && G.has("boots")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Dojo_NPC4 = function () {
if ((((G.function_Cached("HasSword") === 1) && G.has("cape")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Well_TopChest = function () {
if ((G.has("bombs"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_School_Roof_Chest = function () {
if ((G.has("cane"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_School_PathFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions36"))))) && G.has("cane")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_School_Path_Chest = function () {
if (((G.has("cane") && (G.function_Cached("CanSplit4") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_School_Path_HP = function () {
if (((G.function_Cached("SchoolHP") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("SchoolHP") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("SchoolHP") === 3))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Town_Digging = function () {
if ((G.has("mitts"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Well_LeftChest = function () {
if ((((G.function_Cached("WellPillar") === 1) || G.has("mitts")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Bell_HP = function () {
if ((G.has("cape"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_WaterfallFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions42"))))) && G.has("flippers")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Carlov_NPC = function () {
if (((G.function_Cached("TownDog") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Well_BottomChest = function () {
if (((((G.function_Cached("WellPillar") === 1) || G.has("flippers")) || G.has("cape")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Cuccos_NPC = function () {
if (((G.has("cape") || G.has("flippers")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Jullieta_Item = function () {
if (((G.function_Cached("Julietta") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Simulation_Chest = function () {
if (((G.function_Cached("HasSword") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_ShoeShop_NPC = function () {
if ((G.has("mushroom"))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_MusicHouse = function () {
if (((G.function_Cached("MusicHouse") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_MusicHouse_HP = function () {
if (((G.function_Cached("MusicHouseHP") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("MusicHouseHP") === 2))) {
return R.r1(2);
} else if (((G.function_Cached("MusicHouseHP") === 3))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Town_Well_PillarChest = function () {
if (((G.function_Cached("WellPillar") === 1))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_DrLeft_AtticItem = function () {
if ((((G.function_Cached("DrLeft") === 1) && (G.function_Cached("TownDog") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("DrLeft") === 2) && (G.function_Cached("TownDog") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Fountain_BigChest = function () {
if (((G.function_Cached("TownMulldozers") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("TownMulldozers") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_Fountain_SmallChest = function () {
if ((((G.function_Cached("Fountain") === 1) && ((G.has("flippers") || G.has("cape")))))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_Fountain_HP = function () {
if ((((G.function_Cached("Fountain") === 1) && (G.function_Cached("FountainHP") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("Fountain") === 1) && (G.function_Cached("FountainHP") === 2)))) {
return R.r1(2);
} else if (((G.function_Cached("Fountain") === 1))) {
return R.r1(3);
} else {
return R.r1(0);
}
};
G.Town_Library_YellowMinish_NPC = function () {
if (((((G.function_Cached("Library") === 1) && G.has("cane")) && G.has("book3")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_UnderLibrary_FrozenChest = function () {
if ((((((G.function_Cached("Library") === 1) && G.has("flippers")) && G.has("cane")) && G.has("lamp")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Town_UnderLibrary_BigChest = function () {
if (((((((G.function_Cached("Library") === 1) && G.has("cane")) && (G.function_Cached("HasDamageSource") === 1)) && ((G.has("flippers") || (((G.has("book3") && G.has("grip")) && ((G.has("gust") || G.has("cape"))))))))))) {
return R.r1(1);
} else if (((((((G.function_Cached("Library") === 1) && G.has("cane")) && (((G.function_Cached("HasDamageSource") === 1) || (G.function_Cached("HasDamageSource") === 2)))) && ((G.has("flippers") || (((G.has("book3") && G.has("grip")) && ((G.has("gust") || G.has("cape"))))))))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Town_UnderLibrary_Underwater = function () {
if (((((G.function_Cached("Library") === 1) && G.has("flippers")) && G.has("cane")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Trilby.lua
(function () {
G.Trilby_MiddleFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5e"))))) && (G.function_Cached("AccessTrilby") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5e"))))) && (G.function_Cached("AccessTrilby") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_TopFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions52"))))) && (G.function_Cached("AccessTrilby") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions52"))))) && (G.function_Cached("AccessTrilby") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_DigCave_LeftChest = function () {
if ((((G.function_Cached("AccessTrilby") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessTrilby") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_DigCave_RightChest = function () {
if ((((G.function_Cached("AccessTrilby") === 1) && G.has("mitts")))) {
return R.r1(1);
} else if ((((G.function_Cached("AccessTrilby") === 2) && G.has("mitts")))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_DigCave_WaterFusion_Chest = function () {
if (((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions22"))))) && (G.function_Cached("AccessTrilby") === 1)) && G.has("mitts")) && ((G.has("cape") || G.has("flippers")))))) {
return R.r1(1);
} else if (((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions22"))))) && (G.function_Cached("AccessTrilby") === 2)) && G.has("mitts")) && ((G.has("cape") || G.has("flippers")))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_Scrub_NPC = function () {
if (((((G.function_Cached("AccessTrilby") === 1) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("Scrubs") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessTrilby") === 2) && (G.function_Cached("BombWalls") === 1)) && (G.function_Cached("Scrubs") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Trilby_BombCave_Chest = function () {
if ((((G.function_Cached("AccessWestern") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.Trilby_PuddleFusion_Item = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3f"))))) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/Valley.lua
(function () {
G.Valley_PreValleyFusion_Chest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5f"))))) && (G.function_Cached("AccessValley") === 1)))) {
return R.r1(1);
} else if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5f"))))) && (G.function_Cached("AccessValley") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_GreatFairy_NPC = function () {
if ((((G.function_Cached("AccessValley") === 1) && (G.function_Cached("BombWalls") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2))) && (G.function_Cached("BombWalls") === 1))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_LostWoods_Chest = function () {
if ((((G.function_Cached("AccessValley") === 1) && (G.function_Cached("DarkRooms") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_Dampe_NPC = function () {
if ((((G.function_Cached("AccessValley") === 1) && (G.function_Cached("DarkRooms") === 1)))) {
return R.r1(1);
} else if (((((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_GraveyardButterflyFusion_Item = function () {
if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions19"))))) && (G.function_Cached("AccessValley") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions19"))))) && (((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_GraveyardLeftFusion_Chest = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5c"))))) && (G.function_Cached("AccessValley") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5c"))))) && (((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_GraveyardLeftGrave_HP = function () {
if ((((((G.function_Cached("AccessValley") === 1) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("Graveyard") === 1)) && (G.function_Cached("LeftGraveHP") === 1)))) {
return R.r1(1);
} else if ((((((((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("Graveyard") === 1)) && (((G.function_Cached("LeftGraveHP") === 1) || (G.function_Cached("LeftGraveHP") === 2)))))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_GraveyardRightFusion_Chest = function () {
if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5d"))))) && (G.function_Cached("AccessValley") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions5d"))))) && (((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.Valley_GraveyardRightGraveFusion_Chest = function () {
if (((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions30"))))) && (G.function_Cached("AccessValley") === 1)) && (G.function_Cached("DarkRooms") === 1)) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(1);
} else if (((((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions30"))))) && (((G.function_Cached("AccessValley") === 1) || (G.function_Cached("AccessValley") === 2)))) && (((G.function_Cached("DarkRooms") === 1) || (G.function_Cached("DarkRooms") === 2)))) && (G.function_Cached("Graveyard") === 1)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/WesternWoods.lua
(function () {
G.WesternWoods_FusionChest = function () {
if (((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3a"))))) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_TreeFusion_HP = function () {
if (((((G.has("fusionred_complet") || ((G.has("fusionred_vanilla") && G.has("fusions11"))))) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_TopDig = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions48"))))) && (G.function_Cached("AccessWestern") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_PercyFusion_Moblin = function () {
if ((((G.function_Cached("AccessWestern") === 1) && (G.function_Cached("Percy") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_PercyFusion_Percy = function () {
if ((((G.function_Cached("AccessWestern") === 1) && (G.function_Cached("Percy") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_BottomDig = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions4c"))))) && (G.function_Cached("AccessWestern") === 1)) && G.has("mitts")))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_GoldenOcto = function () {
if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3d"))))) && (G.function_Cached("AccessWestern") === 1)) && (G.function_Cached("HasSword") === 1)))) {
return R.r1(1);
} else if ((((((G.has("fusiongreen_complet") || ((G.has("fusiongreen_vanilla") && G.has("fusions3d"))))) && (G.function_Cached("AccessWestern") === 1)) && (G.function_Cached("HasSword") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WesternWoods_BeanstalkFusion_Chest = function () {
if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions24"))))) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
G.WesternWoods_BeanstalkFusion_Item = function () {
if (((((G.has("fusionblue_complet") || ((G.has("fusionblue_vanilla") && G.has("fusions24"))))) && (G.function_Cached("AccessWestern") === 1)))) {
return R.r1(1);
} else {
return R.r1(0);
}
};
})();
// scripts/logic/overworld/WindTribe.lua
(function () {
G.WindTribe_1F_Chest = function () {
if ((((G.function_Cached("StrangerFusion") === 1) || (G.function_Cached("AccessWindTribe") === 1)))) {
return R.r1(1);
} else if (((G.function_Cached("AccessWindTribe") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WindTribe_2F_Chest = function () {
if (((((G.function_Cached("StrangerFusion") === 1) || (G.function_Cached("AccessWindTribe") === 1))))) {
return R.r1(1);
} else if (((G.function_Cached("AccessWindTribe") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WindTribe_2F_Gregal_NPC1 = function () {
if ((((G.function_Cached("Gregal") === 1) && (((G.function_Cached("StrangerFusion") === 1) || (G.function_Cached("AccessWindTribe") === 1)))))) {
return R.r1(1);
} else if ((((G.function_Cached("Gregal") === 1) && (G.function_Cached("AccessWindTribe") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WindTribe_2F_Gregal_NPC2 = function () {
if ((((G.function_Cached("Gregal") === 1) && (G.function_Cached("AccessWindTribe") === 1)))) {
return R.r1(1);
} else if ((((G.function_Cached("Gregal") === 1) && (G.function_Cached("AccessWindTribe") === 2)))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WindTribe_3F_Chest = function () {
if (((G.function_Cached("AccessWindTribe") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessWindTribe") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
G.WindTribe_4F_Chest = function () {
if (((G.function_Cached("AccessWindTribe") === 1))) {
return R.r1(1);
} else if (((G.function_Cached("AccessWindTribe") === 2))) {
return R.r1(2);
} else {
return R.r1(0);
}
};
})();
// pop/scripts/locations/Castle.lua
(function () {
G.Json_Castle_Moat_LeftChest = function () {
if ((G.function_Cached("Castle_Moat_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_Moat_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_Moat_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_Moat_RightChest = function () {
if ((G.function_Cached("Castle_Moat_RightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_Moat_RightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_Moat_RightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_Dojo_Grimblade = function () {
if ((G.function_Cached("Castle_Dojo_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_Dojo_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_Dojo_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_Dojo_HeartPiece = function () {
if ((G.function_Cached("Castle_Dojo_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_Dojo_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_Dojo_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_RopeGolden_Kill = function () {
if ((G.function_Cached("Castle_GoldenRope") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_GoldenRope") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_GoldenRope") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_RightFountain_DryFountain = function () {
if ((G.function_Cached("Castle_RightFountainFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_RightFountainFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_RightFountainFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_RightFountain_MinishHole = function () {
if ((G.function_Cached("Castle_RightFountainFusion_MinishHoleChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_RightFountainFusion_MinishHoleChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_RightFountainFusion_MinishHoleChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_LeftFountain_MinishHole = function () {
if ((G.function_Cached("Castle_LeftFountainFusion_MinishHoleChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_LeftFountainFusion_MinishHoleChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_LeftFountainFusion_MinishHoleChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Clouds.lua
(function () {
G.Json_Clouds_CentralFusion_Fusion = function () {
if ((G.function_Cached("Clouds_Fusion_Center") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fusion_Center") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fusion_Center") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_BottomLeftChest_Chest = function () {
if ((G.function_Cached("Clouds_South_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_TopRightFusion_Fusion = function () {
if ((G.function_Cached("Clouds_Fusion_TopRight") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fusion_TopRight") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fusion_TopRight") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WindTribe_WindTribeHouse_1FChests = function () {
if ((G.function_Cached("WindTribe_1F_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WindTribe_1F_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WindTribe_1F_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WindTribe_WindTribeHouse_2FChest = function () {
if ((G.function_Cached("WindTribe_2F_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WindTribe_2F_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WindTribe_2F_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WindTribe_WindTribeHouse_2FSaveGregal = function () {
if ((G.function_Cached("WindTribe_2F_Gregal_NPC1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WindTribe_2F_Gregal_NPC1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WindTribe_2F_Gregal_NPC1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WindTribe_WindTribeHouse_2FGregalGift = function () {
if ((G.function_Cached("WindTribe_2F_Gregal_NPC2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WindTribe_2F_Gregal_NPC2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WindTribe_2F_Gregal_NPC2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WindTribe_WindTribeHouse_3FChests = function () {
if ((G.function_Cached("WindTribe_3F_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WindTribe_3F_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WindTribe_3F_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WindTribe_WindTribeHouse_4FChests = function () {
if ((G.function_Cached("WindTribe_4F_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WindTribe_4F_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WindTribe_4F_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_BottomRightChest_Chest = function () {
if ((G.function_Cached("Clouds_South_RightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_RightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_RightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_BottomLeftFusion_Fusion = function () {
if ((G.function_Cached("Clouds_Fusion_BottomLeft") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fusion_BottomLeft") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fusion_BottomLeft") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_BottomRightFusion_Fusion = function () {
if ((G.function_Cached("Clouds_Fusion_BottomRight") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fusion_BottomRight") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fusion_BottomRight") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_CenterLeft_Chest = function () {
if ((G.function_Cached("Clouds_South_MiddleChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_MiddleChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_MiddleChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_CenterRight_Chest = function () {
if ((G.function_Cached("Clouds_South_RightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_RightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_RightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_KillPiranhasNorth_Kill = function () {
if ((G.function_Cached("Clouds_North_Kill") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_North_Kill") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_North_Kill") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_KillPiranhasSouth_Kill = function () {
if ((G.function_Cached("Clouds_South_Kill") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_Kill") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_Kill") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_RightChest_Chest = function () {
if ((G.function_Cached("Clouds_FreeChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_FreeChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_FreeChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_TopLeftFusion_Fusion = function () {
if ((G.function_Cached("Clouds_Fusion_TopLeft") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fusion_TopLeft") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fusion_TopLeft") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_TopLeftSouthChest_Chest = function () {
if ((G.function_Cached("Clouds_NorthWest_BottomChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_NorthWest_BottomChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_NorthWest_BottomChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_TopRightDiggingSpot_Digging = function () {
if ((G.function_Cached("Clouds_NorthEast_DigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_NorthEast_DigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_NorthEast_DigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_BottomLeftDiggingSpot_Digging = function () {
if ((G.function_Cached("Clouds_South_DigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_DigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_DigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_CenterDiggingSpot_Digging = function () {
if ((G.function_Cached("Clouds_South_MiddleDigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_MiddleDigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_MiddleDigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_SouthDiggingSpot_Digging = function () {
if ((G.function_Cached("Clouds_South_RightDigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_South_RightDigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_South_RightDigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_SoutheastNorthDiggingSpot_Digging = function () {
if ((G.function_Cached("Clouds_SouthEast_TopDigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_SouthEast_TopDigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_SouthEast_TopDigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_SoutheastSouthDiggingSpot_Digging = function () {
if ((G.function_Cached("Clouds_SouthEast_BottomDigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_SouthEast_BottomDigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_SouthEast_BottomDigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_TopLeftNorthChests_Chests = function () {
if ((G.function_Cached("Clouds_NorthWest_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_NorthWest_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_NorthWest_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_TopLeftNorthChests_Digging = function () {
if ((G.function_Cached("Clouds_NorthWest_DigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_NorthWest_DigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_NorthWest_DigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Crenel.lua
(function () {
G.Json_Crenel_Mines_Melari = function () {
if ((G.function_Cached("Crenel_Melari_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Melari_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Melari_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Digging = function () {
if ((G.function_Cached("Crenel_Melari_Mining") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Melari_Mining") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Melari_Mining") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Chest = function () {
if ((G.function_Cached("Crenel_MinesPathFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_MinesPathFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_MinesPathFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_GreatFairy_Item = function () {
if ((G.function_Cached("Crenel_GreatFairy_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_GreatFairy_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_GreatFairy_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Beanstalk_HeartPiece = function () {
if ((G.function_Cached("Crenel_BeanstalkFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_BeanstalkFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_BeanstalkFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Beanstalk_Rupees = function () {
if ((G.function_Cached("Crenel_BeanstalkFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_BeanstalkFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_BeanstalkFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_WallChest_Chest = function () {
if ((G.function_Cached("Crenel_ClimbFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_ClimbFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_ClimbFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_MiddleCrenelTektiteGolden_Kill = function () {
if ((G.function_Cached("Crenel_VineTop_GoldenTektite") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_VineTop_GoldenTektite") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_VineTop_GoldenTektite") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_TopTektiteGolden_Kill = function () {
if ((G.function_Cached("Crenel_BelowCoF_GoldenTektite") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_BelowCoF_GoldenTektite") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_BelowCoF_GoldenTektite") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_RainyMinishPathChest_Chest = function () {
if ((G.function_Cached("Crenel_RainPathFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_RainPathFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_RainPathFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_BridgeCave_chest = function () {
if ((G.function_Cached("Crenel_BridgeCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_BridgeCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_BridgeCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_BusinessScrub_Scrub = function () {
if ((G.function_Cached("Crenel_Scrub_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Scrub_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Scrub_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Fairy_HeartPiece = function () {
if ((G.function_Cached("Crenel_FairyCave_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_FairyCave_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_FairyCave_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Dojo_Chests = function () {
if ((G.function_Cached("Crenel_Dojo_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Dojo_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Dojo_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Dojo_HeartPiece = function () {
if ((G.function_Cached("Crenel_Dojo_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Dojo_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Dojo_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Dojo_Grayblade = function () {
if ((G.function_Cached("Crenel_Dojo_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Dojo_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Dojo_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_MinesCave_chest = function () {
if ((G.function_Cached("Crenel_UpperBlock_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_UpperBlock_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_UpperBlock_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_DiggingCave_Heartpiece = function () {
if ((G.function_Cached("Crenel_DigCave_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_DigCave_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_DigCave_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/CrenelBase.lua
(function () {
G.Json_CrenelBase_WaterPathChest_Chest = function () {
if ((G.function_Cached("CrenelBase_GreenWaterFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_GreenWaterFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_GreenWaterFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_Chest_Chest = function () {
if ((G.function_Cached("CrenelBase_WestFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_WestFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_WestFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_MinishCrack_Chest = function () {
if ((G.function_Cached("CrenelBase_MinishCrack_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_MinishCrack_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_MinishCrack_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_HeartPieceCave_Chests = function () {
if ((G.function_Cached("CrenelBase_WaterCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_WaterCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_WaterCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_HeartPieceCave_HeartPiece = function () {
if ((G.function_Cached("CrenelBase_WaterCave_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_WaterCave_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_WaterCave_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_VineRupee_Rupee = function () {
if ((G.function_Cached("CrenelBase_EntranceVine") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_EntranceVine") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_EntranceVine") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_MinishHole_Chest = function () {
if ((G.function_Cached("CrenelBase_MinishVineHole_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_MinishVineHole_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_MinishVineHole_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_Fairy_Rupees = function () {
if ((G.function_Cached("CrenelBase_FairyCave_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_FairyCave_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_FairyCave_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/CaveOfFlame.lua
(function () {
G.Json_Dungeon_CaveOfFlame_SpinyBeetleFight = function () {
if ((G.function_Cached("CoF_1F_SpikeBeetle_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_1F_SpikeBeetle_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_1F_SpikeBeetle_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_Rupees = function () {
if ((G.function_Cached("CoF_1F_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_1F_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_1F_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_BigChestRoom = function () {
if ((G.function_Cached("CoF_B1_HazyRoom_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B1_HazyRoom_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B1_HazyRoom_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_FirstRollobiteRoom = function () {
if ((G.function_Cached("CoF_B1_Rollobite_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B1_Rollobite_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B1_Rollobite_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_BombableWallHeartPiece = function () {
if ((G.function_Cached("CoF_B1_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B1_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B1_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_SpinyChuFight = function () {
if ((G.function_Cached("CoF_B1_SpikeyChus_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B1_SpikeyChus_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B1_SpikeyChus_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_SpinyChuPillarChest = function () {
if ((G.function_Cached("CoF_B1_SpikeyChus_PillarChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B1_SpikeyChus_PillarChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B1_SpikeyChus_PillarChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_PreLavaBasementRoom = function () {
if ((G.function_Cached("CoF_B2_PreLava_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B2_PreLava_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B2_PreLava_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_BladeChest = function () {
if ((G.function_Cached("CoF_B2_LavaRoom_BladeChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B2_LavaRoom_BladeChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B2_LavaRoom_BladeChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_LavaBasement = function () {
if ((G.function_Cached("CoF_B2_LavaRoom_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B2_LavaRoom_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B2_LavaRoom_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_LavaBasementBigChest = function () {
if ((G.function_Cached("CoF_B2_LavaRoom_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_B2_LavaRoom_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_B2_LavaRoom_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_CaveOfFlame_Gleerok = function () {
if ((G.function_Cached("CoF_BossItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CoF_BossItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CoF_BossItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/Crypt.lua
(function () {
G.Json_Dungeon_Crypt_Gibdos = function () {
if ((G.function_Cached("Crypt_Gibdo_LeftItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crypt_Gibdo_LeftItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crypt_Gibdo_LeftItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Crypt_OtherGibdos = function () {
if ((G.function_Cached("Crypt_Gibdo_RightItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crypt_Gibdo_RightItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crypt_Gibdo_RightItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Crypt_LeftPath = function () {
if ((G.function_Cached("Crypt_LeftItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crypt_LeftItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crypt_LeftItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Crypt_RightPath = function () {
if ((G.function_Cached("Crypt_RightItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crypt_RightItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crypt_RightItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Crypt_KingGustaf = function () {
if ((G.function_Cached("Crypt_Prize") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crypt_Prize") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crypt_Prize") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/DHC.lua
(function () {
G.Json_Dungeon_DHC_Win = function () {
if ((G.function_Cached("DHC_Win") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_Win") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_PedestalTwoElements = function () {
if ((G.function_Cached("Sanctuary_Pedestal_Item1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Sanctuary_Pedestal_Item1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Sanctuary_Pedestal_Item1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_PedestalThreeElements = function () {
if ((G.function_Cached("Sanctuary_Pedestal_Item2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Sanctuary_Pedestal_Item2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Sanctuary_Pedestal_Item2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_PedestalFourElements = function () {
if ((G.function_Cached("Sanctuary_Pedestal_Item3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Sanctuary_Pedestal_Item3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Sanctuary_Pedestal_Item3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_BladeChest = function () {
if ((G.function_Cached("DHC_1F_Blade_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_1F_Blade_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_1F_Blade_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_PlatformChest = function () {
if ((G.function_Cached("DHC_B1_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_B1_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_B1_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_StoneKing = function () {
if ((G.function_Cached("DHC_B2_King") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_B2_King") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_B2_King") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_PostThroneBigChest = function () {
if ((G.function_Cached("DHC_1F_Throne_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_1F_Throne_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_1F_Throne_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_NortheastTower = function () {
if ((G.function_Cached("DHC_3F_NorthEast_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_3F_NorthEast_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_3F_NorthEast_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_SoutheastTower = function () {
if ((G.function_Cached("DHC_3F_SouthEast_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_3F_SouthEast_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_3F_SouthEast_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_SouthwestTower = function () {
if ((G.function_Cached("DHC_3F_SouthWest_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_3F_SouthWest_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_3F_SouthWest_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_NorthwestTower = function () {
if ((G.function_Cached("DHC_3F_NorthWest_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_3F_NorthWest_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_3F_NorthWest_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_BigBlockChest = function () {
if ((G.function_Cached("DHC_2F_BlueWarp_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("DHC_2F_BlueWarp_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("DHC_2F_BlueWarp_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_DHC_Vaati = function () {
if ((G.function_Cached("BeatVaati") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("BeatVaati") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("BeatVaati") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/Deepwood.lua
(function () {
G.Json_Dungeon_Deepwood_SlugRoom = function () {
if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_UpstairsChest = function () {
if ((G.function_Cached("Deepwood_2F_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_2F_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_2F_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_BarrelRoomNorthwest = function () {
if ((G.function_Cached("Deepwood_1F_BarrelRoom_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_BarrelRoom_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_BarrelRoom_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_WestSideBigChest = function () {
if ((G.function_Cached("Deepwood_1F_West_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_West_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_West_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_TwoStatueRoom = function () {
if ((G.function_Cached("Deepwood_1F_West_StatuePuzzle_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_West_StatuePuzzle_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_West_StatuePuzzle_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_MulldozerKey = function () {
if ((G.function_Cached("Deepwood_1F_East_MulldozerFight_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_East_MulldozerFight_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_East_MulldozerFight_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_TwoLampChest = function () {
if ((G.function_Cached("Deepwood_1F_NorthEast_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_NorthEast_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_NorthEast_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_BasementSwitchRoomBigChest = function () {
if ((G.function_Cached("Deepwood_B1_SwitchRoom_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_B1_SwitchRoom_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_B1_SwitchRoom_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_BasementSwitchChest = function () {
if ((G.function_Cached("Deepwood_B1_SwitchRoom_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_B1_SwitchRoom_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_B1_SwitchRoom_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_BlueWarpHeartPiece = function () {
if ((G.function_Cached("Deepwood_1F_BlueWarp_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_BlueWarp_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_BlueWarp_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_PuffstoolRoom = function () {
if ((G.function_Cached("Deepwood_1F_BlueWarp_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_BlueWarp_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_BlueWarp_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_MadderpillarChest = function () {
if ((G.function_Cached("Deepwood_1F_Madderpillar_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_Madderpillar_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_Madderpillar_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_MadderpillarHeartPiece = function () {
if ((G.function_Cached("Deepwood_1F_Madderpillar_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_Madderpillar_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_Madderpillar_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_BasementBigChest = function () {
if ((G.function_Cached("Deepwood_B1_West_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_B1_West_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_B1_West_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Deepwood_GreenChu = function () {
if ((G.function_Cached("Deepwood_BossItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_BossItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_BossItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/Droplet.lua
(function () {
G.Json_Dungeon_Droplet_FirstIceBlock = function () {
if ((G.function_Cached("Droplets_Entrance_B2_EastIceblock") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_Entrance_B2_EastIceblock") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_Entrance_B2_EastIceblock") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_LockedIceBlock = function () {
if ((G.function_Cached("Droplets_Entrance_B2_WestIceblock") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_Entrance_B2_WestIceblock") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_Entrance_B2_WestIceblock") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_PostMadderpillarChest = function () {
if ((G.function_Cached("Droplets_LeftPath_B2_IceMadderpillar_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_IceMadderpillar_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_IceMadderpillar_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_UnderwaterPot = function () {
if ((G.function_Cached("Droplets_LeftPath_B2_Underwater_Pot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_Underwater_Pot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_Underwater_Pot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_OverhangChest = function () {
if ((G.function_Cached("Droplets_LeftPath_B1_Waterfall_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B1_Waterfall_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B1_Waterfall_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_LeftPathRupees = function () {
if ((G.function_Cached("Droplets_LeftPath_B1_UnderpassItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B1_UnderpassItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B1_UnderpassItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_RightPathRupees = function () {
if ((G.function_Cached("Droplets_RightPath_B2_UnderpassItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_UnderpassItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_UnderpassItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_RightPathRupees1_2_5 = function () {
if ((G.function_Cached("Droplets_RightPath_B2_UnderpassItem1_2_5") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_UnderpassItem1_2_5") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_UnderpassItem1_2_5") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_UpperWaterRupees = function () {
if ((G.function_Cached("Droplets_LeftPath_B1_Waterfall_Underwater") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B1_Waterfall_Underwater") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B1_Waterfall_Underwater") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_LowerWaterRupees = function () {
if ((G.function_Cached("Droplets_LeftPath_B2_Waterfall_Underwater") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_Waterfall_Underwater") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_Waterfall_Underwater") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_IcePuzzleFreeChest = function () {
if ((G.function_Cached("Droplets_LeftPath_B2_IcePlain_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_IcePlain_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_IcePlain_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_IcePuzzleFrozenChest = function () {
if ((G.function_Cached("Droplets_LeftPath_B2_IcePlain_FrozenChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_IcePlain_FrozenChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_IcePlain_FrozenChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_PostIcePuzzleFrozenChest = function () {
if ((G.function_Cached("Droplets_LeftPath_B2_LilypadCorner_FrozenChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_LilypadCorner_FrozenChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_LeftPath_B2_LilypadCorner_FrozenChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_RightPathIceWalkwayChests = function () {
if ((G.function_Cached("Droplets_RightPath_B1_1stChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B1_1stChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B1_1stChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_RightPathIceWalkwayPot = function () {
if ((G.function_Cached("Droplets_RightPath_B1_Pot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B1_Pot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B1_Pot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_BasementFrozenChest = function () {
if ((G.function_Cached("Droplets_RightPath_B3_FrozenChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B3_FrozenChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B3_FrozenChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_BlueChu = function () {
if ((G.function_Cached("Droplets_RightPath_B1_BluChu_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B1_BluChu_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B1_BluChu_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_PostBlueChuFrozenChest = function () {
if ((G.function_Cached("Droplets_RightPath_B2_FrozenChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_FrozenChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_FrozenChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_DarkMazeBottomChest = function () {
if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_BottomChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_BottomChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_BottomChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplets_DarkMazeTopRightChest = function () {
if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_TopRightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_TopRightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_TopRightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplets_DarkMazeTopLeftChest = function () {
if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_TopLeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_TopLeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_DarkMaze_TopLeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_DarkMazeBombWall = function () {
if ((G.function_Cached("Droplets_RightPath_B2_Mulldozers_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_Mulldozers_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_RightPath_B2_Mulldozers_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Droplet_Octo = function () {
if ((G.function_Cached("Droplets_BossItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Droplets_BossItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Droplets_BossItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/Fortress.lua
(function () {
G.Json_Dungeon_Fortress_EntranceFarLeft = function () {
if ((G.function_Cached("Fortress_Entrance_1F_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_WizzrobeFight = function () {
if ((G.function_Cached("Fortress_Entrance_1F_LeftWizrobeChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_LeftWizrobeChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_LeftWizrobeChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_EntranceLargeRupee = function () {
if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_EntranceLargeRupee = function () {
if ((G.function_Cached("Fortress_Entrance_1F_RightItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_RightItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_RightItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_LeftSideMittsChests = function () {
if ((G.function_Cached("Fortress_Left_2F_DigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Left_2F_DigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Left_2F_DigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_LeftSideRupees = function () {
if ((G.function_Cached("Fortress_Left_2F_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Left_2F_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Left_2F_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_LeftSideRupees5 = function () {
if ((G.function_Cached("Fortress_Left_2F_Item5") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Left_2F_Item5") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Left_2F_Item5") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_Eyegores = function () {
if ((G.function_Cached("Fortress_Left_3F_Eyegore_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Left_3F_Eyegore_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Left_3F_Eyegore_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_LeftSideKeyDrop = function () {
if ((G.function_Cached("Fortress_Left_3F_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Left_3F_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Left_3F_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_RightSideTwoLeverRoom = function () {
if ((G.function_Cached("Fortress_Right_2F_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Right_2F_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Right_2F_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_RightSideMittsChests = function () {
if ((G.function_Cached("Fortress_Right_2F_DigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Right_2F_DigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Right_2F_DigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_RightSideKeyDrop = function () {
if ((G.function_Cached("Fortress_Right_3F_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Right_3F_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Right_3F_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_RightSideHeartPiece = function () {
if ((G.function_Cached("Fortress_Entrance_1F_RightHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_RightHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Entrance_1F_RightHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_PedestalChest = function () {
if ((G.function_Cached("Fortress_Middle_2F_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Middle_2F_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Middle_2F_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_CenterPathSwitch = function () {
if ((G.function_Cached("Fortress_Middle_2F_StatueChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Middle_2F_StatueChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Middle_2F_StatueChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_BombableWallBigChest = function () {
if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Deepwood_1F_SlugTorches_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_BombableWallBigChest = function () {
if ((G.function_Cached("Fortress_BackLeft_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackLeft_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackLeft_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_BombableWallSmallChest = function () {
if ((G.function_Cached("Fortress_BackLeft_SmallChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackLeft_SmallChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackLeft_SmallChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_ClonePuzzleKeyDrop = function () {
if ((G.function_Cached("Fortress_BackRight_Statue_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackRight_Statue_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackRight_Statue_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_MinishDirtRoomKeyDrop = function () {
if ((G.function_Cached("Fortress_BackRight_Minish_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackRight_Minish_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackRight_Minish_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_RightSideMoldormTopPot = function () {
if ((G.function_Cached("Fortress_BackRight_DigRoom_TopPot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackRight_DigRoom_TopPot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackRight_DigRoom_TopPot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_RightSideMoldormBottomPot = function () {
if ((G.function_Cached("Fortress_BackRight_DigRoom_BottomPot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackRight_DigRoom_BottomPot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackRight_DigRoom_BottomPot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_SkullRoomChest = function () {
if ((G.function_Cached("Fortress_BackRight_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BackRight_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BackRight_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_Mazaal = function () {
if ((G.function_Cached("Fortress_BossItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_BossItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_BossItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Fortress_FOWReward = function () {
if ((G.function_Cached("Fortress_Prize") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Fortress_Prize") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Fortress_Prize") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Dungeons/Palace.lua
(function () {
G.Json_Dungeon_Palace_FirebarGrate = function () {
if ((G.function_Cached("Palace_1stHalf_1F_GrateChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_1F_GrateChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_1F_GrateChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_WizzrobePlatformFight = function () {
if ((G.function_Cached("Palace_1stHalf_1F_Wizrobe_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_1F_Wizrobe_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_1F_Wizrobe_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_PotPuzzleKey = function () {
if ((G.function_Cached("Palace_1stHalf_3F_PotPuzzle_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_3F_PotPuzzle_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_3F_PotPuzzle_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_Rupees = function () {
if ((G.function_Cached("Palace_1stHalf_2F_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_2F_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_2F_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_MoblinArcherChest = function () {
if ((G.function_Cached("Palace_1stHalf_4F_BowMoblins_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_4F_BowMoblins_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_4F_BowMoblins_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_FlailSoldiers = function () {
if ((G.function_Cached("Palace_1stHalf_5F_BallAndChainSoldiers_ItemDrop") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_5F_BallAndChainSoldiers_ItemDrop") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_5F_BallAndChainSoldiers_ItemDrop") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_SparkChest = function () {
if ((G.function_Cached("Palace_1stHalf_5F_FanLoop_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_5F_FanLoop_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_5F_FanLoop_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_PreBigKeyDoorBigChest = function () {
if ((G.function_Cached("Palace_1stHalf_5F_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_1stHalf_5F_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_1stHalf_5F_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_RollerChest = function () {
if ((G.function_Cached("Palace_2ndHalf_2F_ManyRollers_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_2F_ManyRollers_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_2F_ManyRollers_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_DarkRoomBig = function () {
if ((G.function_Cached("Palace_2ndHalf_1F_DarkRoom_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_1F_DarkRoom_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_1F_DarkRoom_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_DarkRoomSmall = function () {
if ((G.function_Cached("Palace_2ndHalf_1F_DarkRoom_SmallChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_1F_DarkRoom_SmallChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_1F_DarkRoom_SmallChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_FireWizzrobeFight = function () {
if ((G.function_Cached("Palace_2ndHalf_3F_FireWizrobes_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_3F_FireWizrobes_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_3F_FireWizrobes_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_TwinWizzrobeFight = function () {
if ((G.function_Cached("Palace_2ndHalf_2F_TwinWizrobes_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_2F_TwinWizrobes_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_2F_TwinWizrobes_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_HeartPiece = function () {
if ((G.function_Cached("Palace_2ndHalf_4F_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_4F_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_4F_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_SwitchChest = function () {
if ((G.function_Cached("Palace_2ndHalf_4F_SwitchHit_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_4F_SwitchHit_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_4F_SwitchHit_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_BombarossaMaze = function () {
if ((G.function_Cached("Palace_2ndHalf_5F_Bombarossa_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_5F_Bombarossa_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_5F_Bombarossa_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_BlockMazeRoom = function () {
if ((G.function_Cached("Palace_2ndHalf_4F_BlockMaze_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_4F_BlockMaze_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_4F_BlockMaze_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_BlockMazeDetour = function () {
if ((G.function_Cached("Palace_2ndHalf_5F_RightSide_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_2ndHalf_5F_RightSide_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_2ndHalf_5F_RightSide_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Dungeon_Palace_Gyorg = function () {
if ((G.function_Cached("Palace_BossItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Palace_BossItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Palace_BossItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Falls.lua
(function () {
G.Json_Falls_UpperCave_BombWallChest = function () {
if ((G.function_Cached("Falls_TopCave_BombWall_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_TopCave_BombWall_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_TopCave_BombWall_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_UpperCave_FreestandingChest = function () {
if ((G.function_Cached("Falls_TopCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_TopCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_TopCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_UpperCave_DownstairsRupees = function () {
if ((G.function_Cached("Falls_RupeeCave_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_RupeeCave_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_RupeeCave_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_UpperCave_UnderwaterRupees = function () {
if ((G.function_Cached("Falls_RupeeCave_Underwater") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_RupeeCave_Underwater") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_RupeeCave_Underwater") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_SouthDiggingSpot_Digging = function () {
if ((G.function_Cached("Falls_SouthDigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_SouthDigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_SouthDigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_UpperRocks_Digging = function () {
if ((G.function_Cached("Falls_NorthDigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_NorthDigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_NorthDigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_UpperRocks_Chest = function () {
if ((G.function_Cached("Falls_RockFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_RockFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_RockFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_UpperWaterfall_HeartPiece = function () {
if ((G.function_Cached("Falls_WaterfallFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_WaterfallFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_WaterfallFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_FusionDiggingCave_HeartPiece = function () {
if ((G.function_Cached("Falls_WaterDigCaveFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_WaterDigCaveFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_WaterDigCaveFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_FusionDiggingCave_Chest = function () {
if ((G.function_Cached("Falls_WaterDigCaveFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_WaterDigCaveFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_WaterDigCaveFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_TektiteGolden_Kill = function () {
if ((G.function_Cached("Falls_GoldenTektite") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_GoldenTektite") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_GoldenTektite") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_HeartPiece_HeartPiece = function () {
if ((G.function_Cached("Falls_Entrance_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_Entrance_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_Entrance_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_SourceFlowCave_Fusion = function () {
if ((G.function_Cached("FallsFusion") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("FallsFusion") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("FallsFusion") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_SourceFlowCave_FirstChest = function () {
if ((G.function_Cached("Falls_1stCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_1stCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_1stCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_SourceFlowCave_SecondChest = function () {
if ((G.function_Cached("Falls_Cliff_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_Cliff_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_Cliff_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Falls_Biggoron_MirrorShield = function () {
if ((G.function_Cached("Falls_Biggoron") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Falls_Biggoron") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Falls_Biggoron") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/FallsLower.lua
(function () {
G.Json_FallsLower_Rupees_Rupee = function () {
if ((G.function_Cached("FallsLower_RockItem1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("FallsLower_RockItem1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("FallsLower_RockItem1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_FallsLower_MittsCave_Chest = function () {
if ((G.function_Cached("FallsLower_DigCave_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("FallsLower_DigCave_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("FallsLower_DigCave_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_FallsLower_HeartPiece_HeartPiece = function () {
if ((G.function_Cached("FallsLower_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("FallsLower_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("FallsLower_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_FallsLower_DojoWaterfall_Splitblade = function () {
if ((G.function_Cached("FallsLower_WaterfallFusion_DojoNPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("FallsLower_WaterfallFusion_DojoNPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("FallsLower_WaterfallFusion_DojoNPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_FallsLower_RanchChest_Chest = function () {
if ((G.function_Cached("FallsLower_LonLonFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("FallsLower_LonLonFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("FallsLower_LonLonFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Fusion.lua
(function () {
G.Json_Castle_Dojo_Fuser = function () {
if ((G.function_Cached("Castle_Dojo_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_Dojo_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_Dojo_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Castle_MinishCrack_Fuser = function () {
if ((G.function_Cached("Castle_MinishCrack_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Castle_MinishCrack_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Castle_MinishCrack_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser1 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser2 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser3 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser4 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser4") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser4") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser4") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser5 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser5") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser5") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser5") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser6 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser6") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser6") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser6") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_WindTribeHouse_Fuser7 = function () {
if ((G.function_Cached("Clouds_WindTribeHouse_Fuser7") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser7") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_WindTribeHouse_Fuser7") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_Fuser_Fuser1 = function () {
if ((G.function_Cached("Clouds_Fuser_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fuser_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fuser_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Clouds_Fuser_Fuser2 = function () {
if ((G.function_Cached("Clouds_Fuser_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Clouds_Fuser_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Clouds_Fuser_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Fuser1 = function () {
if ((G.function_Cached("Crenel_Mines_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Fuser2 = function () {
if ((G.function_Cached("Crenel_Mines_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Fuser3 = function () {
if ((G.function_Cached("Crenel_Mines_Fuser3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Fuser4 = function () {
if ((G.function_Cached("Crenel_Mines_Fuser4") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser4") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser4") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Mines_Fuser5 = function () {
if ((G.function_Cached("Crenel_Mines_Fuser5") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser5") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Mines_Fuser5") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_DiggingCave_Fuser = function () {
if ((G.function_Cached("Crenel_DiggingCave_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_DiggingCave_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_DiggingCave_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Crenel_Dojo_Fuser = function () {
if ((G.function_Cached("Crenel_Dojo_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Crenel_Dojo_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Crenel_Dojo_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_CrenelBase_MinishCrack_Fuser = function () {
if ((G.function_Cached("CrenelBase_MinishCrack_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("CrenelBase_MinishCrack_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("CrenelBase_MinishCrack_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_MittsCave_Fuser = function () {
if ((G.function_Cached("Hills_MittsCave_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_MittsCave_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_MittsCave_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_MinishHouse_Fuser = function () {
if ((G.function_Cached("Hills_MinishHouse_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_MinishHouse_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_MinishHouse_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_Farmer_Fuser1 = function () {
if ((G.function_Cached("Hills_Farmer_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_Farmer_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_Farmer_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_Farmer_Fuser2 = function () {
if ((G.function_Cached("Hills_Farmer_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_Farmer_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_Farmer_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Dojo_Fuser = function () {
if ((G.function_Cached("Hylia_Dojo_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_Dojo_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_Dojo_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_TreasureCave_Fuser = function () {
if ((G.function_Cached("Hylia_TreasureCave_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_TreasureCave_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_TreasureCave_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Fifi_Fuser = function () {
if ((G.function_Cached("Hylia_Fifi_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_Fifi_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_Fifi_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Librari_Fuser = function () {
if ((G.function_Cached("Hylia_Librari_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_Librari_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_Librari_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_MinishHouseWindCrest_Fuser = function () {
if ((G.function_Cached("Hylia_MinishHouseWindCrest_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_MinishHouseWindCrest_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_MinishHouseWindCrest_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_DavidJr_Fuser1 = function () {
if ((G.function_Cached("Hylia_DavidJr_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_DavidJr_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_DavidJr_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_DavidJr_Fuser2 = function () {
if ((G.function_Cached("Hylia_DavidJr_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_DavidJr_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_DavidJr_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_MinishCrack_Fuser = function () {
if ((G.function_Cached("Hylia_MinishCrack_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_MinishCrack_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_MinishCrack_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_GoronQuest_Fuser1 = function () {
if ((G.function_Cached("LonLon_GoronQuest_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_GoronQuest_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_GoronQuest_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_GoronQuest_Fuser2 = function () {
if ((G.function_Cached("LonLon_GoronQuest_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_GoronQuest_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_GoronQuest_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_Ankle_Fuser = function () {
if ((G.function_Cached("LonLon_Ankle_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_Ankle_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_Ankle_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MittCave_Fuser = function () {
if ((G.function_Cached("MinishWoods_MittCave_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MittCave_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MittCave_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Fuser1 = function () {
if ((G.function_Cached("MinishWoods_MinishVillage_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Fuser2 = function () {
if ((G.function_Cached("MinishWoods_MinishVillage_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Fuser3 = function () {
if ((G.function_Cached("MinishWoods_MinishVillage_Fuser3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_Belari_Fuser = function () {
if ((G.function_Cached("MinishWoods_Belari_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_Belari_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_Belari_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_Scrub_Fuser1 = function () {
if ((G.function_Cached("MinishWoods_Scrub_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_Scrub_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_Scrub_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_Scrub_Fuser2 = function () {
if ((G.function_Cached("MinishWoods_Scrub_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_Scrub_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_Scrub_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_MinishCrack_Fuser = function () {
if ((G.function_Cached("NorthField_MinishCrack_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_MinishCrack_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_MinishCrack_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_MinishHole_Fuser = function () {
if ((G.function_Cached("Ruins_MinishHole_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_MinishHole_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_MinishHole_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_Tingle_Fuser1 = function () {
if ((G.function_Cached("SouthHyruleField_Tingle_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthHyruleField_Tingle_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthHyruleField_Tingle_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_Tingle_Fuser2 = function () {
if ((G.function_Cached("SouthHyruleField_Tingle_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthHyruleField_Tingle_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthHyruleField_Tingle_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_SmithsHouse_Fuser1 = function () {
if ((G.function_Cached("SouthHyruleField_SmithsHouse_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthHyruleField_SmithsHouse_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthHyruleField_SmithsHouse_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_SmithsHouse_Fuser2 = function () {
if ((G.function_Cached("SouthHyruleField_SmithsHouse_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthHyruleField_SmithsHouse_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthHyruleField_SmithsHouse_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthField_MinishHouse_Fuser = function () {
if ((G.function_Cached("SouthField_MinishHouse_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthField_MinishHouse_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthField_MinishHouse_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_BusinessScrub_Fuser = function () {
if ((G.function_Cached("Swamp_BusinessScrub_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_BusinessScrub_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_BusinessScrub_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Inn_Fuser1 = function () {
if ((G.function_Cached("Town_Inn_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Inn_Fuser2 = function () {
if ((G.function_Cached("Town_Inn_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Inn_Fuser3 = function () {
if ((G.function_Cached("Town_Inn_Fuser3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_Fuser3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_Fuser3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Inn_Fuser4 = function () {
if ((G.function_Cached("Town_Inn_Fuser4") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_Fuser4") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_Fuser4") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_School_Fuser = function () {
if ((G.function_Cached("Town_School_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_School_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_School_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Library_Fuser1 = function () {
if ((G.function_Cached("Town_Library_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Library_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Library_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Library_Fuser2 = function () {
if ((G.function_Cached("Town_Library_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Library_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Library_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Cafe_Fuser1 = function () {
if ((G.function_Cached("Town_Cafe_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Cafe_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Cafe_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Cafe_Fuser2 = function () {
if ((G.function_Cached("Town_Cafe_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Cafe_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Cafe_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_NearPostOffice_Fuser = function () {
if ((G.function_Cached("Town_NearPostOffice_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_NearPostOffice_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_NearPostOffice_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Stranger_Fuser = function () {
if ((G.function_Cached("Town_Stranger_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Stranger_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Stranger_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Mayor_Fuser = function () {
if ((G.function_Cached("Town_Mayor_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Mayor_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Mayor_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Postman_Fuser = function () {
if ((G.function_Cached("Town_Postman_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Postman_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Postman_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_TreeHouse_Fuser = function () {
if ((G.function_Cached("Trilby_TreeHouse_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_TreeHouse_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_TreeHouse_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_Knuckle_Fuser = function () {
if ((G.function_Cached("Trilby_Knuckle_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_Knuckle_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_Knuckle_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_MittsCave_Fuser = function () {
if ((G.function_Cached("Trilby_MittsCave_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_MittsCave_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_MittsCave_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_MinishHouse_Fuser = function () {
if ((G.function_Cached("Trilby_MinishHouse_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_MinishHouse_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_MinishHouse_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_Dampe_Fuser1 = function () {
if ((G.function_Cached("Valley_Dampe_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_Dampe_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_Dampe_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_Dampe_Fuser2 = function () {
if ((G.function_Cached("Valley_Dampe_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_Dampe_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_Dampe_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_NortheastGrave_Fuser1 = function () {
if ((G.function_Cached("Valley_NortheastGrave_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_NortheastGrave_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_NortheastGrave_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_NortheastGrave_Fuser2 = function () {
if ((G.function_Cached("Valley_NortheastGrave_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_NortheastGrave_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_NortheastGrave_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_Spekter_Fuser1 = function () {
if ((G.function_Cached("Valley_Spekter_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_Spekter_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_Spekter_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_Spekter_Fuser2 = function () {
if ((G.function_Cached("Valley_Spekter_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_Spekter_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_Spekter_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_MinishHouse_Fuser = function () {
if ((G.function_Cached("WesternWoods_MinishHouse_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_MinishHouse_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_MinishHouse_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Fuser4 = function () {
if ((G.function_Cached("MinishWoods_MinishVillage_Fuser4") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser4") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser4") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Fuser5 = function () {
if ((G.function_Cached("MinishWoods_MinishVillage_Fuser5") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser5") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser5") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Fuser6 = function () {
if ((G.function_Cached("MinishWoods_MinishVillage_Fuser6") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser6") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishVillage_Fuser6") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Library_Fuser3 = function () {
if ((G.function_Cached("Town_Library_Fuser3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Library_Fuser3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Library_Fuser3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Library_Fuser4 = function () {
if ((G.function_Cached("Town_Library_Fuser4") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Library_Fuser4") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Library_Fuser4") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Library_Fuser5 = function () {
if ((G.function_Cached("Town_Library_Fuser5") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Library_Fuser5") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Library_Fuser5") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_MinishHouse_Fuser1 = function () {
if ((G.function_Cached("Town_MinishHouse_Fuser1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_MinishHouse_Fuser1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_MinishHouse_Fuser1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_MinishHouse_Fuser2 = function () {
if ((G.function_Cached("Town_MinishHouse_Fuser2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_MinishHouse_Fuser2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_MinishHouse_Fuser2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_MinishHouse_Fuser3 = function () {
if ((G.function_Cached("Town_MinishHouse_Fuser3") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_MinishHouse_Fuser3") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_MinishHouse_Fuser3") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/General.lua
(function () {
G.Json_General_FusionsSharedRedV_Fuser = function () {
if ((G.function_Cached("General_FusionsSharedRedV_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("General_FusionsSharedRedV_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("General_FusionsSharedRedV_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_General_FusionsSharedBlueS_Fuser = function () {
if ((G.function_Cached("General_FusionsSharedBlueS_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("General_FusionsSharedBlueS_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("General_FusionsSharedBlueS_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_General_FusionsSharedGreenC_Fuser = function () {
if ((G.function_Cached("General_FusionsSharedGreenC_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("General_FusionsSharedGreenC_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("General_FusionsSharedGreenC_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_General_FusionsSharedGreenG_Fuser = function () {
if ((G.function_Cached("General_FusionsSharedGreenG_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("General_FusionsSharedGreenG_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("General_FusionsSharedGreenG_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_General_FusionsSharedGreenP_Fuser = function () {
if ((G.function_Cached("General_FusionsSharedGreenP_Fuser") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("General_FusionsSharedGreenP_Fuser") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("General_FusionsSharedGreenP_Fuser") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Hills.lua
(function () {
G.Json_Hills_Beanstalk_Chests = function () {
if ((G.function_Cached("Hills_BeanstalkFusion_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_BeanstalkFusion_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_BeanstalkFusion_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_Beanstalk_HeartPiece = function () {
if ((G.function_Cached("Hills_BeanstalkFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_BeanstalkFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_BeanstalkFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_Farm_Chest = function () {
if ((G.function_Cached("Hills_Fusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_Fusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_Fusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_RopeGolden_Kill = function () {
if ((G.function_Cached("Hills_GoldenRope") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_GoldenRope") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_GoldenRope") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_BombWall_Chest = function () {
if ((G.function_Cached("Hills_BombCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_BombCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_BombCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hills_MittsCave_Rupee = function () {
if ((G.function_Cached("Hills_FarmDigCave_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hills_FarmDigCave_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hills_FarmDigCave_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Hylia.lua
(function () {
G.Json_Hylia_Dojo_Waveblade = function () {
if ((G.function_Cached("Hylia_Dojo_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_Dojo_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_Dojo_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Dojo_HeartPiece = function () {
if ((G.function_Cached("Hylia_Dojo_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_Dojo_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_Dojo_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_PondHeartPiece_Chest = function () {
if ((G.function_Cached("Hylia_SunkenHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_SunkenHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_SunkenHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_NorthMinishHole_Chest = function () {
if ((G.function_Cached("Hylia_NorthMinishHole_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_NorthMinishHole_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_NorthMinishHole_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_TreasureCave_Chest = function () {
if ((G.function_Cached("Hylia_CapeCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_CapeCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_CapeCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_TreasureCave_BeanstalkChest = function () {
if ((G.function_Cached("Hylia_BeanstalkFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_BeanstalkFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_BeanstalkFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_TreasureCave_BeanstalkHeartPiece = function () {
if ((G.function_Cached("Hylia_BeanstalkFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_BeanstalkFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_BeanstalkFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_MinishWoods_NorthMinishHole_Chest = function () {
if ((G.function_Cached("Hylia_SouthMinishHole_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_SouthMinishHole_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_SouthMinishHole_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_LonLon_NorthHeartPiece_HeartPiece = function () {
if ((G.function_Cached("Hylia_CapeCave_LonLonHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_CapeCave_LonLonHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_CapeCave_LonLonHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_LakeCabin_Item = function () {
if ((G.function_Cached("Hylia_MayorCabin_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_MayorCabin_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_MayorCabin_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_LakeCabin_Chest = function () {
if ((G.function_Cached("Hylia_CabinPathFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_CabinPathFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_CabinPathFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Southern_HeartPiece = function () {
if ((G.function_Cached("Hylia_BottomHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_BottomHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_BottomHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_CapeHeartPiece_HeartPiece = function () {
if ((G.function_Cached("Hylia_SmallIsland_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_SmallIsland_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_SmallIsland_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Fifi_Item = function () {
if ((G.function_Cached("Hylia_DogNPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_DogNPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_DogNPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_MiddleIslandCave_Chest = function () {
if ((G.function_Cached("Hylia_MiddleIslandFusion_DigCaveChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_MiddleIslandFusion_DigCaveChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_MiddleIslandFusion_DigCaveChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Hylia_Librari_Item = function () {
if ((G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Hylia_CrackFusion_LibrariNPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/LonLon.lua
(function () {
G.Json_LonLon_DiggingSpot_Digging = function () {
if ((G.function_Cached("LonLon_DigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_DigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_DigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_MalonPot_Pot = function () {
if ((G.function_Cached("LonLon_RanchPot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_RanchPot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_RanchPot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_MinishCrack_Chest = function () {
if ((G.function_Cached("LonLon_NorthMinishCrack_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_NorthMinishCrack_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_NorthMinishCrack_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_Cave_Chest = function () {
if ((G.function_Cached("LonLon_Cave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_Cave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_Cave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_Cave_HiddenChest = function () {
if ((G.function_Cached("LonLon_CaveSecret_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_CaveSecret_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_CaveSecret_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_BonktheTree_HeartPiece = function () {
if ((G.function_Cached("LonLon_Path_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_Path_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_Path_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_BonktheTree_Chest = function () {
if ((G.function_Cached("LonLon_Path_FusionChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_Path_FusionChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_Path_FusionChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_DriedUpPond_BigChest = function () {
if ((G.function_Cached("LonLon_PuddleFusion_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_PuddleFusion_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_PuddleFusion_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_GoronQuest_Chest = function () {
if ((G.function_Cached("LonLon_GoronCaveFusion_SmallChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_GoronCaveFusion_SmallChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_GoronCaveFusion_SmallChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_LonLon_GoronQuest_BigChest = function () {
if ((G.function_Cached("LonLon_GoronCaveFusion_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("LonLon_GoronCaveFusion_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("LonLon_GoronCaveFusion_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/MinishWoods.lua
(function () {
G.Json_MinishWoods_SyrupsHut_Item = function () {
if ((G.function_Cached("MinishWoods_WitchHut_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_WitchHut_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_WitchHut_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_ShrineHeartPiece_HeartPiece = function () {
if ((G.function_Cached("MinishWoods_BottomHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_BottomHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_BottomHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_NorthernHeartPiece_HeartPiece = function () {
if ((G.function_Cached("MinishWoods_TopHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_TopHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_TopHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MittCave_Digging = function () {
if ((G.function_Cached("WitchDiggingCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WitchDiggingCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WitchDiggingCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_GreatFairy_Gift = function () {
if ((G.function_Cached("MinishWoods_GreatFairy_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_GreatFairy_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_GreatFairy_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Barrel = function () {
if ((G.function_Cached("MinishVillage_BarrelHouse_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishVillage_BarrelHouse_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishVillage_BarrelHouse_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_HeartPiece = function () {
if ((G.function_Cached("MinishVillage_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishVillage_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishVillage_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishVillage_Chest = function () {
if ((G.function_Cached("MinishWoods_MinishPathFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_MinishPathFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_MinishPathFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishFlippersCave_LeftChest = function () {
if ((G.function_Cached("MinishWoods_FlipperHole_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishFlippersCave_LeftHeartPiece = function () {
if ((G.function_Cached("MinishWoods_FlipperHole_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishFlippersCave_MiddleChest = function () {
if ((G.function_Cached("MinishWoods_FlipperHole_MiddleChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_MiddleChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_MiddleChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_MinishFlippersCave_RightChest = function () {
if ((G.function_Cached("MinishWoods_FlipperHole_RightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_RightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_FlipperHole_RightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_LikeLikeCave_Chests = function () {
if ((G.function_Cached("MinishWoods_LikeLikeDiggingCave_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_LikeLikeDiggingCave_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_LikeLikeDiggingCave_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_Belari_Gift1stItem = function () {
if ((G.function_Cached("MinishWoods_BombMinish_NPC1") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_BombMinish_NPC1") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_BombMinish_NPC1") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_Belari_Gift2ndItem = function () {
if ((G.function_Cached("MinishWoods_BombMinish_NPC2") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_BombMinish_NPC2") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_BombMinish_NPC2") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_PreMinishVillage_MinishHole_Chest = function () {
if ((G.function_Cached("MinishWoods_CrackFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_CrackFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_CrackFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_PreStumpChest_Chest = function () {
if ((G.function_Cached("MinishWoods_EastFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_EastFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_EastFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_PreShrineChest_Chest = function () {
if ((G.function_Cached("MinishWoods_SouthFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_SouthFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_SouthFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_PostMinishVillage_Chest = function () {
if ((G.function_Cached("MinishWoods_PostVillageFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_PostVillageFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_PostVillageFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_GoldenOcto_Kill = function () {
if ((G.function_Cached("MinishWoods_GoldenOcto") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_GoldenOcto") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_GoldenOcto") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_Entrance_Chest = function () {
if ((G.function_Cached("MinishWoods_WestFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_WestFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_WestFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_MinishWoods_CrossthePond_Chest = function () {
if ((G.function_Cached("MinishWoods_NorthFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("MinishWoods_NorthFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("MinishWoods_NorthFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/NorthField.lua
(function () {
G.Json_NorthField_DiggingSpot_Digging = function () {
if ((G.function_Cached("NorthField_DigSpot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_DigSpot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_DigSpot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_Cave_HeartPiece = function () {
if ((G.function_Cached("NorthField_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_DojoWaterfall_Greatblade = function () {
if ((G.function_Cached("NorthField_WaterfallFusion_DojoNPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_WaterfallFusion_DojoNPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_WaterfallFusion_DojoNPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_TopRightTree_Chest = function () {
if ((G.function_Cached("NorthField_TreeFusion_TopRightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_TreeFusion_TopRightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_TreeFusion_TopRightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_TopLeftTree_Chest = function () {
if ((G.function_Cached("NorthField_TreeFusion_TopLeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_TreeFusion_TopLeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_TreeFusion_TopLeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_BottomRightTree_Chest = function () {
if ((G.function_Cached("NorthField_TreeFusion_BottomRightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_TreeFusion_BottomRightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_TreeFusion_BottomRightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_BottomLeftTree_Chest = function () {
if ((G.function_Cached("NorthField_TreeFusion_BottomLeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_TreeFusion_BottomLeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_TreeFusion_BottomLeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_NorthField_TingleChest_BigChest = function () {
if ((G.function_Cached("NorthField_TreeFusion_CenterBigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("NorthField_TreeFusion_CenterBigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("NorthField_TreeFusion_CenterBigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Ruins.lua
(function () {
G.Json_Ruins_MinishWallHole_HeartPiece = function () {
if ((G.function_Cached("Ruins_MinishCave_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_MinishCave_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_MinishCave_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_MinishHole_Chest = function () {
if ((G.function_Cached("Ruins_MinishHome_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_MinishHome_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_MinishHome_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_BombableWall_Chest = function () {
if ((G.function_Cached("Ruins_BombCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_BombCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_BombCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_ArmosKill_Chest = function () {
if ((G.function_Cached("Ruins_ArmosKill_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_ArmosKill_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_ArmosKill_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_PreFOW_Chest = function () {
if ((G.function_Cached("Ruins_NearFoWFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_NearFoWFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_NearFoWFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_4Pillars_Chest = function () {
if ((G.function_Cached("Ruins_PillarsFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_PillarsFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_PillarsFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_OctoGolden_Kill = function () {
if ((G.function_Cached("Ruins_GoldenOcto") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_GoldenOcto") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_GoldenOcto") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_MinishCrack_Chest = function () {
if ((G.function_Cached("Ruins_CrackFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_CrackFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_CrackFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_JoyButterfly_Butterfly = function () {
if ((G.function_Cached("Ruins_ButterflyFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_ButterflyFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_ButterflyFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Ruins_Beanstalk_BigChest = function () {
if ((G.function_Cached("Ruins_BeanStalkFusion_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Ruins_BeanStalkFusion_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Ruins_BeanStalkFusion_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/SouthHyruleField.lua
(function () {
G.Json_SouthHyruleField_Tingle_Gift = function () {
if (((G.function_Cached("SouthField_Tingle_NPC") === 1))) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthField_Tingle_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthField_Tingle_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_SmithsHouse_Chests = function () {
if ((((G.function_Cached("Smith_House_Chest") === 1) || (G.function_Cached("Smith_Floor_Item1") === 1)) || (G.function_Cached("Smith_Floor_Item2") === 1))) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((((G.function_Cached("Smith_House_Chest") === 2) || (G.function_Cached("Smith_Floor_Item1") === 2)) || (G.function_Cached("Smith_Floor_Item2") === 2))) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((((G.function_Cached("Smith_House_Chest") === 3) || (G.function_Cached("Smith_Floor_Item1") === 3)) || (G.function_Cached("Smith_Floor_Item2") === 3))) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_MinishFlippersHole_HeartPiece = function () {
if ((G.function_Cached("SouthField_MinishSize_WaterHole_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthField_MinishSize_WaterHole_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthField_MinishSize_WaterHole_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_RupeeCave_Rupees = function () {
if ((G.function_Cached("SouthField_PuddleFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthField_PuddleFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthField_PuddleFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_TreeHeartPiece_HeartPiece = function () {
if ((G.function_Cached("SouthField_TreeFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthField_TreeFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthField_TreeFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_SouthHyruleField_NearLinksHouseChest_Chest = function () {
if ((G.function_Cached("SouthField_Fusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("SouthField_Fusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("SouthField_Fusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Swamp.lua
(function () {
G.Json_Swamp_DivingSpots_Diving = function () {
if ((G.function_Cached("Swamp_Underwater") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_Underwater") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_Underwater") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_Dojo_Swiftblade = function () {
if ((G.function_Cached("Swamp_Dojo_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_Dojo_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_Dojo_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_Dojo_HeartPiece = function () {
if ((G.function_Cached("Swamp_Dojo_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_Dojo_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_Dojo_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_SouthLakeCave_chest = function () {
if ((G.function_Cached("Swamp_SouthCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_SouthCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_SouthCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_PlatformChest_Chest = function () {
if ((G.function_Cached("Swamp_CenterChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_CenterChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_CenterChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_NortheastLakeCave_HeartPiece = function () {
if ((G.function_Cached("Swamp_NearWaterfall_CaveHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_NearWaterfall_CaveHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_NearWaterfall_CaveHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_NorthCave_Chest = function () {
if ((G.function_Cached("Swamp_NorthCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_NorthCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_NorthCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_Mulldozers_BigChest = function () {
if ((G.function_Cached("Swamp_Minish_Mulldozer_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_Minish_Mulldozer_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_Minish_Mulldozer_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_Mulldozers_LeftChest = function () {
if ((G.function_Cached("Swamp_MinishFusion_NorthWestCrack_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_NorthWestCrack_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_MinishFusion_NorthWestCrack_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_MittsCave_Chests = function () {
if ((G.function_Cached("Swamp_DiggingCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_DiggingCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_DiggingCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_Darknut_Kill = function () {
if ((G.function_Cached("Swamp_CenterCave_DarknutChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_CenterCave_DarknutChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_CenterCave_DarknutChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_CastorWildsFusions_Fusions = function () {
if ((G.function_Cached("Swamp_Fusion") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_Fusion") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_Fusion") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_WesternMinishCrack_Chest = function () {
if ((G.function_Cached("Swamp_MinishFusion_WestCrack_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_WestCrack_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_MinishFusion_WestCrack_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_WaterMinishHole_Chest = function () {
if ((G.function_Cached("Swamp_MinishFusion_WaterHole_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_WaterHole_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_MinishFusion_WaterHole_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_WaterMinishHole_HeartPiece = function () {
if ((G.function_Cached("Swamp_MinishFusion_WaterHole_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_WaterHole_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_WaterHole_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_DojoWaterfall_Scarblade = function () {
if ((G.function_Cached("Swamp_WaterfallFusion_DojoNPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_WaterfallFusion_DojoNPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_WaterfallFusion_DojoNPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_VineMinishCrack_Chest = function () {
if ((G.function_Cached("Swamp_MinishFusion_VineCrack_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_VineCrack_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_MinishFusion_VineCrack_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_RopeGolden_Kill = function () {
if ((G.function_Cached("Swamp_GoldenRope") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_GoldenRope") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_GoldenRope") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_NorthernMinishCrack_Chest = function () {
if ((G.function_Cached("Swamp_MinishFusion_NorthCrack_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_MinishFusion_NorthCrack_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_MinishFusion_NorthCrack_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Swamp_Butterfly_JoyButterfly = function () {
if ((G.function_Cached("Swamp_ButterflyFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Swamp_ButterflyFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Swamp_ButterflyFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Town.lua
(function () {
G.Json_Town_FlippersCave_ScissorBeetles = function () {
if ((G.function_Cached("Town_UnderLibrary_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_UnderLibrary_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_UnderLibrary_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_FlippersCave_FrozenChest = function () {
if ((G.function_Cached("Town_UnderLibrary_FrozenChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_UnderLibrary_FrozenChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_UnderLibrary_FrozenChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_FlippersCave_UndertheWaterfall = function () {
if ((G.function_Cached("Town_UnderLibrary_Underwater") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_UnderLibrary_Underwater") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_UnderLibrary_Underwater") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Inn_BackDoorHeartPiece = function () {
if ((G.function_Cached("Town_Inn_BackdoorHP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_BackdoorHP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_BackdoorHP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Inn_RightPot = function () {
if ((G.function_Cached("Town_Inn_Pot") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_Pot") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_Pot") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_DiggingCave_Chests = function () {
if ((G.function_Cached("Town_Digging") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Digging") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Digging") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_DiggingCave_BasementLeftChest = function () {
if ((G.function_Cached("Town_Well_LeftChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Well_LeftChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Well_LeftChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_SwiftbladeDojo_SpinAttack = function () {
if (((G.function_Cached("Town_Dojo_NPC1") === 1))) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if (((G.function_Cached("Town_Dojo_NPC1") === 2))) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("Town_Dojo_NPC1") === 3))) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_SwiftbladeDojo_RockBreaker = function () {
if (((G.function_Cached("Town_Dojo_NPC2") === 1))) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if (((G.function_Cached("Town_Dojo_NPC2") === 2))) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("Town_Dojo_NPC2") === 3))) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_SwiftbladeDojo_DashAttack = function () {
if (((G.function_Cached("Town_Dojo_NPC3") === 1))) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if (((G.function_Cached("Town_Dojo_NPC3") === 2))) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("Town_Dojo_NPC3") === 3))) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_SwiftbladeDojo_DownThrust = function () {
if (((G.function_Cached("Town_Dojo_NPC4") === 1))) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if (((G.function_Cached("Town_Dojo_NPC4") === 2))) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if (((G.function_Cached("Town_Dojo_NPC4") === 3))) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_StockwellShop_Wallet = function () {
if ((G.function_Cached("Town_Shop_80Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Shop_80Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["Inspect"]);
}
};
G.Json_Town_StockwellShop_Boomerang = function () {
if ((G.function_Cached("Town_Shop_300Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Shop_300Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["Inspect"]);
}
};
G.Json_Town_StockwellShop_QuiverSpot = function () {
if ((G.function_Cached("Town_Shop_600Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Shop_600Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["Inspect"]);
}
};
G.Json_Town_StockwellShop_BombagSpot = function () {
if ((G.function_Cached("Town_Shop_Extra600Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Shop_Extra600Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["Inspect"]);
}
};
G.Json_Town_StockwellShop_AtticChest = function () {
if ((G.function_Cached("Town_Shop_AtticChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Shop_AtticChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Shop_AtticChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_StockwellShop_DogFoodBottle = function () {
if ((G.function_Cached("Town_Shop_BehindCounterItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Shop_BehindCounterItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["Inspect"]);
}
};
G.Json_Town_SchoolGardens_GardenChests = function () {
if ((G.function_Cached("Town_School_Path_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_School_Path_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_School_Path_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_SchoolGardens_HeartPiece = function () {
if ((G.function_Cached("Town_School_Path_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_School_Path_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_School_Path_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_SchoolGardens_MinishPathChest = function () {
if ((G.function_Cached("Town_School_PathFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_School_PathFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_School_PathFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_School_RoofChest = function () {
if ((G.function_Cached("Town_School_Roof_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_School_Roof_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_School_Roof_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_School_PulltheStatue = function () {
if ((G.function_Cached("Town_Well_TopChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Well_TopChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Well_TopChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_MayorHouseBasement_Chest = function () {
if ((G.function_Cached("Town_Well_RightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Well_RightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Well_RightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Library_YellowMinishGift = function () {
if ((G.function_Cached("Town_Library_YellowMinish_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Library_YellowMinish_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Library_YellowMinish_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Cafe_Gift = function () {
if ((G.function_Cached("Town_CafeLady_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_CafeLady_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_CafeLady_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_JuliettaHouse_Item = function () {
if ((G.function_Cached("Town_Jullieta_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Jullieta_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else {
return R.r1(G.AccessibilityLevel["Inspect"]);
}
};
G.Json_Town_HyruleWell_BottomChest = function () {
if ((G.function_Cached("Town_Well_BottomChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Well_BottomChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Well_BottomChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_HyruleWell_CenterChest = function () {
if ((G.function_Cached("Town_Well_PillarChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Well_PillarChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Well_PillarChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_HearthLedge_Chest = function () {
if ((G.function_Cached("Town_Inn_LedgeChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Inn_LedgeChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Inn_LedgeChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Fountain_Mulldozers = function () {
if ((G.function_Cached("Town_Fountain_BigChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Fountain_BigChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Fountain_BigChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Fountain_Chest = function () {
if ((G.function_Cached("Town_Fountain_SmallChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Fountain_SmallChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Fountain_SmallChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Fountain_HeartPiece = function () {
if ((G.function_Cached("Town_Fountain_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Fountain_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Fountain_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_EasternShops_Rem = function () {
if ((G.function_Cached("Town_ShoeShop_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_ShoeShop_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_ShoeShop_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_EasternShops_SimonSimulations = function () {
if ((G.function_Cached("Town_Simulation_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Simulation_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Simulation_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_EasternShops_FigurineHouse = function () {
if ((G.function_Cached("Town_MusicHouse") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_MusicHouse") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_MusicHouse") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_EasternShops_FigurineHouseHeartPiece = function () {
if ((G.function_Cached("Town_MusicHouse_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_MusicHouse_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_MusicHouse_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_DrLeftHouse_DrLeftHouse = function () {
if ((G.function_Cached("Town_DrLeft_AtticItem") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_DrLeft_AtticItem") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_DrLeft_AtticItem") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Carlov_Gift = function () {
if ((G.function_Cached("Town_Carlov_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Carlov_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Carlov_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Bell_HeartPiece = function () {
if ((G.function_Cached("Town_Bell_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Bell_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Bell_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_BakeryAttic_Chest = function () {
if ((G.function_Cached("Town_Bakery_AtticChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Bakery_AtticChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Bakery_AtticChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set1_Item_Left = function () {
if ((G.function_Cached("Town_GoronShop_Set1_Item_Left") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set1_Item_Left") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set1_Item_Left") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set1_Item_Center = function () {
if ((G.function_Cached("Town_GoronShop_Set1_Item_Center") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set1_Item_Center") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set1_Item_Center") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set1_Item_Right = function () {
if ((G.function_Cached("Town_GoronShop_Set1_Item_Right") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set1_Item_Right") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set1_Item_Right") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set2_Item_Left = function () {
if ((G.function_Cached("Town_GoronShop_Set2_Item_Left") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set2_Item_Left") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set2_Item_Left") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set2_Item_Center = function () {
if ((G.function_Cached("Town_GoronShop_Set2_Item_Center") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set2_Item_Center") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set2_Item_Center") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set2_Item_Right = function () {
if ((G.function_Cached("Town_GoronShop_Set2_Item_Right") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set2_Item_Right") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set2_Item_Right") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set3_Item_Left = function () {
if ((G.function_Cached("Town_GoronShop_Set3_Item_Left") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set3_Item_Left") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set3_Item_Left") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set3_Item_Center = function () {
if ((G.function_Cached("Town_GoronShop_Set3_Item_Center") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set3_Item_Center") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set3_Item_Center") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set3_Item_Right = function () {
if ((G.function_Cached("Town_GoronShop_Set3_Item_Right") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set3_Item_Right") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set3_Item_Right") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set4_Item_Left = function () {
if ((G.function_Cached("Town_GoronShop_Set4_Item_Left") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set4_Item_Left") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set4_Item_Left") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set4_Item_Center = function () {
if ((G.function_Cached("Town_GoronShop_Set4_Item_Center") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set4_Item_Center") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set4_Item_Center") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set4_Item_Right = function () {
if ((G.function_Cached("Town_GoronShop_Set4_Item_Right") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set4_Item_Right") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set4_Item_Right") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set5_Item_Left = function () {
if ((G.function_Cached("Town_GoronShop_Set5_Item_Left") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set5_Item_Left") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set5_Item_Left") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set5_Item_Center = function () {
if ((G.function_Cached("Town_GoronShop_Set5_Item_Center") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set5_Item_Center") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set5_Item_Center") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_GoronShop_Set5_Item_Right = function () {
if ((G.function_Cached("Town_GoronShop_Set5_Item_Right") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_GoronShop_Set5_Item_Right") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_GoronShop_Set5_Item_Right") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_Anju_Gift1 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift2 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift3 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift4 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift5 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift6 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift7 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift8 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift9 = function () {
return R.r1(G.AccessibilityLevel["Normal"]);
};
G.Json_Town_Anju_Gift10 = function () {
if ((G.function_Cached("Town_Cuccos_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_Cuccos_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_Cuccos_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Town_TownWaterfall_Waterfall = function () {
if ((G.function_Cached("Town_WaterfallFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Town_WaterfallFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Town_WaterfallFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Trilby.lua
(function () {
G.Json_Trilby_RupeeCave_Rupees = function () {
if ((G.function_Cached("Trilby_PuddleFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_PuddleFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_PuddleFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_MittsCave_Chest = function () {
if ((G.function_Cached("Trilby_DigCave_RightChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_DigCave_RightChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_DigCave_RightChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_BusinessScrub_Item = function () {
if ((G.function_Cached("Trilby_Scrub_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_Scrub_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_Scrub_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_BombWall_Chest = function () {
if ((G.function_Cached("Trilby_BombCave_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_BombCave_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_BombCave_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_RockChest_Chest = function () {
if ((G.function_Cached("Trilby_MiddleFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_MiddleFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_MiddleFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_NorthernChest_Chest = function () {
if ((G.function_Cached("Trilby_TopFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_TopFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_TopFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Trilby_FusionMittsCave_Chest = function () {
if ((G.function_Cached("Trilby_DigCave_WaterFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Trilby_DigCave_WaterFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Trilby_DigCave_WaterFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/Valley.lua
(function () {
G.Json_Valley_NorthwestGrave_HeartPiece = function () {
if ((G.function_Cached("Valley_GraveyardLeftGrave_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_GraveyardLeftGrave_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_GraveyardLeftGrave_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_NorthwestGrave_Chest = function () {
if ((G.function_Cached("Valley_GraveyardLeftFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_GraveyardLeftFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_GraveyardLeftFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_LostWoodsSecret_Chest = function () {
if ((G.function_Cached("Valley_LostWoods_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_LostWoods_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_LostWoods_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_GreatFairy_Gift = function () {
if ((G.function_Cached("Valley_GreatFairy_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_GreatFairy_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_GreatFairy_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_Dampe_Gift = function () {
if ((G.function_Cached("Valley_Dampe_NPC") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_Dampe_NPC") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_Dampe_NPC") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_NortheastGrave_GraveChest = function () {
if ((G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_GraveyardRightGraveFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_NortheastGrave_Chest = function () {
if ((G.function_Cached("Valley_GraveyardRightFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_GraveyardRightFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_GraveyardRightFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_Butterfly_JoyButterfly = function () {
if ((G.function_Cached("Valley_GraveyardButterflyFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_GraveyardButterflyFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_GraveyardButterflyFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_Valley_PreRoyalValeyChest_Chest = function () {
if ((G.function_Cached("Valley_PreValleyFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("Valley_PreValleyFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("Valley_PreValleyFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
// pop/scripts/locations/WesternWoods.lua
(function () {
G.Json_WesternWoods_Beanstalk_Chest = function () {
if ((G.function_Cached("WesternWoods_BeanstalkFusion_Chest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_BeanstalkFusion_Chest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_BeanstalkFusion_Chest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_Beanstalk_Rupees = function () {
if ((G.function_Cached("WesternWoods_BeanstalkFusion_Item") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_BeanstalkFusion_Item") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_BeanstalkFusion_Item") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_SouthDigging_BuriedTreasure = function () {
if ((G.function_Cached("WesternWoods_BottomDig") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_BottomDig") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_BottomDig") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_NorthDigging_BuriedTreasure = function () {
if ((G.function_Cached("WesternWoods_TopDig") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_TopDig") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_TopDig") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_Tree_HeartPiece = function () {
if ((G.function_Cached("WesternWoods_TreeFusion_HP") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_TreeFusion_HP") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_TreeFusion_HP") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_WesternWoodChest_FreestandingChest = function () {
if ((G.function_Cached("WesternWoods_FusionChest") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_FusionChest") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_FusionChest") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_Percy_MoblinReward = function () {
if ((G.function_Cached("WesternWoods_PercyFusion_Moblin") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_PercyFusion_Moblin") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_PercyFusion_Moblin") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_Percy_PercyReward = function () {
if ((G.function_Cached("WesternWoods_PercyFusion_Percy") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_PercyFusion_Percy") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_PercyFusion_Percy") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
G.Json_WesternWoods_OctoGolden_Kill = function () {
if ((G.function_Cached("WesternWoods_GoldenOcto") === 1)) {
return R.r1(G.AccessibilityLevel["Normal"]);
} else if ((G.function_Cached("WesternWoods_GoldenOcto") === 2)) {
return R.r1(G.AccessibilityLevel["SequenceBreak"]);
} else if ((G.function_Cached("WesternWoods_GoldenOcto") === 3)) {
return R.r1(G.AccessibilityLevel["Inspect"]);
} else {
return R.r1(G.AccessibilityLevel["None"]);
}
};
})();
};
