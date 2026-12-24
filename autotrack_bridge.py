#!/usr/bin/env python3
"""WillxTracker - pont d'auto-tracking pour Ocarina of Time Remake (OoTRR) joué dans Longshot.

Longshot (l'émulateur PC) expose, quand il est lancé avec la variable HOS_CONTROL, un "pipe de contrôle" JSON
(voir https://github.com/ItZPomme/OOTRR , ootrr/longshot_control.py). Ce script s'y abonne, lit les drapeaux
du jeu (GameData : IsGet.*, PouchData.*.StockNum) et les sert en local sur http://127.0.0.1:8765 pour que
index.html (bouton « Auto-tracking ») mette le tracker à jour tout seul.

Aucune dépendance : Python 3.8+ suffit.

    python autotrack_bridge.py                 # pipe "1" (HOS_CONTROL=1)
    python autotrack_bridge.py --pipe monpipe  # autre nom de pipe
    python autotrack_bridge.py --demo          # faux jeu, pour tester le tracker sans Longshot
"""
from __future__ import annotations

import argparse
import json
import os
import re
import socket
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import las_save
import longshot_setup
import urllib.parse

import ss_dolphin
import tp_dolphin
import ww_dolphin

# --------------------------------------------------------------------------------------------------------------
# Correspondance  objet du tracker  <-  drapeaux du jeu.
#   stage : niveau = plus haut niveau dont AU MOINS UN drapeau est vrai (niveau 1 = première liste...)
#   count : valeur = plus grand des compteurs listés (PouchData.<acteur>.StockNum)
#   raise : n'élève que (chaînes partielles : on ne rétrograde jamais ce que tu as noté à la main)
# Les noms viennent des données d'OoTRR (ootrr/data/items.json, docs). Un nom inconnu du jeu est simplement
# ignoré (il est listé dans /state -> "invalid" et affiché au démarrage).
# --------------------------------------------------------------------------------------------------------------
def g(*actors):
    """Drapeaux d'un objet : IsGet.<acteur> et PouchData.<acteur>.StockNum (compteur réel du sac de Link).
    Noms vérifiés sur le GameDataList du jeu (scan_flags.py). Chants et bouteilles n'ont pas de StockNum."""
    out = []
    for a in actors:
        out.append(f"IsGet.{a}")
        if not a.startswith(("Item_Melody_", "Item_Bottle")):
            out.append(f"PouchData.{a}.StockNum")
    return out


RULES = [
    # --- objets (zone bleue) ---
    {"id": "sticks", "kind": "stage", "levels": [g("Item_StickBag_Small"), g("Item_StickBag_Medium"), g("Item_StickBag_Large")]},
    {"id": "nuts", "kind": "stage", "levels": [g("Item_NutBag_Small"), g("Item_NutBag_Medium"), g("Item_NutBag_Large")]},
    {"id": "slingshot", "kind": "stage", "levels": [g("Weapon_Range_SlingShot", "Item_BulletBag_Small"), g("Item_BulletBag_Medium"), g("Item_BulletBag_Large")]},
    {"id": "boomerang", "kind": "stage", "levels": [g("Item_Boomerang")]},
    {"id": "bombbag", "kind": "stage", "levels": [g("Item_BombBag_Small"), g("Item_BombBag_Medium"), g("Item_BombBag_Large")]},
    {"id": "bombchu", "kind": "stage", "levels": [g("Item_Bombchu")]},
    {"id": "hookshot", "kind": "stage", "levels": [g("Item_Hookshot"), g("Item_Longshot")]},
    {"id": "hammer", "kind": "stage", "levels": [g("Item_Hammer")]},
    {"id": "bow", "kind": "stage", "levels": [g("Weapon_Range_Bow", "Item_Quiver_Small"), g("Item_Quiver_Medium"), g("Item_Quiver_Large")]},
    {"id": "fire_arrow", "kind": "stage", "levels": [g("Item_Arrow_Fire")]},
    {"id": "ice_arrow", "kind": "stage", "levels": [g("Item_Arrow_Ice")]},
    {"id": "light_arrow", "kind": "stage", "levels": [g("Item_Arrow_Light")]},
    {"id": "dins", "kind": "stage", "levels": [g("Item_DinFire")]},
    {"id": "farore", "kind": "stage", "levels": [g("Item_FaroreWind")]},
    {"id": "nayru", "kind": "stage", "levels": [g("Item_NayruLove")]},
    {"id": "ocarina", "kind": "stage", "levels": [g("Item_Ocarina_Fairy"), g("Item_Ocarina_Time")]},
    # bouteilles : le jeu ne donne pas de compteur ; on met au moins 1 dès qu'une bouteille (hors lettre de Ruto) est possédée
    {"id": "bottle", "kind": "count", "raise": True, "ints": [],
     "flags": g("Item_Bottle", "Item_Bottle_BigPoe", "Item_Bottle_BlueFire", "Item_Bottle_BluePotion", "Item_Bottle_Bug", "Item_Bottle_Fairy",
                "Item_Bottle_Fish", "Item_Bottle_GreenPotion", "Item_Bottle_HalfMilk", "Item_Bottle_Milk", "Item_Bottle_Poe", "Item_Bottle_RedPotion")},
    {"id": "ruto_letter", "kind": "stage", "levels": [g("Item_Bottle_Letter")]},
    {"id": "beans", "kind": "count", "ints": ["PouchData.Item_MagicBean.StockNum"]},
    {"id": "zelda_letter", "kind": "stage", "raise": True,
     "levels": [g("Item_WeirdEgg"), g("Item_ZeldaLetter"), g("Armor_Child_Mask_Keaton"), g("Armor_Child_Mask_Skull"),
                g("Armor_Child_Mask_Spooky"), g("Armor_Child_Mask_Bunny"), g("Armor_Child_Mask_Truth")]},
    {"id": "egg", "kind": "stage", "raise": True,
     "levels": [g("Item_PocketEgg"), g("Item_PocketCucco"), g("Item_CojiroCucco"), g("Item_OddMushroom"), g("Item_OddPowder"),
                g("Item_PoacherSaw"), g("Item_BrokenSword"), g("Item_Prescription"), g("Item_EyeballFrog"), g("Item_EyeDrop"), g("Item_ClaimCheck")]},
    {"id": "gs", "kind": "count", "ints": ["PouchData.Item_Token_Gold.StockNum"]},
    # --- équipement (zone verte / orange) ---
    {"id": "sword", "kind": "stage", "levels": [g("Weapon_Sword_Kokiri")]},
    {"id": "master", "kind": "stage", "levels": [g("Weapon_Sword_Master")]},
    {"id": "biggoron", "kind": "stage", "levels": [g("Weapon_Sword_Biggoron")]},
    {"id": "deku", "kind": "stage", "levels": [g("Weapon_Shield_Deku")]},
    {"id": "hylian", "kind": "stage", "levels": [g("Weapon_Shield_Hylian")]},
    {"id": "mirror", "kind": "stage", "levels": [g("Weapon_Shield_Mirror")]},
    {"id": "goron_tunic", "kind": "stage", "levels": [g("Armor_Adult_Goron")]},
    {"id": "zora_tunic", "kind": "stage", "levels": [g("Armor_Adult_Zora")]},
    {"id": "iron", "kind": "stage", "levels": [g("Armor_Adult_HeavyBoot")]},
    {"id": "hover", "kind": "stage", "levels": [g("Armor_Adult_HoverBoot")]},
    {"id": "strength", "kind": "stage", "levels": [g("Armor_Child_Gauntlet_Goron"), g("Armor_Adult_Gauntlet_Silver"), g("Armor_Adult_Gauntlet_Gold")]},
    {"id": "scale", "kind": "stage", "levels": [g("Item_Scale_Silver"), g("Item_Scale_Gold")]},
    {"id": "echo", "kind": "stage", "levels": [g("Item_AgonyStone")]},
    {"id": "gerudo", "kind": "stage", "levels": [g("Item_Token_Gerudo")]},
    {"id": "lens", "kind": "stage", "levels": [g("Armor_GlassTruth")]},
    {"id": "dmagic", "kind": "stage", "levels": [g("Item_FairyBless_MPDouble")]},
    {"id": "ddef", "kind": "stage", "levels": [g("Item_FairyBless_DefenseDouble")]},
    {"id": "wallet", "kind": "stage", "levels": [g("Item_Wallet_Medium"), g("Item_Wallet_Large")]},
    # --- pierres et médaillons ---
    {"id": "kokiri", "kind": "stage", "levels": [g("Item_Stone_Forest")]},
    {"id": "goron", "kind": "stage", "levels": [g("Item_Stone_Fire")]},
    {"id": "zora", "kind": "stage", "levels": [g("Item_Stone_Water")]},
    {"id": "forest_m", "kind": "stage", "levels": [g("Item_Medal_Forest")]},
    {"id": "fire_m", "kind": "stage", "levels": [g("Item_Medal_Fire")]},
    {"id": "water_m", "kind": "stage", "levels": [g("Item_Medal_Water")]},
    {"id": "spirit_m", "kind": "stage", "levels": [g("Item_Medal_Spirit")]},
    {"id": "shadow_m", "kind": "stage", "levels": [g("Item_Medal_Shadow")]},
    {"id": "light_m", "kind": "stage", "levels": [g("Item_Medal_Light")]},
    # --- chants ---
    {"id": "lullaby", "kind": "stage", "levels": [g("Item_Melody_ZeldaLullaby")]},
    {"id": "epona", "kind": "stage", "levels": [g("Item_Melody_EponaSong")]},
    {"id": "saria", "kind": "stage", "levels": [g("Item_Melody_SariaSong")]},
    {"id": "sun", "kind": "stage", "levels": [g("Item_Melody_SunSong")]},
    {"id": "time", "kind": "stage", "levels": [g("Item_Melody_TimeSong")]},
    {"id": "storms", "kind": "stage", "levels": [g("Item_Melody_StormSong")]},
    {"id": "minuet", "kind": "stage", "levels": [g("Item_Melody_ForestMinuet")]},
    {"id": "bolero", "kind": "stage", "levels": [g("Item_Melody_FireBolero")]},
    {"id": "serenade", "kind": "stage", "levels": [g("Item_Melody_WaterSerenade")]},
    {"id": "requiem", "kind": "stage", "levels": [g("Item_Melody_SpiritRequiem")]},
    {"id": "nocturne", "kind": "stage", "levels": [g("Item_Melody_ShadowNocturne")]},
    {"id": "prelude", "kind": "stage", "levels": [g("Item_Melody_LightPrelude")]},
]


def all_flags() -> list[str]:
    seen: dict[str, None] = {}
    for r in RULES:
        for lvl in r.get("levels", []):
            for f in lvl:
                seen[f] = None
        for f in r.get("ints", []) + r.get("flags", []):
            seen[f] = None
    return list(seen)


# --------------------------------------------------------------------------------------------------------------
# État partagé (lu par le serveur HTTP)
# --------------------------------------------------------------------------------------------------------------
STATE = {"connected": False, "error": "démarrage…", "flags": {}, "invalid": [], "game": {}, "updated": 0.0, "demo": False}
LOCK = threading.Lock()


def set_state(**kw):
    with LOCK:
        STATE.update(kw)


def log(msg: str):
    print(time.strftime("[%H:%M:%S] ") + msg, flush=True)


# --------------------------------------------------------------------------------------------------------------
# Client du pipe de contrôle de Longshot
# --------------------------------------------------------------------------------------------------------------
class Pipe:
    """Une connexion au pipe de contrôle. Lecture avec délai maximum (jamais bloquée si le jeu est à l'écran titre)."""

    def __init__(self, name: str):
        self.buf = b""
        self.n = 0
        if os.name == "nt":
            path = name if name.startswith("\\\\") else rf"\\.\pipe\{name}"
            self.f = open(path, "r+b", buffering=0)
            self.s = None
        else:
            self.s = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
            self.s.connect(name)
            self.f = None

    def close(self):
        for h in (self.f, self.s):
            try:
                if h:
                    h.close()
            except OSError:
                pass

    def _send(self, data: bytes):
        if self.f:
            self.f.write(data)
        else:
            self.s.sendall(data)

    def _fill(self, deadline: float):
        if self.f:  # Windows : on ne lit que ce qui est disponible (PeekNamedPipe), sans jamais bloquer
            import ctypes
            import msvcrt
            handle = msvcrt.get_osfhandle(self.f.fileno())
            while True:
                avail = ctypes.c_ulong(0)
                if not ctypes.windll.kernel32.PeekNamedPipe(handle, None, 0, None, ctypes.byref(avail), None):
                    raise ConnectionError("Longshot a fermé le pipe")
                if avail.value:
                    self.buf += self.f.read(min(avail.value, 65536))
                    return
                if time.time() > deadline:
                    raise TimeoutError("pas de réponse")
                time.sleep(0.004)
        self.s.settimeout(max(0.01, deadline - time.time()))
        try:
            chunk = self.s.recv(65536)
        except socket.timeout:
            raise TimeoutError("pas de réponse")
        if not chunk:
            raise ConnectionError("Longshot a fermé le pipe")
        self.buf += chunk

    def line(self, timeout: float = 5.0) -> dict:
        deadline = time.time() + timeout
        while b"\n" not in self.buf:
            self._fill(deadline)
        raw, self.buf = self.buf.split(b"\n", 1)
        return json.loads(raw)

    def call(self, cmd: str, on_event, timeout: float = 5.0, **args) -> dict:
        self.n += 1
        mid = self.n
        self._send((json.dumps({"id": mid, "cmd": cmd, **args}) + "\n").encode())
        deadline = time.time() + timeout
        while True:
            msg = self.line(max(0.05, deadline - time.time()))
            if "event" in msg:
                on_event(msg)
            elif msg.get("id") == mid:
                return msg


def on_event(msg: dict):
    if msg.get("event") not in ("game", "oot"):
        return
    game = msg.get("game") or {}
    flags = {HEXNAMES.get(k, k): v for k, v in (game.get("flags") or {}).items()}
    with LOCK:
        STATE["flags"].update(flags)
        STATE["game"] = {k: game.get(k) for k in ("map", "age", "life", "max_life", "rupees") if k in game}
        STATE["updated"] = time.time()


GROUP = 60   # Longshot : 64 noms de drapeaux au plus par abonnement
MAXNAME = 47  # ... de 47 caractères au plus ; un nom plus long s'écrit « 0x » + hash MurmurHash3 (8 chiffres hexa)
HEXNAMES: dict[str, str] = {}   # "0x1234ABCD" -> nom complet


def murmur3_32(text: str, seed: int = 0) -> int:
    data = text.encode("utf-8")
    c1, c2, h = 0xCC9E2D51, 0x1B873593, seed
    for i in range(len(data) // 4):
        k = int.from_bytes(data[4 * i:4 * i + 4], "little")
        k = (k * c1) & 0xFFFFFFFF
        k = ((k << 15) | (k >> 17)) & 0xFFFFFFFF
        k = (k * c2) & 0xFFFFFFFF
        h ^= k
        h = ((h << 13) | (h >> 19)) & 0xFFFFFFFF
        h = (h * 5 + 0xE6546B64) & 0xFFFFFFFF
    tail = data[len(data) & ~3:]
    if tail:
        k = int.from_bytes(tail, "little")
        k = (k * c1) & 0xFFFFFFFF
        k = ((k << 15) | (k >> 17)) & 0xFFFFFFFF
        k = (k * c2) & 0xFFFFFFFF
        h ^= k
    h ^= len(data)
    h ^= h >> 16
    h = (h * 0x85EBCA6B) & 0xFFFFFFFF
    h ^= h >> 13
    h = (h * 0xC2B2AE35) & 0xFFFFFFFF
    h ^= h >> 16
    return h


def wire_name(name: str) -> str:
    if len(name) <= MAXNAME:
        return name
    hx = f"0x{murmur3_32(name):08X}"
    HEXNAMES[hx] = name
    HEXNAMES[hx.lower()] = name
    return hx


def read_group(pipe_name: str, names: list[str], event_name: list[str]) -> bool:
    """Une connexion, un abonnement (<= 64 drapeaux), le premier relevé, puis on referme.
    Plusieurs abonnements en même temps ne sont pas tous servis par Longshot : on interroge donc les groupes
    l'un après l'autre. Renvoie False si le jeu n'a envoyé aucun relevé (écran titre)."""
    deadline = time.time() + 3.0
    while True:   # entre deux clients le pipe disparaît brièvement : on réessaie un peu
        try:
            p = Pipe(pipe_name)
            break
        except OSError:
            if time.time() > deadline:
                raise
            time.sleep(0.1)
    try:
        reply = p.call("subscribe", on_event, events=[event_name[0]], every=1, flags=[wire_name(x) for x in names], changes=False)
        if not reply.get("ok") and "bad_request" in json.dumps(reply) and event_name[0] == "game":
            event_name[0] = "oot"   # Longshot 3
            reply = p.call("subscribe", on_event, events=["oot"], every=1, flags=[wire_name(x) for x in names], changes=False)
        if not reply.get("ok"):
            log(f"abonnement refusé : {reply.get('error')}: {reply.get('message')}")
            return True
        try:
            while True:
                msg = p.line(3.0)
                if msg.get("event") in ("game", "oot"):
                    on_event(msg)
                    return True
        except TimeoutError:
            return False
    finally:
        p.close()


def pipe_loop(pipe_name: str, every: int):
    groups = [all_flags()[i:i + GROUP] for i in range(0, len(all_flags()), GROUP)]
    event_name = ["game"]
    announced = False
    while True:
        try:
            ingame = True
            for names in groups:
                ingame = read_group(pipe_name, names, event_name) and ingame
                if not ingame:
                    break
            if not announced:
                log(f"Longshot connecté : {len(all_flags())} drapeaux lus en {len(groups)} groupes")
                announced = True
            set_state(connected=True, error="" if ingame else "Longshot connecté mais aucune partie en cours (écran titre ?)")
            time.sleep(1.0 if ingame else 2.0)
        except (OSError, ConnectionError, ValueError) as exc:
            announced = False
            set_state(connected=False, error=f"Longshot injoignable ({exc.__class__.__name__}) : lance Longshot avec HOS_CONTROL={pipe_name}")
            time.sleep(2)


# --------------------------------------------------------------------------------------------------------------
# Mode démo : faux jeu qui ramasse des objets les uns après les autres
# --------------------------------------------------------------------------------------------------------------
def demo_loop():
    steps = [
        {"IsGet.Item_Boomerang": True}, {"IsGet.Item_Hookshot": True}, {"IsGet.Item_Medal_Forest": True},
        {"IsGet.Item_BombBag_Small": True}, {"IsGet.Item_Melody_SariaSong": True}, {"PouchData.Item_Token_Gold.StockNum": 5},
        {"IsGet.Item_BombBag_Medium": True}, {"IsGet.Item_Longshot": True}, {"PouchData.Item_Token_Gold.StockNum": 12},
        {"IsGet.Item_Wallet_Medium": True}, {"IsGet.Item_FairyBless_MPDouble": True}, {"IsGet.Item_Gauntlet_Silver": True},
    ]
    set_state(connected=True, error="", demo=True, invalid=[])
    log("MODE DÉMO : un objet est « ramassé » toutes les 4 secondes (aucun jeu nécessaire)")
    time.sleep(2)
    for s in steps:
        with LOCK:
            STATE["flags"].update(s)
            STATE["updated"] = time.time()
        log(f"démo : {list(s.items())[0]}")
        time.sleep(4)
    log("démo terminée (les objets restent « ramassés »)")


# --------------------------------------------------------------------------------------------------------------
# Serveur HTTP local (uniquement 127.0.0.1)
# --------------------------------------------------------------------------------------------------------------
APP_DIR = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))   # dossier du tracker (exe : contenu embarqué)


# Émulateurs : les scripts du dossier lua/ écrivent la mémoire du jeu dans un fichier, relu ici
LUA_GAMES = {"/z1": ("z1_state.txt", "Z1", 0x20), "/ootr": ("ootr_state.txt", "OOTR", (0x140E, 0xD2)), "/mm": ("mm_state.txt", "MM", (0x1764, 0xE4)), "/tmcr": ("tmcr_state.txt", "TMCR", 0x440), "/ladxr": ("ladxr_state.txt", "LADX", 0x610), "/oosr": ("oosr_state.txt", "OOSR", 0x500), "/ooar": ("ooar_state.txt", "OOAR", 0x500), "/z2r": ("z2r_state.txt", "Z2R", (0x1A4, 0x1B1)), "/str": ("str_state.txt", "STR", 0x677), "/phr": ("ph_state.txt", "PH", 0x1D9), "/ootxmm": ("ootxmm_state.txt", "OOTXMM", 0x2B86), "/dk64": ("dk64_state.txt", "DK64", 0x281)}   # fichier, entête, octets


def lua_state(name: str, tag: str, size: int | tuple) -> dict:
    sizes = size if isinstance(size, tuple) else (size,)   # plusieurs tailles : ancien et nouveau script
    path = os.path.join(os.environ.get("APPDATA", os.path.expanduser("~")), "WillxTracker", name)
    try:
        age = time.time() - os.path.getmtime(path)
        with open(path, encoding="ascii", errors="replace") as fh:
            data = "|".join(f"[0-9a-f]{{{n * 2}}}" for n in sizes)
            m = re.fullmatch(rf"{tag} ([0-9a-f]{{2}}) ({data}) END", fh.read().strip())
    except OSError:
        return {"fresh": False}
    if not m or age > 3:   # script arrêté, émulateur en pause ou fermé
        return {"fresh": False}
    return {"fresh": True, "mode": int(m[1], 16), "ram": m[2]}


class Handler(BaseHTTPRequestHandler):
    def _send(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.end_headers()

    def do_POST(self):
        # écrit un fichier sur le PC : réservé aux pages du tracker (un autre site est refusé)
        port = self.server.server_address[1]
        ours = (f"http://127.0.0.1:{port}", f"http://localhost:{port}")
        if (self.path != "/longshot-setup" or self.headers.get("Origin") not in ours
                or self.headers.get("X-WillxTracker") != "1"):
            self._send({"ok": False, "message": "refusé"}, 403)
            return
        self._send(longshot_setup.install())

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/map":
            self._send({"rules": RULES})
        elif path == "/tp":
            src = self.path.partition("src=")[2].split("&")[0]
            self._send(tp_dolphin.state(src if src in ("wii", "wifi") else "dolphin"))
        elif path == "/ww":
            self._send(ww_dolphin.state())
        elif path == "/lasr":
            self._send(las_save.state())
        elif path == "/ss":
            query = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)
            src = (query.get("src") or [""])[0]
            self._send(ss_dolphin.state(src if src in ("wifi", "wifiap") else "dolphin", (query.get("ip") or [""])[0]))
        elif path in LUA_GAMES:
            self._send(lua_state(*LUA_GAMES[path]))
        elif path == "/state":
            with LOCK:
                self._send(dict(STATE))
        else:
            self._static(path)

    def _static(self, path):
        """Sert le tracker lui-même (index.html + items/) pour l'exécutable tout-en-un."""
        import mimetypes
        from urllib.parse import unquote
        rel = "index.html" if path in ("/", "") else unquote(path).lstrip("/")
        full = os.path.normpath(os.path.join(APP_DIR, rel))
        if not full.startswith(os.path.normpath(APP_DIR) + os.sep) or not os.path.isfile(full) or full.endswith(".py"):
            self._send({"name": "WillxTracker auto-tracking bridge", "endpoints": ["/state", "/map"]}, 404)
            return
        with open(full, "rb") as fh:
            body = fh.read()
        self.send_response(200)
        self.send_header("Content-Type", mimetypes.guess_type(full)[0] or "application/octet-stream")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *a):
        pass


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--pipe", default="1", help="valeur de HOS_CONTROL de Longshot (défaut : 1)")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--every", type=int, default=30, help="échantillonnage en images de jeu (défaut 30 ≈ 0,5 s)")
    ap.add_argument("--demo", action="store_true", help="faux jeu pour tester le tracker")
    ap.add_argument("--no-browser", action="store_true", help="n'ouvre pas le tracker dans le navigateur")
    a = ap.parse_args()
    try:
        server = ThreadingHTTPServer(("127.0.0.1", a.port), Handler)
    except OSError as exc:
        print(f"Port {a.port} occupé ({exc}). Le pont tourne peut-être déjà ?")
        return 1
    threading.Thread(target=server.serve_forever, daemon=True).start()
    log(f"Pont d'auto-tracking prêt sur http://127.0.0.1:{a.port}  (Ctrl+C pour arrêter)")
    target = demo_loop if a.demo else (lambda: pipe_loop(a.pipe, a.every))
    if not a.demo:
        log(f"Cherche Longshot sur le pipe « {a.pipe} » (Longshot doit être lancé avec HOS_CONTROL={a.pipe})")
    threading.Thread(target=target, daemon=True).start()
    if not a.no_browser and os.path.isfile(os.path.join(APP_DIR, "index.html")):
        import webbrowser
        webbrowser.open(f"http://127.0.0.1:{a.port}/")
        log("Tracker ouvert dans ton navigateur. Garde cette fenêtre ouverte pendant que tu joues.")
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        return 0


if __name__ == "__main__":
    sys.exit(main())
