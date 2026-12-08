# Notes

- 2026-12-08: the storyboard was rebuilt with the motion-design skill as a live HyperFrames composition. It replaces
  the earlier Pillow renderer's storyboard (`output/claude-3-features/storyboard.png`).
- `npx --yes hyperframes@0.10.21 check`: 0 errors. 3 craft warnings are accepted and flagged to the owner:
  first_frame_empty (Axis logo intro), line_unread (outro 2 s < 2.4 s), film_silent (voice added later).
- The critic pass fixed a placeholder stamp that read as a layout bug (now off), touching step blocks in SC.11,
  and a heavy strike in SC.03.
- Storyboard: `boards/storyboard.html` (+ `boards/storyboard.png` for chat), `STORYBOARD.md`.
- Draft render once approved: `npx --yes hyperframes@0.10.21 render --quality looks --fps 30 --output renders/v1-draft.mp4`
