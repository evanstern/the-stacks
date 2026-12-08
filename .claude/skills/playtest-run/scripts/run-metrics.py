#!/usr/bin/env python3
# TASK-0278 metrics from a playtest run directory (INF-111 / TASK-0378): python3 run-metrics.py <runDir>
# Reads transcript.jsonl, usage.json, jobs.json. Prints commit->narration, commit->first fact, attempt-1 failures.
import json,sys,statistics as st
d=sys.argv[1]
ev=[json.loads(l) for l in open(d+'/transcript.jsonl') if l.strip()]
# transcript is player view; use ledger for all rows? ledger has no ts. Use transcript ts for visible events.
from datetime import datetime
t=lambda s: datetime.fromisoformat(s.replace('Z','+00:00')).timestamp()
usage=json.load(open(d+'/usage.json'))['records']
jobs=json.load(open(d+'/jobs.json'))
# commit -> next narration latency per commit
commits=[e for e in ev if e['type']=='action.committed']
narr=[e for e in ev if e['type']=='narration']
print('events',len(ev),'commits',len(commits),'narrations',len(narr))
lat=[]
for c in commits:
    nx=[n for n in narr if n['seq']>c['seq']]
    if nx: lat.append(t(nx[0]['ts'])-t(c['ts']))
print('commit->narration s:',[round(x,1) for x in lat],'p50',round(st.median(lat),1) if lat else None)
# fact latency: commit -> first change row after (ai:dm events other than narration)
facts=[]
for c in commits:
    nx=[e for e in ev if e['seq']>c['seq'] and e['type'] not in('narration','action.committed','action.declared','presence.recorded')]
    if nx: facts.append(t(nx[0]['ts'])-t(c['ts']))
print('commit->first fact s:',[round(x,2) for x in facts],'max',round(max(facts),2) if facts else None)
a1=[r for r in usage if r['purpose'].startswith('dm.')]
bad=[r for r in a1 if r['outcome']!='ok']
print('dm calls',len(a1),'non-ok',len(bad),[ (r['purpose'],r['outcome'],r['attempts']) for r in bad])
print('multi-attempt',[(r['purpose'],r['attempts']) for r in a1 if r['attempts']>1])
print('dur by purpose ms',{p:round(st.mean([r['durationMs'] for r in a1 if r['purpose']==p])) for p in set(r['purpose'] for r in a1)})
ts=[t(e['ts']) for e in ev]; print('session wall s',round(max(ts)-min(ts),1))
print('narration texts fallback?',[n['payload'].get('text','')[:80] for n in narr if 'regenerat' in json.dumps(n).lower()])
print('event types',sorted(set(e['type'] for e in ev)))
c=__import__('collections').Counter()
for x in jobs:
    for k in x['calls']: c[k['outcome']]+=1
tot=sum(c.values()); print('attempt-1 non-ok',tot-c['ok'],'of',tot,round(100*(tot-c['ok'])/max(tot,1),1),'%')
