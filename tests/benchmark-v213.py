"""Reproduce: pip install tiktoken==0.14.0; python tests/benchmark-v213.py /path/to/JondoEmu
Counts text retrieved, not AI API usage. Local filesystem timing; no network or model inference.
"""
from pathlib import Path
import sys,json,time,statistics,subprocess,re,unicodedata
import tiktoken
ROOT=Path(__file__).resolve().parents[1]
REPO=Path(sys.argv[1]).resolve(); data=json.loads((ROOT/'tests/routes-v213.json').read_text())
assert subprocess.check_output(['git','-C',str(REPO),'rev-parse','HEAD'],text=True).strip()==data['commit']
enc=tiktoken.get_encoding('o200k_base')
B=ROOT/'tests/baseline-v212';P=ROOT/'public';routes=data['routes']
def count(parts):return sum(len(enc.encode_ordinary(x)) for x in parts)
def load(p):return p.read_text(encoding='utf-8-sig')
def norm(s):return re.sub(r'[^a-z0-9]+',' ',''.join(c for c in unicodedata.normalize('NFD',s.lower()) if unicodedata.category(c)!='Mn')).strip()
def score(text,aliases):
 q=' '+norm(text)+' '
 return max([0]+[len(norm(a).split())*10+len(norm(a)) for a in aliases.split('|') if ' '+norm(a)+' ' in q])
def search(text,lang):
 ranked=sorted(((score(text,r['aliases'][lang]),r['id']) for r in routes),reverse=True)
 return ranked[0][1] if ranked[0][0]>0 and ranked[0][0]>ranked[1][0] else None
for r in routes:
 for lang,query in r['case'].items():assert search(query,lang)==r['id'],(lang,query,search(query,lang),r['id'])
for l in ['fr','en','es']:assert search('xyz987 qqq',l) is None
def excerpts(r):
 out=[]
 for p,n,a in r['refs']+r['tests']:
  lines=load(REPO/p).splitlines()
  assert lines[n-1].strip()==a,(p,n)
  lo=max(1,n-12);hi=min(len(lines),n+12)
  out.append(f'{p}:{lo}-{hi}\n'+'\n'.join(lines[lo-1:hi]))
 return out
def old(r):return [load(B/'llms.txt'),load(B/'functional-fr.md'),load(B/(r['old']+'.md'))]
def new(r):return [load(P/'llms.txt'),load(P/'docs/ai/fast-index-fr.md'),load(P/'docs/ai/fast/fr'/(r['id']+'.md'))]
results=[]
for r in routes:
 src=count(excerpts(r));o=count(old(r));n=count(new(r))
 results.append({'id':r['id'],'v212_docs':o,'v213_docs':n,'same_source_excerpts':src,'v212_total':o+src,'v213_total':n+src,'saving_pct':round(100*(o-n)/(o+src),2)})
# retrieval time for same 10 selected routes; source reads included; no tokenizer in timer.
timing={'v212':[],'v213':[]}
for f in [old,new]:
 for r in routes:f(r);excerpts(r)
for i in range(31):
 for name,f in ([('v212',old),('v213',new)] if i%2==0 else [('v213',new),('v212',old)]):
  a=time.perf_counter_ns()
  for r in routes:f(r);excerpts(r)
  timing[name].append((time.perf_counter_ns()-a)/1e6)
sums={k:sum(r[k] for r in results) for k in ('v212_docs','v213_docs','same_source_excerpts','v212_total','v213_total')}
report={'commit':data['commit'],'tokenizer':tiktoken.__version__+':o200k_base','routes':len(routes),'routing_examples_passed':30,'unknown_examples_passed':3,'checked_reference_anchors':sum(len(r['refs'])+len(r['tests']) for r in routes),'cases':results,'totals':sums,'doc_saving_pct':round(100*(1-sums['v213_docs']/sums['v212_docs']),2),'context_saving_pct':round(100*(1-sums['v213_total']/sums['v212_total']),2),'local_retrieval_median_ms_10_cases':{k:round(statistics.median(v),3) for k,v in timing.items()},'timing_repetitions':31,'limitations':'Selected V212 guide (optimistic, no extra search) vs selected V213 card. Same +/-12-line excerpts in both; excludes source discovery, SQL data, model reasoning, final generation and network. Examples authored with routes; not blind AI trials or API billing.'}
print(json.dumps(report,indent=2,ensure_ascii=False))
