"""WillxTracker : installe longshot_env.txt dans le dossier Longshot (bouton « Installer Longshot »).

Longshot ne partage les infos du jeu que si ce fichier est dans LongshotLauncher-data/profiles/default.
"""
from __future__ import annotations

import os
import shutil
from pathlib import Path

LINES = {"HOS_CONTROL": "1", "HOS_CONTROL_MEM": "rw"}
PICK_FOLDER = None   # fourni par l'application : ouvre la fenêtre « choisir un dossier »


def running_longshot() -> list[Path]:
    """Chemins des programmes Longshot ouverts (Windows seulement)."""
    if os.name != "nt":
        return []
    import ctypes
    from ctypes import wintypes

    class Entry(ctypes.Structure):
        _fields_ = [("dwSize", wintypes.DWORD), ("cntUsage", wintypes.DWORD), ("th32ProcessID", wintypes.DWORD),
                    ("th32DefaultHeapID", ctypes.c_size_t), ("th32ModuleID", wintypes.DWORD),
                    ("cntThreads", wintypes.DWORD), ("th32ParentProcessID", wintypes.DWORD),
                    ("pcPriClassBase", wintypes.LONG), ("dwFlags", wintypes.DWORD), ("szExeFile", ctypes.c_wchar * 260)]

    k = ctypes.WinDLL("kernel32", use_last_error=True)
    k.CreateToolhelp32Snapshot.restype = wintypes.HANDLE
    k.OpenProcess.restype = wintypes.HANDLE
    k.Process32FirstW.argtypes = k.Process32NextW.argtypes = [wintypes.HANDLE, ctypes.POINTER(Entry)]
    k.QueryFullProcessImageNameW.argtypes = [wintypes.HANDLE, wintypes.DWORD, wintypes.LPWSTR,
                                             ctypes.POINTER(wintypes.DWORD)]
    k.CloseHandle.argtypes = [wintypes.HANDLE]

    found = []
    snap = k.CreateToolhelp32Snapshot(2, 0)   # 2 = liste des processus
    entry = Entry()
    entry.dwSize = ctypes.sizeof(Entry)
    ok = k.Process32FirstW(snap, ctypes.byref(entry))
    while ok:
        if entry.szExeFile.lower().startswith("longshot"):
            handle = k.OpenProcess(0x1000, False, entry.th32ProcessID)   # lecture du chemin seulement
            if handle:
                buf = ctypes.create_unicode_buffer(32768)
                size = wintypes.DWORD(len(buf))
                if k.QueryFullProcessImageNameW(handle, 0, buf, ctypes.byref(size)):
                    found.append(Path(buf.value))
                k.CloseHandle(handle)
        ok = k.Process32NextW(snap, ctypes.byref(entry))
    k.CloseHandle(snap)
    return found


def data_dir(path: Path) -> Path | None:
    """Dossier LongshotLauncher-data à partir d'un dossier ou programme situé dedans ou juste à côté."""
    for folder in (path, *path.parents):
        for candidate in (folder, folder / "LongshotLauncher-data"):
            if candidate.name.lower() == "longshotlauncher-data" and (candidate / "profiles").is_dir():
                return candidate
    return None


def write_env(data: Path) -> tuple[Path, bool]:
    """Écrit les deux réglages sans perdre les autres lignes du fichier. Renvoie (fichier, modifié ?)."""
    target = data / "profiles" / "default" / "longshot_env.txt"
    old = target.read_text(encoding="utf-8-sig", errors="surrogateescape") if target.is_file() else ""
    kept = [line for line in old.splitlines() if line.split("=")[0].strip() not in LINES]
    new = "\n".join(kept + [f"{key}={value}" for key, value in LINES.items()]) + "\n"
    if sorted(old.split()) == sorted(new.split()):
        return target, False
    target.parent.mkdir(parents=True, exist_ok=True)
    if old and not target.with_suffix(".txt.bak").exists():
        shutil.copy2(target, target.with_suffix(".txt.bak"))
    target.write_text(new, encoding="utf-8", errors="surrogateescape")
    return target, True


def install() -> dict:
    """Trouve le dossier (Longshot ouvert, sinon choix à la main) puis installe le fichier."""
    found = {d for d in map(data_dir, running_longshot()) if d}
    if not found:
        if PICK_FOLDER is None:
            return {"ok": False, "message": "Ouvre Longshot, puis reclique sur le bouton."}
        chosen = PICK_FOLDER()
        if not chosen:
            return {"ok": False, "message": "Aucun dossier choisi."}
        folder = data_dir(Path(chosen))
        if not folder:
            return {"ok": False, "message": "Ce n'est pas le dossier Longshot : choisis celui qui contient "
                                            "« LongshotLauncher-data »."}
        found = {folder}
    try:
        results = [write_env(folder) for folder in found]
    except OSError as exc:
        return {"ok": False, "message": f"Impossible d'écrire le fichier ({exc.strerror or exc})."}
    where = "\n".join(str(target) for target, _ in results)
    if any(changed for _, changed in results):
        return {"ok": True, "message": f"Fichier installé :\n{where}\n\nFerme complètement Longshot, puis relance-le."}
    return {"ok": True, "message": f"Le fichier était déjà bon :\n{where}\n\nSi Longshot était ouvert avant, "
                                   "ferme-le complètement puis relance-le."}
