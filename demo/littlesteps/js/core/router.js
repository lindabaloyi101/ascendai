/*  */
/* Router: the view table, the navigation list and render/go. Feature files add their screens to V. */
const V={};
const NAV=[['dashboard','📊 Dashboard'],['children','👶 Children'],['classes','🏫 Classes & Staff'],['attendance','✅ Attendance'],['saferelease','🛡️ SafeRelease'],['comms','💬 Communication'],['fees','💰 Fees & Payments'],['reports','📝 Daily Reports'],['staff','👥 Staff'],['health','🩺 Health & Incidents'],['enrol','🧾 Enrolment'],['meals','🍽️ Meals'],['parent','👪 Parent Portal']];

function render(){$('#nav').innerHTML='<div class="brand"><img src="assets/logo.png" alt="LittleSteps logo"><span>LittleSteps</span></div>'+M(NAV,([v,l])=>`<button class="${v===view?'on':''}" onclick="go('${v}')">${l}</button>`);$('#main').innerHTML=V[view]()+`<p class=foot>Demo data is stored only in this browser. Built with POPIA in mind: restricted access, audit trail and consent flags for children’s information. <a href="#" onclick="resetDemo();return false">Reset demo data</a></p>`}
function go(v){view=v;render();scrollTo(0,0)}
