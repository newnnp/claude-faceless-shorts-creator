"""The Axis — Bauhaus Blueprint visual system: palette, grid, type, drawing helpers."""
from functools import lru_cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "assets" / "fonts"

W, H, FPS = 1080, 1920, 30

# palette
BG = (18, 18, 18)             # matte graphite #121212
BONE = (236, 230, 216)        # #ECE6D8
GREY = (124, 119, 110)        # dim warm grey, secondary labels
RED = (166, 38, 36)           # cadmium red #A62624 (one accent per scene)

# safe zone for key content (clear of TikTok captions/buttons and the watermark)
SAFE_X0, SAFE_X1 = 72, 920
SAFE_Y0, SAFE_Y1 = 100, 1460
WATERMARK_BOX = (832, 100, 1000, 200)   # nothing else may draw here
CONTENT_TOP = 230                        # first content row below the watermark band


@lru_cache(maxsize=None)
def font(kind: str, size: int) -> ImageFont.FreeTypeFont:
    files = {
        "black": "InterDisplay-Black.otf",
        "heavy": "InterDisplay-ExtraBold.otf",
        "mono": "JetBrainsMono-Regular.ttf",
        "monob": "JetBrainsMono-Bold.ttf",
    }
    return ImageFont.truetype(str(FONTS / files[kind]), size)


# ── easing ────────────────────────────────────────────────────────────────
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def prog(t, start, dur):
    """Linear 0..1 progress of a segment starting at `start` lasting `dur` seconds."""
    if dur <= 0:
        return 1.0 if t >= start else 0.0
    return clamp((t - start) / dur)


def ease_out(p):
    return 1 - (1 - clamp(p)) ** 3


def ease_in_out(p):
    p = clamp(p)
    return 4 * p ** 3 if p < 0.5 else 1 - (-2 * p + 2) ** 3 / 2


def overshoot(p, s=2.2):
    """Back-ease-out. Only the reticle snap / pulse may use this."""
    p = clamp(p) - 1
    return 1 + (s + 1) * p ** 3 + s * p ** 2


def lerp(a, b, p):
    return a + (b - a) * p


def rgba(c, a=1.0):
    return (c[0], c[1], c[2], int(round(255 * clamp(a))))


# ── background ────────────────────────────────────────────────────────────
@lru_cache(maxsize=1)
def _grid_layer():
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    for x in range(0, W + 1, 40):
        d.line([(x, 0), (x, H)], fill=(255, 255, 255, 22 if x % 200 == 0 else 9), width=1)
    for y in range(0, H + 1, 40):
        d.line([(0, y), (W, y)], fill=(255, 255, 255, 22 if y % 200 == 0 else 9), width=1)
    f = font("mono", 15)
    for x in range(200, W, 200):
        d.text((x + 4, 6), f"{x:04d}", font=f, fill=rgba(GREY, 0.55))
    for y in range(200, H, 200):
        d.text((6, y + 4), f"{y:04d}", font=f, fill=rgba(GREY, 0.55))
    return lay


def background(grid_p: float = 1.0) -> Image.Image:
    """Graphite canvas with the drafting grid. grid_p<1 wipes the grid in from the top."""
    img = Image.new("RGBA", (W, H), rgba(BG))
    g = _grid_layer()
    if grid_p >= 1:
        img.alpha_composite(g)
    elif grid_p > 0:
        h = int(H * ease_out(grid_p))
        if h > 0:
            img.alpha_composite(g.crop((0, 0, W, h)), dest=(0, 0))
    return img


# ── primitives ────────────────────────────────────────────────────────────
def layer():
    return Image.new("RGBA", (W, H), (0, 0, 0, 0))


def composite(img, lay, box=None, p=1.0, axis="x", alpha=1.0):
    """Composite `lay` onto `img`, optionally revealing only `box` up to progress p
    (plotter wipe along x or y), and at an overall opacity."""
    if p <= 0 or alpha <= 0:
        return
    if alpha < 1:
        a = lay.getchannel("A").point(lambda v: int(v * alpha))
        lay = lay.copy()
        lay.putalpha(a)
    if box is None:
        box = (0, 0, W, H)
    x0, y0, x1, y1 = [int(v) for v in box]
    if axis == "x":
        x1 = int(x0 + (x1 - x0) * clamp(p))
    else:
        y1 = int(y0 + (y1 - y0) * clamp(p))
    if x1 <= x0 or y1 <= y0:
        return
    img.alpha_composite(lay.crop((x0, y0, x1, y1)), dest=(x0, y0))


def text_size(s, f):
    b = ImageDraw.Draw(Image.new("RGBA", (1, 1))).textbbox((0, 0), s, font=f)
    return b[2] - b[0], b[3] - b[1], b


def text(d, xy, s, f, fill, anchor="la"):
    d.text(xy, s, font=f, fill=fill, anchor=anchor)


def wipe_text(img, xy, s, f, fill, p, anchor="la"):
    """Text revealed left-to-right like a plotter pen."""
    if p <= 0:
        return
    lay = layer()
    d = ImageDraw.Draw(lay)
    d.text(xy, s, font=f, fill=fill, anchor=anchor)
    bb = d.textbbox(xy, s, font=f, anchor=anchor)
    composite(img, lay, (bb[0] - 2, bb[1] - 4, bb[2] + 4, bb[3] + 6), p)


def type_text(d, xy, s, f, fill, p, anchor="la"):
    """Typewriter for mono labels."""
    n = int(round(len(s) * clamp(p)))
    if n:
        d.text(xy, s[:n], font=f, fill=fill, anchor=anchor)


def crosshair(d, x, y, size=14, fill=None, width=1):
    fill = fill or rgba(BONE, 0.55)
    d.line([(x - size, y), (x + size, y)], fill=fill, width=width)
    d.line([(x, y - size), (x, y + size)], fill=fill, width=width)


def block_crosshairs(d, box, size=12, fill=None):
    x0, y0, x1, y1 = box
    for x, y in ((x0, y0), (x1, y0), (x0, y1), (x1, y1)):
        crosshair(d, x, y, size, fill)


def hline_plot(d, x0, x1, y, p, fill, width=2):
    if p > 0:
        d.line([(x0, y), (lerp(x0, x1, ease_out(p)), y)], fill=fill, width=width)


def vline_plot(d, x, y0, y1, p, fill, width=2):
    if p > 0:
        d.line([(x, y0), (x, lerp(y0, y1, ease_out(p)))], fill=fill, width=width)


def dimline(d, x0, x1, y, label=None, p=1.0, fill=None, f=None, above=True, tick=12):
    """Horizontal dimension line with end ticks and a centred mono label."""
    if p <= 0:
        return
    fill = fill or rgba(GREY, 1)
    xe = lerp(x0, x1, ease_out(p))
    d.line([(x0, y), (xe, y)], fill=fill, width=1)
    d.line([(x0, y - tick), (x0, y + tick)], fill=fill, width=2)
    if p >= 1:
        d.line([(x1, y - tick), (x1, y + tick)], fill=fill, width=2)
        if label:
            f = f or font("mono", 22)
            d.text(((x0 + x1) / 2, y - 10 if above else y + 12), label, font=f, fill=fill,
                   anchor="mb" if above else "mt")


def vdimline(d, x, y0, y1, label=None, p=1.0, fill=None, f=None, tick=12):
    if p <= 0:
        return
    fill = fill or rgba(GREY, 1)
    ye = lerp(y0, y1, ease_out(p))
    d.line([(x, y0), (x, ye)], fill=fill, width=1)
    d.line([(x - tick, y0), (x + tick, y0)], fill=fill, width=2)
    if p >= 1:
        d.line([(x - tick, y1), (x + tick, y1)], fill=fill, width=2)
        if label:
            f = f or font("mono", 22)
            d.text((x + 16, (y0 + y1) / 2), label, font=f, fill=fill, anchor="lm")


def tag(d, xy, label, value, p=1.0, f=None, color=None, vcolor=None, anchor="la"):
    """Mono data tag: LABEL // VALUE (typed on)."""
    f = f or font("mono", 26)
    s = f"{label} // {value}" if value is not None else label
    type_text(d, xy, s, f, color or rgba(GREY), p, anchor)


def arrow(d, pts, p=1.0, fill=None, width=3, head=16):
    """Orthogonal polyline arrow drawn along its length up to progress p."""
    if p <= 0:
        return
    fill = fill or rgba(BONE)
    segs = list(zip(pts[:-1], pts[1:]))
    lens = [abs(b[0] - a[0]) + abs(b[1] - a[1]) for a, b in segs]
    total = sum(lens)
    left = total * ease_out(p)
    end = pts[0]
    for (a, b), L in zip(segs, lens):
        if left <= 0:
            break
        q = min(1, left / L) if L else 1
        end = (lerp(a[0], b[0], q), lerp(a[1], b[1], q))
        d.line([a, end], fill=fill, width=width)
        left -= L
    if p >= 1:
        a, b = segs[-1]
        dx, dy = (b[0] - a[0], b[1] - a[1])
        if abs(dx) > abs(dy):
            s = 1 if dx > 0 else -1
            tri = [(b[0], b[1]), (b[0] - s * head, b[1] - head * 0.6), (b[0] - s * head, b[1] + head * 0.6)]
        else:
            s = 1 if dy > 0 else -1
            tri = [(b[0], b[1]), (b[0] - head * 0.6, b[1] - s * head), (b[0] + head * 0.6, b[1] - s * head)]
        d.polygon(tri, fill=fill)


def fit_font(s, kind, max_w, start, min_size=24):
    size = start
    while size > min_size and text_size(s, font(kind, size))[0] > max_w:
        size -= 2
    return font(kind, size)


def headline(img, s, y, p, size=64, color=None, x=SAFE_X0, max_w=None):
    """Scene title in the heavy grotesque, wiped in. Returns the bottom y."""
    max_w = max_w or (SAFE_X1 - x)
    f = fit_font(s, "black", max_w, size)
    wipe_text(img, (x, y), s, f, color or rgba(BONE), p)
    return y + text_size(s, f)[1] + 8
