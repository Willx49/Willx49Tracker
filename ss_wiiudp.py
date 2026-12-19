"""Auto-tracking de Skyward Sword sur CONSOLE (Wi-Fi), sans Archipelago.

Le randomizer Archipelago de SS peut ajouter au jeu un petit serveur UDP (option « Use Wii UDP Socket » avant de
générer l'iso). Ce serveur, dans le jeu lui-même, renvoie le contenu de la mémoire à qui le demande. Ici on lui parle
comme le fait le client Archipelago, mais seulement pour LIRE : ce module n'écrit jamais dans la console.

Protocole (UDP, port 43673 de la Wii) :
  - bonjour : 00 + IP du PC (4 octets) + port UDP du PC (2 octets, grand-boutiste) ; la Wii répond quelque chose ;
  - lecture : 01 + adresse (4 octets) + taille (4 octets) + somme (total des octets précédents, modulo 256) ;
    la Wii répond exactement `taille` octets (le client Archipelago lit par blocs de 32 octets au plus) ;
  - 05 : le PC dit qu'il part.
"""
from __future__ import annotations

import ipaddress
import socket
import struct
import threading
import time

PORT = 43673
CHUNK = 32          # protocole Archipelago : blocs de 32 octets
NET_CHUNK = 480     # protocole « patch réseau » : jusqu'à 500 octets par réponse
STATIC = ((0x805116F4, 0x1FF * 2),)   # table des objets du jeu : elle ne change jamais, on ne la lit qu'une fois


class Link:
    def __init__(self, ip: str, proto: str = "net"):
        self.ip = ip
        self.proto = proto          # "net" = patch réseau du randomizer régulier ; "ap" = iso Archipelago
        self.seq = 0
        self.sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        self.sock.settimeout(1.0)
        self.sock.connect((ip, PORT))
        host, port = self.sock.getsockname()
        self.cache: dict[tuple[int, int], bytes] = {}
        try:
            hello = socket.inet_aton(host) + struct.pack(">H", port)
            if proto == "net":
                self._net(0x00, hello, 1, retries=1)
            else:
                self._ask(b"\x00" + hello, None, retries=1)
        except OSError:
            self.close()
            raise

    def _ask(self, command: bytes, expected: int | None, retries: int = 2) -> bytes:
        last = TimeoutError("pas de réponse")
        for attempt in range(retries + 1):
            self.sock.settimeout(0.001)
            try:   # on jette les réponses en retard d'une requête précédente
                while self.sock.recv(2048):
                    pass
            except (socket.timeout, BlockingIOError, ConnectionError):
                pass
            self.sock.settimeout(1.0)
            try:
                self.sock.send(command)
                data = self.sock.recv(2048)
            except (socket.timeout, ConnectionError) as e:
                last = e
                time.sleep(0.1 * (2 ** attempt))
                continue
            if expected is None and data:
                return data
            if data and len(data) == expected:
                return data
            last = OSError("réponse inattendue")
        raise OSError(str(last))

    def _net(self, kind: int, payload: bytes, expected: int, retries: int = 2) -> bytes:
        """Protocole du patch réseau : seq(2) + type(1) + données ; réponse = seq(2) + données."""
        last = TimeoutError("pas de réponse")
        for attempt in range(retries + 1):
            self.seq = (self.seq + 1) & 0xFFFF
            msg = struct.pack(">HB", self.seq, kind) + payload
            self.sock.settimeout(0.001)
            try:
                while self.sock.recv(2048):
                    pass
            except (socket.timeout, BlockingIOError, ConnectionError):
                pass
            self.sock.settimeout(1.0)
            try:
                self.sock.send(msg)
                data = self.sock.recv(2048)
            except (socket.timeout, ConnectionError) as e:
                last = e
                time.sleep(0.1 * (2 ** attempt))
                continue
            if len(data) >= 2 and struct.unpack(">H", data[:2])[0] == self.seq:
                body = data[2:]
                if len(body) == expected:
                    return body
                last = OSError("adresse refusée ou réponse inattendue")
            else:
                last = OSError("réponse d'une autre requête")
        raise OSError(str(last))

    def read(self, address: int, size: int) -> bytes:
        for start, length in STATIC:
            if start <= address and address + size <= start + length:
                if (start, length) not in self.cache:
                    self.cache[(start, length)] = self._raw(start, length)
                return self.cache[(start, length)][address - start:address - start + size]
        return self._raw(address, size)

    def _raw(self, address: int, size: int) -> bytes:
        out = b""
        if self.proto == "net":
            while len(out) < size:
                n = min(NET_CHUNK, size - len(out))
                out += self._net(0x01, struct.pack(">IH", address + len(out), n), n)
            return out
        while len(out) < size:
            n = min(CHUNK, size - len(out))
            cmd = struct.pack(">BII", 0x01, address + len(out), n)
            out += self._ask(cmd + bytes([sum(cmd) & 0xFF]), n)
        return out

    def close(self):
        try:
            if self.proto == "net":
                self.seq = (self.seq + 1) & 0xFFFF
                self.sock.send(struct.pack(">HB", self.seq, 0x05))
            else:
                self.sock.send(b"\x05")
        except OSError:
            pass
        self.sock.close()


class Memory:
    def __init__(self, link: Link):
        self.link = link

    def read(self, address: int, size: int) -> bytes:
        return self.link.read(address, size)


def valid_ip(text: str) -> str | None:
    """L'adresse de la Wii doit être sur le réseau local : jamais une adresse d'Internet."""
    try:
        ip = ipaddress.ip_address(text.strip())
    except ValueError:
        return None
    return str(ip) if ip.version == 4 and (ip.is_private or ip.is_loopback) else None


_lock = threading.Lock()
_link: Link | None = None
_next_try = 0.0


def close() -> None:
    global _link
    with _lock:
        if _link:
            _link.close()
        _link = None


def state(ip: str, read_game, proto: str = "net") -> dict:
    """Réponse de /ss pour la console en Wi-Fi. why : wifi (pas de réponse), wifiip (adresse manquante ou refusée), game, title."""
    global _link, _next_try
    ip = valid_ip(ip or "")
    if not ip:
        return {"fresh": False, "why": "wifiip"}
    with _lock:
        if _link is not None and (_link.ip != ip or _link.proto != proto):
            _link.close()
            _link = None
        if _link is None:
            if time.time() < _next_try:
                return {"fresh": False, "why": "wifi"}
            _next_try = time.time() + 3
            try:
                _link = Link(ip, proto)
            except OSError:
                _link = None
                return {"fresh": False, "why": "wifi"}
        try:
            return read_game(Memory(_link))
        except OSError as e:
            if str(e) == "autre jeu":
                return {"fresh": False, "why": "game"}
            _link.close()
            _link = None
            return {"fresh": False, "why": "wifi"}
