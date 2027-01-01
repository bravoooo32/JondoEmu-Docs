import json, pathlib, subprocess, sys
root=pathlib.Path(sys.argv[1]).resolve(); out=pathlib.Path(sys.argv[2]).resolve(); out.mkdir(exist_ok=True)
projects=[p for p in subprocess.check_output(['git','-C',str(root),'ls-files'],text=True).splitlines() if p.endswith('.csproj')]
results=[]
for i,p in enumerate(projects):
    log=out/f'restore-{i:03}.log'
    try:
        with log.open('w') as f:
            r=subprocess.run(['dotnet','restore',p,'-p:EnableWindowsTargeting=true','--verbosity','quiet'],cwd=root,stdout=f,stderr=subprocess.STDOUT,timeout=90)
        status=r.returncode
    except subprocess.TimeoutExpired: status='timeout'
    results.append({'project':p,'status':status,'log':log.name})
    (out/'restore-results.json').write_text(json.dumps(results,indent=2))
    print(p,status,flush=True)
