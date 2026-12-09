import sys,json
def L(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return .2126*c[0]+.7152*c[1]+.0722*c[2]
def cr(a,b):
    a,b=L(a),L(b); return (max(a,b)+.05)/(min(a,b)+.05)
P=json.load(open(sys.argv[1]))
TEXT=['ink','muted','link','accent','ok','proc','danger','spell','condition','action','rule','item','monster']
NON=['ring','input']
fails=0
for opt,themes in P.items():
  for th,t in themes.items():
    grounds=[g for g in ('bg','surface','sunk','parch','parch-sunk') if g in t]
    for k in TEXT:
      if k not in t: continue
      for g in grounds:
        v=cr(t[k],t[g])
        if v<4.5: fails+=1; print(f"FAIL {opt}/{th} {k} {t[k]} on {g} {t[g]}: {v:.2f}")
    for k in NON:
      for g in grounds:
        v=cr(t[k],t[g])
        if v<3: fails+=1; print(f"FAIL {opt}/{th} {k} on {g}: {v:.2f}")
    if 'on-accent' in t:
      v=cr(t['on-accent'],t['accent-fill']); 
      if v<4.5: fails+=1; print(f"FAIL {opt}/{th} on-accent: {v:.2f}")
    for a,b in [('ok','danger')]:
      pass
print('fails',fails)
