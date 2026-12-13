#!/usr/bin/env python3
"""Prépare la page Skyward Sword à partir du dossier SS-Randomizer-Tracker (robojumper, GPL-3.0).

Écrit ss_data.js (logique + positions sur les cartes) et copie les images dans items/ss/.
À relancer quand le randomizer change : remplacer testData/dump.yaml, puis  python ss_build.py
Aucune dépendance : le lecteur YAML ci-dessous couvre seulement le format de dump.yaml.
"""
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "..", "All rando", "Image tracker", "SS-Randomizer-Tracker-new-logic-tracker")


# ---------- YAML (sortie de PyYAML : blocs, listes, chaînes repliées) ----------
def unquote(text):
    """text = lignes d'une chaîne entre guillemets (déjà débarrassées de leur indentation)."""
    q = text[0][0]
    out = text[0][1:]
    for line in text[1:]:
        if q == '"' and (len(out) - len(out.rstrip("\\"))) % 2:
            out = out[:-1] + line
        else:
            out += " " + line
    out = out.rstrip()[:-1]
    if q == "'":
        return out.replace("''", "'")
    esc = {"n": "\n", "t": "\t"}
    return re.sub(r"\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)",
                  lambda m: chr(int(m[1][1:], 16)) if len(m[1]) > 1 else esc.get(m[1], m[1]), out)


def closed(s, q):
    body = s[1:].rstrip()
    if not body.endswith(q):
        return False
    if q == '"':
        return (len(body[:-1]) - len(body[:-1].rstrip("\\"))) % 2 == 0
    return (len(body) - len(body.rstrip("'"))) % 2 == 1


def plain(v):
    special = {"true": True, "false": False, "null": None, "[]": [], "{}": {}}
    if v in special:
        return special[v]
    return int(v) if re.fullmatch(r"-?\d+", v) else v


class Yaml:
    def __init__(self, text):
        self.lines = [(len(l) - len(l.lstrip(" ")), l.strip()) for l in text.split("\n") if l.strip()]
        self.i = 0

    def scalar(self, first, indent):
        """Valeur commencée par `first` ; les lignes plus indentées la continuent."""
        parts = [first]
        if first[:1] in "\"'":
            while not (len(" ".join(parts)) > 1 and closed(" ".join(parts), first[0])):
                parts.append(self.lines[self.i][1])
                self.i += 1
            return unquote(parts)
        while self.i < len(self.lines) and self.lines[self.i][0] > indent:
            parts.append(self.lines[self.i][1])
            self.i += 1
        return plain(" ".join(parts))

    def block(self):
        indent, line = self.lines[self.i]
        if line == "-" or line.startswith("- "):
            return self.sequence(indent)
        return self.mapping(indent)

    def sequence(self, indent):
        out = []
        while self.i < len(self.lines) and self.lines[self.i][0] == indent and self.lines[self.i][1].startswith("-"):
            rest = self.lines[self.i][1][1:].strip()
            if rest and (rest[0] in "\"'" or not re.search(r":( |$)", rest)):
                self.i += 1
                out.append(self.scalar(rest, indent))
            elif rest:   # dictionnaire commencé sur la ligne du tiret
                self.lines[self.i] = (indent + 2, rest)
                out.append(self.mapping(indent + 2))
            else:
                self.i += 1
                out.append(self.block())
        return out

    def mapping(self, indent):
        out = {}
        while self.i < len(self.lines) and self.lines[self.i][0] == indent:
            line = self.lines[self.i][1]
            if line.startswith("- "):
                break
            self.i += 1
            if line.startswith("? "):   # clé longue
                key = self.scalar(line[2:], indent)
                rest = self.lines[self.i][1][1:].strip()
                self.i += 1
            elif line[0] in "\"'":
                m = re.match(r"""("(?:[^"\\]|\\.)*"|'(?:[^']|'')*')\s*:(.*)$""", line)
                key, rest = unquote([m[1]]), m[2].strip()
            else:
                m = re.match(r"(.*?):(?: (.*))?$", line)
                key, rest = m[1], (m[2] or "").strip()
            if rest:
                out[key] = self.scalar(rest, indent)
            else:
                nxt = self.lines[self.i] if self.i < len(self.lines) else (0, "")
                if nxt[0] > indent or (nxt[0] == indent and nxt[1].startswith("- ")):
                    out[key] = self.block()
                else:
                    out[key] = None
        return out


# ---------- Logique -> règles « cible <- expression » ----------
# expression : True / False / numéro d'élément / ["&", ...] / ["|", ...]
CUBE = "_TR_Cube_Collected"
ids = {}


def bit(name):
    return ids.setdefault(name, len(ids))


def join(op, parts):
    neutral = op == "&"
    kept = []
    for p in parts:
        if p is neutral:
            continue
        if p is (not neutral):
            return p
        kept.extend(p[1:] if isinstance(p, list) and p[0] == op else [p])
    return neutral if not kept else kept[0] if len(kept) == 1 else [op, *kept]


def parse(tokens, lookup):
    items, op = [], "&"
    while tokens:
        t = tokens.pop(0)
        if t in ("&", "|"):
            op = t
        elif t == "(":
            items.append(parse(tokens, lookup))
        elif t == ")":
            break
        else:
            items.append(True if t == "True" else False if t == "False" else lookup(t))
    return join(op, items)


def substitute(e, values):
    if isinstance(e, list):
        return join(e[0], [substitute(x, values) for x in e[1:]])
    if e is True or e is False:
        return e
    return values.get(e, e)


def build(raw, cube_list):
    known = set()
    for item in raw["items"]:
        m = re.match(r"^(.+) #(\d+)$", item)
        name = item if not m else m[1] if m[2] == "0" else f"{m[1]} x {int(m[2]) + 1}"
        known.add(name)
    chest_cube = {c: q for c, q in cube_list if c in set(raw["items"]) and q in set(raw["items"])}
    cube_collected = {q: q + CUBE for q in chest_cube.values()}

    unknown = set()

    def lookup(name):
        name = cube_collected.get(name, name)
        if name not in known and not name.startswith("\\") and not name.endswith(CUBE):
            unknown.add(name)
        return bit(name)

    def expr(text):
        tokens = [t.strip() for t in re.split(r"\s*([(&|)])\s*", str(text))]
        return parse([t for t in tokens if t], lookup)

    areas = {}

    def index(a):
        areas[a["name"]] = a
        for s in (a.get("sub_areas") or {}).values():
            index(s)

    index(raw["areas"])

    rules, checks, exit_src, entrance_dst = [], {}, {}, {}

    def rule(target, e):
        if e is not False:
            rules.append([bit(target), e])

    day, night = bit("Day"), bit("Night")
    as_day, as_night = {day: True, night: False}, {day: False, night: True}
    check_defs = dict(raw["checks"])
    for q in cube_collected:
        check_defs[q] = {"short_name": q.split("\\")[-1], "type": "cube"}

    def full(area, name):
        return name if name.startswith("\\") else f"{area}\\{name}"

    for name, a in areas.items():
        abstract, tod = a.get("abstract"), a.get("allowed_time_of_day")
        both = not abstract and tod == 3
        here_day, here_night = bit(name + "_DAY") if both else bit(name), bit(name + "_NIGHT") if both else bit(name)

        def versions(e):
            """(expression de jour, expression de nuit) depuis cette zone."""
            if abstract:
                return e, e
            d = join("&", [substitute(e, as_day), here_day])
            n = join("&", [substitute(e, as_night), here_night])
            if both:
                return d, n
            return (d, False) if tod == 1 else (False, n)

        if a.get("can_sleep"):
            rule(name + "_DAY", here_night)
            rule(name + "_NIGHT", here_day)

        for ex, text in (a.get("exits") or {}).items():
            target = full(name, ex)
            d, n = versions(expr(text))
            if target in areas:   # passage direct d'une zone à l'autre
                dest = areas[target]
                if dest.get("allowed_time_of_day") == 3:
                    rule(target + "_DAY", d)
                    rule(target + "_NIGHT", n)
                else:
                    rule(target, d if dest.get("allowed_time_of_day") == 1 else n)
            elif target in raw["exits"]:   # sortie qui dépend des entrées (ER)
                rule(target, d if abstract else join("|", [d, n]))
                # une même sortie peut être citée par plusieurs zones (statue partagée) : chacune suffit
                before = exit_src.get(target, [False, False])
                exit_src[target] = [join("|", [before[0], d]), join("|", [before[1], n])]
            else:
                sys.exit(f"sortie inconnue : {target}")

        for loc, text in (a.get("locations") or {}).items():
            lid = full(name, loc)
            d, n = versions(expr(text))
            rule(lid, d if abstract else join("|", [d, n]))
            if lid in check_defs and not loc.startswith("\\"):
                region = a.get("hint_region")
                if not region:
                    region = "Lanayru Desert" if re.search("Temple of Time|Goddess Cube at Ride", lid) else "?"
                c = check_defs[lid]
                checks[lid] = {"b": bit(lid), "id": lid, "n": c["short_name"], "r": region, "t": c.get("type") or ""}

        for ent in a.get("entrances") or []:
            eid = f"{name}\\{ent}"
            etod = raw["entrances"][eid]["allowed_time_of_day"]
            if etod == 3:
                rule(name + "_DAY", bit(eid + "_DAY"))
                rule(name + "_NIGHT", bit(eid + "_NIGHT"))
                entrance_dst[eid] = [bit(eid + "_DAY"), bit(eid + "_NIGHT")]
            else:
                area_req = name + ("_DAY" if etod == 1 else "_NIGHT") if both else name
                rule(area_req, bit(eid))
                entrance_dst[eid] = [bit(eid), None] if etod == 1 else [None, bit(eid)]

    # Entrées « vanilla » et groupes de donjons / épreuves
    by_short = {}
    for eid, d in raw["entrances"].items():
        by_short[d["short_name"]] = eid
        by_short[eid.split("\\")[-1]] = eid
    vanilla = {x: by_short[d["vanilla"]] for x, d in raw["exits"].items() if d.get("vanilla") in by_short}
    pools = {}
    for pool, data in raw["linked_entrances"].items():
        pools[pool] = {}
        for loc, e in data.items():
            outs = e["exit_from_outside"]
            outs = outs if isinstance(outs, list) else [outs]
            pools[pool][loc] = {"out": outs, "inn": e["exit_from_inside"],
                                "inEnt": vanilla[outs[0]], "outEnt": vanilla[e["exit_from_inside"]]}

    # Départ aléatoire et statues d'arrivée dans chaque province
    region_of = {f"{n}\\{e}": a.get("hint_region") for n, a in areas.items() for e in a.get("entrances") or []}

    def spot(eid):
        d = raw["entrances"][eid]
        return {"id": eid, "n": d["short_name"], "p": d.get("province") or "", "r": region_of.get(eid)}

    starts = [spot(e) for e, d in raw["entrances"].items() if e in region_of and d.get("can-start-at") is not False]
    statues = {}
    for x, d in raw["exits"].items():
        province = d.get("pillar-province")
        if province:
            statues[province] = {"exit": x, "list": [
                spot(e) for e, v in raw["entrances"].items()
                if v.get("subtype") == "bird-statue-entrance" and v.get("province") == province
                and "Fire Sanctuary" not in v["short_name"]]}

    for cube in cube_collected:
        bit(cube + CUBE)
    if unknown:
        print("Éléments non reconnus :", sorted(unknown))
    return {"rules": rules, "checks": list(checks.values()), "exits": exit_src, "entrances": entrance_dst,
            "vanilla": vanilla, "pools": pools, "starts": starts, "statues": statues,
            "completion": raw["dungeon_completion_requirements"]}


# ---------- Images ----------
IMAGES = {
    "": ["Beetle_Icon", "Hook_Beetle_Icon", "Quick_Beetle_Icon", "Tough_Beetle_Icon", "Slingshot_Icon", "Scattershot_Icon",
         "Bomb_Icon", "Gust_Bellows_Icon", "Whip_Icon", "Clawshots_Icon", "Bow_Icon", "Iron_Bow_Icon", "Sacred_Bow_Icon",
         "Bugnet_Icon", "Big_Bugnet_Icon", "bottle", "pouch", "sea_chart", "bird_statuette"],
    "main quest": ["Digging_Mitts", "Mogma_Mitts", "Water_Dragon_Scale", "Fireshield_Earrings", "Goddess_Harp", "Sailcloth",
                   "Scrapper", "tadtones", "ltf", "1_Triforce", "2_Triforce", "Full_Triforce"],
    "songs": ["Ballad_of_the_Goddess", "Farores_Courage", "Nayrus_Wisdom", "Dins_Power", "SOTH1", "SOTH2", "SOTH4"],
    "swords": ["Practice Sword", "Goddess Sword", "Goddess Long Sword", "Goddess White Sword", "Master Sword", "True Master Sword"],
    "tablets": ["emerald_tablet", "ruby_tablet", "amber_tablet"],
    "wallets": ["smallWallet", "mediumWallet", "bigWallet", "giantWallet", "tycoonWallet", "extraWallet"],
    "sidequests": ["cawlins_letter", "cbeetle", "rattle", "crystal", "goddess_cube"],
    "dungeons": ["1_smallKey", "2_smallKey", "3_smallKey", "SS_Golden_Carving_Icon", "SS_Dragon_Sculpture_Icon",
                 "SS_Ancient_Circuit_Icon", "SS_Blessed_Idol_Icon", "SS_Squid_Carving_Icon", "SS_Mysterious_Crystals_Icon",
                 "et_key_1", "et_key_2", "et_key_3", "et_key_4", "et_key_5", "Stone_of_Trials", "entrance"],
}
MAPS = ["Sky", "Skyloft", "Faron", "Eldin", "Lanayru"]


def copy_images(assets):
    dst = os.path.join(HERE, "items", "ss")
    os.makedirs(os.path.join(dst, "map"), exist_ok=True)
    for folder, names in IMAGES.items():
        for n in names:
            shutil.copyfile(os.path.join(assets, folder, n + ".png"), os.path.join(dst, n.replace(" ", "_") + ".png"))
    for n in MAPS:
        shutil.copyfile(os.path.join(assets, "maps", n + ".png"), os.path.join(dst, "map", n + ".png"))


def main():
    read = lambda *p: open(os.path.join(SRC, *p), encoding="utf-8").read()
    raw = Yaml(read("testData", "dump.yaml").replace("\r", "")).block()
    data = build(raw, json.loads(read("src", "data", "goddessCubes2.json")))
    data["names"] = list(ids)
    data["maps"] = json.loads(read("src", "data", "mapData.json"))
    with open(os.path.join(HERE, "ss_data.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("// Généré par ss_build.py à partir de SS-Randomizer-Tracker (robojumper, GPL-3.0) — ne pas modifier à la main.\n")
        fh.write("const SSDATA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    copy_images(os.path.join(SRC, "src", "assets"))
    regions = {}
    for c in data["checks"]:
        regions[c["r"]] = regions.get(c["r"], 0) + 1
    print(f"{len(data['checks'])} lieux, {len(data['rules'])} règles, {len(ids)} éléments")
    print(regions)
    print(sorted({c["t"] for c in data["checks"]}))


if __name__ == "__main__":
    main()
