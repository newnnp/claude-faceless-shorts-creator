# Short 13 · The Dip — "Quit or stick?" — creative direction (DRAFT)

Owner: you. Source: the VO script you supplied (verbatim below). Deliverable: 1 version, 1080x1920,
~95–100 s (VO-led), with voice + SFX, for Shorts / Reels / TikTok.
Pace: the VO drives timing. Text holds follow craft rules (about 0.2 s/word + 0.3 s, min 0.75 s).
Music: optional calm bed under the VO (repo `mix_music.py`), ducked to the voice.
Status: **scene draft, decisions confirmed**, nothing built yet. Timings are estimates at ~2.7 words/s and get replaced by the
real ElevenLabs word times (`gen_voice.py`) before any build.

## 1. Facts and copy (never invent)

- VO is used **verbatim** (see §8). On-screen text is shortened from it, never new claims.
- Book: *The Dip* by Seth Godin. Show the title as **typography only**. No cover art, no author photo.
- The "10x" figure comes from your script ("the number one player … ten times the rewards of … tenth place").
  Show it as **"#1 ≈ 10× #10"** with honest proportions (bar #1 = 10 × bar #10). No other numbers.
- Brand rule: no em-dashes in on-screen text.

## 2. The idea: ONE LINE carries the whole video

**Method:** Continuous object (methods #3) + camera journey (#9).
**Look:** the repo's house style (`brand.md`): light paper, indigo / violet / teal, Space Grotesk, calm.

A single indigo line, **the Dip curve** (flat start → a long sag → a climb to a flag), is on screen from
frame 0 to the last frame. Every test reshapes that same line:
- **Test 1** splits it into a Dip and a dead end.
- **Test 2** zooms into its peak, where it becomes a ranking chart.
- **Test 3** fills the Dip with competitors who drop out, and the hollow turns into a moat.

Signature technique: a small **"you" dot** that rides the line. The viewer always knows where they are.

## 3. Brand system (from brand.md)

- Background: paper `#fffef7` with a faint dotted grid and slow indigo/violet/teal blobs (8–20 s drift).
- The line: indigo `#6366F1`, 10 px stroke, round caps. The "you" dot: ink `#1a1a2e` with an indigo halo.
- Meaning colours: **STICK / keep going = teal `#4db8a8`** · **QUIT / walk away = pink `#e8879f`** ·
  attention highlight = yellow `#f5d76e` (sweep behind key words only).
- Type: Space Grotesk 700 for statements (fill 75–85% of the width), Inter 500 for labels,
  JetBrains Mono for the test chips ("TEST 01") and the "10×".
- Depth: soft shadows, 14 px radius cards. No hard shadows, no sticker look.

## 4. Canvas and delivery

- 1080x1920, 30 fps draft, 60 fps master. Frame 0 = thumbnail (full Dip curve + "QUIT or STICK?").
- Safe zones: word-synced captions centred near y≈1500; nothing critical in the bottom 340 px or the right 160 px.
  Statements and the line live in y 260–1250.
- **Loop:** the last frame returns exactly to the frame 0 composition (repo rule: frame 0 == last frame).

## 5. Motion language

- Enter: fade + rise 24 px, ease-out (~0.25 s). Exit: fade + fall, faster (~0.18 s). Stagger 3–4 frames.
- The line **draws** (stroke-dashoffset, `power2.inOut`); it never pops. Morphs between shapes take 0.6–0.9 s.
- The camera (one wrapper transform) glides with `power3.inOut`. No spins, no elastic. Emphasis scale ≤ 1.06.
- Slowest move ≈ 3x the fastest. The frame is never frozen: the background drifts and the dot breathes.

## 6. Scene breakdown

Times are estimates (VO ≈ 98 s). **Bold** = on-screen text.

### S1 · Hook, 0.0–5.2 s
VO: "Here are 3 simple ways to know if you should quit or stick."
- **Frame 0:** the full Dip curve across the middle, the "you" dot sitting at the bottom of the sag.
  Above it, **QUIT** (pink) **or STICK?** (teal), huge.
- On "3 simple ways": three mono chips **01 02 03** rise under the curve, staggered.
- On "quit or stick": the dot nudges left (pink tint), then right (teal tint). The question in one gesture.
- SFX: soft pop on each chip (optional), a whoosh into S2.

### S2 · The book, 5.2–12.3 s
VO: "Seth Godin wrote a tiny book called The Dip, and it flips what you've been told about quitting."
- The curve slides down and fades to 20%. A small paper card (a typographic book, not the cover) rises:
  **THE DIP** / *Seth Godin*. On "tiny", it scales down slightly.
- On "flips", the card turns on its Y axis (CSS 3D). The back shows **QUITTING**, and the word itself rotates
  180° and settles right-side up: the idea flips.
- SFX: page-flip on "flips".

### S3 · Quitting is a strategy, 12.3–23.8 s
VO: "Most people think quitting means you failed. Godin says quitting is a strategy. You only have so much time and energy…"
- **QUITTING = FAILED**: "FAILED" in pink, then a hand-drawn strike wipes through it.
  **STRATEGY** rises in its place, indigo, with a yellow highlight sweep.
- On "time and energy": a row of 12 small energy blocks (an hourglass icon + battery). On "where it actually
  pays off", the blocks fly in an arc into ONE column labelled **pays off** (teal glow). Others fade.
- SFX: soft snap on the strike, impact-soft on "strategy".

### S4 · Test 1 card, 23.8–29.0 s
VO: "Here's the first test. Are you in a Dip, or a dead end?"
- The chip **TEST 01** slides in from the top-left. The curve redraws at full strength, then **splits** at
  its low point into two branches:
  - left: **DIP**, which climbs back up to a flag;
  - right: **DEAD END**, which runs flat into a wall.
- Question card: **Dip or dead end?**

### S5 · Dip vs dead end, 29.0–45.0 s (hero scene)
VO: "A Dip is that miserable middle stretch… It's hard, but it ends. A dead end is just hard forever.
Keep going in a Dip. Walk away from a dead end."
- The camera follows the dot down into the sag. A small **the fun** label drifts off behind it and fades
  ("the fun is gone"). The flag is far away and small ("finish line isn't close yet").
- On "it's hard, but it ends": the dot climbs, the camera pulls back, and the flag grows as the dot reaches it.
  Teal check.
- On "a dead end is just hard forever": a second dot on the right branch runs flat. The line keeps extending
  as the camera keeps panning, so it never ends. An ∞ mark appears. Pink.
- On "Keep going… Walk away": split screen. Top: Dip + **KEEP GOING** (teal). Bottom: dead end +
  **WALK AWAY** (pink); its dot turns and leaves the frame.
- SFX: riser-soft through the climb into impact-soft at the flag; a whoosh on the walk-away.

### S6 · Test 2 card, 45.0–49.4 s
VO: "Second test. Can you become the best in your little corner?"
- **TEST 02**. The camera zooms into the flag peak: a field of ~200 small dots, and a circle closes around
  ~10 of them: **your little corner**. The "you" dot is one of them.
- Question: **Best in your corner?**

### S7 · #1 gets 10×, 49.4–62.1 s
VO: "Because the number one player in a niche usually grabs ten times the rewards… Ten times.
Being decent doesn't pay. Being the best at something specific does."
- The 10 dots line up and become 10 bars ranked #1–#10, with honest proportions: #1 is 10x as tall as #10.
- On "Ten times.": a mono **10×** lands between the bars (scale 1.06 settle, yellow sweep). It holds.
- On "decent": the middle bars (#4–#7) desaturate to muted grey, labelled **decent**.
- On "the best at something specific": bar #1 glows indigo, with the "you" dot on top. Label **best**.
- SFX: impact-deep-soft on "Ten times".

### S8 · Test 3 card, 62.1–65.4 s
VO: "Third test. Is the Dip working for you?"
- **TEST 03**. The bars melt back into the Dip curve (shape morph). Wide shot.
- Question: **Is the Dip working for you?**

### S9 · The filter and the moat, 65.4–79.5 s
VO: "The Dip is the reason most of your competition disappears. It's hard on purpose… The harder the Dip,
the stronger the moat around you once you push through."
- ~30 grey dots (the competition) march along the curve with the "you" dot. Entering the sag, most slow down,
  drop off the line and fade downward. They are filtered out. Two or three remain.
- On "hard on purpose": the curve deepens (morph), labelled **hard on purpose**.
- On "the stronger the moat": the "you" dot reaches the far peak. The deep hollow behind it fills with a teal
  wash, and the hollow becomes a moat. Label **moat**.
- SFX: soft clicks as dots drop off (only a few, optional); chime-reward when the moat fills.

### S10 · The three questions, 79.5–88.4 s
VO: "So don't ask 'should I quit?' Ask 'is this a Dip, can I win here, and who gets filtered out if I stay?'"
- **should I quit?** appears in muted grey, then a strike wipes through it.
- A three-row checklist builds, each row with a tiny icon reused from its test:
  1. **Is this a Dip?** (curve icon)
  2. **Can I win here?** (bar icon)
  3. **Who gets filtered out if I stay?** (moat icon)
- Each row ticks teal on its word. SFX: ui-toggle-on × 3.

### S11 · Quit / stay, 88.4–95.5 s
VO: "Quit the things that go nowhere. Stay on the things that are hard on the way to great."
- Split, reusing the line. Top: flat line fading out + **QUIT what goes nowhere** (pink).
  Bottom: the Dip climbing to the flag + **STAY when it's hard on the way to great** (teal). "great" glows.

### S12 · Out + loop, 95.5–98.5 s
VO: "Follow for more book breakdowns like this."
- The split collapses back to the single Dip curve. The dot slides back to the bottom of the sag, and
  **QUIT or STICK?** returns: the **exact frame 0 composition**, so the loop is seamless.
- No end card or CTA graphic. The VO line carries the follow ask (see Decisions).

## 7. QA (before you see a render)

Frame 0 and last frame diffed, 5 stills at phone scale, contact sheet of the draft, line never broken mid-morph,
the 10x proportion measured, and captions clear of the bottom 340 px.

## 8. VO (verbatim, as supplied)

Here are 3 simple ways to know if you should quit or stick.
Seth Godin wrote a tiny book called The Dip, and it flips what you've been told about quitting.
Most people think quitting means you failed. Godin says quitting is a strategy. You only have so much time and
energy, so you spend it where it actually pays off.
Here's the first test. Are you in a Dip, or a dead end?
A Dip is that miserable middle stretch where the fun is gone but the finish line isn't close yet. It's hard, but
it ends. A dead end is just hard forever. Keep going in a Dip. Walk away from a dead end.
Second test. Can you become the best in your little corner?
Because the number one player in a niche usually grabs ten times the rewards of the player in tenth place. Ten
times. Being decent doesn't pay. Being the best at something specific does.
Third test. Is the Dip working for you?
The Dip is the reason most of your competition disappears. It's hard on purpose, and that filters out everyone
who isn't fully committed. The harder the Dip, the stronger the moat around you once you push through.
So don't ask "should I quit?" Ask "is this a Dip, can I win here, and who gets filtered out if I stay?"
Quit the things that go nowhere. Stay on the things that are hard on the way to great.
Follow for more book breakdowns like this.

## Decisions (confirmed by you)

1. **Length:** keep the full script, ~98 s. The 38–42 s house spec does not apply to this short.
2. **Outro:** keep the spoken "Follow for more book breakdowns like this." line, with no CTA graphic. It is a
   deliberate exception to the repo's no-CTA-outro rule.
3. **Engine:** build in the repo's Remotion pipeline (`/make-short`), with gen_voice captions and the SFX library.

## Audio (generated 2026-12-15)

- **VO:** ElevenLabs, voice Liam (`TX3LPaxmHKxFdv7VOQHJ`), model eleven_v4, full script verbatim in one take.
  Chosen take B (82.5 s): its slightly longer section pauses (up to 0.8 s) give clean scene changes.
  Saved as `media/projects/short-13-dip/vo-liam-take-b.mp3`. The runtime is ~84 s, not 98: every scene time above
  is re-timed to the real word times before the build.
- **BGM:** Suno v6.1 instrumental "The Dip (bed)", 93.6 s, 90 BPM, A# major. Soft felt piano + warm pads, steady,
  no lead melody; Suno's listen check rated it 9/10 under voice. Saved as
  `media/projects/short-13-dip/bgm-the-dip-bed.mp3` (Suno song fdba9721-c547-4b39-921f-2b039d7935ce).
  Mix: bed at about -13 dB, ducked under the VO, 0.8 s fade-in, 3 s fade-out, master -14 LUFS.
