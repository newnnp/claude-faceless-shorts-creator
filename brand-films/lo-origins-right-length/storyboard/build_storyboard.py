"""LO ORIGINS — "The Right Length" storyboard sheet from the Dreamina frames.
Run from repo root: python3 brand-films/lo-origins-right-length/storyboard/build_storyboard.py"""
import html, pathlib, subprocess
ROOT = pathlib.Path.cwd()
IMG = ROOT / "media/projects/lo-origins-right-length"
OUT = ROOT / "brand-films/lo-origins-right-length/storyboard"
E = html.escape
CH = [
 ("1", "0:00–0:08", 8, "One idea", "6–10 seconds. One strong visual idea.",
  "Total darkness. A single blade of light sweeps across the faceted face of the Snow Leopard Guardian Totem; the eyes catch it. One locked-off shot.",
  [], ["Room tone, then one low piano note."], [("1a-one-idea-v2", "Blade of light finds the eye", "00:00")]),
 ("2", "0:08–0:20", 12, "One message", "10–20 seconds. One product. One clear message.",
  "Slow macro passes over the visible gears, the compass dial, and the plate reading LO ORIGINS // 01. Matte resin, not metal.",
  ["“Edition 01. Of fifty.”"], [], [("2a-gears-macro", "Macro pass: gears", "00:08"), ("2b-dial-plate", "Macro pass: dial + plate", "00:14")]),
 ("3", "0:20–0:35", 15, "Desire", "20–30 seconds. Build anticipation. Build desire.",
  "Hands lift the lid of a bone-white box, hexagonal monogram debossed. Shadow, an edge, a glint — cut before the full reveal.",
  [], ["Paper slides against paper.", "A held breath of silence."], [("3a-box-lid", "The lid lifts", "00:20"), ("3b-glint", "Shadow, edge, glint — cut", "00:29")]),
 ("4", "0:35–1:00", 25, "People, place, atmosphere", "30–60 seconds. A fuller story. People, setting, atmosphere.",
  "A woman by a floor-to-ceiling window as the city turns blue at dusk; rain on the glass. She closes a folder, the deal done; her eyes rest on the totem. A small, private nod. Presence, not a product push.",
  ["“Some things aren't bought. They're marked.”"], [], [("4a-window-dusk", "Blue hour, rain on glass", "00:35"), ("4b-the-nod", "Folder closes. The nod.", "00:48")]),
 ("5", "1:00–1:20", 20, "Craft and origin", "60+ seconds. The story. The craft. The origin.",
  "A resin print rises layer by layer in amber light. Hands finish the faceted panels and fit the base. Pencil sketches of the hex monogram and snow leopard studies on dark stone.",
  ["“Made in Singapore. Fifty times. Never again.”"], [], [("5a-resin-print", "Rising, layer by layer", "01:00"), ("5b-hands-finish", "Panels finished, base fitted", "01:07"), ("5c-sketches", "Studies on dark stone", "01:14")]),
 ("6", "1:20–1:30", 10, "The point", "Choose the length to suit the story, not the clock.",
  "Cut to black. The timecode stops. End card: the hex monogram, LO ORIGINS, For those who lead. No price, no URL, no call to action.",
  ["“Sometimes eight seconds is enough. Sometimes, you need ninety.”"], ["Piano motif resolves on the end card."], [("__black", "Cut to black. Timecode stops.", "01:20"), ("6b-end-card", "End card", "01:24")]),
]
def frame(f, cap, tc):
    if f == "__black":
        inner = f"<div class='black'><div class='tc stop'>01:20:00</div></div>"
    else:
        endcard = "<div class='ec'><div class='ec1'>LO ORIGINS</div><div class='ec2'>For those who lead.</div></div>" if f == "6b-end-card" else ""
        inner = f"<div class='ph' style=\"background-image:url('{(IMG/(f+'.png')).as_uri()}')\">{endcard}<div class='safe'></div><div class='tc'>{tc}:00</div></div>"
    return f"<figure>{inner}<figcaption>{E(cap)}</figcaption></figure>"
rows = ""
for n, tr, dur, title, ov, vis, vo, snd, frames in CH:
    rows += f"""<section><div class='left'><div class='num'>{n}</div><div class='tr'>{tr}</div><div class='dur'>{dur} s</div>
<div class='bar'><i style='width:{dur/25*100:.1f}%'></i></div></div>
<div class='frames n{len(frames)}'>{''.join(frame(*f) for f in frames)}</div>
<div class='right'><div class='ttl'>{E(title)}</div><div class='ov'>{E(ov)}</div><p>{E(vis)}</p>
{''.join(f"<div class='vo'><b>VO</b>{E(v)}</div>" for v in vo)}{''.join(f"<div class='vo snd'><b>SFX</b>{E(s)}</div>" for s in snd)}</div></section>"""
tl = "".join(f"<div style='flex:{d}'><span>{n}</span><em>{d}s</em></div>" for n, _, d, *_ in CH)
page = f"""<!doctype html><meta charset=utf-8><style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@300;400;500;600&display=swap');
:root{{--ob:#0d0c0b;--ob2:#171513;--bone:#ece6d8;--bronze:#b08a57;--dim:#8a8377}}
body{{margin:0;background:var(--ob);color:var(--bone);font-family:Inter,sans-serif}}
.wrap{{width:2400px;padding:80px 90px 100px;box-sizing:border-box}}
header{{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid #3a342c;padding-bottom:34px}}
h1{{font:500 96px/0.95 'Cormorant Garamond';margin:0;letter-spacing:1px}} h1 i{{color:var(--bronze)}}
.kick{{font:500 20px Inter;letter-spacing:8px;color:var(--bronze);margin-bottom:18px}}
.meta{{text-align:right;font:300 22px/1.6 Inter;color:var(--dim)}} .meta b{{color:var(--bone);font-weight:500}}
.concept{{display:flex;gap:60px;margin:40px 0 30px;align-items:center}}
.concept p{{font:italic 500 34px/1.35 'Cormorant Garamond';margin:0;max-width:1300px}}
.keyref{{display:flex;gap:22px;align-items:center;margin-left:auto}} .keyref img{{width:300px;border:1px solid #3a342c}}
.keyref div{{font:400 16px/1.5 Inter;color:var(--dim);width:220px}}
.tl{{display:flex;gap:6px;margin:10px 0 60px}} .tl div{{background:var(--ob2);border-top:3px solid var(--bronze);padding:12px 14px;display:flex;justify-content:space-between}}
.tl span{{font:600 18px Inter}} .tl em{{font:400 16px Inter;color:var(--dim);font-style:normal}}
section{{display:grid;grid-template-columns:200px 1fr 560px;gap:44px;padding:44px 0;border-top:1px solid #2a2622}}
.num{{font:500 120px/0.9 'Cormorant Garamond';color:var(--bronze)}} .tr{{font:500 22px Inter;margin-top:16px}} .dur{{font:300 20px Inter;color:var(--dim);margin-top:4px}}
.bar{{height:4px;background:#2a2622;margin-top:18px}} .bar i{{display:block;height:4px;background:var(--bronze)}}
.frames{{display:grid;gap:22px}} .n1{{grid-template-columns:1fr}} .n2{{grid-template-columns:1fr 1fr}} .n3{{grid-template-columns:1fr 1fr 1fr}}
figure{{margin:0}} .ph,.black{{aspect-ratio:16/9;background-size:cover;background-position:center;position:relative;border:1px solid #2a2622}}
.n1 .ph{{max-width:1000px}} .black{{background:#000}}
.safe{{position:absolute;top:0;bottom:0;left:34.2%;right:34.2%;border-left:1px dashed rgba(176,138,87,.55);border-right:1px dashed rgba(176,138,87,.55)}}
.tc{{position:absolute;right:16px;bottom:12px;font:500 15px 'Inter';letter-spacing:2px;color:var(--bronze);font-variant-numeric:tabular-nums}}
.black .tc.stop{{right:auto;left:50%;bottom:auto;top:50%;transform:translate(-50%,-50%);font-size:26px}}
.ec{{position:absolute;left:0;right:0;bottom:16%;text-align:center}} .ec1{{font:500 22px Inter;letter-spacing:10px}} .ec2{{font:italic 500 22px 'Cormorant Garamond';color:var(--bronze);margin-top:8px}}
figcaption{{font:400 17px Inter;color:var(--dim);margin-top:10px}}
.ttl{{font:600 18px Inter;letter-spacing:6px;text-transform:uppercase;color:var(--bronze)}}
.ov{{font:italic 500 36px/1.2 'Cormorant Garamond';margin:14px 0 18px}}
.right p{{font:300 20px/1.55 Inter;color:#cfc8ba;margin:0 0 16px}}
.vo{{font:500 21px/1.45 Inter;margin-top:8px;display:flex;gap:14px}} .vo b{{font:600 13px Inter;letter-spacing:3px;color:var(--bronze);padding-top:5px;min-width:40px}}
.snd{{color:#cfc8ba;font-weight:300}}
footer{{margin-top:50px;border-top:1px solid #2a2622;padding-top:30px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:50px;font:300 19px/1.6 Inter;color:#cfc8ba}}
footer b{{display:block;font:600 14px Inter;letter-spacing:5px;color:var(--bronze);margin-bottom:8px}}
</style><div class=wrap><header><div><div class=kick>LO ORIGINS · BRAND FILM · STORYBOARD</div><h1>The Right <i>Length</i></h1></div>
<div class=meta><b>90 seconds</b> · 16:9 master, 9:16 safe<br>Obsidian, bone-white, bronze<br>Frames: Dreamina (Seedream 5.0 Pro)</div></header>
<div class=concept><p>The film follows its own advice. Each chapter runs exactly as long as its overlay says, so the viewer feels each duration while reading about it. A small bronze timecode in the corner counts up the whole way through.</p>
<div class=keyref><img src="{(IMG/'key-totem.png').as_uri()}"><div>Product stand-in, AI-generated from the brief. Replace with photos of the real Snow Leopard Guardian Totem before shooting or generating motion.</div></div></div>
<div class=tl>{tl}</div>{rows}
<footer><div><b>GRADE</b>Crushed blacks, warm bronze highlights. A gallery space, not a commercial.</div>
<div><b>VOICE + MUSIC</b>Low and unhurried, long pauses; silence carries as much as the lines. One piano motif that only resolves on the end card.</div>
<div><b>CUTDOWNS · GUIDES</b>Chapters 1, 2 and 3 stand alone as 8 s, 12 s and 15 s social ads. Dashed bronze lines mark the 9:16 safe area; the corner timecode is each shot's in-point.</div></footer></div>"""
(OUT/"storyboard.html").write_text(page)
js = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
const pg=await b.newPage({viewport:{width:2400,height:1200},deviceScaleFactor:1});await pg.goto(process.argv[1]);await pg.waitForTimeout(2000);
await pg.screenshot({path:process.argv[2],fullPage:true});await b.close();})();"""
subprocess.run(["node", "-e", js, (OUT/"storyboard.html").as_uri(), str(OUT/"storyboard.png")], check=True)
print("ok")
