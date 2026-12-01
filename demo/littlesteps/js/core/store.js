/* State: sample data, load/save, activity log, schema migration. */
let S,view='dashboard',af='all',sc='';
function seed(){
 const d=new Date(),cl=[['c1','Babies','3–12 months',12],['c2','Toddlers','1–2 years',15],['c3','Juniors','2–3 years',18],['c4','Seniors','3–5 years',20]].map(([id,name,age,cap])=>({id,name,age,cap}));
 const st=[['Nomsa Sithole','082 555 0141','Teacher','c1'],['Busisiwe Radebe','071 555 0172','Assistant','c1'],['Karen Jacobs','083 555 0118','Teacher','c2'],['Priya Govender','084 555 0163','Teacher','c3'],['Refilwe Molefe','072 555 0129','Teacher','c4'],['Annelie Pretorius','076 555 0190','Assistant','c4']].map(([name,phone,role,cls],i)=>({id:'t'+i,name,phone,role,cls}));
 const P=[['Amahle Zulu',8,'c1','Nokuthula Zulu','Mother','Sibusiso Zulu','Father',''],['Liam Naidoo',10,'c1','Kavitha Naidoo','Mother','Raj Naidoo','Father','Cow’s milk allergy'],['Aisha Patel',14,'c2','Fatima Patel','Mother','Yusuf Patel','Father',''],['Lwazi Dlamini',20,'c2','Zanele Dlamini','Mother','Themba Dlamini','Father','Asthma – pump in bag'],['Naledi Mahlangu',22,'c2','Palesa Mahlangu','Mother','Kagiso Mahlangu','Father',''],['Emma van der Merwe',28,'c3','Marlene van der Merwe','Mother','Pieter van der Merwe','Father','Peanut allergy – EpiPen'],['Sipho Nkosi',33,'c3','Busi Nkosi','Mother','Mandla Nkosi','Father',''],['Thabo Mokoena',40,'c4','Lerato Mokoena','Mother','Sipho Mokoena','Father',''],['Zanele Khumalo',50,'c4','Ayanda Khumalo','Mother','Bongani Khumalo','Father',''],['Ethan Botha',55,'c4','Chantel Botha','Mother','Johan Botha','Father','']];
 const ch=P.map(([name,m,cls,a,ar,b,br,med],i)=>{const x=new Date();x.setMonth(x.getMonth()-m);const sn=name.split(' ').pop();
  return{id:'k'+i,name,dob:td(x),cls,med,consent:i%4!==3,g:[{n:a,rel:ar,ph:'082 555 '+(1000+i*2),idn:String(8001015000080+i*10111111)},{n:b,rel:br,ph:'082 555 '+(1001+i*2),idn:''}],em:{n:'Gran '+sn,ph:'021 555 '+(2000+i),rel:'Grandmother'}}});
 const att={},t=td();
 for(let k=10;k>=1;k--){const x=new Date();x.setDate(x.getDate()-k);if([0,6].includes(x.getDay()))continue;att[td(x)]={};ch.forEach((c,i)=>{att[td(x)][c.id]=(i*7+k*3)%9===0?{s:'absent',reason:'Sick',in:'',out:'',by:''}:{s:'present',in:'07:45',out:'16:30',by:c.g[0].n,reason:''}})}
 att[t]={};ch.slice(0,8).forEach((c,i)=>{att[t][c.id]=i===7?{s:'absent',reason:'Sick',in:'',out:'',by:''}:{s:'present',in:'07:'+(10+i*4),out:'',by:'',reason:''}});
 att[t].k1.out='12:10';att[t].k1.by='Fatima Patel';
 const col=[{id:'o1',child:'k0',name:'Zodwa Zulu',rel:'Aunt',ph:'073 555 4410',idn:'7803125044081',type:'permanent',date:'',rev:false},{id:'o2',child:'k2',name:'Hassan Patel',rel:'Uncle',ph:'074 555 4411',idn:'7506105033089',type:'temporary',date:t,rev:false},{id:'o3',child:'k3',name:'Mark Williams',rel:'Family friend',ph:'079 555 4412',idn:'8209155077085',type:'permanent',date:'',rev:true}];
 return{name:'Sunshine Little Steps Daycare',cut:'08:30',cl,st,ch,att,col,msg:[],log:[{t:Date.now()-36e5,d:t,type:'checkin',text:'Amahle Zulu checked in'},{t:Date.now()-18e5,d:t,type:'release',text:'Liam Naidoo released to Fatima Patel (Mother) – ID verified'}]}}
function load(){try{S=JSON.parse(localStorage.getItem(K))}catch(e){}if(!S)S=seed();migrate()}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function log(type,text){S.log.unshift({t:Date.now(),d:td(),type,text});S.log=S.log.slice(0,200);save()}
const A=()=>S.att[td()]||(S.att[td()]={}),K1=id=>S.ch.find(c=>c.id===id),cn=id=>(S.cl.find(c=>c.id===id)||{}).name||'–';
function migrate(){const t=td(),p=new Date();p.setDate(1);p.setMonth(p.getMonth()-1);
 if(!S.rate)S.rate={c1:3800,c2:3400,c3:3000,c4:2600};
 if(!S.inv){S.inv=[];[mon(p),mon()].forEach((m,j)=>S.ch.forEach((c,i)=>{const a=S.rate[c.cls]||0;S.inv.push({id:uid(),child:c.id,month:m,desc:'Tuition',amt:a,pay:(j?i%3===0:i%4!==0)?[{d:m+'-03',a,m:'EFT'}]:[]})}))}
 if(!S.rep)S.rep={[t]:{k0:{meals:'Ate everything',nap:'12:30–14:00',toilet:'4 nappy changes',act:'Sensory play and songs',mood:'Happy',note:'Smiling all day and rolling over beautifully.'},k2:{meals:'Ate most',nap:'12:45–14:15',toilet:'3 nappy changes',act:'Painting and story time',mood:'Calm',note:'Settled quickly after lunch.'}}};
 S.sa=S.sa||{};S.leave=S.leave||[{id:uid(),st:'t2',from:t,to:t,type:'Sick leave',s:'Pending'}];
 S.inc=S.inc||[{id:uid(),t:Date.now()-72e5,child:'k1',type:'Minor injury',desc:'Bumped knee on the playground.',act:'Ice pack applied, child comforted.',pn:true}];save()}

function resetDemo(){confirmBox('Reset all demo data? This clears everything you added.',()=>{localStorage.removeItem(K);location.reload()})}

