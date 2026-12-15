function focusRoad(i){Array.from(paths.children).forEach((p,k)=>p.classList.toggle('lit',k===i||i===7))}
const coords=[[26,23,23,22],[52,15,22,19],[81,21,24,21],[90,46,19,24],[81,72,28,28],[22,71,29,28],[12,44,24,23],[53,41,28,31]]
// Bridge centerlines in the native 1672 × 941 campus coordinates.
const employeeSpan='M438 460 C484 464 504 436 564 441'
const routes=[
 'M513 323 C605 338 565 378 624 396',
 'M997 222 C1054 230 1075 265 1037 294',
 'M1289 300 C1265 356 1163 309 1155 396',
 'M1342 458 Q1296 453 1239 458',
 'M1164 577 C1121 571 1107 546 1082 541',
 'M502 566 Q558 518 634 510',
 employeeSpan
]
// Structural deck, glazed parapets and recessed light strips share the particle path.
paths.insertAdjacentHTML('beforebegin',`<svg id="employeeCrossing" aria-hidden="true" viewBox="0 0 1672 941" preserveAspectRatio="none" style="filter:none">
<defs>
 <path id="spanAxis" d="${employeeSpan}" fill="none"/>
 <linearGradient id="fascia"><stop stop-color="#193847"/><stop offset=".23" stop-color="#356379"/><stop offset=".5" stop-color="#123551"/><stop offset=".8" stop-color="#2e6178"/><stop offset="1" stop-color="#aac6d5"/></linearGradient>
 <linearGradient id="surface"><stop stop-color="#b9cbd5"/><stop offset=".2" stop-color="#467289"/><stop offset=".52" stop-color="#226582"/><stop offset=".83" stop-color="#39748a"/><stop offset="1" stop-color="#cbdfef"/></linearGradient>
 <linearGradient id="signFace"><stop stop-color="#042337"/><stop offset=".38" stop-color="#051327"/><stop offset=".86" stop-color="#08182b"/><stop offset="1" stop-color="#233042"/></linearGradient>
 <filter id="beamLight" x="-40%" y="-130%" width="180%" height="360%"><feGaussianBlur stdDeviation="2.7"/></filter>
</defs>
<defs>
 <linearGradient id="landings"><stop stop-color="white" stop-opacity="0"/><stop offset=".09" stop-color="white"/><stop offset=".9" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
 <mask id="abutments" maskUnits="userSpaceOnUse" x="430" y="410" width="150" height="90"><rect x="437" y="410" width="128" height="90" fill="url(#landings)"/></mask>
 <filter id="deckSoft" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation=".58"/></filter>
</defs>
<g stroke-linecap="butt" mask="url(#abutments)" filter="url(#deckSoft)">
 <use href="#spanAxis" y="10" stroke="#081e30" stroke-width="22"/>
 <use href="#spanAxis" y="7" stroke="url(#fascia)" stroke-width="25"/>
 <use href="#spanAxis" y="16" stroke="#59ccff" stroke-width="1.4"/>
 <use href="#spanAxis" stroke="#d7e0e2" stroke-width="27"/>
 <use href="#spanAxis" stroke="url(#surface)" stroke-width="23"/>
 <use href="#spanAxis" stroke="#00eaff" stroke-width="14" opacity=".65" filter="url(#beamLight)"/>
 <use href="#spanAxis" stroke="#27dbff" stroke-width="10"/>
 <use href="#spanAxis" stroke="#0674a9" stroke-width="6"/>
 <use href="#spanAxis" stroke="#afffff" stroke-width="1.7"/>
 <use href="#spanAxis" y="-10" stroke="#fff1d9" stroke-width="2"/>
 <use href="#spanAxis" y="11" stroke="#ffe1ac" stroke-width="2.2"/>
 <g stroke="#d8efff" stroke-width="1.2">
  <path d="M447 450v-8M468 447v-8M489 441v-8M511 435v-8M533 431v-8M555 430v-8M447 472v-7M468 469v-7M489 463v-7M511 457v-7M533 453v-7M555 452v-7"/>
  <use href="#spanAxis" y="-18"/><use href="#spanAxis" y="5" opacity=".82"/>
 </g>
 <use href="#spanAxis" y="12" stroke="#ffba67" stroke-dasharray="5 21" stroke-width="2.5"/>
</g>
<g transform="matrix(1 -.108 0 1 155 386)">
 <rect width="226" height="18" rx="3" fill="url(#signFace)"/>
 <text x="113" y="14" text-anchor="middle" fill="#effaff" font-family="Arial,sans-serif" font-size="14.6" font-weight="600" textLength="217" lengthAdjust="spacingAndGlyphs">Staff · Roles · Assignments</text>
</g></svg>`)
coords.forEach(([x,y,w,h],i)=>{land.insertAdjacentHTML('beforeend','<button class=hot aria-label="'+names[i]+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%" onclick="visit('+i+')"></button>');if(i<7)paths.innerHTML+='<path class=route pathLength="100" d="'+routes[i]+'"/>'})
const fx=document.createElement('canvas');fx.width=1672;fx.height=941;land.prepend(fx);land.querySelector('img').after(fx)
let ctx=fx.getContext('2d'),last=0,burst=[],mx=0
addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5)
function animate(t){
requestAnimationFrame(animate)
if(!ctx||full.open||still||scrollY>story.offsetHeight||document.hidden){fx.hidden=true;return}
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
let labels=['Employees','Monthly applications','Minutes per application','Hourly cost (₹)','Time saved (%)']
ranges.innerHTML=labels.map((n,i)=>'<label>'+n+' · <output></output><input type=range min='+(i===4?0:1)+' max='+[500,5000,240,3000,100][i]+' value='+[12,400,45,350,40][i]+' oninput="calculate()"></label>').join('')
function calculate(){let [e,a,m,c,s]=Array.from(ranges.querySelectorAll('input'),el=>+ (el.previousSibling.value=el.value)),h=a*m*s/6000;money.textContent=rs(h*c);hours.textContent=h.toFixed(1)+' hours saved monthly · '+(h/e).toFixed(1)+' hours per employee';annual.textContent='Annual · '+(12*h).toFixed(1)+' hours · '+rs(h*c*12);if(!bars.children.length)bars.innerHTML='<i></i>'.repeat(30);Array.from(bars.children).forEach((b,i)=>{b.style.height=(i+1)*100/30+'%';b.style.opacity=i<s*.3?1:.13});bars.title=s+'% time saved'}
calculate()
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const button=(label,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>'
const demoLink='<a class=blue href="'+config.demo+'" target=_blank rel=noopener>Launch Live Demo →</a>'
all('[data-link]').forEach(a=>{a.href=config[a.dataset.link];a.target='_blank';a.rel='noopener'})
const art=i=>'--x:'+(i%2*100)+'%;--y:'+Math.floor(i/2)*100/3+'%'
const scene=(i,html)=>'<div class=scene style="'+art(i)+'">'+html+'</div>'
function toggleMenu(v=!nav.classList.contains('open')){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',v)}
function jump(i){toggleMenu(false);[story,platform,client,industry,gallery][i].scrollIntoView({behavior:still?'instant':'smooth'})}
function reveal(){scrollTo({top:problem.offsetTop+problem.offsetHeight-$('.pin').offsetHeight,behavior:still?'instant':'smooth'})}
// One scene clock. Each row carries its own printed reference into the linked record.
// reference, source, result, start x/y, angle, destination x/y, sequence, bow
const records=[
 ['Apex Ventures','Customers.xlsx','CRM · Client profile',15,17,-12,24,14,0,1],
 ['Form 12','Application','Under review',46,21,8,56,18,1,-1],
 ['KYC · ID copy','Loose copies','Verified',81,14,13,85,12,2,-1],
 ['Ravi Das','Form 12','Form 12 · Consultant',19,47,7,13,49,4,1],
 ['BizFlow','','One shared record',49,49,0,49,49,0,0],
 ['Invoice 108','Q-62 • ₹18k','₹0 paid · ₹18k due',74,47,-9,82,48,3,1],
 ['Apex · Form 12','3 calls','Portal · Under review',14,80,-12,24,80,5,-1],
 ['₹18,000','Ledger.xlsx','Total outstanding',48,76,10,54,84,3.4,1],
 ['Call · 4 pm','Apex','Apex · Follow-up',84,82,7,84,79,4.4,-1]
]
const board=$('#board'),wires=$('#wires')
const actors=records.map(([ref,source,result,x,y,angle,u,v,order,bow],i)=>{
 const node=document.createElement('div')
 node.className='actor type'+i
 node.style.cssText='left:'+u+'%;top:'+v+'%;--sprite:'+i%3*50+'% '+Math.floor(i/3)*50+'%'
 node.innerHTML='<div class=object></div><div class=identity><strong>'+ref+'</strong><span>'+result+'</span></div>'
 let link,signal
 if(i!==4){
  const faces=['A • Account   /   01','Applicant   /   Apex','Identity proof','Case owner','','Balance due','Any update?','Receivables','Follow up']
  const stack=[2,3,5,8].includes(i)?'<div class="leaf far"></div><div class=leaf>'+(i===5?'Q-62':'')+'</div>':''
  node.insertAdjacentHTML('afterbegin',stack+'<div class=sheet><b>'+source+'</b><small>'+faces[i]+'</small><i></i><i></i><i></i></div><div class=beam></div>')
  // Two bends carry the signal along a dedicated rail to the base of the chip.
  const mx=(u+49)/2+bow*3,my=(v+49)/2
  const d='M'+u+' '+v+' Q'+mx+' '+v+' '+mx+' '+my+' T49 49'
  wires.insertAdjacentHTML('beforeend','<path pathLength="1" d="'+d+'"/><path class=signal pathLength="1" d="'+d+'"/>')
  signal=wires.lastElementChild;link=signal.previousElementSibling
 }
 board.append(node)
 return {node,link,signal,dx:(x-u)/100,dy:(y-v)/100,angle,order,bow}
})
function ease(a,b,k){
 const t=Math.min(1,Math.max(0,(k-a)/(b-a)))
 return t*t*(3-2*t)
}
let previous=-1,frameId
const copyStages=document.querySelectorAll('.pin article')
function transformScene(){
 const progress=Math.max(0,Math.min(1,(scrollY-problem.offsetTop)/Math.max(1,problem.offsetHeight-$('.pin').offsetHeight)))
 const k=still?[0,.72,1][Math.round(progress*2)]:progress
 if(k===previous)return
 previous=k
 const size=board.clientWidth,height=board.clientHeight,compact=size<490
 problem.style.setProperty('--k',k)
 problem.style.setProperty('--cold',ease(.22,.77,k))
 problem.style.setProperty('--wire',1)
 for(const {node,dx,dy,angle,order,bow,link,signal} of actors){
  const style=node.style
  if(!link){
   const appear=ease(.52,.84,k)
   style.opacity=appear
   style.transform='translate(-50%,-50%) scale('+(.4+.6*appear)+')'
   continue
  }
  const delay=order*.052
  const lift=ease(.07+delay,.29+delay,k)
  const gather=ease(.17+delay,.34+delay,k)
  const scan=ease(.255+delay,.448+delay,k)
  const settle=.73+order*.026
  const travel=ease(.39+delay,settle,k)
  const arc=Math.sin(Math.PI*travel),hover=lift*(1-travel)
  const active=Math.sin(Math.PI*ease(.085+delay,.49+delay,k))
  const tx=size*(dx*(1-travel)+bow*.043*arc)
  const ty=height*(dy*(1-travel)-.036*hover+.014*bow*arc)
  style.setProperty('--scan',scan)
  style.setProperty('--loose',1-gather)
  style.setProperty('--lit',active)
  style.setProperty('--edge',Math.sin(Math.PI*scan))
  style.zIndex=1+Math.round(active*10)
  style.transform='translate(-50%,-50%) translate3d('+tx+'px,'+ty+'px,0) perspective(650px) rotateX('+(compact?0:-16*active)+'deg) rotateY('+(compact?0:bow*14*active)+'deg) rotate('+angle*(1-lift)+'deg) scale('+(1+active*(compact?.06:.13))+')'
  const flow=ease(settle,settle+.125,k)
  link.style.strokeDashoffset=1-flow
  signal.style.strokeDashoffset=.055-1.055*flow
  signal.style.opacity=Math.sin(Math.PI*flow)
 }
 const step=k<.30?0:k<.895?1:2
 copyStages.forEach((a,i)=>{if(a.hidden!==(i!==step))a.inert=a.hidden=i!==step})
}
function queueScene(){
 if(!frameId)frameId=requestAnimationFrame(()=>{frameId=0;transformScene()})
}
addEventListener('scroll',queueScene,{passive:true})
addEventListener('resize',()=>{previous=-1;queueScene()})
function stageLink(){
 if(location.hash==='#shared'||location.hash==='#clarity')scrollTo(0,problem.offsetTop+(problem.offsetHeight-$('.pin').offsetHeight)*(location.hash==='#shared'?1:.5))
}
addEventListener('hashchange',stageLink)
addEventListener('load',stageLink)
transformScene()
function motion(v=!still){still=v;document.body.classList.toggle('quiet',v);motionBtn.innerHTML=v?'▷ &nbsp; Motion':'Ⅱ &nbsp; Motion';motionBtn.setAttribute('aria-pressed',String(!v));land.style.transform='none';transformScene()}
const motionBtn=$('#motion');motion(still)
story.onpointermove=e=>{if(!still&&e.pointerType==='mouse')land.style.transform='scale(1.018) rotateY('+mx*3+'deg) rotateX('+(.5-e.clientY/innerHeight)*2+'deg)'}
const order=[7,0,1,2,3,6,5,4]
dock.innerHTML=order.map(i=>button(short[i],'visit('+i+')')).join('')
order.forEach((i,k)=>{let el=dock.children[k],hot=all('.hot')[i]
 for(let item of [el,hot]){
 item.onmouseenter=item.onfocus=()=>{hot.classList.add('on');el.classList.add('active');focusRoad(i)}
 item.onmouseleave=item.onblur=()=>{hot.classList.remove('on');el.classList.remove('active');focusRoad(-1)}
 }})
function choice(k){
 if(!choices.children.length)choices.innerHTML=order.map((v,j)=>button('<span>0'+(j+1)+'</span>'+names[v]+'<b>→</b>','choice('+j+')')).join('')
 Array.from(choices.children).forEach((b,j)=>b.setAttribute('aria-pressed',k===j))
 let i=order[k],d=modules[i]
 feature.innerHTML=scene(i,'<small>'+names[i]+'</small><h3>'+d[2]+'</h3><p>'+d[3]+'</p>'+button('Enter showroom →','visit('+i+')','blue'))
}
choice(0)
let tick=0,room=-1,chapter=0,elapsed=0,playing=false,clock=0,entering=false
function chart(){
 return '<div class=plot>'+[9,13,12,16,15,18].map((v,j)=>'<div><b>'+v+'k</b><i style="height:'+v*5+'px"></i><span>'+['Apr','May','Jun','Jul','Aug','Sep'][j]+'</span></div>').join('')+'</div>'
}
function preview(i,n){
 let d=modules[i],steps=d[5].split('|'),k=n%steps.length
 let body=i===4?chart():i===2?'<div class=files><i></i><i></i><i></i></div>':i===6?'<div class=work>'+['Neha · 4','Ravi · 3','Mira · 2'].map((a,j)=>'<div>'+a+'<hr style="width:'+(80-j*20)+'%"></div>').join('')+'</div>':i===7?'<div class=matrix>Revenue <b>₹18,000</b>Expenses <b>₹3,000</b>Receivable <b>₹0</b></div>':i===5?'<div class=progress><i style="width:'+Math.min(100,25+k*14)+'%"></i></div>':''
 return '<div class="sample sample'+i+'"><small>Illustration   /   '+short[i]+'</small><h3>'+(i===4?'Revenue · Apr–Sep (₹)':i===6?'Open assignments':'Apex Ventures Pvt. Ltd.')+'</h3>'+body+'<div class=sequence>'+steps.map((s,j)=>'<span class="'+(j===k?'now':j<k?'past':'')+'">'+s+'</span>').join('')+'</div><div class=status>'+d[6].split('|')[k]+'</div></div>'
}
function previewCycle(){
 if(document.hidden||room<0||sequencePaused)return
 tick++
 if(room>=0){$('#display').innerHTML=preview(room,tick);return}

}
setInterval(previewCycle,3100)
function zoomTo(el,i,z){
 let [x,y]=coords[i]
 el.style.transform='translate('+((50-x)*z)+'%,'+((50-y)*z)+'%) scale('+z+')'
}
function visit(i){
 if(entering)return
 if(full.open){showroom(i);return}
 entering=true;toggleMenu(false)
 let hero=scrollY<story.clientHeight/2
 if(hero){focusRoad(i);zoomTo(camera,i,1.9);all('.hot')[i].classList.add('on')}
 setTimeout(()=>{entering=false;showroom(i);full.showModal();full.scrollTop=0},hero&&!still?680:0)
}
function showroom(i){
 room=i;tick=0;playing=false;clearTimeout(clock)
 let d=modules[i],next=order[(order.indexOf(i)+1)%8]
 full.innerHTML='<div class=bar>'+button('← Back','full.close()')+'<select aria-label="Choose showroom" onchange="showroom(+this.value)">'+order.map(j=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+names[j]+'</option>').join('')+'</select>'+button('Next · '+short[next]+' →','showroom('+next+')')+'</div><div class="interior room'+i+'" style="'+art(i)+'"><div class=intro><small>'+d[1]+'</small><h2>'+d[2]+'</h2><p>'+d[3]+'</p><div class=tags>'+d[4].split('|').map(x=>'<span>'+x+'</span>').join('')+'</div>'+demoLink+'</div><div><div id=display>'+preview(i,0)+'</div><div class=row>'+button(still?'Play sequence':'Pause sequence','pauseSequence(this)')+button('Next view →','nextView()')+'</div></div></div>'
 full.scrollTop=0;full.querySelector('button').focus({preventScroll:true});sequencePaused=still
}
let sequencePaused=false
function pauseSequence(b){sequencePaused=!sequencePaused;b.textContent=sequencePaused?'Play sequence':'Pause sequence';if(!sequencePaused)nextView()}
function nextView(){$('#display').innerHTML=preview(room,++tick)}
full.onclose=()=>{playing=false;room=-1;clearTimeout(clock);camera.style.transform='none';focusRoad(-1);all('.hot.on,#dock .active').forEach(x=>x.classList.remove('on','active'));full.innerHTML=''}
// Illustrative views of the same completed registration. No ERP session.
const workplace=[
 ['Administrator','Executive suite','₹15,000 profit','₹18,000 revenue before GST less ₹3,000 in costs.','Review customer activity, completed applications, staff workloads and financial reports.','Manage staff roles and grant or revoke client portal access.','Portal records follow the linked customer account.',25,25],
 ['Manager','Operations room','Application complete','Ravi Das finished all six registration stages.','Coordinate workloads, check documents and plan customer follow-ups across active cases.','Update applications and coordinate assignments.','Employee account changes require an administrator.',75,25],
 ['Accountant','Finance desk','₹0 outstanding','BF-108 paid · ₹18,000 fee + ₹3,240 GST.','Follow quote Q-52 through invoicing, record the ₹21,240 payment and reconcile expenses in financial reports.','Create invoices and record payments.','Customer details are read-only in CRM.',16.5,75],
 ['Consultant','Service desk','Registration complete','Ravi Das · Final milestone reached.','Review the assigned application, its service history and the replacement ID marked verified. Coordinate the final follow-up.','Update application milestones and follow-ups.','Creating service categories requires an administrator.',49,75],
 ['Client','Customer lounge','My company is registered','Receipt R-108 · ₹21,240 paid.','See updates from consultant Ravi Das, check document requests and view my quote and invoice. Submit a payment reference and find my receipt in the portal.','View my company’s applications and notifications.','Other customers’ cases and internal staff records stay out of my portal.',83,75]
]
const rail=$('#roleRail'),studio=$('#studio'),office=$('#cutaway'),insideView=$('#inside'),portraitView=$('#portrait'),caseView=$('#caseView')
rail.innerHTML=['Overview',...workplace.map(r=>r[0])].map((name,i)=>'<button aria-controls="studio" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')
// Percentages refer to the unscaled 2:1 architectural model.
const spaces331=[
 [23,27,18,38,'Performance and access','6% 21%,32% 3%,37% 8%,37% 32%,21% 54%,6% 39%'],
 [76,30,84,43,'Cases and workloads','60% 7%,65% 1%,94% 25%,94% 42%,82% 56%,60% 34%'],
 [23,63,17,68,'Invoices and payments','7% 40%,21% 55%,32% 44%,33% 71%,24% 78%,7% 54%'],
 [45,75,47,88,'Milestones and documents','33% 62%,41% 58%,58% 70%,57% 84%,43% 94%,33% 84%'],
 [76,64,82,72,'Personal portal','62% 37%,82% 56%,93% 43%,93% 57%,81% 76%,66% 79%,60% 70%,63% 61%']
]
let workTimer,workIndex=-1
function spotlight(i){
 office.classList.toggle('inspecting',i>=0)
 const [x,y]=spaces331[i]||[50,50]
 office.style.setProperty('--shiftX',(50-x)*.038+'%')
 office.style.setProperty('--shiftY',(50-y)*.038+'%')
 office.querySelectorAll('.workspace').forEach((el,n)=>el.classList.toggle('illuminated',i===n))
}
spaces331.forEach(([, ,px,py,note,polygon],i)=>{
 const [name,place]=workplace[i]
 const spot=document.createElement('button'),tag=document.createElement('span')
 spot.type='button'
 spot.className='workspace'
 spot.style.clipPath='polygon('+polygon+')'
 spot.setAttribute('aria-label',name+' · '+place+' · '+note)
 tag.className='roomPin'
 tag.setAttribute('aria-hidden','true')
 tag.style.cssText='left:'+px+'%;top:'+py+'%'
 tag.innerHTML='<i></i><span>'+name+'<sup> ↗</sup><b>'+note+'</b></span>'
 const zone=document.createElement('div')
 zone.className='workZone'
 zone.onpointerenter=e=>{if(e.pointerType!=='touch'&&workIndex===-1)spotlight(i)}
 spot.onfocus=()=>{if(workIndex===-1)spotlight(i)}
 spot.onblur=zone.onpointerleave=()=>{if(workIndex===-1)spotlight(-1)}
 spot.onclick=()=>showWork(i,true)
 tag.onclick=spot.onclick
 zone.append(spot,tag)
 office.append(zone)
})
function showWork(i,transfer=false){
 if(workIndex===i)return
 const fromMap=workIndex===-1
 workIndex=i
 clearTimeout(workTimer)
 Array.from(rail.children).forEach((button,n)=>button.setAttribute('aria-pressed',n===i+1))
 if(transfer)rail.children[i+1].focus({preventScroll:true})
 office.inert=i!==-1
 studio.getAnimations({subtree:true}).filter(a=>a instanceof Animation && a.id==='roomBlend').forEach(a=>a.cancel())
 if(i===-1){
  studio.classList.remove('focused','approach')
  insideView.inert=true
  const close=()=>{insideView.hidden=true;spotlight(-1)}
  if(still||insideView.hidden||!insideView.animate){close();return}
  insideView.animate([{opacity:1},{opacity:0}],{duration:330,id:'roomBlend',fill:'forwards'})
  workTimer=setTimeout(close,330)
  return
 }
 const [name,place,headline,metric,job,allowed,boundary]=workplace[i]
 const [x,y]=spaces331[i]
 office.style.setProperty('--targetX',(50-x)*1.85+'%')
 office.style.setProperty('--targetY',(50-y)*1.85+'%')
 spotlight(i)
 studio.classList.add('approach')
 const enter=()=>{
  insideView.inert=false;insideView.hidden=false
  studio.classList.add('focused')
  portraitView.style.setProperty('--frame',(i%2)*100+'% '+Math.floor(i/2)*50+'%')
  const trace=["₹18,000 revenue &nbsp; − &nbsp; ₹3,000 costs","6 of 6 stages complete","Q-52 &nbsp; → &nbsp; BF-108 &nbsp; → &nbsp; R-108","ID verified &nbsp; → &nbsp; Registration complete","Receipt R-108 &nbsp; · &nbsp; ₹0 due"][i]
  $("#caseTrace").innerHTML="<small>Illustration &nbsp; / &nbsp; Apex Ventures · #308</small><div>"+trace+"</div>"
  caseView.innerHTML='<small>0'+(i+1)+' / '+place+'</small><h3>'+headline+'</h3><strong>'+metric+'</strong><p>'+job+'</p><div class=rights><b>In this role</b>'+allowed+'</div><div class=rights><b>Access boundary</b>'+boundary+'</div>'
  if(!still&&insideView.animate){
   insideView.animate([{opacity:0},{opacity:1}],{duration:440,id:'roomBlend'})
   portraitView.animate([{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:710,easing:'ease-out'})
  }
 }
 if(fromMap&&!still)workTimer=setTimeout(enter,480)
 else enter()
}
Array.from(rail.children).forEach((btn,i)=>{
 btn.onclick=()=>showWork(i-1)
 btn.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End','Escape'].includes(e.key))return
  e.preventDefault()
  const n=e.key==='End'?5:e.key==='ArrowLeft'?(i+5)%6:e.key==='ArrowRight'?(i+1)%6:0
  rail.children[n].focus()
  showWork(n-1)
 }
})
function galleryView(k){
 let [title,path,info]=galleryItems[k]
 if(!picker.children.length)picker.innerHTML=galleryItems.map((a,j)=>button(a[0],'galleryView('+j+')')).join('')
 Array.from(picker.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 caption.textContent=path?"Actual ERP capture":"Capture pending";subject.textContent=title;galleryText.textContent=info
 $('#screen').innerHTML=path?'<button aria-label="Enlarge ERP capture" onclick="enlarge('+k+')"><img loading=lazy src="'+path+'" alt="'+title+'">Expand capture →</button>':'<div class=missing><small>Product capture pending</small><h3>'+title+'</h3>Open the live demo to see the interface.</div>'
}
galleryView(0)
function modal(h){toggleMenu(false);box.innerHTML=button('Close ×','box.close()','close')+h;if(!box.open)box.showModal()}
function enlarge(k){modal('<img style="width:100%" src="'+galleryItems[k][1]+'" alt="ERP capture">')}
function legal(){modal('<h2>Privacy & terms</h2><p>Full policies are pending. The estimate and request draft run locally. The external ERP opens separately.</p>')}
function contact(general=false){
 modal('<small>BizFlow   /   '+(general?'Contact':'Personalized demo')+'</small><h2>What would you like to see?</h2><p>Draft only. Contact delivery is pending. Nothing will be sent or scheduled.</p><form onsubmit="draft(event)"><label>Business name<input name=company required maxlength=80 pattern=".*\\S.*"></label><label>Work email<input name=email type=email required></label><label>Area of interest<select name=area>'+names.map(n=>'<option>'+n+'</option>').join('')+'</select></label><button class=blue>Preview request</button></form>')
}
function draft(e){e.preventDefault();let f=new FormData(e.target);modal('<small>Unsent request</small><h2>Request preview</h2><p id=note></p>'+demoLink);$('#note').textContent=f.get('company')+' would like a BizFlow walkthrough focused on '+f.get('area')+'. Reply to '+f.get('email')+'.'}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})


const challenges=['Client details are scattered across teams.','Early inquiries slip away between meetings.','Registrations stall when nobody owns the next step.','Clients keep sending the same files.','A missing record holds up a filing.','Completed work gets separated from billing.','Walk-in customers return just to check status.']
const industryTags=['Client records · Receivables','CRM · Proposals','Applications · Assignments','KYC · Verification','Reports · Workloads','GST invoices · Payments','Client portal · Receipts']
const sprite=k=>'background-position:'+k%3*50+'% '+Math.floor(k/3)*50+'%'
let active=0
sectors.innerHTML=industries.map(([title],k)=>'<button aria-label="'+title+'" onclick="sectorAt('+k+')"><i style="'+sprite(k)+'"></i></button>').join('')
function sectorAt(k){
 active=(k+7)%7
 const [name,,headline,description]=industries[active]
 editorial.innerHTML='<div class=spread><div class=field style="'+sprite(active)+'"></div><div class=storyline><small>0'+(active+1)+' / 07   ·   '+industryTags[active]+'</small><h3>'+name+'</h3><b>'+challenges[active]+'</b><p>'+description+'</p>'+demoLink+'</div></div>'
 Array.from(sectors.children).forEach((el,j)=>el.setAttribute('aria-pressed',active===j))
}
sectorAt(0)
const months=['Apr','May','Jun','Jul','Aug','Sep'],rev=[9,13,12,16,15,18],cost=[4,6,4,5,7,3],due=[2,3,6,4,1,0]
graph.innerHTML=rev.map((v,j)=>'<button aria-label="'+months[j]+' financial summary" onclick="financeAt('+j+')"><b>'+v+'</b><i style="height:'+v*8+'px"></i><i style="height:'+cost[j]*8+'px"></i><span>'+months[j]+'</span></button>').join('')
function financeAt(k){
 Array.from(graph.children).forEach((el,j)=>el.setAttribute('aria-pressed',k===j))
 totals.innerHTML='<small>'+months[k]+'   /   Profit excluding GST</small><h2>'+rs((rev[k]-cost[k])*1000)+'</h2><div class=matrix>Revenue<b>'+rs(rev[k]*1000)+'</b>Expenses<b>'+rs(cost[k]*1000)+'</b>Outstanding<b>'+rs(due[k]*1000)+'</b></div><p>Select a month to compare. The Indian financial year runs April to March.</p>'
}
financeAt(5)
const observe=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)))
;[graph,client,security,$('.finale')].forEach(el=>observe.observe(el))
let prevTime=0
function tour(){
 toggleMenu(false);room=-1
 full.innerHTML='<div class=movie><div id=stage aria-live=polite></div><div class=transport><div id=chapters></div><div class=row>'+button('Exit tour','full.close()')+button('Previous','seek(chapter-1)')+'<button class=blue id=play onclick="playPause()"></button>'+button('Next','seek(chapter+1)')+button('Skip','seek(6,false)')+button('Replay','seek(0,true)')+'</div></div></div>'
 chapters.innerHTML=tourSteps.map((a,j)=>'<button aria-label="'+a[0]+'" onclick="seek('+j+')"></button>').join('')
 full.showModal();full.scrollTop=0;seek(0,true)
}
function seek(k,run=playing){
 clearTimeout(clock);chapter=Math.max(0,Math.min(6,k));playing=run;elapsed=0
 const [name,h,p,note]=tourSteps[chapter]
 let art=['isle','f1','f2','paperwork','f3','commute','metrics'][chapter]
 stage.className='shot'+chapter
 stage.innerHTML='<div class="still '+art+'">'+(chapter===6?'<div class=summary><small>Illustrative case · INR</small><h2>₹15,000</h2>Profit <hr>Revenue   ₹18,000<hr>Costs   ₹3,000<hr>Outstanding   ₹0</div>':chapter===5?'<div class=slip>Payment confirmed<br>Receipt R-108</div>':'')+'</div><div class=script><small>0'+(chapter+1)+' / 07   ·   '+name+'</small><h2>'+h+'</h2><p>'+p+'</p><div class=cue>'+note+'</div>'+(chapter===6?demoLink:'')+'</div>'
 Array.from(chapters.children).forEach((x,j)=>x.classList.toggle('current',j<=chapter))
 prevTime=performance.now();runClock()
}
function runClock(){
 let now=performance.now()
 if(!document.hidden&&playing)elapsed+=Math.min(300,now-prevTime)
 prevTime=now
 if(elapsed>=7400){if(chapter<6)return seek(chapter+1,true);playing=false}
 stage.classList.toggle('paused',!playing)
 play.textContent=playing?'Pause':elapsed>=7400?'Replay':'Play'
 if(playing)clock=setTimeout(runClock,80)
}
function playPause(){
 if(elapsed>=7400)return seek(0,true)
 clearTimeout(clock);playing=!playing;prevTime=performance.now();runClock()
}

