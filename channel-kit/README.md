# Channel setup kit: Aha Frames

Everything you need to paste in while signing up on TikTok, Instagram and YouTube.
The images are rendered from Remotion (`remotion/src/shots/channel-kit/`), in the palette and fonts from `brand.md`.

| File | Size | Use it for |
|---|---|---|
| `ChannelAvatar.png` | 1080×1080 | Profile picture on all three platforms (each crops it to a circle; the mark sits well inside) |
| `ChannelBanner.png` | 2560×1440 | YouTube banner (the text stays inside YouTube's 1546×423 area that shows on every device) |

## 1. Name and handle

**Recommended: Aha Frames**, handle **`@ahaframes`**.
Each short shows one idea that clicks ("aha") and is drawn frame by frame, and frame 0 already shows the payoff.

I couldn't check whether the handle is free (this session can't reach the platforms). Try the options in this order and use the **same handle everywhere**:

1. `@ahaframes`
2. `@aha.frames` (Instagram and TikTok allow dots, YouTube allows them too)
3. `@ahaframes.tv`
4. `@getahaframes`

If none are free, other names that fit the brand: **Drawn to Scale** (`@drawntoscale`), **Seen Simply** (`@seensimply`), **Pixel Proof** (`@pixelproof`).
If you pick a different name, change the text `Aha Frames` in `remotion/src/shots/channel-kit/ChannelBanner.tsx` and re-render (section 5).

## 2. Bios (paste as-is, no em dashes, per brand.md)

**TikTok** (80 characters max, this is 64):
```
Big ideas you can see. Chess, math, money, maps. Under a minute.
```

**Instagram** (150 max, this is 139):
```
Big ideas you can see 👀
Chess traps, math tricks, money math, maps, physics and code.
One animated aha, under a minute.
New shorts weekly ↓
```

**YouTube channel description** (1,000 max):
```
Big ideas you can see, in under a minute.

Aha Frames turns the ideas that are hard to explain in words into short animations you get on the first watch: chess traps, math tricks, probability paradoxes, money math, map distortions, physics intuitions and coding tips.

Every short is fully animated, with no stock footage and no talking heads. Just the idea, drawn so it clicks.

New shorts every week. Subscribe and let us know in the comments what should get the Aha Frames treatment next.
```

**Name field on Instagram** (searchable, 64 max): `Aha Frames | Visual explainers`

## 3. Sign-up checklist, platform by platform

Use one email you'll keep for the brand (a fresh Gmail such as `ahaframes.studio@…` keeps it separate from your personal accounts). Turn on two-factor authentication on all three straight away.

### YouTube
1. Sign in to Google, open YouTube, profile icon → **Create a channel** → choose **use a custom name** (this creates a Brand Account, so you can add helpers later without sharing your password) → `Aha Frames`.
2. Set the handle (section 1).
3. **Customize channel → Branding:** upload `ChannelAvatar.png` as the picture and `ChannelBanner.png` as the banner. Skip the video watermark for now.
4. **Basic info:** paste the description; add links to your TikTok and Instagram once they exist.
5. **YouTube Studio → Settings → Channel → Advanced:** "No, set this channel as not made for kids". Set your country. Add keywords: `explainer, animation, math, chess, probability, personal finance, physics, maps, coding`.
6. **Settings → Upload defaults:** category **Education**, language English.
7. Verify the channel with a phone number (Studio → Settings → Channel → Feature eligibility) so you can use custom thumbnails and longer videos later.

### TikTok
1. Sign up with the brand email, set the username (section 1) and name `Aha Frames`.
2. **Edit profile:** photo `ChannelAvatar.png`, bio from section 2.
3. **Settings → Account → Switch to Business account**, category **Education**. This gives you analytics and a link-in-bio slot. (Stay on a Personal account if you want trending commercial music; Business accounts only get the Commercial Music Library. These shorts use their own music, so Business is fine.)
4. Spend 10 to 15 minutes watching and liking educational shorts in your niches before the first upload, so the feed knows what the account is about.

### Instagram
1. Sign up with the brand email (or add an account from your existing app: profile → your username at the top → **Add Instagram account**).
2. Username from section 1, name field `Aha Frames | Visual explainers`, photo `ChannelAvatar.png`, bio from section 2.
3. **Settings → Account type and tools → Switch to professional account → Creator**, category **Education** (or "Digital creator").
4. Add the YouTube channel link once it exists.

### AI labels
The shorts in `shorts/` are code-drawn animation with an AI-generated voice. The ones in `ai-shorts/` and `vox-shorts/`, and the kids story (short-7), use AI-generated images or video. Each platform has a toggle at upload ("AI-generated content" on TikTok, "Altered or synthetic content" on YouTube, "AI info" on Instagram). Their rules are aimed mainly at realistic content that could be mistaken for real; read each platform's current wording and turn the toggle on for the AI-image shorts at least.

## 4. First posts

Post the same short to all three platforms on the same day, one short a day or every other day, with no watermark from another app on it. Render with `cd remotion && npm run render -- <Composition>`; the file lands in `remotion/out/`.

| # | Short | Composition | Title / caption | Hashtags |
|---|---|---|---|---|
| 1 | short-5 | `Short5Monty` | Monty Hall, finally intuitive | #probability #math #mindblown |
| 2 | short-10 | `Short10Fees` | The 1% fee that eats 24% of your retirement | #personalfinance #investing #moneytips |
| 3 | short-11 | `Short11Map` | The map lied to you | #maps #geography #mercator |
| 4 | short-12 | `Short12Orbit` | Astronauts aren't weightless. They're falling. | #physics #space #science |
| 5 | short-8 | `Short8Phish` | The URL that isn't PayPal | #cybersecurity #phishing #scam |
| 6 | short-2 | `Short2Math` | Multiply any number by 11 in your head | #mathtricks #math #mentalmath |
| 7 | short-1 | `Short1Chess` | The 4-move checkmate, punished | #chess #chesstips #chesstok |
| 8 | short-3 | `Short3Algo` | Bubble sort vs quicksort: the race | #coding #algorithms #programming |
| 9 | short-9 | `Short9Chords` | The 4 chords in every hit | #musictheory #piano #songwriting |
| 10 | short-6 | `Short6Sheet` | Excel reads your mind (Ctrl+E) | #excel #exceltips #productivity |
| 11 | short-4 | `Short4Reflog` | git reflog undoes any mistake | #git #coding #devtips |

Left out on purpose: **short-7** (kids story) is aimed at a different audience and would make YouTube treat the channel as mixed kids content; **ai-1** and **vox-1** are a different visual style and fit better once the channel has an audience.

Add one line of context under each title in the caption ending in a question (for example "Would you switch?" for Monty Hall); comments help all three algorithms. On YouTube, put `#shorts` in the description.

## 5. Re-rendering the images

```bash
cd remotion && npm run gen
npx remotion still src/index.ts ChannelAvatar ../channel-kit/ChannelAvatar.png --frame=0
npx remotion still src/index.ts ChannelBanner ../channel-kit/ChannelBanner.png --frame=0
```

In a cloud session without Remotion's own browser download, add `--browser-executable=/opt/pw-browsers/chromium`.
