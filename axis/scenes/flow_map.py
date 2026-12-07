"""FLOW MAP — blocks connected by orthogonal arrows.

layouts:
  chain  — vertical sequence of nodes ending at an optional red terminal bar
  merge  — a row of inputs merging into a red hub, then one output
"""
from PIL import ImageDraw

from ..style import (BONE, BG, GREY, RED, SAFE_X0, SAFE_X1, CONTENT_TOP, font, rgba, prog,
                     headline, arrow, type_text, fit_font, text_size)
from .common import cue, anim_end, kicker, block, wrap

CX = (SAFE_X0 + SAFE_X1) // 2


def _title(img, sc, t):
    y = CONTENT_TOP
    for i, ln in enumerate(sc["data"]["title"]):
        y = headline(img, ln, y, prog(t, 0.1 + i * 0.3, 0.6), size=72)
    return y


def _start(sc, node, default, end):
    s = cue(sc, node["cue"], default) if node.get("cue") else default
    return min(s, end - 0.8)


def draw(img, t, sc):
    d = ImageDraw.Draw(img)
    data = sc["data"]
    kicker(d, sc, t, data.get("kicker", "FLOW"))
    _title(img, sc, t)
    end = anim_end(sc)
    (_chain if data["layout"] == "chain" else _merge)(img, d, t, sc, end)


def _chain(img, d, t, sc, end):
    data = sc["data"]
    nodes = data["nodes"]
    bw, bh, gap = 640, 150, 110
    x0 = CX - bw // 2
    y = 520
    prev_bottom = None
    for i, nd in enumerate(nodes):
        s = _start(sc, nd, 0.6 + i * 1.2, end)
        if prev_bottom is not None:
            arrow(d, [(CX, prev_bottom + 8), (CX, y - 10)], prog(t, s - 0.35, 0.35), rgba(BONE), 3)
        type_text(d, (x0, y - 34), f"N.{i + 1:02d}", font("mono", 20), rgba(GREY), prog(t, s, 0.3))
        block(d, (x0, y, x0 + bw, y + bh), prog(t, s, 0.5), BONE, nd["label"], label_size=66)
        prev_bottom = y + bh
        y += bh + gap
    term = data.get("terminal")
    if term:
        s = _start(sc, term, end - 1.6, end)
        arrow(d, [(CX, prev_bottom + 8), (CX, y - 14)], prog(t, s - 0.35, 0.35), rgba(BONE), 3)
        tb = (SAFE_X0 + 40, y, SAFE_X1 - 40, y + 34)
        block(d, tb, prog(t, s, 0.4), RED, None)
        type_text(d, (CX, y + 64), term["label"], font("monob", 30), rgba(RED), prog(t, s + 0.3, 0.5), "ma")
        if term.get("tag"):
            type_text(d, (CX, y + 112), term["tag"], font("mono", 24), rgba(GREY), prog(t, s + 0.6, 0.5), "ma")


def _merge(img, d, t, sc, end):
    data = sc["data"]
    ins = data["inputs"]
    n = len(ins)
    gap = 34
    bw = (SAFE_X1 - SAFE_X0 - gap * (n - 1)) // n
    iy0, ih = 520, 170
    bus_y = iy0 + ih + 80
    hub = data["hub"]
    hy0, hh = bus_y + 90, 240
    hb = (SAFE_X0 + 90, hy0, SAFE_X1 - 90, hy0 + hh)
    f_in = font("black", 38)
    for i, nd in enumerate(ins):
        x0 = SAFE_X0 + i * (bw + gap)
        s = _start(sc, nd, 0.6 + i * 0.6, end)
        lines = wrap(nd["label"], f_in, bw - 30)
        block(d, (x0, iy0, x0 + bw, iy0 + ih), prog(t, s, 0.45), BONE, "\n".join(lines), label_size=38)
        cx = x0 + bw // 2
        # orthogonal leg into the bus
        pa = prog(t, s + 0.45, 0.4)
        if cx == CX:
            continue
        d.line([(cx, iy0 + ih + 6), (cx, iy0 + ih + 6 + (bus_y - iy0 - ih - 6) * min(1, pa * 2))], fill=rgba(BONE), width=3)
        if pa > 0.5:
            q = (pa - 0.5) * 2
            d.line([(cx, bus_y), (cx + (CX - cx) * q, bus_y)], fill=rgba(BONE), width=3)
    hs = _start(sc, hub, 3.0, end)
    # centre trunk input → bus → hub
    arrow(d, [(CX, iy0 + ih + 6), (CX, hy0 - 10)], prog(t, hs - 0.4, 0.4), rgba(BONE), 3)
    block(d, hb, prog(t, hs, 0.5), RED, hub["label"], label_size=84, label_color=BONE, sub=hub.get("sub"))
    out = data["output"]
    os_ = _start(sc, out, hs + 1.5, end)
    oy0 = hy0 + hh + 90
    ob = (SAFE_X0 + 120, oy0, SAFE_X1 - 120, oy0 + 140)
    arrow(d, [(CX, hy0 + hh + 6), (CX, oy0 - 10)], prog(t, os_ - 0.35, 0.35), rgba(BONE), 3)
    block(d, ob, prog(t, os_, 0.45), BONE, out["label"], label_size=52)
    for i, tg in enumerate(data.get("tags", [])):
        s = _start(sc, tg, os_ + 0.8 + i * 0.4, end)
        type_text(d, (SAFE_X0, oy0 + 180 + i * 44), tg["text"], font("mono", 26), rgba(GREY), prog(t, s, 0.5))
