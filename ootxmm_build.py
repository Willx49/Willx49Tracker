"""Génère ootxmm_data.js (logique et checks d'OoTMM, licence MIT, (c) OoTMM Team) pour la carte du tracker.

Usage : python ootxmm_build.py <dossier « data » du dépôt github.com/OoTMM/OoTMM>
"""
import glob
import json
import os
import re
import sys


def lines(path):
    with open(path, encoding="utf-8") as fh:
        for raw in fh:
            line = raw.rstrip()
            if line.strip() and not line.strip().startswith("#"):
                yield line


def pair(line):
    """'  "clé": "valeur" # commentaire' -> (retrait, clé, valeur ou None)."""
    m = re.match(r'^(\s*)(?:"((?:[^"\\]|\\.)*)"|([^\s"#][^:#]*?))\s*:\s*(.*)$', line)
    if not m:
        return None
    value = m[4].strip()
    if value.startswith('"'):
        value = value[1:value.index('"', 1)]
    else:
        value = value.split(" #")[0].strip()
    return len(m[1]), m[2] if m[2] is not None else m[3], value or None


def macros(path):
    out = {}
    for line in lines(path):
        item = pair(line)
        if not item or item[2] is None:
            item = (0, item[1], line.split(":", 1)[1].strip()) if item else None
        if not item:
            continue
        _, key, value = item
        m = re.match(r"^(\w+)\s*(?:\((.*)\))?$", key)
        params = [p.strip() for p in m[2].split(",")] if m[2] else []
        out[m[1]] = [params, value]
    return out


def world(path, game, area, regions):
    region = section = None
    for line in lines(path):
        item = pair(line)
        if not item:
            raise SystemExit(f"ligne illisible dans {path} : {line}")
        indent, key, value = item
        if indent == 0:
            region = regions[f"{game}:{key}"] = {"area": f"{game}:{area}", "exits": {}, "events": {}, "locations": {}}
        elif indent == 2:
            section = key if value is None else None
        elif section in ("exits", "events", "locations") and value is not None:
            region[section][key] = value


def main():
    data = sys.argv[1]
    regions = {}
    for game in ("oot", "mm"):
        boss_area = {}
        kinds = ["overworld", "dungeons", "boss"] + (["us"] if game == "mm" else [])
        for kind in kinds:
            for path in sorted(glob.glob(os.path.join(data, "world", game, kind, "*.yml"))):
                area = os.path.splitext(os.path.basename(path))[0]
                if area == "deku_palace_us":
                    area = "deku_palace"
                if kind == "boss":   # la salle du boss compte avec son donjon
                    with open(path, encoding="utf-8") as fh:
                        code = re.search(r"^\s+dungeon:\s*(\w+)", fh.read(), re.M)
                    area = boss_area.get(code[1], area) if code else area
                if kind == "dungeons":
                    with open(path, encoding="utf-8") as fh:
                        code = re.search(r"^\s+dungeon:\s*(\w+)", fh.read(), re.M)
                    if code:
                        boss_area.setdefault(code[1], area)
                world(path, game, area, regions)

    scenes = {}
    for line in lines(os.path.join(data, "defs", "scenes.yml")):
        item = pair(line)
        if item and item[2]:
            scenes[item[1]] = int(item[2], 0)

    # lieu -> [type, objet] et, si le jeu garde un drapeau lisible : + [genre, numéro de scène, drapeau]
    checks, used = {"oot": {}, "mm": {}}, {}
    for game in checks:
        for path in sorted(glob.glob(os.path.join(data, "checks", game, "**", "*.xml"), recursive=True)):
            if "dungeons_mq" in path:
                continue
            with open(path, encoding="utf-8") as fh:
                text = re.sub(r"<!--.*?-->", "", fh.read(), flags=re.S)
            scene = None
            for tag, attrs in re.findall(r"<(\w+)\s([^>]*?)/?>", text):
                a = dict(re.findall(r'(\w+)="([^"]*)"', attrs))
                if tag == "scene":
                    scene = scenes.get(f"{game.upper()}_{a.get('id')}")
                if "location" not in a or a["location"] in checks[game]:
                    continue
                entry = checks[game][a["location"]] = [tag, a.get("item", "")]
                flag = int(a["flag"], 0) if "flag" in a else None
                if flag is None:
                    continue
                if tag == "gs" and game == "oot" and flag < 192:
                    where = ("g", 0, flag)
                elif tag in ("chest", "collectible") and scene is not None and flag < 32 and (game == "oot" or scene < 120):
                    where = ("c" if tag == "chest" else "i", scene, flag)
                else:
                    continue
                entry.extend(where)
                used.setdefault((game,) + where, []).append(entry)
    for entries in used.values():   # un drapeau partagé par deux lieux ne dit pas lequel est fait
        if len(entries) > 1:
            for entry in entries:
                del entry[2:]
    print(sum(1 for g in checks.values() for e in g.values() if len(e) > 2), "checks avec drapeau,",
          sum(len(v) for v in used.values() if len(v) > 1), "partagés ignorés")

    common = macros(os.path.join(data, "macros", "macros_common.yml"))
    out = {"regions": regions, "checks": checks,
           "macros": {g: {**common, **macros(os.path.join(data, "macros", f"macros_{g}.yml"))} for g in ("oot", "mm")}}
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ootxmm_data.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("// Généré par ootxmm_build.py depuis github.com/OoTMM/OoTMM (licence MIT, (c) 2020-2022 OoTMM Team). Ne pas modifier.\n")
        fh.write("window.OOTXMM = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")

    # contrôles : sorties et lieux sans correspondance
    for key, r in regions.items():
        game = key.split(":")[0]
        for target in r["exits"]:
            if f"{game}:{target}" not in regions and not re.match(r"(OOT|MM) ", target):
                print("sortie inconnue :", key, "->", target)
        for name in r["locations"]:
            if name not in checks[game] and "Gossip" not in name:
                print("lieu sans check :", game, name)
    print(len(regions), "régions,", sum(len(r["locations"]) for r in regions.values()), "lieux")


if __name__ == "__main__":
    main()
