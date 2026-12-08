"""BAR COMPARE — 2-5 horizontal bars drawn to true scale with dimension lines."""
from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, CONTENT_TOP, font, rgba, prog, lerp,
                     ease_out, headline, dimline, type_text, wipe_text, text_size, fit_font,
                     block_crosshairs)
from .common import cue, anim_end, kicker, outline

BAR_X0 = SAFE_X0 + 20
BAR_MAX = SAFE_X1 - 40 - BAR_X0     # px for the largest value — everything scales from this


def draw(img, t, sc):
    d = ImageDraw.Draw(img)
    data = sc["data"]
    kicker(d, sc, t, data.get("kicker", "COMPARE"))
    y = CONTENT_TOP
    for i, ln in enumerate(data["title"]):
        y = headline(img, ln, y, prog(t, 0.1 + i * 0.3, 0.6), size=72)
    end = anim_end(sc)
    bars = data["bars"]
    vmax = max(b["value"] for b in bars)
    bh, pitch = 130, 290
    y0 = 580
    for i, b in enumerate(bars):
        s = min(cue(sc, b["cue"], 0.8 + i * 1.2) if b.get("cue") else 0.8 + i * 1.2, end - 1.0)
        by = y0 + i * pitch
        L = BAR_MAX * b["value"] / vmax                     # true scale
        type_text(d, (BAR_X0, by - 40), b["label"], font("monob", 26), rgba(BONE), prog(t, s, 0.4))
        p = prog(t, s + 0.2, 0.7)
        if p > 0:
            d.rectangle([BAR_X0, by, BAR_X0 + max(2, L * ease_out(p)), by + bh], fill=rgba(BONE))
        if p >= 1:
            block_crosshairs(d, (BAR_X0, by, BAR_X0 + L, by + bh))
        if b.get("ghost_of"):        # dashed outline of the original length (what was removed)
            G = BAR_MAX * b["ghost_of"] / vmax
            if prog(t, s + 0.9, 0.3) > 0:
                outline(d, (BAR_X0 + L, by, BAR_X0 + G, by + bh), rgba(GREY), 2, dash=10)
                dimline(d, BAR_X0 + L, BAR_X0 + G, by + bh + 34, b.get("ghost_label"),
                        prog(t, s + 1.0, 0.5), rgba(GREY), above=False)
        dimline(d, BAR_X0, BAR_X0 + L, by + bh + 34,
                b["value_label"] if not b.get("ghost_of") else None, prog(t, s + 0.9, 0.5),
                rgba(GREY), above=False)
        if b.get("ghost_of"):
            type_text(d, (BAR_X0, by + bh + 50), b["value_label"], font("mono", 22), rgba(GREY), prog(t, s + 1.2, 0.3))
    # key number
    key = data["key"]
    ks = min(cue(sc, key["cue"], end - 1.6) if key.get("cue") else end - 1.6, end - 0.6)
    ky = y0 + len(bars) * pitch + 40
    f = fit_font(key["text"], "black", 560, 210)
    tw, th, bb = text_size(key["text"], f)
    box = (SAFE_X0, ky, SAFE_X0 + tw + 64, ky + th + 64)
    pk = prog(t, ks, 0.5)
    if pk > 0:
        d.rectangle([box[0], box[1], lerp(box[0], box[2], ease_out(pk)), box[3]], fill=RED)
    if pk >= 1:
        block_crosshairs(d, box)
    wipe_text(img, (SAFE_X0 + 32 - bb[0], ky + 32 - bb[1]), key["text"], f, rgba(BONE), prog(t, ks + 0.25, 0.5))
    for i, tg in enumerate(key.get("tags", [])):
        type_text(d, (box[2] + 32, ky + 30 + i * 44), tg, font("mono", 24), rgba(GREY), prog(t, ks + 0.6 + i * 0.3, 0.5))
