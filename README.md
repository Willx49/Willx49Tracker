# WillxTracker

Trackers d'objets et de cartes pour les randomizers (surtout Zelda), avec auto-tracking.
Chaque tracker est une page HTML ; une application de bureau (pywebview) les affiche.

## Lancer depuis le code

```powershell
pip install pywebview zstandard
python WillxTracker_app.py
```

Dans le navigateur, sans la fenêtre : `python autotrack_bridge.py`.

## Construire l'exécutable

```powershell
pip install pyinstaller pywebview zstandard
$adds = Get-ChildItem *.html, *.js | ForEach-Object { "--add-data"; "$($_.Name);." }
pyinstaller --noconfirm --onefile --windowed --name WillxTracker --icon WillxTracker.ico --add-data "items;items" --add-data "launcher_bg.png;." @adds WillxTracker_app.py
```

L'exécutable est créé dans `dist\`.

## Auto-tracking

- **Archipelago** : bouton « Archipelago » du tracker (serveur, nom du joueur, mot de passe). Il lit seulement la partie.
- **BizHawk** : scripts dans `lua/`.
- **Dolphin / Longshot** : par le pont local `autotrack_bridge.py`.

## Droits

Projet personnel, non affilié à Nintendo ni aux auteurs des randomizers. Les jeux, leurs noms et leurs images
appartiennent à leurs propriétaires ; certaines tables et données viennent de packs de trackers communautaires,
qui restent à leurs auteurs. Aucun jeu (ROM) n'est fourni.
