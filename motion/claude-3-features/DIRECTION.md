# The Axis // claude-3-features: creative direction

Owner: Kenny (The Axis). Source: `scripts/claude-3-features.md` (verbatim, never rewritten) and its scene file
`scripts/claude-3-features.json`. Deliverable: 1 version, 1080x1920, 110.5 s, silent master (voice and captions are
added by the repo pipeline), for TikTok / Reels / Shorts.
Pace: one beat every 2-4 s, each element landing on the word that names it (cues estimated at 2.5 words/s until the
real voice exists, then re-snapped to word times). Every scene ends on a >= 1 s dead-still hold.

## 1. Facts and copy
- Figures only as written in the script: 3 features; 200,000 tokens; ~500 pages; "nearly half" of revenue via AWS +
  Google Cloud (drawn ~50%, marked approximate, **unsourced, flagged**); 20x usage (**unsourced, flagged**); workflow
  time "in half" (one user's anecdote, labelled SOURCE // 1 USER).
- On-screen text <= 6 words, supports the VO, never repeats it word for word.
- AWS and Google Cloud appear as words only. No third-party logos, icons, photos or faces.

## 2. Brand system (The Axis, Bauhaus Blueprint)
- Ground #121212 with a drafting grid (40 / 200 px); bone #ECE6D8; warm grey #8A847A; cadmium red #A62624 on
  **one** key element per scene (the key number, the dead end, the leverage).
- Type: Inter Display Black (headlines, numbers; tight tracking); JetBrains Mono for LABEL // VALUE tags (>= 28 px).
- Forms: flat blocks, hairline crosshairs at block corners, dimension lines with end ticks, orthogonal arrows.
- Logo: placeholder until `assets/axis_logo.png` arrives (then traced to vector, never redrawn by eye). Watermark
  top-right 64 px, 35% / reticle 50%, pulse 0.3 s at each scene change. Background stamp off until the real mark exists.

## 3. Canvas and safe zones
- Key content inside x 120-888 (x <= 780 below y 840) and y 288-1248: the band TikTok, Reels and Shorts all leave clear.
- Frame 0 = the Axis logo build (Axis rule; conflicts with "frame 0 = hook", flagged to the owner).

## 4. Motion language
- Method: data hero + layout choreography (each element its own verb: plotter wipe, masked rise, draw-on,
  typewriter, drop, count-up). Signature: everything plots on like a technical pen.
- Eases: entrances expo.out (long settle), moves power2.inOut, exits power3.in (shorter than entrances). Only the
  reticle snap and pulse overshoot. No fades from black, no floating or breathing loops on type.
- Seams: plotter wipe (a bone hairline sweeps down a grid line) by default; carry-across for 03→04 (the project box)
  and 05→06 (the token block); hard cuts into 10 and 12 for the turn.
- Bars and splits to true scale; count-ups for real numbers only (200,000), tabular figures.

## 5. Technical contract
HyperFrames 0.10.21, one scene per `compositions/NN-*.html`, shared `assets/axis.css` + `assets/axis-motion.js`,
deterministic (fromTo only, no clocks or randomness). Check to 0 errors before any render.
