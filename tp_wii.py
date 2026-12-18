"""Auto-tracking de Twilight Princess sur CONSOLE : la Wii envoie la mémoire du jeu au PC.
Auto-tracking TPR créé par Menou (module de la Wii et protocole) ; ici seulement le côté PC.

Deux liaisons, même protocole (celui du module TPR de la Wii, relevé dans « TPR Map Tracker ») :
  - câble : adaptateur USB Gecko (puce FTDI), port COM à 115200 bauds 8N1 ;
  - Wi-Fi : la Wii répond à une recherche UDP (port 41928) puis on se connecte en TCP.
Trame envoyée : A5, commande, longueur, données, somme.  Réponse : 5A, commande|80, longueur (2 octets),
données, somme (somme = total des octets après le premier, modulo 256).
Commande 1 = bonjour (« TPRW », version, identifiant du jeu), commande 2 = lire la mémoire (adresse 4 octets +
taille 2 octets, 4096 octets au plus).  Lecture seule : on ne demande jamais d'écrire dans la console.
"""
from __future__ import annotations

import ctypes
import os
import socket
import struct
import threading
import time

DISCOVERY_PORT = 41928
DISCOVERY_MAGIC = b"TPRQ"
HELLO_MAGIC = b"TPRW"
CHUNK = 4096


class LinkError(OSError):
    pass


def _checksum(data: bytes) -> int:
    return sum(data) & 0xFF


def build_request(cmd: int, payload: bytes = b"") -> bytes:
    body = bytes([cmd, len(payload)]) + payload
    return bytes([0xA5]) + body + bytes([_checksum(body)])


class Link:
    """Une liaison ouverte avec la Wii. Les sous-classes fournissent write() et read_some()."""

    version = 0
    game = ""

    def write(self, data: bytes) -> None:
        raise NotImplementedError

    def read_some(self, n: int) -> bytes:   # 1 à n octets, ou TimeoutError
        raise NotImplementedError

    def close(self) -> None:
        pass

    def purge(self) -> None:
        pass

    def read_exact(self, n: int) -> bytes:
        out = b""
        while len(out) < n:
            out += self.read_some(n - len(out))
        return out

    def request(self, cmd: int, payload: bytes, expected: int) -> bytes:
        self.purge()
        self.write(build_request(cmd, payload))
        deadline = time.monotonic() + 1.5
        while True:
            b = self.read_some(1)
            if time.monotonic() > deadline:
                raise TimeoutError("délai dépassé")
            if b[0] == 0x5A:
                break
        head = self.read_exact(3)
        length = (head[1] << 8) | head[2]
        rest = self.read_exact(length + 1)
        if (head[0] + head[1] + head[2] + sum(rest[:length])) & 0xFF != rest[length]:
            raise LinkError("somme de contrôle")
        if head[0] != (cmd | 0x80) or length != expected:
            raise LinkError("réponse inattendue")
        return rest[:length]

    def hello(self) -> bool:
        data = self.request(1, b"", 12)
        if data[:4] != HELLO_MAGIC:
            return False
        self.version = data[4]
        self.game = data[6:12].decode("ascii", "replace").rstrip("\0")
        return True


# ---------- câble : port COM (USB Gecko) via l'API Windows, sans bibliothèque en plus ----------
class _DCB(ctypes.Structure):
    _fields_ = [("DCBlength", ctypes.c_uint32), ("BaudRate", ctypes.c_uint32), ("flags", ctypes.c_uint32),
                ("wReserved", ctypes.c_uint16), ("XonLim", ctypes.c_uint16), ("XoffLim", ctypes.c_uint16),
                ("ByteSize", ctypes.c_uint8), ("Parity", ctypes.c_uint8), ("StopBits", ctypes.c_uint8),
                ("XonChar", ctypes.c_char), ("XoffChar", ctypes.c_char), ("ErrorChar", ctypes.c_char),
                ("EofChar", ctypes.c_char), ("EvtChar", ctypes.c_char), ("wReserved1", ctypes.c_uint16)]


class _Timeouts(ctypes.Structure):
    _fields_ = [("ReadIntervalTimeout", ctypes.c_uint32), ("ReadTotalTimeoutMultiplier", ctypes.c_uint32),
                ("ReadTotalTimeoutConstant", ctypes.c_uint32), ("WriteTotalTimeoutMultiplier", ctypes.c_uint32),
                ("WriteTotalTimeoutConstant", ctypes.c_uint32)]


class SerialLink(Link):
    def __init__(self, port: str):
        k = self.k = ctypes.WinDLL("kernel32", use_last_error=True)
        k.CreateFileW.restype = ctypes.c_void_p
        k.CreateFileW.argtypes = [ctypes.c_wchar_p, ctypes.c_uint32, ctypes.c_uint32, ctypes.c_void_p,
                                  ctypes.c_uint32, ctypes.c_uint32, ctypes.c_void_p]
        k.CloseHandle.argtypes = [ctypes.c_void_p]
        for name in ("GetCommState", "SetCommState", "SetCommTimeouts"):
            getattr(k, name).argtypes = [ctypes.c_void_p, ctypes.c_void_p]
        k.PurgeComm.argtypes = [ctypes.c_void_p, ctypes.c_uint32]
        k.ReadFile.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_uint32, ctypes.c_void_p, ctypes.c_void_p]
        k.WriteFile.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_uint32, ctypes.c_void_p, ctypes.c_void_p]
        h = k.CreateFileW("\\\\.\\" + port, 0xC0000000, 0, None, 3, 0, None)   # lecture + écriture, existant
        if h in (None, ctypes.c_void_p(-1).value):
            raise LinkError(f"{port} : impossible d'ouvrir le port")
        self.h, self.port = h, port
        try:
            dcb = _DCB()
            dcb.DCBlength = ctypes.sizeof(_DCB)
            if not k.GetCommState(h, ctypes.byref(dcb)):
                raise LinkError(f"{port} : état du port illisible")
            dcb.BaudRate, dcb.ByteSize, dcb.Parity, dcb.StopBits = 115200, 8, 0, 0
            dcb.flags = 1 | (1 << 4) | (1 << 12)   # binaire, DTR et RTS allumés, aucun contrôle de flux
            to = _Timeouts(0, 0, 600, 0, 600)
            if not k.SetCommState(h, ctypes.byref(dcb)) or not k.SetCommTimeouts(h, ctypes.byref(to)):
                raise LinkError(f"{port} : réglage du port impossible")
            self.purge()
        except Exception:
            self.close()
            raise

    def purge(self):
        self.k.PurgeComm(self.h, 0x8 | 0x2)   # vide la réception

    def write(self, data: bytes):
        done = ctypes.c_uint32()
        if not self.k.WriteFile(self.h, data, len(data), ctypes.byref(done), None) or done.value != len(data):
            raise LinkError("écriture impossible")

    def read_some(self, n: int) -> bytes:
        buf, got = ctypes.create_string_buffer(n), ctypes.c_uint32()
        if not self.k.ReadFile(self.h, buf, n, ctypes.byref(got), None):
            raise LinkError("lecture impossible")
        if got.value == 0:
            raise TimeoutError("délai dépassé")
        return buf.raw[:got.value]

    def close(self):
        if self.h:
            self.k.CloseHandle(self.h)
            self.h = None


def ftdi_ports() -> list[str]:
    """Ports COM des adaptateurs FTDI (USB Gecko), retrouvés dans le registre Windows."""
    import winreg
    found = []
    for root in (r"SYSTEM\CurrentControlSet\Enum\FTDIBUS", r"SYSTEM\CurrentControlSet\Enum\USB"):
        try:
            top = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, root)
        except OSError:
            continue
        with top:
            for i in range(winreg.QueryInfoKey(top)[0]):
                dev = winreg.EnumKey(top, i)
                if "VID_0403" not in dev:
                    continue
                try:
                    with winreg.OpenKey(top, dev) as d:
                        for j in range(winreg.QueryInfoKey(d)[0]):
                            inst = winreg.EnumKey(d, j)
                            try:
                                with winreg.OpenKey(d, inst + "\\Device Parameters") as p:
                                    name = winreg.QueryValueEx(p, "PortName")[0]
                            except OSError:
                                continue
                            if isinstance(name, str) and name.upper().startswith("COM") and name not in found:
                                found.append(name)
                except OSError:
                    continue
    return found


# ---------- Wi-Fi : recherche UDP puis TCP ----------
class NetLink(Link):
    def __init__(self, ip: str, port: int):
        self.sock = socket.create_connection((ip, port), timeout=3)
        self.sock.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
        self.sock.settimeout(1.5)
        self.ip = ip

    def write(self, data: bytes):
        self.sock.sendall(data)

    def read_some(self, n: int) -> bytes:
        try:
            data = self.sock.recv(n)
        except socket.timeout:
            raise TimeoutError("délai dépassé")
        if not data:
            raise LinkError("connexion fermée par la Wii")
        return data

    def close(self):
        try:
            self.sock.close()
        except OSError:
            pass


def _broadcast_addresses() -> list[str]:
    """255.255.255.255 + l'adresse de diffusion de chaque carte réseau IPv4 (les routeurs la bloquent parfois)."""
    out = ["255.255.255.255"]
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ip = info[4][0]
            if ip.startswith("127."):
                continue
            a = ip.split(".")
            out.append(".".join(a[:3] + ["255"]))   # masque /24 : le cas des box domestiques
    except OSError:
        pass
    return list(dict.fromkeys(out))


def discover(last_ip: str | None):
    """(adresse IP, port TCP) de la Wii qui répond, ou None."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.setsockopt(socket.SOL_SOCKET, socket.SO_BROADCAST, 1)
        s.bind(("", 0))
        s.settimeout(0.4)
        targets = ([last_ip] if last_ip else []) + _broadcast_addresses()
        for t in targets:
            try:
                s.sendto(DISCOVERY_MAGIC, (t, DISCOVERY_PORT))
            except OSError:
                pass
        end = time.monotonic() + 1.2
        while time.monotonic() < end:
            try:
                data, addr = s.recvfrom(512)
            except socket.timeout:
                continue
            except OSError:
                break
            if len(data) >= 14 and data[:4] == HELLO_MAGIC:
                return addr[0], (data[12] << 8) | data[13]
    finally:
        s.close()
    return None


# ---------- la mémoire de la console, comme celle de Dolphin pour tp_dolphin.read_game ----------
class Memory:
    def __init__(self, link: Link):
        self.link = link

    def read(self, address: int, size: int) -> bytes:
        out = b""
        while len(out) < size:
            n = min(CHUNK, size - len(out))
            try:
                out += self.link.request(2, struct.pack(">IH", address + len(out), n), n)
            except (OSError, TimeoutError) as e:
                raise OSError(str(e))
        return out


_lock = threading.Lock()
_link: Link | None = None
_kind = ""
_next_scan = 0.0
_last_ip: str | None = None


def close() -> None:
    global _link, _kind
    with _lock:
        if _link:
            _link.close()
        _link, _kind = None, ""


def _connect(kind: str) -> Link | None:
    global _last_ip
    if kind == "wii":
        for port in ftdi_ports():
            link = None
            try:
                link = SerialLink(port)
                if link.hello():
                    return link
            except (OSError, TimeoutError):
                pass
            if link:
                link.close()
        return None
    found = discover(_last_ip)
    if not found:
        return None
    link = None
    try:
        link = NetLink(*found)
        if link.hello():
            _last_ip = found[0]
            return link
    except (OSError, TimeoutError):
        pass
    if link:
        link.close()
    return None


def state(kind: str, read_game) -> dict:
    """Réponse de /tp pour kind = « wii » (câble) ou « wifi ». {"fresh": False, "why": ...} tant que rien n'est lisible."""
    global _link, _kind, _next_scan
    if os.name != "nt" and kind == "wii":
        return {"fresh": False, "why": "windows"}
    with _lock:
        if _link is not None and _kind != kind:
            _link.close()
            _link, _kind = None, ""
        if _link is None:
            if time.time() < _next_scan:
                return {"fresh": False, "why": kind}
            _next_scan = time.time() + 3
            _link = _connect(kind)
            if _link is None:
                return {"fresh": False, "why": kind}
            _kind = kind
        try:
            return read_game(Memory(_link))
        except OSError as e:
            if str(e) == "autre jeu":
                return {"fresh": False, "why": "game"}
            _link.close()
            _link, _kind = None, ""
            return {"fresh": False, "why": kind}
