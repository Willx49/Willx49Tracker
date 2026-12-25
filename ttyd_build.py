# Fabrique ttyd_data.js et items/ttyd/ (icônes et cartes) à partir de :
#   - le pack PopTracker « ttyd_ap » (ZobeePlays, earthor1, PillarAngel) : images, cartes, emplacements
#   - l'apworld TTYD installé (jamesbrq, ArchipelagoTTYD) : noms, identifiants et règles de logique
# Usage : python -I ttyd_build.py <pack décompressé> <apworld décompressé (dossier ttyd)>
# Les deux dossiers sont seulement lus ; aucun code qu'ils contiennent n'est exécuté.
# Les cartes sont converties en JPG par ttyd_maps.ps1.
import glob, json, os, re, shutil, sys

PACK, APW = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "items", "ttyd")


def load(path):
    text = open(path, encoding="utf-8-sig").read()
    return json.loads(re.sub(r",(\s*[\]}])", r"\1", text))


# ---------- objets affichés : (nom Archipelago, image(s), maximum, légende) ----------
def I(name, img, mx=1, tag=""):
    return [name, img if isinstance(img, list) else [img], mx, tag]


ITEMS = {
    "stars": [[I(n + " Star", n + "Star", 1, str(i + 1)) for i, n in
               enumerate(["Diamond", "Emerald", "Gold", "Ruby", "Sapphire", "Garnet", "Crystal"])]],
    "partners": [[I("Goombella", "Goombella"), I("Koops", "Koops"), I("Flurrie", "Flurrie"), I("Yoshi", "GYoshi"),
                  I("Vivian", "Vivian"), I("Bobbery", "Bobbery"), I("Ms. Mowz", "Mowz")]],
    "moves": [[I("Progressive Boots", ["Boots", "SuperBoots", "UltraBoots"], 2), I("Progressive Hammer", ["Hammer", "SuperHammer", "UltraHammer"], 2),
               I("Plane Mode", "Plane"), I("Paper Mode", "Paper"), I("Tube Mode", "Tube"), I("Boat Mode", "Boat"),
               I("Strange Sack", "StrangeSack")]],
    "quest": [
        [I("Contact Lens", "ContactLens"), I("Sun Stone", "SunStone"), I("Moon Stone", "MoonStone"), I("Necklace", "Necklace"),
         I("Puni Orb", "PuniOrb"), I("Superbombomb", "Superbombomb"), I('The Letter "p"', "TheLetterP")],
        [I("Blimp Ticket", "BlimpTicket"), I("Old Letter", "OldLetter"), I("Chuckola Cola", "ChuckolaCola"),
         I("Coconut", "Coconut", 2), I("Skull Gem", "SkullGem"), I("Gate Handle", "GateHandle"), I("Wedding Ring", "WeddingRing")],
        [I("Train Ticket", "TrainTicket"), I("Autograph", "Autograph"), I("Ragged Diary", "RaggedDiary"), I("Blanket", "Blanket"),
         I("Vital Paper", "VitalPaper"), I("Galley Pot", "GalleyPot"), I("Briefcase", "Briefcase")],
        [I("Gold Ring", "GoldRing"), I("Shell Earrings", "ShellEarrings"), I("Goldbob Guide", "GoldbobGuide"), I("Cog", "Cog"),
         I("Cookbook", "Cookbook"), I("Star Piece", "StarPiece", 100), I("Shine Sprite", "ShineSprite", 40)],
    ],
    "keys": [
        [I("Castle Key", "CastleKey", 4, "Ch.1"), I("Black Key (Paper)", "BlackKey", 1, "Papier"), I("Red Key", "RedKey", 1, "Ch.2"),
         I("Blue Key", "BlueKey", 1, "Ch.2"), I("Storage Key 1", "StorageKey", 1, "Glitz 1"), I("Storage Key 2", "StorageKey", 1, "Glitz 2"),
         I("Shop Key", "ShopKey", 1, "Ch.4")],
        [I("Steeple Key", "SteepleKey1", 1, "Ch.4"), I("Black Key (Tube)", "BlackKey", 1, "Tube"), I("Grotto Key", "GrottoKey", 1, "Ch.5"),
         I("Black Key (Boat)", "BlackKey", 1, "Bateau"), I("Black Key (Plane)", "BlackKey", 1, "Avion"),
         I("Station Key 1", "StationKey1", 1, "Gare 1"), I("Station Key 2", "StationKey2", 1, "Gare 2")],
        [I("Elevator Key (Station)", "ElevatorKey", 1, "Gare"), I("Elevator Key 1", "ElevatorKey1", 1, "X 1"),
         I("Elevator Key 2", "ElevatorKey2", 1, "X 2"), I("Card Key 1", "CardKeyP", 1, "Carte 1"), I("Card Key 2", "CardKeyY", 1, "Carte 2"),
         I("Card Key 3", "CardKeyG", 1, "Carte 3"), I("Card Key 4", "CardKeyB", 1, "Carte 4")],
        [I("Palace Key", "PalaceKey", 3, "Palais"), I("Palace Key (Tower)", "PalaceKey(RiddleTower)", 8, "Tour"),
         I("Star Key", "StarKey", 1, "Étoile")],
    ],
}

apitems = load(os.path.join(APW, "json", "items.json"))
BADGE_NOT = {"Cookbook", "Champ's Belt", "Dubious Paper", "Gold Bar", "Gold Bar x3", "Strange Sack", "Ms. Mowz",
             "Shine Sprite", "Up Arrow", "Whacka Bump"}
BADGE_IMG = {"All or Nothing": "AllorNothing", "HP Drain (Badge)": "HPDrain", "P-Down, D-Up": "PdownDup",
             "P-Down, D-Up P": "PdownDupP", "P-Up, D-Down": "PupDdown", "P-Up, D-Down P": "PupDdownP"}
icons = {f[:-4] for f in os.listdir(os.path.join(PACK, "images", "items")) if f.endswith(".png")}
badges = []
for item in apitems:
    name = item["item_name"]
    if item["progression"] != "useful" or name in BADGE_NOT:
        continue
    img = BADGE_IMG.get(name, re.sub(r"[^A-Za-z]", "", name))
    if img not in icons:
        sys.exit("icône manquante pour le badge " + name)
    badges.append(I(name, img, item["frequency"]))
ITEMS["badges"] = [badges[i:i + 11] for i in range(0, len(badges), 11)]

known = {i["item_name"] for i in apitems}
for group in ITEMS.values():
    for row in group:
        for name, *_ in row:
            if name not in known:
                sys.exit("objet inconnu de l'apworld : " + name)

# ---------- emplacements, règles, régions ----------
REGION = {
    "rogueport": "Rogueport", "rogueport_westside": "Rogueport (Westside)", "sewers": "Rogueport Sewers",
    "sewers_westside": "Rogueport Sewers Westside", "sewers_westside_ground": "Rogueport Sewers Westside Ground",
    "petal_left": "Petal Meadows (Left)", "petal_right": "Petal Meadows (Right)", "hooktails_castle": "Hooktail's Castle",
    "boggly_woods": "Boggly Woods", "great_tree": "Great Tree", "glitzville": "Glitzville", "twilight_town": "Twilight Town",
    "twilight_trail": "Twilight Trail", "creepy_steeple": "Creepy Steeple", "keelhaul_key": "Keelhaul Key",
    "pirates_grotto": "Pirate's Grotto", "excess_express": "Excess Express", "riverside": "Riverside Station",
    "poshley_heights": "Poshley Heights", "fahr_outpost": "Fahr Outpost", "xnaut_fortress": "X-Naut Fortress",
    "palace": "Palace of Shadow", "riddle_tower": "Palace of Shadow (Post-Riddle Tower)", "pit": "Pit of 100 Trials",
    "tattle": "Tattlesanity",
}
rules = load(os.path.join(APW, "json", "rules.json"))
locations = []
for loc in load(os.path.join(APW, "json", "locations.json")) + load(os.path.join(APW, "json", "tattles.json")):
    regions = [REGION[t] for t in loc["tags"] if t in REGION]
    if len(regions) != 1:
        sys.exit(f"région indéterminée pour {loc['name']} : {loc['tags']}")
    out = {"i": loc["id"], "n": loc["name"], "r": regions[0]}
    if loc["name"] in rules:
        out["q"] = rules[loc["name"]]
    if "pit_floor" in loc["tags"]:
        out["pit"] = 1
    # catégorie qu'un réglage peut laisser non mélangée (le tracker la masque alors)
    for tag, cat in (("star_piece", "piece"), ("panel", "panel"), ("shine", "shine"), ("dazzle", "dazzle"), ("pit_floor", "pit"),
                     ("star", "star"), ("shop", "shop")):
        if tag in loc["tags"]:
            out["c"] = cat
    if out.get("c") == "shop":
        out["v"] = loc["vanilla_item"]   # objet d'origine : sert à voir si les boutiques sont mélangées
    locations.append(out)
unknown = set(rules) - {l["n"] for l in locations}
if unknown:
    sys.exit(f"règles sans emplacement : {sorted(unknown)[:5]}")

# ---------- points des cartes : la table du pack donne l'emplacement de chaque identifiant Archipelago ----------
paths = {}
for line in open(os.path.join(PACK, "scripts", "autotracking", "location_mapping.lua"), encoding="utf-8-sig"):
    m = re.match(r"\s*\[(\d+)\]\s*=\s*\{(.*)\}", line)
    if m:
        paths[int(m[1])] = [p.replace('\\"', '"').replace("\\'", "'").lstrip("@").rstrip("/")
                            for p in re.findall(r'"((?:[^"\\]|\\.)*)"', m[2])]
places = {}


def walk(nodes, path, inherited):
    for node in nodes:
        here = node.get("map_locations") or inherited
        sub = path + [node.get("name", "")]
        for section in node.get("sections", []):
            key = section.get("ref") or "/".join(p for p in sub + [section.get("name", "")] if p)
            places.setdefault(key.rstrip("/"), []).extend(here or [])
        walk(node.get("children", []), sub, here)


for f in glob.glob(os.path.join(PACK, "locations", "*.json")):
    walk(load(f), [], None)

MAPS = [  # nom dans le pack, identifiant, titre
    ("HD Map", "world", "Carte du monde"), ("OG Map", "world_gc", "Carte du monde (GameCube)"), ("Town", "town", "Rogueport"),
    ("Sewers", "sewers", "Égouts de Rogueport"), ("Petal Meadows", "petal", "1 · Petal Meadows"),
    ("Shhwonk Fortress", "shhwonk", "1 · Shhwonk Fortress"), ("Hooktail Castle", "hooktail", "1 · Hooktail Castle"),
    ("Boggly Woods", "boggly", "2 · Boggly Woods"), ("The Great Tree", "tree", "2 · The Great Tree"), ("Glitzville", "glitzville", "3 · Glitzville"),
    ("The Glitz Pit", "glitzpit", "3 · The Glitz Pit"), ("Twilight Trail", "twilight", "4 · Twilight Trail"),
    ("Creepy Steeple", "steeple", "4 · Creepy Steeple"), ("Keelhaul Key", "keelhaul", "5 · Keelhaul Key"),
    ("Pirate's Grotto", "grotto", "5 · Pirate's Grotto"), ("Excess Express", "express", "6 · Excess Express"),
    ("Riverside Station", "riverside", "6 · Riverside Station"), ("Poshley Heights", "poshley", "6 · Poshley Heights"),
    ("Fahr Outpost", "fahr", "7 · Fahr Outpost"), ("X-Naut Fortress", "xnaut", "7 · X-Naut Fortress"), ("The Moon", "moon", "7 · The Moon"),
    ("Pos Left", "palace_left", "8 · Palace of Shadow (gauche)"), ("Riddle Tower", "riddle", "8 · Riddle Tower"),
    ("Pos Right", "palace_right", "8 · Palace of Shadow (droite)"), ("Tattle Log", "tattles", "Tattle Log"),
]
images = {m["name"]: m["img"] for m in load(os.path.join(PACK, "maps", "maps.json"))}


def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    return int.from_bytes(head[16:20], "big"), int.from_bytes(head[20:24], "big")


sizes = {name: png_size(os.path.join(PACK, images[name])) for name, *_ in MAPS}
idof = {name: mid for name, mid, _ in MAPS}
points = {}
missing = []
for loc in locations:
    spots = [p for path in paths.get(loc["i"], []) for p in places.get(path, [])]
    if not spots:
        missing.append(loc["n"])
    for p in spots:
        width, height = sizes[p["map"]]
        key = (idof[p["map"]], p["x"], p["y"])
        point = points.setdefault(key, {"m": key[0], "x": round(100 * p["x"] / width, 2), "y": round(100 * p["y"] / height, 2), "l": []})
        if loc["i"] not in point["l"]:
            point["l"].append(loc["i"])
if missing:
    sys.exit(f"emplacements sans point sur une carte : {len(missing)} {missing[:5]}")

# codes de salle du jeu (« gor_01 ») -> carte, pour suivre Mario (scripts/autotracking/map_mapping.lua)
tab = {name: mid for name, mid, _ in MAPS}
tab.update({"Left": "palace_left", "Right": "palace_right"})
rooms = []
for line in open(os.path.join(PACK, "scripts", "autotracking", "map_mapping.lua"), encoding="utf-8-sig"):
    m = re.match(r'\s*\{"(\w+)",\s*(\d+),\s*(\d+),\s*\{(.*)\}\}', line)
    if m:
        rooms.append([m[1], int(m[2]), int(m[3]), tab[re.findall(r'"([^"]*)"', m[4])[-1]]])

# position de Mario : code de salle -> endroits sur les cartes (locations/Player_Positions.json)
pos = {}
for node in load(os.path.join(PACK, "locations", "Player_Positions.json"))[0]["children"]:
    spots = []
    for p in node.get("map_locations", []):
        if p["map"] in sizes:
            width, height = sizes[p["map"]]
            spots.append([idof[p["map"]], round(100 * p["x"] / width, 2), round(100 * p["y"] / height, 2)])
    for code in node.get("visibility_rules", []):
        if spots:
            pos.setdefault(code.lower(), []).extend(spots)

data = {"items": ITEMS, "locations": locations, "maps": [[mid, title] for _, mid, title in MAPS],
        "points": list(points.values()), "rooms": rooms, "pos": pos}
with open(os.path.join(HERE, "ttyd_data.js"), "w", encoding="utf-8", newline="\n") as f:
    f.write("// Généré par ttyd_build.py (pack ttyd_ap 1.1.3 et apworld TTYD 0.9.1) : ne pas modifier à la main.\n")
    f.write("window.TTYD_DATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")

# ---------- images ----------
os.makedirs(os.path.join(OUT, "maps"), exist_ok=True)
used = {img for group in ITEMS.values() for row in group for _, imgs, *_ in row for img in imgs}
used |= {c + "Yoshi" for c in "RBOPDW"}
for img in sorted(used):
    shutil.copyfile(os.path.join(PACK, "images", "items", img + ".png"), os.path.join(OUT, img + ".png"))
with open(os.path.join(HERE, "ttyd_maps.txt"), "w", encoding="utf-8") as f:
    f.writelines(f"{os.path.join(PACK, images[name])}|{os.path.join(OUT, 'maps', mid + '.jpg')}\n" for name, mid, _ in MAPS)

print(len(locations), "emplacements,", len(points), "points,", len(used), "icônes,", len(badges), "badges,", len(rooms), "plages de salles")
