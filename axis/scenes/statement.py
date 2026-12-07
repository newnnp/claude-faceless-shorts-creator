"""STATEMENT — full-screen headline that wipes in line by line (hook / payoff)."""
from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, font, rgba, ease_out, prog, lerp,
                     wipe_text, text_size, fit_font, type_text, block_crosshairs)
from .common import cue, anim_end, kicker

MAX_W = SAFE_X1 - SAFE_X0


def _line_font(s, size):
    return fit_font(s, "black", MAX_W - 48, size)


def draw(img, t, sc):
    d = ImageDraw.Draw(img)
    data = sc["data"]
    lines = data["lines"]
    tags = data.get("tags", [])
    kicker(d, sc, t, data.get("kicker", "STATEMENT"))
    end = anim_end(sc)

    # measure
    fonts = [_line_font(ln["text"], ln.get("size", 150)) for ln in lines]
    hs = [text_size(ln["text"], f)[1] + (56 if ln.get("style") == "red_block" else 0)
          for ln, f in zip(lines, fonts)]
    gap = 34
    tag_h = len(tags) * 46 + (40 if tags else 0)
    total = sum(hs) + gap * (len(lines) - 1) + tag_h
    y = max(300, 800 - total / 2)

    # line start times: VO cue if given, else spread across the first ~45% of the scene
    n = len(lines)
    for i, (ln, f, h) in enumerate(zip(lines, fonts, hs)):
        start = cue(sc, ln["cue"]) if ln.get("cue") else 0.25 + i * min(0.9, end * 0.45 / max(1, n))
        start = min(start, end - 0.7)
        p = prog(t, start, 0.6)
        style = ln.get("style", "bone")
        tw, th, bb = text_size(ln["text"], f)
        if style == "red_block":
            bw = tw + 56
            box = (SAFE_X0, y, SAFE_X0 + bw, y + h)
            if p > 0:
                d.rectangle([box[0], box[1], lerp(box[0], box[2], ease_out(p)), box[3]], fill=RED)
            if p >= 1:
                block_crosshairs(d, box)
            wipe_text(img, (SAFE_X0 + 28 - bb[0], y + 28 - bb[1]), ln["text"], f, rgba(BONE), prog(t, start + 0.25, 0.5))
        else:
            color = {"bone": rgba(BONE), "red": rgba(RED), "grey_strike": rgba(GREY), "grey": rgba(GREY)}[style]
            wipe_text(img, (SAFE_X0 - bb[0], y - bb[1]), ln["text"], f, color, p)
            if style == "grey_strike":
                ps = prog(t, start + 0.7, 0.4)
                if ps > 0:
                    yy = y + th * 0.55
                    d.line([(SAFE_X0 - 8, yy), (lerp(SAFE_X0 - 8, SAFE_X0 + tw + 8, ease_out(ps)), yy)],
                           fill=rgba(BONE), width=8)
        y += h + gap

    # data tags
    if tags:
        y += 6
        d.line([(SAFE_X0, y), (SAFE_X0 + 220 * ease_out(prog(t, end * 0.55, 0.5)), y)], fill=rgba(GREY), width=1)
        y += 26
        for i, tg in enumerate(tags):
            start = cue(sc, tg["cue"]) if tg.get("cue") else end * 0.55 + i * 0.35
            type_text(d, (SAFE_X0, y + i * 46), tg["text"], font("mono", 28), rgba(GREY), prog(t, min(start, end - 0.5), 0.5))
