# Notes

- 2026-12-08: restyled to cut-paper (see DIRECTION.md). Dropped the logo intro/outro and watermark
  (scenes 0 and 13, ground grid, wm), so the film is 12 scenes / 106.0 s and starts on the hook.
- `npx --yes hyperframes@0.10.21 check`: 0 errors; 1 accepted warning, film_silent (voice comes later
  via tools/gen_voice.py).
- Storyboard: `boards/storyboard.html` (+ `boards/storyboard.png`), `STORYBOARD.md`.
- Plates in `assets/paper/*.jpg` are 1080×1920 crops of the committed PNGs; 01 and 05 are shifted
  down 90 px (top band filled from the plate's own empty paper) so the text clears the art.
- Draft render once approved: `npx --yes hyperframes@0.10.21 render --quality looks --fps 30 --output renders/v1-draft.mp4`
