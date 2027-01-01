import json,pathlib,sys
p=pathlib.Path(sys.argv[1]);p.mkdir(exist_ok=True)
def read(n,default):
    f=p/n
    return json.loads(f.read_text()) if f.exists() else default
m=read('semantic-manifest.json',{}); r=read('restore-results.json',[]); c=read('compiler-inputs.json',{}); ps=m.get('projects',[])
a=sum(x.get('resolvedCalls',0) for x in ps); b=sum(x.get('unresolvedCalls',0) for x in ps)
report={'commit':m.get('sha'),'historical_errors':1021,'historical_projects':29,'new_errors':sum(x['diagnosticErrors'] for x in ps) if ps else None,'projects_indexed':len(ps),'projects_discovered':len(r),'restore_failures':[x['project'] for x in r if x['status']!=0],'evaluation_failures':c.get('failed',[]),'not_indexed':sorted(set(x['project'] for x in r)-set(x['project'] for x in ps)),'call_resolution_rate':a/(a+b) if a+b else None,'projects':ps,'warning':'Reconstructed static analysis only. Error totals are not directly comparable unless project coverage and compilation profiles match.'}
(p/'audit-summary.json').write_text(json.dumps(report,indent=2)); print(json.dumps({k:v for k,v in report.items() if k!='projects'},indent=2))
