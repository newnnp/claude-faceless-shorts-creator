"""Build the Dip storyboard: 12 key frames (SVG, 1080x1920) on one HTML board, plus a PNG via Playwright.
Run from the repo root: python3 shorts/short-13-dip/storyboard/build_storyboard.py"""
import random, pathlib

OUT = pathlib.Path(__file__).parent
IND, VIO, TEAL, YEL, PINK, INK, MUTED, PAPER = "#6366F1", "#9b7cc4", "#4db8a8", "#f5d76e", "#e8879f", "#1a1a2e", "#6b6b7b", "#fffef7"
H = "font-family:'Inter Display','Inter',sans-serif;font-weight:800;letter-spacing:-0.03em"
B = "font-family:'Inter',sans-serif;font-weight:600"
M = "font-family:'JetBrains Mono',monospace;font-weight:700"
DIP = "M 80 820 C 300 820, 300 1180, 540 1180 S 800 760, 960 730"

def bg():
    return f'''<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#1a1a2e" opacity=".07"/></pattern>
<radialGradient id="b1"><stop offset="0" stop-color="{IND}" stop-opacity=".16"/><stop offset="1" stop-color="{IND}" stop-opacity="0"/></radialGradient>
<radialGradient id="b2"><stop offset="0" stop-color="{TEAL}" stop-opacity=".14"/><stop offset="1" stop-color="{TEAL}" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="{PAPER}"/><rect width="1080" height="1920" fill="url(#g)"/>
<circle cx="180" cy="300" r="520" fill="url(#b1)"/><circle cx="950" cy="1500" r="560" fill="url(#b2)"/>
<rect x="0" y="1580" width="1080" height="340" fill="{INK}" opacity=".04"/>'''

def caption(t):
    return f'<rect x="140" y="1440" width="800" height="110" rx="55" fill="#fff" stroke="#e6e4ee" stroke-width="2"/><text x="540" y="1510" text-anchor="middle" style="{B}" font-size="40" fill="{INK}">{t}</text>'

def dot(x, y, r=26):
    return f'<circle cx="{x}" cy="{y}" r="{r+22}" fill="{IND}" opacity=".18"/><circle cx="{x}" cy="{y}" r="{r}" fill="{INK}"/>'

def flag(x, y, c=TEAL):
    return f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y-150}" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M {x} {y-150} L {x+90} {y-120} L {x} {y-90} Z" fill="{c}"/>'

def chip(t, x=70, y=120):
    return f'<rect x="{x}" y="{y}" width="300" height="84" rx="42" fill="{INK}"/><text x="{x+150}" y="{y+56}" text-anchor="middle" style="{M}" font-size="40" fill="#fff">{t}</text>'

def line(d=DIP, op=1, w=12, c=IND, extra=""):
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" opacity="{op}" {extra}/>'

def hook():
    return (line() + flag(960, 730) + dot(540, 1180)
        + f'<text x="540" y="330" text-anchor="middle" style="{H}" font-size="230" fill="{PINK}">QUIT</text>'
        + f'<text x="540" y="560" text-anchor="middle" style="{H}" font-size="170" fill="{INK}">or <tspan fill="{TEAL}">STICK?</tspan></text>'
        + "".join(f'<rect x="{180+i*260}" y="1270" width="200" height="96" rx="48" fill="#fff" stroke="{IND}" stroke-width="4"/><text x="{280+i*260}" y="1334" text-anchor="middle" style="{M}" font-size="44" fill="{IND}">0{i+1}</text>' for i in range(3)))

FRAMES = [
 ("S1 · Hook", "0.0–5.2", "Here are 3 simple ways to know if you should quit or stick.",
  "Frame 0 = thumbnail. Full Dip curve, the “you” dot at the bottom of the sag. Chips 01 02 03 rise on “3 simple ways”. The dot nudges left (pink), then right (teal) on “quit or stick”.",
  "pop ×3 (optional) · whoosh out", hook() + caption("3 simple ways to know")),
 ("S2 · The book", "5.2–12.3", "Seth Godin wrote a tiny book called The Dip, and it flips what you’ve been told about quitting.",
  "The curve sinks to 20%. A typographic book card rises (no cover art) and shrinks a touch on “tiny”. On “flips” it turns on its Y axis: the back reads QUITTING, which rotates 180° and settles upright.",
  "page-flip on “flips”",
  line(op=.2) + f'''<g transform="translate(170 520) skewY(-6)"><rect width="430" height="600" rx="18" fill="#fff" stroke="#e6e4ee" stroke-width="3" filter="drop-shadow(0 20px 40px rgba(0,0,0,.12))"/>
<rect x="0" y="0" width="22" height="600" fill="{IND}"/><text x="60" y="260" style="{H}" font-size="96" fill="{INK}">THE</text><text x="60" y="360" style="{H}" font-size="96" fill="{INK}">DIP</text>
<text x="60" y="440" style="{B}" font-size="36" fill="{MUTED}">Seth Godin</text></g>
<path d="M 650 560 C 860 520, 900 700, 820 800" fill="none" stroke="{VIO}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18"/><path d="M 800 780 L 822 812 L 852 784" fill="none" stroke="{VIO}" stroke-width="8" stroke-linecap="round"/>
<text x="540" y="1290" text-anchor="middle" style="{H}" font-size="150" fill="{IND}" transform="rotate(180 540 1240)" opacity=".35">QUITTING</text>
<text x="540" y="1340" text-anchor="middle" style="{B}" font-size="34" fill="{MUTED}">↻ flips upright</text>''' + caption("a tiny book called The Dip")),
 ("S3 · A strategy", "12.3–23.8", "Most people think quitting means you failed. Godin says quitting is a strategy. You only have so much time and energy, so you spend it where it actually pays off.",
  "QUITTING = FAILED. A hand-drawn strike wipes through FAILED and STRATEGY rises in its place with a yellow sweep. Then 12 energy blocks arc into ONE column labelled “pays off”; the rest fade.",
  "snap on strike · impact-soft on “strategy”",
  f'''<text x="540" y="330" text-anchor="middle" style="{H}" font-size="120" fill="{INK}">QUITTING =</text>
<text x="540" y="480" text-anchor="middle" style="{H}" font-size="120" fill="{PINK}" opacity=".55">FAILED</text>
<path d="M 300 440 C 500 420, 640 460, 790 430" stroke="{PINK}" stroke-width="14" fill="none" stroke-linecap="round"/>
<rect x="190" y="560" width="700" height="150" rx="14" fill="{YEL}" opacity=".55"/><text x="540" y="680" text-anchor="middle" style="{H}" font-size="140" fill="{IND}">STRATEGY</text>'''
  + "".join(f'<rect x="{110+i*72}" y="{880 + (0 if i not in (2,5,8) else 0)}" width="56" height="56" rx="10" fill="{VIO if i % 3 else IND}" opacity="{.3 if i>5 else .8}"/>' for i in range(12))
  + f'<path d="M 400 960 C 500 1080, 640 1080, 720 1100" stroke="{MUTED}" stroke-width="5" fill="none" stroke-dasharray="4 14"/>'
  + "".join(f'<rect x="730" y="{1300-j*64}" width="120" height="56" rx="10" fill="{TEAL}"/>' for j in range(5))
  + f'<text x="790" y="1400" text-anchor="middle" style="{B}" font-size="40" fill="{TEAL}">pays off</text>'
  + f'<text x="250" y="1050" text-anchor="middle" style="{B}" font-size="34" fill="{MUTED}">time + energy</text>' + caption("spend it where it pays off")),
 ("S4 · Test 1", "23.8–29.0", "Here’s the first test. Are you in a Dip, or a dead end?",
  "TEST 01 slides in. The curve redraws, then SPLITS at its low point: the DIP branch climbs to a flag, the DEAD END branch runs flat into a wall.",
  "whoosh on the chip",
  chip("TEST 01") + f'<text x="540" y="400" text-anchor="middle" style="{H}" font-size="96" fill="{INK}">Dip or</text><text x="540" y="510" text-anchor="middle" style="{H}" font-size="96" fill="{PINK}">dead end?</text>'
  + line("M 60 820 C 260 820, 260 1100, 440 1100") + line("M 440 1100 C 640 1100, 760 760, 900 700", c=TEAL) + flag(900, 700)
  + line("M 440 1100 L 900 1260", c=PINK) + f'<rect x="900" y="1150" width="40" height="200" rx="6" fill="{INK}"/>'
  + dot(440, 1100) + f'<text x="700" y="800" style="{M}" font-size="44" fill="{TEAL}">DIP</text><text x="560" y="1300" style="{M}" font-size="44" fill="{PINK}">DEAD END</text>' + caption("a Dip, or a dead end?")),
 ("S5 · Dip vs dead end (hero)", "29.0–45.0", "A Dip is that miserable middle stretch where the fun is gone but the finish line isn’t close yet. It’s hard, but it ends. A dead end is just hard forever. Keep going in a Dip. Walk away from a dead end.",
  "Camera rides the dot down the sag; “the fun” drifts off behind; the flag is tiny and far. Pull back as the dot climbs out and reaches the flag (teal check). Dead end: a second dot runs flat, the line keeps extending, ∞. Ends on this split: KEEP GOING / WALK AWAY.",
  "riser-soft → impact-soft at the flag · whoosh on walk-away",
  f'<line x1="60" y1="900" x2="1020" y2="900" stroke="#e6e4ee" stroke-width="4"/>'
  + line("M 80 380 C 260 380, 260 700, 460 700 S 760 360, 900 330", c=TEAL) + flag(900, 330) + dot(880, 340, 22)
  + f'<circle cx="980" cy="160" r="44" fill="{TEAL}"/><path d="M 960 160 L 976 178 L 1004 142" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>'
  + f'<text x="540" y="830" text-anchor="middle" style="{H}" font-size="96" fill="{TEAL}">KEEP GOING</text>'
  + line("M 80 1180 L 1000 1180", c=PINK) + f'<text x="900" y="1130" text-anchor="middle" style="{H}" font-size="80" fill="{PINK}" opacity=".6">∞</text>'
  + f'<circle cx="170" cy="1180" r="22" fill="{INK}" opacity=".5"/><text x="110" y="1250" style="{B}" font-size="40" fill="{MUTED}">← leaves</text>'
  + f'<text x="540" y="1360" text-anchor="middle" style="{H}" font-size="96" fill="{PINK}">WALK AWAY</text>' + caption("walk away from a dead end")),
]

random.seed(7)
field = "".join(f'<circle cx="{random.randint(80,1000)}" cy="{random.randint(620,1360)}" r="12" fill="{MUTED}" opacity=".35"/>' for _ in range(150))
corner = "".join(f'<circle cx="{500+(i%4)*55}" cy="{900+(i//4)*55}" r="16" fill="{IND}"/>' for i in range(10))
FRAMES += [
 ("S6 · Test 2", "45.0–49.4", "Second test. Can you become the best in your little corner?",
  "TEST 02. The camera zooms into the flag peak and finds a field of ~200 dots. A circle closes around ~10 of them: your little corner. The “you” dot is one of them.",
  "whoosh on the chip · soft pop when the circle closes",
  chip("TEST 02") + f'<text x="540" y="400" text-anchor="middle" style="{H}" font-size="100" fill="{INK}">Best in your</text><text x="540" y="510" text-anchor="middle" style="{H}" font-size="100" fill="{IND}">corner?</text>'
  + field + f'<circle cx="582" cy="955" r="170" fill="{PAPER}" stroke="{IND}" stroke-width="8"/>' + corner + dot(637, 1010, 18)
  + f'<text x="582" y="1180" text-anchor="middle" style="{B}" font-size="40" fill="{IND}">your little corner</text>' + caption("the best in your little corner")),
]
bars = ""
for r in range(1, 11):
    h = 700 / r; x = 110 + (r-1)*88
    c = IND if r == 1 else ("#c9c8d3" if 4 <= r <= 7 else VIO)
    op = 1 if r in (1,) or 4 <= r <= 7 else .55
    bars += f'<rect x="{x}" y="{1300-h}" width="64" height="{h}" rx="10" fill="{c}" opacity="{op}"/><text x="{x+32}" y="1350" text-anchor="middle" style="{M}" font-size="28" fill="{MUTED}">#{r}</text>'
FRAMES += [
 ("S7 · #1 gets 10×", "49.4–62.1", "Because the number one player in a niche usually grabs ten times the rewards of the player in tenth place. Ten times. Being decent doesn’t pay. Being the best at something specific does.",
  "The 10 dots become ranked bars #1–#10 with honest proportions (#1 = 10 × #10). “10×” lands on “Ten times.” (scale 1.06 settle, yellow sweep). #4–#7 grey out as “decent”. #1 glows indigo with the “you” dot on top: “best”.",
  "impact-deep-soft on “Ten times”",
  bars + dot(142, 560, 18) + f'<text x="142" y="500" text-anchor="middle" style="{M}" font-size="34" fill="{IND}">best</text>'
  + f'<text x="550" y="1080" text-anchor="middle" style="{B}" font-size="36" fill="{MUTED}">decent</text>'
  + f'<rect x="420" y="180" width="560" height="230" rx="18" fill="{YEL}" opacity=".5"/><text x="700" y="365" text-anchor="middle" style="{M}" font-size="210" fill="{INK}">10×</text>'
  + f'<text x="700" y="470" text-anchor="middle" style="{B}" font-size="40" fill="{MUTED}">#1 vs #10</text>' + caption("ten times the rewards")),
 ("S8 · Test 3", "62.1–65.4", "Third test. Is the Dip working for you?",
  "TEST 03. The bars melt back into the Dip curve (shape morph). Wide, calm shot with the question card.",
  "whoosh on the chip",
  chip("TEST 03") + f'<text x="540" y="400" text-anchor="middle" style="{H}" font-size="92" fill="{INK}">Is the Dip</text><text x="540" y="510" text-anchor="middle" style="{H}" font-size="92" fill="{IND}">working for you?</text>'
  + line() + flag(960, 730) + dot(160, 820) + caption("is the Dip working for you?")),
]
fall = "".join(f'<circle cx="{x}" cy="{y}" r="16" fill="{MUTED}" opacity="{o}"/>' for x, y, o in [(380,1180,.5),(430,1290,.35),(500,1380,.22),(560,1300,.3),(620,1420,.15),(330,1080,.6),(700,1360,.2),(460,1460,.12),(250,1000,.6),(200,900,.7)])
FRAMES += [
 ("S9 · Filter → moat", "65.4–79.5", "The Dip is the reason most of your competition disappears. It’s hard on purpose, and that filters out everyone who isn’t fully committed. The harder the Dip, the stronger the moat around you once you push through.",
  "~30 grey competitor dots ride the curve with you; in the sag most slow, drop off the line and fade down. The curve deepens on “hard on purpose”. When the “you” dot reaches the far peak, the hollow fills teal: the moat.",
  "a few soft clicks as dots drop (optional) · chime-reward as the moat fills",
  f'<path d="M 80 640 C 300 640, 280 1260, 520 1260 S 780 560, 960 520 L 960 1400 L 80 1400 Z" fill="{TEAL}" opacity=".18"/>'
  + line("M 80 640 C 300 640, 280 1260, 520 1260 S 780 560, 960 520") + fall + dot(940, 530, 22)
  + f'<circle cx="830" cy="640" r="14" fill="{MUTED}" opacity=".7"/><circle cx="870" cy="590" r="14" fill="{MUTED}" opacity=".7"/>'
  + f'<text x="520" y="1360" text-anchor="middle" style="{H}" font-size="84" fill="{TEAL}">moat</text>'
  + f'<text x="540" y="300" text-anchor="middle" style="{H}" font-size="88" fill="{INK}">hard on</text><text x="540" y="400" text-anchor="middle" style="{H}" font-size="88" fill="{IND}">purpose</text>' + caption("filters out everyone else")),
]
rows = ["Is this a Dip?", "Can I win here?", "Who gets filtered out", "if I stay?"]
check = "".join(f'<circle cx="150" cy="{y}" r="40" fill="{TEAL}"/><path d="M 130 {y} L 146 {y+18} L 174 {y-16}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><text x="220" y="{y+22}" style="{H}" font-size="64" fill="{INK}">{t}</text>' for y, t in [(700, rows[0]), (880, rows[1]), (1060, rows[2])])
FRAMES += [
 ("S10 · The 3 questions", "79.5–88.4", "So don’t ask “should I quit?” Ask “is this a Dip, can I win here, and who gets filtered out if I stay?”",
  "“should I quit?” appears in muted grey and is struck through. A 3-row checklist builds; each row carries a tiny icon from its test (curve, bars, moat) and ticks teal on its word.",
  "ui-toggle-on ×3",
  f'<text x="540" y="380" text-anchor="middle" style="{H}" font-size="100" fill="{MUTED}" opacity=".6">should I quit?</text><path d="M 170 350 L 910 345" stroke="{PINK}" stroke-width="12" stroke-linecap="round"/>'
  + check + f'<text x="220" y="1150" style="{H}" font-size="64" fill="{INK}">{rows[3]}</text>' + caption("who gets filtered out if I stay?")),
 ("S11 · Quit / stay", "88.4–95.5", "Quit the things that go nowhere. Stay on the things that are hard on the way to great.",
  "Split screen built from the same line. Top: a flat line fading out, QUIT what goes nowhere (pink). Bottom: the Dip climbing to the flag, STAY when it’s hard on the way to great (teal); “great” glows.",
  "whoosh on the split · soft impact on “great”",
  f'<line x1="60" y1="760" x2="1020" y2="760" stroke="#e6e4ee" stroke-width="4"/>'
  + f'<text x="540" y="250" text-anchor="middle" style="{H}" font-size="110" fill="{PINK}">QUIT</text><text x="540" y="340" text-anchor="middle" style="{B}" font-size="50" fill="{INK}">what goes nowhere</text>'
  + f'<defs><linearGradient id="fade"><stop offset="0" stop-color="{PINK}"/><stop offset="1" stop-color="{PINK}" stop-opacity="0"/></linearGradient></defs><rect x="80" y="520" width="920" height="12" rx="6" fill="url(#fade)"/>'
  + f'<text x="540" y="880" text-anchor="middle" style="{H}" font-size="110" fill="{TEAL}">STAY</text><text x="540" y="960" text-anchor="middle" style="{B}" font-size="46" fill="{INK}">when it’s hard on the way to <tspan fill="{IND}" font-weight="800">great</tspan></text>'
  + line("M 80 1120 C 260 1120, 260 1360, 480 1360 S 760 1200, 880 1180", c=TEAL) + flag(880, 1180) + caption("hard on the way to great")),
 ("S12 · Out + loop", "95.5–98.5", "Follow for more book breakdowns like this.",
  "The split collapses back to the single Dip curve; the dot slides back to the bottom of the sag and QUIT or STICK? returns. Last frame == frame 0, so the loop is seamless. Spoken follow line only, no CTA graphic.",
  "soft whoosh into the loop point",
  hook() + caption("follow for more book breakdowns")),
]

def panel(i, f):
    title, t, vo, act, sfx, svg = f
    return f'''<article><div class="frame"><svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">{bg()}{svg}</svg></div>
<div class="meta"><div class="hd"><b>{title}</b><span>{t} s</span></div><p class="vo">“{vo}”</p><p class="act">{act}</p><p class="sfx">SFX · {sfx}</p></div></article>'''

html = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Short 13 · The Dip · storyboard</title>
<style>*{{box-sizing:border-box}}body{{margin:0;background:#f3f1ec;color:{INK};font-family:Inter,sans-serif;padding:48px}}
header{{max-width:1720px;margin:0 auto 32px}}h1{{font-family:'Inter Display',Inter,sans-serif;font-size:44px;letter-spacing:-.02em;margin:0 0 6px}}
header p{{margin:0;color:{MUTED};font-size:18px}}main{{max-width:1720px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:28px}}
article{{background:#fff;border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,.08);overflow:hidden}}.frame svg{{display:block;width:100%;height:auto}}
.meta{{padding:16px 18px 20px}}.hd{{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}}.hd b{{font-size:18px}}
.hd span{{font-family:'JetBrains Mono',monospace;font-size:14px;color:{IND}}}.vo{{font-size:14px;line-height:1.45;color:{INK};margin:0 0 8px;font-style:italic}}
.act{{font-size:13.5px;line-height:1.45;color:#3d3d4d;margin:0 0 8px}}.sfx{{font-family:'JetBrains Mono',monospace;font-size:12px;color:{MUTED};margin:0}}</style></head>
<body><header><h1>Short 13 · The Dip: quit or stick? · storyboard</h1>
<p>12 key frames · 1080×1920 · ~98 s VO-led · one Dip curve carries the whole video · timings are estimates until the voice is recorded · grey band = bottom 340 px UI zone · pill = caption position</p></header>
<main>{"".join(panel(i, f) for i, f in enumerate(FRAMES))}</main></body></html>'''
(OUT / "storyboard.html").write_text(html)
print("wrote", OUT / "storyboard.html", len(FRAMES), "frames")
