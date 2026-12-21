"""Auto-tracking de Skyward Sword : lit la mémoire du jeu dans Dolphin (Windows, lecture seule).

Jeu US 1.00 (SOUE01), vanilla modifié par le randomizer. Adresses : décompilation zeldaret/ss et
client Archipelago Skyward Sword. La table « numéro d'objet -> bits » est lue dans le jeu lui-même.
"""
from __future__ import annotations

import ctypes
import os
import struct
import threading
import time

from ss_chests import CHESTS
from ss_flags import CHECKS

MEM1 = 0x80000000
MEM1_SIZE = 0x2000000
ITEM_TABLE = 0x805116F4      # ItemflagManager : 0x1FF entrées (mot, décalage<<4 | largeur-1)
ITEM_FLAGS = 0x805A9BD8      # u16[64]
STORY_FLAGS = 0x805A9AD8     # u16[128]
LIVE_DUNGEON = 0x805A9C58    # u16[8] : donjon en cours
SAVE = 0x80955464            # début du fichier de sauvegarde chargé
SAVE_DUNGEON = SAVE + 0x0A64  # u16[22][8], une ligne par zone
SAVE_SCENE = SAVE + 0x1A64    # u16[26][8]
SCENE_MANAGER = 0x805753E0  # SceneflagManager::sInstance (pointeur)
LIVE_SCENE = 0x805A78D0     # SceneflagManager::sSceneFlags, u16[8] : drapeaux de la zone où se trouve Link
TBOX_MANAGER = 0x805753F0   # TboxflagManager::sInstance (pointeur) : numéro de zone à +0x14
LIVE_TBOX = 0x805753F4      # u16[2] : coffres ouverts dans la zone où se trouve Link
SAVE_TBOX = SAVE + 0x2A64   # 4 octets par zone, 26 zones
LIVE_TEMP = 0x805753E8      # SceneflagManager::sTempFlags, u16[4] (sert à vérifier la structure)
STAGE_NAME = 0x805B388C
TITLE_SCREEN = 0x80575780

# objets à un seul niveau : identifiant du tracker -> numéro d'objet
SINGLE = {
    "Sailcloth": 15, "Goddess's Harp": 16, "Clawshots": 20, "Spiral Charge": 21, "Gust Bellows": 49,
    "Water Dragon's Scale": 68, "Bomb Bag": 92, "Sea Chart": 98, "Whip": 137, "Fireshield Earrings": 138,
    "Empty Bottle": 153, "Cawlin's Letter": 158, "Horned Colossus Beetle": 159, "Baby Rattle": 160,
    "Emerald Tablet": 177, "Ruby Tablet": 178, "Amber Tablet": 179, "Stone of Trials": 180,
    "Ballad of the Goddess": 186, "Farore's Courage": 187, "Nayru's Wisdom": 188, "Din's Power": 189,
    "Life Tree Fruit": 198, "Lanayru Caves Small Key": 206,
    "Triforce of Courage": 95, "Triforce of Power": 96, "Triforce of Wisdom": 97,
}
# objets progressifs : un numéro par niveau
PROGRESSIVE = {
    "Progressive Sword": [10, 11, 12, 9, 13, 14], "Progressive Bow": [19, 90, 91],
    "Progressive Beetle": [53, 75, 76, 77], "Progressive Mitts": [56, 99], "Progressive Bug Net": [71, 140],
    "Progressive Slingshot": [52, 105], "Progressive Pouch": [112, 113], "Progressive Wallet": [108, 109, 110, 111],
}
# objets que le jeu retient comme événement d'histoire et non comme objet : (mot, bit) dans STORY_FLAGS
STORY_ITEMS = {"Scrapper": (19, 1)}   # drapeau d'histoire 323
SONG_PARTS = [190, 191, 192]
COUNTERS = {"Gratitude Crystals": (502, 80), "Key Piece": (505, 5), "Extra Wallet": (508, 3)}
DUNGEON_SCENE = {"Skyview": 11, "Ancient Cistern": 12, "Earth Temple": 14, "Fire Sanctuary": 15,
                 "Lanayru Mining Facility": 17, "Sandship": 18, "Sky Keep": 20,
                 "Lanayru Caves": 9}   # les grottes partagent la zone de la gorge de Lanelle
STAGE_DUNGEON = {"D100": "Skyview", "D101": "Ancient Cistern", "D200": "Earth Temple", "D201": "Fire Sanctuary",
                 "D300": "Lanayru Mining Facility", "D301": "Sandship", "D003": "Sky Keep",
                 "F302": "Lanayru Caves", "F303": "Lanayru Caves"}


# ---------- accès à la mémoire de Dolphin ----------
class _MBI(ctypes.Structure):
    _fields_ = [("BaseAddress", ctypes.c_void_p), ("AllocationBase", ctypes.c_void_p), ("AllocationProtect", ctypes.c_ulong),
                ("PartitionId", ctypes.c_ushort), ("RegionSize", ctypes.c_size_t), ("State", ctypes.c_ulong),
                ("Protect", ctypes.c_ulong), ("Type", ctypes.c_ulong)]


class _ENTRY(ctypes.Structure):
    _fields_ = [("dwSize", ctypes.c_ulong), ("cntUsage", ctypes.c_ulong), ("th32ProcessID", ctypes.c_ulong),
                ("th32DefaultHeapID", ctypes.c_size_t), ("th32ModuleID", ctypes.c_ulong), ("cntThreads", ctypes.c_ulong),
                ("th32ParentProcessID", ctypes.c_ulong), ("pcPriClassBase", ctypes.c_long), ("dwFlags", ctypes.c_ulong),
                ("szExeFile", ctypes.c_wchar * 260)]


def _kernel():
    k = ctypes.WinDLL("kernel32", use_last_error=True)
    h, p, z = ctypes.c_void_p, ctypes.c_void_p, ctypes.c_size_t
    k.OpenProcess.restype = h
    k.OpenProcess.argtypes = [ctypes.c_ulong, ctypes.c_int, ctypes.c_ulong]
    k.CloseHandle.argtypes = [h]
    k.VirtualQueryEx.restype = z
    k.VirtualQueryEx.argtypes = [h, p, ctypes.POINTER(_MBI), z]
    k.ReadProcessMemory.argtypes = [h, p, p, z, ctypes.POINTER(z)]
    k.CreateToolhelp32Snapshot.restype = h
    k.CreateToolhelp32Snapshot.argtypes = [ctypes.c_ulong, ctypes.c_ulong]
    k.Process32FirstW.argtypes = [h, ctypes.POINTER(_ENTRY)]
    k.Process32NextW.argtypes = [h, ctypes.POINTER(_ENTRY)]
    return k


def dolphin_pids(k) -> list[int]:
    snap = k.CreateToolhelp32Snapshot(0x2, 0)
    entry = _ENTRY()
    entry.dwSize = ctypes.sizeof(entry)
    out = []
    ok = k.Process32FirstW(snap, ctypes.byref(entry))
    while ok:
        if entry.szExeFile.lower() in ("dolphin.exe", "dolphinqt2.exe", "dolphinwx.exe"):
            out.append(entry.th32ProcessID)
        ok = k.Process32NextW(snap, ctypes.byref(entry))
    k.CloseHandle(snap)
    return out


class Memory:
    """La MEM1 de la Wii émulée (0x80000000), retrouvée dans le processus Dolphin."""

    def __init__(self, k, pid: int):
        self.k = k
        self.handle = k.OpenProcess(0x0400 | 0x0010, False, pid)   # interroger + lire, jamais écrire
        self.base = None
        if not self.handle:
            return
        info, addr = _MBI(), 0
        while k.VirtualQueryEx(self.handle, addr, ctypes.byref(info), ctypes.sizeof(info)):
            if info.RegionSize == MEM1_SIZE and info.State == 0x1000 and info.Type == 0x40000:
                self.base = info.BaseAddress
                if self.read(MEM1, 6) == b"SOUE01":
                    return
                self.base = None
            addr = (info.BaseAddress or 0) + info.RegionSize

    def read(self, address: int, size: int) -> bytes:
        buf, got = ctypes.create_string_buffer(size), ctypes.c_size_t()
        ok = self.base is not None and self.k.ReadProcessMemory(
            self.handle, self.base + (address - MEM1), buf, size, ctypes.byref(got))
        if not ok or got.value != size:
            raise OSError("lecture impossible")
        return buf.raw

    def close(self):
        if self.handle:
            self.k.CloseHandle(self.handle)


def live_scene(mem):
    """(numéro de zone, 16 octets) des drapeaux de la zone en cours, ou None.

    Le jeu ne recopie ces drapeaux dans la sauvegarde qu'en changeant de zone : sans eux, un coffre
    ouvert ne serait coché qu'après être sorti. Structure (décompilation zeldaret/ss) : trois FlagSpace
    de 12 octets puis mSceneIdx à +0x26 ; les deux premiers pointeurs servent de contrôle.
    """
    manager = struct.unpack(">I", mem.read(SCENE_MANAGER, 4))[0]
    if not MEM1 <= manager < MEM1 + MEM1_SIZE - 0x28:
        return None
    data = mem.read(manager, 0x28)
    scene_ptr, scene_count = struct.unpack_from(">IH", data, 0)
    temp_ptr, temp_count = struct.unpack_from(">IH", data, 12)
    scene = struct.unpack_from(">H", data, 0x26)[0]
    if (scene_ptr, scene_count, temp_ptr, temp_count) != (LIVE_SCENE, 8, LIVE_TEMP, 4) or scene >= 26:
        return None
    return scene, mem.read(LIVE_SCENE, 16)


def read_chests(mem) -> bytearray:
    """Drapeaux des coffres : la sauvegarde, plus ceux de la zone en cours (pas encore recopiés)."""
    chests = bytearray(mem.read(SAVE_TBOX, 26 * 4))
    manager = struct.unpack(">I", mem.read(TBOX_MANAGER, 4))[0]
    if MEM1 <= manager < MEM1 + MEM1_SIZE - 0x18:
        data = mem.read(manager, 0x18)
        ptr, count = struct.unpack_from(">IH", data, 8)
        scene = struct.unpack_from(">H", data, 0x14)[0]
        if (ptr, count) == (LIVE_TBOX, 2) and scene < 26:
            for i, byte in enumerate(mem.read(LIVE_TBOX, 4)):
                chests[4 * scene + i] |= byte
    return chests


# ---------- lecture de la partie ----------
def read_game(mem, regular: bool = False) -> dict:
    """regular : randomizer normal (patch réseau), sans les drapeaux ajoutés par Archipelago."""
    if mem.read(MEM1, 6) != b"SOUE01":
        raise OSError("autre jeu")
    stage = mem.read(STAGE_NAME, 8).split(b"\0")[0].decode("ascii", "replace")
    if mem.read(TITLE_SCREEN, 1) != b"\0" or not stage:
        return {"fresh": False, "why": "title"}

    table = mem.read(ITEM_TABLE, 0x1FF * 2)
    flags = struct.unpack(">64H", mem.read(ITEM_FLAGS, 128))

    def value(n: int) -> int:
        word, sm = table[2 * n], table[2 * n + 1]
        if word >= 64:
            return 0
        return (flags[word] >> (sm >> 4)) & ((2 << (sm & 15)) - 1)

    items = {name: 1 for name, n in SINGLE.items() if value(n)}
    for name, levels in PROGRESSIVE.items():
        level = max((i + 1 for i, n in enumerate(levels) if value(n)), default=0)
        if level:
            items[name] = level
    parts = sum(1 for n in SONG_PARTS if value(n))
    if parts:
        items["Song of the Hero"] = parts
    for name, (n, top) in COUNTERS.items():
        if value(n):
            items[name] = min(value(n), top)

    # clés des donjons : le donjon en cours n'est recopié dans la sauvegarde qu'en le quittant
    here = STAGE_DUNGEON.get(stage[:4])
    for name, scene in DUNGEON_SCENE.items():
        address = LIVE_DUNGEON if name == here else SAVE_DUNGEON + 16 * scene
        first, second = struct.unpack(">2H", mem.read(address, 4))
        if first & 0x80 and name != "Lanayru Caves":
            items[name + " Boss Key"] = 1
        if second & 0x0F:
            items[name + " Small Key"] = second & 0x0F

    arrays = {"story": mem.read(STORY_FLAGS, 256), "scene": bytearray(mem.read(SAVE_SCENE, 416))}
    live = live_scene(mem)
    if live:
        scene, flags_now = live
        for i, byte in enumerate(flags_now):
            arrays["scene"][16 * scene + i] |= byte
    story = struct.unpack(">128H", arrays["story"])
    items.update({name: 1 for name, (word, bit) in STORY_ITEMS.items() if story[word] >> bit & 1})
    checks = {name for name, flags_ in CHECKS.items()
              if not (regular and name in CHESTS) and any(arrays[kind][byte] & mask for kind, byte, mask in flags_)}
    chests = read_chests(mem)   # les vrais drapeaux de coffres du jeu (Archipelago les met aussi)
    checks.update(name for name, (byte, mask) in CHESTS.items() if chests[byte] & mask)
    checks = [name for name in CHECKS if name in checks]
    return {"fresh": True, "stage": stage, "items": items, "checks": checks}


_lock = threading.Lock()
_mem = None
_next_search = 0.0


def state(source: str = "dolphin", ip: str = "") -> dict:
    """Réponse de /ss. {"fresh": False, "why": dolphin | wifi | wifiip | game | title | windows} tant que rien n'est lisible.

    source : dolphin (émulateur) ou wifi (console, jeu randomisé avec « Use Wii UDP Socket » : voir ss_wiiudp.py ;
    ip = adresse de la Wii affichée par le jeu)."""
    global _mem, _next_search
    import ss_wiiudp
    if source in ("wifi", "wifiap"):
        if _mem is not None:   # on quitte Dolphin
            _mem.close()
            _mem = None
        # wifi = jeu patché « réseau » ; wifiap = iso Archipelago (« Use Wii UDP Socket »)
        if source == "wifi":
            return ss_wiiudp.state(ip, lambda mem: read_game(mem, regular=True), "net")
        return ss_wiiudp.state(ip, read_game, "ap")
    ss_wiiudp.close()   # on quitte la console
    if os.name != "nt":
        return {"fresh": False, "why": "windows"}
    with _lock:
        if _mem is None:
            if time.time() < _next_search:
                return {"fresh": False, "why": "game"}
            k = _kernel()
            pids = dolphin_pids(k)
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
