"""Shared scene helpers: VO-word cues, kicker line, block drawing, word wrap."""
import re

from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, CONTENT_TOP, font, rgba,
                     ease_out, prog, type_text, text_size, fit_font, block_crosshairs, lerp)

WPS = 2.5   # narration pace the durations were derived from


def cue(sc, word, default=0.0, lead=0.15):
    """Seconds into the scene at which `word` is spoken (estimated at WPS)."""
    words = [re.sub(r"[^a-z0-9,]", "", w.lower()) for w in sc.get("voiceover", "").split()]
    target = re.sub(r"[^a-z0-9,]", "", word.lower())
    for i, w in enumerate(words):
        if w.startswith(target):
            return max(0.0, i / WPS - lead)
    return default


def anim_end(sc):
    """Everything must be on screen by this time: the final hold is >= 1s."""
    return sc["duration"] - sc.get("hold", 1.0)


def kicker(d, sc, t, label):
    """Small mono section line at the top of the content area."""
    type_text(d, (SAFE_X0, CONTENT_TOP - 60), f"SC.{sc['id']:02d} // {label}", font("mono", 22),
              rgba(GREY), prog(t, 0.0, 0.5))


def wrap(s, f, max_w):
    words, lines, cur = s.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if text_size(trial, f)[0] <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def block(d, box, p, fill=BONE, label=None, label_kind="black", label_size=44, label_color=BG,
          sub=None, sub_color=None, cross=True, axis="x"):
    """Flat rectangle that plots on along x (or y), then shows its label."""
    if p <= 0:
        return
    x0, y0, x1, y1 = box
    e = ease_out(p)
    if axis == "x":
        d.rectangle([x0, y0, lerp(x0, x1, e), y1], fill=fill)
    else:
        d.rectangle([x0, y0, x1, lerp(y0, y1, e)], fill=fill)
    if p >= 1:
        if cross:
            block_crosshairs(d, box)
        if label:
            f = fit_font(max(label.split("\n"), key=len), label_kind, (x1 - x0) - 40, label_size)
            lines = label.split("\n")
            lh = text_size("HG", f)[1] + 10
            cy = (y0 + y1) / 2 - (lh * len(lines)) / 2 + lh / 2 - (14 if sub else 0)
            for i, ln in enumerate(lines):
                d.text(((x0 + x1) / 2, cy + i * lh), ln, font=f, fill=label_color, anchor="mm")
            if sub:
                d.text(((x0 + x1) / 2, cy + len(lines) * lh - lh / 2 + 18), sub, font=font("mono", 22),
                       fill=sub_color or label_color, anchor="mm")


def outline(d, box, color, width=2, dash=None):
    x0, y0, x1, y1 = box
    if not dash:
        d.rectangle(box, outline=color, width=width)
        return
    for (ax, ay, bx, by) in ((x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0)):
        L = abs(bx - ax) + abs(by - ay)
        sx, sy = ((bx - ax) / L, (by - ay) / L) if L else (0, 0)
        pos = 0
        while pos < L:
            e = min(L, pos + dash)
            d.line([(ax + sx * pos, ay + sy * pos), (ax + sx * e, ay + sy * e)], fill=color, width=width)
            pos += dash * 2
