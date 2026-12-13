"""WillxTracker : lit la partie de Link's Awakening (Switch) jouée dans Ryujinx.

En direct dans la mémoire de l'émulateur quand il tourne (las_memory), sinon dans la sauvegarde sur le disque.
Lecture seule : rien n'est modifié dans l'émulateur ni dans la sauvegarde.
"""
from __future__ import annotations

import glob
import os
import time

import las_memory
import las_places

SIZE = 24288            # taille d'une sauvegarde du jeu
FLAGS = 0x5DC0          # tableau des drapeaux du jeu (coffres, objets, boss...), 1 bit par drapeau
FLAGS_LEN = 153
BOMBS, ARROWS, SHELLS = 0x555E, 0x555F, 0x5561   # quantités possédées


def candidates() -> list[str]:
    base = os.path.join(os.environ.get("APPDATA", os.path.expanduser("~")), "Ryujinx", "bis", "user", "save")
    return glob.glob(os.path.join(base, "*", "[01]", "savedata*.bin"))


def _files() -> list:
    """Les sauvegardes du jeu, la plus récente d'abord : (date, contenu)."""
    out = []
    for path in candidates():
        try:
            if os.path.getsize(path) != SIZE:
                continue
            saved = os.path.getmtime(path)
            with open(path, "rb") as fh:
                data = fh.read()
        except OSError:
            continue   # en cours d'écriture : on prend les autres
        if len(data) == SIZE and data[:4] == b"\x0e\x00\x00\x00":
            out.append((saved, data))
    return sorted(out, reverse=True)


def _name(data: bytes) -> bytes:
    name = data[0x20:0x40]
    end = next((i for i in range(0, len(name), 2) if name[i:i + 2] == b"\x00\x00"), len(name))
    return name[:end]


def _stale(live: bytes, newest: tuple, since: float) -> bool:
    """Vrai si la mémoire lue ne suit plus le jeu : une sauvegarde écrite depuis contient des drapeaux qu'elle n'a pas.

    Les drapeaux ne font que s'ajouter et le jeu écrit ses fichiers à partir de sa mémoire.
    """
    saved, data = newest
    return saved > since and any(f & ~m for f, m in zip(data[FLAGS:FLAGS + FLAGS_LEN], live[FLAGS:FLAGS + FLAGS_LEN]))


_live_since = [None]     # depuis quand la mémoire est lue


def state() -> dict:
    """Drapeaux en hexadécimal, quantités et objets obtenus."""
    files = _files()
    names = sorted({n for n in (_name(d) for _, d in files) if len(n) >= 2})
    try:
        data, mode = las_memory.read(names, [d for _, d in files])
    except Exception:   # la lecture en direct ne doit jamais empêcher de lire la sauvegarde
        data, mode = None, "off"
    if data is None:
        _live_since[0] = None
    else:
        _live_since[0] = _live_since[0] or time.time()
        if files and _stale(data, files[0], _live_since[0]):
            data, mode = None, "off"
    saved = files[0][0] if files else 0
    if data is not None:
        saved = time.time()
    elif files:
        data = files[0][1]
    else:
        return {"fresh": False}
    return {"fresh": True, "saved": saved, "mode": mode, "bits": data[FLAGS:FLAGS + FLAGS_LEN].hex(),
            "bombs": data[BOMBS], "arrows": data[ARROWS], "shells": data[SHELLS],
            "found": las_places.found(data[FLAGS:FLAGS + FLAGS_LEN])}
