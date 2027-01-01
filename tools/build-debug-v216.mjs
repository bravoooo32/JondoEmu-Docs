import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';
import assert from 'node:assert/strict';

const [repo, audit, out] = process.argv.slice(2).map(p => path.resolve(p));
assert(repo && audit && out, 'Usage: node build-v216.mjs <docs-repo> <V215 audit folder> <overlay-output>');
const ai = path.join(repo, 'public/docs/ai');
const rel = 'public/docs/ai/debug-v216';
const base = 'https://bravoooo32.github.io/JondoEmu-Docs/';
const docsGit = 'https://github.com/bravoooo32/JondoEmu-Docs/blob/main/';
const projectGit = 'https://github.com/Keka-Bron/JondoEmu';
const read = p => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '');
const json = p => JSON.parse(read(p));
const write = (p, body) => {const target = path.join(out, p); fs.mkdirSync(path.dirname(target), {recursive:true}); fs.writeFileSync(target, body.endsWith('\n')? body:body+'\n','utf8');};
const writeJSON = (p, obj) => write(p, JSON.stringify(obj, null, 2));
const manifest = json(path.join(audit, 'semantic-manifest.json'));
const summary = json(path.join(audit, 'audit-summary.json'));
const commit = manifest.sha;
assert.equal(commit, summary.observed_commit); assert.equal(commit, summary.expected_commit);
assert.equal(manifest.profile, 'default'); assert.equal(manifest.configuration, 'Debug');
assert.equal(summary.indexed_projects, 43); assert.equal(summary.compiler_capture_count, 43);
assert.equal(summary.diagnostic_errors, 0); assert.equal(summary.graph_published,false);
assert.equal(summary.runtime_verified,false);
const v212 = json(path.join(ai,'functional-routes-v212.json'));
const v213 = json(path.join(ai,'fast-routes-v213.json'));
assert.equal(v212.commit,commit);assert.equal(v213.commit,commit);
const langs = ['fr','en','es'];
const source = (p,l) => `${projectGit}/blob/${commit}/${p.split('/').map(encodeURIComponent).join('/')}#L${l}`;
const tree = p => `${projectGit}/tree/${commit}/${p.split('/').map(encodeURIComponent).join('/')}`;
const link = (p,l,label) => `[${label || `${p}:${l}`}](${source(p,l)})`;
const doc = p => `${base}${p.replace(/^public\//,'')}`;
const repoDoc = p => `${docsGit}${p}`;
const mdSafe = s => String(s ?? '').replace(/\|/g,'\\|').replace(/\r?\n/g,' ').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\[/g,'\\[').replace(/\]/g,'\\]');
const slug = s => s.toLowerCase().replace(/[^a-z0-9._-]+/g,'-');
const projectByPath = new Map(manifest.projects.map(p=>[p.project,p]));
const asmFor = p=>projectByPath.get(p)?.assembly;
const isTest = p => /(?:\.Tests(?:\/|\.)|\/Tests\/|\.Test(?:\/|\.))/i.test(p);
const byPath = new Map(), byIdentity = new Map(), byAnchor = new Map(), symbols = [];
const symbolKey = (assembly,id) => `${assembly}\x1f${id}`;
const refKey = a => a ? `${a.path}:${a.line}:${a.col}` : '';
const declarationKey = d => `${d.project}\x1f${d.symbol}\x1f${refKey(d.anchor ?? {path:d.path,line:d.line,col:0})}`;
function push(map, key, value){ if(!map.has(key))map.set(key,[]);map.get(key).push(value); }
async function eachLine(file,fn){let n=0; for await(const line of readline.createInterface({input:fs.createReadStream(file,{encoding:'utf8'}),crlfDelay:Infinity})){if(!line.trim())continue; fn(JSON.parse(line),++n);}return n;}
const symbolCount = await eachLine(path.join(audit,'bound-symbols.jsonl'), d=>{
  assert(projectByPath.has(d.project),'Symbol project not in manifest');
  assert(Number.isInteger(d.line)&&d.line>0);
  d.key=declarationKey(d); d.assembly=asmFor(d.project);
  symbols.push(d);push(byPath,d.path,d);push(byIdentity,symbolKey(d.assembly,d.symbol),d);
  if(d.anchor)push(byAnchor,`${d.project}\x1f${refKey(d.anchor)}`,d);
});
assert.equal(symbolCount,manifest.projects.reduce((a,p)=>a+p.declarations,0));
const unique = list => [...new Map((list||[]).map(d=>[d.key,d])).values()];
function atEvidence(p,l){
  const all=(byPath.get(p)||[]).filter(d=>d.line<=l&&d.end>=l&&['Method','Property','Field','Event'].includes(d.kind));
  all.sort((a,b)=>(a.end-a.line)-(b.end-b.line)||a.line-b.line);
  if(!all.length)return null;
  const best=unique(all.filter(d=>d.line===all[0].line&&d.end===all[0].end));
  return best.length===1?best[0]:null;
}
const routes=[];
for(const r of v212.routes){
  const obj=json(path.join(ai,r.json));assert.equal(obj.commit,commit);
  const record=obj.record;
  const evidence=r.kind==='mechanism'?record.steps.flatMap(s=>s.evidence):record.sources;
  routes.push({id:r.id,type:r.kind,title:r.title,aliases:r.keywords,record,evidence,original:r.markdown});
}
for(const r of v213.routes){
  const topic=json(path.join(ai,'impact/topics',r.id+'.json'));assert.equal(topic.commit,commit);
  routes.push({id:r.id,type:'fast',title:topic.title,aliases:Object.fromEntries(langs.map(l=>[l,r.aliases[l].split('|')])),evidence:topic.roots.map(x=>({path:x.path,line:x.line,anchor:x.display})),original:r.cards,topic});
}
assert.equal(new Set(routes.map(r=>r.id)).size,routes.length);
const rootStats=new Map();
for(const r of routes){
  r.matches=r.evidence.map(e=>({e,d:atEvidence(e.path,e.line)}));
  const roots=unique(r.matches.filter(x=>x.d).map(x=>x.d));
  // Keep every mapped declaration. Publish a small route-level index and separate root cards.
  r.roots=roots;
  for(const d of r.roots)if(!rootStats.has(d.key))rootStats.set(d.key,{d,inc:[],out:[],ic:0,oc:0});
}

// For metadata-only references, join assembly + Roslyn documentation ID, never by simple name.
// If declarations are non-unique or have no tracked anchor, leave them unresolved for this join.
function targetOf(e){
  let candidates=unique(byIdentity.get(symbolKey(e.targetAssembly,e.target)));
  if(e.targetAnchor){
    const direct=candidates.filter(d=>refKey(d.anchor)===refKey(e.targetAnchor));
    return {d:direct.length===1?direct[0]:null,confidence:'source'};
  }
  candidates=candidates.filter(d=>d.anchor);
  return {d:candidates.length===1?candidates[0]:null,confidence:candidates.length===1?'assembly-joined':candidates.length?'assembly-ambiguous':'assembly-unmapped'};
}
function callerOf(e){
  if(!e.from||!e.fromAnchor)return null;
  const candidates=unique(byAnchor.get(`${e.project}\x1f${refKey(e.fromAnchor)}`)).filter(d=>d.symbol===e.from);
  return candidates.length===1?candidates[0]:null;
}
const stat={source:0,assembly:0,assemblyJoined:0,assemblyAmbiguous:0,assemblyUnmapped:0};
const relRoles=new Set(['call','construct','override','implements','write','read-write','by-ref']);
const edgeCount=await eachLine(path.join(audit,'edges.jsonl'),e=>{
  const target=targetOf(e);
  if(e.binding==='source')stat.source++;
  if(e.binding==='assembly'){stat.assembly++; if(target.confidence==='assembly-joined')stat.assemblyJoined++;else if(target.confidence==='assembly-ambiguous')stat.assemblyAmbiguous++;else stat.assemblyUnmapped++;}
  if(!relRoles.has(e.role))return;
  const from=callerOf(e);
  const f=from&&rootStats.get(from.key), t=target.d&&rootStats.get(target.d.key);
  if(!f&&!t)return;
  const edge={role:e.role,site:{path:e.path,line:e.line},from:from?{key:from.key,path:from.path,line:from.anchor?.line??from.line,name:from.name,display:from.display,project:from.project,test:isTest(from.project)}:null,
    target:target.d?{key:target.d.key,path:target.d.path,line:target.d.anchor?.line??target.d.line,name:target.d.name,display:target.d.display,project:target.d.project,test:isTest(target.d.project)}:e.targetAnchor?{path:e.targetAnchor.path,line:e.targetAnchor.line,name:e.targetName,display:e.targetDisplay}:null,
    targetDisplay:e.targetDisplay,binding:target.confidence};
  if(f){f.oc++; if(edge.target)f.out.push(edge);}
  if(t){t.ic++;if(edge.from)t.inc.push(edge);}
});
assert.equal(edgeCount,Object.values(manifest.edgeCounts).reduce((a,b)=>a+b,0));
assert.equal(stat.source,manifest.projects.reduce((s,p)=>s+p.sourceEdges,0));
assert.equal(stat.assembly,manifest.projects.reduce((s,p)=>s+p.assemblyEdges,0));
assert.equal(stat.assembly,stat.assemblyJoined+stat.assemblyAmbiguous+stat.assemblyUnmapped);
const unresolved={};const unresolvedCount=await eachLine(path.join(audit,'unresolved-calls.jsonl'),e=>{unresolved[e.expression]=(unresolved[e.expression]||0)+1;});
assert.equal(unresolvedCount,summary.calls.unresolved);

const labels={fr:{purpose:'But',collect:'À recueillir',steps:'Diagnostic / chemin d’exécution',sources:'Preuves du code source',data:'Données et stockage',tests:'Tests candidats (non exécutés)',limits:'Limites / invariants',more:'Guide détaillé existant',graph:'Graphe V215 : appels, appelants et impacts',contract:'Contrat de vérification',intro:'Commence ici; choisis une seule fiche proche du symptôme. Si le besoin est ambigu, demande uniquement les informations manquantes.',fallback:'Si aucune fiche ne correspond',never:'Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.'},en:{purpose:'Purpose',collect:'Collect',steps:'Diagnostic / execution path',sources:'Source evidence',data:'Data and persistence',tests:'Candidate tests (not executed)',limits:'Limits / invariants',more:'Existing detailed guide',graph:'V215 graph: calls, callers and impacts',contract:'Verification contract',intro:'Start here; select one card matching the symptom. If unclear, ask only for missing evidence.',fallback:'If no card matches',never:'Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.'},es:{purpose:'Objetivo',collect:'Recopilar',steps:'Diagnóstico / flujo',sources:'Evidencia del código',data:'Datos y persistencia',tests:'Pruebas candidatas (no ejecutadas)',limits:'Límites / invariantes',more:'Guía detallada existente',graph:'Grafo V215: llamadas, llamadores e impactos',contract:'Contrato de verificación',intro:'Empieza aquí; selecciona una ficha que coincida con el síntoma. Si es ambiguo, pide solo evidencia que falte.',fallback:'Si ninguna ficha coincide',never:'No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.'}};
function compactTest(t){return `- ${link(t.path,t.line)} — ${mdSafe(t.anchor||t.token||'candidate')}`;}
function topEdges(edges,roots,direction){
  const keys=new Set(roots.map(d=>d.key));
  const score=e=>{
    const other=direction==='in'?e.from:e.target;
    return (['call','construct'].includes(e.role)?4:0)+(keys.has(other?.key)?12:0)+(other?.test?2:0)+(e.binding==='source'?1:0);
  };
  const sorted=[...edges].sort((a,b)=>score(b)-score(a)||a.site.path.localeCompare(b.site.path)||a.site.line-b.site.line);
  const seen=new Set(), res=[];
  for(const e of sorted){ const other=direction==='in'?e.from:e.target;if(!other)continue;const k=`${other.path}:${other.line}:${e.role}`;if(seen.has(k))continue;seen.add(k);res.push(e);if(res.length===3)break;}
  return res;
}
const routeIndex=[];
for(const r of routes){
  const graph={route:r.id,commit,profile:manifest.profile,configuration:manifest.configuration,scope:'All unambiguous declarations mapped from existing evidence; direct relationships only; no runtime validation. Counts refer to retained graph roles, not complete invocation coverage.',evidenceMapped:r.matches.filter(x=>x.d).length,evidenceTotal:r.evidence.length,roots:[]};
  let gm=`# V216 static impact — ${r.id}\n\nSource commit: ${commit}. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. \`assembly-joined\` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.\n\n`;
  for(const [idx,root] of r.roots.entries()){
    const s=rootStats.get(root.key), incoming=topEdges(s.inc,r.roots,'in'), outgoing=topEdges(s.out,r.roots,'out');
    const rootId=`${String(idx+1).padStart(2,'0')}-${slug(root.name)||'member'}`;
    graph.roots.push({symbol:root.symbol,assembly:root.assembly,display:root.display,path:root.path,line:root.anchor?.line??root.line,end:root.end,incomingCount:s.ic,outgoingCount:s.oc,card:`${r.id}/${rootId}.md`,incoming,outgoing});
    gm+=`- [${mdSafe(root.display)}](${r.id}/${rootId}.md) — ${root.path.split('/').at(-1)}:${root.anchor?.line??root.line}; ${s.ic} in / ${s.oc} out\n`;
    let detail=`# ${mdSafe(root.name)}\n\nSource: ${link(root.path,root.anchor?.line??root.line)} · commit ${commit}. Declaration span ${root.line}–${root.end}.\n\n${s.ic} incoming / ${s.oc} outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.\n\n`;
    const render=(e,d)=>{const a=d==='in'?e.from:e.target;return `- ${d==='in'?'←':'→'} ${link(a.path,a.line,mdSafe(a.display||a.name))} · ${e.role}, ${e.binding}; [site](${source(e.site.path,e.site.line)})${a.test?' · test-project candidate (not executed)':''}`;};
    detail+=`## Incoming\n${incoming.map(e=>render(e,'in')).join('\n')||'No retained sample.'}\n\n## Outgoing\n${outgoing.map(e=>render(e,'out')).join('\n')||'No retained sample.'}\n\n[Route impact index](../${r.id}.md)\n`;
    write(`${rel}/graph/${r.id}/${rootId}.md`,detail);
  }
  write(`${rel}/graph/${r.id}.md`,gm);writeJSON(`${rel}/graph/${r.id}.json`,graph);
  for(const l of langs){const x=labels[l], card=`${l}/${r.id}.md`;
    let b=`# ${r.title[l] || r.id}\n\n**${r.id} · V216 · ${commit.slice(0,8)}** — static documentation; default / Debug / Linux.\n\n`;
    if(r.type==='mechanism'){
      const rec=r.record;b+=`## ${x.purpose}\n${rec.summary[l]}\n\n## ${x.steps}\n`;
      for(const [i,s] of rec.steps.entries()){b+=`${i+1}. ${s.text[l]}\n   ${s.evidence.map(e=>link(e.path,e.line,`${e.path.split('/').at(-1)}:${e.line}`)).join(' · ')}\n`;}
      b+=`\n## ${x.data}\n${[...(rec.tables||[]),...(rec.data||[]),...(rec.messages||[])].map(s=>`\`${s}\``).join(', ')}\n\n## ${x.tests}\n${(rec.tests||[]).map(compactTest).join('\n')}\n\n## ${x.limits}\n${rec.risks?.[l]||''}\n${rec.limitations?.[l]||''}\n`;
    }else if(r.type==='diagnostic'){
      const rec=r.record,t=rec.texts[l];b+=`## ${x.purpose}\n${t.summary}\n\n## ${x.collect}\n${t.collect.map(s=>'- '+s).join('\n')}\n\n## ${x.steps}\n${t.steps.map((s,i)=>`${i+1}. ${s}`).join('\n')}\n\n## ${x.sources}\n${rec.sources.map(e=>`- ${link(e.path,e.line)} — ${mdSafe(e.token||e.anchor)}`).join('\n')}\n\n## ${x.data}\n${(rec.tables||[]).map(s=>`\`${s}\``).join(', ')||'—'}\n${(rec.queries||[]).map(s=>`- \`${s}\` (read-only query candidate; verify local schema)`).join('\n')}\n\n## ${x.tests}\n${(rec.tests||[]).map(compactTest).join('\n')}\n\n## ${x.limits}\n${(t.invariants||[]).map(s=>'- '+s).join('\n')}\n${t.known||''}\n`;
    }else{
      // Reuse reviewed fast card as source material, normalize its relative links into this new location.
      let raw=read(path.join(ai,r.original[l])).replace(/^# [^\n]+\r?\n/,'');
      raw=raw.replace(/\[([^\]]+)\]\((\.\.?\/[^)]+)\)/g,(_,label,url)=>`[${label}](${doc('public/docs/ai/'+path.posix.normalize(path.posix.dirname(r.original[l])+'/'+url))})`);
      raw=raw.replace(/^- ([^\r\n]+?\.cs):(\d+)\s+-/gm,(_,p,line)=>`- ${link(p,Number(line))} —`);
      b+=raw+'\n';
    }
    b+=`\n## ${x.graph}\n[${x.graph}](../graph/${r.id}.md) · [JSON](../graph/${r.id}.json). ${graph.roots.length} selected roots, ${graph.evidenceMapped}/${graph.evidenceTotal} evidence positions mapped to a containing declaration. No runtime tests.\n\n[${x.more}](${doc('public/docs/ai/'+r.original[l])}) · [GitHub fallback](${repoDoc('public/docs/ai/'+r.original[l])}).\n\n## ${x.contract}\n${x.never}\n`;
    write(`${rel}/${card}`,b);
  }
  routeIndex.push({id:r.id,kind:r.type,title:r.title,keywords:r.aliases,cards:Object.fromEntries(langs.map(l=>[l,`${l}/${r.id}.md`])),graph:`graph/${r.id}.md`,graphJson:`graph/${r.id}.json`,evidenceMapped:graph.evidenceMapped,evidenceTotal:graph.evidenceTotal,roots:graph.roots.length});
}
writeJSON(`${rel}/routes.json`,{version:'V216',commit,profile:manifest.profile,routes:routeIndex});

// Lightweight fallback when the curated routes do not cover a problem: project/directory map
// plus directly browsable exact method-name lookup. Exclude test projects in name lookup to reduce noise,
// but keep their source directories in the project map. No hash computation required by a chat model.
const uniqueSymbols=unique(symbols), projectMap=[];
for(const p of manifest.projects){
  const projectSymbols=uniqueSymbols.filter(d=>d.project===p.project);
  const dirs=new Map();for(const d of projectSymbols)push(dirs,path.posix.dirname(d.path),d.path);
  const file=slug(p.project)+'.md';
  let page=`# ${p.assembly}\n\n${p.project} · ${p.files} tracked compiler source files · ${p.declarations} declaration occurrences · [project tree](${tree(path.posix.dirname(p.project))})\n\nDirectories with indexed declarations. The graph covers default/Debug/Linux, not execution.\n\n`;
  for(const [dir,files] of [...dirs].sort((a,b)=>a[0].localeCompare(b[0])))page+=`- [${dir}](${tree(dir)}) — ${new Set(files).size} files with declarations\n`;
  write(`${rel}/projects/${file}`,page);projectMap.push({file,project:p.project,assembly:p.assembly,files:p.files});
}
let pindex=`# Project fallback — V216\n\nNo matching topic? Choose a project, then a directory. Read only the relevant source files at commit ${commit}. Tests are separate and were not executed.\n\n`;
for(const p of projectMap)pindex+=`- [${p.assembly}](projects/${p.file}) — ${p.files} files\n`;
pindex+='\nExcluded client mods (not indexed):\n'+summary.excluded.map(x=>`- ${x.project} — ${x.reason}`).join('\n');
write(`${rel}/projects.md`,pindex);
const methodMap=new Map();
const prefix = n=>{const x=n.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/^[^a-z0-9]+/,'');return /^[a-z0-9]/.test(x)?x.slice(0,2).replace(/[^a-z0-9]/g,'_'):'other';};
for(const d of uniqueSymbols){if(d.kind!=='Method'||isTest(d.project)||!d.anchor||!d.symbol.startsWith('M:')||d.name.startsWith('.')||/^(get_|set_|add_|remove_)/.test(d.name))continue;push(methodMap,prefix(d.name),d);}
let sindex=`# Exact method-name lookup — V216\n\nWhen a symptom is not covered but you know a method name, choose its first letter, then its first two letters (lowercase; omit punctuation), then the alphabetic range. The index covers indexed non-test projects; overloads remain separate. Verify exact source and name.\n\n`;
const letterMaps=new Map();
let count=0;
for(const [pre,arr] of [...methodMap].sort((a,b)=>a[0].localeCompare(b[0]))){
  arr.sort((a,b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase())||a.path.localeCompare(b.path)||a.line-b.line);
  const pages=[];for(let i=0;i<arr.length;i+=40){const part=arr.slice(i,i+40);const f=`${pre}-${i/40+1}.md`;const list=part.map(d=>`- \`${mdSafe(d.name)}\` — ${link(d.path,d.anchor.line,mdSafe(d.display))}`).join('\n');write(`${rel}/symbols/${f}`,`# ${pre} · ${part[0].name} – ${part.at(-1).name}\n\n${list}\n`);pages.push({f,start:part[0].name,end:part.at(-1).name,count:part.length});count+=part.length;}
  const letter=pre==='other'?'other':pre[0];push(letterMaps,letter,`- **${pre}** (${arr.length}) — ${pages.map(p=>`[${mdSafe(p.start)}–${mdSafe(p.end)}](${p.f})`).join(' · ')}\n`);
}
for(const [letter,lines] of letterMaps){write(`${rel}/symbols/letter-${letter}.md`,`# Method names starting with ${letter}\n\n${lines.join('')}`);sindex+=`- [${letter.toUpperCase()}](symbols/letter-${letter}.md)\n`;}
write(`${rel}/symbols.md`,sindex);
for(const l of langs){const x=labels[l];let b=`# JondoEmu V216 — ${l.toUpperCase()}\n\n${x.intro}\n\nCommit: ${commit} · [upstream](${projectGit}/tree/${commit}) · [audit status](status.md)\n\n`;
  for(const kind of ['diagnostic','mechanism','fast']){b+=`## ${kind}\n\n`;for(const r of routes.filter(r=>r.type===kind)){b+=`- [${r.title[l]}](${l}/${r.id}.md) — ${r.aliases[l].join(', ')}\n`; }b+='\n';}
  b+=`## ${x.fallback}\n- [Projects / directories](projects.md)\n- [Exact method name](symbols.md)\n- [V214 impact fallback](${doc('public/docs/ai/impact/README.md')})\n- [Machine-readable route index](routes.json)\n\n${x.never}\n`;
  write(`${rel}/index-${l}.md`,b);
}
const sizes={};const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);const generated=walk(path.join(out,rel));
for(const p of generated){const ext=path.extname(p);sizes[ext]=(sizes[ext]||0)+fs.statSync(p).size;}
const stats={version:'V216',sourceCommit:commit,profile:manifest.profile,configuration:manifest.configuration,projects:manifest.projects.length,excluded:summary.excluded,sourceFileOccurrences:manifest.projects.reduce((n,p)=>n+p.files,0),declarationOccurrences:symbolCount,graphOccurrences:edgeCount,joinStats:stat,unresolvedBreakdown:unresolved,routeCount:routes.length,localizedCards:routes.length*langs.length,graphCards:routes.length,rootCards:routes.reduce((n,r)=>n+r.roots.length,0),methodLookupEntries:count,generatedFilesBeforeStatus:generated.length,generatedBytes: sizes,unexecutedTests:true,sourceDocsVersion:'V212/V213; original claims retained, not newly verified for execution'};
writeJSON(`${rel}/status.json`,stats);
write(`${rel}/status.md`,`# V216 audit and scope\n\nCommit: ${commit}; default/Debug/Linux. Roslyn V215 Pass 2.\n\n- 43/43 eligible projects indexed; 7 client mods excluded.\n- ${symbolCount.toLocaleString('en-US')} declaration occurrences; ${edgeCount.toLocaleString('en-US')} exported graph occurrences.\n- ${stat.assemblyJoined.toLocaleString('en-US')} / ${stat.assembly.toLocaleString('en-US')} assembly-bound occurrences uniquely joined using assembly and documentation ID; ${stat.assemblyAmbiguous} ambiguous, ${stat.assemblyUnmapped} unmapped. This is a static join, not runtime equivalence.\n- ${summary.calls.resolved} resolved, ${summary.calls.unresolved} reported unresolved; ${unresolved.nameof} are nameof expressions; generic or dynamic remaining cases are classified separately in status.json.\n- 0 reconstruction errors; 18 reconstruction warnings. 8/11 build attempts succeeded; three test project builds failed due to missing client DLL copies. No tests were run.\n- ${routes.length} topic routes, ${stats.localizedCards} language-specific compact cards, ${stats.rootCards} individual impact-root cards, ${count} non-test method lookup entries. Existing descriptions come from V212/V213; their claims were not re-executed.\n- Graph index covers unambiguous evidence mappings; each root card selects up to 3 distinct peers each way and does not prove absence of additional dependencies.\n\nSee [machine status](status.json) for exact coverage and excluded projects. No claimed token savings until paired benchmarks.\n`);

const entry=`# JondoEmu Docs — V216 AI-first debugging\nIndependent community documentation. Audited source: ${commit} (default / Debug / Linux).\nSource: ${projectGit}/tree/${commit}\n\n1. Choose ONE route index (match the user's language): [FR](${doc(rel+'/index-fr.md')}) | [EN](${doc(rel+'/index-en.md')}) | [ES](${doc(rel+'/index-es.md')}). GitHub fallback: [FR](${repoDoc(rel+'/index-fr.md')}) | [EN](${repoDoc(rel+'/index-en.md')}) | [ES](${repoDoc(rel+'/index-es.md')}).\n2. Open one matching card. For changes, read its bounded V215 graph card only if needed. If no match: [project map](${doc(rel+'/projects.md')}) or [exact method names](${doc(rel+'/symbols.md')}).\n3. Open the pinned source links and inspect only relevant functions and configuration/data. If the user's commit differs, compare actual current source; do not apply stale line numbers blindly. Ask for the minimal reproducible symptom, client version and logs if needed.\n4. Identify cause vs hypotheses, propose a minimal fix and targeted regression test with exact file+method references. Never claim builds/tests executed unless actually run.\n5. Static edges are not execution traces. Do not fetch whole raw audit exports. [Coverage and limits](${doc(rel+'/status.md')}).\n\nIf Pages access fails, use the same paths in ${docsGit}public/docs/ai/debug-v216/. No login, API or MCP required for these static cards; browsing/file access is still required.\n`;
write('public/llms.txt',entry);
write('public/docs/ai/llms.txt',`# V216\n\nUse the [main AI entry](${base}llms.txt) or [GitHub entry](${docsGit}public/llms.txt).\n`);
const prompt=`Utilise JondoEmu-Docs comme point d'entrée : ${base}llms.txt (ou ${docsGit}public/llms.txt). Le code source est ${projectGit}. Lis un seul index puis une fiche adaptée. Vérifie le code du commit exact de mon serveur, les données, les dépendances et les tests avant de proposer un correctif minimal. Distingue faits, hypothèses et tests non exécutés. N'invente ni méthodes ni résultats. Si tu ne peux pas accéder aux liens, dis-le et demande seulement les fichiers nécessaires.\n\nMon problème : [décrire ici]`;
write('AGENTS.md',`# JondoEmu-Docs — AI entry\n\nThis repository documents the upstream emulator. Do not confuse docs repository files with emulator source.\n\nFor debugging, read [public/llms.txt](public/llms.txt), select the route, verify upstream source at the documented SHA, request minimal missing evidence, propose smallest safe fix and targeted test. Use [project fallback](${rel}/projects.md) or [exact symbol names](${rel}/symbols.md) for unknown topics. No runtime guarantee. Do not claim test or build execution from a static audit.\n\n## Copyable French prompt\n\n${prompt}\n`);
const oldReadme=read(path.join(repo,'README.md'));
const head=`\n## Déboguer JondoEmu avec DeepSeek, ChatGPT ou une autre IA (V216)\n\n**Commencer ici :** [AI entry point](public/llms.txt) · [FR](public/docs/ai/debug-v216/index-fr.md) · [EN](public/docs/ai/debug-v216/index-en.md) · [ES](public/docs/ai/debug-v216/index-es.md).\n\nDonnez à l'IA ce dépôt et le dépôt amont. Utilisez l'accès aux liens si le modèle le permet. Exemple de prompt :\n\n\`\`\`text\n${prompt}\n\`\`\`\n\nV216 réutilise les fiches V212/V213 et échantillonne les relations V215 Pass 2 (43/43 projets éligibles, aucune erreur de reconstruction). Voir [couverture et limites](public/docs/ai/debug-v216/status.md). Les fiches historiques restent disponibles; les tests n'ont pas été exécutés et les économies n'ont pas encore été mesurées.\n\n## Historique (V214 et antérieur)\n`;
const cleanReadme=oldReadme.replace(/\n## Déboguer JondoEmu avec DeepSeek[\s\S]*?\n## Historique \(V214 et antérieur\)\r?\n/,'\n');
write('README.md',cleanReadme.replace(/^# [^\r\n]+[\r\n]+/,m=>m+head));
const escHtml=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let guide=read(path.join(repo,'public/docs/how-to-use-ai.html'));
guide=guide.replace(/(<pre id="quick" tabindex="0">)[\s\S]*?(<\/pre>)/,(_,a,b)=>a+escHtml(prompt)+b)
  .replace('Use one V213 fast index and one matching diagnostic card first; fall back to the full functional index only when necessary.','Use one V216 language index and one matching diagnostic card first; if no topic matches, use the project map or exact method-name lookup.')
  .replace('use the optional V214 impact graph to inspect callers, callee relationships and candidate tests.','use the optional V216 route impact index and open only the individual method card needed to inspect callers, callees and candidate tests.')
  .replace('Your assistant needs access to the documentation and repository, either online or through local files.','DeepSeek, ChatGPT and other assistants need access to the documentation and repository, either online or through local files. If a link is inaccessible, use the GitHub fallback or give the assistant only a matching card.')
  .replace('Independent community documentation · V214','Independent community documentation · V216');
if(!guide.includes('href="ai/debug-v216/index-fr.md"'))guide=guide.replace('<p class="resources">','<p class="resources"><a href="ai/debug-v216/index-fr.md">V216 diagnostics FR</a><a href="ai/debug-v216/index-en.md">V216 diagnostics EN</a><a href="ai/debug-v216/index-es.md">V216 diagnósticos ES</a><a href="https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/llms.txt">GitHub fallback</a>');
write('public/docs/how-to-use-ai.html',guide);
write(`${rel}/benchmark.md`,`# Benchmark DeepSeek / AI assistants — V216 (not yet executed)\n\nGoal: measure the real value of the documentation, not index accuracy alone. In separate fresh chats, same model, tools, source SHA (\`${commit}\`), final user question and time budget, compare A = upstream only, B = upstream + V216 entry; optionally C = V214 archive. Enable source browsing in both. If the assistant cannot open URLs, mark access failure instead of scoring invented answers. Repeat three times per task if possible.\n\n| Scenario | Expected relevant route(s) | Critical source evidence / check |\n|---|---|---|\n| Des monstres hors zone apparaissent à Astrub après victoire. | diag-monster-spawn / flow-monster-spawn | GetSpawnableMonsterIds, RespawnOneGroup, MapMobs, MonsterVetoTests |\n| Un PNJ de quête est absent pour un seul personnage. | diag-npc-visibility | Npcs.VisibleNow, NpcSpawns, quest visibility tests |\n| Un drop annoncé dans le bestiaire semble ne jamais tomber. | diag-loot / loot / flow-fight-rewards | RollLoot, DropPercentForGrade, ProspectingLootTests |\n| Je lance un sort et les dégâts sont différents du résultat attendu. | diag-spell / spell-cast | CastAsync, SpellEffects, EffectEngine, SpellDamageOrderTests |\n| Un joueur n'apparaît pas chez les autres après changement de carte. | diag-player-presence / player-presence | exact path and method evidence from card, distinction server/client |\n| Un équipement ne peut pas être placé dans son emplacement. | equipment / flow-equipment | exact item/equip path and targeted test candidates |\n| La fin du combat ne fait pas apparaître la fenêtre des récompenses. | diag-fight-end / fight-end | server reward and end-of-fight path; do not assume client problem |\n| Un message échoue uniquement en 3.8.2.5. | diag-protocol | exact version/commit and wire mapping; don't mix profile data |\n\nRecord input and output tokens if actually available (including tool-returned text; record cache separately), wall time, source paths consulted, route selected, correctness of file+symbol+line at the pinned commit, whether the proposed fix passes targeted tests, hallucinated references, caveats. Do not equate copied bytes or character count with tokens. If token telemetry is not offered by the interface, report that limitation and measure retrieval size, not actual tokens.\n\nScoring per scenario (0–10): correct mechanism 0–2, exact source evidence 0–2, cause/hypotheses separation 0–2, accurate fix or diagnostic next step 0–2, test plan + execution honesty 0–2. Compare median paired token and time savings only with equal or improved quality.\n\nThis plan has not run on DeepSeek. The V216 local validation checks data structure and static links, not model behavior.\n`);
const generator=read(new URL(import.meta.url));write('tools/build-debug-v216.mjs',generator);
write('V216-INSTALL.md',`# V216 — AI-first debug overlay\n\n1. Extract this ZIP at the root of your existing JondoEmu-Docs clone (base commit of docs: 61f3c89155e61df85f74f16224561aecca4c6991). Replace only files included. Do not delete the existing public/docs tree.\n2. Launch GitHub Desktop, inspect changes, commit and push. The existing Pages workflow publishes public/.\n3. Open ${base}llms.txt and verify it says V216, then try the prompt from README. In a web-enabled chat, ask about an actual bug; the model should open one route and source evidence. If it cannot browse, supply just the relevant compact card or code files.\n\nGenerated from the uploaded V215 pass 2 audit and existing V212/V213 documentation. To regenerate (Node.js 22+): \`node tools/build-debug-v216.mjs <docs-repo> <audit-folder> <empty-overlay-path>\`. Use a separate output directory. No raw 500 MB export inside this overlay. No upstream code changes.\n\nScope: ${routes.length} routes (13 V212 + 10 V213), 3 languages, ${count} non-test method records. The graph is a bounded static index; V215 tests not executed.\n`);
// Check every relative link in generated markdown which points into this overlay; existing files
// are resolved against the original repo, including all V212/V213 paths.
const failures=[];for(const p of walk(out).filter(p=>p.endsWith('.md')||p.endsWith('.txt'))){const content=read(p);for(const m of content.matchAll(/\]\(([^)]+)\)/g)){const link=m[1];if(/^(?:https?:|#|mailto:)/.test(link))continue;const bare=link.split('#')[0];if(!bare)continue;const target=path.resolve(path.dirname(p),bare);if(!fs.existsSync(target)){const original=path.resolve(repo,path.relative(out,target));if(!fs.existsSync(original))failures.push({file:path.relative(out,p),link});}}}
assert.deepEqual(failures,[],'Broken local links: '+JSON.stringify(failures.slice(0,10)));
console.log(JSON.stringify({stats,validation:{relativeLinks:'pass',edgeCount:'pass',declarationCount:'pass',commitMatch:'pass'},output:out},null,2));
