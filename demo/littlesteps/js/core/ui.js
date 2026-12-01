/*  */
/* UI helpers. Every dialog goes through open(), which closes any dialog still open first,
   so one stuck dialog can never silently block the next form. In-page ask/confirm dialogs
   replace the browser prompt()/confirm(), which many in-app browsers and iframes block. */
const dlgEl=()=>document.getElementById('dlg');
const open=h=>{const d=dlgEl();try{if(d.open)d.close()}catch(e){}d.innerHTML=h;try{d.showModal()}catch(e){d.setAttribute('open','')}},
shut=()=>{const d=dlgEl();try{d.close()}catch(e){d.removeAttribute('open')}},
cancel='<button type=button class=sec onclick="shut()">Cancel</button>';
let _ask=null;
function askText(o,ok){_ask={ok,cancel:o.cancel};open(`<form onsubmit="return askDone(this)"><h3>${esc(o.title)}</h3><label>${esc(o.label||'')}<textarea name=v rows=3 ${o.required?'required':''}>${esc(o.value||'')}</textarea></label><p><button>${esc(o.ok||'Save')}</button> <button type=button class=sec onclick="askNo()">Cancel</button></p></form>`)}
function askDone(f){const a=_ask;shut();if(a)a.ok(f.elements.v.value.trim());return false}
function confirmBox(msg,yes,no){_ask={ok:yes,cancel:no};open(`<h3>${esc(msg)}</h3><p><button onclick="askYes()">Confirm</button> <button class=sec onclick="askNo()">Cancel</button></p>`)}
function askYes(){const a=_ask;shut();if(a)a.ok()}
function askNo(){const a=_ask;shut();if(a&&a.cancel)a.cancel()}
/* Failures are always visible instead of silent */
window.addEventListener('error',e=>toast('Something went wrong: '+(e.message||'unknown error')));
window.addEventListener('unhandledrejection',()=>toast('Something went wrong. Please try again.'));

function toast(m){const e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2800)}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#demo-wa"]');if(a){e.preventDefault();toast('WhatsApp is switched off in this demo. In the real system this opens a message to the parent.')}},true);
