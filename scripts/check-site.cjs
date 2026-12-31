/* No-dependency static render smoke test. It executes site scripts with a minimal
   DOM shim, checks all bilingual routes and validates local image references.
   It is not a real browser/layout or screenshot test. */
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const nodes=new Map();
function byId(id){
 if(!nodes.has(id))nodes.set(id,{
  innerHTML:'',textContent:'',value:'',src:'',alt:'',attributes:{},handlers:{},
  addEventListener(type,callback){this.handlers[type]=callback},
  setAttribute(k,v){this.attributes[k]=v},
  focus(){},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}
 });
 return nodes.get(id);
}
const sandbox={
 console,location:{hash:'#world'},localStorage:{getItem(){return null},setItem(){}},
 document:{getElementById:byId,documentElement:{lang:'en'},title:'',querySelector(){return null}},
 window:{addEventListener(){},scrollTo(){}}
};
const ctx=vm.createContext(sandbox);
for(const file of ['content.js','public.js','factions.js','codex.js','campaign.js','app.js']) vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const run=(code)=>vm.runInContext(code,ctx);
const routes=Array.from(run(`['world','history','guild','factions','realms','races','classes','class-hunter','figures','art','expeditions',...RACE_ORDER.map(x=>'race-'+x),...CLASS_ORDER.map(x=>'class-'+x),...FIGURES.map(x=>'figure-'+x.id),...CAMPAIGN.map(x=>'expedition-'+x.id)]`));
assert.equal(run('CLASS_ORDER.length'),12);
assert.equal(run('RACE_ORDER.length'),10);
assert.equal(run('CAMPAIGN.length'),5);
assert.equal(run('CLASS_ORDER.includes("ranger")'),true);
assert.equal(run('CLASS_ORDER.includes("hunter")'),false);
assert.equal(run('Object.keys(PUBLIC_CLASSES).includes("ranger")'),true);
assert.equal(run('CLASS_ORDER.every(x=>PUBLIC_CLASSES[x]&&ICONS.classes[x])'),true);
assert.equal(run('RACE_ORDER.every(x=>CLASS_MATRIX[x]&&CLASS_MATRIX[x].allowed.every(c=>CLASS_ORDER.includes(c)))'),true);
assert.equal(run('FACTION_CODEX.every(f=>f.classes.every(c=>CLASS_ORDER.includes(c)))'),true);
assert.equal(run('FACTION_RELATIONS.every(r=>factionByKey(r.a)&&factionByKey(r.b))'),true);
const checked=new Set();
function verifyMarkup(html,label) {
 assert.match(html,/<h1(?:\s|>)/,label+' must render a page heading');
 assert.ok(!/\bundefined\b|\[object Object\]|src="null"/.test(html),label+' contains a broken value');
 for(const match of html.matchAll(/\bsrc="([^"]+)"/g)){
  const f=match[1];
  if(f.startsWith('assets/')) {
   assert.ok(fs.existsSync(path.resolve(root,f)),label+' missing '+f);
   checked.add(f);
  }
 }
 for(const match of html.matchAll(/href="#([^"]+)"/g)){
  const id=match[1];
  assert.ok(routes.includes(id)||id.startsWith('faction-')||id==='main',label+' invalid internal route '+id);
 }
}
let count=0;
for(const lang of ['en','ko']){
 byId('language').handlers.change({target:{value:lang}});
 for(const route of routes){
  sandbox.location.hash='#'+route;
  run('render()');
  verifyMarkup(byId('main').innerHTML,lang+' #'+route);
  assert.equal(sandbox.document.documentElement.lang,lang);
  assert.equal(byId('brand-logo').src,'assets/logo-'+lang+'.png');
  assert.ok(sandbox.document.title.includes(lang==='ko'?'레이드 택티카':'Raid Tactica'));
  assert.equal((byId('nav').innerHTML.match(/aria-current="page"/g)||[]).length,1);
  count++;
 }
 sandbox.location.hash='#classes';run('filter="healer"; render()');verifyMarkup(byId('main').innerHTML,lang+' class filter');
 run('filter="all"');
 sandbox.location.hash='#factions';run('factionFilter="fallen_powers"; render()');verifyMarkup(byId('main').innerHTML,lang+' faction filter');
 run('factionFilter="all"');
}
for(const f of ['assets/logo-en.png','assets/logo-ko.png','assets/favicon.svg'])assert.ok(fs.existsSync(path.resolve(root,f)));
console.log('PASS: '+count+' bilingual route renders; '+checked.size+' local image paths; class and faction data, filters, and brand switching.');
