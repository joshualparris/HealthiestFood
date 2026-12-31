/* Immutable frontend release catalogue. Selection is local to this browser. */
(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.HealthiestFoodReleases=api;}(typeof window!=="undefined"?window:null,function(){
 "use strict";
 var key="healthiestfood-release-choice-v1",prefKey="good-food-cooking-preferences-v1";
 var versions=[
 {id:"latest",name:"Kitchen upgrade · 31 Dec 2026",description:"Current release: concise steps, saved position, visible measurements, portion calculator and settings.",path:"index.html"},
 {id:"2026-12-31-precise",name:"31 Dec · precise cooking guide",description:"Previous release, before the kitchen interface upgrade.",path:"releases/2026-12-31-precise/index.html",commit:"91c766ffcf8b5e2e8349a050d68165c39212f001"},
 {id:"2026-12-31-first-guided",name:"31 Dec · original guided pantry recipe",description:"Earlier release with the original pantry cooking instructions; fewer measured details.",path:"releases/2026-12-31-first-guided/index.html",commit:"c1d1deb838b3d05f644197842669acb9ef5b7a88"}
 ];
 function find(id){for(var i=0;i<versions.length;i++)if(versions[i].id===id)return versions[i];return versions[0];}
 function selected(storage){try{return find(storage.getItem(key));}catch(e){return versions[0];}}
 function choose(storage,id){var v=find(id);if(v.id!==id)return false;try{storage.setItem(key,id);return storage.getItem(key)===id;}catch(e){return false;}}
 function prefs(storage){var p={};try{p=JSON.parse(storage.getItem(prefKey)||storage.getItem("healthiestfood-cooking-preferences-v1")||"{}")||{};}catch(e){}return {large:p.large!==false,checks:p.checks!==false};}
 function savePrefs(storage,p){try{storage.setItem(prefKey,JSON.stringify({large:p.large!==false,checks:p.checks!==false}));return true;}catch(e){return false;}}
 return {key:key,prefKey:prefKey,versions:versions,find:find,selected:selected,choose:choose,prefs:prefs,savePrefs:savePrefs};
}));