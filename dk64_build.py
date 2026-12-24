# Fabrique dk64_data.js à partir de la table mémoire de GSTHD_DK64 (JXJacob, MIT) :
#   python dk64_build.py "<dossier du tracker GSTHD>"
import csv, json, os, sys

rows = []
with open(os.path.join(sys.argv[1], "Autotrackers", "DK64.csv"), encoding="utf-8-sig", newline="") as fh:
    for r in csv.reader(fh):
        if len(r) < 11 or r[0] == "name" or r[6] == "system" or r[0].endswith("_double"):
            continue
        name, addr, size, _, mask, offset, kind, group, _, version, pointer = r[:11]
        rows.append([name, int(addr, 16), int(size), int(mask or 0), int(offset or 0), 1 if kind == "collectable" else 0,
                     group if kind == "collectable" else "", int(version or 0), 1 if pointer == "TRUE" else 0])
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dk64_data.js"), "w", encoding="utf-8") as out:
    out.write("// généré par dk64_build.py : [nom, adresse, bits, masque, décalage, compteur, groupe, version, pointeur]\n")
    out.write("window.DK64_MEMORY = " + json.dumps(rows, separators=(",", ":")) + ";\n")
print(len(rows), "lignes")
