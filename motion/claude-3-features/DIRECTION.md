# Direction — claude-3-features (cut-paper restyle, 2026-12-08)

Supersedes the Bauhaus Blueprint direction (dark grid, bone plotter lines).

- **Look:** one flat 2D cut-paper plate per beat, generated from the owner's style prompt
  (Bauhaus geometry, Isotype faceless figures, matte craft paper with fibres, soft layer shadows,
  cream / teal / charcoal / sand / grey, one brick-red accent, one cream-orange glow, teal mountains
  and charcoal cranes). Plates: `media/projects/claude-3-features/paper/*.png` (OpenArt, Nano Banana 2,
  9:16 2K; beat 01 was the style reference for the other 11 via image-to-image). Prompts:
  `media/projects/claude-3-features/paper-prompts.json`.
- **Text:** the Axis text layer kept (headline + LABEL // VALUE tags + red key block), restyled in
  paper colours: charcoal Inter Display Black, teal JetBrains Mono kicker, brick for the one red
  element per scene (block with cream glyph, or a tag). Stacked in the plates' empty top third
  (y 312–~760, x ≥ 120).
- **No logo, no watermark** (owner's call): frame 0 is the hook with all of its text already set.
- **Motion:** plate pushes in 1.0→1.045 over the whole beat (eased none); each cut after the first
  slides the new sheet up 70px with a 0.5s power3.out; headlines rise from a mask, tags wipe on,
  red blocks drop; cues spread over the first ~60% of the beat, then a deliberate reading hold
  (`data-hold`); text exits in 0.3s power3.in before the cut. Final frame holds.
- Generator: scene HTML is written by a script (kept out of the repo); edit `compositions/*.html`
  directly or ask to regenerate.
