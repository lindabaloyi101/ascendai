/* Online applications, document checks, approval and enrolment. */
const DOCS=[['pid','Parent / guardian ID',1],['bc','Child’s birth certificate',1],['poa','Proof of address',1],['imm','Immunisation / clinic card',1],['maid','Medical aid card',0]],req=DOCS.filter(d=>d[2]);
const App=id=>S.apps.find(x=>x.id===id),occ=c=>S.ch.filter(x=>x.cls===c).length,sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB',
ready=a=>req.every(d=>((a.docs||{})[d[0]]||{}).v==='ok')&&!!a.dobOk,
stat=a=>{if(['Enrolled','Declined','Waitlist'].includes(a.s))return a.s;const D=a.docs||{};if(ready(a))return'Ready to enrol';if(req.some(d=>!D[d[0]]||D[d[0]].v==='rejected'))return Object.keys(D).length?'Docs needed':'New';return'In review'},
SK={'New':'warn','Docs needed':'bad','In review':'warn','Ready to enrol':'ok','Waitlist':'','Enrolled':'ok','Declined':''};
let ef='all';
function fit(dob){const n=new Date(),b=new Date(dob),m=(n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth();
 return S.cl.find(c=>{const r=c.age.match(/(\d+)\s*[–-]\s*(\d+)\s*(month|year)/i);if(!r)return 0;const k=/year/i.test(r[3])?12:1;return m>=r[1]*k&&m<r[2]*k})||S.cl[0]}
const _mg=migrate;
migrate=function(){_mg();
 const ago=m=>{const x=new Date();x.setMonth(x.getMonth()-m);return td(x)},f=(n,z,v)=>({f:n,z,at:Date.now()-864e5,v:v||'pending'});
 if(S.regFee==null)S.regFee=600;
 if(!S.apps)S.apps=[
  {id:uid(),ref:'APP-0001',t:Date.now()-1728e5,s:'',child:{name:'Sizwe Zulu',dob:ago(9),start:td(),med:''},g:[{n:'Nokuthula Zulu',rel:'Mother',ph:'082 555 1000',email:'nokuthula@example.com',idn:'8001015000080'}],em:{n:'Zodwa Zulu',rel:'Aunt',ph:'073 555 4410'},consent:true,docs:{pid:f('zulu-id.pdf','240 KB'),bc:f('sizwe-birth-cert.jpg','1.2 MB'),poa:f('municipal-bill.pdf','310 KB'),imm:f('clinic-card.jpg','980 KB')}},
  {id:uid(),ref:'APP-0002',t:Date.now()-864e5,s:'',child:{name:'Mia Fourie',dob:ago(26),start:td(),med:'Eczema'},g:[{n:'Anele Fourie',rel:'Mother',ph:'083 555 2231',email:'anele@example.com',idn:'9103205011086'}],em:{n:'Pieter Fourie',rel:'Grandfather',ph:'021 555 7712'},consent:true,docs:{pid:f('anele-id.jpg','860 KB','ok'),bc:Object.assign(f('mia-bc.jpg','2.4 MB','rejected'),{note:'Photo is blurry – please re-upload'}),imm:f('mia-clinic.pdf','410 KB')}},
  {id:uid(),ref:'APP-0003',t:Date.now()-3456e5,s:'',dobOkSeed:1,dobOk:true,child:{name:'Jabu Khoza',dob:ago(15),start:td(),med:'Mild asthma'},g:[{n:'Thandi Khoza',rel:'Mother',ph:'084 555 3390',email:'thandi@example.com',idn:'8812045033081'},{n:'Sello Khoza',rel:'Father',ph:'084 555 3391',idn:''}],em:{n:'Grace Khoza',rel:'Grandmother',ph:'011 555 1180'},consent:true,docs:{pid:f('thandi-id.pdf','220 KB','ok'),bc:f('jabu-bc.pdf','540 KB','ok'),poa:f('lease.pdf','1.1 MB','ok'),imm:f('jabu-clinic.pdf','600 KB','ok')}}];
 save()};
V.enrol=function(){const L=[...S.apps].reverse(),F=ef==='all'?L:L.filter(a=>stat(a)===ef),n=s=>S.apps.filter(a=>stat(a)===s).length;
 return`<h1>Enrolment</h1><p class=mu>Online applications, document checks and enrolment into classes.</p>
<div class=stats>${[['Applications',S.apps.length],['New / in review',n('New')+n('In review')],['Docs needed',n('Docs needed')],['Ready to enrol',n('Ready to enrol')],['Waitlist',n('Waitlist')]].map(([l,v])=>`<div class="card stat"><b>${v}</b><span>${l}</span></div>`).join('')}</div>
<div class=tools><select onchange="ef=this.value;render()"><option value=all>All statuses</option>${M(Object.keys(SK),s=>`<option ${s===ef?'selected':''}>${s}</option>`)}</select><button onclick="appForm()">Preview parent application form</button><label style="display:flex;gap:6px;align-items:center">Registration fee (R)<input type=number min=0 value=${S.regFee} onchange="S.regFee=+this.value;save()" style="width:90px"></label></div>
<div class=card><table><tr><th>Child<th>Parent<th>Documents<th>Status<th></tr>${M(F,a=>{const s=stat(a),v=req.filter(d=>((a.docs||{})[d[0]]||{}).v==='ok').length;return`<tr><td>${esc(a.child.name)}<small>${a.ref} · ${age(a.child.dob)}</small><td>${esc(a.g[0].n)}<small>${esc(a.g[0].ph)}</small><td>${v}/${req.length} verified<td>${chip(s,SK[s])}${s==='Ready to enrol'?(a.appr?'<small>Approved</small>':a.sent?'<small>Awaiting principal</small>':''):''}<td class=act><button class=sec onclick="appDlg('${a.id}')">Review</button>`})||'<tr><td colspan=5 class=mu>No applications.'}</table></div>
<div class=card><h3>Places available</h3><div class=grid>${M(S.cl,c=>`<div><b>${esc(c.name)}</b> <small style=display:inline>${esc(c.age)}</small><div class=bar><i style="width:${Math.min(100,occ(c.id)/c.cap*100)}%"></i></div>${Math.max(0,c.cap-occ(c.id))} of ${c.cap} places left</div>`)}</div></div>`};
function appDlg(id){const a=App(id),s=stat(a),D=a.docs||{},fc=fit(a.child.dob),closed=['Enrolled','Declined'].includes(a.s),g=a.g[0];
 open(`<div style="max-height:80vh;overflow:auto"><h3>${esc(a.child.name)} ${chip(s,SK[s])}</h3><p class=mu>${a.ref} · submitted ${fdt(a.t)}</p>
<p><b>Date of birth:</b> ${a.child.dob} (${age(a.child.dob)}) · <b>Start:</b> ${a.child.start}<br><b>Medical:</b> ${esc(a.child.med||'None stated')}<br><b>${esc(g.rel||'Parent')}:</b> ${esc(g.n)} · ${esc(g.ph)} · ${esc(g.email||'')} · ${mask(g.idn)}${a.g[1]?`<br><b>${esc(a.g[1].rel||'Guardian 2')}:</b> ${esc(a.g[1].n)} · ${esc(a.g[1].ph)}`:''}<br><b>Emergency:</b> ${esc(a.em.n||'–')} ${esc(a.em.ph||'')}<br>${a.consent?chip('POPIA consent given','ok'):chip('No consent','bad')}</p>
<h3>Documents</h3><table>${M(DOCS,([k,n,r])=>{const x=D[k];return`<tr><td>${n}${r?'':' <small style=display:inline>(optional)</small>'}<td>${x?esc(x.f)+'<small>'+x.z+' · '+fdt(x.at)+(x.note?' · '+esc(x.note):'')+'</small>':'<span class=mu>Not uploaded</span>'}<td>${x?chip(x.v==='ok'?'Verified':x.v==='rejected'?'Rejected':'To check',x.v==='ok'?'ok':x.v==='rejected'?'bad':'warn'):r?chip('Missing','bad'):''}<td class=act>${x&&!closed?(x.v!=='pending'?`<button class=sec onclick="docV('${a.id}','${k}','pending')">Undo</button>`:`<button onclick="docV('${a.id}','${k}','ok')">Verify</button><button class=sec onclick="docV('${a.id}','${k}','rejected')">Reject</button>`):''}`})}</table>
${a.s==='Declined'?`<p>${chip('Declined','bad')} ${esc(a.reason||'')}</p>${S.role==='principal'?`<button onclick="reopenApp('${a.id}')">Reopen application</button>`:''}`:''}${closed?'':`<label class=rad style="margin-top:10px"><input type=checkbox ${a.dobOk?'checked':''} onchange="App('${a.id}').dobOk=this.checked;save();reopen('${a.id}');render()"><span>Date of birth and ID details match the documents</span></label>
<p style="margin-top:12px"><label>Enrol into class<select id=ecl>${M(S.cl,c=>`<option value=${c.id} ${c.id===fc.id?'selected':''}>${esc(c.name)} (${esc(c.age)}) – ${Math.max(0,c.cap-occ(c.id))} places left</option>`)}</select></label><small>Suggested from age: ${esc(fc.name)}</small></p>
${actBtns(a)}`}
<p><button class=sec onclick="shut()">Close</button></p><small>Demo: only file names are kept. The live system stores files privately and shows a secure preview.</small></div>`)}

function docV(id,k,v){const a=App(id),d=a.docs[k],nmx=DOCS.find(x=>x[0]===k)[1],done=n=>{d.v=v;d.note=n||'';log('app',`${nmx} ${v==='ok'?'verified':v==='pending'?'reset to “to check”':'rejected – parent notified'} for ${a.child.name} (${a.ref})`);toast(v==='rejected'?'Document rejected':v==='ok'?'Document verified':'Document reset');reopen(id);render()};
 if(v==='rejected')askText({title:'Reject '+nmx,label:'Reason (shown to the parent)',value:'Photo is unclear – please re-upload',required:true,ok:'Reject document',cancel:()=>reopen(id)},done);else done('')}
function declApp(id){const a=App(id),had=$('#dlg').open;askText({title:'Decline application for '+a.child.name,label:'Reason (shown to the parent)',required:true,ok:'Decline application',cancel:()=>{if(had)reopen(id)}},t=>{a.s='Declined';a.reason=t;a.decAt=Date.now();log('app',`Application ${a.ref} declined for ${a.child.name}: ${t}`);toast('Application declined');render()})}
function reopenApp(id){const a=App(id);a.s='';delete a.reason;log('app',`Application ${a.ref} reopened for ${a.child.name}`);toast('Application reopened');reopen(id);render()}
function enrolApp(id){const a=App(id),cl=$('#ecl').value,c=S.cl.find(x=>x.id===cl);if(!c||!ready(a)||!a.appr){toast('This application is not ready to enrol');return}
 if(occ(cl)>=c.cap)confirmBox(c.name+' is full. Enrol over capacity?',()=>finishEnrol(a,c),()=>reopen(id));else finishEnrol(a,c)}
function finishEnrol(a,c){const k={id:'k'+uid(),name:a.child.name,dob:a.child.dob,cls:c.id,med:a.child.med||'',consent:!!a.consent,g:a.g.map(x=>({n:x.n,rel:x.rel,ph:x.ph,idn:x.idn})),em:a.em||{}};
 S.ch.push(k);a.s='Enrolled';a.childId=k.id;if(S.regFee>0)S.inv.push({id:uid(),child:k.id,month:mon(),desc:'Registration fee',amt:S.regFee,pay:[]});
 log('enrol',`${k.name} enrolled in ${c.name} (${a.ref}): registration fee invoiced, parent notified`);shut();toast(k.name+' enrolled in '+c.name);render()}
function reqDocs(id){const a=App(id),D=a.docs||{},m=req.filter(d=>!D[d[0]]||D[d[0]].v==='rejected').map(d=>d[1]);if(!m.length){toast('Nothing outstanding');return}
 log('app',`Document request sent to ${a.g[0].n} for ${a.child.name}: ${m.join(', ')}`);toast('Parent notified of missing documents')}
function waitApp(id){const a=App(id);a.s='Waitlist';log('app',`${a.child.name} (${a.ref}) added to the waitlist`);shut();render()}
function appForm(pid){const k=pid&&K1(pid),g=k?k.g[0]:{},e=k?k.em:{},mx=td(),mn=td(new Date(Date.now()-7*365.25*864e5));
 open(`<form onsubmit="return submitApp(this)" style="max-height:80vh;overflow:auto"><h3>Apply for a place</h3><p class=mu>Upload documents now or add them later from the parent portal. PDF, JPG or PNG, up to 5 MB each.</p>
<b>Child</b><div class=fg><label>Full name<input name=name required></label><label>Date of birth<input type=date name=dob required min=${mn} max=${mx}></label><label>Preferred start date<input type=date name=start value=${mx} required></label></div><label>Allergies, medical conditions, medication<textarea name=med rows=2></textarea></label>
<b>Parent / guardian</b><div class=fg><label>Full name<input name=n0 required value="${esc(g.n)}"></label><label>Relationship<input name=r0 required value="${esc(g.rel)}"></label><label>Cell (+27)<input name=p0 type=tel required value="${esc(g.ph)}"></label><label>Email<input name=e0 type=email required></label><label>SA ID / passport<input name=i0 required value="${esc(g.idn)}"></label></div>
<b>Second guardian (optional)</b><div class=fg><label>Full name<input name=n1></label><label>Relationship<input name=r1></label><label>Cell<input name=p1 type=tel></label><label>SA ID / passport<input name=i1></label></div>
<b>Emergency contact</b><div class=fg><label>Name<input name=en value="${esc(e.n)}"></label><label>Relationship<input name=er value="${esc(e.rel)}"></label><label>Phone<input name=ep type=tel value="${esc(e.ph)}"></label></div>
<b>Documents</b><div class=fg>${M(DOCS,([k,n,r])=>`<label>${n}${r?' *':' (optional)'}<input type=file name=f_${k} accept=".pdf,.jpg,.jpeg,.png"></label>`)}</div>
<label class=rad><input type=checkbox name=consent required><span>I consent to the centre processing my and my child’s information for enrolment (POPIA)</span></label><p><button>Submit application</button> ${cancel}</p></form>`)}
function submitApp(f){const d=fd(f),D={};let big='';if(d.dob>td()){toast('Date of birth cannot be in the future');return false}
 DOCS.forEach(([k])=>{const x=f.elements['f_'+k].files[0];if(!x)return;if(x.size>5242880)big=x.name;else D[k]={f:x.name,z:sz(x.size),at:Date.now(),v:'pending'}});
 if(big){toast(big+' is over 5 MB');return false}
 const a={id:uid(),ref:'APP-'+String(S.apps.length+1).padStart(4,'0'),t:Date.now(),s:'',child:{name:d.name,dob:d.dob,start:d.start,med:d.med},g:[0,1].map(i=>({n:d['n'+i],rel:d['r'+i],ph:d['p'+i],email:d['e'+i],idn:d['i'+i]})).filter(x=>x.n),em:{n:d.en,rel:d.er,ph:d.ep},consent:!!d.consent,docs:D},
 m=req.filter(x=>!D[x[0]]).map(x=>x[1]);
 S.apps.push(a);log('app',`New application ${a.ref} for ${d.name} from ${d.n0}`);shut();
 open(`<h3>Application received ✅</h3><p>Reference <b>${a.ref}</b>. We will review it and contact ${esc(d.n0.split(' ')[0])} on WhatsApp or email.</p>${m.length?`<p><b>Still needed:</b> ${m.join(', ')}. Upload these from the parent portal.</p>`:'<p>All required documents received.</p>'}<button onclick="shut()">Done</button>`);render();return false}
function upDoc(id,k){open(`<form onsubmit="return saveDoc(this,'${id}','${k}')"><h3>Upload: ${DOCS.find(x=>x[0]===k)[1]}</h3><label>File (PDF, JPG or PNG, up to 5 MB)<input type=file name=file accept=".pdf,.jpg,.jpeg,.png" required></label><p><button>Upload</button> ${cancel}</p></form>`)}
function saveDoc(f,id,k){const x=f.elements.file.files[0];if(!x)return false;if(x.size>5242880){toast('File is over 5 MB');return false}
 const a=App(id);a.docs[k]={f:x.name,z:sz(x.size),at:Date.now(),v:'pending'};log('app',`${a.g[0].n} uploaded ${DOCS.find(d=>d[0]===k)[1]} for ${a.ref}`);shut();toast('Uploaded – the centre will check it');render();return false}
const reopen=id=>{shut();appDlg(id)};
function actBtns(a){const r=S.role,ok=ready(a),id=a.id;let b='';
 if(ok&&a.appr)b+=`<button onclick="enrolApp('${id}')">Enrol child</button>`;
 else if(ok&&r==='principal')b+=`<button onclick="approveApp('${id}')">Approve enrolment</button>`;
 else if(ok&&a.sent)b+=chip('Awaiting principal approval','warn');
 else if(ok)b+=`<button onclick="sendApp('${id}')">Send for principal approval</button>`;
 else b+=`<button disabled style="opacity:.45">Enrol child</button>`;
 b+=`<button class=sec onclick="reqDocs('${id}')">Request missing documents</button>${a.s==='Waitlist'?'':`<button class=sec onclick="waitApp('${id}')">Add to waitlist</button>`}`;
 if(r==='principal')b+=`<button class=danger onclick="declApp('${id}')">Decline</button>`;
 return b+(ok?'':'<small>Unlocks once every required document is verified and details are confirmed.</small>')}
function sendApp(id){const a=App(id);a.sent=true;log('app',`${a.child.name} (${a.ref}) sent to the principal for approval`);toast('Sent to the principal');reopen(id);render()}
function approveApp(id){const a=App(id);a.sent=a.appr=true;log('app',`Enrolment approved by the principal: ${a.child.name} (${a.ref})`);toast('Approved – ready to enrol');if($('#dlg').open)reopen(id);render()}
