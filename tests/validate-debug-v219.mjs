import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const [upstream,base,overlay]=process.argv.slice(2).map(p=>path.resolve(p));
const rel='public/docs/ai/debug-v219', oldRel='public/docs/ai/debug-v216', sha='41ae9815d52d44d9ccd346810010acb5da96aea5';
const file=(p,root=overlay)=>fs.readFileSync(path.resolve(root,p),'utf8').replace(/^\uFEFF/,'');
const exists=p=>fs.existsSync(path.resolve(overlay,p))||fs.existsSync(path.resolve(base,p));
const index=JSON.parse(file(rel+'/routes.json')), historical=JSON.parse(file(oldRel+'/routes.json',base)), card=JSON.parse(file(rel+'/cards/diag-guild-contribution.json')), guards=JSON.parse(file(rel+'/silent-rejects.json'));
assert.equal(index.commit,sha);assert.equal(card.commit,sha);assert.equal(guards.commit,sha);assert.equal(index.routes.length,24);assert.equal(guards.guards.length,5);
const route=index.routes[0];assert.equal(route.id,'diag-guild-contribution');
for(const [i,r] of historical.routes.entries()){
 const now=index.routes[i+1];assert.equal(now.id,r.id);assert.deepEqual(now.keywords,r.keywords);
 for(const l of ['fr','en','es'])assert.equal(path.posix.normalize(rel+'/'+now.cards[l]),oldRel+'/'+r.cards[l]);
}
let checks=0;
for(const a of Object.values(card.refs).concat(guards.guards.map(g=>g.location))){
 const lines=file(a.path,upstream).split(/\r?\n/);assert(lines[a.line-1]?.includes(a.source),JSON.stringify(a));assert(a.url.endsWith('#L'+a.line));checks++;
}
for(const g of guards.guards)assert(/if \(.+\) return;/.test(g.location.source));
for(const r of index.routes){for(const l of ['fr','en','es'])assert(exists(path.posix.normalize(rel+'/'+r.cards[l])),r.id+' '+l);
 for(const x of ['graph','graphJson','cardJson','silentRejects'])if(r[x])assert(exists(path.posix.normalize(rel+'/'+r[x])),r.id+' '+x);}
const walk=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);
let links=0;
for(const p of walk(path.join(overlay,rel)).filter(x=>x.endsWith('.md'))){
 const name=path.relative(overlay,p).replaceAll('\\','/');
 for(const m of file(name).matchAll(/\]\(([^)]+)\)/g)){
  const target=m[1].split('#')[0];if(!target||/^https?:/.test(target))continue;
  const relTarget=path.posix.normalize(path.posix.dirname(name)+'/'+target);assert(exists(relTarget),name+' -> '+relTarget);links++;
 }
}
const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const matches=(q,r)=>Object.values(r.keywords).flat().filter(k=>(' '+normalize(q)+' ').includes(' '+normalize(k)+' '));
function choose(q){
 const special=matches(q,route).filter(k=>!/^(valider sans effet|confirm does nothing|confirmar no hace nada|max ne fonctionne pas)$/.test(k)); // generic symptom alone is not enough
 if(special.length)return route.id;
 const candidates=index.routes.slice(1).map(r=>({id:r.id,score:Math.max(0,...matches(q,r).map(k=>normalize(k).length))})).sort((a,b)=>b.score-a.score);
 return candidates[0].score>0?candidates[0].id:null;
}
const fixtures=[
 ['we cant participate with the max for kamas guilde','diag-guild-contribution'],
 ['Dofus 3.6: contribution de kamas de guilde MAX ne fonctionne pas','diag-guild-contribution'],
 ['Guild donation, max contribution confirmation does nothing','diag-guild-contribution'],
 ['Aportación de gremio: confirmar no hace nada','diag-guild-contribution'],
 ['GuildContributionRequest ContributionCount','diag-guild-contribution'],
 ['missing_mapping protocole 3.8','diag-protocol'],
 ['PNJ absent invisible','diag-npc-visibility'],
 ['taux de drop objet ne tombe pas','diag-loot'],
 ['an unknown topic xyz','null']
];
const tested=fixtures.map(([query,expected])=>{const actual=choose(query);assert.equal(String(actual),expected,query);return{query,expected,actual};});
const bytes={};
for(const l of ['fr','en','es']){const i=rel+'/index-'+l+'.md', c=rel+'/'+l+'/diag-guild-contribution.md';assert(file(i).includes(l+'/diag-guild-contribution.md'));assert(file(c).includes('L1361'));bytes[l]={index:Buffer.byteLength(file(i)),card:Buffer.byteLength(file(c))};assert(bytes[l].card<10000);}
const entry=file('public/llms.txt');assert(entry.startsWith('# JondoEmu Docs - V219'));for(const l of ['fr','en','es'])assert(entry.includes('debug-v219/index-'+l+'.md'));assert(entry.includes('effects-v218/')&&entry.includes('sql-v217/'));
const stats={status:'PASS',sourceCommit:sha,sourceAnchorChecks:checks,relativeLinksChecked:links,routes:index.routes.length,inheritedRoutes:23,newLocalizedCards:3,silentGuards:guards.guards.length,staticRoutingFixtures:tested,utf8Bytes:bytes,doesNotMeasure:'C# build/tests, live game, actual AI consumption or token savings'};
console.log(JSON.stringify(stats,null,2));fs.writeFileSync(path.join(overlay,'V219-VALIDATION.json'),JSON.stringify(stats,null,2)+'\n');
