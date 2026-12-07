"""Axis logo + watermark.

The real mark must be rebuilt as vector geometry from assets/axis_logo.png. That file
is not in the repo yet, so until it is, every function here draws an explicit
PLACEHOLDER (dashed box + label) in the exact position and size the real mark will
occupy. Swap the bodies of these functions once the reference PNG arrives.
"""
from PIL import ImageDraw

from .style import (BONE, GREY, RED, W, H, font, rgba, ease_out, overshoot, prog,
                    type_text, clamp, layer, composite)

LOGO_REF_PRESENT = False   # flips to True once the vector logo is built from the PNG

WM_X0, WM_Y0, WM_SIZE = 840, 110, 64


def _dashed_rect(d, box, fill, dash=8, gap=6, width=2):
    x0, y0, x1, y1 = box
    for (ax, ay, bx, by) in ((x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0)):
        L = abs(bx - ax) + abs(by - ay)
        sx = (bx - ax) / L if L else 0
        sy = (by - ay) / L if L else 0
        pos = 0
        while pos < L:
            e = min(L, pos + dash)
            d.line([(ax + sx * pos, ay + sy * pos), (ax + sx * e, ay + sy * e)], fill=fill, width=width)
            pos += dash + gap


def _reticle(d, cx, cy, r, color, width=2):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=width)
    t = r * 0.7
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        d.line([(cx + dx * r, cy + dy * r), (cx + dx * (r + t), cy + dy * (r + t))], fill=color, width=width)


def watermark(img, pulse=0.0):
    """Top-right ownership mark. `pulse` 0..1 = the 0.3s reticle pulse at scene changes."""
    d = ImageDraw.Draw(img)
    box = (WM_X0, WM_Y0, WM_X0 + WM_SIZE, WM_Y0 + WM_SIZE)
    _dashed_rect(d, box, rgba(BONE, 0.35), dash=6, gap=5, width=1)
    cx, cy = WM_X0 + WM_SIZE / 2, WM_Y0 + WM_SIZE / 2
    r = 6
    if 0 < pulse < 1:
        r = 6 * (1 + 0.45 * (1 - abs(2 * pulse - 1)))
    _reticle(d, cx, cy, r, rgba(RED, 0.5), width=2)
    d.text((WM_X0 + WM_SIZE / 2, WM_Y0 + WM_SIZE + 8), "© AXIS // R.002", font=font("mono", 12),
           fill=rgba(BONE, 0.30), anchor="mt")


def stamp(img, alpha=0.09):
    """Faint full mark behind each scene's final hold (~500px). Placeholder: nothing
    shape-specific is guessed; draws a faint dashed frame + reticle only."""
    lay = layer()
    d = ImageDraw.Draw(lay)
    s = 500
    x0, y0 = (W - s) / 2, 780 - s / 2
    _dashed_rect(d, (x0, y0, x0 + s, y0 + s), rgba(BONE, 1), dash=14, gap=12, width=3)
    _reticle(d, W / 2, 780, 22, rgba(BONE, 1), width=4)
    composite(img, lay, alpha=alpha)


def full_logo(img, t, dur, intro=True):
    """Centre-frame logo build (intro) / return (outro). Placeholder geometry."""
    d = ImageDraw.Draw(img)
    cx, cy, s = W / 2, 820, 420
    x0, y0, x1, y1 = cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2
    # corner brackets slide in
    pb = ease_out(prog(t, 0.2, 0.5))
    off = (1 - pb) * 120
    L = 60
    col = rgba(BONE, pb)
    for (x, y, sx, sy) in ((x0 - 40, y0 - 40, 1, 1), (x1 + 40, y0 - 40, -1, 1),
                           (x0 - 40, y1 + 40, 1, -1), (x1 + 40, y1 + 40, -1, -1)):
        xx, yy = x - sx * off, y - sy * off
        d.line([(xx, yy), (xx + sx * L, yy)], fill=col, width=4)
        d.line([(xx, yy), (xx, yy + sy * L)], fill=col, width=4)
    # placeholder mark frame plots on
    pf = prog(t, 0.6, 0.7)
    if pf > 0:
        _dashed_rect(d, (x0, y0, x0 + (x1 - x0) * ease_out(pf), y1), rgba(BONE, 0.8), dash=14, gap=10, width=3)
    pl = prog(t, 0.9, 0.5)
    if pl > 0:
        type_text(d, (cx, cy - 20), "LOGO // PENDING", font("monob", 30), rgba(BONE, 0.9), pl, "mm")
        type_text(d, (cx, cy + 22), "awaiting assets/axis_logo.png", font("mono", 20), rgba(GREY), pl, "mm")
    # reticle snap (overshoot allowed)
    pr = prog(t, 1.3, 0.35)
    if pr > 0:
        _reticle(d, cx, cy + 90, 16 * max(0.0, overshoot(pr)), rgba(RED), width=4)
    # labels type on
    pt = prog(t, 1.5, 0.7)
    f = font("mono", 22)
    type_text(d, (x0 - 40, y1 + 70), "AXIS // R.002", f, rgba(BONE, 0.85), pt)
    type_text(d, (x1 + 40, y1 + 70), "MODEL 01", f, rgba(GREY), pt, "ra")
    type_text(d, (x0 - 40, y0 - 80), "COORD: 01°21'N", f, rgba(GREY), pt)
    d.text((x1 + 60, cy), "X", font=font("monob", 22), fill=rgba(GREY, pt), anchor="lm")
    d.text((cx, y0 - 60), "Y", font=font("monob", 22), fill=rgba(GREY, pt), anchor="mb")
    if not intro:
        type_text(d, (cx, y1 + 170), "AXIS // R.002", font("black", 64), rgba(BONE), prog(t, 0.9, 0.8), "mm")
