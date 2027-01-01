const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..','public/docs');const html=fs.readFileSync(path.join(root,'impact-v214.html'),'utf8'),js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els={};function elem(tag){return {tag,textContent:'',value:'',className:'',hidden:false,children:[],handlers:{},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},addEventListener(k,f){this.handlers[k]=f},get lastChild(){return this.children.at(-1)}}}
for(const id of ['lang','heading','intro','method-label','topic-label','sql-label','search','sql-button','sql-note','warning','back','topic','stats','search-form','sql-form','method','sql','status','output'])els[id]=elem('div');els.lang.value='fr';
const document={getElementById:id=>els[id],documentElement:{},createElement:elem};
const fetch=async p=>{const f=path.join(root,p);return {ok:fs.existsSync(f),status:fs.existsSync(f)?200:404,json:async()=>JSON.parse(fs.readFileSync(f,'utf8'))}};
const ctx=vm.createContext({document,fetch,TextEncoder,console,encodeURIComponent,setTimeout});
vm.runInContext(js,ctx);
function text(e){return [e.textContent,...e.children.map(text)].join(' ')}
(async()=>{await new Promise(r=>setTimeout(r,10));assert(text(els.stats).includes('51'));for(const lang of ['fr','en','es']){els.lang.value=lang;vm.runInContext('language()',ctx);assert.equal(document.documentElement.lang,lang);assert.equal(els.topic.children.length,11)}
await vm.runInContext('navigate({type:"name",name:"RoomRoster"})',ctx);assert(text(els.output).includes('RoomRoster'));assert(text(els.output).includes('ComposeDungeonRoom'));assert.equal(els.status.textContent,'');
await vm.runInContext('navigate({type:"topic",id:"dungeon-archmonster"})',ctx);assert(text(els.output).includes('RoomRoster'));
await vm.runInContext('navigate({type:"sql",name:"CharacterItems"})',ctx);assert(text(els.output).includes('characteritems'));
await vm.runInContext('navigate({type:"name",name:"zzzzunknownXYZ"})',ctx);assert(text(els.output).includes('Sin resultado'));assert.equal(els.status.textContent,'');
await vm.runInContext('navigate({type:"method",id:59824})',ctx);assert(text(els.output).includes('RoomRoster'));assert(!els.back.hidden);
els.back.handlers.click();await new Promise(r=>setTimeout(r,10));assert(text(els.output).includes('Sin resultado'));
console.log('PASS actual JS in simulated DOM: language selector, exact method, calls/callers, topic, SQL, unknown, back.');})().catch(e=>{console.error(e);process.exit(1)});
