"""Auto-tracking de The Wind Waker : lit la mémoire du jeu dans Dolphin (Windows, lecture seule).

Jeu GameCube US (GZLE01, ou GZLE99 pour la version Archipelago), randomizer wwrando.
Adresses : décompilation zeldaret/tww (d_save.h, d_item_data.h) et client Wind Waker d'Archipelago.
"""
from __future__ import annotations

import ctypes
import os
import threading
import time

import ss_dolphin
from ww_flags import CHECKS

MEM1 = 0x80000000
GAME_IDS = (b"GZLE01", b"GZLE99")
SAVE = 0x803C4C08         # début de la sauvegarde en mémoire (dSv_save_c)
SAVE_END = 0x803C53A5
STAGE_ID = 0x803C53A4     # zone de sauvegarde en cours : 0 = mer, 2 à 7 = donjons
STAGE_NAME = 0x803C9D3C
STAGE_MEM = 0x803C4F88    # 0x24 octets par zone (coffres, interrupteurs, objets, clés)
LIVE_MEM = 0x803C5380     # la même chose pour la zone en cours
SALVAGED = 0x803C4CFC     # u64 : trésors repêchés
CHARTS_OWNED = 0x803C4CCC # u32[4] : cartes obtenues

DUNGEON_MAPS = {2: "ff", 3: "drc", 4: "fw", 5: "totg", 6: "et", 7: "wt"}
# identifiant du tracker -> numéro d'objet (cherché dans l'inventaire)
SLOT_ITEMS = {
    "telescope": 0x20, "tuner": 0x21, "windwaker": 0x22, "spoils": 0x24, "grapple": 0x25, "boots": 0x29,
    "armor": 0x2A, "bait": 0x2C, "boomerang": 0x2D, "hookshot": 0x2F, "delivery": 0x30, "bombs": 0x31,
    "hammer": 0x33, "leaf": 0x34,
}
# un bit par chant, dans l'ordre du jeu
SONGS = ("requiem", "ballad", "melody", "lyric", "aria", "passing")
PEARLS = ("nayru", "din", "farore")
LETTERS = {"mom": 0x99, "maggie": 0x9A, "moblin": 0x9B, "deed": 0x9C}   # bit « obtenu » : numéro - 0x8C
SPOILS = {"green": 0x4A, "crest": 0x48}
TREASURE = (0xE7, 0xEE, 0xE0, 0xE1, 0xF2, 0xEA, 0xCC, 0xD4, 0xDA, 0xDE, 0xF6, 0xE9, 0xCF, 0xDD, 0xF5, 0xE3,
            0xD7, 0xE4, 0xD1, 0xF3, 0xCE, 0xD9, 0xF1, 0xEB, 0xD6, 0xD3, 0xCD, 0xE2, 0xE6, 0xF4, 0xF0, 0xD0,
            0xEF, 0xE5, 0xE8, 0xD8, 0xD5, 0xED, 0xEC, 0xDF, 0xD2)
# carte au trésor -> numéro de carte (0xFF - numéro d'objet)
CHART_NUMBERS = {f"treasure{i + 1}": 0xFF - n for i, n in enumerate(TREASURE)}
CHART_NUMBERS.update({f"triforce{i}": i for i in range(1, 9)})
CHART_NUMBERS["ghost"] = 0xFF - 0xDB
KEY_STAGES = {"drc": 3, "fw": 4, "totg": 5, "et": 6, "wt": 7, "ff": 2}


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
                if self.read(MEM1, 6) in GAME_IDS:
                    return
                self.base = None
            addr = (info.BaseAddress or 0) + info.RegionSize


def read_game(mem) -> dict:
    if mem.read(MEM1, 6) not in GAME_IDS:
        raise OSError("autre jeu")
    name = mem.read(STAGE_NAME, 8).split(b"\0")[0].decode("ascii", "replace")
    save = mem.read(SAVE, SAVE_END - SAVE)

    def byte(address: int) -> int:
        return save[address - SAVE]

    def number(address: int, size: int) -> int:
        return int.from_bytes(save[address - SAVE:address - SAVE + size], "big")

    max_life = number(SAVE, 2)   # en quarts de cœur : 3 à 20 cœurs
    if name in ("", "sea_T", "Name") or not 12 <= max_life <= 80:
        return {"fresh": False, "why": "title"}

    here = byte(STAGE_ID)

    def stage_mem(stage: int) -> int:
        return STAGE_MEM + 0x24 * stage

    items = {}
    slots = save[0x803C4C44 - SAVE:0x803C4C44 - SAVE + 21]
    for item, n in SLOT_ITEMS.items():
        if n in slots:
            items[item] = 1
    items["picto"] = 2 if 0x26 in slots else 1 if 0x23 in slots else 0
    items["bow"] = 3 if 0x36 in slots else 2 if 0x35 in slots else 1 if 0x27 in slots else 0
    items["bottle"] = min(4, sum(1 for s in slots if 0x50 <= s <= 0x59))

    # équipement : ce qui a été obtenu (mCollect), et ce qui est porté en ce moment
    sword, shield, bracelet = byte(0x803C4CBC), byte(0x803C4CBD), byte(0x803C4CBE)
    items["sword"] = max(sword.bit_length(), {0x38: 1, 0x39: 2, 0x3A: 3, 0x3E: 4}.get(byte(0x803C4C16), 0))
    items["shield"] = max(shield.bit_length(), {0x3B: 1, 0x3C: 2}.get(byte(0x803C4C17), 0))
    items["power"] = 1 if bracelet & 1 or byte(0x803C4C18) == 0x28 else 0
    items["charm"] = byte(0x803C4CC0) & 1
    items["magic"] = 2 if byte(0x803C4C1B) >= 32 else 1 if byte(0x803C4C1B) >= 16 else 0
    items["wallet"] = min(2, byte(0x803C4C1A))
    items["quiver"] = 2 if byte(0x803C4C77) >= 99 else 1 if byte(0x803C4C77) >= 60 else 0
    items["bombbag"] = 2 if byte(0x803C4C78) >= 99 else 1 if byte(0x803C4C78) >= 60 else 0

    for bit, song in enumerate(SONGS):
        items[song] = byte(0x803C4CC5) >> bit & 1
    items["triforce"] = bin(byte(0x803C4CC6)).count("1")
    for bit, pearl in enumerate(PEARLS):
        items[pearl] = byte(0x803C4CC7) >> bit & 1

    delivered = number(0x803C4C98, 4)
    for item, n in LETTERS.items():
        items[item] = delivered >> (n - 0x8C) & 1
    beasts = save[0x803C4C7E - SAVE:0x803C4C7E - SAVE + 8]
    for item, n in SPOILS.items():
        if n in beasts:
            items[item] = byte(0x803C4CA4 + beasts.index(n))

    owned = [number(CHARTS_OWNED + 4 * i, 4) for i in range(4)]
    for item, n in CHART_NUMBERS.items():
        items[item] = owned[(n - 1) // 32] >> ((n - 1) % 32) & 1

    for prefix, stage in KEY_STAGES.items():
        at = LIVE_MEM if stage == here else stage_mem(stage)
        keys, flags = byte(at + 0x20), byte(at + 0x21)
        items[prefix + "_map"] = flags & 1
        items[prefix + "_compass"] = flags >> 1 & 1
        if prefix != "ff":
            items[prefix + "_big"] = flags >> 2 & 1
            if keys < 10:
                items[prefix + "_small"] = keys

    salvaged = number(SALVAGED, 8)
    layout = {"CHEST": (0x00, 4), "SWTCH": (0x04, 10), "PCKUP": (0x14, 4)}

    def checked(kind: str, stage: int, bit: int, address: int, key: str) -> bool:
        if kind == "CHART":
            return bool(salvaged >> bit & 1)
        if kind == "BOCTO":
            return bool(number(address, 2) >> bit & 1)
        if kind == "EVENT":
            return bool(byte(address) >> bit & 1)
        if kind == "SPECL":
            if key.endswith("Become Lenzo's Assistant"):
                return byte(address) & 0x6 == 0x6 or byte(address) & 0x7 == 0x7
            if key.endswith("Delivery Reward"):   # lettre de Moblin obtenue puis remise
                return bool(delivered >> 15 & 1) and 0x9B not in save[0x803C4C8E - SAVE:0x803C4C96 - SAVE]
            if "All Tingle Statues" in key:
                return byte(0x803C523E) & 0x40 == 0x40 and byte(0x803C5249) & 0x0F == 0x0F
            return byte(address) & 0x3 == 0x3     # courrier : envoyé et lu
        offset, size = layout[kind]
        if number(stage_mem(stage) + offset, size) >> bit & 1:
            return True
        return stage == here and bool(number(LIVE_MEM + offset, size) >> bit & 1)

    checks = [key for key, data in CHECKS.items() if checked(*data, key)]
    return {"fresh": True, "stage": name, "map": DUNGEON_MAPS.get(here, "seachart"),
            "items": {k: v for k, v in items.items() if v}, "checks": checks}


_lock = threading.Lock()
_mem = None
_next_search = 0.0


def state() -> dict:
    """Réponse de /ww. {"fresh": False, "why": dolphin | game | title | windows} tant que rien n'est lisible."""
    global _mem, _next_search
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
