"""Integrity audit of the published static graph; pass repo checkout path for source location checks."""
from pathlib import Path
import collections,json,subprocess,sys
P=Path(__file__).resolve().parents[1]/'public/docs/ai/impact'
M=json.loads((P/'manifest.json').read_text())
R=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else None
if R:assert subprocess.check_output(['git','-C',str(R),'rev-parse','HEAD'],text=True).strip()==M['sha']
def load(p):return json.loads(p.read_text(encoding='utf-8'))
def bucket(s):
 h=2166136261
 for b in s.lower().encode():h=((h^b)*16777619)&0xffffffff
 return f'{h&255:02x}'
syms={};out=set();inc=set();bindings=collections.Counter();sql_count=data_count=0;loc={}
def check_loc(p,n):
 assert type(n)==int and n>0,(p,n)
 if R:
  if p not in loc:loc[p]=len((R/p).read_text(encoding='utf-8-sig',errors='replace').splitlines())
  assert n<=loc[p],(p,n)
for f in (P/'methods').glob('*.json'):
 for k,r in load(f).items():
  i=r['id'];assert k==str(i) and f.stem==f'{i//64:04d}';assert i not in syms
  syms[i]=(r['display'],r['path'],r['line'],r['project'],r['test'],r['name'].lower())
  check_loc(r['path'],r['line']);check_loc(r['path'],r['end'])
  for direction,target in [('outgoing',out),('incoming',inc)]:
   for x in r[direction]:
    check_loc(x[2],x[3]);check_loc(x[5],x[6])
    a,b=(i,x[0]) if direction=='outgoing' else (x[0],i)
    edge=(a,b,x[5],x[6],x[7],x[8]);assert edge not in target;target.add(edge)
    if direction=='outgoing':bindings[x[8]]+=1
  for x in r['sqlCandidates']:check_loc(x[2],x[3]);sql_count+=1
  for x in r['jsonCandidates']:check_loc(x[1],x[2]);data_count+=1
assert out==inc and len(out)==M['callLikeSiteRelationships'];assert dict(bindings)==M['relationshipBindingCounts'];assert len(syms)==M['methodSymbols']
assert all(a in syms and b in syms for a,b,*_ in out)
name_ids=set()
for f in (P/'names').glob('*.json'):
 for k,entries in load(f).items():
  assert f.stem==bucket(k)
  for i,*rest in entries:
   assert tuple(rest)==syms[i][:-1] and syms[i][-1]==k;assert i not in name_ids;name_ids.add(i)
assert name_ids==set(syms)
for n,(h,total) in load(P/'sql-index.json').items():
 s=load(P/'sql'/f'{h}.json');assert s['name']==n and len(s['occurrences'])==total
 for x in s['occurrences']:check_loc(x[1],x[2])
roots=0
for t in M['topics']:
 j=load(P/t['record']);assert j['commit']==M['sha']
 for r in j['roots']:
  roots+=1;assert r['id'] in syms;assert str(r['id']) in load(P/r['record']);check_loc(r['path'],r['line'])
  assert r['inCount']==sum(1 for x in load(P/r['record'])[str(r['id'])]['incoming'])
# explicit regression source links from prior investigation, validate actual identifier at callsite
spot=[(59818,59824,'MobSpawnManager.RoomRoster','RoomRoster'),(49139,46684,'InteractiveActionHandler.UseAsync','OpenAsync'),(50332,63797,'WorldMoveHandler.CompleteMovementAsync','TryGetCellTrigger'),(47732,54065,'DungeonHandler.ExitForReply','WayOut'),(47766,52891,'EquipmentHandler.MoveItemAsync','SaveItemPosition')]
for a,b,_,needle in spot:
 e=next(x for x in out if x[0]==a and x[1]==b and x[-1]=='source')
 if R:assert needle in (R/e[2]).read_text(encoding='utf-8-sig').splitlines()[e[3]-1]
print(json.dumps({'method_records':len(syms),'name_records':len(name_ids),'reciprocal_relationships':len(out),'sql_candidates_in_methods':sql_count,'json_candidates_in_methods':data_count,'topic_roots':roots,'source_files_bounds_checked':len(loc),'explicit_callsite_checks':len(spot),'status':'passed','warning':'Location/graph integrity only, not a new compiler or game test.'},indent=2))
