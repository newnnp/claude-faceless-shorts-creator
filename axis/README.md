# The Axis — Bauhaus Blueprint renderer

Code-only renderer (Python + Pillow → ffmpeg) for The Axis faceless TikTok videos.

## Workflow

1. Save the finished script as `scripts/<slug>.md` (never rewritten).
2. Break it into scenes in `scripts/<slug>.json`: duration (≈2.5 words/s + ≥1s hold),
   on-screen text (≤6 words), one visual from the library, and the exact figures.
3. Storyboard (final-hold frame of every scene):

       python3 -m axis.render scripts/<slug>.json --storyboard

4. Render (each scene → its own MP4, then lossless concat):

       python3 -m axis.render scripts/<slug>.json
       python3 -m axis.render scripts/<slug>.json --scene 6     # re-render one scene

Outputs go to `output/<slug>/`: `final.mp4`, `voiceover.txt`, `captions.srt`, `stills/`,
`storyboard.png`.

## Layout

- `axis/style.py` — palette, grid, fonts, easing, drawing primitives
- `axis/logo.py` — logo, watermark, background stamp (**placeholder until
  `assets/axis_logo.png` is supplied**)
- `axis/scenes/` — STATEMENT, FLOW_MAP, BAR_COMPARE, COUNTER, WATERFALL, TIMELINE
- `assets/fonts/` — Inter Display (Black/ExtraBold) + JetBrains Mono (both SIL OFL)

Needs Python 3.10+, Pillow, numpy, ffmpeg.
