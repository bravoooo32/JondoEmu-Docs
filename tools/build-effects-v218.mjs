import fs from 'node:fs';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
const [source,docs,out]=process.argv.slice(2).map(p=>path.resolve(p));
if(!source||!docs||!out)throw Error('Usage: <source> <docs> <overlay>');
const sha='41ae9815d52d44d9ccd346810010acb5da96aea5';
const publicDir=path.join(docs,'public');
const docsStatus=JSON.parse(fs.readFileSync(path.join(publicDir,'docs/ai/sql-v217/status.json'),'utf8'));
const impact=JSON.parse(fs.readFileSync(path.join(publicDir,'docs/ai/impact/manifest.json'),'utf8'));
if(docsStatus.sourceCommit!==sha||impact.sha!==sha)throw Error('Source commit mismatch');
const base='public/docs/ai/effects-v218/';
const write=(rel,data)=>{const p=path.join(out,rel);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,data)};
const put=(rel,data)=>write(base+rel,data);
const js=v=>JSON.stringify(v,null,2)+'\n';
const link=(p,l)=>`https://github.com/Keka-Bron/JondoEmu/blob/${sha}/${p}#L${l}`;
const getSource=p=>fs.readFileSync(path.join(source,p),'utf8');
const getDocs=p=>fs.readFileSync(path.join(publicDir,p),'utf8');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const lineAt=(s,i)=>s.slice(0,i).split('\n').length;
const effectPath='Jondo.Unity.World/Combat/EffectSupport.cs';
const enginePath='Jondo.Unity.Server/Managers/EffectEngine.cs';
const fightPath='Jondo.Unity.Server/Handlers/FightHandler.cs';
const spellPath='Jondo.Unity.Server/Managers/SpellEffects.cs';
const adminTest='Jondo.Unity.Tests/Combat/AdminSpellTests.cs';
const supportTest='Jondo.Unity.Tests/Combat/EffectSupportTests.cs';
const supportText=getSource(effectPath),engineText=getSource(enginePath);
const stripComments=s=>s.replace(/\/\*[\s\S]*?\*\//g,x=>x.replace(/[^\n]/g,' ')).replace(/\/\/[^\n]*/g,x=>x.replace(/[^\n]/g,' '));
// Constants only; no executing source C#. Preserve source line of each declaration.
function constants(s,p,external=new Map()){
  const cleaned=stripComments(s);const m=new Map(),pending=[];
  for(const z of cleaned.matchAll(/\bconst\s+int\s+([^;]+);/g)){
    for(const k of z[1].matchAll(/\b([A-Za-z_]\w*)\s*=\s*((?:[A-Za-z_]\w*\.)*[A-Za-z_]\w*|\d[\d_]*)(?=\s*(?:,|$))/g))pending.push({name:k[1],expr:k[2],path:p,line:lineAt(s,z.index)});
  }
  let changed=true;while(changed){changed=false;for(const x of pending){if(m.has(x.name))continue;let value;if(/^\d[\d_]*$/.test(x.expr))value=Number(x.expr.replaceAll('_',''));else if(x.expr.includes('EffectSupport.'))value=external.get(x.expr.split('.').at(-1))?.id;else value=m.get(x.expr)?.id;if(Number.isInteger(value)){m.set(x.name,{...x,id:value});changed=true}}}
  return m;
}
const support=constants(supportText,effectPath),engine=constants(engineText,enginePath,support);
const direct=new Set();const build=stripComments(supportText).match(/var known\s*=\s*new HashSet<int>\s*\{([\s\S]*?)\};/);
if(!build)throw Error('EffectSupport.Build list not recognized');
for(const name of build[1].split(',').map(s=>s.trim()).filter(Boolean)){const c=support.get(name);if(!c)throw Error('Unresolved direct symbol '+name);direct.add(c.id)}
for(let id=support.get('FirstDamage').id;id<=support.get('LastDamage').id;id++)direct.add(id);
const categoryWeapon=support.get('WeaponCategory').id;
const classifierLine=lineAt(supportText,supportText.indexOf('public static EffectSupportKind Classify'));
const buildLine=lineAt(supportText,supportText.indexOf('private static HashSet<int> Build()'));
const db=new DatabaseSync(path.join(source,'world.db'),{readOnly:true});
// Only numeric metadata and aggregate counts are exported, never client text/visuals or full spell rows.
const rows=db.prepare('SELECT Id, Characteristic, Category, ElementId FROM Effects ORDER BY Id').all();
const effectMap=new Map();const get=id=>{if(!effectMap.has(id))effectMap.set(id,{id,catalogue:null,normalRows:0,criticalRows:0,spells:new Set(),levels:new Set(),symbols:new Map(),refs:[],notes:[]});return effectMap.get(id)};
for(const r of rows){const t=get(r.Id);t.catalogue={characteristic:r.Characteristic,category:r.Category,elementId:r.ElementId};}
let levelsScanned=0,jsonErrors=0,nonArray=0,unknownRow=0,totalNormal=0,totalCritical=0;
for(const row of db.prepare('SELECT Id, SpellId, Grade, EffectsJson, CriticalEffectsJson FROM SpellLevels ORDER BY SpellId, Grade, Id').iterate()){
  levelsScanned++;
  for(const [kind,text] of [['normal',row.EffectsJson],['critical',row.CriticalEffectsJson]]){
    if(!text)continue;let a;try{a=JSON.parse(text)}catch{jsonErrors++;continue}if(!Array.isArray(a)){nonArray++;continue}
    for(const e of a){if(!e||!Number.isInteger(e.effectId)||e.effectId<0){unknownRow++;continue}const t=get(e.effectId);if(kind==='normal'){t.normalRows++;totalNormal++}else{t.criticalRows++;totalCritical++}t.spells.add(row.SpellId);t.levels.add(row.Id)}
  }
}
db.close();
// State IDs and classifier boundaries in EffectSupport are not effect declarations.
const excluded=new Set(['CarryingState','CarriedState','WeaponCategory','FirstDamage','LastDamage']);
const symbol=(t,c)=>t.symbols.set(`${c.path}:${c.name}`,c);
// Keep source-only declarations too: a newer code effect may not yet be in the bundled data.
for(const id of direct)get(id);
for(const c of support.values())if(!excluded.has(c.name))symbol(get(c.id),c);
// An explicit EffectEngine numeric constant is linked only if found in an EffectId comparison/assignment.
// Direct qualified references are mapped by the known class; unqualified names only inside the engine.
function resolve(tok,p){if(/^\d+$/.test(tok))return {id:Number(tok)};
  if(tok.includes('EffectSupport.')){const name=tok.split('.').at(-1);return excluded.has(name)?null:support.get(name)};
  if(tok.includes('EffectEngine.'))return engine.get(tok.split('.').at(-1));
  if(p===enginePath)return engine.get(tok)||null;
  return null;
}
const usedPaths=new Set();const testPath=p=>/\.Tests(?:\/|\.)/.test(p)||/\.Server\.Tests\//.test(p);
const dirs=['Jondo.Unity.Server','Jondo.Unity.World','Jondo.Unity.Tests','Jondo.Unity.Server.Tests'];
const scope=p=>/(?:^|\/)Dofus2(?:\/|\.)/.test(p)?'dofus2':'unity-or-shared';
const sources=dirs.flatMap(p=>walk(path.join(source,p))).filter(p=>p.endsWith('.cs'));
// Narrow static matches. Code with effects passed indirectly, computed IDs, switches without an explicit EffectId,
// strings and generated content may not be represented. Candidate links are NOT implementation proof.
const token='(?:[A-Za-z_]\\w*\\.)*[A-Za-z_]\\w*|\\d+';
const rx=new RegExp(`\\b(?:EffectId|effectId)\\s*(==|!=|=(?!=)|is\\s+(?:not\\s+)?(?:\\(\\s*)?)\\s*(${token})(?=\\b)`,'g');
const orRx=new RegExp(`^\\s*or\\s+(${token})(?=\\b)`);
for(const f of sources){const p=path.relative(source,f).replaceAll('\\','/'),s=fs.readFileSync(f,'utf8'),clean=stripComments(s),lines=s.split('\n');
  for(const m of clean.matchAll(rx)){const candidates=[m[2]];if(m[1].startsWith('is')){let tail=clean.slice(m.index+m[0].length);for(let n=0;n<40;n++){const q=tail.match(orRx);if(!q)break;candidates.push(q[1]);tail=tail.slice(q[0].length)}}
    const line=lineAt(s,m.index);const kind=m[1]==='='?'assignment':'comparison';
    for(const tok of candidates){const c=resolve(tok,p);if(!c||!Number.isInteger(c.id)||!effectMap.has(c.id))continue;const t=get(c.id);if(c.name)symbol(t,c);t.refs.push({path:p,line,test:testPath(p),scope:scope(p),kind,token:tok});usedPaths.add(p)}
  }
  // Tests that explicitly mention named effect constants are candidates even if not comparing EffectId.
  if(testPath(p)){for(const m of clean.matchAll(/\b(EffectSupport|EffectEngine)\.([A-Za-z_]\w*)\b/g)){const c=resolve(m[0],p);if(!c||!effectMap.has(c.id))continue;const t=get(c.id);symbol(t,c);t.refs.push({path:p,line:lineAt(s,m.index),test:true,scope:scope(p),kind:'test-symbol',token:m[0]});usedPaths.add(p)}}
}
// Manual, source-verified chain for the use case motivating this atlas.
const add=(id,text,p,line,kind='verified-note')=>{get(id).notes.push({text,path:p,line,kind});usedPaths.add(p)};
add(141,'EffectSupport names effect 141 Kill. Its classifier reports Direct.',effectPath,385);
add(141,'EffectEngine names 141 MataAlObjetivo; delayed rows become pending. An immediate row adds the target to StruckDownThisCast and returns an Outcome with Fulmina=true.',enginePath,5943);
add(141,'The fight handler processes the Fulmina outcome through UnGolpeAsync rather than merely changing the UI.',fightPath,10003);
add(141,'Inside the normal hit pipeline, fulmina sets damage to target.CurrentHP. Test special boss/life-state rules and combat settlement; do not assume every target can be bypassed.',fightPath,12395);
add(141,'The existing admin spell list contains a single-target use of the effect (ID 30043). It is a useful diagnostic precedent, not a new custom spell; admin grants are account-role based.', 'Jondo.Unity.Server/Managers/AdminSpells.cs',48);
add(141,'AdminSpellTests checks the existing death-effect target mask and the administrative role; follow with an actual adjacent-target combat test for a new spell.',adminTest,35,'test-candidate');
add(141,'The public mod host accepts only interfaces defined in the shared server contract; there is no dedicated spell registration service in this commit.', 'Jondo.Unity.Server/Mods/ServerModLoader.cs',700);
// Add clear technique aliases (FR/EN/ES), not client descriptions. Names are original technical search terms.
const intents=[
 {ids:[141],fr:['mort instantanée','one shot','one-shot','tuer directement','exécution','sort qui tue'],en:['instant kill','one shot','execution','kill target'],es:['muerte instantánea','matar objetivo','ejecución']},
 {ids:[5,1103,783],fr:['pousser','repoussement','poussée'],en:['push','knockback'],es:['empujar','empuje']},
 {ids:[6,1043],fr:['attirer','traction'],en:['pull','attract'],es:['atraer','tirar']},
 {ids:[108,407,1109,786],fr:['soin','soins','soigner','guérison'],en:['heal','healing','life restoration'],es:['curar','cura','curación']},
 {ids:[181],fr:['invocation','invoquer'],en:['summon','summoning'],es:['invocar','invocación']},
 {ids:[950,951,952],fr:['état','ajouter état','retirer état','désactiver état'],en:['state','add state','remove state'],es:['estado','añadir estado','quitar estado']},
 {ids:[4,8,4080],fr:['téléportation','échange de position'],en:['teleport','swap position'],es:['teletransporte','intercambio de posición']},
 {ids:[792,1160,2160],fr:['sort déclenché','lancer un autre sort'],en:['trigger spell','cast spell'],es:['lanzar hechizo','activar hechizo']},
 {ids:Array.from({length:10},(_,i)=>91+i),fr:['dégâts','dommages','vol de vie'],en:['damage','life steal'],es:['daño','robo de vida']},
 {ids:[3405,3406],fr:['donner un sort','retirer un sort'],en:['grant spell','take spell'],es:['dar hechizo','quitar hechizo']},
 {ids:[4040,4074,2048,2118],fr:['glyphe','marque au sol'],en:['glyph','ground mark'],es:['glifo','marca']},
 {ids:[406],fr:['désenvoûter','retirer effets d’un sort'],en:['remove spell effects'],es:['retirar efectos de hechizo']}
];
const aliases={fr:{},en:{},es:{}};for(const i of intents)for(const l of Object.keys(aliases))for(const alias of i[l])aliases[l][alias]=i.ids.filter(id=>effectMap.has(id));
// Containing method joins to the existing pinned atlas. A reference unjoined remains usable by path/line.
const byPath=new Map();const impactDir=path.join(publicDir,'docs/ai/impact/methods');
for(const f of fs.readdirSync(impactDir).filter(x=>x.endsWith('.json'))){for(const m of Object.values(JSON.parse(fs.readFileSync(path.join(impactDir,f),'utf8')))){if(usedPaths.has(m.path)){if(!byPath.has(m.path))byPath.set(m.path,[]);byPath.get(m.path).push({name:m.display,line:m.line,end:m.end})}}}
const containing=(p,l)=>{const candidates=(byPath.get(p)||[]).filter(m=>m.line<=l&&m.end>=l).sort((a,b)=>(a.end-a.line)-(b.end-b.line));if(!candidates.length)return null;const span=candidates[0].end-candidates[0].line;const same=candidates.filter(m=>m.end-m.line===span);return new Set(same.map(x=>x.name)).size===1?{name:same[0].name,line:same[0].line}:null};
const classify=t=>direct.has(t.id)?'Direct':t.catalogue?(t.catalogue.characteristic>0&&t.catalogue.category!==categoryWeapon?'Characteristic':'PanelOnly'):'NoCatalogueRow';
const refMark=r=>`- [${r.path}:${r.line}](${link(r.path,r.line)}) — ${r.kind}${r.token?' `'+r.token+'`':''}${r.method?' — `'+r.method.name+'`':''}${r.test?' (test source; not executed)':''}`;
const compact=[];let refsCount=0,methodCount=0;const classes={};
for(const t of [...effectMap.values()].sort((a,b)=>a.id-b.id)){
  const seen=new Set();t.refs=t.refs.filter(r=>{const k=[r.path,r.line,r.kind,r.token].join('|');if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>Number(a.test)-Number(b.test)||a.path.localeCompare(b.path)||a.line-b.line);
  for(const r of t.refs)r.method=containing(r.path,r.line);
  refsCount+=t.refs.length;methodCount+=t.refs.filter(r=>r.method).length;
  const cls=classify(t);classes[cls]=(classes[cls]||0)+1;
  const symbols=[...t.symbols.values()].sort((a,b)=>a.path.localeCompare(b.path)||a.line-b.line);
  const examples=[...t.spells].sort((a,b)=>a-b).slice(0,8);
  const keywords={};for(const l of Object.keys(aliases))keywords[l]=Object.entries(aliases[l]).filter(([,ids])=>ids.includes(t.id)).map(([k])=>k);
  const priority=(a,b)=>Number(b.path===enginePath)-Number(a.path===enginePath)||Number(b.path===fightPath)-Number(a.path===fightPath)||a.path.localeCompare(b.path)||a.line-b.line;
  const unity=t.refs.filter(x=>x.scope!=='dofus2').sort(priority);
  const samples=[];for(const k of ['comparison','assignment'])samples.push(...unity.filter(r=>!r.test&&r.kind===k).slice(0,4));samples.push(...unity.filter(r=>r.test).slice(0,3));
  const card={effectId:t.id,sourceCommit:sha,catalogue:t.catalogue,reportedSupport:cls,reportedSupportSource:{path:effectPath,line:classifierLine,buildLine},usage:{normalRows:t.normalRows,criticalRows:t.criticalRows,distinctSpellIds:t.spells.size,distinctLevelIds:t.levels.size,sampleSpellIds:examples,allSpellIds:`../spell-ids/${t.id}.json`},symbols,keywords,referenceCount:t.refs.length,sampleReferences:samples,fullReferences:`../references/${t.id}.json`,verifiedNotes:t.notes};
  put(`effects/${t.id}.json`,js(card));put(`references/${t.id}.json`,js({effectId:t.id,sourceCommit:sha,staticCandidates:t.refs}));put(`spell-ids/${t.id}.json`,JSON.stringify({effectId:t.id,sourceCommit:sha,spellIds:[...t.spells].sort((a,b)=>a-b)})+'\n');
  let text=`# Effect ${t.id}${symbols.length?' — '+symbols.map(x=>x.name).slice(0,3).join(' / '):''}\n\nCommit ${sha}. [JSON](./${t.id}.json) | [all reference candidates](../references/${t.id}.json).\n\n## Evidence\n- Reported support by [EffectSupport.Classify](${link(effectPath,classifierLine)}): **${cls}**. This is the classifier's answer, not independent engine coverage; explicit candidate locations below may show more than the classifier.\n- ${t.catalogue?`Bundled Effects metadata: Characteristic=${t.catalogue.characteristic}, Category=${t.catalogue.category}, ElementId=${t.catalogue.elementId}.`:'No matching Effects row in the bundled SQLite catalogue.'}\n- SpellLevels occurrences: normal ${t.normalRows}; critical ${t.criticalRows}; ${t.spells.size} distinct spell IDs, ${t.levels.size} distinct level rows. Sample spell IDs: ${examples.join(', ')||'none'}. Raw spell rows, names and assets are not included.\n\n`;
  if(symbols.length)text+=`## Code symbols\n${symbols.map(c=>`- \`${c.name}\` — [${c.path}:${c.line}](${link(c.path,c.line)})`).join('\n')}\n\n`;
  if(t.notes.length)text+=`## Verified source path\n${t.notes.map(n=>`- ${n.text} [Source](${link(n.path,n.line)})`).join('\n')}\n\n`;
  text+=`## Static comparison / assignment / test candidates (${t.refs.length} total; Unity/shared examples)\n${samples.map(refMark).join('\n')||'No recognized direct Unity/shared source candidate; inspect source and data before using this effect.'}\n\nA comparison or assignment is not proof of implementation, and test candidates were not executed. The full reference file labels Dofus2 separately. Dynamic effects, indirect IDs and new content may be missed. Do not treat PanelOnly as proof of absence of engine behavior.\n\n## Next\n- [All observed spell IDs](../spell-ids/${t.id}.json) (numeric IDs only; optional)\n- [SpellLevels SQL schema](../../sql-v217/tables/spelllevels.md), [Effects SQL schema](../../sql-v217/tables/effects.md)\n- [Spell casting route](../../debug-v216/en/spell-cast.md)\n- [Create a custom spell/mod](../mod-en.md)\n`;
  put(`effects/${t.id}.md`,text);
  compact.push({id:t.id,reportedSupport:cls,spells:t.spells.size,rows:t.normalRows+t.criticalRows,symbols:symbols.map(x=>x.name).slice(0,4),refs:t.refs.length});
}
put('catalog.json',js(compact));put('aliases.json',js(aliases));
// Exact symbol lookup is sharded by the first two lowercased characters; multiple IDs may share a name.
const symbolShards=new Map();for(const t of effectMap.values())for(const c of t.symbols.values()){const name=c.name.toLowerCase(),key=name.slice(0,2);if(!symbolShards.has(key))symbolShards.set(key,{});const shard=symbolShards.get(key);if(!shard[name])shard[name]=[];if(!shard[name].includes(t.id))shard[name].push(t.id)}
for(const [key,shard] of symbolShards)put(`symbols/${key}.json`,JSON.stringify(shard)+'\n');
put('symbols/index.md',`# Exact effect symbol lookup\n\nLowercase the C# symbol, open one shard by its first two characters, then select the exact name. Multiple IDs are possible.\n\n${[...symbolShards.keys()].sort().map(k=>`[${k}](./${k}.json)`).join(' · ')}\n`);
const groups=new Map();for(const t of compact){const key=Math.floor(t.id/100)*100;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(t)}
for(const [low,g] of groups)put(`ranges/${low}.md`,`# Effects ${low}–${low+99}\n\n${g.map(t=>`- [${t.id}](../effects/${t.id}.md) ${t.symbols.join(' / ')} — ${t.reportedSupport}, ${t.spells} spells, ${t.refs} candidates`).join('\n')}\n`);
const headings={fr:['Atlas des effets V218','Si tu connais l’EffectId, ouvre directement une seule fiche : `effects/<ID>.md` ou `.json`. Sinon pars d’une intention ci-dessous, ou cherche le symbole dans le catalogue optionnel. Ne charge pas le catalogue entier pour une requête simple.','La classification vient de EffectSupport.Classify ; les références au moteur sont des candidats statiques et peuvent être plus nombreuses. Pas de test en jeu ni de copie des descriptions/effets complets du client.','Créer un sort / mod','Intentions fréquentes'],en:['Effect atlas V218','For a known EffectId, open one exact card: `effects/<ID>.md` or `.json`. Otherwise use an intent below, or the optional machine catalogue. Do not fetch the whole catalogue for one spell.','The classification is from EffectSupport.Classify; engine references are static candidates and may go beyond the classifier. No gameplay tests, no copied client descriptions or complete spell rows.','Create a spell / mod','Common intents'],es:['Atlas de efectos V218','Si conoces EffectId, abre una sola ficha: `effects/<ID>.md` o `.json`. Si no, elige una intención. Evita descargar el catálogo completo para una consulta.','La clasificación viene de EffectSupport.Classify. Las referencias del motor son candidatas estáticas y pueden superar al clasificador. Sin pruebas de juego ni copia de descripciones del cliente.','Crear un hechizo / mod','Intenciones frecuentes']};
for(const [lang,[heading,guide,warn,mod,intentLabel]] of Object.entries(headings))put(`index-${lang}.md`,`# ${heading}\n\n${guide}\n\n${warn}\n\n[${mod}](mod-${lang}.md) | [JSON intent router](routes.json) | [Aliases](aliases.json) | [Exact C# symbols](symbols/index.md) | [Status](status.json)\n\n## ${intentLabel}\n${intents.map(i=>`- ${i[lang].slice(0,3).join(' / ')}: ${i.ids.filter(id=>effectMap.has(id)).map(id=>`[${id}](effects/${id}.md)`).join(', ')}`).join('\n')}\n\n## EffectId\n${[...groups].map(([low,g])=>`[${low}–${low+99} (${g.length})](ranges/${low}.md)`).join(' · ')}\n\n[Optional machine catalogue](catalog.json).\n`);
const routes={version:'V218',sourceCommit:sha,exactEffectId:{markdown:'effects/{id}.md',json:'effects/{id}.json',references:'references/{id}.json',allSpellIds:'spell-ids/{id}.json'},intentAliases:'aliases.json',symbolLookup:{index:'symbols/index.md',shard:'symbols/{first-two-lowercase-characters}.json'},index:{fr:'index-fr.md',en:'index-en.md',es:'index-es.md'},customSpellMod:{fr:'mod-fr.md',en:'mod-en.md',es:'mod-es.md',capabilities:'mod-capabilities.json',keywords:{fr:['créer un sort','nouveau sort','mod de sort','corps à corps','cac'],en:['create spell','new spell','spell mod','melee'],es:['crear hechizo','nuevo hechizo','mod de hechizo','cuerpo a cuerpo']}},intents:intents.map(i=>({...i,ids:i.ids.filter(id=>effectMap.has(id))}))};put('routes.json',js(routes));
const stats={version:'V218',sourceCommit:sha,catalogueRows:rows.length,effectCards:compact.length,spellLevelsScanned:levelsScanned,normalEffectRows:totalNormal,criticalEffectRows:totalCritical,invalidJson:jsonErrors,nonArrayJson:nonArray,unrecognizedEffectRows:unknownRow,reportedSupportCounts:classes,handledDirectlyIds:direct.size,staticCandidateRefs:refsCount,methodMappedRefs:methodCount,sourceFilesScanned:sources.length,testsExecuted:false,notes:'SQLite bundled archive only; counts include rows even if client-only/delayed/different spell variant. The classifier is not a complete execution audit. Source lexical candidates are bounded by explicit effect-field comparisons/assignments and named test references.'};put('status.json',js(stats));
// Localized compositional route: data, engine, API and client registration. No invented API presented as existing.
const apiPath='Jondo.Unity.Contract/IServerMod.cs',loader='Jondo.Unity.Server/Mods/ServerModLoader.cs',layout='Jondo.Unity.Server/Managers/FightSpellLayout.cs',learn='Jondo.Unity.Server/Managers/LearnedSpells.cs';
// Inspect the actual exposed services and hook consumption sites, not hypothetical mod APIs.
const loaderText=getSource(loader),serviceBlock=loaderText.match(/Dictionary<Type, object> Services\s*=\s*new\(\)\s*\{([\s\S]*?)\};/);if(!serviceBlock)throw Error('Host service dictionary not recognized');
const services=[...serviceBlock[1].matchAll(/\[typeof\((I\w+)\)\]/g)].map(m=>({interface:m[1],path:loader,line:lineAt(loaderText,serviceBlock.index+serviceBlock[0].indexOf(serviceBlock[1])+m.index)}));
const hookSites=new Map();for(const f of sources){const p=path.relative(source,f).replaceAll('\\','/');if(testPath(p)||scope(p)==='dofus2')continue;const s=fs.readFileSync(f,'utf8');for(const m of stripComments(s).matchAll(/ServerModHooks\.(Get|All)<(I\w+)>\s*\(/g)){if(!hookSites.has(m[2]))hookSites.set(m[2],[]);hookSites.get(m[2]).push({path:p,line:lineAt(s,m.index),access:m[1]})}}
const hooks=[...hookSites].sort(([a],[b])=>a.localeCompare(b)).map(([name,sites])=>({interface:name,sites}));
const capabilities={sourceCommit:sha,apiVersion:2,contract:apiPath,serviceRegistry:services,consumedHooks:hooks,limitations:['No dedicated custom spell registry in the public service dictionary.','No general spell casting or damage interception hook was found in the direct ServerModHooks.Get/All consumption sites.','These are static capabilities of the pinned host; do not infer a supported hook from RegisterHook<T> alone.']};
put('mod-capabilities.json',js(capabilities));put('mod-capabilities.md',`# Public server mod capabilities\n\nSource commit ${sha}; contract v2. [JSON](mod-capabilities.json).\n\n## Services registered by the host\n${services.map(s=>`- [${s.interface}](${link(s.path,s.line)})`).join('\n')}\n\n## Hook types consumed in source\n${hooks.map(h=>`- ${h.interface}: ${h.sites.length} site(s), e.g. [${h.sites[0].path}:${h.sites[0].line}](${link(h.sites[0].path,h.sites[0].line)})`).join('\n')}\n\nThe current public contract does not expose a dedicated custom spell registry or a general cast/damage hook. The engine's public C# methods are not automatically mod contract services. This static scan can miss indirect dispatch; verify the host and contract before adding a feature.\n`);
const recipe={fr:{title:'Créer un sort spécial ou un mod serveur',intro:'Distinguer dès le départ : un nouvel effet, un nouveau sort utilisant un effet existant, ou une modification d’un sort existant. Demander cible, coût, distance, zone, droit d’accès, état et comportement côté client.',steps:['Chercher l’effet par intention ou EffectId dans l’atlas. Pour un one-shot, lire seulement la fiche 141. Ne pas réécrire la formule globale.','Définir l’ID/grade et les paramètres serveur dans SpellLevels ; SpellEffects lit EffectsJson/CriticalEffectsJson et met les lignes en cache. Composer une zone ponctuelle, un masque hostile, un effet sans délai, une portée serveur de 1 et non modifiable, sans prétendre qu’une simple valeur SQL suffit à bloquer les modificateurs/portails.','Vérifier la publication du sort et les droits : FightSpellLayout fournit la barre de combat, LearnedSpells stocke les sorts acquis. Le client doit aussi connaître un nouvel ID / sa présentation ; une nouvelle ligne SQL ne suffit pas à garantir l’UI.','Choisir entre prototype local sur un sort de test existant et véritable nouveau sort. Le premier modifie un comportement existant et ne crée pas d’ID ; le second exige une méthode d’enregistrement des données serveur/client.','Le contrat public actuel ne fournit pas de service de registre de sorts ni de hook général de lancement/dégâts. Si nécessaire, proposer une extension de contrat explicite (pas une API existante inventée), avec validation et nettoyage à la désactivation. Ne pas ajouter de référence dépendant des internals en prétendant utiliser le contrat public.','Tester lancement autorisé (distance 1), refus à distance 2, allié/cible vide, PA, état spécial, mort/fin de combat et droits. Vérifier désactivation, cache, version client et absence de régression sur les autres sorts.'],limit:'Le cas 141 est une trace statique vérifiée ; aucun mod compilé ni test en jeu exécuté.'},en:{title:'Create a custom spell or server mod',intro:'Separate a new effect, a new spell that uses an existing effect, and changing an existing spell. Collect target, cost, range, area, access, states and client behavior.',steps:['Find the effect by intent or EffectId; for instant kill open only 141. Do not rewrite global damage.','Define ID/grade and server rules through SpellLevels; SpellEffects reads and caches normal/critical rows. For melee, configure a point zone, hostile mask, no delay and non-boostable range 1; still test modifiers and portals.','Verify the grant, permission and combat bar: FightSpellLayout publishes the bar, LearnedSpells stores learned spells. The client must know the new ID and presentation; SQL alone does not ensure the UI.','Choose a local prototype altering an existing test spell or a real new ID with server/client registration. The former is not a new spell.','The public contract has no dedicated spell registry or general cast/damage hook. If needed, design an explicit new contract service with validation and cleanup; do not invent an existing API or pretend internal calls are public.','Test adjacent allowed, range 2 refused, ally/empty target, AP, special state, death/combat end and authorization. Test mod disabled, cache, client compatibility and regression.'],limit:'Effect 141 path is statically verified; no mod built or gameplay test run.'},es:{title:'Crear un hechizo especial o mod de servidor',intro:'Distingue un efecto nuevo, un hechizo nuevo con efecto existente y modificar un hechizo existente. Recoge objetivo, coste, alcance, zona, acceso, estados y cliente.',steps:['Busca por intención o EffectId; para muerte instantánea abre 141. No reescribas los daños globales.','Define ID/grado y reglas en SpellLevels: SpellEffects lee y guarda en caché las filas normales/críticas. Para cuerpo a cuerpo prueba zona puntual, máscara enemiga, sin demora y alcance 1 no ampliable, incluyendo modificadores/portales.','Comprueba concesión, permisos y barra: FightSpellLayout publica la barra; LearnedSpells guarda hechizos aprendidos. El cliente debe conocer el ID nuevo y presentación; SQL no garantiza la interfaz.','Distingue un prototipo local modificando un hechizo existente de un ID nuevo registrado en servidor y cliente.','El contrato público no ofrece un registro de hechizos ni hook general de lanzamiento/daño. Si hace falta diseña una extensión explícita con validación y limpieza, no inventes una API existente.','Prueba distancia 1 permitida, 2 rechazada, aliado/casilla vacía, PA, estados, muerte/fin, permisos, desactivación, caché y regresión.'],limit:'Ruta 141 verificada de forma estática; no se compiló mod ni se ejecutaron pruebas de juego.'}};
for(const [lang,v] of Object.entries(recipe))put(`mod-${lang}.md`,`# ${v.title}\n\n${v.intro}\n\n${v.steps.map((s,i)=>`${i+1}. ${s}`).join('\n')}\n\n## Evidence / preuves / evidencias\n- [Public mod capability matrix](mod-capabilities.md) | [JSON](mod-capabilities.json)\n- [Effect 141](effects/141.md) | [SpellLevels](../sql-v217/tables/spelllevels.md) | [Spells](../sql-v217/tables/spells.md) | [CharacterLearnedSpells](../sql-v217/tables/characterlearnedspells.md)\n- [Spell casting route](../debug-v216/${lang}/spell-cast.md) | [server mod guide](../topics/${lang}/add-server-mod.md)\n- [IServerModHost](${link(apiPath,52)}) | [ServerModLoader services and hook validation](${link(loader,672)})\n- [SpellEffects.Write / AddSource](${link(spellPath,380)}) (engine-side API, not public mod contract) | [FightSpellLayout.Current](${link(layout,31)}) | [LearnedSpells.Learn](${link(learn,144)})\n- [EffectEngine.MataAlObjetivo](${link(enginePath,2946)}) | [FightHandler.CastAsync](${link(fightPath,5817)}) | [AdminSpellTests](${link(adminTest,19)})\n\n${v.limit}\n`);
// Extend existing entry points without replacing the V216 route/audit or V217 SQL atlas.
const llms=getDocs('llms.txt').replace(/^# JondoEmu Docs[^\n]*/,'# JondoEmu Docs - V216 debugging + V217 SQL + V218 effects and mod routing');
const insert='Spell effects or mod creation: open exactly one [FR](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/effects-v218/index-fr.md) | [EN](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/effects-v218/index-en.md) | [ES](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/effects-v218/index-es.md). Known EffectId: `https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/effects-v218/effects/<id>.md`. For a custom spell, read `mod-fr.md` / `mod-en.md` / `mod-es.md` in that atlas; check public API and client compatibility. [Machine routes](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/effects-v218/routes.json). GitHub fallback: https://github.com/bravoooo32/JondoEmu-Docs/tree/main/public/docs/ai/effects-v218.\n';
write('public/llms.txt',llms.replace(/^3\. Open the pinned/m,insert+'3. Open the pinned'));
let linked=0;for(const lang of ['fr','en','es']){
 const index=`docs/ai/debug-v216/index-${lang}.md`;const c=getDocs(index),first=c.indexOf('\n');write('public/'+index,c.slice(0,first+1)+`\n[Effects V218](../effects-v218/index-${lang}.md) · [${headings[lang][3]}](../effects-v218/mod-${lang}.md)\n`+c.slice(first+1));
 for(const name of ['spell-cast','diag-spell']){const rel=`docs/ai/debug-v216/${lang}/${name}.md`;const c=getDocs(rel),line=c.indexOf('\n');write('public/'+rel,c.slice(0,line+1)+`\n[Effects V218](../../effects-v218/index-${lang}.md) · [${headings[lang][3]}](../../effects-v218/mod-${lang}.md)\n`+c.slice(line+1));linked++;}
 for(const name of ['add-server-mod','change-spell','mods']){const rel=`docs/ai/topics/${lang}/${name}.md`;if(!fs.existsSync(path.join(publicDir,rel)))continue;const c=getDocs(rel),line=c.indexOf('\n');write('public/'+rel,c.slice(0,line+1)+`\n[Effects V218](../../effects-v218/index-${lang}.md) · [${headings[lang][3]}](../../effects-v218/mod-${lang}.md)\n`+c.slice(line+1));linked++;}
}
let agents=fs.readFileSync(path.join(docs,'AGENTS.md'),'utf8');agents+='\n## V218 spell effects and mod routing\nFor a spell or effect feature, use [the V218 effect atlas](public/docs/ai/effects-v218/index-en.md) (FR/ES equivalents); one exact EffectId card or [custom spell route](public/docs/ai/effects-v218/mod-en.md). The classifier is not exhaustive implementation proof. Inspect source, public mod capabilities, grant/authorization, client and cache before writing.\n';write('AGENTS.md',agents);
stats.linkedDiagnosticAndTopicCards=linked;stats.modServices=services.length;stats.modHookTypes=hooks.length;stats.symbolShards=symbolShards.size;stats.sourceOnlyCards=compact.filter(x=>!effectMap.get(x.id).catalogue&&!effectMap.get(x.id).spells.size).length;put('status.json',js(stats));console.log(js(stats));
