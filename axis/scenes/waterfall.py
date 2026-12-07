"""WATERFALL — a full-width block splits at true proportional cut points; the
remainder turns red and expands into a large key number."""
from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, CONTENT_TOP, font, rgba, prog, lerp,
                     ease_out, ease_in_out, headline, dimline, type_text, text_size, fit_font,
                     block_crosshairs)
from .common import cue, anim_end, kicker

X0, X1 = SAFE_X0, SAFE_X1
WIDTH = X1 - X0


def draw(img, t, sc):
    d = ImageDraw.Draw(img)
    data = sc["data"]
    kicker(d, sc, t, data.get("kicker", "BREAKDOWN"))
    y = CONTENT_TOP
    for i, ln in enumerate(data["title"]):
        y = headline(img, ln, y, prog(t, 0.1 + i * 0.3, 0.6), size=84)
    end = anim_end(sc)

    # 1. the whole
    s0 = 0.6
    ty, th = 520, 130
    p0 = prog(t, s0, 0.6)
    if p0 > 0:
        d.rectangle([X0, ty, lerp(X0, X1, ease_out(p0)), ty + th], fill=rgba(BONE))
    if p0 >= 1:
        block_crosshairs(d, (X0, ty, X1, ty + th))
        d.text(((X0 + X1) / 2, ty + th / 2), data["total_label"], font=font("black", 44), fill=rgba(BG), anchor="mm")

    # 2. split at true proportional cut points
    layers = data["layers"]
    rem = data["remainder"]
    s1 = min(cue(sc, data["split_cue"], 2.0) if data.get("split_cue") else 2.0, end - 3.0)
    ly, lh = ty + th + 90, 130
    x = X0
    for i, lay in enumerate(layers):
        w = WIDTH * lay["share"]
        p = prog(t, s1 + i * 0.3, 0.5)
        drop = (1 - ease_out(p)) * -60
        if p > 0:
            d.rectangle([x, ly + drop, x + w - 6, ly + lh + drop], fill=rgba(BONE, p))
            if p >= 1:
                block_crosshairs(d, (x, ly, x + w - 6, ly + lh))
                f = fit_font(lay["label"], "black", w - 40, 38)
                d.text((x + (w - 6) / 2, ly + lh / 2), lay["label"], font=f, fill=rgba(BG), anchor="mm")
        dimline(d, x, x + w - 6, ly - 22, lay.get("dim"), prog(t, s1 + 0.5 + i * 0.3, 0.4), rgba(GREY))
        x += w
    # remainder: bone → red, then expands down into the key number
    rw = WIDTH * rem["share"]
    s2 = s1 + 0.3 * len(layers)
    p = prog(t, s2, 0.5)
    pr = prog(t, s2 + 0.6, 0.3)                 # turns red
    if p > 0:
        col = tuple(int(lerp(BONE[k], RED[k], pr)) for k in range(3))
        drop = (1 - ease_out(p)) * -60
        rb = (x, ly + drop, X1, ly + lh + drop)
        d.rectangle(rb, fill=col)
    dimline(d, x, X1, ly - 22, rem.get("dim"), prog(t, s2 + 0.5, 0.4), rgba(GREY))
    # expansion
    s3 = min(cue(sc, rem["cue"], s2 + 1.2) if rem.get("cue") else s2 + 1.2, end - 1.2)
    pe = ease_in_out(prog(t, s3, 0.8))
    if pe > 0:
        ey0 = ly + lh
        ey1 = ey0 + 40 + 480 * pe
        ex0 = lerp(x, X0, pe)
        d.rectangle([ex0, ly, X1, ey1], fill=rgba(RED))
        if pe >= 1:
            block_crosshairs(d, (X0, ly, X1, ey1))
            f = font("black", 260)
            d.text(((X0 + X1) / 2, ly + 270), rem["display"], font=f, fill=rgba(BONE), anchor="mm")
            type_text(d, ((X0 + X1) / 2, ly + 470), rem["label"], font("monob", 30), rgba(BONE),
                      prog(t, s3 + 0.9, 0.6), "mm")
            type_text(d, ((X0 + X1) / 2, ly + 516), rem.get("tag", ""), font("mono", 22), rgba(BONE, 0.75),
                      prog(t, s3 + 1.2, 0.6), "mm")
    for i, tg in enumerate(data.get("tags", [])):
        type_text(d, (X0, ly + 700 + i * 44), tg, font("mono", 24), rgba(GREY),
                  prog(t, min(s3 + 1.4 + i * 0.3, end - 0.5), 0.5))
