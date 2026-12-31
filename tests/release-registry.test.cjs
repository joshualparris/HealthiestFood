'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const R=require('../release-registry.js');
test('release selection is explicit, reversible and preserves unrelated browser data',()=>{
 const map=new Map([['good-food-test','keep']]);const s={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)};
 assert.equal(R.selected(s).id,'latest');assert.equal(R.choose(s,'untrusted'),false);
 for(const v of R.versions){assert.ok(R.choose(s,v.id));assert.equal(R.selected(s).id,v.id);assert.equal(map.get('good-food-test'),'keep');assert.ok(fs.existsSync(path.resolve(__dirname,'..',v.path)),v.path);}
 assert.ok(R.choose(s,'latest'));assert.deepEqual(R.prefs(s),{large:true,checks:true});R.savePrefs(s,{large:false,checks:true});assert.deepEqual(R.prefs(s),{large:false,checks:true});
});
test('historical frontends contain their own scripts, styles and settings escape route',()=>{
 for(const v of R.versions.filter(x=>x.id!=='latest')){const dir=path.dirname(path.resolve(__dirname,'..',v.path));for(const name of ['index.html','app.js','site.css','recipe-methods.js','recipe-timer-purposes.js','food-safety.js','timers.js'])assert.ok(fs.existsSync(path.join(dir,name)),name);
 const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');assert.ok(html.includes('../../settings.html')||fs.existsSync(path.join(dir,'settings.html')));assert.doesNotMatch(html,/RELEASE_REDIRECT_START/);
 const sw=fs.readFileSync(path.join(dir,'service-worker.js'),'utf8');assert.ok(sw.includes('healthiestfood-archive-'+v.id+'-shell-'));}
});
