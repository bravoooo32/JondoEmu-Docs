import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const [upstream,docs,out]=process.argv.slice(2).map(p=>path.resolve(p));
assert(upstream&&docs&&out,'Usage: node build-debug-v219.mjs <pristine pinned upstream> <V218 docs> <overlay>');
const sha='41ae9815d52d44d9ccd346810010acb5da96aea5';
const root='public/docs/ai/debug-v219', old='public/docs/ai/debug-v216', langs=['fr','en','es'];
const read=(p,base=docs)=>fs.readFileSync(path.join(base,p),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const write=(p,s)=>{const f=path.join(out,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s.endsWith('\n')?s:s+'\n');};
const jwrite=(p,x)=>write(p,JSON.stringify(x,null,2));
const url=(p,l)=>'https://github.com/Keka-Bron/JondoEmu/blob/'+sha+'/'+p+'#L'+l;
const handler='Jondo.Unity.Server/Handlers/GuildHandler.cs', store='Jondo.Unity.Server/Managers/GuildStore.cs', activity='Jondo.Unity.Server/Managers/GuildActivity.cs',
 protocol='Jondo.Unity.Protocol.Game/InteractionMessages.cs', dispatch='Jondo.Unity.Server/Network/GuildDispatch.cs',
 messages='Jondo.Unity.Protocol.Game/Messages.cs', watcher='Jondo.Unity.Server/Handlers/GuildMissionWatcher.cs',
 db='Jondo.Unity.Server/Managers/DatabaseManager.cs', reqTest='Jondo.Unity.Tests/World/GuildRequestTests.cs',
 flowTest='Jondo.Unity.Tests/World/GuildStateFlowTests.cs', storeTest='Jondo.Unity.Tests/World/GuildTests.cs',
 activityTest='Jondo.Unity.Tests/World/GuildActivityTests.cs', codecTest='Jondo.Unity.Protocol.Game.Tests/ReviewedCandidateMappingsTests.cs';
const lines=p=>read(p,upstream).split('\n');
function anchor(p,needle,start=1,end=Infinity){let a=lines(p),matches=[];for(let i=start-1;i<Math.min(end,a.length);i++)if(a[i].includes(needle))matches.push(i+1);assert.equal(matches.length,1,p+': '+needle+' '+matches);return {path:p,line:matches[0],source:needle,url:url(p,matches[0])};}
const h=anchor(handler,'public static async Task ContributeAsync(');
const hEnd=h.line+40;
const guards=[
 ['count','if (request.ContributionCount is not (0 or 1)) return;', 'request.ContributionCount is neither 0 nor 1','Le nombre doit être 0 ou 1 ; un lot de 2 à 5 est rejeté.','Only 0 and 1 are accepted; batches 2–5 are rejected.','Solo se admite 0 o 1; los lotes de 2 a 5 se rechazan.'],
 ['membership','if (guild == null) return;','character missing or not a guild member','Personnage absent ou hors guilde.','Character missing or not a guild member.','Personaje ausente o sin gremio.'],
 ['funds','if (session.State.Kamas < GuildStore.ContributionKamas) return;','insufficient personal kamas for one unit','Solde inférieur à 10 000 kamas.','Balance below 10,000 kamas.','Saldo inferior a 10 000 kamas.'],
 ['tier','if (!GuildActivity.Of(guild.Id, now).HasActivity) return;','no weekly activity tier','Aucun palier d’activité choisi.','No activity tier chosen.','Sin tramo de actividad elegido.'],
 ['quota','if (left < 0) return;','GuildStore.Contribute returned -1','Aucune contribution restante (retour -1 du stockage).','No contributions remaining (store returns -1).','Sin aportaciones restantes (el almacén devuelve -1).']
].map(([id,needle,condition,fr,en,es])=>({id:'guild-contribution-'+id,route:'diag-guild-contribution',method:'GuildHandler.ContributeAsync',condition,location:anchor(handler,needle,h.line,hEnd),status:'verified-static-early-return',effect:'no success event emitted by this handler on this path',description:{fr,en,es}}));
const refs={
 request:anchor(protocol,'record GuildContributionRequest(int ContributionCount)'),
 dispatch:anchor(dispatch,'case GuildContributionRequest contribution:'),
 handler:h,
 countGuard:guards[0].location,
 constants:anchor(store,'public const int ContributionKamas = 10000;'),
 allowance:anchor(store,'public static int ContributionsLeft(long characterId)'),
 persist:anchor(store,'public static int Contribute(long characterId, long guildId)'),
 week:anchor(store,'public static string WeekOf(DateTimeOffset when)'),
 guildTable:anchor(store,'CREATE TABLE IF NOT EXISTS Guilds ('),
 contributionsTable:anchor(store,'CREATE TABLE IF NOT EXISTS GuildContributions ('),
 activity:anchor(activity,'public static Credited Credit('),
 tokens:anchor(activity,'public const int ContributionTokens = 10;'),
 activityCap:anchor(activity,'int given = Math.Clamp(TokenCapOf(guild)'),
 reward:anchor(watcher,'public static async Task GiveTokensAsync('),
 save:anchor(db,'internal static void SaveCharacter(SessionState state)'),
 result:anchor(messages,'record GuildContributionResultEvent(long Kamas'),
 left:anchor(messages,'record GuildContributionLeftEvent(int ContributionLeft)'),
 oldTest:anchor(reqTest,'public async Task Tier_preserves_both_lists_and_reply_uid_and_unsupported_counts_do_not_charge('),
 singleTest:anchor(flowTest,'public async Task Contribution_keeps_result_then_typed_allowance_then_milestone_header'),
 quotaTest:anchor(storeTest,'public void Contributions_feed_the_guild_kamas_and_the_shop_spends_them('),
 capTest:anchor(activityTest,'public void Activity_gives_tokens_points_and_milestones('),
 codecTest:anchor(codecTest,'public void Contribution_counter_moves_from_tag_two_to_tag_three(')
};
const title={fr:'Contribution de kamas de guilde : MAX / validation sans effet',en:'Guild kamas contribution: MAX / confirmation does nothing',es:'Aportación de kamas al gremio: MAX / confirmar no hace nada'};
const keywords={fr:['contribution de guilde','contribution de kamas','kamas guilde','kamas de guilde','don de guilde','don multiple','contribution max','max guilde','max ne fonctionne pas','valider sans effet','contributions restantes','GuildContributionRequest','ContributionCount','ContributeAsync'],en:['guild contribution','guild kamas','kamas guild','guild donation','max contribution','maximum contribution','batch donation','confirm does nothing','participate with the max','GuildContributionRequest','ContributionCount','ContributeAsync'],es:['aportación de gremio','aportacion de gremio','kamas de gremio','donación de gremio','aportación máxima','contribución máxima','max gremio','confirmar no hace nada','GuildContributionRequest','ContributionCount','ContributeAsync']};
const id='diag-guild-contribution';
const sqlTables=['GuildContributions','Guilds','Characters','GuildMembers','GuildActivityWeeks','GuildTokenWeeks'];
const card={
 id,commit:sha,status:'source-reviewed-runtime-unverified',profile:'default; confirm exact client profile; no multi-contribution client capture',
 title,keywords,knownLimitation:'Pinned upstream accepts only ContributionCount 0 or 1; 0 means one legacy donation. Request count > 1 is silently rejected. This is not established by a client packet in the bug report.',
 path:['GuildContributionRequest','GuildDispatch','GuildHandler.ContributeAsync','GuildStore.Contribute','DatabaseManager.SaveCharacter','GuildActivity.Credit','GuildMissionWatcher.GiveTokensAsync','GuildContributionResultEvent','GuildContributionLeftEvent'],
 guards,refs,tables:sqlTables,amounts:{perUnitPersonalKamas:10000,perUnitGuildKamas:10,perUnitTokens:10,perUnitActivityPoints:100,maxUnitsPerWeek:5},testStatus:'Existing tests read; none executed for this documentation. The companion fix changes the old test expectation; the audited commit is unmodified.',
 proposedFix:'Validate entire count, normalize legacy zero, check funds and weekly quota, update GuildContributions and Guilds atomically, scale all costs/rewards and validate aggregate result amount with client. Character save and reward writes remain separate in the minimal patch.',
 runtimeEvidenceNeeded:['Exact client profile and request count','one-unit vs MAX reproduction','wallet, weekly allowance and guild balance before/after','server logs; no credentials'],
 };
jwrite(root+'/cards/'+id+'.json',card);
jwrite(root+'/silent-rejects.json',{version:'V219',commit:sha,coverage:'Initial curated set: five statically verified guard clauses in GuildHandler.ContributeAsync only; not exhaustive; no runtime trace.',guards});
const copy={
 fr:{
 summary:'MAX sélectionne plusieurs unités (exemple : 4 unités = 40 000 kamas), puis Valider ne produit aucun effet. Au commit audité, tout nombre autre que 0 ou 1 est rejeté sans réponse de succès. Le test existant impose même le refus de 2. La valeur réellement envoyée par le client reste à capturer.',
 flow:'Requête typée → dispatch → vérifications du handler → compteur et solde de guilde → sauvegarde du personnage → activité, jetons et événements de réponse. Le code s’arrête avant toute mutation si la première garde rejette le lot.',
 data:'1 unité = 10 000 kamas personnels, 10 kamas de guilde, 10 jetons et 100 points d’activité (plafonds applicables). Max 5 unités par semaine, remise à zéro mardi selon WeekOf. Contrôler le schéma SQLite réel et les valeurs avant/après; ne pas modifier la base pour contourner le quota.',
 evidence:'Comparer 1 puis MAX avec un palier déjà choisi et un solde suffisant; recueillir client exact, nombre décodé, compteur restant et soldes avant/après. Si aucune requête n’arrive au handler, diagnostiquer le protocole. Ne pas conclure du screenshot seul.',
 fix:'Correctif proposé (non présent dans le commit référencé) : normaliser 0→1, valider 1…5 et le quota restant, vérifier le coût total, mettre à jour le compteur et le crédit de guilde dans la même transaction, multiplier les points/jetons et préserver le plafonnement. Vérifier le sens de Kamas du résultat agrégé avec une vraie capture client. La sauvegarde du personnage et les récompenses restent des opérations séparées dans le patch minimal.',
 tests:'Le test historique refuse 2; adapter uniquement cette attente. Ajouter MAX=4 après une unité, refus sans débit si solde/quota insuffisant, valeurs négatives/hors limite, persistance, remise à zéro et plafonds. Aucun test C# ou client exécuté dans cette fiche.',
 heading:['Cause vérifiée (statique)','Chemin du code','Rejets silencieux identifiés','Données et stockage','Preuves à recueillir','Correctif minimal proposé','Tests existants (lus, non exécutés)','Limites']
 },en:{
 summary:'MAX selects several units (example: 4 units = 40,000 kamas), then Confirm has no effect. At the audited commit, any count other than 0 or 1 returns without a success response. The existing test even requires rejection of 2. The actual request sent by the client still needs capture.',
 flow:'Typed request → dispatch → handler checks → guild allowance and balance → character save → activity, tokens and response events. The first guard rejects the batch before mutation.',
 data:'One unit costs 10,000 personal kamas and grants 10 guild kamas, 10 tokens and 100 activity points (caps apply). At most 5 units weekly; Tuesday reset via WeekOf. Confirm live SQLite schema and pre/post values; do not modify the database to bypass the allowance.',
 evidence:'Compare 1 and MAX with a selected activity tier and enough kamas; collect exact client, decoded count, allowance and balances before/after. If the handler never receives the request, diagnose the protocol. A screenshot does not establish the packet.',
 fix:'Proposed fix (not present at the pinned commit): normalize 0→1, validate 1…5 and remaining allowance, check total cost, update allowance and guild credit in one transaction, scale points/tokens while preserving caps. Verify the aggregated result Kamas field against a real client capture. Character save and reward operations remain separate in the minimal patch.',
 tests:'Historical test rejects 2; adapt only that expectation. Add MAX=4 after one unit, no debit for insufficient funds/allowance, negative/out-of-range values, persistence, reset and caps. No C# or client test executed in this card.',
 heading:['Verified cause (static)','Source path','Identified silent returns','Data and persistence','Evidence to collect','Proposed minimal fix','Existing tests (read, not run)','Limits']
 },es:{
 summary:'MAX selecciona varias unidades (ejemplo: 4 unidades = 40 000 kamas), pero Confirmar no hace nada. En el commit auditado, cualquier cantidad distinta de 0 o 1 retorna sin respuesta de éxito. La prueba existente exige rechazar 2. Falta capturar la solicitud real del cliente.',
 flow:'Solicitud tipada → despacho → validaciones → cuota y saldo del gremio → guardado del personaje → actividad, fichas y eventos de respuesta. La primera condición rechaza el lote antes de modificar el estado.',
 data:'Una unidad cuesta 10 000 kamas personales y da 10 kamas de gremio, 10 fichas y 100 puntos de actividad (con límites). Máximo 5 unidades semanales; reinicio el martes mediante WeekOf. Confirmar esquema SQLite real y valores antes/después; no modificar la base para eludir la cuota.',
 evidence:'Comparar 1 y MAX con actividad elegida y saldo suficiente; recopilar cliente exacto, cantidad decodificada, cuota y saldos antes/después. Si la solicitud no llega al handler, diagnosticar protocolo. La captura de pantalla no prueba el paquete.',
 fix:'Corrección propuesta (no presente en el commit fijado): normalizar 0→1, validar 1…5 y cuota restante, verificar coste total, actualizar cuota y crédito de gremio en una transacción, multiplicar puntos/fichas conservando límites. Verificar el campo Kamas del resultado agregado con una captura real. El guardado del personaje y las recompensas siguen siendo operaciones separadas en el parche mínimo.',
 tests:'La prueba histórica rechaza 2; adaptar solo esa expectativa. Añadir MAX=4 tras una unidad, rechazo sin débito por saldo/cuota insuficiente, negativos/fuera de rango, persistencia, reinicio y límites. No se ejecutó ninguna prueba C# ni de cliente.',
 heading:['Causa verificada (estática)','Ruta del código','Retornos silenciosos identificados','Datos y persistencia','Evidencia necesaria','Corrección mínima propuesta','Pruebas existentes (leídas, no ejecutadas)','Límites']
 }};
const link=(ref,label)=>'['+(label||ref.path.split('/').at(-1)+':'+ref.line)+']('+ref.url+')';
for(const lang of langs){
 const x=copy[lang], hd=x.heading;
 let text='# '+title[lang]+'\n\n**V219 · '+sha+' · source-reviewed-runtime-unverified**\n\n## '+hd[0]+'\n'+x.summary+'\n\n'+link(refs.countGuard,'GuildHandler.ContributeAsync / ContributionCount')+'\n\n## '+hd[1]+'\n'+x.flow+'\n\n';
 for(const key of ['request','dispatch','handler','persist','save','activity','reward','result','left'])text+='- '+link(refs[key])+' — '+refs[key].source.trim()+'\n';
 text+='\n## '+hd[2]+'\n'+guards.map(g=>'- '+link(g.location,g.id)+' — '+g.description[lang]).join('\n')+'\n\n## '+hd[3]+'\n'+x.data+'\n\n';
 text+=sqlTables.map(t=>'[`'+t+'`](../../sql-v217/tables/'+t.toLowerCase()+'.md)').join(' · ')+'\n\n'+[refs.constants,refs.allowance,refs.week,refs.activityCap,refs.tokens].map(r=>link(r)).join(' · ')+'\n\n## '+hd[4]+'\n'+x.evidence+'\n\n## '+hd[5]+'\n'+x.fix+'\n\n## '+hd[6]+'\n'+x.tests+'\n';
 for(const key of ['oldTest','singleTest','quotaTest','capTest','codecTest'])text+='- '+link(refs[key])+' — '+refs[key].source.trim()+'\n';
 text+='\n## '+hd[7]+'\nStatic source evidence only; no live data, client capture, game execution or compiled verification. [JSON](../cards/'+id+'.json) · [silent-return catalogue](../silent-rejects.json).\n';
 write(root+'/'+lang+'/'+id+'.md',text);
}
const oldRoutes=JSON.parse(read(old+'/routes.json'));assert.equal(oldRoutes.commit,sha);assert.equal(oldRoutes.routes.length,23);
const inherited=oldRoutes.routes.map(r=>({...r,cards:Object.fromEntries(langs.map(l=>[l,'../debug-v216/'+r.cards[l]])),graph:'../debug-v216/'+r.graph,graphJson:'../debug-v216/'+r.graphJson}));
const route={id,kind:'diagnostic',title,keywords,cards:Object.fromEntries(langs.map(l=>[l,l+'/'+id+'.md'])),cardJson:'cards/'+id+'.json',silentRejects:'silent-rejects.json',priority:'specialized',status:card.status};
jwrite(root+'/routes.json',{version:'V219',commit:sha,profile:'default',routingRule:'Specific guild contribution intent takes precedence over generic diag-protocol, loot or validation; match phrases in any language, choose one card. Inherited routes point to unmodified V216 cards.',routes:[route,...inherited]});
for(const lang of langs){
 let index=read(old+'/index-'+lang+'.md').replace('V216 -','V219 -');
 index=index.replace(/\]\(([^)]+)\)/g,(m,target)=>target.startsWith('../')||/^(https?:|#)/.test(target)||target==='routes.json'?m:'](../debug-v216/'+target+')');
 const intro={fr:'Priorité : une demande de don/contribution de guilde (même « MAX ne fait rien ») prime sur le diagnostic générique protocole ou butin.',en:'Priority: guild contribution/donation intent (even “MAX does nothing”) wins over generic protocol or loot troubleshooting.',es:'Prioridad: aportación/donación al gremio (incluso «MAX no hace nada») prevalece frente al diagnóstico genérico de protocolo o botín.'}[lang];
 index=index.replace('## diagnostic\n','## diagnostic\n\n'+intro+'\n\n- ['+title[lang]+']('+lang+'/'+id+'.md) - '+keywords[lang].join(', ')+'\n');
 index+='\n[V219 scope](status.md) · [silent-return catalogue (JSON)](silent-rejects.json).\n';
 write(root+'/index-'+lang+'.md',index);
}
write(root+'/status.md','# V219 scope\n\nPinned upstream: '+sha+'. 23 V216 routes retained without changes; one added trilingual route (24 routes), five reviewed silent returns in GuildHandler.ContributeAsync. No new Roslyn audit, no runtime/game/AI benchmark claim. Historical audit remains [V216](../debug-v216/status.md).');
let entry=read('public/llms.txt').replace('# JondoEmu Docs - V216 debugging + V217 SQL + V218 effects and mod routing','# JondoEmu Docs - V219 symptom routing + V218 effects + V217 SQL + V216 audit').replaceAll('debug-v216/index-','debug-v219/index-');
entry=entry.replace('2. Open one matching card.','2. Open one matching card. Prefer the specific guild-contribution/MAX route over generic protocol or loot. If a machine index is preferred, use [routes.json](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/debug-v219/routes.json) INSTEAD of a language index, not in addition.');
entry=entry.replace('If Pages access fails, use the same paths in https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/debug-v216/.','If Pages is inaccessible or serves an older release, use the matching GitHub V219 paths above (V216 fallback cards remain unchanged).');
entry=entry.replace('For changes, read its bounded V215 graph card only if needed.','For changes, read a bounded graph card only if linked by the chosen card and needed.').replace('[Coverage and limits](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/debug-v216/status.md)','[V219 scope](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/debug-v219/status.md)');
assert(entry.includes('debug-v219/index-fr.md'));assert(entry.includes('sql-v217/index-fr.md'));assert(entry.includes('effects-v218/index-fr.md'));
write('public/llms.txt',entry);
write('public/docs/ai/llms.txt','# V219\n\nUse the [main AI entry](https://bravoooo32.github.io/JondoEmu-Docs/llms.txt) or [GitHub entry](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/llms.txt).');
write('AGENTS.md',read('AGENTS.md')+'\n## V219 symptom routing and silent returns\nStart with [V219 FR](public/docs/ai/debug-v219/index-fr.md), [EN](public/docs/ai/debug-v219/index-en.md) or [ES](public/docs/ai/debug-v219/index-es.md). Select one card; prefer the specific guild contribution MAX symptom over generic protocol. The new [catalogue](public/docs/ai/debug-v219/silent-rejects.json) contains five source-checked silent returns, not an exhaustive audit. Never infer runtime behavior from guards alone.\n');
let readme=read('README.md');
readme=readme.replace(/^# JondoEmu-Docs\n/,m=>m+'\n## V219 — Debug : contributions de guilde et retours silencieux\n\nCommencer par [llms.txt](public/llms.txt), puis **un seul index** : [FR](public/docs/ai/debug-v219/index-fr.md) · [EN](public/docs/ai/debug-v219/index-en.md) · [ES](public/docs/ai/debug-v219/index-es.md). Le nouveau diagnostic MAX renvoie directement au guard et aux tests du commit audité. V216/V217/V218 restent disponibles. [Périmètre](public/docs/ai/debug-v219/status.md).\n');
write('README.md',readme);
const html=read('public/docs/how-to-use-ai.html');
write('public/docs/how-to-use-ai.html',html.replace('<section aria-labelledby="resources-title">','<section aria-label="V219 AI route"><h2>V219 · symptom routing</h2><p><a href="ai/debug-v219/index-fr.md">FR</a> · <a href="ai/debug-v219/index-en.md">EN</a> · <a href="ai/debug-v219/index-es.md">ES</a> — Guild contributions / MAX; choose one index and one card.</p></section><section aria-labelledby="resources-title">'));
console.log('Generated 24 routes (23 inherited, 1 new), 3 new localizations and 5 source-validated early returns.');

