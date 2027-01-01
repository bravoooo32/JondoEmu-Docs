"""Static V214 impact export from the pre-existing Roslyn knowledge.sqlite of the pinned source.
Usage: python build_graph.py knowledge.sqlite repo output_dir routes-v213.json
No compiler invocation. Scope: source-located Method symbols and method-to-method edges.
"""
import sqlite3,json,sys,subprocess,collections,hashlib,os
from pathlib import Path
db,repo,out,routes=map(Path,sys.argv[1:]); repo=repo.resolve(); out=out.resolve()
con=sqlite3.connect('file:'+str(db.resolve())+'?mode=ro',uri=True);con.row_factory=sqlite3.Row
meta={r['key']:json.loads(r['value']) for r in con.execute('select * from metadata')}
sha=subprocess.check_output(['git','-C',str(repo),'rev-parse','HEAD'],text=True).strip();assert sha==meta['sha']
tracked=set(subprocess.check_output(['git','-C',str(repo),'ls-files','-z']).decode().split('\0'))
def dump(p,obj):
 f=out/p;f.parent.mkdir(parents=True,exist_ok=True);f.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
def bucket(s):
 # FNV-1a on lowercase UTF-8, low 8 bits
 h=2166136261
 for b in s.lower().encode(): h=((h^b)*16777619)&0xffffffff
 return f'{h&255:02x}'
def grp(i):return f'{i//64:04d}'
symbols={};byfile=collections.defaultdict(list);lines={}
def getlines(p):
 if p not in lines:lines[p]=(repo/p).read_text(encoding='utf-8-sig',errors='replace').splitlines()
 return lines[p]
tests={r['symbol_id']:r['name'] for r in con.execute('select symbol_id,name from test where symbol_id is not null')}
rejected=0
for r in con.execute("select id,project,name,display,path,line,end,docid,anchor_line from symbol where kind='Method'"):
 p=r['path'];l=r['line'];end=r['end']
 if p not in tracked or not (repo/p).is_file() or l<1 or end<l or end>len(getlines(p)):rejected+=1;continue
 x=dict(r);x['test']=r['id'] in tests;symbols[x['id']]=x;byfile[p].append(x)
print('method symbols source located',len(symbols),'excluded',rejected,flush=True)
roles=('call','construct','method-reference','override','implements')
all_edges=[];ins=collections.defaultdict(list);outs=collections.defaultdict(list);edge_seen=set();bc=collections.Counter();excluded_edges=0
for e in con.execute("select from_id,to_id,path,line,role,binding from edge where role in ('call','construct','method-reference','override','implements') and from_id is not null and to_id is not null"):
 f,t,p,l,role,binding=tuple(e)
 if f not in symbols or t not in symbols or p not in tracked or not (repo/p).is_file() or not 1<=l<=len(getlines(p)):excluded_edges+=1;continue
 key=(f,t,p,l,role,binding)
 if key in edge_seen:continue
 edge_seen.add(key);bc[binding]+=1;all_edges.append(key);outs[f].append(key);ins[t].append(key)
unmapped=dict(con.execute("select from_id,count(*) from edge where role in ('call','construct','method-reference','override','implements') and to_id is null and from_id is not null group by from_id"))
sql=collections.defaultdict(list);data=collections.defaultdict(list)
def enclosing(p,n):
 candidates=[x for x in byfile[p] if x['line']<=n<=x['end']]
 return sorted(candidates,key=lambda x:(x['end']-x['line'],x['id']))
# Associate literals only with the smallest enclosing method range. Do not equate this with a runtime access.
for x in con.execute('select name,action,path,line,is_test,evidence from sql_access'):
 cand=enclosing(x['path'],x['line'])
 if cand and 1<=x['line']<=len(getlines(x['path'])):
  sql[cand[0]['id']].append([x['name'],x['action'],x['path'],x['line'],x['evidence'][:120]])
for x in con.execute('select data_path,path,line,ambiguity from data_reference'):
 cand=enclosing(x['path'],x['line'])
 if cand and 1<=x['line']<=len(getlines(x['path'])):
  data[cand[0]['id']].append([x['data_path'],x['path'],x['line'],x['ambiguity']])
def short(x):
 s=x['display'].split('(')[0]
 return s.split('.')[-2]+'.'+s.split('.')[-1] if '.' in s else s
def peer(i):
 x=symbols[i];return [i,short(x),x['path'],x['line'],x['test']]
def edge(e,d):
 f,t,p,l,role,binding=e
 return peer(t if d=='out' else f)+[p,l,role,binding]
def sortkey(e):return (0 if e[4]=='call' else 1,symbols[e[0]]['test'],e[2],e[3],e[1])
names=collections.defaultdict(lambda:collections.defaultdict(list));groups=collections.defaultdict(dict)
for i,x in symbols.items():
 names[bucket(x['name'])][x['name'].lower()].append([i,x['display'],x['path'],x['line'],x['project'],x['test']])
 groups[grp(i)][str(i)]={'id':i,'name':x['name'],'display':x['display'],'path':x['path'],'line':x['line'],'end':x['end'],'project':x['project'],'docid':x['docid'],'test':x['test'],'incoming':[edge(e,'in') for e in sorted(ins[i],key=sortkey)],'outgoing':[edge(e,'out') for e in sorted(outs[i],key=sortkey)],'sqlCandidates':sql[i],'jsonCandidates':data[i],'unmappedCallLikeOccurrences':unmapped.get(i,0)}
for b,entries in names.items():dump(f'names/{b}.json',entries)
for g,entries in groups.items():dump(f'methods/{g}.json',entries)
print('call-like source relationships',len(all_edges),'name shards',len(names),'graph shards',len(groups),flush=True)
# SQL literal lookup: all records, distinct static candidates; no runtime claim.
sql_tables=collections.defaultdict(list)
for x in con.execute('select name,action,path,line,is_test,evidence from sql_access'):
 p=x['path'];l=x['line']
 if p in tracked and (repo/p).is_file() and 1<=l<=len(getlines(p)):sql_tables[x['name'].lower()].append([x['action'],p,l,bool(x['is_test']),x['evidence'][:100]])
for k,v in sql_tables.items():dump('sql/'+hashlib.sha256(k.encode()).hexdigest()[:16]+'.json',{'name':k,'occurrences':v})
dump('sql-index.json',{k:[hashlib.sha256(k.encode()).hexdigest()[:16],len(v)] for k,v in sorted(sql_tables.items())})
# Route impact: bounded two-hop reverse test lookup and sample call edges only. Full record via id.
def reverse(i,limit=400):
 seen={i};front=[i];result=[];trunc=False
 for depth in (1,2):
  nxt=[]
  for t in front:
   for e in sorted(ins[t],key=lambda e:(not symbols[e[0]]['test'],e[2],e[3])):
    f=e[0]
    if f in seen:continue
    if len(seen)>=limit:trunc=True;continue
    seen.add(f);nxt.append(f)
    if symbols[f]['test']:result.append({'test':peer(f),'hops':depth,'via':peer(t),'site':[e[2],e[3]],'binding':e[5]})
  front=nxt
 return result[:8],len(result),trunc
topics=[]
route_data=json.loads(routes.read_text())
assert route_data['commit']==sha
for r in route_data['routes']:
 ids=[];unmatched=[]
 for p,n,a in r['refs']:
  c=enclosing(p,n)
  if not c and r['id']=='interactive-bin' and p.endswith('BinHandler.cs'):
   # V213 anchor is inside 3.8 #if; use default profile OpenAsync only, explicitly distinguish.
   c=[x for x in byfile[p] if x['name']=='OpenAsync']
  if not c:unmatched.append([p,n]);continue
  if c[0]['id'] not in ids:ids.append(c[0]['id'])
 roots=[]
 for i in ids:
  x=symbols[i];g=groups[grp(i)][str(i)];ts,total,trunc=reverse(i)
  roots.append({'id':i,'display':x['display'],'path':x['path'],'line':x['line'],'record':'methods/'+grp(i)+'.json','inCount':len(ins[i]),'outCount':len(outs[i]),'incomingSample':g['incoming'][:4],'outgoingSample':g['outgoing'][:4],'testCandidates':ts,'testCandidateCountWithinBound':total,'reverseTraversalTruncated':trunc,'sqlCandidates':sql[i][:8],'jsonCandidates':data[i][:8],'unmappedCallLikeOccurrences':unmapped.get(i,0)})
 topic={'id':r['id'],'commit':sha,'profile':'default','title':r['title'],'roots':roots,'unmatchedV213Anchors':unmatched,'reviewedDataHints':r['data'],'reviewedTestHints':r['tests'],'v213Card':{l:'../fast/'+l+'/'+r['id']+'.md' for l in ['fr','en','es']},'warning':'Default-profile reconstructed static compilation; conditional branches/runtime dispatch not covered. Samples bounded; SQL and JSON candidates are lexical, test candidates are static reachability, not execution.'}
 dump('topics/'+r['id']+'.json',topic);topics.append({'id':r['id'],'title':r['title'],'roots':len(roots),'unmatched':len(unmatched),'record':'topics/'+r['id']+'.json'})
summary={'version':'V214','sha':sha,'profile':meta['profile'],'methodSymbols':len(symbols),'excludedMethodSymbols':rejected,'callLikeSiteRelationships':len(all_edges),'relationshipBindingCounts':dict(bc),'excludedNonMethodOrInvalidEdges':excluded_edges,'deduplication':'from,to,path,line,role,binding (same-line duplicates collapsed)','semanticInputDiagnosticsErrors':meta['compilerDiagnosticsErrors'],'semanticInputProjects':meta['projects'],'semanticInputUnresolvedCalls':meta['unresolvedCalls'],'nameShards':len(names),'methodShards':len(groups),'methodsWithSqlCandidates':sum(bool(v) for v in sql.values()),'methodsWithJsonCandidates':sum(bool(v) for v in data.values()),'sqlCandidateNames':len(sql_tables),'sqlOccurrences':sum(map(len,sql_tables.values())),'mappedTestMethods':sum(x['test'] for x in symbols.values()),'topics':topics,'nameRouting':'FNV-1a 32-bit over lowercase UTF-8 name; low 8 bits as two lowercase hex digits. Select exact lowercase key.','methodRouting':'id integer divide 64, four-digit zero-padded decimal; select id key.','edgeSchema':['peerId','peerShortName','peerPath','peerLine','peerIsMappedTest','callsitePath','callsiteLine','role','binding'],'sqlCandidateSchema':['name','action','path','line','evidence'],'jsonCandidateSchema':['dataPath','path','line','ambiguity'],'nameEntrySchema':['id','display','path','line','project','isMappedTest'],'limitations':meta['method']+'; scope Method to Method, static only; no new compile or runtime test; source and assembly-joined relations distinguished; SQL/JSON locations are lexical, not runtime accesses.'}
dump('manifest.json',summary)
print(json.dumps({k:v for k,v in summary.items() if k not in ['topics','limitations']},ensure_ascii=False),flush=True)
