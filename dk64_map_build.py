# Fabrique la carte de DK64 (dk64_map_data.js et items/dk64/maps/*.jpg) à partir de :
#   - dk64pt (UmedMuzl, MIT) : cartes, emplacements et logique Lua générée depuis le randomizer
#   - DK64-Randomizer (2dos, MIT) : drapeau mémoire de chaque emplacement
# Usage : python -I dk64_map_build.py <dossier dk64pt> <dossier DK64-Randomizer>
# Les deux dossiers sont seulement lus ; aucun code téléchargé n'est exécuté.
import ast, glob, json, os, re, struct, subprocess, sys

PACK, RANDO = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- Lua généré -> JavaScript ----------
TOKEN = re.compile(r'\s+|--\[\[.*?\]\]|--[^\n]*|(\[\[.*?\]\])|("(?:\\.|[^"\\])*")|(\d+(?:\.\d+)?)|([A-Za-z_]\w*)|(~=|==|<=|>=|\.\.|[-+*/^%<>=(){}\[\],.;:#])', re.S)

def tokens(src):
    out, at = [], 0
    while at < len(src):
        m = TOKEN.match(src, at)
        if not m:
            raise SystemExit("Lua illisible : " + src[at:at + 60])
        at = m.end()
        for i, kind in enumerate(("long", "str", "num", "name", "op"), 1):
            if m.group(i) is not None:
                out.append((kind, m.group(i)))
    return out

WORDS = {"and": "&&", "or": "||", "not": "!", "true": "true", "false": "false", "nil": "null"}
OPS = {"~=": "!==", "==": "===", "^": "**"}
ALLOWED = {"state", "settings", "math", "and", "or", "not", "true", "false", "nil"}

def expression(toks):
    out, prev = [], None
    for kind, text in toks:
        if kind == "name":
            if prev != "." and text not in ALLOWED:
                raise SystemExit("nom inattendu dans une règle : " + text)
            out.append("Math" if text == "math" else WORDS.get(text, text))
        elif kind == "str":
            out.append(json.dumps(ast.literal_eval(text)))
        elif kind == "num":
            out.append(text)
        elif kind == "op" and text in "[]{}=;:#":
            raise SystemExit("opérateur inattendu dans une règle : " + text)
        else:
            out.append(OPS.get(text, text))
        prev = text
    return " ".join(out)

class Lua:
    def __init__(self, path):
        with open(path, encoding="utf-8") as fh:
            self.t = tokens(fh.read())
        self.i = 0

    def peek(self, k=0):
        return self.t[self.i + k][1] if self.i + k < len(self.t) else None

    def next(self):
        self.i += 1
        return self.t[self.i - 1]

    def value(self):
        kind, text = self.next()
        if text == "{":
            keyed, items = {}, []
            while self.peek() != "}":
                if self.peek() == "[":
                    self.next(); key = self.value(); self.next(); self.next()
                    keyed[key] = self.value()
                elif self.peek(1) == "=":
                    key = self.next()[1]; self.next()
                    keyed[key] = self.value()
                else:
                    items.append(self.value())
                if self.peek() in (",", ";"):
                    self.next()
            self.next()
            return keyed if keyed or not items else items
        if text == "function":
            self.next(); self.next()                     # ()
            if self.next()[1] != "return":
                raise SystemExit("règle sans return")
            start = self.i
            while self.peek() != "end":
                self.i += 1
            body = self.t[start:self.i]
            self.next()
            return Code(expression(body))
        if kind == "str":
            return ast.literal_eval(text)
        if kind == "long":
            return text[2:-2]
        if kind == "num":
            return float(text) if "." in text else int(text)
        if text == "-":
            return -self.value()
        return {"true": True, "false": False, "nil": None}[text]

    def assignments(self, table):
        """Toutes les affectations « M.<table>["clé"] = valeur » (ou « M.<table> = {...} »)."""
        out = {}
        while self.i < len(self.t):
            if self.peek() == "M" and self.peek(1) == "." and self.peek(2) == table:
                self.i += 3
                if self.peek() == "=":
                    self.next(); out.update(self.value())
                    continue
                if self.peek() == "[":
                    self.next(); key = self.value(); self.next()
                    if self.peek() == "=":
                        self.next(); out[key] = self.value()
                    continue
            self.i += 1
        return out

class Code(str):
    pass

def js(v):
    if isinstance(v, Code):
        return "()=>" + v
    if isinstance(v, dict):
        return "{" + ",".join(json.dumps(str(k)) + ":" + js(x) for k, x in v.items()) + "}"
    if isinstance(v, list):
        return "[" + ",".join(js(x) for x in v) + "]"
    return json.dumps(v, ensure_ascii=False)

GEN = os.path.join(PACK, "scripts", "logic", "generated")
regions, collectibles = {}, {}
for p in sorted(glob.glob(os.path.join(GEN, "regions", "[A-Z]*.lua"))):
    regions.update(Lua(p).assignments("regions"))
for p in sorted(glob.glob(os.path.join(GEN, "collectibles", "*.lua"))):
    collectibles[os.path.basename(p)[:-4]] = Lua(p).assignments("regions")
locations = Lua(os.path.join(GEN, "regions", "locations_index.lua")).assignments("locations")
location_kong = Lua(os.path.join(GEN, "regions", "location_kong.lua")).assignments("kong")

# ---------- Règles changées dans le randomizer depuis la génération du pack (comparées à randomizer/LogicFiles) ----------
def rules_of(region, section):
    v = regions[region].get(section) or []
    return list(v.values()) if isinstance(v, dict) else list(v)

def patch(region, section, name, old, new):
    """Remplace un morceau d'une règle ; s'arrête si le pack a changé."""
    key = "dest" if section == "exits" else "id"
    found = [e for e in rules_of(region, section) if e[key] == name]
    assert found, (region, name)
    for e in found:
        assert old in e["logic"], (region, name, str(e["logic"]))
        e["logic"] = Code(e["logic"].replace(old, new))

def gate(switch):
    return 'state . hasMoveSwitchsanity ( "%s" , false )' % switch

SLAM = "state . Slam ( ) && "
patch("AngryAztecLobby", "locations", "IslesTinyAztecLobby", "state . charge ( ) && state . diddy ( )", gate("AztecLobbyGong"))
patch("AngryAztecMain", "locations", "AztecDiddyRamGongs", "state . charge ( )", gate("AztecGongTower"))
patch("AngryAztecMain", "exits", "AztecTinyRace", "state . charge ( )", gate("AztecGongTower"))
patch("CrystalCavesLobby", "locations", "IslesDonkeyLavaBanana", "state . punch ( ) && state . chunky ( )",
      gate("CavesLobbyBP") + " && " + gate("CavesLobbyLava"))
patch("CrystalCavesLobby", "locations", "IslesKasplatCavesLobby", "state . punch ( ) && state . chunky ( )", gate("CavesLobbyBP"))
for region, section, name in (("Dungeon", "locations", "CastleDonkeyDungeon"), ("GrinderRoom", "events", "ConveyorActivated"),
                              ("RandD", "locations", "FactoryLankyRandD"), ("Testing", "locations", "FactoryDonkeyNumberGame"),
                              ("ThornvineBarn", "locations", "ForestDonkeyBarn")):
    patch(region, section, name, "state . CanSlamSwitch", "state . Slam ( ) && state . CanSlamSwitch")
patch("LlamaTemple", "locations", "LankyKong", "state . CanFreeLanky ( )", "state . CanFreeLanky ( ) && " + gate("AztecLlamaPuzzle").replace(" , false", ""))
# la salle noire de l'usine est maintenant derrière sa grille
moved = ("FactoryChunkyDarkRoom", "BreakableFactoryDarkRoom", "RainbowCoin_Location02")
hatch = rules_of("BeyondHatch", "locations")
dark = [e for e in hatch if e["id"] in moved]
assert dark and "DarkRoom" not in regions
regions["BeyondHatch"]["locations"] = [e for e in hatch if e["id"] not in moved]
regions["BeyondHatch"]["exits"] = rules_of("BeyondHatch", "exits") + [
    {"dest": "DarkRoom", "logic": Code(gate("FactoryDarkRoomGrate") + " || state . CanPhase ( )")}]
regions["DarkRoom"] = {"level": "FranticFactory", "deathwarp": None, "events": {}, "locations": dark,
                       "exits": [{"dest": "BeyondHatch", "logic": Code(gate("FactoryDarkRoomGrate") + " || state . CanPhase ( )")}]}
for e in dark:   # l'index des checks dit dans quelle région chercher
    for rule in (locations[e["id"]].values() if isinstance(locations.get(e["id"]), dict) else locations.get(e["id"], [])):
        rule["region"] = "DarkRoom"
        rule["logic"] = e["logic"]

# ---------- Drapeaux mémoire (randomizer/Lists/Location.py, lu sans l'exécuter) ----------
LEVELS = ["JungleJapes", "AngryAztec", "FranticFactory", "GloomyGalleon", "FungiForest", "CrystalCaves", "CreepyCastle"]
KONGS = ["donkey", "diddy", "lanky", "tiny", "chunky"]
CANDY = {1: 0, 2: 1, 3: 2, 5: 3, 6: 4}
VENDORS = {"Cranky": 0, "Funky": 1, "Candy": 2}

def placement_flag(index):
    if index < 120:
        vendor, kong, level = index // 40, (index % 40) // 8, index % 8
        if vendor == 0:
            return 0x320 + level * 5 + kong
        if vendor == 1:
            return 0x320 + (8 + level) * 5 + kong
        return 0x320 + (15 + CANDY[level]) * 5 + kong if level in CANDY else 0
    return [386, 388, 389, 387, 377][index - 120] if index - 120 <= 4 else 0

def attr(node):
    return node.attr if isinstance(node, ast.Attribute) else None

def number(node):
    return node.value if isinstance(node, ast.Constant) and isinstance(node.value, int) else None

with open(os.path.join(RANDO, "randomizer", "Lists", "Location.py"), encoding="utf-8") as fh:
    tree = ast.parse(fh.read())
flags, kinds, names = {}, {}, {}
for node in ast.walk(tree):
    if not isinstance(node, ast.Dict):
        continue
    for key, val in zip(node.keys, node.values):
        if not (attr(key) and isinstance(val, ast.Call) and getattr(val.func, "id", "") == "Location" and len(val.args) >= 4):
            continue
        level, kind = attr(val.args[0]), attr(val.args[3])
        kong = attr(val.args[4]) if len(val.args) > 4 else "any"
        data = val.args[5] if len(val.args) > 5 else next((k.value for k in val.keywords if k.arg == "data"), None)
        data = data.elts if isinstance(data, ast.List) else []
        k = KONGS.index(kong) if kong in KONGS else 5
        li = LEVELS.index(level) if level in LEVELS else 7
        flag = 0
        if kind == "Shop" and len(data) >= 3 and attr(data[2]) in VENDORS:
            flag = placement_flag(VENDORS[attr(data[2])] * 40 + (k % 5) * 8 + li)
        elif kind in ("TrainingBarrel", "Shockwave") and data and number(data[0]) is not None:
            flag = placement_flag(number(data[0]))
        elif kind == "Blueprint":
            flag = 469 + k + 5 * li
        elif kind in ("Medal", "IslesMedal") and level != "HideoutHelm" and not data:
            flag = 0x3C6 + k if level == "DKIsles" else 549 + k + 5 * li
        elif data and isinstance(data[0], ast.Call) and getattr(data[0].func, "id", "") == "MapIDCombo" and len(data[0].args) >= 3:
            flag = number(data[0].args[2]) or 0
        flags[key.attr], kinds[key.attr] = flag, kind
        if isinstance(val.args[1], ast.Constant):
            names[key.attr] = val.args[1].value   # nom affiché = nom du check chez Archipelago

# ---------- Entrées mélangées (randomizer/Lists/ShufflableExit.py) : transition -> [nom, région, région d'en face] ----------
with open(os.path.join(RANDO, "randomizer", "Lists", "ShufflableExit.py"), encoding="utf-8") as fh:
    exits_tree = ast.parse(fh.read())
entrances = {}
for node in ast.walk(exits_tree):
    if not isinstance(node, ast.Dict):
        continue
    for key, val in zip(node.keys, node.values):
        if attr(key) and isinstance(val, ast.Call) and getattr(val.func, "id", "") == "ShufflableExit" and len(val.args) >= 3:
            back = val.args[2]
            entrances[key.attr] = [val.args[0].value, attr(val.args[1]), attr(back.args[0]) if isinstance(back, ast.Call) else None]

# ---------- Emplacements sur les cartes (locations/*.json du pack) ----------
def load(path):
    with open(path, encoding="utf-8-sig") as fh:
        s = fh.read()
    s = re.sub(r'("(?:\\.|[^"\\])*")|//[^\n]*|/\*.*?\*/', lambda m: m.group(1) or "", s, flags=re.S)
    return json.loads(re.sub(r",(\s*[}\]])", r"\1", s))

with open(os.path.join(PACK, "maps", "maps.json"), encoding="utf-8-sig") as fh:
    MAP_IMG = {m["name"]: m["img"].lstrip("/") for m in json.load(fh)}

points, skipped = [], {}

def walk(node, rules, places):
    rules = node.get("access_rules", rules)
    places = node.get("map_locations", places)
    checks = []
    for s in node.get("sections", []):
        # les règles isShopVisible ne font que cacher les boutiques vides : ce ne sont pas des options de seed
        hidden = [r for r in s.get("visibility_rules") or node.get("visibility_rules") or [] if "isShopVisible" not in r]
        found = [m.group(1) for r in s.get("access_rules", rules) or [] for m in re.finditer(r"\$loc\|(\w+)", r)]
        if hidden or not found or found[0] not in locations:
            reason = "option " + str(hidden[0]) if hidden else "sans règle"
            skipped[reason] = skipped.get(reason, 0) + 1
            continue
        checks.append([found[0], s.get("name") or node["name"]])
    if checks:
        for p in places or []:
            name = p.get("map") or p.get("maps")
            if name in MAP_IMG and name != "overview":
                points.append({"m": name, "x": p["x"], "y": p["y"], "n": node["name"], "s": checks})
    for child in node.get("children", []):
        walk(child, rules, places)

for path in sorted(glob.glob(os.path.join(PACK, "locations", "*.json"))):
    if not re.search(r"(dropsanity|overview|hints)\.json$", path):
        for node in load(path):
            walk(node, [], [])

# ---------- Images réduites en JPEG (Windows : System.Drawing) ----------
TITLES = [("isles", "DK Isles"), ("training", "Training Grounds"), ("snidelobby", "Snide (Isles)"), ("japes", "Jungle Japes"),
          ("japeslobby", "Japes Lobby"), ("japesunder", "Japes Underground"), ("japesmountain", "Japes Mountain"), ("shellhive", "Shellhive"),
          ("aztec", "Angry Aztec"), ("azteclobby", "Aztec Lobby"), ("factory", "Frantic Factory"), ("factorylobby", "Factory Lobby"),
          ("galleon", "Gloomy Galleon"), ("galleonlobby", "Galleon Lobby"), ("forest", "Fungi Forest"), ("forestlobby", "Forest Lobby"),
          ("caves", "Crystal Caves"), ("caveslobby", "Caves Lobby"), ("castle", "Creepy Castle"), ("castlelobby", "Castle Lobby"),
          ("helm", "Hideout Helm"), ("helmlobby", "Helm Lobby"),
          ("ballroom", "Ballroom"), ("barn", "Barn"), ("crypt", "Crypt"), ("crypthub", "Crypt Hub"), ("dungeon", "Dungeon"),
          ("dungeontunnel", "Dungeon Tunnel"), ("frontmill", "Front Mill"), ("rearmill", "Rear Mill"), ("llamatemple", "Llama Temple"),
          ("museum", "Museum"), ("snidehq", "Snide HQ"), ("tinytemple", "Tiny Temple")]
used = []
for p in points:
    if p["m"] not in used:
        used.append(p["m"])
order = [t[0] for t in TITLES]
used.sort(key=lambda m: (order.index(m) if m in order else len(order), m))
out_dir = os.path.join(HERE, "items", "dk64", "maps")
os.makedirs(out_dir, exist_ok=True)
sizes, jobs = {}, []
for name in used:
    src = os.path.abspath(os.path.join(PACK, MAP_IMG[name]))
    with open(src, "rb") as fh:
        head = fh.read(24)
    sizes[name] = struct.unpack(">II", head[16:24])
    jobs.append([src, os.path.join(out_dir, name + ".jpg")])
PS = r'''
Add-Type -AssemblyName System.Drawing
foreach ($job in ([Console]::In.ReadToEnd() | ConvertFrom-Json)) {
  $src = [System.Drawing.Image]::FromFile($job[0])
  $k = [Math]::Min(1.0, 1100.0 / [Math]::Max($src.Width, $src.Height))
  $bmp = New-Object System.Drawing.Bitmap ([int]($src.Width * $k)), ([int]($src.Height * $k))
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::Black)
  $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($src, 0, 0, $bmp.Width, $bmp.Height)
  $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
  $p = New-Object System.Drawing.Imaging.EncoderParameters 1
  $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 82L
  $bmp.Save($job[1], $codec, $p)
  $g.Dispose(); $bmp.Dispose(); $src.Dispose()
}
'''
subprocess.run(["powershell", "-NoProfile", "-Command", PS], input=json.dumps(jobs), text=True, check=True)

for p in points:
    w, h = sizes[p["m"]]
    p["x"], p["y"] = round(p["x"] / w * 100, 2), round(p["y"] / h * 100, 2)
ids = {c[0] for p in points for c in p["s"]}
titles = dict(TITLES)
data = {"maps": [[m, titles.get(m, m)] for m in used], "points": points, "flags": {i: flags[i] for i in sorted(ids) if flags.get(i)},
        "names": {names[i]: i for i in sorted(ids) if i in names}, "er": entrances}

with open(os.path.join(HERE, "dk64_map_data.js"), "w", encoding="utf-8") as out:
    out.write("// généré par dk64_map_build.py : dk64pt (UmedMuzl, MIT) et DK64-Randomizer (2dos, MIT)\n")
    out.write("window.DK64_MAP_DATA=" + js(data) + ";\n")
    out.write("window.DK64_RULES=(state,settings)=>({regions:" + js(regions) + ",\ncollectibles:" + js(collectibles)
              + ",\nlocations:" + js(locations) + ",\nkongs:" + js(location_kong) + "});\n")
print(len(regions), "régions,", len(locations), "règles,", len(used), "cartes,", len(points), "points,", len(ids), "checks,",
      len(data["flags"]), "avec drapeau,", len(data["names"]), "avec nom,", len(entrances), "entrées")
print("ignorés :", skipped)
print("sans drapeau :", sorted({(kinds.get(i)) for i in ids if not flags.get(i)}, key=str), sum(1 for i in ids if not flags.get(i)))
print("cartes :", used)
