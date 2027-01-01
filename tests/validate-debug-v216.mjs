import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(process.argv[2]||'.');
const base=path.resolve(process.argv[3]||root);
const folder=path.join(root,'public/docs/ai/debug-v216');
const text=p=>fs.readFileSync(p,'utf8');
const json=p=>JSON.parse(text(p));
const exists=p=>fs.existsSync(p)||fs.existsSync(path.resolve(base,path.relative(root,p)));
const files=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(x=>x.isDirectory()?files(path.join(p,x.name)):[path.join(p,x.name)]);
const routes=json(path.join(folder,'routes.json'));
const status=json(path.join(folder,'status.json'));
const sha='41ae9815d52d44d9ccd346810010acb5da96aea5';
assert.equal(routes.commit,sha);assert.equal(status.sourceCommit,sha);
assert.equal(routes.routes.length,23);assert.equal(status.localizedCards,69);
assert.equal(status.graphOccurrences,721974);assert.equal(status.declarationOccurrences,97149);
assert.equal(status.joinStats.assembly,327512);
assert.equal(status.joinStats.assemblyJoined+status.joinStats.assemblyAmbiguous+status.joinStats.assemblyUnmapped,327512);
assert.equal(status.unresolvedBreakdown.nameof,487);
assert.equal(status.projects,43);assert.equal(status.excluded.length,7);assert.equal(status.unexecutedTests,true);
let roots=0, cards=0;
for(const r of routes.routes){
  for(const lang of ['fr','en','es']){const f=path.join(folder,r.cards[lang]);assert(fs.existsSync(f));const body=text(f);assert(body.includes('41ae9815'));assert(body.includes('../graph/'+r.id+'.md'));assert(body.includes('No runtime tests'));cards++;}
  const graph=json(path.join(folder,r.graphJson));assert.equal(graph.commit,sha);assert.equal(graph.route,r.id);assert.equal(graph.roots.length,r.roots);
  for(const s of graph.roots){assert(s.line>0&&s.end>=s.line);assert(s.incoming.length<=3);assert(s.outgoing.length<=3);assert(fs.existsSync(path.join(folder,'graph',s.card)));roots++;}
}
assert.equal(roots,status.rootCards);assert.equal(cards,69);
const spawn=json(path.join(folder,'graph/diag-monster-spawn.json'));
for(const method of ['GetSpawnableMonsterIds','RespawnOneGroup','GenerateDynamicMobsForMap','GetMobsForMap','PopulateMapMobs'])assert(spawn.roots.some(r=>r.display.includes('.'+method+'(')),method);
const spawnCard=text(path.join(folder,'fr/diag-monster-spawn.md'));
for(const s of ['Astrub','MapSubareas','MapMobs','MonsterVetoTests','GetSpawnableMonsterIds','RespawnOneGroup'])assert(spawnCard.includes(s),s);
const candidates=files(path.join(folder,'symbols')).filter(p=>path.basename(p).startsWith('ge-'));
assert(candidates.some(p=>text(p).includes('`GetSpawnableMonsterIds`')));
assert(text(path.join(root,'README.md')).includes('public/llms.txt'));
assert(text(path.join(root,'public/llms.txt')).includes('V216'));
assert(text(path.join(root,'public/docs/how-to-use-ai.html')).includes('ai/debug-v216/index-fr.md'));
const bad=[];let checked=0;
const docsWeb='https://bravoooo32.github.io/JondoEmu-Docs/';
const docsGit='https://github.com/bravoooo32/JondoEmu-Docs/blob/main/';
for(const f of files(root).filter(p=>/\.(md|txt)$/.test(p))){
  for(const m of text(f).matchAll(/\]\(([^)]+)\)/g)){
    let url=m[1];let target;
    if(url.startsWith(docsWeb))target=path.join(root,'public',url.slice(docsWeb.length).split('#')[0]);
    else if(url.startsWith(docsGit))target=path.join(root,url.slice(docsGit.length).split('#')[0]);
    else if(!/^(?:https?:|#|mailto:)/.test(url))target=path.resolve(path.dirname(f),url.split('#')[0]);
    if(target){checked++;if(!exists(target)){bad.push({file:path.relative(root,f),url});}}
  }
}
assert.deepEqual(bad,[],'Broken documentation paths: '+JSON.stringify(bad.slice(0,20)));
const bounds={maxLocalizedCardBytes:Math.max(...routes.routes.flatMap(r=>Object.values(r.cards).map(p=>fs.statSync(path.join(folder,p)).size))),maxGraphRootCardBytes:Math.max(...routes.routes.flatMap(r=>json(path.join(folder,r.graphJson)).roots.map(s=>fs.statSync(path.join(folder,'graph',s.card)).size))),symbolIndexBytes:fs.statSync(path.join(folder,'symbols.md')).size};
assert(bounds.maxLocalizedCardBytes<16000);assert(bounds.maxGraphRootCardBytes<10000);assert(bounds.symbolIndexBytes<2500);
console.log(JSON.stringify({status:'PASS',routes:23,localizedCards:cards,individualImpactCards:roots,documentationLinksChecked:checked,bounds,spawnScenario:'static route, evidence and method lookup verified; no runtime or DeepSeek test'},null,2));
