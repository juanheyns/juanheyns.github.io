# Make "Kalam Text": Kalam with a smaller vertical glyph area (same baseline position in a line box).
import sys
from fontTools.ttLib import TTFont
src_dir, out_dir = sys.argv[1], sys.argv[2]
ASC, DESC = 0.80, 0.27          # em; Kalam is 1.06 / 0.53 (difference kept: 0.53)
for w in (400, 700):
    f = TTFont(f"{src_dir}/kalam-latin-{w}-normal.woff2")
    upm = f["head"].unitsPerEm
    hh, os2 = f["hhea"], f["OS/2"]
    print(w, "before: upm", upm, "hhea", hh.ascent, hh.descent, hh.lineGap, "typo", os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap, "win", os2.usWinAscent, os2.usWinDescent, "useTypo", bool(os2.fsSelection & (1 << 7)))
    a, d = round(ASC * upm), round(DESC * upm)
    hh.ascent, hh.descent, hh.lineGap = a, -d, 0
    os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap = a, -d, 0
    os2.usWinAscent, os2.usWinDescent = a, d
    os2.fsSelection |= (1 << 7)   # USE_TYPO_METRICS
    for rec in f["name"].names:
        if rec.nameID in (1, 4, 16):
            rec.string = str(rec.toUnicode()).replace("Kalam", "Kalam Text")
        elif rec.nameID == 6:
            rec.string = str(rec.toUnicode()).replace("Kalam", "KalamText")
    f.flavor = "woff2"
    f.save(f"{out_dir}/kalam-text-{w}.woff2")
    print(w, "after: ", a, -d)
