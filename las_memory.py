"""WillxTracker : lit en direct la partie de Link's Awakening dans la mémoire de Ryujinx (Windows).

LECTURE SEULE : le processus est ouvert sans aucun droit d'écriture.
Le jeu garde en mémoire une image complète de sa sauvegarde, mise à jour à mesure qu'on joue. On la retrouve
grâce à son entête et au nom du joueur, puis on la relit à chaque demande.
"""
from __future__ import annotations

import ctypes
import os
import threading
import time

SIZE = 24288
MAGIC = b"\x0e\x00\x00\x00"
NAME, NAME2 = 0x20, 0x5388       # le nom du joueur est écrit deux fois
CHUNK = 1 << 24
RETRY = 20                       # secondes entre deux recherches

_lock = threading.Lock()
_state = {"pid": None, "found": [], "live": None, "last": {}, "searching": False, "next": 0.0}


if os.name == "nt":
    from ctypes import wintypes as W

    class _Region(ctypes.Structure):
        _fields_ = [("Base", ctypes.c_ulonglong), ("Alloc", ctypes.c_ulonglong), ("AllocProtect", W.DWORD),
                    ("Partition", W.WORD), ("Size", ctypes.c_ulonglong), ("State", W.DWORD),
                    ("Protect", W.DWORD), ("Type", W.DWORD)]

    class _Process(ctypes.Structure):
        _fields_ = [("dwSize", W.DWORD), ("cntUsage", W.DWORD), ("pid", W.DWORD), ("heap", ctypes.c_size_t),
                    ("module", W.DWORD), ("threads", W.DWORD), ("parent", W.DWORD), ("priority", ctypes.c_long),
                    ("flags", W.DWORD), ("name", ctypes.c_wchar * 260)]

    _k = ctypes.WinDLL("kernel32", use_last_error=True)
    _k.OpenProcess.restype = W.HANDLE
    _k.OpenProcess.argtypes = [W.DWORD, W.BOOL, W.DWORD]
    _k.CloseHandle.argtypes = [W.HANDLE]
    _k.VirtualQueryEx.restype = ctypes.c_size_t
    _k.VirtualQueryEx.argtypes = [W.HANDLE, ctypes.c_void_p, ctypes.POINTER(_Region), ctypes.c_size_t]
    _k.ReadProcessMemory.argtypes = [W.HANDLE, ctypes.c_void_p, ctypes.c_void_p, ctypes.c_size_t,
                                     ctypes.POINTER(ctypes.c_size_t)]
    _k.CreateToolhelp32Snapshot.restype = W.HANDLE
    _k.Process32FirstW.argtypes = [W.HANDLE, ctypes.POINTER(_Process)]
    _k.Process32NextW.argtypes = [W.HANDLE, ctypes.POINTER(_Process)]


def _pids() -> list:
    snap = _k.CreateToolhelp32Snapshot(0x2, 0)
    entry, out = _Process(), []
    entry.dwSize = ctypes.sizeof(entry)
    ok = _k.Process32FirstW(snap, ctypes.byref(entry))
    while ok:
        if entry.name.lower() == "ryujinx.exe":
            out.append(entry.pid)
        ok = _k.Process32NextW(snap, ctypes.byref(entry))
    _k.CloseHandle(snap)
    return out


def _open(pid):
    return _k.OpenProcess(0x0010 | 0x0400, False, pid)   # PROCESS_VM_READ | PROCESS_QUERY_INFORMATION


def _read(handle, address, size) -> bytes:
    buf, got = ctypes.create_string_buffer(size), ctypes.c_size_t()
    _k.ReadProcessMemory(handle, address, buf, size, ctypes.byref(got))
    return buf.raw[:got.value]


def _valid(data: bytes, names) -> bool:
    return len(data) == SIZE and data[:4] == MAGIC and any(
        data[NAME:NAME + len(n)] == n and data[NAME2:NAME2 + len(n)] == n for n in names)


def _search(pid, names):
    """Parcourt la mémoire partagée (celle du jeu émulé) à la recherche de l'image de la sauvegarde."""
    handle = _open(pid)
    if not handle:
        return []
    found, address, region, start = [], 0, _Region(), time.time()
    try:
        while _k.VirtualQueryEx(handle, address, ctypes.byref(region), ctypes.sizeof(region)):
            if region.State == 0x1000 and region.Type == 0x40000 and region.Protect & 0x44:
                offset = 0
                while offset < region.Size:
                    data = _read(handle, region.Base + offset, min(CHUNK + 0x40, region.Size - offset))
                    for name in names:
                        i = data.find(name)
                        while 0 <= i < CHUNK:
                            base = region.Base + offset + i - NAME
                            if base not in found and _valid(_read(handle, base, SIZE), names):
                                found.append(base)
                            i = data.find(name, i + 2)
                    offset += CHUNK
            address = region.Base + region.Size
            # la partie en cours et sa copie chargée sont proches : inutile de lire tous les doublons
            if (len(found) >= 2 and time.time() - start > 2) or time.time() - start > 240:
                break
    finally:
        _k.CloseHandle(handle)
    return found


def _worker(names):
    try:
        for pid in _pids():
            found = _search(pid, names)
            if found:
                with _lock:
                    _state.update(pid=pid, found=found, live=None, last={})
                return
    finally:
        with _lock:
            _state.update(searching=False, next=time.time() + RETRY)


def read(names: list, files: list) -> tuple:
    """(image de la partie en cours ou None, état : "live", "search" ou "off").

    names : noms de joueur (octets UTF-16) des sauvegardes ; files : contenu de ces sauvegardes.
    """
    if os.name != "nt" or not names:
        return None, "off"
    with _lock:
        pid, found = _state["pid"], list(_state["found"])
    copies = {}
    handle = _open(pid) if pid else None
    if handle:
        try:
            for base in found:
                data = _read(handle, base, SIZE)
                if _valid(data, names):
                    copies[base] = data
        finally:
            _k.CloseHandle(handle)
    if not copies:
        running = bool(_pids())
        with _lock:
            _state.update(pid=None, found=[], live=None)
            if running and not _state["searching"] and time.time() >= _state["next"]:
                _state["searching"] = True
                threading.Thread(target=_worker, args=(names,), daemon=True).start()
            return None, "search" if running and _state["searching"] else "off"
    with _lock:
        # la partie en cours est celle qui change ; au départ, celle qui ne correspond à aucun fichier
        for base, data in copies.items():
            if base in _state["last"] and _state["last"][base] != data:
                _state["live"] = base
        _state["last"] = copies
        live = _state["live"]
        if live not in copies:
            live = next((b for b, d in sorted(copies.items()) if d not in files), min(copies))
    return copies[live], "live"
