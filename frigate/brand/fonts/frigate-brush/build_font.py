"""Build "Frigate Brush" (caps only) from the owner's hand-brushed alphabet image."""
import json
import sys
import numpy as np
import potrace
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen

OUT = sys.argv[1]
order = json.load(open("order.json"))
lab = np.load("lab.npy")
gray = np.asarray(Image.open("alphabet.jpg").convert("L"), float)

UPM, CAP = 1000, 700
ROWS = {  # cap top and baseline of each row, in image pixels
    "ABCDEFG": (44, 226),
    "HIJKLMN": (292, 476),
    "OPQRSTU": (541, 724),
    "VWXYZ": (777, 958),
}
SLANT = 0.24
SB = 40                  # side bearing, font units, measured at mid height
UP = 3                   # trace at 3x for smoother curves

# stray specks belong to the nearest letter
big = {v[0]: ch for ch, v in order.items()}
small = [i for i in range(1, lab.max() + 1) if i not in big]
dist, (iy, ix) = ndi.distance_transform_edt(~np.isin(lab, list(big)), return_indices=True)
owner = lab[iy, ix]

def letter_mask(ch):
    b, (y0, y1, x0, x1) = order[ch]
    pad = 12
    y0, x0 = max(0, y0 - pad), max(0, x0 - pad)
    y1, x1 = y1 + pad, x1 + pad
    region = lab[y0:y1, x0:x1]
    mine = (region == b) | ((region > 0) & (owner[y0:y1, x0:x1] == b) & (dist[y0:y1, x0:x1] < 14) & np.isin(region, small))
    # soft edge from the grey image, limited to this letter's pixels (+1px)
    near = ndi.binary_dilation(mine, iterations=1)
    g = gray[y0:y1, x0:x1]
    return near & (g < 150), y0, x0

def trace(mask):
    im = Image.fromarray((mask * 255).astype("uint8"))
    im = im.resize((im.width * UP, im.height * UP), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(1.2))
    bm = potrace.Bitmap(np.asarray(im) <= 127)   # potracer traces False pixels as ink
    return bm.trace(turdsize=6 * UP, alphamax=1.0, opticurve=True, opttolerance=0.25)

glyphs, advances, charstrings = {}, {}, {}
for row, (top, base) in ROWS.items():
    scale = CAP / (base - top)
    for ch in row:
        mask, y0, x0 = letter_mask(ch)
        # Spacing: remove the italic lean (strokes lean ~0.24 px right per px up),
        # then take the letter's typical left/right edge over its full height,
        # ignoring the few rows where a stray brush flick sticks out.
        lefts, rights = [], []
        for yy in range(max(0, int(base - y0 - 0.95 * (base - top))), int(base - y0)):
            xs = np.nonzero(mask[yy])[0] if yy < mask.shape[0] else []
            if len(xs):
                lean = (base - (y0 + yy)) * SLANT
                lefts.append(xs.min() - lean); rights.append(xs.max() - lean)
        mid_l, mid_r = float(np.percentile(lefts, 12)), float(np.percentile(rights, 88))
        fx = lambda px: ((px / UP) - mid_l) * scale + SB
        fy = lambda py: (base - (y0 + py / UP)) * scale
        pen = T2CharStringPen(0, None)
        for curve in trace(mask):
            p = curve.start_point
            pen.moveTo((round(fx(p.x)), round(fy(p.y))))
            for seg in curve.segments:
                if seg.is_corner:
                    pen.lineTo((round(fx(seg.c.x)), round(fy(seg.c.y))))
                    pen.lineTo((round(fx(seg.end_point.x)), round(fy(seg.end_point.y))))
                else:
                    pen.curveTo(
                        (round(fx(seg.c1.x)), round(fy(seg.c1.y))),
                        (round(fx(seg.c2.x)), round(fy(seg.c2.y))),
                        (round(fx(seg.end_point.x)), round(fy(seg.end_point.y))),
                    )
            pen.closePath()
        adv = round((mid_r - mid_l) * scale + 2 * SB)
        advances[ch] = adv
        charstrings[ch] = pen.getCharString()
        sys.stdout.write(ch)
print()

# Simple brush punctuation, drawn to sit with the letters.
def drawn(name, polys, adv):
    pen = T2CharStringPen(adv, None)
    for poly in polys:
        pen.moveTo(poly[0])
        for pt in poly[1:]:
            pen.lineTo(pt)
        pen.closePath()
    charstrings[name] = pen.getCharString()
    advances[name] = adv

drawn("period", [[(40, 0), (120, 14), (128, 80), (58, 70)]], 190)
drawn("comma", [[(60, 80), (138, 92), (120, 10), (20, -120), (66, -6)]], 190)
drawn("quotesingle", [[(190, 720), (295, 735), (230, 480), (180, 475)]], 330)
drawn("hyphen", [[(30, 250), (330, 290), (326, 330), (26, 296)]], 360)
drawn("space", [], 400)
charstrings[".notdef"] = T2CharStringPen(500, None).getCharString(); advances[".notdef"] = 500

names = [".notdef", "space"] + [c for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"] + ["period", "comma", "quotesingle", "hyphen"]
cmap = {32: "space", 46: "period", 44: "comma", 39: "quotesingle", 0x2019: "quotesingle", 45: "hyphen", 0x2010: "hyphen"}
for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
    cmap[ord(c)] = c
    cmap[ord(c.lower())] = c          # caps only: lowercase shows the same letters

fb = FontBuilder(UPM, isTTF=False)
fb.setupGlyphOrder(names)
fb.setupCharacterMap(cmap)
fb.setupCFF("FrigateBrush-Regular", {"FullName": "Frigate Brush"}, {n: charstrings[n] for n in names}, {})
fb.setupHorizontalMetrics({n: (advances[n], 0) for n in names})
fb.setupHorizontalHeader(ascent=900, descent=-260)
fb.setupNameTable({"familyName": "Frigate Brush", "styleName": "Regular",
                   "copyright": "Lettering by Frigate Fly & Light Tackle Charters"})
fb.setupOS2(sTypoAscender=900, sTypoDescender=-260, usWinAscent=1000, usWinDescent=320, sCapHeight=CAP, sxHeight=CAP)
fb.setupPost()
fb.font["head"].macStyle = 0
# real left side bearings from the outlines
from fontTools.pens.boundsPen import BoundsPen
gs = fb.font.getGlyphSet()
for n in names:
    bp = BoundsPen(gs); gs[n].draw(bp)
    fb.font["hmtx"][n] = (advances[n], round(bp.bounds[0]) if bp.bounds else 0)
fb.save(OUT)
print("saved", OUT)
