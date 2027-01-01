import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
const [source,docs,overlay]=process.argv.slice(2).map(p=>path.resolve(p));
const root=path.join(overlay,'public/docs/ai/effects-v218');const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const status=read(path.join(root,'status.json'));const catalog=read(path.join(root,'catalog.json'));const routes=read(path.join(root,'routes.json'));const aliases=read(path.join(root,'aliases.json'));
assert.equal(status.effectCards,catalog.length);assert.equal(new Set(catalog.map(x=>x.id)).size,catalog.length);
assert.deepEqual(aliases.fr['one-shot'],[141]);assert.deepEqual(aliases.en['instant kill'],[141]);assert.deepEqual(aliases.es['muerte instantánea'],[141]);
assert.equal(routes.exactEffectId.markdown,'effects/{id}.md');assert(routes.customSpellMod.capabilities);
const db=new DatabaseSync(path.join(source,'world.db'),{readOnly:true});
const metadata=db.prepare('SELECT Id, Characteristic, Category, ElementId FROM Effects').all();
const byId=new Map(metadata.map(r=>[r.Id,{characteristic:r.Characteristic,category:r.Category,elementId:r.ElementId}]));
assert.equal(metadata.length,status.catalogueRows);assert.equal(db.prepare('SELECT COUNT(*) n FROM SpellLevels').get().n,status.spellLevelsScanned);
// Independent SQLite JSON extraction: exact counts and distinct spell/level count for all IDs.
const results=db.prepare(`WITH occurrences AS (
 SELECT json_extract(e.value,'$.effectId') id, l.SpellId spellId,l.Id levelId,0 critical FROM SpellLevels l,json_each(CASE WHEN json_valid(l.EffectsJson) THEN l.EffectsJson ELSE '[]' END) e
 UNION ALL
 SELECT json_extract(e.value,'$.effectId') id,l.SpellId spellId,l.Id levelId,1 critical FROM SpellLevels l,json_each(CASE WHEN json_valid(l.CriticalEffectsJson) THEN l.CriticalEffectsJson ELSE '[]' END) e
) SELECT id, SUM(critical=0) normalRows,SUM(critical=1) criticalRows,COUNT(DISTINCT spellId) spells,COUNT(DISTINCT levelId) levels FROM occurrences WHERE id IS NOT NULL GROUP BY id`).all();
const agg=new Map(results.map(r=>[r.id,r]));
const support=fs.readFileSync(path.join(source,'Jondo.Unity.World/Combat/EffectSupport.cs'),'utf8');const consts=new Map([...support.matchAll(/public const int (\w+) = (\d+);/g)].map(m=>[m[1],Number(m[2])]));const body=support.match(/var known = new HashSet<int>\s*\{([\s\S]*?)\};/)[1].replace(/\/\/[^\n]*/g,'');const direct=new Set(body.split(',').map(x=>x.trim()).filter(Boolean).map(x=>{assert(consts.has(x));return consts.get(x)}));for(let i=consts.get('FirstDamage');i<=consts.get('LastDamage');i++)direct.add(i);assert.equal(direct.size,status.handledDirectlyIds);
let checkedCards=0,checkedRefs=0,checkedMethods=0,checkedSites=0,checkedLinks=0,totalNormal=0,totalCritical=0,checkedUsage=0;
const fileCache=new Map();const lines=p=>{if(!fileCache.has(p))fileCache.set(p,fs.readFileSync(path.join(source,p),'utf8').split(/\r?\n/));return fileCache.get(p)};
function site(r){assert(r.line>=1&&r.line<=lines(r.path).length,`Invalid ${r.path}:${r.line}`);checkedSites++;if(r.method){assert(r.method.line>=1&&r.method.line<=r.line);checkedMethods++}}
for(const c of catalog){const id=c.id;const card=read(path.join(root,'effects',`${id}.json`));const refs=read(path.join(root,'references',`${id}.json`));const ids=read(path.join(root,'spell-ids',`${id}.json`));assert.equal(card.effectId,id);assert.equal(card.sourceCommit,status.sourceCommit);assert.deepEqual(card.catalogue,byId.get(id)??null);const expected=direct.has(id)?'Direct':card.catalogue?(card.catalogue.characteristic>0&&card.catalogue.category!==consts.get('WeaponCategory')?'Characteristic':'PanelOnly'):'NoCatalogueRow';assert.equal(card.reportedSupport,expected);const a=agg.get(id)??{normalRows:0,criticalRows:0,spells:0,levels:0};assert.equal(card.usage.normalRows,a.normalRows);assert.equal(card.usage.criticalRows,a.criticalRows);assert.equal(card.usage.distinctSpellIds,a.spells);assert.equal(card.usage.distinctLevelIds,a.levels);assert.equal(ids.spellIds.length,a.spells);assert.equal(new Set(ids.spellIds).size,ids.spellIds.length);assert(card.usage.sampleSpellIds.every(x=>ids.spellIds.includes(x)));totalNormal+=a.normalRows;totalCritical+=a.criticalRows;checkedUsage++;
 assert.equal(card.referenceCount,refs.staticCandidates.length);for(const r of refs.staticCandidates){site(r);checkedRefs++}for(const r of card.symbols)site(r);for(const r of card.verifiedNotes)site(r);assert(card.sampleReferences.every(r=>r.scope!=='dofus2'));
 assert(fs.existsSync(path.join(root,'effects',`${id}.md`)));checkedCards++}
assert.equal(checkedRefs,status.staticCandidateRefs);assert.equal(totalNormal,status.normalEffectRows);assert.equal(totalCritical,status.criticalEffectRows);assert(catalog.filter(x=>x.reportedSupport==='Direct').length===direct.size);
for(const id of byId.keys())assert(catalog.some(c=>c.id===id));for(const id of agg.keys())assert(catalog.some(c=>c.id===id));
const kill=read(path.join(root,'effects/141.json'));assert.equal(kill.reportedSupport,'Direct');assert(kill.symbols.some(x=>x.name==='MataAlObjetivo'&&x.line===2946));assert(kill.verifiedNotes.some(x=>x.path.endsWith('FightHandler.cs')&&x.line===12395));const killIds=read(path.join(root,'spell-ids/141.json')).spellIds;assert(killIds.includes(30043)&&killIds.includes(3450));
const cap=read(path.join(root,'mod-capabilities.json'));for(const s of cap.serviceRegistry){site(s);assert(lines(s.path)[s.line-1].includes(`typeof(${s.interface})`))}for(const h of cap.consumedHooks)for(const r of h.sites){site(r);assert(lines(r.path)[r.line-1].includes(`ServerModHooks.${r.access}<${h.interface}>`))}assert.equal(cap.serviceRegistry.length,status.modServices);assert.equal(cap.consumedHooks.length,status.modHookTypes);
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const all=walk(root);for(const p of all.filter(p=>p.endsWith('.json')))read(p);
for(const f of walk(path.join(overlay,'public')).filter(p=>p.endsWith('.md'))){const s=fs.readFileSync(f,'utf8');for(const m of s.matchAll(/\]\(([^)\s]+)\)/g)){const href=m[1];if(/^(https?:|#)/.test(href))continue;const local=path.resolve(path.dirname(f),href.split('#')[0]);const baseFile=path.join(docs,path.relative(overlay,local));assert(fs.existsSync(local)||fs.existsSync(baseFile),`Broken local link: ${f} -> ${href}`);checkedLinks++}}
assert(fs.readFileSync(path.join(overlay,'public/llms.txt'),'utf8').includes('effects-v218'));
for(const l of Object.keys(aliases))for(const ids of Object.values(aliases[l]))for(const id of ids)assert(catalog.some(c=>c.id===id));
const result={effectCardsChecked:checkedCards,catalogueRowsRechecked:metadata.length,usageAggregatesRechecked:checkedUsage,staticReferenceAnchorsChecked:checkedRefs,joinedMethodAnchorsChecked:checkedMethods,allSourcePositionsChecked:checkedSites,relativeLinksChecked:checkedLinks,jsonFilesParsed:all.filter(p=>p.endsWith('.json')).length,oneShotRoute:'141 verified (metadata, static source anchors, aggregates, actual admin usage IDs)',serverTestsExecuted:false};console.log(JSON.stringify(result,null,2));db.close();
