/* Role-specific versions of each screen (wraps the feature views). */
const _d=V.dashboard;
V.dashboard=function(){const r=S.role;if(r==='teacher')return scoped(_d).replace(/<div class="card stat [^"]*"><b>[^<]*<\/b><span>Outstanding fees<\/span><\/div>/,'');
 const h=_d(),n=r==='principal'?apprN():0;return n?h.replace('<div class=grid>',()=>`<div class=card style="border-color:var(--wr)"><b>Approvals:</b> ${n} decision${n>1?'s':''} waiting for you. <a href="#" onclick="go('approve');return false">Open approvals</a></div><div class=grid>`):h};
[['attendance',h=>noBtn(h)],['reports',h=>noBtn(h)]].forEach(([v,pv])=>{const o=V[v];V[v]=()=>S.role==='teacher'?scoped(o):S.role==='principal'?pv(o()):o()});
{const o=V.fees;V.fees=()=>S.role==='principal'?ro(o()):o()}
{const o=V.children;V.children=()=>S.role==='teacher'?noBtn(scoped(o)):o()}
{const o=V.saferelease;V.saferelease=()=>S.role==='teacher'?noAct(scoped(o),'colForm|revoke'):o()}
{const o=V.health;V.health=()=>S.role==='teacher'?noAct(scoped(o),'medForm'):o()}
{const o=V.staff;V.staff=()=>S.role==='teacher'?noAct(scoped(o,1),'leaveAct'):S.role==='admin'?noAct(o(),'leaveAct'):o()}
{const o=V.comms;V.comms=()=>{if(S.role!=='teacher')return o();ctab='send';return scoped(o).replace('<option value=all>All parents</option>','').replace(/<button class="sec" onclick="ctab='auto';render\(\)">Automated reminders<\/button>/,'')}}
{const o=V.meals;V.meals=()=>{const h=o();return S.role==='admin'?h:`<h1>Meals</h1><p class=mu>This week’s published menu.</p>${mealCard()}`+(S.role==='teacher'?scoped(()=>o()):h).slice(h.indexOf('<div class=card><h3>Dietary needs'))}}
{const o=V.parent;V.parent=function(){if(S.role!=='parent')return o();const kids=S.ch.filter(c=>c.g[0]&&c.g[0].n===S.pw);if(!kids.some(k=>k.id===pp))pp=(kids[0]||{}).id;
 return o().replace(/<div class=tools><label>Viewing as[\s\S]*?<\/select><\/label><\/div>/,kids.length>1?`<div class=tools><label>Child <select onchange="pp=this.value;render()">${M(kids,k=>`<option value=${k.id} ${k.id===pp?'selected':''}>${esc(k.name)}</option>`)}</select></label></div>`:'').replace(/<p class=mu>Preview of what a parent sees[^<]*<\/p>/,`<p class=mu>Welcome, ${esc(S.pw)}.</p>`)}}
{const o=incForm;incForm=function(){o();if(S.role==='teacher'){const k=S.ch.filter(c=>c.cls===tcls()).map(c=>c.id);[...document.querySelector('#dlg select[name=child]').options].forEach(x=>{if(!k.includes(x.value))x.remove()})}}}
{const o=leaveForm;leaveForm=function(){o();if(S.role==='teacher')[...document.querySelector('#dlg select[name=st]').options].forEach(x=>{if(x.value!==S.tw)x.remove()})}}
{const o=allPresent;allPresent=function(){if(S.role==='teacher')af=tcls();o()}}
