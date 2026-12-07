"""TIMELINE — a horizontal axis with ticks; events drop in as small blocks.
Ticks may be years or step numbers."""
from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, CONTENT_TOP, font, rgba, prog, lerp,
                     ease_out, headline, arrow, type_text, fit_font, text_size, block_crosshairs,
                     vline_plot)
from .common import cue, anim_end, kicker, wrap


def draw(img, t, sc):
    d = ImageDraw.Draw(img)
    data = sc["data"]
    kicker(d, sc, t, data.get("kicker", "TIMELINE"))
    y = CONTENT_TOP
    for i, ln in enumerate(data["title"]):
        y = headline(img, ln, y, prog(t, 0.1 + i * 0.3, 0.6), size=84)
    end = anim_end(sc)
    ev = data["events"]
    n = len(ev)
    ay = 1120
    arrow(d, [(SAFE_X0, ay), (SAFE_X1, ay)], prog(t, 0.3, 0.7), rgba(BONE), 3, head=18)
    span = SAFE_X1 - SAFE_X0 - 40
    bw, bh = 240, 300
    for i, e in enumerate(ev):
        cx = SAFE_X0 + 20 + bw / 2 + i * (span - bw) / max(1, n - 1) if n > 1 else (SAFE_X0 + SAFE_X1) / 2
        s = min(cue(sc, e["cue"], 0.8 + i * 1.2) if e.get("cue") else 0.8 + i * 1.2, end - 0.8)
        pt = prog(t, max(0.3, s - 0.3), 0.3)
        if pt > 0:
            d.line([(cx, ay - 16), (cx, ay + 16)], fill=rgba(BONE), width=3)
        type_text(d, (cx, ay + 34), e["tick"], font("monob", 30), rgba(GREY), pt, "ma")
        p = prog(t, s, 0.5)
        if p > 0:
            drop = (1 - ease_out(p)) * -120
            by0 = ay - 120 - bh + drop
            box = (cx - bw / 2, by0, cx + bw / 2, by0 + bh)
            col = rgba(RED) if e.get("key") else rgba(BONE, min(1, p * 1.5))
            d.rectangle(box, fill=col)
            if p >= 1:
                block_crosshairs(d, box)
                f = font("black", 44)
                lines = wrap(e["label"], f, bw - 36)
                f = fit_font(max(lines, key=len), "black", bw - 36, 44)
                lh = text_size("HG", f)[1] + 12
                cy = (box[1] + box[3]) / 2 - lh * (len(lines) - 1) / 2
                for k, ln in enumerate(lines):
                    d.text((cx, cy + k * lh), ln, font=f, fill=rgba(BONE) if e.get("key") else rgba(BG), anchor="mm")
        vline_plot(d, cx, ay - 120, ay - 18, prog(t, s + 0.4, 0.3), rgba(GREY), 2)
        if e.get("tag"):
            type_text(d, (cx, ay + 84), e["tag"], font("mono", 24), rgba(GREY), prog(t, s + 0.5, 0.5), "ma")
