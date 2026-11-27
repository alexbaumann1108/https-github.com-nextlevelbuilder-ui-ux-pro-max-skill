"""Optical respacing for Frigate Display: trim only letters whose side space,
measured across the middle of the letter (not the slanted outer edge), is
much larger than the norm."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

src, out = sys.argv[1], sys.argv[2]
t = TTFont(src)
cm, hm, glyf = t.getBestCmap(), t["hmtx"], t["glyf"]
upm = t["head"].unitsPerEm
os2 = t["OS/2"]
cap, xh = os2.sCapHeight or 1400, os2.sxHeight or 1000
asc = t["hhea"].ascent
font = ImageFont.truetype(src, upm)   # 1 px = 1 font unit

def side_space(ch):
    """Closest approach of ink to the left and right edges of the advance, in the middle band."""
    adv = hm[cm[ord(ch)]][0]
    h = cap if (ch.isupper() or ch.isdigit()) else xh
    pad = 800
    img = Image.new("L", (adv + 2 * pad, upm + 400), 0)
    ImageDraw.Draw(img).text((pad, 0), ch, font=font, fill=255, anchor="la")
    a = np.asarray(img) > 128
    base = asc  # baseline row with anchor "la" (top = ascender)
    rows = a[int(base - h * 0.75): int(base - h * 0.25)]
    cols = np.nonzero(rows.any(0))[0]
    if not len(cols):
        return None
    left = []; right = []
    for r in rows:
        c = np.nonzero(r)[0]
        if len(c):
            left.append(c.min() - pad); right.append(pad + adv - c.max())
    return min(left), min(right)

DIAGONALS = set("AKVWXYkvwxy")
groups = {"upper": [c for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"], "lower": list("abcdefghijklmnopqrstuvwxyz"), "digit": list("0123456789")}
changed = []
for name, chars in groups.items():
    sp = {c: side_space(c) for c in chars}
    allv = [v for s in sp.values() if s for v in s]
    norm = float(np.median(allv))
    limit = norm * 1.45
    for c, s in sp.items():
        # Only the slanted diagonal letters had gaps. Open letters like L, T,
        # C and r look roomy in the middle on purpose; trimming them crowds
        # the next letter.
        if not s or c not in DIAGONALS:
            continue
        L, R = s
        dl = max(0, L - limit); dr = max(0, R - limit)
        if not (dl or dr):
            continue
        g = cm[ord(c)]
        adv, lsb = hm[g]
        glyph = glyf[g]
        shift = -round(dl)
        if glyph.isComposite():
            for comp in glyph.components:
                comp.x += shift
        elif glyph.numberOfContours > 0:
            glyph.coordinates.translate((shift, 0))
        glyph.recalcBounds(glyf)
        hm[g] = (round(adv - dl - dr), lsb + shift)
        changed.append(f"{c}(-{round(dl)}/-{round(dr)})")
    print(name, "median side space", round(norm))
t.save(out)
print("trimmed:", " ".join(changed))
