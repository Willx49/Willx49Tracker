"""Liste les drapeaux GameData valides (IsGet.* / PouchData.*.StockNum) du jeu, à partir de TON romfs.
Lecture seule. Usage : python -I scan_flags.py <dossier OOTRR-main> <romfs> > flags.txt"""
import sys
sys.path.insert(0, sys.argv[1])
from pathlib import Path
from ootrr.formats.byml import read_byml
from ootrr.formats.gamedata import flag_hash, index
from ootrr.formats.zs import ZsCodec

romfs = Path(sys.argv[2])
codec = ZsCodec(romfs)
idx = index(read_byml(codec.decompress(next((romfs / "GameData").glob("GameDataList*.byml.zs")))))
rows = read_byml(codec.decompress(next((romfs / "RSDB").glob("PouchActorInfo.Product.*.rstbl.byml.zs"))))
names = [r.get("__RowId") for r in rows]
print(len(names), "acteurs")
for n in names:
    hits = [p % n for p in ("IsGet.%s", "PouchData.%s.StockNum", "PouchData.%s.IsGet") if flag_hash(p % n) in idx]
    if hits:
        print(n, hits)
