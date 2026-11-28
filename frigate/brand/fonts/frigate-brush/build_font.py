"""Build "Frigate Brush" from the owner's hand-brushed alphabet and symbol sheets."""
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

def build_glyph(name, mask, y0, base, top, scale):
    """Trace one character and space it by its body (lean removed)."""
    # Spacing: remove the italic lean (strokes lean ~0.24 px right per px up),
    # then take the typical left/right edge over the character's height,
    # ignoring the few rows where a stray brush flick sticks out.
    lefts, rights = [], []
    for yy in range(max(0, int(base - y0 - 0.95 * (base - top))), min(mask.shape[0], int(base - y0) + 1)):
        xs = np.nonzero(mask[yy])[0]
        if len(xs):
            lean = (base - (y0 + yy)) * SLANT
            lefts.append(xs.min() - lean); rights.append(xs.max() - lean)
    if not lefts:  # entirely below the baseline (e.g. a low mark): use all rows
        for yy in range(mask.shape[0]):
            xs = np.nonzero(mask[yy])[0]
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
    advances[name] = round((mid_r - mid_l) * scale + 2 * SB)
    charstrings[name] = pen.getCharString()

for row, (top, base) in ROWS.items():
    scale = CAP / (base - top)
    for ch in row:
        mask, y0, x0 = letter_mask(ch)
        build_glyph(ch, mask, y0, base, top, scale)
        sys.stdout.write(ch)
print()

# ---- numbers and symbols, from the second sheet --------------------------
lab2 = np.load("lab2.npy")
gray2 = np.asarray(Image.open("symbols.png").convert("L"), float)
sym = json.load(open("glyphs.json"))
DIGIT_TOP, DIGIT_BASE = 72, 264            # the 0 runs from its top to the baseline
SCALE2 = CAP / (DIGIT_BASE - DIGIT_TOP)
BASES2 = {0: (DIGIT_TOP, DIGIT_BASE), 1: (476 - 192, 476), 2: (696 - 192, 696), 3: (927 - 192, 927)}
NAMES = {
    "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven",
    "8": "eight", "9": "nine", ".": "period", ",": "comma", ":": "colon", ";": "semicolon", "!": "exclam",
    "?": "question", "'": "quotesingle", '"': "quotedbl", "(": "parenleft", ")": "parenright",
    "[": "bracketleft", "]": "bracketright", "{": "braceleft", "}": "braceright", "-": "hyphen",
    "\u2013": "endash", "\u2014": "emdash", "_": "underscore", "/": "slash", "\\": "backslash", "@": "at",
    "#": "numbersign", "$": "dollar", "%": "percent", "&": "ampersand", "*": "asterisk", "+": "plus",
    "=": "equal", "<": "less", ">": "greater", "~": "asciitilde", "^": "asciicircum", "|": "bar",
    "\u20ac": "Euro", "\u00a3": "sterling", "\u00a5": "yen",
}
for ch, info in sym.items():
    ids = info["ids"]
    ys, xs = np.nonzero(np.isin(lab2, ids))
    pad = 12
    y0, y1 = max(0, ys.min() - pad), ys.max() + pad
    x0, x1 = max(0, xs.min() - pad), xs.max() + pad
    mine = np.isin(lab2[y0:y1, x0:x1], ids)
    mask = ndi.binary_dilation(mine, iterations=1) & (gray2[y0:y1, x0:x1] < 150)
    top, base = BASES2[info["row"]]
    # numbers are drawn a touch taller than the letters, so they're fitted to
    # cap height; symbols use the letters' own scale so they keep their size
    scale = SCALE2 if info["row"] == 0 else CAP / 182
    build_glyph(NAMES[ch], mask, y0, base, top, scale)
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

drawn("space", [], 400)
charstrings[".notdef"] = T2CharStringPen(500, None).getCharString(); advances[".notdef"] = 500

names = [".notdef", "space"] + [c for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"] + [NAMES[c] for c in sym]
cmap = {32: "space", 0xA0: "space"}
for c in sym:
    cmap[ord(c)] = NAMES[c]
# curly quotes and dashes typed by phones and word processors
cmap.update({0x2018: "quotesingle", 0x2019: "quotesingle", 0x201C: "quotedbl", 0x201D: "quotedbl",
             0x2010: "hyphen", 0x2011: "hyphen", 0x2212: "hyphen"})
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
