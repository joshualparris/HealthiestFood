(() => {
"use strict";
const D = window.FOOD_DATA;
if (!D) { document.body.innerHTML = '<p role="alert">The recipe data could not load. Please refresh this page.</p>'; return; }

// Pantry 10-lunch cook-up: use the same guided cooking engine as the original recipes.
const pantryRecipe={"id":"pantry-ten","category":"lunch","name":"Seafood quinoa & red lentil tofu curry","short":"5 seafood bowls · 5 tofu bowls","label":"Pantry cook-up","description":"Cook both batches in parallel from pantry staples: five Mediterranean seafood quinoa bowls and five red lentil tofu curries. 10 meals in total.","yield":10,"time":45,"accent":"sage","icon":"🥣","tags":["Dairy-free with checked labels","Fish","Legumes","Batch cooking"],"nutrition":"Two different five-portion batches, not ten identical servings. Oily fish, legumes, wholegrains and vegetables. Drained weights, finished yields and complete nutrition remain unmeasured.","ingredients":[[175,"g","dry brown rice"],[200,"g","dry plain quinoa"],[250,"g","dry red split lentils"],[500,"g","peeled brown onion"],[200,"g","carrots"],[450,"g","firm tofu, soy allergen"],[6,"tins","canned mixed vegetables, 400–420 g tins"],[2,"tins","four-bean mix, 400–420 g tins"],[1,"tins","canned chickpeas, 400–420 g tin"],[800,"g","plain chopped canned tomatoes"],[500,"g","tomato pasta sauce"],[4,"tins","King Oscar sardines in water, 105 g tins"],[2,"tins","small salmon tins in springwater"],[50,"mL","extra virgin olive oil"],[20,"g","garlic paste"],[2,"tsp","smoked paprika"],[1,"tsp","dried oregano"],[2,"tsp","curry powder (if available)"],[1,"tsp","ground cumin"],[1,"tsp","turmeric"],[0.5,"tsp","black pepper"],[500,"g","frozen mixed vegetables (if available)"],[30,"mL","lemon juice"]],"steps":[{"title":"Start the brown rice","minutes":25,"detail":"Measure {{0}} and {{water:450}} cold water. Rinse the rice for 30 seconds in a sieve and drain. Put the rice and water in a medium saucepan with a tight lid. Bring to a rolling boil on high heat, then immediately reduce to the lowest heat and cover. Start the 25-minute timer, then press Next to start quinoa. At 25 minutes check the rice: if water remains, cover and cook another 5 minutes; if dry but firm, add 50 mL hot water and cook another 5 minutes. Repeat once if needed. When tender, turn off the heat and rest covered for 5 minutes. If not using straight away, spread into a shallow container and refrigerate promptly.","tip":"Manufacturer recipes for medium-grain brown rice use 25–30 minutes and around 2–2.5 volumes water per volume rice. 450 mL is a practical starting amount for 175 g; use the tenderness check rather than the clock alone."},{"title":"Start the quinoa","minutes":15,"detail":"Measure {{1}} and {{water:500}} cold water. Rinse quinoa in a fine sieve under cold water for 30 seconds. Put quinoa and water in a second saucepan. Bring to a boil on high heat. Cover and simmer on low for 15 minutes; start the timer and press Next. At 10–15 minutes look for soft grains with white spirals and no standing water. If still firm and dry, add 30 mL hot water and simmer 3–5 more minutes. Turn off the heat, rest covered 5 minutes and fluff with a fork. Refrigerate promptly in a shallow container if waiting.","tip":"Coles Wellness Road specifies 2 volumes water to 1 volume quinoa and 10–15 minutes. 500 mL for 200 g is a starting estimate; do not let the pan boil dry."},{"title":"Start the red lentils","minutes":15,"detail":"Measure {{2}} and {{water:750}} cold water. Rinse lentils in a sieve for 30 seconds; no soaking. Put lentils and water in a third saucepan with room for foaming. Bring to the boil on high, then reduce to a gentle simmer with lid ajar. Start the 15-minute timer and press Next. Stir every 3–5 minutes. At 10 minutes check whether the lentils crush easily against the pan. If firm, cook 5 more minutes; if too dry add 50 mL hot water. When soft, drain excess liquid if needed. Turn off heat and refrigerate promptly if waiting.","tip":"McKenzie's red split lentils need no soaking and may soften in 10 minutes. Check from 10 minutes onward."},{"title":"Prepare vegetables, tins and tofu","minutes":0,"detail":"Peel and dice {{3}} and {{4}} into 1 cm pieces. Cube {{5}} into 1.5 cm cubes. Drain and rinse {{6}}, {{7}} and {{8}} in a colander for 15 seconds. Open {{9}} and {{10}} without draining. Drain {{11}} and {{12}}; retain soft edible fish bones, and weigh edible fish if possible. Set aside {{21}} if available. Make two groups: each gets 250 g onion, 100 g carrot, 3 tins mixed vegetables, 400 g tomatoes, 250 g pasta sauce and up to 250 g frozen vegetables. Group A also gets both four-bean tins and all fish. Group B gets the chickpea tin and all tofu. Wash hands, check labels and dates; discard rotten produce or swollen, leaking or badly damaged tins.","tip":"Fresh or frozen green vegetables are welcome if already available; skip optional ingredients you do not have. Keep the ten-meal yield fixed."},{"title":"Start both sauces","minutes":6,"detail":"Put two large deep pans on medium heat; if only one burner is free, wait for a grain pot to finish and make one sauce at a time. Add 25 mL olive oil to each pan ({{13}} total). Add 250 g onion and 100 g carrot to each. Start the 6-minute reminder; stir every minute until onion turns translucent. Add 10 g garlic paste to each ({{14}} total). Add {{15}} and {{16}} to the seafood pan. Add {{17}}, {{18}} and {{19}} to the tofu pan if available. Divide {{20}} equally between pans. Stir for 30 seconds without browning garlic. Turn unused pan to low or off while preparing the next step.","tip":"Use separate pans or cook one batch at a time if stove space is limited. Do not leave hot pans unattended."},{"title":"A · Seafood quinoa bowls","minutes":10,"detail":"To seafood pan A add 400 g chopped tomatoes, 250 g pasta sauce, both drained four-bean tins and 3 drained mixed-vegetable tins. Add up to 250 g frozen vegetables if available and 100 mL water. Bring to a gentle bubbling simmer on medium-high; reduce to medium-low and start the 10-minute reminder. Stir every 2–3 minutes. Check vegetables are tender and steaming; cook longer if frozen centres remain cold. Fold in cooked quinoa, 4 drained sardine tins and 2 drained salmon tins. Heat gently for 2–3 more minutes until steaming throughout; do not boil hard. Stir in {{22@0.5}} if available. Taste before adding salt. Weigh the cooked mixture (subtract empty pan weight), divide by five and pack shallow containers A1–A5. Refrigerate promptly while cooking B.","tip":"These are already cooked canned fish. Heat the entire mixture thoroughly; retain soft edible bones for calcium. No raw fish handling is needed."},{"title":"B · Red lentil tofu curry","minutes":10,"detail":"To tofu pan B add 400 g chopped tomatoes, 250 g pasta sauce, cooked lentils, 1 drained chickpea tin, 3 drained mixed-vegetable tins and 450 g cubed tofu. Add up to 250 g frozen vegetables if available and 100 mL water. Bring to a gentle boil on medium-high then reduce to medium-low; start the 10-minute reminder. Stir every 2–3 minutes. Simmer 10–12 minutes or until everything is steaming throughout and vegetables are tender. If the mixture sticks, stir in 50 mL hot water. Add {{22@0.5}} if available. Weigh the cooked rice and divide by five into B1–B5. Weigh the cooked curry separately and divide by five over the rice. Refrigerate promptly in shallow containers.","tip":"Use the portion calculator below to divide the actual finished batch. No fixed finished weight is assumed."},{"title":"Cool, label and freeze","minutes":0,"detail":"Refrigerate each shallow portion promptly as it finishes, within 2 hours of cooking; never wait for all ten to cool on the bench. Leave space around tubs for airflow and avoid stacking hot food. Keep fridge below 5°C. Once chilled, seal, label A1–A5 seafood and B1–B5 tofu with the date and freeze at −18°C. Thaw in the fridge, then microwave or heat on the stove until steaming throughout (75°C if measured), stirring midway. Reheat only once. If using refrigerated cooked rice, eat within 2 days. Serve 15–30 g drained pickles if desired.","tip":"A timer is not proof of safe cooling. If there is not enough fridge space, use smaller batches."}]};
window.RecipeMethods.uses[pantryRecipe.id]=[[0],[1],[2],[3,4,5,6,7,8,9,10,11,12,21],[13,14,15,16,17,18,19,20],[[22,0.5]],[[22,0.5]],[]];
window.RecipeMethods.method[pantryRecipe.id]=["Measure {{0}} and {{water:450}} cold water. Rinse the rice for 30 seconds in a sieve and drain. Put the rice and water in a medium saucepan with a tight lid. Bring to a rolling boil on high heat, then immediately reduce to the lowest heat and cover. Start the 25-minute timer, then press Next to start quinoa. At 25 minutes check the rice: if water remains, cover and cook another 5 minutes; if dry but firm, add 50 mL hot water and cook another 5 minutes. Repeat once if needed. When tender, turn off the heat and rest covered for 5 minutes. If not using straight away, spread into a shallow container and refrigerate promptly.","Measure {{1}} and {{water:500}} cold water. Rinse quinoa in a fine sieve under cold water for 30 seconds. Put quinoa and water in a second saucepan. Bring to a boil on high heat. Cover and simmer on low for 15 minutes; start the timer and press Next. At 10–15 minutes look for soft grains with white spirals and no standing water. If still firm and dry, add 30 mL hot water and simmer 3–5 more minutes. Turn off the heat, rest covered 5 minutes and fluff with a fork. Refrigerate promptly in a shallow container if waiting.","Measure {{2}} and {{water:750}} cold water. Rinse lentils in a sieve for 30 seconds; no soaking. Put lentils and water in a third saucepan with room for foaming. Bring to the boil on high, then reduce to a gentle simmer with lid ajar. Start the 15-minute timer and press Next. Stir every 3–5 minutes. At 10 minutes check whether the lentils crush easily against the pan. If firm, cook 5 more minutes; if too dry add 50 mL hot water. When soft, drain excess liquid if needed. Turn off heat and refrigerate promptly if waiting.","Peel and dice {{3}} and {{4}} into 1 cm pieces. Cube {{5}} into 1.5 cm cubes. Drain and rinse {{6}}, {{7}} and {{8}} in a colander for 15 seconds. Open {{9}} and {{10}} without draining. Drain {{11}} and {{12}}; retain soft edible fish bones, and weigh edible fish if possible. Set aside {{21}} if available. Make two groups: each gets 250 g onion, 100 g carrot, 3 tins mixed vegetables, 400 g tomatoes, 250 g pasta sauce and up to 250 g frozen vegetables. Group A also gets both four-bean tins and all fish. Group B gets the chickpea tin and all tofu. Wash hands, check labels and dates; discard rotten produce or swollen, leaking or badly damaged tins.","Put two large deep pans on medium heat; if only one burner is free, wait for a grain pot to finish and make one sauce at a time. Add 25 mL olive oil to each pan ({{13}} total). Add 250 g onion and 100 g carrot to each. Start the 6-minute reminder; stir every minute until onion turns translucent. Add 10 g garlic paste to each ({{14}} total). Add {{15}} and {{16}} to the seafood pan. Add {{17}}, {{18}} and {{19}} to the tofu pan if available. Divide {{20}} equally between pans. Stir for 30 seconds without browning garlic. Turn unused pan to low or off while preparing the next step.","To seafood pan A add 400 g chopped tomatoes, 250 g pasta sauce, both drained four-bean tins and 3 drained mixed-vegetable tins. Add up to 250 g frozen vegetables if available and 100 mL water. Bring to a gentle bubbling simmer on medium-high; reduce to medium-low and start the 10-minute reminder. Stir every 2–3 minutes. Check vegetables are tender and steaming; cook longer if frozen centres remain cold. Fold in cooked quinoa, 4 drained sardine tins and 2 drained salmon tins. Heat gently for 2–3 more minutes until steaming throughout; do not boil hard. Stir in {{22@0.5}} if available. Taste before adding salt. Weigh the cooked mixture (subtract empty pan weight), divide by five and pack shallow containers A1–A5. Refrigerate promptly while cooking B.","To tofu pan B add 400 g chopped tomatoes, 250 g pasta sauce, cooked lentils, 1 drained chickpea tin, 3 drained mixed-vegetable tins and 450 g cubed tofu. Add up to 250 g frozen vegetables if available and 100 mL water. Bring to a gentle boil on medium-high then reduce to medium-low; start the 10-minute reminder. Stir every 2–3 minutes. Simmer 10–12 minutes or until everything is steaming throughout and vegetables are tender. If the mixture sticks, stir in 50 mL hot water. Add {{22@0.5}} if available. Weigh the cooked rice and divide by five into B1–B5. Weigh the cooked curry separately and divide by five over the rice. Refrigerate promptly in shallow containers.","Refrigerate each shallow portion promptly as it finishes, within 2 hours of cooking; never wait for all ten to cool on the bench. Leave space around tubs for airflow and avoid stacking hot food. Keep fridge below 5°C. Once chilled, seal, label A1–A5 seafood and B1–B5 tofu with the date and freeze at −18°C. Thaw in the fridge, then microwave or heat on the stove until steaming throughout (75°C if measured), stirring midway. Reheat only once. If using refrigerated cooked rice, eat within 2 days. Serve 15–30 g drained pickles if desired."];
window.RecipeMethods.apply([pantryRecipe]);
window.FoodIngredients.apply([pantryRecipe]);
window.RecipeTimerPurposes.validate([pantryRecipe]);
D.recipes.push(pantryRecipe);
const KEY = "good-food-v6-progress";
const R = D.recipes, $ = (s, scope=document) => scope.querySelector(s), $$ = (s, scope=document) => Array.from(scope.querySelectorAll(s));
const escapeHTML = v => String(v).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const money = n => new Intl.NumberFormat("en-AU", {style:"currency",currency:"AUD"}).format(n);
const makeState = () => ({checked:[],days:[],finished:[],selected:"a"});
let state;
try { state = {...makeState(),...JSON.parse(localStorage.getItem(KEY)||"{}")}; } catch {state=makeState();}
if(!Array.isArray(state.checked))state.checked=[];if(!Array.isArray(state.days))state.days=[];if(!Array.isArray(state.finished))state.finished=[];
if(!state.prepped || typeof state.prepped!=="object" || Array.isArray(state.prepped))state.prepped={};
if(!state.cookPortions || typeof state.cookPortions!=="object" || Array.isArray(state.cookPortions))state.cookPortions={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}};
const recipe=id=>R.find(r=>r.id===id)||R[0];
let selected=recipe(state.selected).id,servings=5,search="",shopFilter="remaining";
let cook=null;
const kitchenPrefs=window.HealthiestFoodReleases?.prefs(localStorage)||{large:true,checks:true};
const CURSOR_KEY="good-food-cook-position-v1",ACTION_KEY="good-food-cook-actions-v1",YIELD_KEY="good-food-cook-yields-v1";
function localObject(key){try{const v=JSON.parse(localStorage.getItem(key)||localStorage.getItem(key.replace(/^good-food-/,"healthiestfood-"))||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch{return {}}}
function storeObject(key,v){try{localStorage.setItem(key,JSON.stringify(v));}catch{}}
const cursors=localObject(CURSOR_KEY),actionChecks=localObject(ACTION_KEY),yieldWeights=localObject(YIELD_KEY);
function clearCookActions(id){for(const k of Object.keys(actionChecks))if(k.startsWith("kitchen-20261231:"+id+":"))delete actionChecks[k];storeObject(ACTION_KEY,actionChecks);if(id==="pantry-ten"){for(const k of Object.keys(yieldWeights))delete yieldWeights[k];storeObject(YIELD_KEY,yieldWeights);}}
function saveCursor(){if(cook&&cook.index<recipe(cook.id).steps.length){cursors[cook.id]=cook.index;storeObject(CURSOR_KEY,cursors);}}
function savedStep(id){const n=cursors[id];return Number.isInteger(n)&&n>=0&&n<recipe(id).steps.length?n:0;}
function actionKey(){return "kitchen-20261231:"+cook.id+":"+cook.portions+":"+cook.index;}
const pantryGear=["Medium saucepan with tight lid · scales · measuring jug · sieve","Second saucepan with lid · fine sieve · jug","Third saucepan · sieve · wooden spoon · measuring jug","Chopping board · knife · colander · scales · 2 ingredient groups","Two deep pans (or one, used sequentially) · spoon · measuring spoons","Deep pan A · spoon · scales · 5 shallow tubs","Deep pan B · spoon · scales · 5 shallow tubs","10 shallow tubs · fridge space · freezer · marker"];
function pantryMeasureExtras(index){const a=(amount,unit,name)=>({amount,unit,name});return [
 [a(450,"mL","cold water")],[a(500,"mL","cold water")],[a(750,"mL","cold water")],[],[],
 [a(400,"g","chopped tomatoes"),a(250,"g","pasta sauce"),a(2,"tins","drained four-bean mix"),a(3,"tins","drained mixed vegetables"),a(250,"g","frozen vegetables (optional)"),a(100,"mL","water"),a(4,"tins","drained sardines"),a(2,"tins","drained salmon")],
 [a(400,"g","chopped tomatoes"),a(250,"g","pasta sauce"),a(1,"tin","drained chickpeas"),a(3,"tins","drained mixed vegetables"),a(450,"g","cubed tofu"),a(250,"g","frozen vegetables (optional)"),a(100,"mL","water")],[]][index]||[];}
function portionOutput(value){const n=Number(value);return Number.isFinite(n)&&n>0&&n<=30000?formatNum(n/5)+" g per container (5 equal portions)":"Enter the net cooked weight, excluding the pan.";}
function portionMarkup(index){if(cook.id!=="pantry-ten"||![5,6].includes(index))return "";const keys=index===5?[["A","Seafood mixture"]]:[["B-rice","Cooked brown rice"],["B-curry","Tofu curry"]];return '<section class="kitchen-portion"><h4>Divide into five equal portions</h4>'+keys.map(([key,name])=>'<label for="yield-'+key+'">'+escapeHTML(name)+' · net cooked weight (g)</label><input id="yield-'+key+'" data-yield-key="'+key+'" type="number" min="1" max="30000" step="1" inputmode="numeric" value="'+escapeHTML(yieldWeights[key]||"")+'"><output data-yield-output="'+key+'">'+escapeHTML(portionOutput(yieldWeights[key]))+'</output>').join("")+'</section>';}

let recipeType="all";
const T = window.FoodTimers;
const TP=window.RecipeTimerPurposes;
const TIMER_KEY="good-food-cook-timers-v1";
let timers={};
try { timers=T.clean(JSON.parse(localStorage.getItem(TIMER_KEY)||"{}")); }catch{timers={};}
const firstTick=T.advance(timers,Date.now());
timers=firstTick.timers;
const pendingAlerts=new Set(firstTick.expired);
const saveTimers=()=>{try{localStorage.setItem(TIMER_KEY,JSON.stringify(timers));}catch{}};
saveTimers();
let lastCookRecipe=null;
let lastFocus=null, toastTimeout=null;
let wakeLock=null,wakeRequested=false;
async function releaseWakeLock(){
 wakeRequested=false;
 if(wakeLock){try{await wakeLock.release();}catch{} wakeLock=null;}
 updateWakeButton();
}
function updateWakeButton(){
 const b=$("#cookWakeLock");if(!b)return;
 b.textContent=wakeLock&&!wakeLock.released?"Screen awake: On":"Keep screen awake";
 b.setAttribute("aria-pressed",wakeLock&&!wakeLock.released?"true":"false");
 const note=$("#cookWakeNote");
 if(note)note.textContent=!navigator.wakeLock?"Screen wake lock unsupported here. Use your device screen-timeout setting.":wakeLock&&!wakeLock.released?"The browser is requesting an awake screen. It can be released by the phone, battery settings or changing tabs.":"Optional, only while this page is visible; not a background alarm.";
}
async function toggleWakeLock(){
 if(wakeLock&&!wakeLock.released){await releaseWakeLock();return;}
 if(!navigator.wakeLock){updateWakeButton();toast("Screen wake lock unavailable on this device");return;}
 wakeRequested=true;
 try{
  const sentinel=await navigator.wakeLock.request("screen");
  if(!wakeRequested||!cook){await sentinel.release();return;}
  wakeLock=sentinel;
  sentinel.addEventListener("release",()=>{if(wakeLock===sentinel)wakeLock=null;updateWakeButton();});
  updateWakeButton();
 }catch{wakeRequested=false;wakeLock=null;updateWakeButton();toast("Screen stay-awake request was declined");}
}
function toast(message){const t=$("#toast"); t.textContent=message;t.classList.add("show");clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>t.classList.remove("show"),3400);}
function setRoute(route){const target=["home","recipes","plan","shop","science","media","lab","guide","page"].includes(route)?route:"home"; if(location.hash!== "#"+target){location.hash=target;return}renderView(target);}
function renderView(route){const target=["home","recipes","plan","shop","science","media","lab","guide","page"].includes(route)?route:"home";
 $$(".view").forEach(v=>{const inactive=v.id!=="view-"+target;v.classList.toggle("hidden",inactive);v.hidden=inactive;v.inert=inactive;});
 $$("[data-route]").forEach(a=>{const active=a.dataset.route===target;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
 $$(".mobile-nav button").forEach(b=>{const active=b.dataset.goto===target;b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});
 if(target==="shop")renderShop();
 if(target==="plan")renderPlan();
 if(target==="recipes")renderDetail();
 if(target==="media")window.FoodMedia?.render();
 window.scrollTo({top:0,behavior:"instant"});
 document.title=(target==="home"?"Good Food, Long Game":target.charAt(0).toUpperCase()+target.slice(1)+" | Good Food, Long Game");
}
const RECIPE_PHOTOS=Object.freeze({"br-oats":"br-oats.webp","br-eggs":"br-eggs.webp","br-smoothie":"br-smoothie.webp","br-toast":"br-toast.webp","di-lentil":"di-lentil.webp","di-chicken":"di-chicken.webp","di-chilli":"di-chilli.webp","di-stirfry":"di-stirfry.webp","di-salmon":"di-salmon.webp","sn-hummus":"sn-hummus.webp","a":"a.webp","b":"b.webp","c":"c.webp","d":"d.webp","sn-apple":"sn-apple.webp","sn-eggs":"sn-eggs.webp","sn-berries":"sn-berries.webp"});
function recipePhoto(r,large=false){
 const file=RECIPE_PHOTOS[r.id];
 if(!file)return '';
 return '<img class="'+(large?'recipe-detail-photo':'recipe-card-image')+'" src="'+escapeHTML(file)+'" alt="Illustrative food photograph of '+escapeHTML(r.name)+'" loading="lazy" decoding="async">';
}
function artwork(r){
 const image=recipePhoto(r);
 return '<div class="recipe-card-visual '+escapeHTML(r.accent)+(image?' has-photo':'')+'"><span class="card-number">RECIPE '+escapeHTML(r.id.toUpperCase())+'</span>'+
 (image||'<div class="mini-plate"><span aria-hidden="true">'+escapeHTML(r.icon)+'</span></div>')+'</div>';
}
function card(r){return '<article class="recipe-card">'+artwork(r)+'<div class="card-content"><span class="card-overline">'+escapeHTML(r.label)+'</span><h3>'+escapeHTML(r.name)+'</h3><p>'+escapeHTML(r.description)+'</p><div class="card-meta"><span>◷ '+r.time+' min</span><span>◉ '+r.yield+' '+(r.yield===1?'meal':'meals')+'</span></div><div class="card-footer">Cook this recipe <span class="round-arrow" aria-hidden="true">↗</span></div></div><button class="recipe-click" data-select="'+r.id+'" aria-label="View recipe '+escapeHTML(r.name)+'"></button></article>'}
function renderCards(){
 $("#featuredCards").innerHTML=R.filter(r=>r.category==="lunch").map(card).join("");
 $("#recipeCards").innerHTML=R.filter(r=>recipeType==="all"||r.category===recipeType).map(card).join("");
 $$("[data-recipe-type]").forEach(b=>{const on=b.dataset.recipeType===recipeType;b.classList.toggle("is-active",on);b.setAttribute("aria-pressed",on?"true":"false");});
}
// The expanded detail is part of the same filtered collection, not a separate featured lunch.
function selectRecipe(id){
 const entry=R.find(r=>r.id===id);
 if(!entry)return false;
 selected=entry.id;
 state.selected=selected;
 servings=entry.yield;
 save();
 return true;
}
function changeRecipeType(type){
 if(!["all","breakfast","lunch","dinner","snack"].includes(type))return;
 recipeType=type;
 // Filtering cards alone leaves the old lunch expanded under Breakfasts.
 // Keep the detail in the selected category, preserving the chosen recipe when possible.
 if(type!=="all"&&recipe(selected).category!==type){
  const first=R.find(r=>r.category===type);
  if(first)selectRecipe(first.id);
 }
 renderCards();
 renderDetail();
}
function formatNum(n){return Number(n.toFixed(2)).toLocaleString("en-AU",{maximumFractionDigits:2});}
/* Always recalculate amounts and shopping quantities together. The generous touch targets
 * and restored focus make this usable with touch, mouse and keyboard.
 */
function applyServingChange(button){
 if(selected==="pantry-ten")return false;
 if(!button||button.disabled)return false;
 const delta=Number(button.dataset.servings);
 if(!Number.isInteger(delta)||Math.abs(delta)!==1)return false;
 const next=Math.max(1,Math.min(20,servings+delta));
 if(next===servings)return false;
 const previousTop=button.closest(".servings-box")?.getBoundingClientRect().top;
 servings=next;
 state.cookPortions[selected]=next;
 save();
 renderDetail();
 const replacement=$("#recipeDetail .stepper [data-servings='"+delta+"']");
 if(replacement&&!replacement.disabled)replacement.focus({preventScroll:true});
 const newTop=$("#recipeDetail .servings-box")?.getBoundingClientRect().top;
 if(Number.isFinite(previousTop)&&Number.isFinite(newTop)&&Math.abs(newTop-previousTop)>1)window.scrollBy({top:newTop-previousTop,behavior:"instant"});
 return true;
}
function renderDetail(){
 const r=recipe(selected),multiplier=servings/r.yield;
 const ing=r.ingredients.map(([amt,unit,name])=>'<li><span class="ingredient-amount">'+formatNum(amt*multiplier)+' '+escapeHTML(unit)+'</span><span>'+escapeHTML(name)+'</span></li>').join("");
 const steps=r.steps.map(s=>'<li><strong>'+escapeHTML(s.title)+'</strong><ol class="method-action-list method-action-preview">'+window.RecipeMethods.actions(r,s,servings).map(action=>'<li>'+escapeHTML(action)+'</li>').join("")+'</ol></li>').join("");
 $("#recipeDetail").innerHTML='<div class="detail-layout" id="selected-recipe"><div class="detail-left"><div class="detail-eyebrow">✳ &nbsp; RECIPE '+r.id.toUpperCase()+' · '+escapeHTML(r.label)+'</div><h2>'+escapeHTML(r.name)+'</h2><p>'+escapeHTML(r.description)+'</p>'+(RECIPE_PHOTOS[r.id]?'<figure class="recipe-detail-figure">'+recipePhoto(r,true)+'</figure>':'')+'<div class="detail-pills">'+r.tags.map(t=>'<span class="pill">'+escapeHTML(t)+'</span>').join("")+'</div><div class="detail-highlight"><strong>Nutrition note:</strong> '+escapeHTML(r.nutrition)+'</div><div class="detail-actions"><button class="btn btn-primary" data-start="'+r.id+'">Start guided cooking →</button>'+(savedStep(r.id)>0?'<button class="btn btn-outline" data-resume-cook="'+r.id+'">Resume step '+(savedStep(r.id)+1)+' →</button><button class="btn btn-ghost" data-restart-cook="'+r.id+'">Restart guide</button>':'')+'<button class="btn btn-outline" data-add-to-shop="'+r.id+'" data-shop-portions="'+servings+'">Add '+servings+' '+(servings===1?'portion':'portions')+' to shopping list ↗</button><a class="btn btn-outline" href="cooking-methods.html?recipe='+encodeURIComponent(r.id)+'">Compare cooking methods ↗</a>'+(["a","b","c","d"].includes(r.id)?'<a class="btn btn-outline" href="freezer-labels.html?recipe='+encodeURIComponent(r.id)+'">Print freezer labels ↗</a>':"")+'</div><div class="evidence-chip">'+(r.id==="pantry-ten"?"Fixed 10-meal combined cook-up: five of each recipe; nutrient estimates incomplete.":r.category==="lunch"?"Original V6 lunch quantities; nutrition totals are partial estimates.":"New adult recipe suggestions adapted from historical family plans; not kitchen or lab tested.")+'</div></div><div class="detail-right"><div class="servings-box"><span>SCALE THE RECIPE<br><small>Base yield: '+r.yield+' '+(r.yield===1?"portion":"portions")+'</small></span><div class="stepper" role="group" aria-label="Choose recipe portions"><button type="button" data-servings="-1" aria-label="Decrease servings" '+(servings<=1||r.id==="pantry-ten"?"disabled":"")+' title="Cook one fewer portion">−</button><output aria-live="polite" aria-atomic="true" aria-label="Selected portions">'+servings+'</output><button type="button" data-servings="1" aria-label="Increase servings" '+(servings>=20||r.id==="pantry-ten"?"disabled":"")+' title="Cook one more portion">+</button></div></div><h3>What you’ll need</h3><p>All quantities shown for '+servings+' '+(servings===1?'portion':'portions')+'. Changing this scales ingredients. Choose “Add to shopping list” to buy just these portions. Cooking times and equipment may still need adjusting.</p><ul class="ingredients-list">'+ing+'</ul><h3 style="margin-top:29px">The simple steps</h3><ol class="method-preview">'+steps+'</ol></div></div>';
 window.FoodMedia?.injectRecipe(r,$("#recipeDetail"));
 window.FoodTrial?.render(r);
}
const DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday"];const WEEKS=[["a","c","b","d","a"],["c","b","d","a","c"],["b","d","a","c","b"],["d","a","c","b","d"]];
function renderPlan(){
 if(window.FoodPlanner){window.FoodPlanner.render();return;}
 $("#planGrid").innerHTML=WEEKS.map((w,wi)=>'<section class="week-card"><span>THE LONG GAME</span><h3>Week '+(wi+1)+'</h3>'+w.map((id,di)=>{let r=recipe(id),idx=wi*5+di,checked=state.days.includes(idx);return '<label class="plan-day '+(checked?'done':'')+'"><input type="checkbox" data-day="'+idx+'" '+(checked?'checked':'')+' aria-label="Mark '+DAYS[di]+' week '+(wi+1)+' lunch prepared"><div><span>'+DAYS[di]+' · Recipe '+id.toUpperCase()+'</span><strong>'+escapeHTML(r.name)+'</strong></div></label>';}).join("")+'</section>').join("");
}
function renderShop(){
 let chosen=state.checked;
 $("#shopTotal").textContent=money(D.shopping.reduce((sum,item)=>sum+item.price,0));
 $("#shopRemaining").textContent=money(D.shopping.reduce((sum,item,i)=>sum+(chosen.includes(i)?0:item.price),0));
 $("#shopProgress").textContent=chosen.length+' of '+D.shopping.length+' items ticked';
 const filtered=D.shopping.map((item,i)=>({...item,i})).filter(item=>(shopFilter==="all"||shopFilter==="checked"&&chosen.includes(item.i)||shopFilter==="remaining"&&!chosen.includes(item.i)) && (item.name+" "+item.use).toLowerCase().includes(search));
 const categories=["Proteins & legumes","Fresh produce","Frozen","Pantry & staples","Drinks"];
 $("#shoppingList").innerHTML=filtered.length?categories.map(cat=>{const group=filtered.filter(item=>item.category===cat);if(!group.length)return"";return '<section class="shop-group"><div class="shop-group-header"><h3>'+cat+'</h3><span>'+group.length+' items</span></div>'+group.map(item=>'<div class="shop-line '+(chosen.includes(item.i)?'is-checked':'')+'"><input class="shop-check" type="checkbox" data-item="'+item.i+'" '+(chosen.includes(item.i)?'checked':'')+' aria-label="Mark '+escapeHTML(item.name)+' as bought or already owned"><div><span class="shop-name">'+escapeHTML(item.buy)+' · '+escapeHTML(item.name)+'</span><div class="shop-usage">Use: '+escapeHTML(item.use)+'</div></div><div class="shop-price">'+money(item.price)+'<a href="'+escapeHTML(item.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Open retailer listing for '+escapeHTML(item.name)+'">Check product ↗</a></div></div>').join("")+'</section>'}).join(""):'<div class="empty-state">All clear here! Change the filter or search to see other items. ✳</div>';
 $$("[data-filter]").forEach(b=>b.classList.toggle("is-active",b.dataset.filter===shopFilter));
}
function renderSources(){
 $("#sourceList").innerHTML=D.sources.map(src=>'<article class="source-row"><div><span>'+escapeHTML(src.type)+'</span><h3>'+escapeHTML(src.title)+'</h3><p>'+escapeHTML(src.why)+'</p></div><a target="_blank" rel="noopener noreferrer" href="'+escapeHTML(src.url)+'">Read source ↗</a></article>').join("");
}
// Independent step timers survive Next/Previous, modal close and page reload.
function currentTimerId(){return cook ? T.idFor(cook.id,cook.index) : null;}
function timerMetadata(id){
 if(!/^[a-z][a-z0-9-]*:[0-9]{1,2}$/.test(id))return null;
 const [recipeId,si]=id.split(":"),stepIndex=Number(si),r=R.find(x=>x.id===recipeId);
 if(!r||!r.steps[stepIndex])return null;
 const purpose=TP.get(r,stepIndex);
 return purpose?{...purpose,title:r.steps[stepIndex].title}:null;
}
function updateTimerDisplays(){
 const now=Date.now();
 const id=currentTimerId(),t=id?timers[id]:null;
 const out=$("#timerClock");
 if(out && cook){ const step=recipe(cook.id).steps[cook.index];
   if(step)out.textContent=T.format(t?T.remaining(t,now):step.minutes*60);
 }
 const toggle=$("#timerToggle");
 if(toggle&&cook){
  const meta=timerMetadata(id),verb=t?(t.status==="running"?"Pause":t.status==="done"?"Restart":"Resume"):"Start";
  toggle.textContent=verb+(meta?.kind==="prep"?" prep reminder":" cooking timer");
  toggle.setAttribute("aria-label",verb+" "+(meta?.durationSec/60||"")+"-minute reminder: "+(meta?.purpose||"current step"));
 }
 const reset=$("#timerReset"); if(reset)reset.disabled=!t;
 for(const el of $$("[data-live-timer]")){
   const t=timers[el.dataset.liveTimer];
   if(t)el.textContent=t.status==="done"?"00:00 · Done":T.format(T.remaining(t,now));
 }
 const floating=$("#floatingTimers");
 if(floating){
  const active=Object.values(timers),total=active.length;
  floating.classList.toggle("hidden",total===0||!!cook);
  const count=$("#floatingTimerCount");if(count)count.textContent=String(total);
  const closest=active.filter(t=>t.status==="running").sort((a,b)=>T.remaining(a,now)-T.remaining(b,now))[0]||active.find(t=>t.status==="done")||active[0];
  const label=closest?(timerMetadata(closest.id)?.purpose||closest.title):"";
  const summary=$("#floatingTimerSummary");
  if(summary)summary.textContent=closest?"timer"+(total===1?"":"s")+" · "+label.slice(0,43):"timers";
  floating.setAttribute("aria-label",total+" timer"+(total===1?"":"s")+". "+(label?"Next: "+label+". ":"")+"Open timer board.");
 }
}
function renderTimerBoard(){
 const panel=$("#timerDashboard");
 if(!panel){updateTimerDisplays();return;}
 const entries=Object.values(timers).sort((a,b)=>["running","done","paused"].indexOf(a.status)-["running","done","paused"].indexOf(b.status)||a.recipeId.localeCompare(b.recipeId)||a.stepIndex-b.stepIndex);
 panel.classList.toggle("hidden",entries.length===0);
 panel.innerHTML=entries.length?'<div class="timer-board-head"><strong>◷ Your timers <span>'+entries.length+'</span></strong><small>Each timer keeps counting independently when you press Next.</small></div><div class="timer-cards">'+entries.map(t=>{
  const m=timerMetadata(t.id);
  const name="Recipe "+t.recipeId.toUpperCase()+" · Step "+(t.stepIndex+1);
  const purpose=m?.purpose||t.title,check=m?.checkWhenDone||"Check the food or task; timing is not proof of completion.";
  const isPrep=m?.kind==="prep";
  const kind=isPrep?"Prep estimate":"Cooking reminder";
  const action=t.status==="running"?"Pause":t.status==="done"?"Restart":"Resume";
  return '<div class="timer-tile '+t.status+'" role="group" aria-label="'+escapeHTML(name+" "+purpose)+'">'+
   '<div class="timer-tile-name">'+escapeHTML(name+" · "+kind)+'</div>'+
   '<strong class="timer-tile-purpose">'+escapeHTML(purpose)+'</strong>'+
   '<p class="timer-tile-cue"><b>When it rings:</b> '+escapeHTML(check)+'</p>'+
   '<div class="timer-tile-bottom"><span class="timer-tile-clock" data-live-timer="'+escapeHTML(t.id)+'">'+T.format(T.remaining(t,Date.now()))+'</span>'+
   '<div class="timer-tile-actions"><button type="button" data-timer-action="'+(t.status==="running"?"pause":"start")+'" data-timer-id="'+escapeHTML(t.id)+'" aria-label="'+escapeHTML(action+" "+purpose)+'">'+(t.status==="running"?"Ⅱ":t.status==="done"?"↻":"▶")+'</button>'+
   '<button type="button" data-timer-action="reset" data-timer-id="'+escapeHTML(t.id)+'" title="Reset timer" aria-label="Reset '+escapeHTML(purpose)+'">↺</button>'+
   '<button type="button" data-timer-action="dismiss" data-timer-id="'+escapeHTML(t.id)+'" title="Remove timer" aria-label="Remove '+escapeHTML(purpose)+'">×</button></div></div></div>';
 }).join("")+'</div><div class="timer-board-warning">These are estimates, not proof of doneness. Browser lock-screen alarms are not guaranteed; use your phone Clock for unattended cooking.</div>':"";
 updateTimerDisplays();
}
function handleTimerAction(action,id){
 const meta=timerMetadata(id);
 if(action==="dismiss"){timers=T.remove(timers,id);pendingAlerts.delete(id);}
 else if(meta&&meta.durationSec>0){
   if(action==="start") {timers=T.start(timers,id,meta,Date.now());pendingAlerts.delete(id);}
   if(action==="pause")timers=T.pause(timers,id,Date.now());
   if(action==="reset"){timers=T.reset(timers,id,Date.now());pendingAlerts.delete(id);}
 }
 saveTimers();renderTimerBoard();
}
function timerTick(){
 const checked=T.advance(timers,Date.now());timers=checked.timers;
 if(checked.expired.length){checked.expired.forEach(id=>pendingAlerts.add(id));saveTimers();renderTimerBoard();}
 updateTimerDisplays();
 if(!document.hidden&&pendingAlerts.size){
  const ended=[...pendingAlerts].map(id=>timerMetadata(id)).filter(Boolean);pendingAlerts.clear();
  const lead=ended[0];
  toast(ended.length===1?"Reminder finished: "+lead.purpose+". "+lead.checkWhenDone:
   ended.length+" reminders finished: "+ended.map(x=>x.purpose).join("; ")+". Open timer board to check each task.");
 }
}
function openCook(id,stepIndex=0){
 lastFocus=document.activeElement;lastCookRecipe=id;
 const r=recipe(id);
 const requested=id==="pantry-ten"?10:id===selected?servings:state.cookPortions[id];
 const portions=Number.isInteger(requested)&&requested>=1&&requested<=20?requested:r.yield;
 state.cookPortions[id]=portions;save();
 cook={id,index:Math.min(Math.max(0,stepIndex),r.steps.length-1),portions,safetyChecked:[]};
 saveCursor();
 $("#cookOverlay").classList.remove("hidden");
 $("#cookOverlay").classList.add("kitchen-cook");$("#cookOverlay").classList.toggle("kitchen-large",kitchenPrefs.large);
 document.body.classList.add("modal-open");
 renderCook();
 $("#closeCook")?.focus();
}
function closeCook(){
 saveCursor();if(window.speechSynthesis)window.speechSynthesis.cancel();
 cook=null;
 $("#cookOverlay").classList.add("hidden");
 document.body.classList.remove("modal-open");
 // No timer cancellation: countdowns remain available from the floating badge.
 void releaseWakeLock();
 updateTimerDisplays();
 if(location.hash==="#recipes"){renderDetail();const resume=$("[data-resume-cook='"+lastCookRecipe+"']");const start=$("[data-start='"+lastCookRecipe+"']");(resume||start||lastFocus)?.focus();}else if(lastFocus?.focus)lastFocus.focus();
}
function renderCook(){
 if(!cook)return;
 const r=recipe(cook.id),step=r.steps[cook.index],last=cook.index===r.steps.length-1;
 const h='<header class="cook-header"><div><span>YOUR KITCHEN COMPANION · RECIPE '+r.id.toUpperCase()+'</span><h2 id="cookHeading">'+escapeHTML(r.name)+'</h2></div><button class="cook-close" id="closeCook" aria-label="Close cooking guide">×</button></header>';
 const control='<div class="kitchen-cook-controls"><label for="cookStepSelect">Go to step</label><select id="cookStepSelect">'+r.steps.map((s,i)=>'<option value="'+i+'"'+(i===cook.index?' selected':'')+'>'+(i+1)+'. '+escapeHTML(s.title)+'</option>').join("")+'</select><button type="button" id="readCookStep"'+(!window.speechSynthesis?' disabled':'')+'>Read step</button><a href="settings.html">⚙ Settings</a></div>';
 const p='<div class="cook-track" aria-label="Cooking progress"><div style="width:'+Math.round((cook.index+1)/r.steps.length*100)+'%"></div></div>';
 const board='<section class="timer-dashboard hidden" id="timerDashboard" aria-label="Running, paused and finished cooking timers"></section>'+
 '<div class="cook-wake-control"><button type="button" id="cookWakeLock" aria-pressed="false">Keep screen awake</button><small id="cookWakeNote">Optional. This is not a background alarm.</small><a href="device-timer-check.html" target="_blank" rel="noopener noreferrer">Test this phone ↗</a></div>';
 if(cook.index>=r.steps.length){
  $("#cookContent").innerHTML=h+p+board+'<div class="cook-complete"><h3>Nearly finished</h3><p>Complete these real-world food safety reminders before marking this batch done. You can close and return without claiming the food is finished.</p>'+window.FoodSafety.render(r,cook.safetyChecked,cook.portions)+'<button id="finishCook" class="btn btn-primary" disabled>Confirm checks and finish ↗</button></div>';
  renderTimerBoard();updateWakeButton();window.FoodHandlingUI?.mount(r.id);return;
 }
 const ready=Array.isArray(state.prepped[r.id])?state.prepped[r.id].filter(n=>Number.isInteger(n)&&n>=0&&n<r.ingredients.length):[];
 const readySet=new Set(ready);
 const coolingNotice=window.FoodSafety.capacityWarning(r,cook.portions);
 const capacityMarkup=coolingNotice?'<aside class="cooling-capacity-note" role="note"><strong>Check your fridge before cooking</strong><p>'+escapeHTML(coolingNotice)+'</p><a href="https://www.foodauthority.nsw.gov.au/consumer/food-safety-home/entertaining-home" target="_blank" rel="noopener noreferrer">NSW Food Authority guidance ↗</a></aside>':'';
 const prep='<details class="cook-prep"><summary>Ingredient checklist · '+cook.portions+' '+(cook.portions===1?'portion':'portions')+' <span id="prepProgress">'+readySet.size+'/'+r.ingredients.length+' ready</span></summary><p>Check ingredients as you measure them. Quantities below and in each cooking step reflect your selected '+cook.portions+' portions. Cooking times, pan size and cooling capacity may need adjusting.</p><div class="cook-prep-list">'+r.ingredients.map(([amt,unit,name],i)=>'<label><input type="checkbox" data-prep-index="'+i+'"'+(readySet.has(i)?' checked':'')+'><span><strong>'+formatNum(amt*cook.portions/r.yield)+' '+escapeHTML(unit)+'</strong> '+escapeHTML(name)+'</span></label>').join('')+'</div><button type="button" id="resetPrep" class="timer-button">Clear ingredient checks</button></details>';
 const measured=window.RecipeMethods.stage(r,step,cook.portions);
 if(r.id==="pantry-ten")measured.push(...pantryMeasureExtras(cook.index));
 const actions=window.RecipeMethods.actions(r,step,cook.portions);
 const checkedActions=Array.isArray(actionChecks[actionKey()])?actionChecks[actionKey()]:[];
 const stepActions='<ol class="method-action-list cook-action-list" aria-label="Numbered cooking actions">'+actions.map((action,i)=>kitchenPrefs.checks?'<li class="'+(checkedActions.includes(i)?'kitchen-checked':'')+'"><label><input type="checkbox" data-cook-action="'+i+'" '+(checkedActions.includes(i)?'checked':'')+'><span class="action-copy">'+escapeHTML(action)+'</span></label></li>':'<li>'+escapeHTML(action)+'</li>').join("")+'</ol>';
 const stepQuantities='<section class="step-measures" aria-label="Measured ingredients for this step"><h4>Measure for this step</h4>'+(measured.length?'<ul>'+measured.map(row=>'<li><strong>'+escapeHTML(formatNum(row.amount)+(row.unit?" "+row.unit:""))+'</strong> '+escapeHTML(row.name)+'</li>').join("")+'</ul>':'<p>No new ingredients to measure. Use the ingredients prepared in earlier steps.</p>')+'</section>';
 const timerInfo=TP.get(r,cook.index);
 const timerHelp=timerInfo?'<section class="timer-purpose" aria-label="Purpose of this timer">'+
  '<div class="timer-purpose-kind">'+(timerInfo.isEstimate?'OPTIONAL PREPARATION REMINDER':'COOKING REMINDER')+' · '+(timerInfo.durationSec/60)+' MINUTES</div>'+
  '<h4>'+escapeHTML(timerInfo.purpose)+'</h4>'+
  '<p><strong>Start when:</strong> '+escapeHTML(timerInfo.startWhen)+'</p>'+
  '<p><strong>When it rings:</strong> '+escapeHTML(timerInfo.checkWhenDone)+'</p>'+
  '<div class="cook-timer"><div class="timer-display" id="timerClock" aria-live="off">'+T.format(timerInfo.durationSec)+'</div>'+
  '<button class="timer-button" id="timerToggle">Start '+(timerInfo.isEstimate?'prep reminder':'cooking timer')+'</button>'+
  '<button class="timer-button" id="timerReset">Reset</button></div>'+
  '<p class="timer-safety">This is a reminder, not proof that food is cooked or safely cooled. Other timers keep running when you press Next. Browser lock-screen alerts are not guaranteed.</p>'+
  '</section>':
  '<p class="evidence-chip" style="margin-top:20px">No countdown for this safety/finishing step.</p>';
 $("#cookContent").innerHTML=h+p+control+board+'<div class="cook-body"><div class="cook-stepcount">STEP '+(cook.index+1)+' OF '+r.steps.length+' · '+cook.portions+' portions</div><h3 tabindex="-1" id="cookStepHeading">'+escapeHTML(step.title)+'</h3>'+(r.id==="pantry-ten"?'<p class="kitchen-equipment"><strong>Equipment:</strong> '+escapeHTML(pantryGear[cook.index]||"")+'</p>':'')+(cook.index===0&&coolingNotice?'<p class="kitchen-step-hint">Before starting: check space in the fridge for all hot portions.</p>':'')+stepQuantities+prep+timerHelp+stepActions+portionMarkup(cook.index)+'<div class="cook-tip"><strong>✳</strong><span>'+escapeHTML(step.tip)+'</span></div><div id="foodHandlingMount" class="handling-mount"></div><details class="kitchen-extras"><summary>Scaling &amp; food safety</summary>'+capacityMarkup+'<div class="cook-scale-note">'+escapeHTML(window.RecipeScale.caution(r,cook.portions))+'</div></details></div><footer class="cook-footer"><button class="btn btn-outline" id="prevStep" '+(cook.index===0?'disabled':'')+'>← Previous</button><button class="btn btn-primary" id="nextStep">'+(last?'Finish this batch ✓':'Next step →')+'</button></footer>';
 renderTimerBoard();updateWakeButton();window.FoodHandlingUI?.mount(r.id);
}
function stepChange(by){
 if(!cook)return;
 const n=cook.index+by,r=recipe(cook.id);
 if(n<0||n>r.steps.length)return;
 cook.index=n;saveCursor();if(window.speechSynthesis)window.speechSynthesis.cancel();
 // Moving between steps does not modify other timers.
 renderCook();
 $("#cookStepHeading")?.focus();
}
setInterval(timerTick,700);
document.addEventListener("visibilitychange",()=>{
 timerTick();
 if(!document.hidden&&wakeRequested&&cook&&!wakeLock){void toggleWakeLock();}
});
window.addEventListener("pageshow",timerTick);
function copyShop(){
 const toBuy=D.shopping.filter((_,i)=>!state.checked.includes(i));
 const content="WOOLWORTHS V6 · TO BUY (estimates, not live Dubbo prices)\n\n"+toBuy.map(item=>item.buy+" × "+item.name+" — "+money(item.price)+"\nUse: "+item.use).join("\n\n")+"\n\nEstimate remaining: "+money(toBuy.reduce((s,i)=>s+i.price,0))+"\nCheck labels and current shelf prices.";
 if(navigator.clipboard?.writeText){navigator.clipboard.writeText(content).then(()=>toast("Shopping list copied")).catch(()=>fallbackCopy(content));}else fallbackCopy(content);
}
function fallbackCopy(content){const t=document.createElement("textarea");t.value=content;document.body.append(t);t.select();try{document.execCommand("copy");toast("Shopping list copied");}catch{toast("Copy unavailable on this browser");}t.remove();}
function resetAll(){if(!confirm("Clear all saved shopping ticks and 20-day planning progress on this device?"))return;state=makeState();save();renderShop();renderPlan();toast("Progress reset");}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-goto]");if(nav){if(nav.tagName==="A")e.preventDefault();setRoute(nav.dataset.goto);return}
 const typeBtn=e.target.closest("[data-recipe-type]");if(typeBtn){changeRecipeType(typeBtn.dataset.recipeType);return;}
 const choice=e.target.closest("[data-select]");if(choice){if(!selectRecipe(choice.dataset.select))return;if(recipeType!=="all"&&recipe(selected).category!==recipeType)recipeType=recipe(selected).category;renderCards();setRoute("recipes");renderDetail();setTimeout(()=>$("#selected-recipe")?.scrollIntoView({behavior:"smooth",block:"start"}),40);return}
 const scaled=e.target.closest("#recipeDetail .stepper [data-servings]");if(scaled){applyServingChange(scaled);return}
 const start=e.target.closest("[data-start]");if(start){openCook(start.dataset.start);return}
 if(e.target.closest("#jumpToShop")){setRoute("shop");return}
 if(e.target.closest("#closeCook")){closeCook();return}
 if(e.target.closest("#readCookStep")&&cook&&window.speechSynthesis){const r=recipe(cook.id),s=r.steps[cook.index];if(s){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s.title+". "+window.RecipeMethods.actions(r,s,cook.portions).join(" "));u.lang="en-AU";window.speechSynthesis.speak(u);}return;}
 if(e.target.closest("[data-resume-cook]")){const id=e.target.closest("[data-resume-cook]").dataset.resumeCook;if(R.some(x=>x.id===id))openCook(id,savedStep(id));return;}
 if(e.target.closest("[data-restart-cook]")){const id=e.target.closest("[data-restart-cook]").dataset.restartCook;if(!R.some(x=>x.id===id))return;if(!confirm("Restart this recipe's navigation and action checks? Existing timers and ingredient checks are kept."))return;delete cursors[id];storeObject(CURSOR_KEY,cursors);clearCookActions(id);openCook(id,0);return;}
 if(e.target.closest("#nextStep")){stepChange(1);return}
 if(e.target.closest("#prevStep")){stepChange(-1);return}
 if(e.target.closest("#resetPrep") && cook){delete state.prepped[cook.id];save();renderCook();return}
 if(e.target.closest("#cookWakeLock")){void toggleWakeLock();return}
 if(e.target.closest("#timerToggle")){const id=currentTimerId(),t=timers[id];if(id)handleTimerAction(t?.status==="running"?"pause":"start",id);return}
 if(e.target.closest("#timerReset")){const id=currentTimerId();if(id)handleTimerAction("reset",id);return}
 const timerButton=e.target.closest("[data-timer-action]");if(timerButton){handleTimerAction(timerButton.dataset.timerAction,timerButton.dataset.timerId);return}
 if(e.target.closest("#floatingTimers")){const first=Object.values(timers).sort((a,b)=>(a.status==="running"?0:a.status==="done"?1:2)-(b.status==="running"?0:b.status==="done"?1:2))[0];if(first)openCook(first.recipeId,first.stepIndex);return}
 if(e.target.closest("#finishCook")){if(!cook)return;const required=window.FoodSafety.checklist(recipe(cook.id),cook.portions);if(!required.every(x=>cook.safetyChecked.includes(x.id))){toast("Finish the food-safety checklist before marking the batch complete.");return;}if(!state.finished.includes(cook.id))state.finished.push(cook.id);const finishedId=cook.id;save();closeCook();delete cursors[finishedId];storeObject(CURSOR_KEY,cursors);clearCookActions(finishedId);if(location.hash==="#recipes")renderDetail();toast("Cook-up checklist acknowledged. Food safety depends on actual handling and temperatures.");return}
 if(e.target.closest("#copyShop")){copyShop();return}
 if(e.target.closest("#printShop")){window.print();return}
 if(e.target.closest("#resetProgress")){resetAll();return}
 const filter=e.target.closest("[data-filter]");if(filter){shopFilter=filter.dataset.filter;renderShop();}
});
document.addEventListener("change",e=>{
 if(e.target.id==="cookStepSelect"&&cook){const n=Number(e.target.value);if(Number.isInteger(n))stepChange(n-cook.index);return;}
 if(e.target.matches("[data-cook-action]")&&cook){const i=Number(e.target.dataset.cookAction),key=actionKey(),a=new Set(Array.isArray(actionChecks[key])?actionChecks[key]:[]);if(e.target.checked)a.add(i);else a.delete(i);actionChecks[key]=[...a];storeObject(ACTION_KEY,actionChecks);e.target.closest("li")?.classList.toggle("kitchen-checked",e.target.checked);return;}

 if(e.target.matches("[data-cook-safety]")&&cook){
   const possible=window.FoodSafety.checklist(recipe(cook.id),cook.portions);const ids=new Set(possible.map(x=>x.id));
   const selected=e.target.dataset.cookSafety;if(!ids.has(selected))return;
   const next=new Set(cook.safetyChecked);
   if(e.target.checked)next.add(selected);else next.delete(selected);
   cook.safetyChecked=[...next];
   const remaining=possible.filter(x=>!next.has(x.id)).length;
   const status=$("#cookSafetyRemaining");if(status)status.textContent=remaining?remaining+" reminders not yet acknowledged":"All reminders acknowledged; use your own judgement about actual food safety.";
   const done=$("#finishCook");if(done)done.disabled=remaining!==0;
   return;
 }
 if(e.target.matches("[data-prep-index]") && cook){
  const n=Number(e.target.dataset.prepIndex),r=recipe(cook.id);
  if(!Number.isInteger(n)||n<0||n>=r.ingredients.length)return;
  const ready=new Set(Array.isArray(state.prepped[cook.id])?state.prepped[cook.id]:[]);
  if(e.target.checked)ready.add(n);else ready.delete(n);
  state.prepped[cook.id]=[...ready].filter(i=>Number.isInteger(i)&&i>=0&&i<r.ingredients.length);save();
  const progress=$("#prepProgress");if(progress)progress.textContent=state.prepped[cook.id].length+"/"+r.ingredients.length+" ready";
  return;
 }
 if(e.target.matches("[data-item]")){const n=Number(e.target.dataset.item);state.checked=e.target.checked?Array.from(new Set([...state.checked,n])):state.checked.filter(x=>x!==n);save();renderShop();}
 if(e.target.matches("[data-day]")){const n=Number(e.target.dataset.day);state.days=e.target.checked?Array.from(new Set([...state.days,n])):state.days.filter(x=>x!==n);save();renderPlan();}
});
document.addEventListener("input",e=>{if(e.target.matches("[data-yield-key]")){const key=e.target.dataset.yieldKey;yieldWeights[key]=e.target.value;storeObject(YIELD_KEY,yieldWeights);const out=document.querySelector("[data-yield-output=\""+key+"\"]");if(out)out.textContent=portionOutput(e.target.value);}});
$("#shopSearch").addEventListener("input",e=>{search=e.target.value.toLowerCase().trim();renderShop();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&cook){closeCook();return}if(e.key==="Tab"&&cook){const list=$("button:not(:disabled),input:not(:disabled),a[href],select:not(:disabled)",$("#cookOverlay")).filter(el=>el.getClientRects().length);if(list.length){const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){last.focus();e.preventDefault();}else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault();}}}});
window.addEventListener("hashchange",()=>renderView(location.hash.slice(1)));
servings=recipe(selected).yield;window.FoodDataBackup?.init();window.FoodTrial?.init();renderCards();renderDetail();renderPlan();renderShop();renderSources();window.FoodMedia?.init();window.FoodNutrition?.render();renderView(location.hash.slice(1));
window.HealthiestFoodMainAppReady=true;
const requestedCook=new URLSearchParams(location.search).get("cook");
if(requestedCook==="pantry-ten"&&selectRecipe(requestedCook)){renderCards();renderDetail();setRoute("recipes");openCook(requestedCook,savedStep(requestedCook));}

})();
