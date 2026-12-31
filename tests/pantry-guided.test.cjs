'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=p=>fs.readFileSync(path.resolve(__dirname,'..',p),'utf8');
test('pantry cook-up registers in native recipe engine with measured steps and parallel timers',()=>{
 const ctx=vm.createContext({window:{}});
 for(const name of ['site-data.js','whole-day-data.js','ingredient-catalogue.js','recipe-methods.js','recipe-timer-purposes.js'])vm.runInContext(read(name),ctx);
 const app=read('app.js'),start=app.indexOf('const pantryRecipe='),end=app.indexOf('const KEY =',start);
 assert.ok(start>=0&&end>start);
 vm.runInContext('const D=window.FOOD_DATA;'+app.slice(start,end),ctx);
 const r=ctx.window.FOOD_DATA.recipes.find(x=>x.id==='pantry-ten');
 assert.equal(r.yield,10);assert.equal(r.steps.length,8);assert.equal(r.ingredientRecords.length,23);
 assert.equal(ctx.window.RecipeMethods.validate(r),true);
 assert.equal(ctx.window.RecipeTimerPurposes.validate([r]).timedSteps,6);
 assert.deepEqual(Array.from(r.ingredients.slice(0,3),x=>x[0]),[175,200,250]);
 assert.ok(ctx.window.FoodIngredients.allergensFor(r).contains.includes('fish'));
 assert.ok(ctx.window.FoodIngredients.allergensFor(r).contains.includes('soy'));
 for(const [i,water] of [[0,450],[1,500],[2,750]]){const detail=ctx.window.RecipeMethods.describe(r,r.steps[i],10);assert.ok(detail.includes(water+" mL"));assert.doesNotMatch(detail,/depends on the packet|cook to packet directions/i);}
 assert.equal(r.steps[0].minutes,25);
 assert.match(ctx.window.RecipeMethods.describe(r,r.steps[0],10),/175 g/);
 assert.match(app,/openCook\(requestedCook,savedStep\(requestedCook\)\)/);
});