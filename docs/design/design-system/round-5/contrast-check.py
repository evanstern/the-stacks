# Round 5: ceil-* (dark only) are the measured lightest texture points (p99.5),
# the worst case for light text. floor-* are the measured darkest point of the parchment texture (p0.5),
# checked as-is. Controls (input, ring) never sit on parchment, so they skip it.
import sys,json
def L(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def shade(h,f):
    h=h.lstrip('#');return '#'+''.join(f"{max(0,min(255,round(int(h[i:i+2],16)*f))):02x}" for i in (0,2,4))
def cr(a,b):
    a,b=L(a),L(b); return (max(a,b)+.05)/(min(a,b)+.05)
P=json.load(open(sys.argv[1]))
TEXT=['ink','muted','link','accent','ok','proc','danger','spell','condition','action','rule','item','monster']
NON=['ring','input']
fails=0
for opt,themes in P.items():
  for th,t in themes.items():
    grounds=[g for g in ('bg','surface','sunk','page','parchment','stone','cell','cell2','stone-cell','stone-cell2','floor-parchment','floor-stone','floor-page','ceil-parchment','ceil-stone','ceil-page') if g in t]
    for k in TEXT:
      if k not in t: continue
      for g in grounds:
        v=cr(t[k],t[g]) if g.startswith(('floor-','ceil-')) else min(cr(t[k],t[g]),cr(t[k],shade(t[g],0.97 if th=='light' else 1.04)))
        if v<4.5: fails+=1; print(f"FAIL {opt}/{th} {k} {t[k]} on {g} {t[g]}: {v:.2f}")
    for k in NON:
      for g in [x for x in grounds if not x.startswith(('floor-','ceil-'))]:
        v=cr(t[k],t[g])
        if v<3: fails+=1; print(f"FAIL {opt}/{th} {k} on {g}: {v:.2f}")
    if 'on-accent' in t:
      v=cr(t['on-accent'],t['accent-fill']); 
      if v<4.5: fails+=1; print(f"FAIL {opt}/{th} on-accent: {v:.2f}")
    for a,b in [('ok','danger')]:
      pass
print('fails',fails)
