/* Roles: who can see what, per-teacher scoping, role switcher. */
const RN={admin:'Admin',principal:'Principal',teacher:'Teacher',parent:'Parent'},
RV={admin:['dashboard','enrol','children','classes','attendance','saferelease','comms','fees','reports','meals','health','staff'],
 principal:['approve','dashboard','enrol','children','classes','attendance','saferelease','comms','fees','reports','meals','health','staff'],
 teacher:['dashboard','children','attendance','reports','saferelease','meals','health','comms','staff'],parent:['parent']},
NAVALL=[...NAV,['approve','✔️ Approvals']];
let SC=0;
const _sv=save;
save=function(){if(!SC)_sv()};
const tcls=()=>(S.st.find(s=>s.id===S.tw)||{}).cls,
noBtn=h=>h.replace(/<button[^>]*>[\s\S]*?<\/button>/g,''),ro=h=>noBtn(h).replace(/<(input|select|textarea)\b/g,'<$1 disabled'),
noAct=(h,f)=>h.replace(new RegExp('<button[^>]*onclick="(?:'+f+')\\([^"]*"[^>]*>[\\s\\S]*?<\\/button>','g'),''),
parents=()=>[...new Set(S.ch.map(c=>c.g[0]&&c.g[0].n).filter(Boolean))],
apprN=()=>S.apps.filter(a=>a.sent&&!a.appr&&!['Enrolled','Declined'].includes(a.s)).length+S.leave.filter(l=>l.s==='Pending').length+S.inc.filter(i=>!i.so).length;
function scoped(fn,self){const id=tcls(),o={ch:S.ch,cl:S.cl,st:S.st,col:S.col,inv:S.inv,msg:S.msg,apps:S.apps,leave:S.leave,inc:S.inc,log:S.log};SC=1;
 try{S.cl=S.cl.filter(c=>c.id===id);S.ch=S.ch.filter(c=>c.cls===id);const k=S.ch.map(c=>c.id);S.st=S.st.filter(s=>self?s.id===S.tw:s.cls===id);S.col=S.col.filter(c=>k.includes(c.child));S.inv=[];S.apps=[];
  S.leave=S.leave.filter(l=>l.st===S.tw);S.inc=S.inc.filter(i=>k.includes(i.child));S.msg=S.msg.filter(m=>m.a==='c:'+id||(m.a||'').startsWith('k:')&&k.includes(m.a.slice(2)));S.log=S.log.filter(l=>!['fee','app','enrol'].includes(l.type));
  if(!k.includes(sc))sc=k[0]||'';return fn()}finally{Object.assign(S,o);SC=0}}
function setRole(r){S.role=r;if(r==='teacher'&&!S.tw)S.tw=(S.st.find(s=>s.role==='Teacher')||{}).id;if(r==='parent'&&!S.pw)S.pw=parents()[0];af=r==='teacher'?tcls():'all';sc='';pp='';view=RV[r][0];save();render();scrollTo(0,0)}
function swHtml(){const r=S.role;return`<div class=rolesw><label>Viewing as<select onchange="setRole(this.value)">${M(Object.keys(RN),k=>`<option value=${k} ${k===r?'selected':''}>${RN[k]}</option>`)}</select></label>
${r==='teacher'?`<label>Teacher<select onchange="S.tw=this.value;af=tcls();sc='';save();render()">${M(S.st.filter(s=>s.role==='Teacher'),s=>`<option value=${s.id} ${s.id===S.tw?'selected':''}>${esc(s.name)} · ${esc(cn(s.cls))}</option>`)}</select></label>`:''}
${r==='parent'?`<label>Parent<select onchange="S.pw=this.value;pp='';save();render()">${M(parents(),n=>`<option ${n===S.pw?'selected':''}>${esc(n)}</option>`)}</select></label>`:''}</div>`}
const _rn=render;
render=function(){S.role=S.role||'admin';const al=RV[S.role];if(!al.includes(view))view=al[0];
 NAV.length=0;al.forEach(v=>{let l=(NAVALL.find(n=>n[0]===v)||[v,v])[1];if(v==='approve'&&apprN())l+=' ('+apprN()+')';if(v==='staff'&&S.role==='teacher')l='👥 My day & leave';NAV.push([v,l])});
 _rn();$('#nav .brand').insertAdjacentHTML('afterend',swHtml())};
const _mgr=migrate;
migrate=function(){_mgr();S.role=S.role||'admin';S.apps.forEach(a=>{if(a.ref==='APP-0003'&&a.sent==null)a.sent=true});save()};
