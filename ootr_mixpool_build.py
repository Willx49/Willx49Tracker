# Fabrique ootr_mixpool_data.js (carte « Mixpool » d'OOTR) à partir d'Ocarina of Time Randomizer (MIT),
# tel qu'installé avec Archipelago : table des entrées (EntranceShuffle.pyc) et régions (data/World/*.json).
# Usage : python -I ootr_mixpool_build.py [dossier worlds/oot]   (même version de Python que les .pyc)
# Le module n'est pas exécuté : on lit seulement ses constantes. Les positions des portes sont placées à la main.
import dis, json, marshal, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OOT = sys.argv[1] if len(sys.argv) > 1 else r"C:\ProgramData\Archipelago\lib\worlds\oot"

# ---------- table des entrées ----------
TYPES = {"Dungeon", "DungeonSpecial", "Interior", "SpecialInterior", "Grotto", "Grave", "Overworld", "OwlDrop", "Spawn", "WarpSong", "Extra"}
table, current = [], None
code = marshal.loads(open(os.path.join(OOT, "EntranceShuffle.pyc"), "rb").read()[16:])
for ins in dis.get_instructions(code):
    if "LOAD" not in ins.opname:
        continue
    v = ins.argval
    for s in ([v] if isinstance(v, str) else v if isinstance(v, (tuple, frozenset)) else []):
        if isinstance(s, str) and s in TYPES:
            current = [s, []]
            table.append(current)
        elif isinstance(s, str) and " -> " in s and current:
            current[1].append(s)

pairs, ones = [], []   # passages à double sens ; sens uniques
for kind, ways in table:
    if kind in ("Dungeon", "DungeonSpecial", "Interior", "SpecialInterior", "Grotto", "Grave", "Overworld") and len(ways) == 2:
        pairs.append((kind, ways[0], ways[1]))
    elif kind == "Overworld" and len(ways) == 1:
        ones.append(("stream", ways[0]))
    elif kind in ("OwlDrop", "Spawn", "WarpSong") and len(ways) == 1:
        ones.append(({"OwlDrop": "owl", "Spawn": "spawn", "WarpSong": "warp"}[kind], ways[0]))


# ---------- régions ----------
def load(path):
    text = "\n".join(l.split("#")[0] for l in open(path, encoding="utf-8").read().splitlines())
    return json.loads(re.sub(r"\s+", " ", text))


FILES = ["Overworld", "Bosses", "Deku Tree", "Dodongos Cavern", "Jabu Jabus Belly", "Forest Temple", "Fire Temple", "Water Temple",
         "Spirit Temple", "Shadow Temple", "Bottom of the Well", "Ice Cavern", "Gerudo Training Ground", "Ganons Castle"]
exits, zone = {}, {}
for name in FILES:
    for r in load(os.path.join(OOT, "data", "World", name + ".json")):
        region = r["region_name"]
        exits.setdefault(region, {}).update(r.get("exits", {}))
        if name not in ("Overworld", "Bosses"):
            zone[region] = name

# boss et tour de Ganon : mélangés eux aussi, absents de la table d'Archipelago
for region, out in list(exits.items()):
    for target in out:
        if target.endswith("Boss Room") and target != "Ganondorf Boss Room" and region != "Root":
            back = [t for t in exits.get(target, {}) if t in exits]
            if any(p[1].endswith(" -> " + target) for p in pairs):
                continue
            pairs.append(("Boss", f"{region} -> {target}", f"{target} -> {region}"))
    if region.startswith("Ganons Castle") and "Ganons Castle Tower" in out and not any(p[0] == "Tower" for p in pairs):
        pairs.append(("Tower", f"{region} -> Ganons Castle Tower", f"Ganons Castle Tower -> {region}"))

# ---------- portes placées sur les cartes (pixels des images items/ootr/map) ----------
POS = {
    "Kokiri Forest": {"KF Midos House": (313, 318), "KF Sarias House": (462, 538), "KF House of Twins": (548, 508), "KF Know It All House": (197, 470),
                      "KF Kokiri Shop": (516, 345), "KF Links House": (378, 605), "KF Storms Grotto": (319, 224), "Lost Woods": (335, 175),
                      "LW Bridge From Forest": (118, 372), "Deku Tree Lobby": (1083, 210)},
    "Lost Woods": {"LW Forest Exit>Kokiri Forest": (685, 640), "LW Bridge>Kokiri Forest": (220, 650), "LW Bridge>Hyrule Field": (220, 535),
                   "GC Woods Warp": (838, 345), "Zora River": (1122, 385), "SFM Entryway": (838, 35),
                   "LW Near Shortcuts Grotto": (862, 374), "Deku Theater": (706, 245), "LW Scrubs Grotto": (813, 66)},
    "Sacred Forest Meadow": {"LW Beyond Mido": (162, 700), "SFM Wolfos Grotto": (162, 624), "SFM Fairy Grotto": (440, 278),
                             "SFM Storms Grotto": (604, 278), "Forest Temple Lobby": (522, 60)},
    "Hyrule Field": {"LW Bridge": (922, 582), "Lake Hylia": (290, 940), "Gerudo Valley": (45, 510), "Market Entrance": (607, 130),
                     "Kakariko Village": (838, 90), "ZR Front": (952, 298), "Lon Lon Ranch": (482, 452), "HF Near Market Grotto": (526, 120),
                     "HF Tektite Grotto": (302, 235), "HF Southeast Grotto": (591, 822), "HF Cow Grotto": (126, 486),
                     "HF Near Kak Grotto": (738, 62), "HF Open Grotto": (346, 912), "HF Inside Fence Grotto": (290, 902),
                     "HF Fairy Grotto": (548, 676)},
    "Lon Lon Ranch": {"Hyrule Field": (450, 22), "LLR Talons House": (492, 180), "LLR Stables": (362, 168), "LLR Tower": (104, 697),
                      "LLR Grotto": (570, 691)},
    "Market": {"Market Entrance>Hyrule Field": (618, 765), "Market Guard House": (652, 700), "Market Entrance>Market": (618, 540),
               "Market>Market Entrance": (618, 492), "Market>Castle Grounds": (618, 222), "ToT Entrance": (815, 297),
               "Market Mask Shop": (672, 282), "Market Shooting Gallery": (575, 280), "Market Potion Shop": (740, 372),
               "Market Bazaar": (740, 432), "Market Bombchu Bowling": (522, 383), "Market Treasure Chest Game": (536, 492),
               "Market Man in Green House": (326, 489), "Market Bombchu Shop": (360, 505)},
    "Temple of Time": {"Market": (45, 303), "Temple of Time": (170, 303)},
    "Hyrule Castle": {"Castle Grounds>Market": (365, 880), "HC Great Fairy Fountain": (842, 508), "HC Storms Grotto": (564, 246)},
    "Outside Ganon's Castle": {"OGC Great Fairy Fountain": (832, 357), "Ganons Castle Lobby": (384, 372)},
    "Kakariko Village": {"Hyrule Field": (22, 640), "Death Mountain": (650, 40), "Graveyard": (1215, 712), "Bottom of the Well": (885, 512),
                         "Kak Windmill": (997, 511), "Kak Impas House": (640, 738), "Kak Impas House Back": (775, 792),
                         "Kak Open Grotto": (909, 320), "Kak Redead Grotto": (606, 484), "Kak Shooting Gallery": (756, 578),
                         "Kak House of Skulltula": (622, 634), "Kak Potion Shop Front": (748, 205), "Kak Potion Shop Back": (826, 300),
                         "Kak Bazaar": (646, 224), "Kak Carpenter Boss House": (715, 466), "Kak Odd Medicine Building": (862, 382)},
    "Graveyard": {"Kakariko Village": (22, 515), "Graveyard Dampes House": (245, 600), "Graveyard Shield Grave": (385, 438),
                  "Graveyard Heart Piece Grave": (534, 520), "Graveyard Royal Familys Tomb": (722, 443),
                  "Graveyard Dampes Grave": (352, 315), "Shadow Temple Entryway": (1180, 445)},
    "Death Mountain Trail": {"Kak Behind Gate": (135, 1000), "Dodongos Cavern Beginning": (160, 648), "Goron City": (732, 455),
                             "DMT Storms Grotto": (736, 643), "DMT Cow Grotto": (316, 708), "DMT Great Fairy Fountain": (392, 40),
                             "DMC Upper Local": (466, 40)},
    "Death Mountain Crater": {"Death Mountain Summit": (222, 850), "DMC Upper Grotto": (500, 797), "GC Darunias Chamber": (40, 382),
                              "Fire Temple Lower": (494, 92), "DMC Great Fairy Fountain": (132, 610), "DMC Hammer Grotto": (72, 246)},
    "Goron City": {"Death Mountain": (494, 930), "Lost Woods": (628, 930), "DMC Lower Local": (505, 30), "GC Shop": (407, 482),
                   "GC Grotto": (806, 124)},
    "Zora's River": {"Hyrule Field": (40, 610), "LW Underwater Entrance": (1155, 148), "Zoras Domain": (1220, 75),
                     "ZR Open Grotto": (516, 340), "ZR Storms Grotto": (173, 293), "ZR Fairy Grotto": (570, 255)},
    "Zora's Domain": {"ZR Behind Waterfall": (40, 655), "Lake Hylia": (342, 598), "Zoras Fountain": (384, 52), "ZD Shop": (484, 690),
                      "ZD Storms Grotto": (187, 538)},
    "Zora's Fountain": {"ZD Behind King Zora": (20, 330), "Jabu Jabus Belly Beginning": (290, 328), "Ice Cavern Beginning": (455, 40),
                        "ZF Great Fairy Fountain": (546, 818)},
    "Lake Hylia": {"Hyrule Field": (330, 28), "Zoras Domain": (470, 290), "LH Lab": (285, 312), "LH Fishing Hole": (735, 322),
                   "Water Temple Lobby": (466, 740), "LH Grotto": (203, 596)},
    "Gerudo Valley": {"Hyrule Field": (878, 585), "Gerudo Fortress": (22, 300), "GV Carpenter Tent": (335, 340),
                      "GV Storms Grotto": (300, 290), "GV Octorok Grotto": (285, 572)},
    "Gerudo Fortress": {"GV Fortress Side": (300, 765), "Wasteland Near Fortress": (70, 92), "Gerudo Training Ground Lobby": (332, 520),
                        "GF Storms Grotto": (408, 396)},
    "Haunted Wasteland": {"GF Outside Gate": (1120, 690), "Desert Colossus": (40, 332)},
    "Desert Colossus": {"Wasteland Near Colossus": (975, 394), "Spirit Temple Lobby": (180, 420), "Colossus Great Fairy Fountain": (656, 236),
                        "Colossus Grotto": (394, 268)},
}
# régions de départ -> carte (début du nom ; le plus long l'emporte)
AREAS = [("KF ", "Kokiri Forest"), ("Kokiri Forest", "Kokiri Forest"), ("LW ", "Lost Woods"), ("Lost Woods", "Lost Woods"),
         ("SFM", "Sacred Forest Meadow"), ("Sacred Forest Meadow", "Sacred Forest Meadow"), ("Hyrule Field", "Hyrule Field"),
         ("Lake Hylia", "Lake Hylia"), ("LH ", "Lake Hylia"), ("Lon Lon Ranch", "Lon Lon Ranch"), ("Market", "Market"),
         ("ToT Entrance", "Temple of Time"), ("Castle Grounds", "Hyrule Castle"), ("Hyrule Castle Grounds", "Hyrule Castle"),
         ("Ganons Castle Grounds", "Outside Ganon's Castle"), ("Kakariko Village", "Kakariko Village"), ("Kak ", "Kakariko Village"),
         ("Graveyard", "Graveyard"), ("Death Mountain", "Death Mountain Trail"), ("DMC ", "Death Mountain Crater"),
         ("GC ", "Goron City"), ("Goron City", "Goron City"), ("Zora River", "Zora's River"), ("ZR ", "Zora's River"),
         ("Zoras Domain", "Zora's Domain"), ("ZD ", "Zora's Domain"), ("Zoras Fountain", "Zora's Fountain"), ("ZF ", "Zora's Fountain"),
         ("GV ", "Gerudo Valley"), ("Gerudo Valley", "Gerudo Valley"), ("GF ", "Gerudo Fortress"), ("Gerudo Fortress", "Gerudo Fortress"),
         ("Wasteland", "Haunted Wasteland"), ("Desert Colossus", "Desert Colossus")]

doors, placed = {}, set()
for kind, a, b in pairs:
    for way, other in ((a, b), (b, a)):
        start, target = way.split(" -> ")
        door = {"f": start, "t": target, "k": kind, "r": other.replace(" -> ", ">")}
        area = None
        for prefix, m in sorted(AREAS, key=lambda x: -len(x[0])):
            if start.startswith(prefix):
                area = m
                break
        outside = area and not (kind in ("Interior", "SpecialInterior", "Grotto", "Grave") and way == b)
        if outside:
            spots = POS.get(area, {})
            spot = spots.get(f"{start}>{target}") or spots.get(target)
            door["a"] = area
            if spot:
                door["x"], door["y"] = spot
                placed.add((area, f"{start}>{target}" if f"{start}>{target}" in spots else target))
        doors[way.replace(" -> ", ">")] = door

unused = [(m, k) for m, spots in POS.items() for k in spots if (m, k) not in placed]
lost = [k for k, d in doors.items() if "a" in d and "x" not in d]
if unused or lost:
    sys.exit(f"positions inutilisées : {unused}\nportes sans position : {lost}")

# ---------- cartes des donjons : l'entrée, la porte du boss et la salle du boss ----------
# (carte, zone, région de l'entrée, pixel de l'entrée, boss, pixel de la porte du boss, pixel de la salle du boss)
DUNGEONS = [
    ("Deku Tree", "Deku Tree", "Deku Tree Lobby", (330, 660), "Queen Gohma", (1283, 458), (1187, 285)),
    ("Dodongo's Cavern", "Dodongos Cavern", "Dodongos Cavern Beginning", (319, 800), "King Dodongo", (1055, 710), (982, 615)),
    ("Jabu Jabu's Belly", "Jabu Jabus Belly", "Jabu Jabus Belly Beginning", (298, 945), "Barinade", (501, 601), (501, 490)),
    ("Forest Temple", "Forest Temple", "Forest Temple Lobby", (345, 775), "Phantom Ganon", (645, 418), (645, 375)),
    ("Fire Temple", "Fire Temple", "Fire Temple Lower", (518, 740), "Volvagia", (327, 587), (195, 620)),
    ("Water Temple", "Water Temple", "Water Temple Lobby", (458, 660), "Morpha", (458, 282), (458, 238)),
    ("Spirit Temple", "Spirit Temple", "Spirit Temple Lobby", (270, 665), "Twinrova", (871, 55), (1142, 190)),
    ("Shadow Temple", "Shadow Temple", "Shadow Temple Entryway", (957, 225), "Bongo Bongo", (337, 500), (485, 610)),
    ("Bottom of the Well", "Bottom of the Well", "Bottom of the Well", (585, 765), None, None, None),
    ("Ice Cavern", "Ice Cavern", "Ice Cavern Beginning", (480, 1165), None, None, None),
    ("Gerudo Training Ground", "Gerudo Training Ground", "Gerudo Training Ground Lobby", (490, 940), None, None, None),
    ("Ganon's Castle", "Ganons Castle", "Ganons Castle Lobby", (543, 860), None, None, None),
]


def on_dungeon(door_id, name, spot):
    doors[door_id].update(m=name, x=spot[0], y=spot[1])


for name, area, lobby, entry, boss, boss_door, boss_room in DUNGEONS:
    exit_id, = [i for i, d in doors.items() if d["f"] == lobby and d["k"].startswith("Dungeon") and "a" not in d]
    on_dungeon(exit_id, name, entry)
    if boss:
        door, room = f"{area} Boss Door", f"{boss} Boss Room"
        zone[door] = zone[room] = area
        on_dungeon(f"{door}>{room}", name, boss_door)
        on_dungeon(f"{room}>{door}", name, boss_room)
zone["Ganons Castle Tower"] = "Ganons Castle"
on_dungeon("Ganons Castle Lobby>Ganons Castle Tower", "Ganon's Castle", (542, 520))
on_dungeon("Ganons Castle Tower>Ganons Castle Lobby", "Ganon's Castle", (1192, 850))

# liaisons à pied : tout ce qui n'est pas mélangé
shuffled = {w for _, a, b in pairs for w in (a, b)} | {w for _, w in ones}
walk = {}
for region, out in exits.items():
    if region in ("Root", "Root Exits"):
        continue
    for target, rule in out.items():
        if target != "Root Exits" and str(rule) != "False" and f"{region} -> {target}" not in shuffled:
            walk.setdefault(region, []).append(target)

ONE_FROM = {"LH Owl Flight": "Lake Hylia", "DMT Owl Flight": "Death Mountain Summit", "GV Lower Stream": "GV Lower Stream"}
one_list = []
for kind, way in ones:
    start, target = way.split(" -> ")
    one_list.append({"id": way.replace(" -> ", ">"), "k": kind, "f": ONE_FROM.get(start, start), "n": start, "v": target})

data = {"doors": doors, "ones": one_list, "walk": walk, "zone": zone}
with open(os.path.join(HERE, "ootr_mixpool_data.js"), "w", encoding="utf-8", newline="\n") as f:
    f.write("// Généré par ootr_mixpool_build.py (Ocarina of Time Randomizer, MIT) : ne pas modifier à la main.\n")
    f.write("window.MIXPOOL=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
from collections import Counter
print(len(pairs), "passages", dict(Counter(p[0] for p in pairs)), "|", len(one_list), "sens uniques |",
      sum("x" in d for d in doors.values()), "portes sur les cartes")
for p in pairs:
    if p[0] in ("Boss", "Tower"):
        print("  ", p[1])
