#!/usr/bin/env python3
"""WillxTracker : application de bureau (fenêtre native) = tracker + auto-tracking Longshot.

Lance le pont local (autotrack_bridge) en arrière-plan et affiche le tracker dans sa propre fenêtre.
Fermer la fenêtre arrête tout. Les données du tracker sont enregistrées dans %APPDATA%\\WillxTracker.
Options : --pipe NOM (HOS_CONTROL de Longshot, défaut 1), --demo (faux jeu pour tester)."""
import argparse
import os
import sys
import threading
from http.server import ThreadingHTTPServer

import webview

import autotrack_bridge as bridge
import longshot_setup
import updater

PORT = 8765
WINDOW = None   # la fenêtre, pour l'API de taille (module-level : pywebview n'explore pas cet objet)


class SizeApi:
    """Appelée par la page (options_btn.js) : lit / règle la taille de la fenêtre et la verrouille."""

    def get_size(self):
        return [int(WINDOW.width), int(WINDOW.height)]

    def set_size(self, w, h):
        WINDOW.resize(max(220, int(w)), max(300, int(h)))
        return True

    def set_lock(self, locked):
        """Verrouillé : le bord de la fenêtre ne peut plus être tiré (et plus de bouton agrandir)."""
        try:
            from System import Action
            from System.Windows.Forms import FormBorderStyle
            form = WINDOW.native

            def apply():
                form.FormBorderStyle = FormBorderStyle.FixedSingle if locked else FormBorderStyle.Sizable
                form.MaximizeBox = not locked
            form.Invoke(Action(apply))
            return True
        except Exception:
            return False


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--pipe", default="1")
    ap.add_argument("--every", type=int, default=30)
    ap.add_argument("--demo", action="store_true")
    a = ap.parse_args()

    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), bridge.Handler)
    except OSError:
        webview.create_window("WillxTracker", html="<body style='font:16px sans-serif;padding:24px'>"
                              "WillxTracker est déjà ouvert (le port 8765 est occupé).<br>Ferme l'autre fenêtre puis relance.</body>",
                              width=460, height=200)
        webview.start()
        return 1
    threading.Thread(target=server.serve_forever, daemon=True).start()
    target = bridge.demo_loop if a.demo else (lambda: bridge.pipe_loop(a.pipe, a.every))
    threading.Thread(target=target, daemon=True).start()

    global WINDOW
    window = WINDOW = webview.create_window("WillxTracker", f"http://127.0.0.1:{PORT}/", js_api=SizeApi(),
                                            width=540, height=920, min_size=(220, 300), background_color="#111111")

    def pick_folder():
        chosen = window.create_file_dialog(webview.FOLDER_DIALOG)
        return chosen[0] if chosen else None

    longshot_setup.PICK_FOLDER = pick_folder
    data = os.path.join(os.environ.get("APPDATA", os.path.expanduser("~")), "WillxTracker")
    os.makedirs(data, exist_ok=True)
    exe = updater.installed_exe()
    ready = threading.Event()

    def look_for_update():
        try:
            tag = updater.download(exe)
            if tag:
                ready.set()
                window.set_title(f"WillxTracker – mise à jour {tag} installée à la fermeture")
        except Exception:
            pass   # pas d'internet, GitHub injoignable... : on réessaiera au prochain lancement

    if exe:
        updater.cleanup(exe)
        window.events.shown += lambda: threading.Thread(target=look_for_update, daemon=True).start()
    webview.start(private_mode=False, storage_path=data)   # bloque jusqu'à la fermeture de la fenêtre
    if ready.is_set():
        updater.apply(exe)   # en dernier : plus rien n'est lu dans l'ancien exe après ça
    return 0


if __name__ == "__main__":
    sys.exit(main())
