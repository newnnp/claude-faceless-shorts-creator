"""CLI: python -m axis.render scripts/<slug>.json [--storyboard] [--stills] [--scene N]

  (default)     render every scene to its own MP4, then concat to output/<slug>/final.mp4
  --storyboard  final-hold frame of every scene → output/<slug>/storyboard.png (+ stills/)
  --stills      final-hold stills of every scene only
  --scene N     only (re-)render scene N (repeatable)
"""
import argparse
import json
import subprocess
import sys
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw

from .style import W, H, FPS, BG, BONE, GREY, RED, font, rgba, background, prog, ease_out, layer, composite
from . import logo
from .scenes import REGISTRY

ROOT = Path(__file__).resolve().parent.parent


# ── one frame ─────────────────────────────────────────────────────────────
def frame(sc, t, first_content_id=1):
    dur = sc["duration"]
    kind = sc.get("kind")
    if kind == "INTRO":
        img = background(prog(t, 0.0, 0.8))
        sh = prog(t, dur - 0.45, 0.45)       # logo hands off to the watermark
        if sh < 1:
            lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            logo.full_logo(lay, t, dur, intro=True)
            composite(img, lay, alpha=1 - ease_out(sh))
        if sh > 0:
            logo.watermark(img)
        return img.convert("RGB")
    img = background(1.0)
    if kind == "OUTRO":
        logo.full_logo(img, t, dur, intro=False)
        return img.convert("RGB")
    hold = dur - sc.get("hold", 1.0)
    ps = prog(t, hold, 0.4)
    if ps > 0:
        logo.stamp(img, 0.09 * ease_out(ps))
    REGISTRY[sc["visual"]](img, t, sc)
    pulse = t / 0.3 if t < 0.3 else 0.0
    logo.watermark(img, pulse)
    return img.convert("RGB")


def hold_t(sc):
    return sc["duration"] - 0.02 if sc.get("kind") != "INTRO" else 2.0


# ── outputs ───────────────────────────────────────────────────────────────
def out_dir(spec):
    d = ROOT / "output" / spec["slug"]
    (d / "stills").mkdir(parents=True, exist_ok=True)
    return d


def write_stills(spec, ids=None):
    od = out_dir(spec)
    paths = []
    for sc in spec["scenes"]:
        if ids and sc["id"] not in ids:
            continue
        p = od / "stills" / f"sc{sc['id']:02d}_hold.png"
        frame(sc, hold_t(sc)).save(p)
        paths.append(p)
    return paths


def storyboard(spec):
    od = out_dir(spec)
    stills = write_stills(spec)
    tw, th = 360, 640
    cols = 4
    cap_h = 230
    pad = 28
    n = len(stills)
    rows = (n + cols - 1) // cols
    head = 150
    SW = cols * tw + (cols + 1) * pad
    SH = head + rows * (th + cap_h + pad) + pad
    sheet = Image.new("RGB", (SW, SH), BG)
    d = ImageDraw.Draw(sheet)
    total = sum(s["duration"] for s in spec["scenes"])
    d.text((pad, 34), f"THE AXIS // STORYBOARD // {spec['slug'].upper()}", font=font("black", 46), fill=BONE)
    d.text((pad, 98), f"{len(spec['scenes'])} SCENES // {total:.1f}s // 1080x1920 @ {spec.get('fps', 30)}fps "
                      f"// FINAL-HOLD FRAMES // LOGO = PLACEHOLDER", font=font("mono", 22), fill=GREY)
    t0 = 0.0
    for i, (sc, p) in enumerate(zip(spec["scenes"], stills)):
        r, c = divmod(i, cols)
        x = pad + c * (tw + pad)
        y = head + r * (th + cap_h + pad)
        im = Image.open(p).resize((tw, th), Image.LANCZOS)
        sheet.paste(im, (x, y))
        d.rectangle([x - 1, y - 1, x + tw, y + th], outline=(60, 58, 54))
        cy = y + th + 12
        d.text((x, cy), f"SC.{sc['id']:02d}", font=font("black", 30), fill=RED)
        d.text((x + 92, cy + 6), f"{sc['duration']:.1f}s @ {t0:.1f}s  {sc['visual']}", font=font("mono", 18), fill=BONE)
        vo = sc.get("voiceover") or "(no voiceover)"
        lines = textwrap.wrap(vo, 33)
        if len(lines) > 6:
            lines = lines[:5] + [lines[5][:34] + " …"]
        for k, ln in enumerate(lines):
            d.text((x, cy + 48 + k * 26), ln, font=font("mono", 17), fill=GREY)
        t0 += sc["duration"]
    p = od / "storyboard.png"
    sheet.save(p)
    return p


def srt_time(s):
    ms = int(round(s * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"


def write_text_outputs(spec):
    od = out_dir(spec)
    vo = [s["voiceover"] for s in spec["scenes"] if s.get("voiceover")]
    (od / "voiceover.txt").write_text("\n\n".join(vo) + "\n")
    t, n, out = 0.0, 1, []
    for s in spec["scenes"]:
        if s.get("voiceover"):
            end = t + s["duration"] - s.get("hold", 1.0) + 0.6
            out.append(f"{n}\n{srt_time(t)} --> {srt_time(end)}\n{s['voiceover']}\n")
            n += 1
        t += s["duration"]
    (od / "captions.srt").write_text("\n".join(out))


def render_scene(spec, sc):
    od = out_dir(spec) / "scenes"
    od.mkdir(exist_ok=True)
    final = od / f"sc{sc['id']:02d}.mp4"
    tmp = od / f"sc{sc['id']:02d}.tmp.mp4"
    nf = int(round(sc["duration"] * FPS))
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
           "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
           "-pix_fmt", "yuv420p", "-r", str(FPS), "-movflags", "+faststart", str(tmp)]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    try:
        for i in range(nf):
            proc.stdin.write(frame(sc, i / FPS).tobytes())
        proc.stdin.close()
        if proc.wait() != 0:
            raise RuntimeError(f"ffmpeg failed on scene {sc['id']}")
    except BaseException:
        proc.kill()
        tmp.unlink(missing_ok=True)
        raise
    tmp.replace(final)
    return final


def concat(spec):
    od = out_dir(spec)
    lst = od / "scenes" / "concat.txt"
    lst.write_text("".join(f"file 'sc{s['id']:02d}.mp4'\n" for s in spec["scenes"]))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                    "-c", "copy", "-movflags", "+faststart", str(od / "final.mp4")], check=True)
    return od / "final.mp4"


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("--storyboard", action="store_true")
    ap.add_argument("--stills", action="store_true")
    ap.add_argument("--scene", type=int, action="append")
    a = ap.parse_args(argv)
    spec = json.loads(Path(a.spec).read_text())
    if a.storyboard:
        print(storyboard(spec))
        return
    if a.stills:
        for p in write_stills(spec, a.scene):
            print(p)
        return
    write_text_outputs(spec)
    for sc in spec["scenes"]:
        if a.scene and sc["id"] not in a.scene:
            continue
        print(f"scene {sc['id']:02d} ({sc['duration']}s) …", flush=True)
        render_scene(spec, sc)
    print(concat(spec))


if __name__ == "__main__":
    main()
