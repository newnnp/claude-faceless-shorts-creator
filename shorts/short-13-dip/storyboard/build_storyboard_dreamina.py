"""Builds storyboard-dreamina.html/.png from the Dreamina frames in media/projects/short-13-dip/dreamina/.
Run from repo root: python shorts/short-13-dip/storyboard/build_storyboard_dreamina.py"""
import html, pathlib
import subprocess
ROOT = pathlib.Path.cwd()
IMG = ROOT / "media/projects/short-13-dip/dreamina"
OUT = ROOT / "shorts/short-13-dip/storyboard"
F = [
 ("style-key", "0.0–4.3", "Hook", "Here are three simple ways to know if you should quit or stick."),
 ("sb-02-book", "4.3–9.5", "The book", "Seth Godin wrote a tiny book called The Dip, and it flips what you've been told about quitting."),
 ("sb-03-quit-fail", "9.5–12.4", "Quitting = failing?", "Most people think quitting means you failed."),
 ("sb-04-strategy", "12.4–19.4", "Quitting is a strategy", "Godin says quitting is a strategy. You only have so much time and energy, so you spend it where it actually pays off."),
 ("sb-05-test1-choice", "19.4–23.5", "Test 1 · Dip or dead end?", "Here's the first test. Are you in a dip or a dead end?"),
 ("sb-06-the-dip", "23.5–30.8", "The dip ends", "A dip is that miserable middle stretch… It's hard, but it ends."),
 ("sb-07-dead-end", "30.8–33.7", "Hard forever", "A dead end is just hard forever."),
 ("sb-08-keep-or-walk", "33.7–37.3", "Keep going / walk away", "Keep going in a dip. Walk away from a dead end."),
 ("sb-09-test2-corner", "37.3–41.0", "Test 2 · Your corner", "Second test: Can you become the best in your little corner?"),
 ("sb-10-ten-times", "41.0–53.4", "#1 gets 10×", "The number one player in a niche usually grabs ten times the rewards of the player in tenth place… Being decent doesn't pay."),
 ("sb-11-test3-filter", "53.4–64.5", "Test 3 · The filter", "Is the dip working for you? The dip is the reason most of your competition disappears."),
 ("sb-12-moat", "64.5–68.5", "The moat", "The harder the dip, the stronger the moat around you once you push through."),
 ("sb-13-three-questions", "68.5–75.6", "Three questions", "Is this a dip? Can I win here? And who gets filtered out if I stay?"),
 ("sb-14-quit-stay", "75.6–80.6", "Quit / stay", "Quit the things that go nowhere. Stay on the things that are hard on the way to great."),
 ("style-key", "80.6–84.0", "Out + loop", "Follow for more book breakdowns like this. (Loops to frame 1.)"),
]
cards = "".join(f"""<div class=card><div class=img style="background-image:url('{(IMG/(f+'.png')).as_uri()}')"></div>
<div class=meta><span class=n>{i+1:02d}</span><span class=t>{t} s</span></div><div class=h>{html.escape(h)}</div>
<div class=vo>{html.escape(v)}</div></div>""" for i,(f,t,h,v) in enumerate(F))
page = f"""<!doctype html><meta charset=utf-8><style>
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;600&display=swap');
body{{margin:0;background:#F7F4EB;font-family:Inter,sans-serif;color:#111}}
.wrap{{width:2200px;padding:70px 80px 90px}}
.top{{display:flex;align-items:flex-end;gap:40px;border-bottom:10px solid #111;padding-bottom:26px;margin-bottom:46px}}
.title{{font:700 84px/0.95 'Space Grotesk';letter-spacing:-2px}}
.sub{{font:500 26px 'Space Grotesk';color:#444;margin-bottom:8px}}
.dots{{margin-left:auto;display:flex;gap:16px;align-items:center}}
.dots i{{display:block}}
.grid{{display:grid;grid-template-columns:repeat(5,1fr);gap:46px 38px}}
.img{{aspect-ratio:9/16;background-size:cover;background-position:center;border:4px solid #111}}
.meta{{display:flex;justify-content:space-between;align-items:center;margin-top:16px}}
.n{{background:#111;color:#F7F4EB;font:700 26px 'Space Grotesk';padding:4px 14px}}
.t{{font:500 22px 'Space Grotesk';color:#D62A1E}}
.h{{font:700 30px/1.1 'Space Grotesk';margin-top:12px}}
.vo{{font:400 19px/1.4 Inter;color:#333;margin-top:8px}}
</style><div class=wrap><div class=top><div><div class=title>THE DIP — STORYBOARD</div>
<div class=sub>3 ways to know if you should quit or stick · Seth Godin · 84 s · 9:16 · Bauhaus / Constructivist · frames: Dreamina</div></div>
<div class=dots><i style="width:70px;height:70px;border-radius:50%;background:#D62A1E"></i><i style="width:46px;height:110px;background:#111"></i>
<i style="width:0;height:0;border-left:40px solid transparent;border-right:40px solid transparent;border-bottom:70px solid #E2A721"></i>
<i style="width:36px;height:36px;border-radius:50%;background:#1F4FA3"></i></div></div><div class=grid>{cards}</div></div>"""
(OUT/"storyboard-dreamina.html").write_text(page)
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
const pg=await b.newPage({viewport:{width:2200,height:1000},deviceScaleFactor:1});await pg.goto(process.argv[1]);await pg.waitForTimeout(1500);
await pg.screenshot({path:process.argv[2],fullPage:true});await b.close();})();"""
subprocess.run(["node","-e",js,(OUT/"storyboard-dreamina.html").as_uri(),str(OUT/"storyboard-dreamina.png")],check=True)
print("ok")
