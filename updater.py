"""Mise à jour automatique de WillxTracker.exe à partir des releases GitHub.

Au démarrage : on regarde la dernière release ; si elle est plus récente, on télécharge le nouvel exe à côté
de l'actuel et on vérifie son empreinte SHA-256. À la fermeture : il prend la place de l'ancien.
Les données du tracker (%APPDATA%\\WillxTracker) ne sont jamais touchées.
"""
import hashlib
import json
import os
import re
import sys
import urllib.request

VERSION = "1.0.48"   # à augmenter à chaque release (tag GitHub « v1.0.1 », etc.)
REPO = "Willx49/Willx49Tracker"
LATEST = f"https://api.github.com/repos/{REPO}/releases/latest"
DOWNLOADS = f"https://github.com/{REPO}/releases/download/"
ASSET = "WillxTracker.exe"


def _number(text):
    m = re.fullmatch(r"v?(\d+)\.(\d+)(?:\.(\d+))?", text.strip())
    return tuple(int(x or 0) for x in m.groups()) if m else None


def _open(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "WillxTracker"}), timeout=30)


def _hash(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def cleanup(exe):
    """Enlève l'ancien exe laissé par la mise à jour précédente."""
    for path in (exe + ".old", exe + ".part"):
        try:
            os.remove(path)
        except OSError:
            pass


def download(exe, current=VERSION):
    """Retourne le numéro de la nouvelle version prête dans exe.new, sinon None."""
    with _open(LATEST) as r:
        release = json.load(r)
    tag = release.get("tag_name", "")
    if not _number(tag) or _number(tag) <= _number(current):
        return None
    asset = next((a for a in release.get("assets", []) if a.get("name") == ASSET), None)
    digest = (asset or {}).get("digest") or ""
    # sans empreinte, ou hors du dépôt : on ne remplace rien
    if not digest.startswith("sha256:") or not asset["browser_download_url"].startswith(DOWNLOADS):
        return None
    wanted, new = digest[7:], exe + ".new"
    if os.path.exists(new) and _hash(new) == wanted:
        return tag
    part = exe + ".part"
    with _open(asset["browser_download_url"]) as r, open(part, "wb") as f:
        for block in iter(lambda: r.read(1 << 20), b""):
            f.write(block)
    if _hash(part) != wanted:
        os.remove(part)
        return None
    os.replace(part, new)
    return tag


def apply(exe):
    """Met exe.new à la place de exe (Windows permet de renommer un programme en cours)."""
    new, old = exe + ".new", exe + ".old"
    if not os.path.exists(new):
        return False
    try:
        os.replace(exe, old)
    except OSError:
        return False
    try:
        os.replace(new, exe)
    except OSError:
        os.replace(old, exe)
        return False
    return True


def installed_exe():
    """Chemin de l'exe, ou None quand on lance le code source (rien à mettre à jour)."""
    return sys.executable if getattr(sys, "frozen", False) else None
