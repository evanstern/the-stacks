import urllib.parse as u, sys, json

def svg(size, freq, oct, rgb, k, c, seed=3):
    r, g, b = rgb
    s = (f"<svg xmlns='http://www.w3.org/2000/svg' width='{size}' height='{size}'>"
         f"<filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='{freq}' numOctaves='{oct}' seed='{seed}' stitchTiles='stitch'/>"
         f"<feColorMatrix values='0 0 0 0 {r} 0 0 0 0 {g} 0 0 0 0 {b} {k:.3f} 0 0 0 {c:.3f}'/></filter>"
         f"<rect width='100%' height='100%' filter='url(#n)'/></svg>")
    return 'url("data:image/svg+xml,' + u.quote(s, safe=" ='/:.,-()") + '")'

# parchment (toned: less saturated, a touch weaker), slate (blue-grey)
PL = (.5, .38, .22); PD = (.08, .05, .02)
SL = (.26, .31, .37); SD = (.01, .015, .025)

def fibre(rgb, s):
    return [svg(180, '%.10g' % (135/180), 2, rgb, .5*s, -.16*s, 7), svg(300, '%.10g %.10g' % (9/300, 210/300), 2, rgb, .5*s, -.2*s, 11), svg(1024, '%.10g' % (6/1024), 4, rgb, .75*s, -.27*s)]
def mottle(rgb, s):
    return [svg(180, '%.10g' % (135/180), 2, rgb, .45*s, -.15*s, 5), svg(1024, '%.10g' % (7/1024), 4, rgb, .8*s, -.29*s, 9)]
def page(rgb, s):
    # one 2048px tile, whole cycles per tile so stitching is seamless; the page pins it
    # with background-attachment: fixed, so it never repeats inside a normal window
    return [svg(2048, '%.10g' % (10/2048), 4, rgb, .75*s, -.27*s, 21), svg(2048, '%.10g' % (9/2048), 3, rgb, .6*s, -.22*s, 33)]

T = {
  'light': dict(page='#faf8f4', parch='#f5f0e6', slate='#e6e9eb', ink='#1f1c18', pframe='#b9ab95', sframe='#a0a9b1',
                pv='rgba(90,60,25,.09)', sv='rgba(30,45,60,.10)', sh='rgba(60,40,20,.18)',
                tex={'fibre': fibre(PL, .75), 'parchment-mottle': mottle(PL, .75), 'stone-mottle': mottle(SL, .62), 'page': page(PL, .4)}),
  'dark': dict(page='#1b1916', parch='#38312a', slate='#2e3235', ink='#ece6db', pframe='#6b5c45', sframe='#5a636b',
               pv='rgba(0,0,0,.28)', sv='rgba(0,0,0,.28)', sh='rgba(0,0,0,.55)',
               tex={'fibre': fibre(PD, 1.2), 'parchment-mottle': mottle(PD, 1.5), 'stone-mottle': mottle(SD, 1.5), 'page': page(PD, .4)}),
}
if __name__ == '__main__':
    out = sys.argv[1]
    if out.endswith('.json'):
        json.dump({th: {k: ', '.join(v) for k, v in t['tex'].items()} for th, t in T.items()}, open(out, 'w'), indent=1)
        sys.exit()
    notext = len(sys.argv) > 2
    css = "body{margin:0;font:17px/1.5 Georgia,serif}.th{padding:28px;display:grid;grid-template-columns:2fr 1fr;gap:24px;min-height:420px}.card{padding:18px 22px;border-radius:6px;outline-offset:-5px}"
    html = ''
    for th, t in T.items():
        fg = 'transparent' if notext else t['ink']
        css += (f".{th}{{background:{', '.join(t['tex']['page'])}, {t['page']};color:{fg}}}"
                f".{th} .p{{background:{', '.join(t['tex']['fibre'])}, radial-gradient(ellipse at 50% 40%, transparent 55%, {t['pv']} 100%), {t['parch']};border:1px solid {t['pframe']};outline:1px solid {t['pframe']};box-shadow:0 4px 10px {t['sh']}}}"
                f".{th} .s{{background:{', '.join(t['tex']['stone-mottle'])}, radial-gradient(ellipse at 50% 40%, transparent 55%, {t['sv']} 100%), {t['slate']};border:1px solid {t['sframe']};outline:1px solid {t['sframe']};box-shadow:0 4px 10px {t['sh']};margin-bottom:16px}}")
        html += (f"<div class='th {th}'><div><div class='card p'><b>Narration · fibre parchment · {th}</b><p>The party reaches Greyhollow Ford as the light goes amber. The ferry is chained, the ferry-house door hangs open, and the bell that should have rung for them is silent. Reeds hiss along the bank; somewhere downriver, smoke rises in a thin grey line.</p></div></div>"
                 f"<div><div class='card s'><b>Party · slate</b><p>Kestrel · HP 9/9 · AC 14<br>Tamsin Vale · HP 13/13 · AC 16</p></div><div class='card s'><b>Turn order · slate</b><p>Not in combat.</p></div></div></div>")
    open(out, 'w').write(f"<!doctype html><meta charset=utf-8><style>{css}</style>{html}")
