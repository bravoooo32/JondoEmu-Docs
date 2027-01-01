"""Read-only MSBuild evaluation; no targets, build, source generators, analyzers or tests run.
Combine evaluated compile items and project.assets.json compile references with existing generated source files.
This is explicitly a reconstructed compilation, not a byte-for-byte reproduction of csc arguments.
"""
import json,pathlib,subprocess,sys,concurrent.futures,os,re
root=pathlib.Path(sys.argv[1]).resolve();out=pathlib.Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
sdk=pathlib.Path(os.environ['DOTNET_ROOT'])
tracked=subprocess.check_output(['git','-C',str(root),'ls-files'],text=True).splitlines()
projects=[p for p in tracked if p.endswith('.csproj') and (root/p).parent.joinpath('obj/project.assets.json').exists()]
def evaluate(path):
 p=root/path; d=p.parent
 cmd=['dotnet','msbuild',str(p),'-nologo','-m:1','-getProperty:DefineConstants,AssemblyName,TargetFramework,ImplicitUsings,Nullable,LangVersion,AllowUnsafeBlocks,OutputType,RuntimeIdentifier,RootNamespace','-getItem:Compile,ProjectReference,PackageReference']
 r=subprocess.run(cmd,cwd=root,capture_output=True,text=True,timeout=45)
 if r.returncode:raise ValueError((r.stdout+r.stderr)[-1000:])
 j=json.loads(r.stdout[r.stdout.index('{'):]);props=j['Properties'];target=props['TargetFramework']
 if target!='net10.0':raise ValueError('unsupported TFM '+target)
 args=[]; defines=[*re.split('[;,]',props['DefineConstants']),'NET','NET10_0','NETCOREAPP']+['NET'+str(i)+'_0_OR_GREATER' for i in range(5,11)]+['NETCOREAPP'+x+'_OR_GREATER' for x in ('1_0','1_1','2_0','2_1','2_2','3_0','3_1')]
 args+=['/define:'+';'.join(sorted(set(x for x in defines if x))),'/langversion:'+ (props['LangVersion'] or '14.0'),'/nullable:'+ (props['Nullable'] or 'disable'),'/unsafe+' if props['AllowUnsafeBlocks']=='true' else '/unsafe-','/target:'+{'Exe':'exe','WinExe':'winexe','Library':'library'}.get(props['OutputType'],'library'),'/nostdlib+']
 pack=sorted((sdk/'packs/Microsoft.NETCore.App.Ref').glob('10.0.*'))[-1]
 references={str(f) for f in (pack/'ref/net10.0').glob('*.dll')}
 refs=[]; assets=json.load((d/'obj/project.assets.json').open())
 tgt=assets['targets'].get(target+'/'+props['RuntimeIdentifier'],assets['targets'].get(target,{}))
 for name,item in tgt.items():
  lib=assets['libraries'].get(name,{})
  if item.get('type')=='project':
   project=(d/lib.get('path','')).resolve()
   if project.is_relative_to(root):refs.append(str(project.relative_to(root)))
  elif item.get('type')=='package':
   for cmp in item.get('compile',{}):
    if not cmp.endswith('.dll'):continue
    for folder in assets['packageFolders']:
     f=pathlib.Path(folder)/lib.get('path','')/cmp
     if f.exists():references.add(str(f));break
 # Honor explicitly resolved project references even if project.assets.json omitted compile binding.
 for pr in j['Items'].get('ProjectReference',[]):
  if pr.get('ReferenceOutputAssembly','true').lower()=='false':continue
  pp=pathlib.Path(pr['FullPath'])
  if pp.is_relative_to(root):refs.append(str(pp.relative_to(root)))
 files=set()
 for x in j['Items'].get('Compile',[]):
  f=pathlib.Path(x['FullPath'])
  if f.exists():files.add(str(f))
 # Include only already generated C# under this project's Debug target; do not generate or run analyzers.
 for f in (d/'obj/Debug/net10.0').rglob('*.cs'):
  if f.is_file():files.add(str(f))
 args+=['/reference:'+x for x in sorted(references)]
 args+=sorted(files)
 return {'project':path,'assembly':props['AssemblyName'],'framework':target,'args':args,'sourceProjects':sorted(set(refs)),'method':'evaluated-compile-items-and-restored-compile-assets','implicitUsings':props.get('ImplicitUsings'),'rootNamespace':props.get('RootNamespace')}
results=[];failed=[]
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
 fs={pool.submit(evaluate,p):p for p in projects}
 for f in concurrent.futures.as_completed(fs):
  p=fs[f]
  try:r=f.result();results.append(r);print('EVAL',p,len(r['args']),flush=True)
  except Exception as e:failed.append({'project':p,'error':str(e)[-1500:]});print('FAIL',p,str(e)[-250:],flush=True)
  (out/'compiler-inputs.json').write_text(json.dumps({'profile':'default','commit':subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip(),'projects':results,'failed':failed,'method':'read-only MSBuild evaluation + restored compile assets; SDK reference pack + existing generated C#; no build targets or generator rerun'},ensure_ascii=False))
print(len(results),'evaluated;',len(failed),'failed')
