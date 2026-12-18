"""Auto-tracking de Twilight Princess : lit la mémoire du jeu dans Dolphin (Windows, lecture seule).

Version GameCube, US (GZ2E01) ou européenne (GZ2P01), vanilla ou randomizer.
Adresses et structures : décompilation zeldaret/tp (d_save.h, d_save.cpp, d_com_inf_game.h, symbols.txt).
Numéros d'objets : le jeu (d_item_data.h) et le randomizer (zsrtp/Randomizer-Web-Generator, Assets/Items.cs).
"""
from __future__ import annotations

import ctypes
import os
import threading
import time

import ss_dolphin
from tp_flags import CHECKS

MEM1 = 0x80000000
GAME_INFO = {b"GZ2E01": 0x804061C0, b"GZ2P01": 0x80408160}   # g_dComIfG_gameInfo
SLOTS = 0x9C          # u8[24] : objets de l'inventaire
FIRST_BITS = 0xCC     # u32[8] : « objet déjà obtenu », un bit par numéro d'objet
WALLET = 0x19
POH = 0x10C
SAVE_STAGES = 0x1F0   # 32 zones de 0x20 octets
LIVE_STAGE = 0x958    # zone en cours
KEY_NUM, DUNGEON_ITEM = 0x1C, 0x1D
CURRENT_STAGE = 0x978   # numéro de la zone en cours
BOSS_KEY, BOSS_DOWN = 1 << 2, 1 << 3
STAGE_NAME = 0x4E00

# identifiant du tracker -> numéro d'objet
SINGLE = {
    "lantern": 0x48, "slingshot": 0x4B, "gale_boomerang": 0x40, "iron_boots": 0x45, "spinner": 0x41,
    "ball_and_chain": 0x42, "hawkeye": 0x3E, "giant_bomb_bag": 0x4F, "auru_memo": 0x90, "ashei_sketch": 0x91,
    "horse_call": 0x84, "poe_scent": 0xB2, "reekfish_scent": 0xB3, "medicine_scent": 0xB5,
    "hylian_shield": 0x2C, "zora_armor": 0x31, "magic_armor": 0x30, "crystal": 0x32,
    "coro_key": 0xFE, "north_faron_key": 0xEE, "gate_key": 0xF3, "desert_key": 0x8E,
    "ruins_bedroom_key": 0xF6, "ordon_pumpkin": 0xF4, "ordon_goat_cheese": 0xF5,
    "sacred_grove_portal": 0xBF, "eldin_bridge_portal": 0xE8, "upper_zora_river_portal": 0x39,
    "gerudo_desert_portal": 0x3B, "mirror_chamber_portal": 0xAE, "snowpeak_portal": 0xAF,
}
# insectes : numéros 0xC0 à 0xD7, mâle puis femelle
for _i, _bug in enumerate(["beetle", "butterfly", "stag_beetle", "grasshopper", "phasmid", "pill_bug",
                           "mantis", "ladybug", "snail", "dragonfly", "ant", "dayfly"]):
    SINGLE[f"{_bug}_male"] = 0xC0 + 2 * _i
    SINGLE[f"{_bug}_female"] = 0xC1 + 2 * _i
# objets à niveaux : un numéro par niveau, le plus haut obtenu l'emporte
LEVELS = {
    "fishing_rod": [0x4A, 0x3D], "hero_bow": [0x43, 0x55, 0x56], "clawshot": [0x44, 0x47],
    "dominion_rod": [0x46, 0x4C], "renado_letter": [0x80, 0x81, 0x82, 0x83],
    "wooden_sword": [0x3F, 0x28, 0x29, 0x49], "ordon_shield": [0x2A, 0x2B],
}
# zone de sauvegarde, case donjon, compteur de clés, grosse clé
DUNGEONS = [
    (0x10, "forest", "forest_keys", "forest_big_key"),
    (0x11, "mines", "mines_keys", None),
    (0x12, "lakebed", "lakebed_keys", "lakebed_big_key"),
    (0x13, "grounds", "grounds_keys", "grounds_big_key"),
    (0x14, "ruins", "ruins_keys", None),
    (0x15, "time", "time_keys", "time_big_key"),
    (0x16, "sky", "sky_key", "sky_big_key"),
    (0x17, "twilight", "twilight_keys", "twilight_big_key"),
    (0x18, None, "hyrule_castle_keys", "hyrule_castle_big_key"),
]
BOTTLES = set(range(0x60, 0x70)) | set(range(0x73, 0x80)) | {0x9C, 0x9D, 0x9E, 0x9F}
BOMB_BAGS = {0x50, 0x70, 0x71, 0x72}


class Memory(ss_dolphin.Memory):
    """La MEM1 du GameCube émulé, retrouvée dans le processus Dolphin."""

    def __init__(self, k, pid: int):
        self.k = k
        self.handle = k.OpenProcess(0x0400 | 0x0010, False, pid)   # interroger + lire, jamais écrire
        self.base = None
        if not self.handle:
            return
        info, addr = ss_dolphin._MBI(), 0
        while k.VirtualQueryEx(self.handle, addr, ctypes.byref(info), ctypes.sizeof(info)):
            if info.RegionSize == ss_dolphin.MEM1_SIZE and info.State == 0x1000 and info.Type == 0x40000:
                self.base = info.BaseAddress
                if self.read(MEM1, 6) in GAME_INFO:
                    return
                self.base = None
            addr = (info.BaseAddress or 0) + info.RegionSize


def read_game(mem) -> dict:
    info = GAME_INFO.get(mem.read(MEM1, 6))
    if info is None:
        raise OSError("autre jeu")
    stage = mem.read(info + STAGE_NAME, 8).split(b"\0")[0].decode("ascii", "replace")
    save = mem.read(info, CURRENT_STAGE + 1)
    max_life = int.from_bytes(save[:2], "big")
    # F_SP102 est l'écran titre ; la vie maximale va de 3 cœurs (15) à 20 cœurs (100)
    if not stage[:2] in ("F_", "R_", "D_", "S_") or stage.startswith(("F_SP102", "S_MV")) or not 15 <= max_life <= 100:
        return {"fresh": False, "why": "title"}

    def got(n: int) -> bool:
        word = int.from_bytes(save[FIRST_BITS + 4 * (n // 32):FIRST_BITS + 4 * (n // 32) + 4], "big")
        return bool(word >> (n % 32) & 1)

    items = {name: 1 for name, n in SINGLE.items() if got(n)}
    for name, numbers in LEVELS.items():
        level = max((i + 1 for i, n in enumerate(numbers) if got(n)), default=0)
        if level:
            items[name] = level
    slots = save[SLOTS:SLOTS + 24]
    counts = {
        "bottle": sum(1 for s in slots if s in BOTTLES),
        "bomb_bag": sum(1 for s in slots if s in BOMB_BAGS),
        "hidden_skills": sum(1 for n in range(0xE1, 0xE8) if got(n)),
        "poe_souls": min(save[POH], 60),
        "mines_key_shard_i": 3 if got(0xFD) else sum(1 for n in (0xF9, 0xFA, 0xFB) if got(n)),
        "hearts": max_life // 5,
    }
    items.update({name: n for name, n in counts.items() if n})
    items["wallet"] = 1 + min(save[WALLET], 2)
    if counts["bomb_bag"]:
        items["bomb"] = 1
    if 0x71 in slots:
        items["water_bomb"] = 1
    if got(0xEB):   # livre du ciel complet
        items["ancient_sky_book"] = 6

    here = save[CURRENT_STAGE]

    def zone(number: int) -> int:
        # la zone en cours n'est recopiée dans la sauvegarde qu'en la quittant
        return LIVE_STAGE if number == here else SAVE_STAGES + 0x20 * number

    for number, cell, keys, big in DUNGEONS:
        at = zone(number)
        count, flags = save[at + KEY_NUM], save[at + DUNGEON_ITEM]
        if 0 < count < 10:
            items[keys] = count
        if big and flags & BOSS_KEY:
            items[big] = 1
        if cell and flags & BOSS_DOWN:
            items[cell] = 1
    checks = [key for key, (number, offset, bit) in CHECKS.items()
              if save[(offset if number < 0 else zone(number) + offset)] & bit]
    return {"fresh": True, "stage": stage, "items": {"tp_" + k: v for k, v in items.items()}, "checks": checks}


_lock = threading.Lock()
_mem = None
_next_search = 0.0


def state(source: str = "dolphin") -> dict:
    """Réponse de /tp. {"fresh": False, "why": dolphin | wii | wifi | game | title | windows} tant que rien n'est lisible.

    source : dolphin (émulateur), wii (console, câble USB Gecko) ou wifi (console, réseau)."""
    global _mem, _next_search
    if source in ("wii", "wifi"):
        if _mem is not None:   # on quitte Dolphin
            _mem.close()
            _mem = None
        import tp_wii
        return tp_wii.state(source, read_game)
    import tp_wii
    tp_wii.close()   # on quitte la console
    if os.name != "nt":
        return {"fresh": False, "why": "windows"}
    with _lock:
        if _mem is None:
            if time.time() < _next_search:
                return {"fresh": False, "why": "game"}
            k = ss_dolphin._kernel()
            pids = ss_dolphin.dolphin_pids(k)
            if not pids:
                return {"fresh": False, "why": "dolphin"}
            for pid in pids:
                mem = Memory(k, pid)
                if mem.base is not None:
                    _mem = mem
                    break
                mem.close()
            if _mem is None:
                _next_search = time.time() + 3
                return {"fresh": False, "why": "game"}
        try:
            return read_game(_mem)
        except OSError:
            _mem.close()
            _mem = None
            return {"fresh": False, "why": "game"}
