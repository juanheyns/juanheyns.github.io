#!/usr/bin/env python3
"""Draw the edges of the open pages and write them to src/styles/page-edges.css.

The physical model, from a real notebook: each page leaves the spine low, makes one bow (up, then down),
and from about a third of the page width it lies flat on the cover, all the way to the outer edge.
Seen from above, a higher part of the page shows a little higher on the screen, so the edges follow
that profile:
  - the page outline (clip-path): top edge, bottom edge, rounded outer corners;
  - the stack of page edges under each page (light paper line + darker gap, 2px per page), drawn as
    SVG pieces: the two outer corners, the outer side, the flat bottom (stretched) and the bow (stretched);
  - everything written on the page (ruled lines, text, header) through an SVG displacement filter:
    each pixel moves up or down by the same profile, so the lines and the text on them bow together.
    The filters and their maps go to src/components/BowFilters.astro.

Usage: python3 scripts/page-stack.py [pages]      (default 9)
"""
import base64, math, struct, sys, urllib.parse, zlib
from pathlib import Path

N = int(sys.argv[1]) if len(sys.argv) > 1 else 9
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/styles/page-edges.css"
FILTERS = ROOT / "src/components/BowFilters.astro"

R = 14            # outer corner radius
BOW = 1 / 3       # the bow runs from the spine to this part of the page width; flat after that
HUMP = 4          # px: how far the top of the bow shows above the flat part
LOW = 3           # px: how far the page shows below the flat part at the spine
PEAK_AT = 0.3     # where in the bow the page is highest (0 = spine, 1 = where it lies flat)
DISP = 16         # px range of the displacement map (+-DISP/2): must be more than 2 * max(HUMP, LOW)
MAP_W = 1024      # pixels across one page in the displacement map
LH = 28           # ruled line spacing (--lh)
H = 2 * N         # stack depth
STEPS = 48        # points along the bow

# ---------- the profile: z(u) = height above the cover, u = 0 at the spine .. 1 where the page lies flat ----------
# A smooth bow: z(0) = -LOW, no slope where it meets the cover (u = 1), highest point HUMP near PEAK_AT.
def _shape(u, p): return u ** p * (1 - u) ** 2
_p = math.log(0.5) / math.log(PEAK_AT) if PEAK_AT != 0.5 else 1.0   # sets where the bow is highest
def _z(u, c): return c * _shape(u, _p) - LOW * (1 - u) ** 4
_lo, _hi = 0.0, 1000.0
for _ in range(80):   # find the scale c that makes the highest point exactly HUMP
    c = (_lo + _hi) / 2
    top = max(_z(i / 400, c) for i in range(401))
    _lo, _hi = (c, _hi) if top < HUMP else (_lo, c)
C = (_lo + _hi) / 2
def z(u): return _z(min(max(u, 0.0), 1.0), C)
# offsets in px, from the highest point of the page (the top of the page box) and from the lowest (the box bottom)
def top_y(u): return HUMP - z(u)            # top edge, down from the box top
def bot_v(u): return z(u) + LOW             # bottom edge, up from the box bottom (spine = 0)
FLAT_T, FLAT_B = top_y(1), bot_v(1)          # the flat part: HUMP down from the box top, LOW up from the box bottom

def mix(a, b, t):
    a = [int(a[i:i+2], 16) for i in (1, 3, 5)]; b = [int(b[i:i+2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(a, b))
def ramp(a, b): return [mix(a, b, k / max(N - 1, 1)) for k in range(N)]

PAGES = {
    # light paper lines and grey gaps get darker deeper in the stack (further from the light)
    "left":  dict(light=ramp("#ebe4cf", "#d8cfb5"), dark=ramp("#c2bcae", "#a29c8e"),
                  dx=[math.ceil(k / 2) for k in range(1, N + 1)]),           # the edges step out a little to the left
    "right": dict(light=ramp("#e6dec8", "#d2c8ae"), dark=ramp("#bfb9ab", "#9e988a"),
                  dx=[math.floor(1.5 * k + 0.5) for k in range(1, N + 1)]),   # the fore-edge shows to the right
}
def f(v): return f"{v:.2f}".rstrip("0").rstrip(".")

# ---------- page outline (clip-path). Generic: g = px from the outer edge, u = place in the bow. ----------
def outline(side):
    pct = BOW * 100
    def Xg(g):  return f"{f(g)}px" if side == "left" else f"calc(100% - {f(g)}px)"
    def Xu(u):  # u = 0 at the spine, 1 at BOW of the width
        p = pct * u
        return f"{f(100 - p)}%" if side == "left" else f"{f(p)}%"
    T = lambda v: f"{f(v)}px"
    B = lambda v: f"calc(100% - {f(v)}px)"
    pts = []
    cy = FLAT_T + R                                   # top-outer corner
    for a in range(180, 271, 15):
        t = math.radians(a); pts.append((Xg(R + R * math.cos(t)), T(cy + R * math.sin(t))))
    for i in range(STEPS, -1, -1): pts.append((Xu(i / STEPS), T(top_y(i / STEPS))))     # over the bow to the spine
    for i in range(0, STEPS + 1): pts.append((Xu(i / STEPS), B(bot_v(i / STEPS))))      # back along the bottom
    cy = FLAT_B + R                                   # bottom-outer corner, up from the box bottom
    for a in range(90, 181, 15):
        t = math.radians(a); pts.append((Xg(R + R * math.cos(t)), B(cy - R * math.sin(t))))
    return "polygon(" + ", ".join(f"{x} {y}" for x, y in pts) + ")"

# ---------- stack pieces (SVG). Generic: outer edge at x=0, the page to the right of it. ----------
E = max(max(p["dx"]) for p in PAGES.values()) + 1   # room beyond the outer side
CW = R + E + 8                                        # width of the corner pieces (inside the page)
TH = math.ceil(FLAT_T + R + 2)                        # height of the top-corner piece
BT = math.ceil(HUMP + LOW + R + 4)                    # bottom pieces reach this far up into the page box
BB = H + 2                                            # ... and this far below it
BH = BT + BB
BW = 240                                              # drawing width of the bow piece (it is stretched)

def svg(w, h, vb, body, flip, stretch=False):
    g = f"<g transform='translate({f(vb[0]*2 + vb[2])} 0) scale(-1 1)'>{body}</g>" if flip else body
    par = " preserveAspectRatio='none'" if stretch else ""
    s = f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='{' '.join(f(v) for v in vb)}'{par}>{g}</svg>"
    return 'url("data:image/svg+xml,' + urllib.parse.quote(s, safe="=/:' ") + '")'

def layers(page, shape, use_dx=True, at_top=False):
    """Draw the stack back to front: for each page, a dark copy of the outline, then a light copy 1px in.
    Each page under the top one shows 2px lower along the bottom edge and a little further out along the side.
    At the top it stays level: the binding pulls the pages in, so they do not step down there."""
    out = []
    for k in range(N, 0, -1):
        dx = page["dx"][k - 1] if use_dx else 0
        dy, ly = (0, 0) if at_top else (2 * k, 2 * k - 1)
        for ox, oy, c in ((-dx, dy, page["dark"][k - 1]), (-(dx - 1) if use_dx else 0, ly, page["light"][k - 1])):
            out.append(f"<path d='{shape(ox, oy)}' fill='{c}'/>")
    return "".join(out)

def poly(points): return "M" + " L".join(f"{f(x)} {f(y)}" for x, y in points) + "Z"
def arc(cx, cy, a0, a1, step):
    return [(cx + R * math.cos(math.radians(a)), cy + R * math.sin(math.radians(a))) for a in range(a0, a1 + (1 if step > 0 else -1), step)]

def top_corner(ox, oy):        # y down from the box top
    p = [(0, 200)] + arc(R, FLAT_T + R, 180, 270, 10) + [(CW + 8, FLAT_T), (CW + 8, 200)]
    return poly([(x + ox, y + oy) for x, y in p])

def side(ox, oy):              # the outer side: straight
    return poly([(ox, -10), (40, -10), (40, 10), (ox, 10)])

def bottom_corner(ox, oy):     # y from the box bottom (negative = up)
    p = [(0, -200)] + arc(R, -FLAT_B - R, 180, 90, -10) + [(CW + 8, -FLAT_B), (CW + 8, -200)]
    return poly([(x + ox, y + oy) for x, y in p])

def flat(ox, oy):
    return poly([(-10, -200), (-10, -FLAT_B + oy), (10, -FLAT_B + oy), (10, -200)])

def bow(ox, oy):               # x = 0 where the page lies flat .. BW at the spine; the stack runs on under the other page
    p = [(-10, -200), (-10, -FLAT_B)] + [(BW * i / STEPS, -bot_v(1 - i / STEPS)) for i in range(STEPS + 1)] + [(BW + 10, 0), (BW + 10, -200)]
    return poly([(x, y + oy) for x, y in p])

bow_w = f"calc((100% - {E}px) * {f(BOW)})"
flat_w = f"calc((100% - {E}px) * {f(1 - BOW)} - {CW - 6}px)"   # 3px overlap at each end: no seams
css = [f"""/* GENERATED by scripts/page-stack.py ({N} pages). Do not edit by hand: change the numbers in the script and run it again.
   The page edges: from the spine each page makes one bow (up {HUMP}px, then down) and lies flat on the cover from {round(BOW*100)}% of its width. */
"""]
for side_name, page in PAGES.items():
    flip = side_name == "right"
    near, far = ("left", "right") if side_name == "left" else ("right", "left")
    css.append(f".page.{side_name} {{ clip-path: {outline(side_name)}; }}")
    pieces = [
        (svg(E + R, TH, (-E, 0, E + R, TH), layers(page, top_corner, at_top=True), flip),
         f"{near} 0 top 0 / {E + R}px {TH}px"),
        (svg(E, 1, (-E, 0, E, 1), layers(page, side), flip, stretch=True),
         f"{near} 0 top {TH - 2}px / {E}px calc(100% - {TH + BH - 4}px)"),
        (svg(E + CW, BH, (-E, -BT, E + CW, BH), layers(page, bottom_corner), flip),
         f"{near} 0 bottom 0 / {E + CW}px {BH}px"),
        (svg(8, BH, (0, -BT, 8, BH), layers(page, flat, use_dx=False), flip, stretch=True),
         f"{near} {E + CW - 3}px bottom 0 / {flat_w} {BH}px"),
        (svg(BW, BH, (0, -BT, BW, BH), layers(page, bow, use_dx=False), flip, stretch=True),
         f"{far} 0 bottom 0 / {bow_w} {BH}px"),
    ]
    sx = 2 if flip else 1
    css.append(f""".sag.{side_name} {{
  position: absolute; z-index: 1; top: 0; bottom: -{BB}px; {near}: -{E}px; {far}: 50%; pointer-events: none;
  filter: drop-shadow({sx}px 3px 4px rgba(50,30,10,.26));
  background: {", ".join(f"{u} {pos} no-repeat" for u, pos in pieces)};
}}""")
    css.append(f".page.{side_name} {{ filter: url(#bow-{side_name}); }}")
css.append("""/* the text: a layer over the whole book that does not scroll (Safari draws filters on a scrolling element wrong) */
.bow { position: absolute; inset: 0; z-index: 2; pointer-events: none; filter: url(#bow-spread);
  overflow: hidden; contain: paint; }   /* the filter works on one spread only, not on the whole strip of pages: Safari skips filters on very wide layers */
@media (max-width: 60rem) { .bow { filter: url(#bow-right); } }   /* one page: the spine is on the left */""")
OUT.write_text("\n".join(css) + "\n")

# ---------- displacement maps ----------
# feDisplacementMap: the pixel shown at (x, y) comes from (x, y + DISP * (R - 0.5)). A part of the page that is
# higher (z > 0) must show higher, so it takes its pixels from below: R = 0.5 + z / DISP. G = 0.5: no sideways move.
def page_row(spine_right):
    row = []
    for i in range(MAP_W):
        t = (i + 0.5) / MAP_W                     # 0 at the outer edge .. 1 at the spine (left page)
        s_ = (1 - t) if spine_right else t        # part of the page width from the spine
        row.append(max(0, min(255, round(255 * (0.5 + z(s_ / BOW) / DISP)))))
    return row
def png(row):
    raw = b"\x00" + b"".join(bytes((v, 128, 128)) for v in row)
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", len(row), 1, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    return "data:image/png;base64," + base64.b64encode(data).decode()
L, Rr = page_row(True), page_row(False)
# Browsers move each pixel by a whole device pixel, so a long straight line climbs in visible steps.
# Anti-aliasing: displace four times, at -3/8, -1/8, +1/8 and +3/8 of a device pixel, and average.
# A step then blends over one device pixel; where nothing moves, all four agree and the text stays sharp.
# The offsets assume 2 device pixels per CSS px; the script in Notebook.astro corrects them for the screen.
AA = (-3, -1, 1, 3)   # eighths of a device pixel
def filt(fid, row):
    out = [f'  <filter id="{fid}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">',
           f'    <feImage href="{png(row)}" preserveAspectRatio="none" result="map" />']
    for i, k in enumerate(AA):
        out.append(f'    <feComponentTransfer in="map" result="m{i}"><feFuncR type="linear" slope="1" intercept="{k / 8 / 2 / DISP:.7f}" data-aa="{k}" /></feComponentTransfer>')
        out.append(f'    <feDisplacementMap in="SourceGraphic" in2="m{i}" scale="{DISP}" xChannelSelector="G" yChannelSelector="R" result="d{i}" />')
    out += ['    <feComposite in="d0" in2="d1" operator="arithmetic" k2="0.5" k3="0.5" result="a" />',
            '    <feComposite in="d2" in2="d3" operator="arithmetic" k2="0.5" k3="0.5" result="b" />',
            '    <feComposite in="a" in2="b" operator="arithmetic" k2="0.5" k3="0.5" />',
            '  </filter>']
    return "\n".join(out) + "\n"
FILTERS.write_text(
    "---\n// GENERATED by scripts/page-stack.py. The page bow as SVG displacement filters, used in page-edges.css.\n"
    "---\n"
    f'<svg class="bow-filters" aria-hidden="true" focusable="false" data-disp="{DISP}" width="0" height="0" style="position: absolute">\n'
    + filt("bow-left", L) + filt("bow-right", Rr)
    + filt("bow-spread", L + Rr)
    + "</svg>\n")
print(f"{N} pages, stack {H}px deep. Top edge: {f(top_y(0))}px down at the spine, 0 at the top of the bow, "
      f"{f(FLAT_T)}px on the flat part. Bottom edge: flat part {f(FLAT_B)}px above the page box.")
