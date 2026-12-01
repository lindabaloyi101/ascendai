/* Shared helpers: selectors, formatting, money. */
const K='littlesteps-sa-v1',$=s=>document.querySelector(s),M=(a,f)=>a.map(f).join(''),uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const td=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hm=()=>new Date().toTimeString().slice(0,5),fdt=t=>new Date(t).toLocaleString('en-ZA',{dateStyle:'medium',timeStyle:'short'});
const chip=(t,k='')=>`<span class="chip ${k}">${t}</span>`,fd=f=>Object.fromEntries(new FormData(f));
const wa=()=>'#demo-wa';
const wa0=(p,t)=>'https://wa.me/'+String(p||'').replace(/\D/g,'').replace(/^0/,'27')+'?text='+encodeURIComponent(t);
const mask=i=>i?'•••• '+String(i).slice(-4):'No ID on file';
const age=d=>{const n=new Date(),b=new Date(d),m=(n.getFullYear()-b.getFullYear())*12+n.getMonth()-b.getMonth();return m<24?m+' months':Math.floor(m/12)+' yrs'+(m%12?' '+m%12+' m':'')};
const money=n=>(+n||0).toLocaleString('en-ZA',{style:'currency',currency:'ZAR',maximumFractionDigits:0}),mon=(d=new Date())=>td(d).slice(0,7),due=m=>m+'-07',bal=i=>i.amt-i.pay.reduce((s,p)=>s+p.a,0),outst=()=>(S.inv||[]).reduce((s,i)=>s+bal(i),0),nm=id=>(K1(id)||{name:'?'}).name,fn=id=>nm(id).split(' ')[0];
const opts=(a,v)=>M(a,x=>`<option ${x===v?'selected':''}>${x}</option>`);
