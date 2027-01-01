import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { createHash } from 'node:crypto';

// Usage: node tools/build-sql-v217.mjs <extracted-upstream> <docs-repo> <overlay>
// Upstream contains C# / SQL sources and world.db extracted from datos/world.zip.
// This tool never opens a live server DB and never selects gameplay rows.
const [source,docs,out]=process.argv.slice(2).map(p=>path.resolve(p));
if(!source||!docs||!out) throw Error('Provide source, docs and output directories.');
const sha='41ae9815d52d44d9ccd346810010acb5da96aea5';
const impactManifest=JSON.parse(fs.readFileSync(path.join(docs,'public/docs/ai/impact/manifest.json'),'utf8'));
if(impactManifest.sha!==sha)throw Error('V214 method atlas and target source commit differ; do not join stale positions.');
const base=path.join(out,'public/docs/ai/sql-v217');
const sourceLink=(p,l)=>`https://github.com/Keka-Bron/JondoEmu/blob/${sha}/${p}#L${l}`;
const dbLink=`https://github.com/Keka-Bron/JondoEmu/blob/${sha}/datos/world.zip`;
const files=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);
const write=(rel,body)=>{const p=path.join(out,rel);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,body)};
const writeSql=(rel,body)=>write(`public/docs/ai/sql-v217/${rel}`,body);
const json=(v)=>JSON.stringify(v,null,2)+'\n';
const ci=(s)=>s.toLowerCase();
const quoted=(s)=>`"${s.replaceAll('"','""')}"`;
const namePattern='(?:[A-Za-z_][A-Za-z0-9_]*|"[A-Za-z_][A-Za-z0-9_]*"|`[A-Za-z_][A-Za-z0-9_]*`|\\[[A-Za-z_][A-Za-z0-9_]*\\])';
const unquote=(s)=>s.replace(/^["`\[]|["`\]]$/g,'');
const slug=(s)=>ci(s).replace(/[^a-z0-9_]/g,'_');
const isTest=(p)=>/(?:^|\/)[^/]*(?:\.Tests|\.Tests\.|Tests?)(?:\/|$)/i.test(p);
const tableMap=new Map();const rejected=[];const referenceOnly=new Map();
const getTable=(n)=>{const k=ci(n);if(!tableMap.has(k))tableMap.set(k,{name:n,bundled:null,declarations:[],migrations:[],declaredIndexes:[],refs:[],notes:[]});return tableMap.get(k)};
function schema(db,name){
  const columns=db.prepare(`PRAGMA table_xinfo(${quoted(name)})`).all().map(({name,type,notnull,dflt_value,pk,hidden})=>({name,type,notNull:!!notnull,default:dflt_value,primaryKeyPosition:pk,hidden}));
  const foreignKeys=db.prepare(`PRAGMA foreign_key_list(${quoted(name)})`).all().map(r=>({id:r.id,seq:r.seq,table:r.table,from:r.from,to:r.to,onUpdate:r.on_update,onDelete:r.on_delete}));
  const indexes=db.prepare(`PRAGMA index_list(${quoted(name)})`).all().map(r=>({name:r.name,unique:!!r.unique,origin:r.origin,partial:!!r.partial,columns:db.prepare(`PRAGMA index_info(${quoted(r.name)})`).all().map(x=>x.name)}));
  return {columns,foreignKeys,indexes};
}
const world=new DatabaseSync(path.join(source,'world.db'),{readOnly:true});
const tables=world.prepare("SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").all();
for(const {name} of tables){const t=getTable(name);t.bundled=schema(world,name)}world.close();
// Simple lexical extractor: skip C# comments/chars, preserve offsets in ordinary, verbatim and raw strings.
// Dynamic/concatenated SQL is deliberately not reconstructed.
function* literals(s,sqlFile){
  if(sqlFile){yield {raw:s,start:0,kind:'sql'};return}
  for(let i=0;i<s.length;){
    if(s.startsWith('//',i)){let end=s.indexOf('\n',i+2);i=end<0?s.length:end+1;continue}
    if(s.startsWith('/*',i)){let end=s.indexOf('*/',i+2);i=end<0?s.length:end+2;continue}
    if(s[i]==="'"){i++;while(i<s.length){if(s[i]==='\\'){i+=2;continue}if(s[i++]==="'")break}continue}
    if(s[i]!=='"'){i++;continue}
    const verbatim=s[i-1]==='@'||s.slice(i-2,i)==='@$';
    let n=1;while(s[i+n]==='"')n++;
    if(n>=3){const start=i+n;const end=s.indexOf('"'.repeat(n),start);if(end<0)break;yield {raw:s.slice(start,end),start,end:end+n,kind:'raw'};i=end+n;continue}
    const start=i+1;i=start;
    while(i<s.length){if(!verbatim&&s[i]==='\\'){i+=2;continue}if(s[i]==='"'){if(verbatim&&s[i+1]==='"'){i+=2;continue}break}i++}
    yield{raw:s.slice(start,i),start,end:i+1,kind:verbatim?'verbatim':'normal'};i++;
  }
}
// Rejoin adjacent, same-kind non-interpolated string constants separated only by +.
// Keep the exact origin offset of each segment so links still point at the SQL token.
function* sqlLiterals(s,sqlFile){
  let pending=null;
  for(const lit of literals(s,sqlFile)){
    const opening=lit.kind==='verbatim'?lit.start-2:lit.kind==='normal'?lit.start-1:lit.start;
    const dynamic=s[opening-1]==='$'||s.slice(opening-2,opening)==='@$';
    if(pending&&!dynamic&&!pending.dynamic&&lit.kind===pending.kind&&lit.kind!=='raw'&&/^\s*\+\s*$/.test(s.slice(pending.end,opening))){pending.segments.push({offset:pending.raw.length,start:lit.start});pending.raw+=lit.raw;pending.end=lit.end;continue}
    if(pending)yield pending;
    pending={...lit,dynamic,segments:[{offset:0,start:lit.start}]};
  }
  if(pending)yield pending;
}
const lines=(s)=>{const a=[0];for(let i=0;i<s.length;i++)if(s.charCodeAt(i)===10)a.push(i+1);return a};
const lineAt=(a,i)=>{let l=0,r=a.length;while(l+1<r){const m=(l+r)>>1;if(a[m]<=i)l=m;else r=m}return l+1};
function closeParen(s,open){let depth=0,q='';for(let i=open;i<s.length;i++){const c=s[i];if(q){if(c===q){if(s[i+1]===q)i++;else q=''}continue}if(c==="'"||c==='"'||c==='`'){q=c;continue}if(c==='['){q=']';continue}if(s.startsWith('--',i)){const e=s.indexOf('\n',i+2);if(e<0)return -1;i=e;continue}if(s.startsWith('/*',i)){const e=s.indexOf('*/',i+2);if(e<0)return -1;i=e+1;continue}if(c==='(')depth++;else if(c===')'&&--depth===0)return i}return -1}
const ddlRx=new RegExp(`\\bCREATE\\s+TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?(${namePattern})\\s*\\(`,'gi');
const pattern=new RegExp(`\\b(CREATE\\s+TABLE\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?|ALTER\\s+TABLE\\s+|DROP\\s+TABLE\\s+(?:IF\\s+EXISTS\\s+)?|DELETE\\s+FROM\\s+|INSERT\\s+(?:OR\\s+\\w+\\s+)?INTO\\s+|REPLACE\\s+INTO\\s+|UPDATE\\s+(?:OR\\s+\\w+\\s+)?|FROM\\s+|JOIN\\s+)(${namePattern})`,'gi');
const alterRx=new RegExp(`\\bALTER\\s+TABLE\\s+(${namePattern})\\s+ADD\\s+(?:COLUMN\\s+)?(${namePattern})\\s+([^;\\r\\n]+)`,'gi');
const indexRx=new RegExp(`\\bCREATE\\s+(?:UNIQUE\\s+)?INDEX\\s+(?:IF\\s+NOT\\s+EXISTS\\s+)?(${namePattern})\\s+ON\\s+(${namePattern})\\s*\\(`,'gi');
const refs=[];const allSource=files(source).filter(p=>/\.(cs|sql)$/i.test(p));
for(const p of allSource){const rel=path.relative(source,p).replaceAll('\\','/'),s=fs.readFileSync(p,'utf8'),starts=lines(s),test=isTest(rel);for(const lit of sqlLiterals(s,p.endsWith('.sql'))){if(!/\b(?:CREATE|ALTER|DROP|FROM|JOIN|INTO|UPDATE)\b/i.test(lit.raw))continue;
  const raw=lit.raw;const evidence=(i)=>{const seg=lit.segments.findLast(x=>x.offset<=i);return {path:rel,line:lineAt(starts,seg.start+i-seg.offset),test}};
  for(const m of raw.matchAll(ddlRx)){
    const n=unquote(m[1]),end=closeParen(raw,m.index+m[0].length-1);if(end<0){rejected.push({...evidence(m.index),table:n,reason:'unbalanced or split DDL'});continue}
    const suffix=raw.slice(end+1).match(/^\s*(?:WITHOUT\s+ROWID(?:\s*,\s*STRICT)?|STRICT(?:\s*,\s*WITHOUT\s+ROWID)?)/i)?.[0]??'';
    let stmt=raw.slice(m.index,end+1)+suffix;if(lit.kind==='verbatim')stmt=stmt.replaceAll('""','"');if(lit.kind==='normal')stmt=stmt.replaceAll('\\"','"').replaceAll('\\n','\n').replaceAll('\\r','\r').replaceAll('\\t','\t');
    let db;try{db=new DatabaseSync(':memory:');db.exec(stmt);const parsed=schema(db,n);if(!parsed.columns.length)throw Error('no columns');const t=getTable(n);t.declarations.push({...evidence(m.index),schema:parsed});}catch(e){rejected.push({...evidence(m.index),table:n,reason:String(e.message).slice(0,200)})}finally{db?.close()}
  }
  for(const m of raw.matchAll(pattern)){const op=m[1].trim().toUpperCase().split(/\s/)[0];refs.push({name:unquote(m[2]),operation:op==='FROM'||op==='JOIN'?'READ':op==='INSERT'||op==='REPLACE'?'WRITE':op==='UPDATE'||op==='DELETE'?'WRITE':op==='CREATE'||op==='ALTER'||op==='DROP'?'DDL':op,...evidence(m.index),fragment:m[0].trim().replace(/\s+/g,' ')});}
  for(const m of raw.matchAll(alterRx)){refs.push({name:unquote(m[1]),operation:'MIGRATION',...evidence(m.index),fragment:`ADD ${unquote(m[2])} ${m[3].trim().slice(0,180)}`});}
  for(const m of raw.matchAll(indexRx)){const end=closeParen(raw,m.index+m[0].length-1);if(end>=0)refs.push({name:unquote(m[2]),operation:'INDEX',...evidence(m.index),fragment:raw.slice(m.index,end+1).replace(/\s+/g,' ').slice(0,220)});}
}}
// Only table names with a parsed DDL or bundled schema become confirmed catalogue entries.
// Other names are listed separately, not silently promoted to tables.
for(const r of refs){const t=tableMap.get(ci(r.name));if(t){t.refs.push(r);if(r.operation==='MIGRATION')t.migrations.push(r);if(r.operation==='INDEX')t.declaredIndexes.push(r);}else{const k=ci(r.name);if(!referenceOnly.has(k))referenceOnly.set(k,new Set());referenceOnly.get(k).add(r.path+':'+r.line)}}
// Join each exact source-line candidate with a containing method from V214; the pinned commit is checked.
const v214dir=path.join(docs,'public/docs/ai/impact/methods');const byPath=new Map();const referencedPaths=new Set([...tableMap.values()].flatMap(t=>t.refs.map(r=>r.path)));
for(const file of fs.readdirSync(v214dir).filter(f=>f.endsWith('.json'))){for(const m of Object.values(JSON.parse(fs.readFileSync(path.join(v214dir,file),'utf8')))){if(referencedPaths.has(m.path)){if(!byPath.has(m.path))byPath.set(m.path,[]);byPath.get(m.path).push({name:m.display,line:m.line,end:m.end});}}}
const method=(p,l)=>{const choices=(byPath.get(p)||[]).filter(m=>m.line<=l&&m.end>=l).sort((a,b)=>(a.end-a.line)-(b.end-b.line));if(!choices.length)return null;const span=choices[0].end-choices[0].line;const best=choices.filter(x=>x.end-x.line===span);return new Set(best.map(x=>x.name)).size===1?{name:best[0].name,line:best[0].line}:null};
for(const t of tableMap.values()){
  const seen=new Set();t.refs=t.refs.filter(r=>{const k=[r.operation,r.path,r.line,r.fragment].join('|');if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>a.path.localeCompare(b.path)||a.line-b.line||a.operation.localeCompare(b.operation));
  for(const r of t.refs)r.method=method(r.path,r.line);
  for(const d of t.declarations)d.method=method(d.path,d.line);
  t.migrations=t.refs.filter(r=>r.operation==='MIGRATION');t.declaredIndexes=t.refs.filter(r=>r.operation==='INDEX');
}
// Verified lifecycle caveat for the exact scenario that motivated this overlay.
const npc=tableMap.get('npcspawns');if(npc){npc.notes=[
 {text:'Static SQL rows load into the in-memory map index; absorbed vendors are skipped; Vendors.PlacementOf may override cell and orientation.',path:'Jondo.Unity.Server/Managers/Npcs.cs',line:218},
 {text:'The manager also loads placements from content layers; rows are not limited to NpcSpawns. Authored placements may coexist with SQL rows; non-authored placements on maps already populated by SQL are skipped.',path:'Jondo.Unity.Server/Managers/Npcs.cs',line:351},
 {text:'Content placements are checked against NpcTemplates and MapPositions when the sets are available.',path:'Jondo.Unity.Server/Managers/Npcs.cs',line:373},
 {text:'Authored and official content paths: content/npcs/spawns.json and content/npcs/official.json; measured layer datos/npcs_reales.json. Check the content source before editing SQLite.',path:'Jondo.Unity.World/Content/NpcSpawnContent.cs',line:104},
 {text:'A particular historical SQL row is deleted by startup initialization. Inspect startup migrations/seeding before editing a placement; restart/reload is required to rebuild the cached index.',path:'Jondo.Unity.Server/Managers/DatabaseManager.cs',line:642}
 ];}
const addNotes=(name,notes)=>{const t=tableMap.get(name);if(t)t.notes.push(...notes)};
const manager='Jondo.Unity.Server/Managers/DatabaseManager.cs';
addNotes('mapmobs',[
 {text:'Startup counts MapMobs. If rows already exist, EnsureMobsSeeded only populates subareas with a roster but no group; it does not rebuild every existing group after a roster edit.',path:manager,line:1163},
 {text:'PopulateMapMobs inserts MapId, MobId, CellId, MembersJson after resolving the map subarea and filtering its allowed roaming roster. Inspect the roster and existing groups separately.',path:manager,line:1396},
 {text:'MapMob.Read loads seed definitions, skips NULL/invalid MembersJson, and orders them by map and mob ID. Runtime map groups are subsequently transformed and cached; the SQL table is not a trace of current live groups.',path:'Jondo.Unity.Server/Managers/MapMob.cs',line:16}
]);
addNotes('subareas',[
 {text:'PopulateMapMobs reads Id and Monsters; Monsters is parsed as a JSON list or object with an Array property. Empty/invalid rosters lead to no group in the map iteration.',path:manager,line:1356},
 {text:'Existing MapMobs rows suppress a general reseed; changing a roster does not automatically replace existing persisted groups.',path:manager,line:1163}
]);
addNotes('mapsubareas',[{text:'PopulateMapMobs builds the MapId → SubAreaId lookup here, then uses Subareas.Monsters to choose eligible candidates. A wrong map assignment therefore changes the roster used for seeding.',path:manager,line:1382}]);
addNotes('monsters',[{text:'PopulateMapMobs reads Id, NameId, Look and Grades to build the monster data dictionary. A template alone does not make it eligible: the subarea roster and roaming/boss filters still apply.',path:manager,line:1314}]);
addNotes('characteritems',[{text:'SaveItemPosition updates Position and optionally Effects only where both Uid AND CharacterId match. A server-side modification must preserve ownership and synchronize runtime equipment state; do not identify a row by template alone.',path:manager,line:4173}]);
addNotes('characterquests',[{text:'SaveQuestProgress calls EnsureQuestCompletedAtColumn before persisting progress. The migration checks PRAGMA table_info and adds CompletedAt when absent. A bundled/CREATE schema is not necessarily the effective schema.',path:manager,line:5581},{text:'Deleting progress is scoped to CharacterId and QuestId. Do not force quest objectives in SQL without checking the server quest conditions and UI state.',path:manager,line:5562}]);
const renderColumns=(s)=>s.columns.map(c=>`| ${c.name} | ${c.type||'—'} | ${c.notNull?'yes':'no'} | ${c.primaryKeyPosition||'—'} | ${c.default==null?'—':String(c.default).replaceAll('|','\\|').replaceAll('\n',' ')} |`).join('\n');
const renderSchema=(s)=>`| Column | Type | NOT NULL flag | PK position | Default |\n|---|---|---|---|---|\n${renderColumns(s)}\n\nForeign keys: ${s.foreignKeys.length?s.foreignKeys.map(f=>`${f.from} → ${f.table}.${f.to} (${f.onDelete})`).join('; '):'none in this schema'}\n\nIndexes: ${s.indexes.length?s.indexes.map(i=>`${i.name} (${i.columns.map(c=>c??'expression').join(', ')})${i.unique?' UNIQUE':''}${i.partial?' PARTIAL':''}`).join('; '):'none in this schema'}\n`;
const refMark=(r)=>`- ${r.operation||'CREATE'} — [${r.path}:${r.line}](${sourceLink(r.path,r.line)})${r.method?` — \`${r.method.name}\``:''}${r.test?' (test source; not executed)':''}${r.fragment?` — \`${r.fragment.replaceAll('`','') }\``:''}`;
const selected=[];const names=[...tableMap.values()].sort((a,b)=>a.name.localeCompare(b.name));
for(const t of names){const key=slug(t.name);const prod=t.declarations.filter(d=>!d.test);const tested=t.declarations.filter(d=>d.test);const status=t.bundled?'bundled-world':prod.length?'code-ddl':'test-only';
  // Collapse identical schemas without collapsing distinct production/test variants.
  const variants=new Map();for(const d of t.declarations){const k=JSON.stringify([d.test,d.schema]);if(!variants.has(k))variants.set(k,{schema:d.schema,test:d.test,locations:[]});variants.get(k).locations.push({path:d.path,line:d.line,method:d.method,test:d.test});}const vs=[...variants.values()];
  const sample=[];for(const operation of ['READ','WRITE','DDL','MIGRATION','INDEX']){for(const r of t.refs.filter(r=>!r.test&&r.operation===operation).slice(0,3))sample.push(r)}for(const r of t.refs.filter(r=>r.test).slice(0,3))sample.push(r);
  const data={name:t.name,status,sourceCommit:sha,bundledWorldSchema:t.bundled,codeVariants:vs,referenceCount:t.refs.length,sampleReferences:sample,fullReferences:`../references/${key}.json`,lifecycle:t.notes};
  writeSql(`tables/${key}.json`,json(data));writeSql(`references/${key}.json`,json({table:t.name,sourceCommit:sha,staticLiteralCandidates:t.refs}));
  let body=`# ${t.name} — SQL / SQLite\n\nCommit: ${sha}. Evidence: **${status}**. [JSON](./${key}.json) | [all static SQL references](../references/${key}.json).\n\n`;
  if(t.bundled)body+=`## Bundled world.db schema\nRead-only metadata from [datos/world.zip](${dbLink}); not a running server or migrated schema.\n\n${renderSchema(t.bundled)}\n`;
  if(vs.length){body+=`## Static CREATE TABLE variants\nEach literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.\n\n`;for(const v of vs.slice(0,3)){const same=t.bundled&&JSON.stringify(v.schema.columns)===JSON.stringify(t.bundled.columns)&&JSON.stringify(v.schema.foreignKeys)===JSON.stringify(t.bundled.foreignKeys);body+=`### ${v.test?'Test fixture':'Non-test source'}\n${v.locations.slice(0,4).map(refMark).join('\n')}\n\n${same?'Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.':renderSchema(v.schema)}\n`};if(vs.length>3)body+=`Additional variants: see [JSON](./${key}.json).\n`}
  if(t.notes.length)body+=`## Verified lifecycle notes\n${t.notes.map(n=>`- ${n.text} [Source](${sourceLink(n.path,n.line)})`).join('\n')}\n\n`;
  body+=`## Static SQL read/write/migration candidates (${t.refs.length})\n${sample.map(refMark).join('\n')||'No recognized literal SQL occurrence.'}\n\nOnly a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.\n\n## Read-only diagnosis\n\`\`\`sql\nPRAGMA table_info(${quoted(t.name)});\nSELECT COUNT(*) FROM ${quoted(t.name)};\n\`\`\`\nCompare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.\n`;
  if(key==='npcspawns')body+=`\n### Targeted NPC placement check\n\`\`\`sql\nSELECT Id, MapId, NpcId, CellId, Orientation\nFROM NpcSpawns WHERE NpcId = :npcId;\n\`\`\`\nBind the reported NPC ID. An absent row does not prove a missing NPC; placements from content are merged separately. See [NPC diagnosis](../../debug-v216/fr/diag-npc-visibility.md).\n`;
  if(key==='mapmobs')body+=`\n### Targeted monster placement check\n\`\`\`sql\nSELECT MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :mapId;\nSELECT m.MapId, m.SubAreaId, s.Monsters FROM MapSubareas m JOIN Subareas s ON s.Id = m.SubAreaId WHERE m.MapId = :mapId;\n\`\`\`\nCompare seed groups to the roster, and then inspect runtime pool/caches. See [monster diagnosis](../../debug-v216/fr/diag-monster-spawn.md).\n`;
  writeSql(`tables/${key}.md`,body);selected.push({name:t.name,key,status,columns:(t.bundled?.columns??prod[0]?.schema.columns??tested[0]?.schema.columns??[]).length,refs:t.refs.length,methods:t.refs.filter(r=>r.method).length,variants:vs.length});
}
const status={version:'V217 SQL atlas',sourceCommit:sha,sourceFilesScanned:allSource.length,bundledWorldTables:tables.length,confirmedSchemaEntries:selected.length,codeOnly:selected.filter(x=>x.status==='code-ddl').length,testOnly:selected.filter(x=>x.status==='test-only').length,staticReferences:selected.reduce((a,x)=>a+x.refs,0),methodMapped:selected.reduce((a,x)=>a+x.methods,0),rejectedDdl:rejected.length,unconfirmedReferenceNames:referenceOnly.size,runtimeTests:false,sourceArchive:'Upstream archive labelled with the pinned SHA; schema from nested world.zip, parsed source declarations and static references. No runtime database migration or gameplay data inspected.'};
writeSql('status.json',json(status));writeSql('catalog.json',json(selected));writeSql('unconfirmed-references.json',json([...referenceOnly].map(([name,locs])=>({name,count:locs.size,sample:[...locs].slice(0,3)})).sort((a,b)=>a.name.localeCompare(b.name))));writeSql('unparsed-ddl.json',json(rejected));
const groups=new Map();for(const x of selected){const k=x.key[0];if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
for(const [k,g] of groups)writeSql(`names/${k}.md`,`# SQL tables starting with ${k.toUpperCase()}\n\n${g.map(x=>`- [${x.name}](../tables/${x.key}.md) — ${x.status}, ${x.columns} cols, ${x.refs} static refs`).join('\n')}\n`);
const translations={fr:['Atlas SQL — V217','Si le nom de la table est connu, ouvre directement une seule fiche : `tables/<nom en minuscules>.md` (ou `.json`). Sinon choisis une lettre. Ne charge pas tout le catalogue.','Schéma livré = métadonnées SQLite vérifiées dans world.db du commit, pas la base migrée en production. Code DDL = déclaration statique analysée isolément; les variantes de test ne prouvent pas le schéma serveur. Les références sont des candidats statiques issus de chaînes SQL, et les méthodes sont jointes par position source. Aucune exécution du serveur.','Noms de tables'],en:['SQL atlas — V217','If the table name is known, open exactly one card: `tables/<lowercase-name>.md` (or `.json`). Otherwise choose a letter. Do not fetch the complete catalogue.','Bundled schema = SQLite metadata read from world.db of the pinned archive, not a migrated production DB. Code DDL = isolated parsed declaration; test variants are not server proof. References are static literal candidates; methods are joined by source position. No server execution.','Table names'],es:['Atlas SQL — V217','Si conoces la tabla, abre solo una ficha: `tables/<nombre en minúsculas>.md` (o `.json`). Si no, elige una letra. No cargues todo el catálogo.','Esquema incluido = metadatos SQLite de world.db del commit, no una base migrada. DDL = declaración estática analizada de forma aislada; las variantes de pruebas no demuestran el esquema del servidor. Referencias estáticas; métodos vinculados por posición. Sin ejecutar el servidor.','Nombres de tablas']};
for(const [lang,[heading,instruction,warning,label]] of Object.entries(translations)){writeSql(`index-${lang}.md`,`# ${heading}\n\n${instruction}\n\n${warning}\n\nCommit ${sha}. [Status](status.json) | [Machine catalog](catalog.json).\n\n## ${label}\n${[...groups].map(([k,g])=>`[${k.toUpperCase()} (${g.length})](names/${k}.md)`).join(' · ')}\n\nExample: [NpcSpawns](tables/npcspawns.md) | [NpcTemplates](tables/npctemplates.md).\n`)}
// Hook into the existing routing without replacing V216 graphs or audit claims.
const docsPublic=path.join(docs,'public');const read=(rel)=>fs.readFileSync(path.join(docsPublic,rel),'utf8');
const llms=read('llms.txt').replace('# JondoEmu Docs - V216 AI-first debugging','# JondoEmu Docs - V216 AI-first debugging + V217 SQL atlas');
write('public/llms.txt',llms.replace(/^3\. Open the pinned/m,'SQL: after choosing a route, if storage is relevant, open exactly one [FR](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/sql-v217/index-fr.md) | [EN](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/sql-v217/index-en.md) | [ES](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/sql-v217/index-es.md) table card. Known table: `https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/sql-v217/tables/<lowercase-name>.md`. The bundled schema is not the migrated live schema; verify actual PRAGMA before a write. GitHub fallback: https://github.com/bravoooo32/JondoEmu-Docs/tree/main/public/docs/ai/sql-v217.\n3. Open the pinned'));
let linkedCards=0,tableLinks=0;
const routeHints={'diag-quest-stuck.md':['characterquests'],'diag-loot.md':['characteritems','itemtemplates'],'diag-player-presence.md':['characters']};
const intro={fr:'ouvre une seule fiche si les données sont concernées.',en:'open one card when storage is involved.',es:'abre una sola ficha si intervienen datos.'};
for(const lang of ['fr','en','es']){
  const rel=`docs/ai/debug-v216/index-${lang}.md`;const content=read(rel);const first=content.indexOf('\n');
  write(`public/${rel}`,content.slice(0,first+1)+`\n[SQL / SQLite V217](../sql-v217/index-${lang}.md) — ${intro[lang]}\n`+content.slice(first+1));
  const folder=path.join(docsPublic,`docs/ai/debug-v216/${lang}`);
  for(const f of fs.readdirSync(folder).filter(x=>x.endsWith('.md'))){
    const rel=`docs/ai/debug-v216/${lang}/${f}`;const c=read(rel);
    const sec=c.match(/(## (?:Données et stockage|Data and persistence|Data and storage|Datos y persistencia|Datos y almacenamiento)[^\n]*\n)([\s\S]*?)(?=\n## |$)/i)||c.match(/^(Données|Data|Datos)\s*:\s*([^\r\n]*)/im);
    const declared=sec?[...sec[2].matchAll(/\b[A-Za-z_][A-Za-z0-9_]*\b/g)].map(m=>ci(m[0])):[];
    const found=[...new Set([...declared,...(routeHints[f]||[])])].filter(x=>tableMap.has(x)&&tableMap.get(x).bundled||tableMap.has(x)&&tableMap.get(x).declarations.some(d=>!d.test));
    if(!found.length)continue;
    const insert=`\nSQL V217: ${found.map(k=>`[${tableMap.get(k).name}](../../sql-v217/tables/${slug(tableMap.get(k).name)}.md)`).join(' · ')}\n`;
    write(`public/${rel}`,sec?c.replace(sec[0],sec[0].trimEnd()+'\n'+insert+'\n'):c+'\n'+insert);
    linkedCards++;tableLinks+=found.length;
  }
}
status.linkedRouteCards=linkedCards;status.tableLinks=tableLinks;writeSql('status.json',json(status));
console.log(JSON.stringify(status,null,2));
