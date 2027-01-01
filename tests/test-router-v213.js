const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..'), page=fs.readFileSync(path.join(root,'public/docs/fast-router-v213.html'),'utf8'), routes=JSON.parse(fs.readFileSync(path.join(__dirname,'routes-v213.json'),'utf8')).routes;
const catalog=page.match(/<script type="application\/json" id="catalog">([\s\S]*?)<\/script>/)[1], script=page.match(/<\/script><script>([\s\S]*?)<\/script>/)[1];
const els={};
function element(){return {textContent:'',value:'',children:[],append(...x){this.children.push(...x)},replaceChildren(){this.children=[]},addEventListener(){}}}
for(const id of ['catalog','lang','q','heading','subtitle','q-label','note','index','fallback','results','status'])els[id]=element();
els.catalog.textContent=catalog;els.lang.value='fr';const context={document:{getElementById:id=>els[id],documentElement:{},createElement:()=>element()}};
vm.createContext(context);vm.runInContext(script,context);assert.equal(els.results.children.length,10);
for(const r of routes)for(const [lang,query] of Object.entries(r.case)){els.lang.value=lang;els.q.value=query;vm.runInContext('render()',context);const first=els.results.children[0].children[0];assert.equal(first.href,'ai/fast/'+lang+'/'+r.id+'.md');assert.ok(fs.existsSync(path.join(root,'public/docs',first.href)));assert.equal(context.document.documentElement.lang,lang)}
for(const lang of ['fr','en','es']){els.lang.value=lang;els.q.value='xyz987 qqq';vm.runInContext('render()',context);assert.equal(els.results.children.length,0);assert.equal(els.fallback.href,'ai/functional-'+lang+'.md')}
console.log('PASS actual JS in simulated DOM: 30 FR/EN/ES queries, 3 no-match queries, 10 initial links, and language/fallback navigation.');
