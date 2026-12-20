#!/usr/bin/env python3
"""Génère les fichiers du map tracker OOTRR à partir du paquet PopTracker « OoTRR Map Tracker (maps) ».

    python ootrr_build.py <dossier du zip décompressé>

Produit :
  ootrr_logic.js     la logique (scripts/logic.lua) traduite en JavaScript
  ootrr_mapdata.js   cartes, épingles, noms des checks, tables Archipelago
  items/ootrr/map/   les cartes en WebP (transparence gardée)
Le paquet est sous licence de ses auteurs ; seule la traduction des données est faite ici.
"""
import json, os, re, sys
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get("TEMP", "."), "ootr")
OUT = os.path.dirname(os.path.abspath(__file__))

# ---------------------------------------------------------------- Lua -> JS (sous-ensemble utilisé par logic.lua)
TOK = re.compile(r'''(?P<ws>\s+)|(?P<cm>--[^\n]*)|(?P<str>"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(?P<num>\d+(?:\.\d+)?)
  |(?P<name>[A-Za-z_][A-Za-z_0-9]*)|(?P<op>\.\.|==|~=|<=|>=|[{}()\[\],;=<>+\-*/%#.:])''', re.X)


def tokens(src):
    out, pos = [], 0
    while pos < len(src):
        m = TOK.match(src, pos)
        if not m:
            raise SyntaxError("caractère inattendu : %r" % src[pos:pos + 30])
        pos = m.end()
        if m.lastgroup in ("ws", "cm"):
            continue
        out.append((m.lastgroup, m.group()))
    return out


class P:
    def __init__(self, toks):
        self.t, self.i = toks, 0

    def peek(self, k=0):
        return self.t[self.i + k] if self.i + k < len(self.t) else (None, None)

    def eat(self, val=None):
        tok = self.t[self.i]
        if val is not None and tok[1] != val:
            raise SyntaxError("attendu %r, trouvé %r (token %d)" % (val, tok[1], self.i))
        self.i += 1
        return tok

    def accept(self, val):
        if self.peek()[1] == val:
            self.i += 1
            return True
        return False

    # expression -> JS, toujours entièrement parenthésée
    def expr(self):
        return self.or_()

    def or_(self):
        a = self.and_()
        while self.peek() == ("name", "or"):
            self.eat()
            a = "(%s || %s)" % (a, self.and_())
        return a

    def and_(self):
        a = self.cmp()
        while self.peek() == ("name", "and"):
            self.eat()
            a = "(%s && %s)" % (a, self.cmp())
        return a

    def cmp(self):
        a = self.add()
        ops = {"==": "===", "~=": "!==", "<": "<", ">": ">", "<=": "<=", ">=": ">="}
        while self.peek()[1] in ops and self.peek()[0] == "op":
            o = ops[self.eat()[1]]
            a = "(%s %s %s)" % (a, o, self.add())
        return a

    def add(self):
        a = self.mul()
        while self.peek()[0] == "op" and self.peek()[1] in "+-":
            o = self.eat()[1]
            a = "(%s %s %s)" % (a, o, self.mul())
        return a

    def mul(self):
        a = self.unary()
        while self.peek()[0] == "op" and self.peek()[1] in ("*", "/", "%"):
            o = self.eat()[1]
            a = "(%s %s %s)" % (a, o, self.unary())
        return a

    def unary(self):
        if self.peek() == ("name", "not"):
            self.eat()
            return "(!%s)" % self.unary()
        if self.peek() == ("op", "-"):
            self.eat()
            return "(-%s)" % self.unary()
        return self.postfix()

    def postfix(self):
        a = self.primary()
        while True:
            k, v = self.peek()
            if v == "[" and k == "op":
                self.eat()
                a += "[%s]" % self.expr()
                self.eat("]")
            elif v == "." and k == "op":
                self.eat()
                a += "." + self.eat()[1]
            elif v == "(" and k == "op":
                self.eat()
                args = []
                while not self.accept(")"):
                    args.append(self.expr())
                    self.accept(",")
                a += "(%s)" % ", ".join(args)
            else:
                return a

    def primary(self):
        k, v = self.eat()
        if k == "num":
            return v
        if k == "str":
            return json.dumps(json.loads(v) if v[0] == '"' else v[1:-1], ensure_ascii=False)
        if k == "name":
            if v == "true" or v == "false":
                return v
            if v == "nil":
                return "null"
            if v == "function":
                self.eat("(")
                params = []
                while not self.accept(")"):
                    params.append(self.eat()[1])
                    self.accept(",")
                self.eat("return")
                body = self.expr()
                self.eat("end")
                return "((%s) => %s)" % (", ".join(params), body)
            return {"math": "Math"}.get(v, v)
        if v == "(":
            e = self.expr()
            self.eat(")")
            return "(%s)" % e
        if v == "{":
            return self.table()
        raise SyntaxError("expression inattendue : %r" % (v,))

    def table(self):
        keyed, items = False, []
        while not self.accept("}"):
            if self.peek() == ("op", "["):
                self.eat()
                key = self.expr()
                self.eat("]")
                self.eat("=")
                items.append("%s: %s" % (key if key.startswith('"') else "[%s]" % key, self.expr()))
                keyed = True
            elif self.peek()[0] == "name" and self.peek(1) == ("op", "="):
                key = self.eat()[1]
                self.eat("=")
                items.append("%s: %s" % (json.dumps(key), self.expr()))
                keyed = True
            else:
                items.append(self.expr())
            if not self.accept(","):
                self.accept(";")
        return ("{%s}" if keyed else "[%s]") % ", ".join(items)

    def statements(self):
        out = []
        while self.i < len(self.t):
            lhs = self.eat()[1]
            while self.peek() == ("op", "["):
                self.eat()
                lhs += "[%s]" % self.expr()
                self.eat("]")
            self.eat("=")
            out.append("%s = %s;" % (lhs, self.expr()))
        return out


def build_logic():
    raw = open(os.path.join(SRC, "scripts/logic.lua"), encoding="utf-8").read().split("\n")
    cut = next(i for i, l in enumerate(raw) if l.startswith("local AGES"))
    data = "\n".join(raw[:cut])
    # noms des checks : « -- <n> <nom> » en bout de ligne de LOCS
    names = {}
    for l in raw[:cut]:
        m = re.search(r"\}, -- (\d+) (.*)$", l)
        if m:
            names[int(m.group(1))] = m.group(2)
    stmts = P(tokens(data)).statements()
    decl = {"H": "const H = {};"}
    body = []
    for s in stmts:
        if s == "H = [];":
            continue                      # déclaré plus haut
        if s.startswith("H["):
            body.append(s)
        else:
            nm = s.split(" = ")[0]
            body.append("const " + s)
    exports = "KIND CODES GATE ADULT_SPAWN SETTING_DEFAULTS PRE SETTING_ITEMS GANON_KEY_HELPER COUNT_CONDITIONS KD EXITS ENTRANCES EVENTS LOCS".split()
    js = ["// Généré par ootrr_build.py à partir de scripts/logic.lua du paquet « OoTRR Map Tracker (maps) » : ne pas modifier à la main.",
          "// env : { S, has, ev, hearts, shops, skip_rauru, pre, small_key, boss_key, boss_mode, SHUFFLED_KEYS } (fournis par ootrr_engine.js)",
          "function makeOOTRRLogic(env) {",
          "  const S = env.S;",
          "  const has = (...a) => env.has(...a), ev = (...a) => env.ev(...a), hearts = (...a) => env.hearts(...a), shops = (...a) => env.shops(...a);",
          "  const boss_mode = (...a) => env.boss_mode(...a), SHUFFLED_KEYS = env.SHUFFLED_KEYS;",
          "  const skip_rauru = (...a) => env.skip_rauru(...a), pre = (...a) => env.pre(...a), small_key = (...a) => env.small_key(...a), boss_key = (...a) => env.boss_key(...a);",
          "  const H = {};"]
    js += ["  " + b for b in body]
    js += ["  return { H, " + ", ".join(exports) + " };", "}", ""]
    return "\n".join(js), names


# ---------------------------------------------------------------- cartes et checks
def build_data(names):
    locs = json.load(open(os.path.join(SRC, "locations/locations.json"), encoding="utf-8-sig"))
    maps = {m["name"]: m for m in json.load(open(os.path.join(SRC, "maps/maps.json"), encoding="utf-8-sig"))}
    tabs = json.load(open(os.path.join(SRC, "layouts/tabs.json"), encoding="utf-8-sig"))["map_tabs"]

    # ordre et groupes d'après les onglets du paquet
    order = []  # (map id, groupe, libellé)
    for t in tabs["tabs"]:
        if t["title"] == "Hyrule":
            continue
        if t["title"] == "Dungeons":
            for d in t["content"]["tabs"]:
                for f in d["content"]["tabs"]:
                    mid = f["content"]["maps"][0]
                    label = d["title"] if f["title"] == "Overview" else "%s %s" % (d["title"], f["title"])
                    order.append((mid, "dungeon", label))
        else:
            for a in t["content"]["tabs"]:
                order.append((a["content"]["maps"][0], "area", a["title"]))

    os.makedirs(os.path.join(OUT, "items/ootrr/map"), exist_ok=True)
    outmaps, seen_img = [], {}
    ow = maps["Overworld"]
    for mid, group, label in [("Overworld", "world", "Hyrule")] + order:
        m = maps[mid]
        src = os.path.join(SRC, m["img"])
        stem = os.path.splitext(os.path.basename(m["img"]))[0].lower()
        im = Image.open(src)
        w, h = im.size
        dst = os.path.join(OUT, "items/ootrr/map", stem + ".webp")
        if stem not in seen_img and not (os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src)):
            im.convert("RGBA").save(dst, "WEBP", quality=82, method=6)
        seen_img[stem] = True
        outmaps.append({"id": mid, "f": stem, "w": w, "h": h, "group": group, "label": label,
                        "size": max(16, round(max(w, h) * 0.026)), "border": max(2, round(max(w, h) * 0.002))})

    by_id = {m["id"]: m for m in outmaps}
    points, checks = [], {}
    for l in locs:
        mp = l["map_locations"][0]
        if mp["map"] not in by_id:
            continue
        idx = [int(s["access_rules"][0].split("|")[1]) for s in l["sections"]]
        for s, i in zip(l["sections"], idx):
            checks[i] = s["name"]
            if i in names and names[i] != s["name"]:
                raise SystemExit("nom différent pour %d : %r / %r" % (i, names[i], s["name"]))
        points.append({"m": mp["map"], "x": mp["x"], "y": mp["y"], "n": l["name"], "s": idx})
    total = max(checks)
    assert sorted(checks) == list(range(1, total + 1)), "indices de checks non continus"
    for p in points:
        m = by_id[p["m"]]
        assert 0 <= p["x"] <= m["w"] and 0 <= p["y"] <= m["h"], (p, m["w"], m["h"])

    # Archipelago : numéro de lieu -> index du check
    ap = open(os.path.join(SRC, "scripts/autotracking.lua"), encoding="utf-8").read()
    sect = re.search(r"AP_SECTIONS = \{(.*?)\n\}", ap, re.S).group(1)
    secs = re.findall(r'"(@[^"]*)"', sect)
    assert len(secs) == total, (len(secs), total)
    by_path = {}
    for i, path in enumerate(secs, 1):
        by_path.setdefault(path, i)
    locsec = re.search(r"AP_LOCATIONS = \{(.*?)\n\}", ap, re.S).group(1)
    ap_loc = {}
    for lid, path in re.findall(r'\[(\d+)\] = "(@[^"]*)"', locsec):
        if path not in by_path:
            raise SystemExit("section Archipelago inconnue : " + path)
        ap_loc[int(lid)] = by_path[path]
    hearts = {int(a): b for a, b in re.findall(r"\[(\d+)\] = \"([^\"]+)\"", re.search(r"AP_BOSS_HEARTS = \{(.*?)\}", ap).group(1))}
    bsec = re.search(r"AP_BOSS_SECTIONS = \{(.*?)\n\}", ap, re.S).group(1)
    boss_sec = {b: by_path[p] for b, p in re.findall(r'\["([^"]+)"\] = "(@[^"]*)"', bsec)}
    start = re.search(r"AP_START_SECTIONS = \{(.*?)\}\n", ap, re.S).group(1)
    start_sec = {b: by_path[p] for b, p in re.findall(r'\["([^"]+)"\] = "(@[^"]*)"', start)}

    data = {"maps": outmaps, "points": points, "names": [checks[i] for i in range(1, total + 1)],
            "ap": ap_loc, "apBoss": {str(k): v for k, v in hearts.items()}, "bossSection": boss_sec, "startSection": start_sec}
    return data


def main():
    js, names = build_logic()
    open(os.path.join(OUT, "ootrr_logic.js"), "w", encoding="utf-8", newline="\n").write(js)
    data = build_data(names)
    head = ("// Généré par ootrr_build.py : cartes, épingles et checks du paquet PopTracker « OoTRR Map Tracker (maps) ».\n"
            "// names[i-1] : nom du check i ; ap : numéro de lieu Archipelago -> check.\n")
    open(os.path.join(OUT, "ootrr_mapdata.js"), "w", encoding="utf-8", newline="\n").write(
        head + "const OOTRRDATA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print("checks:", len(data["names"]), "épingles:", len(data["points"]), "cartes:", len(data["maps"]), "lieux AP:", len(data["ap"]))


if __name__ == "__main__":
    main()
