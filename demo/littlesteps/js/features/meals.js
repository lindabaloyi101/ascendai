/* Weekly meal planning and the parent menu card. */
const DAYS=[['mon','Monday'],['tue','Tuesday'],['wed','Wednesday'],['thu','Thursday'],['fri','Friday']],
SLOTS=[['b','Breakfast'],['s1','Morning snack'],['l','Lunch'],['s2','Afternoon snack']],
ALG={Milk:/milk|dairy|lactose/i,Eggs:/egg/i,Gluten:/gluten|wheat|coel/i,Nuts:/nut/i,Fish:/fish/i,Soy:/soy/i};
let mw=0;
const mkey=(o=0)=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-((d.getDay()+6)%7)+o*7);return td(d)},
AL=c=>Object.keys(ALG).filter(k=>ALG[k].test((c.med||'')+' '+(c.meds||'')));
const _mgm=migrate;
migrate=function(){_mgm();
 if(!S.meals){const w={note:'Water is offered throughout the day. Menu may change if deliveries are delayed.',
  mon:{b:'Oats porridge with banana',s1:'Apple slices',l:'Chicken & vegetable rice',s2:'Cheese & crackers',al:['Milk','Gluten']},
  tue:{b:'Maize meal porridge',s1:'Pear',l:'Beef mince with butternut & pasta',s2:'Rusks & rooibos',al:['Gluten']},
  wed:{b:'Scrambled egg on toast',s1:'Banana',l:'Fish fingers, mash & green beans',s2:'Yoghurt & fruit',al:['Eggs','Gluten','Fish','Milk']},
  thu:{b:'Weet-Bix with milk',s1:'Orange wedges',l:'Lentil & vegetable stew with rice',s2:'Peanut-free oat biscuits',al:['Milk','Gluten']},
  fri:{b:'Pap with sweet milk',s1:'Melon',l:'Baked chicken, sweet potato & peas',s2:'Fruit salad',al:['Milk']}};
  S.meals={wk:{[mkey()]:w},pub:{[mkey()]:true}}}
 save()};
V.meals=function(){const k=mkey(mw),w=S.meals.wk[k]||{},pub=!!S.meals.pub[k],hs=S.ch.filter(c=>AL(c).length);
 return`<h1>Meals</h1><p class=mu>Plan the weekly menu. Published menus show in each parent’s portal.</p>
<div class=tools><button class="${mw?'sec':''}" onclick="mw=0;render()">This week</button><button class="${mw?'':'sec'}" onclick="mw=1;render()">Next week</button>${chip(pub?'Published':'Draft – parents can’t see it',pub?'ok':'warn')}<small style=display:inline>Week of ${k}</small></div>
<form onsubmit="return saveMeals(this,'${k}',event)"><div class=grid>${M(DAYS,([d,n])=>{const m=w[d]||{};return`<div class=card><h3>${n}</h3>${M(SLOTS,([s,l])=>`<label>${l}<input name=${d}_${s} value="${esc(m[s])}"></label>`)}<small style="margin:8px 0 2px">Contains allergens</small>${M(Object.keys(ALG),x=>`<label style="display:inline-block;margin-right:10px;color:var(--tx)"><input type=checkbox name=${d}_al value=${x} ${(m.al||[]).includes(x)?'checked':''}> ${x}</label>`)}</div>`})}</div>
<div class=card style="margin-top:12px"><label>Note for parents (optional)<input name=note value="${esc(w.note)}"></label></div>
<div class=tools><button value=1>Save &amp; publish</button><button class=sec value=0>Save as draft</button><button type=button class=sec onclick="copyWk()">Copy previous week</button></div></form>
<div class=card><h3>Dietary needs this week</h3><table><tr><th>Child<th>Allergy / condition<th>Menu clashes</tr>${M(hs,c=>{const a=AL(c),hit=DAYS.filter(([d])=>a.some(x=>((w[d]||{}).al||[]).includes(x))).map(x=>x[1]);return`<tr><td>${esc(c.name)}<small>${esc(cn(c.cls))}</small><td>${chip(esc(c.med),'bad')}<td>${hit.length?chip(hit.join(', '),'warn')+'<small>Prepare a safe alternative</small>':chip('None','ok')}`})||'<tr><td colspan=3 class=mu>No allergies on record.'}</table></div>`};
function saveMeals(f,k,ev){const w={note:f.elements.note.value};DAYS.forEach(([d])=>{w[d]={al:[...f.querySelectorAll('[name='+d+'_al]:checked')].map(x=>x.value)};SLOTS.forEach(([s])=>w[d][s]=f.elements[d+'_'+s].value.trim())});
 const p=!!ev.submitter&&ev.submitter.value==='1';S.meals.wk[k]=w;S.meals.pub[k]=p;log('meal',`Menu for week of ${k} ${p?'published':'saved as draft'}`);toast(p?'Menu published – parents can see it':'Draft saved');render();return false}
function copyWk(){const src=S.meals.wk[mkey(mw-1)];if(!src){toast('No previous week to copy');return}S.meals.wk[mkey(mw)]=JSON.parse(JSON.stringify(src));S.meals.pub[mkey(mw)]=false;log('meal','Previous menu copied as draft');toast('Copied as a draft');render()}
function mealCard(cid){const k=mkey(),w=S.meals.wk[k],c=K1(cid),a=c?AL(c):[],t=(new Date().getDay()+6)%7;
 if(!w||!S.meals.pub[k])return`<div class=card><h3>This week’s menu</h3><p class=mu>This week’s menu has not been published yet.</p></div>`;
 return`<div class=card><h3>This week’s menu</h3>${a.length?`<p>${chip('⚠ '+esc(c.name.split(' ')[0])+' – '+a.join(', ')+' allergy on file','bad')}</p>`:''}${M(DAYS,([d,n],i)=>{const m=w[d]||{},hit=a.filter(x=>(m.al||[]).includes(x));return`<p style="margin:6px 0;${i===t?'background:var(--wrb);border-radius:8px;padding:5px 7px':''}"><b>${n}</b>${i===t?' (today)':''} ${hit.length?chip('Contains '+hit.join(', ')+' – we will prepare an alternative','bad'):''}<small>${SLOTS.filter(([s])=>m[s]).map(([s,l])=>l+': '+esc(m[s])).join(' · ')}</small>${(m.al||[]).length?`<small>Allergens: ${m.al.join(', ')}</small>`:''}</p>`})}${w.note?`<p class=mu>${esc(w.note)}</p>`:''}</div>`}
