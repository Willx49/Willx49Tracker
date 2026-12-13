"""WillxTracker : objets obtenus dans Link's Awakening, d'après le contenu des emplacements.

Le mod créé par le randomizer (dossier mods de Ryujinx) indique quel objet est dans chaque coffre, posé au sol
ou donné par certains personnages. Quand le drapeau de l'emplacement est mis dans la sauvegarde, l'objet est obtenu.
Lecture seule.
"""
from __future__ import annotations

import glob
import os
import re
import struct

# objet du jeu -> case du tracker
CASES = {"HookShot": "hookshot", "Bow": "bow", "MagicRod": "rod", "Shovel": "shovel", "Ocarina": "ocarina",
         "SleepyMushroom": "mushroom", "PegasusBoots": "boots", "Boomerang": "boomerang", "RocsFeather": "feather",
         "PowerBraceletLv1": "bracelet", "SwordLv1": "sword", "Shield": "shield", "Flippers": "flippers",
         "MagicPowder": "powder", "MagnifyingLens": "lens", "TailKey": "tail", "SlimeKey": "slime",
         "AnglerKey": "angler", "FaceKey": "face", "BirdKey": "bird"}

# emplacements au sol dont le fichier ne contient pas le drapeau
LIEUX = {"kanalet-crow": "KeyGetField06I", "kanalet-mad-bomber": "KeyGetField06K",
         "kanalet-kill-room": "KeyGetKanalet02A", "kanalet-bombed-guard": "KeyGetKanalet01C",
         "kanalet-final-guard": "KeyGetKanalet01D"}

# personnages qui ne donnent qu'un cadeau : événement -> drapeau posé une fois le cadeau reçu
PERSONNAGES = {"QuadrupletsMother": "RibbonDrop", "RibbonBowWow": "DogfoodDrop", "Sale": "BananaDrop",
               "Kiki": "StickDrop", "ChefBear": "PineappleGet", "Papahl": "HibiscusDrop", "DrWrite": "BroomDrop",
               "GrandmaUlrira": "FishhookDrop", "MarthasBayFisherman": "BrassiereDrop", "MermaidMartha": "ScaleDrop", "Tarin": "ShieldGet"}

# hiboux dont le drapeau porte un autre nom que l'emplacement
HIBOUX = {"D5-owl-statue-before-slime-eel": "D5-owl-statue-before-boss",
          "D7-owl-statue-hookshot-chest": "D7-owl-statue-3-of-a-kind-south"}

_cache: dict = {}


def _romfs() -> str | None:
    base = os.path.join(os.environ.get("APPDATA", os.path.expanduser("~")), "Ryujinx", "mods", "contents",
                        "01006bb00c6f0000")
    for pattern in ("romfs/region_common", "*/romfs/region_common"):
        for path in glob.glob(os.path.join(base, pattern)):
            if os.path.isfile(os.path.join(path, "datasheets", "GlobalFlags.gsheet")):
                return path
    return None


def _read(path: str) -> bytes:
    with open(path, "rb") as fh:
        return fh.read()


def _flags(romfs: str) -> dict:
    data = _read(os.path.join(romfs, "datasheets", "GlobalFlags.gsheet"))
    out = {}
    for i in range((len(data) - 0x90) // 24):
        name, _, _, _, index, _ = struct.unpack_from("<6I", data, 0x90 + 24 * i)
        if 0 < name < len(data) and index < 1216:
            out[data[name:data.index(b"\0", name)].decode("latin1")] = index
    return out


def _room_flags(room: str, flags: dict) -> list:
    dungeon = re.match(r"Lv(\d\d)\w+?_(\d\d[A-H])$", room)
    tail = f"L{dungeon[1]}_{dungeon[2]}" if dungeon else room.replace("MysteriousWoodsCave", "MysteriousWC") \
        .replace("KanaletCastleSouthCave", "KanaletCastleSouthC")
    names = [f"TBOX_OPEN_{tail}", f"POP_ITEM_GET_{tail}"]
    if room.startswith("Field_"):
        names += [f"TreasureBoxOpenField{room[6:]}", f"TboxOpenFld{room[6:]}"]
    return [flags[n] for n in names if n in flags]


def _places(romfs: str) -> list:
    """Liste de (case du tracker, drapeaux de l'emplacement)."""
    flags, out = _flags(romfs), []
    token = re.compile(rb"[A-Za-z0-9_\-]{3,}")
    for path in glob.glob(os.path.join(romfs, "level", "*", "*.leb")):
        room = os.path.splitext(os.path.basename(path))[0]
        if room.startswith("Panel"):
            continue
        words = [w.decode() for w in token.findall(_read(path))]
        for i, word in enumerate(words):
            if word.startswith("ObjTreasureBox-") and i + 2 < len(words) and words[i + 2] in CASES:
                out.append((CASES[words[i + 2]], _room_flags(room, flags)))
            elif word == "bfres" and 0 < i < len(words) - 2 and words[i + 1] in CASES \
                    and words[i - 1] == "Item" + words[i + 1]:
                # objet au sol : ... Item<Nom>, bfres, <Nom>, lieu, [drapeau]
                after = words[i + 2:i + 4]
                found = [flags[n] for n in [LIEUX.get(after[0])] + after if n in flags]
                key = re.match(r"Lv(\d\d)\w+?_(\d\d[A-H])$", room)
                if not found and key:   # petite clé posée au sol
                    n, place = key[1], key[2]
                    found = [flags[x] for x in (f"KeyGet_L{n}_{place}", f"KeyGet_L{n}_{place[1:]}") if x in flags]
                out.append((CASES[words[i + 1]], found))
    for event, flag in PERSONNAGES.items():
        path = os.path.join(romfs, "event", event + ".bfevfl")
        if flag in flags and os.path.isfile(path):
            words = {w.decode() for w in token.findall(_read(path))}
            gifts = [CASES[w] for w in words if w in CASES]
            if len(gifts) == 1:
                out.append((gifts[0], [flags[flag]]))
    # hiboux : leurs événements contiennent une table lieu -> objet
    for event in ("FieldOwlStatue", "DungeonOwlStatue"):
        path = os.path.join(romfs, "event", event + ".bfevfl")
        if not os.path.isfile(path):
            continue
        words = [w.decode() for w in token.findall(_read(path))]
        for i, word in enumerate(words[:-2]):
            flag = HIBOUX.get(word, word)
            if "owl-statue" in word and words[i + 1] == "DIC" and words[i + 2] in CASES and flag in flags:
                out.append((CASES[words[i + 2]], [flags[flag]]))
    # la pelle vendue à la boutique
    if "ScoopGet" in flags:
        out.append(("shovel", [flags["ScoopGet"]]))
    return [(case, fl) for case, fl in out if fl]


def found(bits: bytes) -> list:
    """Cases du tracker dont l'objet est obtenu, d'après les drapeaux de la sauvegarde."""
    try:
        romfs = _romfs()
        if not romfs:
            return []
        stamp = os.path.getmtime(os.path.join(romfs, "datasheets", "GlobalFlags.gsheet"))
        if _cache.get("key") != (romfs, stamp):
            _cache.update(key=(romfs, stamp), places=_places(romfs))
        return sorted({case for case, fl in _cache["places"] if any(bits[n >> 3] >> (n & 7) & 1 for n in fl)})
    except (OSError, ValueError, IndexError, struct.error):
        return []
