const scene=(i,content)=>'<div class=scene style="--xy:'+(i%2*100)+'% '+Math.floor(i/2)*100/3+'%"><div>'+content+'</div></div>'
const snapshots=[initial()]
for(let j=0;j<14;j++){let d=structuredClone(snapshots.at(-1));if(next(d)===11)break;act(d,'advance');snapshots.push(d)}
function backgroundState(v){for(let e of [story,document.querySelector('header'),middle,impact,end])e.inert=v}
function jump(el){nav.classList.remove('open');el.scrollIntoView({behavior:still?'instant':'smooth'})}
function openView(i,r,g=-1,save=true){
clearTimeout(timer);clearTimeout(transition);nav.classList.remove('open');box.close()
role=r;room=allowed[r].includes(i)?i:landing[r];guide=g
if(save)history.pushState({i:room,r,g},'','#'+(g>=0?'tour-'+g:'room-'+room+'-'+r))
inside.hidden=false;backgroundState(true);draw(true)
}
function enter(i,r=0){playing=false;openView(i,r)}
function visit(i){document.querySelectorAll('.hot').forEach(el=>el.classList.remove('on'));
nav.classList.remove('open');clearTimeout(transition);scrollTo(0,0);chapter=0;zoom(i);document.querySelectorAll('.hot')[i].classList.add('on')
transition=setTimeout(()=>{document.querySelectorAll('.hot').forEach(el=>el.classList.remove('on'));enter(i)},still?0:720)}
function exitRoom(save=true){clearTimeout(timer);clearTimeout(transition);playing=false;guide=-1;backgroundState(false);document.querySelectorAll('.hot').forEach(el=>el.classList.remove('on'));if(!inside.hidden){inside.hidden=true;room=-1;if(save)history.pushState(null,'',location.pathname);chapter=-1;sync();document.querySelector('.brand').focus({preventScroll:true})}}
onpopstate=()=>{box.close();let s=history.state;playing=false;if(s?.i!=null)openView(s.i,s.r,s.g,false);else exitRoom(false)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.open&&!inside.hidden)exitRoom()})
function demo(r=0){nav.classList.remove('open');openBox('<small>Shared simulation · Fictional data</small><h2>One Business. Five Perspectives.</h2><p>Choose a workspace. Switch roles at any time to follow the same case.</p>'+rolesList.map((x,k)=>btn(x+' · '+brief[k],'enter('+landing[k]+','+k+')')).join(' ')+'<p>Next · '+tasks[next(data)]+'</p>'+primary('Continue case →','resumeCase()'))}
function login(){demo()}
function resumeCase(){let n=next(data);enter(targets[n],actors[n])}
function resetDemo(){data=initial();chapters();enter(0);notify('Simulation reset')}
function tour(){playing=true;frame(0,true)}
function frame(k,save=false){
k=Math.max(0,Math.min(k,snapshots.length-1));let n=next(snapshots[k]);if(k===snapshots.length-1)playing=false
openView(targets[n],actors[n],k,save);history.replaceState({i:room,r:role,g:k},'','#tour-'+k)
if(playing)timer=setTimeout(()=>frame(k+1),5200)}
function draw(fresh=false){
let g=guide>=0,d=g?snapshots[guide]:data,n=next(d),y=inside.scrollTop
inside.style.setProperty('--accent',tints[role])
let controls=g?btn('Previous','playing=false;frame(guide-1)')+primary(playing?'Pause':n===11?'Replay':'Resume','playing=!playing;frame('+ (n===11?'0':'guide')+')')+btn('Next','playing=false;frame(guide+1)'):'<select aria-label="Current department" onchange="enter(+this.value,role)">'+allowed[role].map(k=>'<option value="'+k+'" '+(k===room?'selected':'')+'>'+names[k]+'</option>').join('')+'</select><select aria-label="Current role" onchange="enter(landing[this.selectedIndex],this.selectedIndex)">'+options(rolesList,rolesList[role])+'</select>'+btn('Reset simulation','askReset()')
inside.innerHTML='<div class=topbar>'+btn(g?'← Exit tour':'← Campus',g?'exitRoom()':'home()')+controls+'</div>'+scene(room,'<small>'+(g?'Guided replay · '+(guide+1)+' / '+snapshots.length:brief[role])+' · '+rolesList[role]+'</small><h2>'+(room===7?'Headquarters':names[room])+'</h2><p>'+desc[room]+'</p>')+'<div class=sheet><small>Fictional case · Simulated operations only</small><h2>'+d.name+'</h2><div class=split><div>'+view(d,room)+'</div><div><h3>'+(g?tasks[n]:n===11?'Case complete':'Next action')+'</h3>'+action(d)+(g?'<p>'+['Register the incoming company formation inquiry.','Create a customer profile from the lead.','Add the service fee and illustrative GST.','Assign a consultant to the new case.','Request a sample ID from the client.','The client submits a safe sample file.','Review the sample and move the application into review.','The consultant updates the client at every stage.','Issue the accepted quote as a receivable.','A reference alone does not settle the invoice.','Match the reference before recording the payment.','Receipt issued. Revenue excludes the GST portion.'][n]+'</p>':'')+logView(d)+'</div></div></div>'
inside.scrollTop=fresh?0:y;if(fresh)inside.querySelector('button').focus({preventScroll:true})
}
function askReset(){openBox('<h2>Restart the fictional case?</h2><p>This clears your simulated transactions and team assignments.</p>'+btn('Cancel','box.close()')+primary('Reset simulation','resetDemo()'))}
let chapter=-1
function go(n){nav.classList.remove('open');chapter=-1;scrollTo(0,(n===10?1:n?n+3:0)*innerHeight*.86);sync()}
function nextStep(n){if(n===9)jump(middle);else go(n+1)}
function unify(){scrollTo(0,innerHeight*1.72);sync()}
function sync(){
let c=Math.min(12,Math.round(scrollY/innerHeight/.86));if(chapter===c)return;chapter=c
if(!c){render(0);return}
if(c===1){render(10);copy.querySelector('p').textContent='An unanswered email, a missed follow-up and an invoice on another desk. Which record is current?';return}
if(c===2||c===3){render(0,7);copy.innerHTML='<div class=card><small>0'+(c+1)+' · The living business</small><h2>'+(c===2?'One connected record':'Explore the departments')+'</h2><p>'+(c===2?'Apex Ventures Pvt. Ltd. moves from an inquiry to a shared case. Each team sees its next task.':'Select a building to step inside or follow the guided case.')+'</p>'+primary(c===2?'Explore campus':'Enter headquarters',c===2?'home()':'visit(7)')+btn('Product tour','tour()')+'</div>';return}
render(c-3);let j=c-4;copy.querySelector('p').textContent=['Apex Ventures asks about company registration.','The team logs the inquiry and schedules a call.','Apex Ventures becomes a client.','Finance quotes ₹18,000 plus illustrative GST.','Neha takes ownership of the registration.','The consultant verifies a sample ID.','Finance converts the quote to an invoice.','Apex Ventures submits a reference. Finance confirms it.','Revenue excludes the GST collected.'][j]
copy.querySelector('.record').innerHTML='Guided example · Apex Ventures<strong>'+['Company formation','Lead #1042','Customer #217','Q-52 · ₹21,240','#308 · Neha Rao','Sample-ID.pdf · Verified','BF-108 · ₹21,240 due','R-108 · ₹0 outstanding','₹18,000 revenue · ₹3,240 GST'][j]+'</strong>'
}
onscroll=sync
function about(){nav.classList.remove('open');openBox('<small>About BizFlow ERP</small><h2>From an inquiry to a receipt</h2><p>BizFlow is a corporate services ERP prototype for teams that manage client files, applications and payments. Explore the departments below.</p>'+names.map((x,i)=>'<details><summary>'+x+'</summary><p>'+desc[i]+'</p>'+btn('Enter '+x,'enter('+i+')')+'</details>').join(''))}
let sector=0
const sectors=['Corporate service providers','Business setup consultancies','Document clearing companies','Professional service firms','Business administration teams'],uses=['Turn registration inquiries into client profiles and assign an owner.','Prepare a fee quotation and follow formation applications through approval.','Organize identity records, flag rejected samples and track replacements.','Convert service quotes into invoices and reconcile payment references.','Coordinate consultant workloads and review outstanding tasks.']
function solution(k){sector=k;industry.innerHTML='<small>11 · Industries</small><h2>Who BizFlow is for</h2><div class=row>'+sectors.map((x,i)=>btn(x,'solution('+i+')',k===i?'blue':'line')).join('')+'</div><br>'+scene([0,1,2,3,6][k],'<h3>'+sectors[k]+'</h3><p>'+uses[k]+'</p>'+primary('Explore workflow →','enter('+[0,1,2,3,6][k]+')'))}
function chapters(){
middle.innerHTML='<div class=band><small>06 · Interactive demo</small><h2>One Business. Five Perspectives.</h2><p>Start with the Apex Ventures inquiry or step into a role. Your demo changes stay in this tab until you reset or refresh.</p>'+primary('Continue case →','resumeCase()')+btn('Choose a role','demo()')+btn('Guided replay','tour()')+'</div>'+scene(7,'<small>Live simulation</small><h2>'+tasks[next(data)]+'</h2><p>'+data.name+'</p>')+'<div class="band grid"><div><small>07 · Client experience</small><h2>Follow the application from anywhere.</h2>'+progressView(data)+line('My consultant',data.app<0?'Pending':data.staff)+btn('Open client portal','enter(5,4)')+'</div><div class=phone><small>BizFlow · Client</small><h3>'+data.name+'</h3>'+line('Case',life[data.app]||'Not started')+line('Balance',rs(balance(data)))+'<p>'+(data.log.find(e=>e.client)?.msg||'No new notifications')+'</p>'+primary('My services','enter(5,4)')+'</div></div>'+scene(4,'<small>08 · Financial intelligence</small><h2>From invoice to income.</h2>')+'<div class=band>'+stats([['Receivable',rs(balance(data))],['Cash revenue',rs(data.paid?data.base:0)],['Costs',rs(expenses(data))]])+primary('Open financial report','enter(4,2)')+'</div>'
end.innerHTML='<div class=band><small>10 · Security and control</small><h2>Who can do what?</h2><p>Explore the role boundaries in this demo. The client sees one company’s records and sample documents. These browser controls illustrate permissions. They provide no production security guarantees.</p>'+rolesList.map((x,i)=>'<details><summary>'+x+'</summary><p>'+['Manage staff and company operations across departments.','Supervise assignments, leads and service progress.','Review CRM records, issue invoices and confirm payments.','Update the assigned application and review documents.','Check your own case, submit a sample ID and enter a reference.'][i]+'</p>'+btn('Try role','enter('+landing[i]+','+i+')')+'</details>').join('')+'</div><div class=band id=industry></div><div class=band><h2>Frequently asked questions</h2><details><summary>Can I upload my documents?</summary><p>Only the included fictional sample is used. Please keep personal information out of this demo.</p></details><details><summary>Are payments processed?</summary><p>No money moves. The accountant confirms a fictional reference.</p></details><details><summary>How do I start again?</summary><p>Choose Reset simulation in a workspace. Refreshing also clears your case.</p></details></div><div class=finale><small>12 · Experience BizFlow</small><h2>Step inside BizFlow.</h2>'+primary('Interactive demo','demo()')+btn('Request consultation','contact()')+'</div><footer>BizFlow ERP &nbsp; '+btn('Home','home()')+btn('About','about()')+btn('Contact','contact()')+btn('Privacy','legal(0)')+btn('Terms','legal(1)')+'</footer>'
solution(sector)}
function legal(i){openBox('<h2>'+(i?'Terms':'Privacy')+' · Placeholder</h2><p>Pending completion before production use. This simulation runs in browser memory. Use fictional details only.</p>')}
chapters();sync()

const fx=document.createElement('canvas');fx.width=1672;fx.height=941;land.prepend(fx);land.querySelector('img').after(fx)
let ctx=fx.getContext('2d'),last=0,burst=[],mx=0
function pulse(a,b){
if(!still){
const [x,y]=coords[a],[u,v]=coords[b===a?7:b]
notice.innerHTML+='<div class=transfer><svg viewBox="0 0 100 56"><path id=trail fill="none" stroke="#5defff" stroke-width=".7" d="M'+x+' '+y*.56+' Q50 22 53 24 T'+u+' '+v*.56+'"/><circle r="2" fill="white"><animateMotion dur="1s" repeatCount="2"><mpath href="#trail"/></animateMotion></circle></svg></div>'
}
burst=[a,b];focusRoad(a);setTimeout(()=>{burst=[];focusRoad(dep)},3200)}
addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5)
function animate(t){
requestAnimationFrame(animate)
if(still||scrollY>story.offsetHeight||!inside.hidden){fx.hidden=true;return}
fx.hidden=false;if(t-last<42)return;last=t;ctx.clearRect(0,0,1672,941);ctx.globalCompositeOperation='screen'
for(let k=0;k<100;k++){
let x=766+k*1.28,y=570+(t*.15+k*37)%99
ctx.fillStyle='rgba(155,243,255,'+(.1+.24*Math.sin(k)**2)+')';ctx.fillRect(x,y,1,Math.min(667-y,6+k%16))
ctx.fillStyle='#93efff3a';ctx.fillRect(751+k*2+9*Math.sin(t/600+k),675+(k*31)%68,5+6*Math.sin(k+t/540),1)
}
for(let k=0;k<6;k++){let x=(t*.013+k*313)%2080-220+mx*53,y=k%2?120:862,g=ctx.createRadialGradient(x,y,0,x,y,240);g.addColorStop(0,'#a6cfff26');g.addColorStop(1,'#5faaff00');ctx.fillStyle=g;ctx.fillRect(x-240,y-240,480,480)}
coords.forEach(([x,y],k)=>{x*=16.72;y=y*9.41+47;ctx.globalAlpha=.08+.1*Math.abs(Math.sin(t/1600+k));ctx.fillStyle='#ffad46';ctx.fillRect(x-45,y,95,27);ctx.fillStyle='#fff';ctx.fillRect(x+40*Math.sin(t/3000+k),y+4,6,19);ctx.globalAlpha=1})
}
requestAnimationFrame(animate)
function hook(){
if(location.hash){let m=location.hash.match(/^#room-([0-7])-([0-4])$/);if(/^#tour-([0-9]+)$/.test(location.hash))frame(+location.hash.slice(6));else if(m)openView(+m[1],+m[2],-1,false)}
}
hook()
