function focusRoad(i){Array.from(paths.children).forEach((p,k)=>p.classList.toggle('lit',k===i||i===7))}
const coords=[[26,23,23,22],[52,15,22,19],[81,21,24,21],[90,46,19,24],[81,72,28,28],[22,71,29,28],[12,44,24,23],[53,41,28,31]]
// Bridge centerlines in the native 1672 × 941 campus coordinates.
const employeeSpan='M396 475 C430 452 455 463 492 446 S548 436 566 437'
const routes=[
 'M513 323 C605 338 565 378 624 396',
 'M997 222 C1054 230 1075 265 1037 294',
 'M1289 300 C1265 356 1163 309 1155 396',
 'M1342 458 Q1296 453 1239 458',
 'M1164 577 C1121 571 1107 546 1082 541',
 'M502 566 Q558 518 634 510',
 employeeSpan
]
// Local photographic inset registered to the original campus artboard.
paths.insertAdjacentHTML('beforebegin',`<svg id="employeeCrossing" aria-hidden="true" viewBox="0 0 1672 941" preserveAspectRatio="none" style="filter:none">
<defs>
 <linearGradient id="signFace"><stop stop-color="#042337"/><stop offset=".38" stop-color="#051327"/><stop offset=".86" stop-color="#08182b"/><stop offset="1" stop-color="#233042"/></linearGradient>
</defs>
<image href="${environmentURL('employee-bridge')}" x="375" y="405" width="210" height="100"/>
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
function initGallery(){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),root=$('#gallery'),find=s=>root.querySelector(s)
 const dock=find('.pxDock'),rail=find('.pxRail'),space=find('.pxSpace'),stage=find('.pxWindows'),pins=find('.pxPins'),copy=find('.pxCopy'),light=find('dialog'),expand=find('.pxExpand')
 const [back,next,zoom,close]=light.querySelectorAll('button')
 const icons=[
 'M3 3h7v10H3z M14 3h7v6h-7z M3 17h7v4H3z M14 13h7v8h-7z',
 'M10 4a4 4 0 1 0 .01 0M3 21v-2q0-5 7-5t7 5v2M17 5q6 3 0 6M19 15q3 1 3 5',
 'M8 5H4v16h16V5h-4M8 3h8v5H8zM8 14l3 3 5-6',
 'M2 6V4h8l3 3h9v13H2zM2 10h20',
 'M2 8l10-5 10 5zM5 11v6m7-6v6m7-6v6M2 21h20',
 'M3 4h18v16H3zM9 8a2 2 0 1 0 .01 0M6 16q3-5 6 0M15 10h3m-3 4h3',
 'M3 3v18h18M7 16v-5m6 5V6m6 10V3',
 'M3 4h18v13H3zM12 17v4m-5 0h10M8 11l3 2 5-5']
 // Rectangles use percentages of the original, uncropped capture.
 const regions={
 dashboard:[[67,20,22,11,'Revenue & expenses','Compare income with spending for the selected period.'],[25,33,42,33,'Financial trends','Compare the two curves to spot changes in costs and revenue.'],[68,33,21,33,'Application pipeline','See how active cases are distributed across stages.'],[25,68,31,30,'Upcoming milestones','Check which service deadlines are coming up.'],[57,68,32,30,'Team tasks','See the work still waiting for a team member.']],
 kanban:[[48,26,16,43,'Lead status','See which opportunities have reached the proposal stage.']],
 services:[[62,27,17,57,'Case ownership','Check the current stage and consultant for each application.']],
 milestones:[[31,47,38,31,'Milestone history','Trace changes to the case and see who recorded each update.']],
 documents:[[66,34,14,43,'Verification & expiry','Identify documents that need review or renewal.']],
 quotes:[[69,19,19,36,'Quotation status','Check which proposals have been accepted before invoicing.']],
 invoices:[[64,24,16,56,'Balances due','See which invoices still need a payment record.']],
 employees:[[25,19,63,13,'Role permissions','See how responsibilities differ across roles.'],[25,41,41,25,'Assigned work','Compare active cases across the team.']],
 tasks:[[25,56,62,39,'Team assignments','Check ownership, priority and target dates together.']],
 analysis:[[25,30,31,32,'Lead funnel','Compare the number of leads at each stage.'],[57,30,31,32,'Service mix','See which service categories account for the most activity.'],[25,64,31,34,'Receivables ageing','Identify overdue balances by age.']],
 overview:[[18,34,31,37,'Service progress','Customers can follow their active filings without calling for updates.'],[50,34,31,37,'Recent invoices','Clients can check billing alongside their applications.']],
 billing:[[53,29,28,20,'Payment references','Customers can submit a reference after paying separately.']],
 }
  
 const tones=['29,141,255','63,109,255','26,195,217','29,140,207','38,191,178','99,111,241','87,98,252','24,157,255']
 let group=0,index=0,ready=false,locked=null
 const list=()=>galleryItems[group][1],src=id=>'gallery/'+id+'.webp'
 function btn(parent,label,fn){
  const el=document.createElement('button')
  el.type='button';el.setAttribute('aria-label',label);el.onclick=fn;parent.append(el);return el
 }
 function mark(parent,n){
  Array.from(parent.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
  const b=parent.children[n]
  if(b&&parent.scrollWidth>parent.clientWidth)parent.scrollLeft=b.offsetLeft-(parent.clientWidth-b.offsetWidth)/2
 }
 function arrows(parent,move){
  parent.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
   e.preventDefault()
   const n=parent.children.length,i=Array.from(parent.children).indexOf(e.target)
   const j=e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowRight'?1:-1)+n)%n
   move(j);parent.children[j].focus({preventScroll:true})
  }
 }
 galleryItems.forEach(([name],i)=>{
  btn(dock,name,()=>select(i)).innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+name
 })
 arrows(dock,select);arrows(rail,show)
 function select(i){
  if(!ready)ready=true
  group=i;mark(dock,i);root.dataset.module=i;root.style.setProperty('--rgb',tones[i])
  const old=stage.querySelector('.front')
  space.querySelectorAll('.leaving').forEach(el=>el.remove())
  if(old&&!reduce.matches){
   const ghost=old.cloneNode(true);ghost.inert=true;ghost.classList.remove('front');ghost.classList.add('leaving');space.append(ghost)
   setTimeout(()=>ghost.remove(),420)
  }
  stage.replaceChildren();rail.replaceChildren()
  list().forEach(([id,label],j)=>{
   const win=btn(stage,label,()=>j===index?expand.click():show(j,true))
   win.className='pxWin'+(id.startsWith('mobile')?' phone':'')
   win.innerHTML='<img alt="" draggable="false"><span>'+label+'</span>'
   win.firstChild.src=src(id)
   if(list().length>1){
    const tile=btn(rail,label,()=>show(j))
    tile.innerHTML='<img alt="" src="'+src(id)+'"><span>'+label+'</span>'
   }
  })
  rail.hidden=!rail.childElementCount
  show(0);if(!reduce.matches)stage.getAnimations().forEach(a=>a.cancel());if(!reduce.matches)stage.animate([{opacity:.18,transform:entrances[group]},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
 }
 // Each cut is an immutable source rectangle in screenshot percentages.
 // Position and size on the studio floor are independent of the source crop.
 Object.assign(regions,{
  leads:[[62,26,9,49,'Lead stages','See which conversations need a next step.']],
  customers:[[25,25,39,9,'Customer directory','Keep the company and its primary contact together.']],
  follow:[[25,25,20,18,'Follow-up','Check the next conversation and who owns it.']],
  payments:[[73,22,16,36,'Recorded payments','Review amounts and payment dates against invoices.']],
  profit:[[25,33,63,12,'Financial summary','Compare income, expenses and net results for the selected year.']],
  receipts:[[18,13,64,7,'Receipt history','Find the receipt for a recorded payment.']]
 })
 regions.documents.push([25,34,41,20,'Customer records','Match each document with its category and customer.'])
 regions.employees[1]=[25,41,20,25,'Employee record','See role, department and active cases for one team member.']
 regions.analysis.push([57,64,31,34,'Team workload','Compare open assignments across the team.'])
 const offset=[0,-15,13,-12,0,14,-11,-8]
 const themes=['Everything important, in one place','From inquiry to follow-up','Know where every application stands','Every document, accounted for','From quotation to financial insight','The people behind every operation','From records to insights','Connected wherever you are']
 const entrances=['scale(.89)','translateX(-7%)','translateY(7%)','rotate(-3deg) translateY(4%)','scale(.94) translateX(3%)','translateX(6%)','perspective(1000px) rotateX(9deg)','translateX(-3%) scale(.94)']
 const narrow=matchMedia('(max-width:780px)')
 const layer=document.createElement('div')
 layer.className='pxStudio';space.append(layer)
 function crop(el,key,[x,y,w,h]){
  el.style.backgroundImage='url('+src(key)+')'
  el.style.backgroundSize=10000/w+'% '+10000/h+'%'
  el.style.backgroundPosition=100*x/(100-w)+'% '+100*y/(100-h)+'%'
  el.style.aspectRatio=w*16+'/'+h*9
 }
 function compose(id,spots){
  layer.replaceChildren()
  if(narrow.matches||group>6)return
  let delay=0
  function cut(key,rect,label,x,y,width,turn=0,tilt=0,yaw=0){
   const target=list().findIndex(([k])=>k===key)
   const region=typeof rect==='number'?regions[key][rect]:rect
   const local=key===id&&typeof rect==='number'
   const el=btn(layer,label,()=>{
    if(local){spots[rect][0].click();spots[rect][0].focus({preventScroll:true})}
    else if(target<0)el.setAttribute('aria-pressed',el.getAttribute('aria-pressed')!=='true')
    else if(target!==index)show(target,true)
    else expand.click()
   })
   el.className='pxCut'
   if(target<0){
    const reset=()=>el.setAttribute('aria-pressed','false')
    reset()
    el.onblur=reset
    el.onkeydown=e=>{if(e.key==='Escape')reset()}
   }
   el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+width+'%;--turn:'+turn+'deg;--tilt:'+tilt+'deg;--yaw:'+yaw+'deg'
   el.innerHTML='<span>'+label+'</span><i></i>'
   crop(el.lastChild,key,region)
   if(!reduce.matches&&matchMedia('(pointer:fine)').matches){
    const [a,b,w,h]=region
    const dx=(50+offset[group]+.62*(a+w/2-50)-x)
    const dy=(50+.62*(b+h/2-50)-y)*.34875
    el.animate([{translate:dx+'cqw '+dy+'cqw',scale:Math.min(1,.62*w/width),opacity:0},{translate:'0 0',scale:1,opacity:1}],{delay:delay++*62,duration:530,fill:'backwards',easing:'cubic-bezier(.22,.74,.19,1)'})
   }
  }
  function words(labels,cls){
   const ol=document.createElement('ol');ol.className='pxSteps '+cls
   labels.forEach((text,k)=>{
    const li=document.createElement('li')
    if(cls==='billingPath'){
     const b=btn(li,text,()=>show(k,true))
     b.textContent=text;b.setAttribute('aria-pressed',index===k)
    }else li.textContent=text
    ol.append(li)
   })
   layer.append(ol)
  }
  function paths(d){
   layer.insertAdjacentHTML('afterbegin','<svg class="pxLine" viewBox="0 0 1000 349" aria-hidden="true"><path pathLength="1" d="'+d+'"/></svg>')
  }
  switch(group){
   case 0:
    paths('M138 95 H190 M836 89 H810 M852 253 H810')
    cut('dashboard',1,'Financial trends',10,42,23,-4,0,14)
    cut('dashboard',2,'Pipeline',90,31,17,4,0,-14)
    cut('dashboard',0,'Revenue & expenses',87,80,24,2,0,-10)
    break
   case 1:
    words(['Inquiry','Lead','Customer','Follow-up'],'crmPath')
    cut('leads',[25,25,45,19],'Lead status',74,24,21,-4,0,12)
    cut('customers',0,'Customer record',82,50,27,0)
    cut('follow',0,'Follow-up',90,78,17,3,0,-9)
    break
   case 2:
    words(['New','Documents Pending','Under Review','Processing','Waiting for Approval','Completed'],'casePath')
    paths('M205 160 H280 Q299 160 299 179 V205 H320')
    break
   case 3:
    cut('documents',[25,34,55,20],'Document index',78,28,27,-9,18,-14)
    cut('documents',1,'Customer files',81,50,30,-3,18,-12)
    cut('documents',[50,34,31,17],'Verification & expiry',84,73,28,4,14,-8)
    break
   case 4:
    paths('M893 39 V309 M802 175 H875 M114 64 V284 M114 175 H199')
    words(['Quotation','Invoice','Recorded payment'],'billingPath')
    cut('expenses',[25,24,55,27],'Expenses',10,25,19,-4,0,13)
    cut('profit',0,'Profit & loss',10,75,20,3,0,13)
    break
   case 5:
    cut('employees',1,'Directory',10,32,17,-6,0,10)
    cut('employees',[46,41,20,25],'Roles',23,37,17,5,0,-9)
    cut('tasks',0,'Team assignments',17,78,30,0)
    break
   case 6:
    paths('M700 64 H820 V293 M700 200 H888')
    cut('analysis',1,'Service mix',78,26,21,-4,14,-18)
    cut('analysis',0,'Lead funnel',90,49,22,4,8,-12)
    cut('analysis',2,'Receivables ageing',78,78,21,-3,10,-16)
    break
  }
 }
 function show(j,refocus=false){
  index=j;locked=null
  const [id,name,desc]=list()[j],phone=id.startsWith('mobile')
  const order=list().map((_,k)=>k).filter(k=>k!==j)
  if(group===7){
   const partner=list().findIndex(([key])=>key.startsWith('mobile')!==phone)
   order.splice(order.indexOf(partner),1);order.unshift(partner)
  }
  root.classList.toggle('phoneFront',phone)
  Array.from(stage.children).forEach((win,k)=>{
   const active=k===j,slot=order.indexOf(k)
   const shift=phone?24:offset[group]
   root.style.setProperty('--studioX',shift+'cqw')
   let p=active?[shift,0,1,0,0]:null
   if(group===7&&slot===0)p=phone?[-11,0,.9,8,-1]:[34,0,.96,-9,2]
   win.inert=!p;win.tabIndex=active?0:-1
   win.classList.toggle('front',active);win.classList.toggle('away',!p)
   win.setAttribute('aria-label',active?'Expand '+name:list()[k][1])
   const [x,y,s,ry,rz]=p||[0,0,.55,0,0]
   win.style.transform='translate(-50%,-50%) translate3d('+x+'cqw,'+y*.34+'cqw,0) rotateY('+ry+'deg) rotateZ('+rz+'deg) scale('+s+')'
   win.style.zIndex=active?8:2+slot
   win.classList.toggle('port',x<0)
   if(active&&refocus)win.focus({preventScroll:true})
  })
  mark(rail,j)
  root.querySelector('.pxHead p').textContent=themes[group]
  function explain(title,body){copy.innerHTML='<strong>'+title+'</strong><span>'+body+'</span>'}
  explain(name,desc);pins.replaceChildren()
  const spots=[]
  const note=document.createElement('aside')
  note.className='pxNote'
  const dismiss=btn(note,'Return to full interface',()=>{
   const origin=locked
   locked=null
   if(origin!==null)spots[origin][0].focus({preventScroll:true})
   highlight(null)
  })
  dismiss.textContent='×'
  const message=document.createElement('div');note.append(message);pins.append(note)
  function highlight(n){
   const r=(regions[id]||[])[n]
   space.classList.toggle('inspecting',!!r)
   space.classList.toggle('pinned',locked!==null)
   note.hidden=!r
   spots.forEach(([b,box],k)=>{
    b.setAttribute('aria-pressed',n===k)
    box.classList.toggle('raised',n===k)
   })
   if(!r){explain(name,desc);return}
   const [x,y,w,h,title,body]=r
   const mobile=narrow.matches
   const scale=Math.min(mobile?2.5:1.85,(mobile?92:72)/w,84/h)
   const cx=x+w/2,cy=y+h/2
   const clamp=(v,radius)=>Math.max(radius+3,Math.min(97-radius,v))
   const box=spots[n][1]
   box.style.transform='translate('+((clamp(cx,w*scale/2)-cx)*100/w)+'%,'+((clamp(cy,h*scale/2)-cy)*100/h)+'%) scale('+scale+')'
   note.classList.toggle('onLeft',group===2||group===5||(!offset[group]&&cx>50))
   message.innerHTML='<strong>'+title+'</strong>'+body
   if(mobile)explain(title,body)
   else explain(name,desc)
  }
  ;(regions[id]||[]).forEach((r,n)=>{
   const [x,y,w,h,title]=r
   const box=document.createElement('div');box.className='pxLift'
   const bounds='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
   box.style.cssText=bounds
   crop(box,id,r);pins.append(box)
   const b=btn(pins,title,()=>{locked=locked===n?null:n;highlight(locked)})
   // Use the real region bounds for touch and keyboard inspection.
   b.className='pxRegion'
   b.style.cssText=bounds
   b.setAttribute('aria-pressed','false')
   box.onclick=()=>{locked=null;highlight(null)}
   spots.push([b,box])
  })
  highlight(null);compose(id,spots)
  if(light.open)inspect()
 }
 function fit(){light.classList.remove('zoom');zoom.textContent='Zoom in';light.querySelector('div').scrollTo(0,0)}
 function inspect(){
  fit()
  const [id,title]=list()[index],img=light.querySelector('img'),n=list().length
  img.src=src(id);img.alt=galleryItems[group][0]+' — '+title
  light.querySelector('strong').textContent=title
  back.hidden=next.hidden=n===1
  back.textContent='← '+list()[(index+n-1)%n][1];next.textContent=list()[(index+1)%n][1]+' →'
 }
 function step(d){show((index+list().length+d)%list().length)}
 back.onclick=()=>step(-1);next.onclick=()=>step(1)
 zoom.onclick=()=>{if(light.classList.contains('zoom'))fit();else{light.classList.add('zoom');zoom.textContent='Fit';light.querySelector('div').focus()}}
 close.onclick=()=>light.close()
 light.onclose=()=>{fit();expand.focus({preventScroll:true})}
 expand.onclick=()=>{if(!ready)start();inspect();light.showModal();close.focus()}
 root.onkeydown=e=>{
  if(e.key==='Escape'&&!light.open&&space.classList.contains('inspecting')){show(index);expand.focus({preventScroll:true})}
  if((light.open&&!light.classList.contains('zoom')||space.contains(e.target))&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();step(e.key==='ArrowRight'?1:-1);if(!light.open)stage.children[index].focus({preventScroll:true})
  }
 }
 narrow.addEventListener('change',()=>{if(ready)show(index)})
 function start(){if(!ready){ready=true;select(0)}}
 space.onpointermove=e=>{
  if(reduce.matches||navigator.hardwareConcurrency<=2||e.pointerType!=='mouse'||innerWidth<781)return
  const r=space.getBoundingClientRect()
  space.style.setProperty('--drift',((e.clientX-r.left)/r.width-.5)*14+'px')
 }
 space.onpointerleave=()=>space.style.setProperty('--drift','0px')
 if('IntersectionObserver' in window){
  const obs=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){start();obs.disconnect()}},{rootMargin:'250px'})
  obs.observe(root)
 }else start()
}
initGallery()
function modal(h){toggleMenu(false);box.innerHTML=button('Close ×','box.close()','close')+h;if(!box.open)box.showModal()}
function legal(){modal('<h2>Privacy & terms</h2><p>Full policies are pending. The estimate and request draft run locally. The external ERP opens separately.</p>')}
function contact(general=false){
 modal('<small>BizFlow   /   '+(general?'Contact':'Personalized demo')+'</small><h2>What would you like to see?</h2><p>Preview your request here. Nothing is sent or booked.</p><form onsubmit="draft(event)"><label>Business name<input name=company required maxlength=80 pattern=".*\\S.*"></label><label>Work email<input name=email type=email required></label><label>Area of interest<select name=area>'+names.map(n=>'<option>'+n+'</option>').join('')+'</select></label><button class=blue>Preview request</button></form>')
}
function draft(e){e.preventDefault();let f=new FormData(e.target);modal('<small>Unsent request</small><h2>Request preview</h2><p id=note></p>'+demoLink);$('#note').textContent=f.get('company')+' would like a BizFlow walkthrough focused on '+f.get('area')+'. Reply to '+f.get('email')+'.'}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})


const sprite=k=>'background-position:'+k%3*50+'% '+Math.floor(k/3)*50+'%'
let active=0
sectors.innerHTML=industries.map(([title,tile],k)=>'<button aria-label="'+title+'" onclick="sectorAt('+k+')"><i data-tile="'+tile+'" style="'+sprite(tile)+'"></i></button>').join('')
function industryCopy(i){
 const [name,,tag,challenge,description]=industries[i]
 return '<div><small>0'+(i+1)+' / 0'+industries.length+'   ·   '+tag+'</small></div><h3>'+name+'</h3><div><b>'+challenge+'</b></div><p>'+description+'</p>'+demoLink+'<button class=personalDemo onclick="contact()">Request a Personalized Demo</button>'
}
function sectorAt(k){
 active=(k+industries.length)%industries.length
 editorial.innerHTML='<div class=spread><div class=field data-tile="'+industries[active][1]+'"><div style="'+sprite(industries[active][1])+'"></div></div><div class=storyline>'+industryCopy(active)+'</div></div>'
 Array.from(sectors.children).forEach((el,j)=>el.setAttribute('aria-pressed',active===j))
}
sectorAt(0)
// Measure with the original spacing only when the available width or font changes.
// Share row heights across slides and absorb wrapping in the vertical whitespace.
function fitIndustries(){
 const width=editorial.querySelector('.storyline').getBoundingClientRect().width
 if(!width)return
 const probe=document.createElement('div')
 probe.inert=true
 probe.style.cssText='position:absolute;visibility:hidden;overflow:hidden;height:0;width:'+width+'px'
 probe.innerHTML=industries.map((_,i)=>'<div class="storyline sample">'+industryCopy(i)+'</div>').join('')
 industry.append(probe)
 const rows=Array.from(probe.children,story=>Array.from(story.children,el=>el.getBoundingClientRect().height))
 const heights=rows[0].map((h,i)=>Math.max(...rows.map(row=>row[i])))
 const extra=heights.reduce((sum,h,i)=>sum+h-rows[0][i],0)
 const pad=parseFloat(getComputedStyle(probe.firstChild).paddingTop)
 probe.remove()
 const saved=Math.min(32,extra*.65)
 heights.slice(0,4).forEach((h,i)=>editorial.style.setProperty('--row'+i,h+'px'))
 editorial.style.setProperty('--inset',Math.max(10,pad-(extra-saved)/2)+'px')
 editorial.style.setProperty('--gap',14-saved/4+'px')
}
fitIndustries()
let industryWidth
new ResizeObserver(([entry])=>{
 if(industryWidth===entry.contentRect.width)return
 industryWidth=entry.contentRect.width
 fitIndustries()
}).observe(editorial)
document.fonts.ready.then(fitIndustries)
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
 stage.innerHTML='<div class="still '+art+'">'+(chapter===6?'<div class=summary><small>Illustrative case · INR</small><h2>₹15,000</h2>Profit <hr>Revenue   ₹18,000<hr>Costs   ₹3,000<hr>Outstanding   ₹0</div>':chapter===5?'<div class=slip>Payment confirmed<br>Receipt R-108</div>':'')+'</div><div class=script><small>0'+(chapter+1)+' / 0'+industries.length+'   ·   '+name+'</small><h2>'+h+'</h2><p>'+p+'</p><div class=cue>'+note+'</div>'+(chapter===6?demoLink:'')+'</div>'
 // Reuse the registered bridge and corrected staff sign in the daylight film.
 if(chapter===0&&daylight()){
  const inset=document.getElementById('employeeCrossing').cloneNode(true)
  inset.removeAttribute('id')
  inset.querySelector('defs').remove()
  inset.setAttribute('preserveAspectRatio','xMidYMid slice')
  stage.querySelector('.isle').append(inset)
 }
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

