"""COUNTER — one huge number counts up in a red block, with a ledger of label/value rows."""
from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, CONTENT_TOP, font, rgba, prog, lerp,
                     ease_out, headline, type_text, text_size, fit_font, block_crosshairs, hline_plot)
from .common import cue, anim_end, kicker


def draw(img, t, sc):
    d = ImageDraw.Draw(img)
    data = sc["data"]
    kicker(d, sc, t, data.get("kicker", "COUNT"))
    y = CONTENT_TOP
    for i, ln in enumerate(data["title"]):
        y = headline(img, ln, y, prog(t, 0.1 + i * 0.3, 0.6), size=84)
    end = anim_end(sc)

    target = data["counter"]
    cs = min(cue(sc, data["counter_cue"], 1.0) if data.get("counter_cue") else 1.0, end - 2.0)
    box = (SAFE_X0, 500, SAFE_X1, 830)
    pb = prog(t, cs - 0.4, 0.4)
    if pb > 0:
        d.rectangle([box[0], box[1], lerp(box[0], box[2], ease_out(pb)), box[3]], fill=RED)
    if pb >= 1:
        block_crosshairs(d, box)
        pc = ease_out(prog(t, cs, 1.6))
        val = int(round(target * pc))
        s = f"{val:,}"
        f = fit_font(f"{target:,}", "black", (box[2] - box[0]) - 80, 230)
        d.text(((box[0] + box[2]) / 2, (box[1] + box[3]) / 2 - 14), s, font=f, fill=rgba(BONE), anchor="mm")
        type_text(d, ((box[0] + box[2]) / 2, box[3] - 34), data.get("counter_label", ""), font("mono", 24),
                  rgba(BONE, 0.85), prog(t, cs + 0.4, 0.6), "mm")

    # ledger
    ly = 930
    rows = data["ledger"]
    for i, (label, value, *rest) in enumerate(rows):
        rc = rest[0] if rest else None
        s = min(cue(sc, rc, cs + 1.6 + i * 0.5) if rc else cs + 1.6 + i * 0.5, end - 0.6)
        yy = ly + i * 120
        hline_plot(d, SAFE_X0, SAFE_X1, yy, prog(t, s, 0.4), rgba(GREY, 0.7), 1)
        type_text(d, (SAFE_X0, yy + 38), label, font("mono", 34), rgba(GREY), prog(t, s + 0.1, 0.4))
        p = prog(t, s + 0.25, 0.4)
        if p > 0:
            d.text((SAFE_X1, yy + 28), value, font=font("black", 62), fill=rgba(BONE, p), anchor="ra")
    hline_plot(d, SAFE_X0, SAFE_X1, ly + len(rows) * 120, prog(t, cs + 1.6 + len(rows) * 0.5, 0.4), rgba(GREY, 0.7), 1)
    for i, tg in enumerate(data.get("tags", [])):
        type_text(d, (SAFE_X0, ly + len(rows) * 120 + 40 + i * 44), tg, font("mono", 24), rgba(GREY),
                  prog(t, min(cs + 3.2 + i * 0.3, end - 0.5), 0.5))
