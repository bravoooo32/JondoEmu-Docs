import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
const [source,docs,overlay]=process.argv.slice(2).map(p=>path.resolve(p));
const root=path.join(overlay,'public/docs/ai/sql-v217');
const read=(p)=>JSON.parse(fs.readFileSync(p,'utf8'));
const status=read(path.join(root,'status.json'));
const catalog=read(path.join(root,'catalog.json'));
assert.equal(status.confirmedSchemaEntries,catalog.length);
assert.equal(new Set(catalog.map(t=>t.key)).size,catalog.length);
const db=new DatabaseSync(path.join(source,'world.db'),{readOnly:true});
const quote=s=>`"${s.replaceAll('"','""')}"`;
const names=db.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map(r=>r.name);
let checkedSchema=0,checkedRefs=0,checkedMethods=0,checkedExamples=0,checkedLinks=0,checkedVariants=0;
const cache=new Map();const sourceLines=p=>{if(!cache.has(p))cache.set(p,fs.readFileSync(path.join(source,p),'utf8').split(/\r?\n/));return cache.get(p)};
function assertSite(r){assert(r.line>=1&&r.line<=sourceLines(r.path).length,`Invalid site ${r.path}:${r.line}`);if(r.method){assert(r.method.line>=1&&r.method.line<=r.line);checkedMethods++}}
for(const t of catalog){
  const card=read(path.join(root,'tables',t.key+'.json'));
  const refs=read(path.join(root,'references',t.key+'.json'));
  assert.equal(card.name,t.name);assert.equal(card.sourceCommit,status.sourceCommit);assert.equal(card.referenceCount,refs.staticLiteralCandidates.length);assert.equal(t.refs,card.referenceCount);
  assert(fs.existsSync(path.join(root,'tables',t.key+'.md')));
  if(card.bundledWorldSchema){assert(names.includes(t.name));const actual=db.prepare(`PRAGMA table_xinfo(${quote(t.name)})`).all().map(({name,type,notnull,dflt_value,pk,hidden})=>({name,type,notNull:!!notnull,default:dflt_value,primaryKeyPosition:pk,hidden}));assert.deepEqual(actual,card.bundledWorldSchema.columns);const total=db.prepare(`PRAGMA index_list(${quote(t.name)})`).all().length;assert.equal(total,card.bundledWorldSchema.indexes.length);const fk=db.prepare(`PRAGMA foreign_key_list(${quote(t.name)})`).all().length;assert.equal(fk,card.bundledWorldSchema.foreignKeys.length);checkedSchema++;}
  for(const r of refs.staticLiteralCandidates){assertSite(r);checkedRefs++}
  for(const v of card.codeVariants){assert(v.schema.columns.length>0);for(const l of v.locations)assertSite(l);checkedVariants++}
  for(const l of card.lifecycle)assertSite(l);
}
assert.equal(checkedSchema,names.length);assert.equal(checkedRefs,status.staticReferences);
for(const q of ['SELECT Id, MapId, NpcId, CellId, Orientation FROM NpcSpawns WHERE NpcId = :npcId','SELECT MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :mapId','SELECT m.MapId, m.SubAreaId, s.Monsters FROM MapSubareas m JOIN Subareas s ON s.Id = m.SubAreaId WHERE m.MapId = :mapId']){db.prepare(q);checkedExamples++} // prepare only, no row access
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
for(const file of walk(path.join(overlay,'public')).filter(p=>p.endsWith('.md'))){const txt=fs.readFileSync(file,'utf8');for(const m of txt.matchAll(/\]\(([^)\s]+)\)/g)){const link=m[1];if(/^(https?:|#)/.test(link))continue;const local=path.resolve(path.dirname(file),link.split('#')[0]);const baseFile=path.join(docs,path.relative(overlay,local));assert(fs.existsSync(local)||fs.existsSync(baseFile),`Broken local link: ${file} -> ${link}`);checkedLinks++;}}
for(const t of catalog)assert(fs.existsSync(path.join(root,'tables',`${t.key}.json`)));
assert(fs.readFileSync(path.join(overlay,'public/llms.txt'),'utf8').includes('sql-v217'));
const all=walk(path.join(overlay,'public/docs/ai/sql-v217'));for(const p of all.filter(p=>p.endsWith('.json')))read(p);
const npc=read(path.join(root,'tables/npcspawns.json'));assert(npc.lifecycle.length>=4);assert(npc.sampleReferences.some(r=>r.path.endsWith('/Npcs.cs')&&r.line===222));
assert.equal(read(path.join(root,'tables/mapmobs.json')).lifecycle.length,3);
const result={schemaTablesRechecked:checkedSchema,staticReferencesChecked:checkedRefs,methodAndDeclarationAnchorsChecked:checkedMethods,ddlVariantsChecked:checkedVariants,readOnlyExamplesPrepared:checkedExamples,relativeLinksChecked:checkedLinks,jsonFilesParsed:all.filter(p=>p.endsWith('.json')).length,runtimeTests:false};
console.log(JSON.stringify(result,null,2)); db.close();
