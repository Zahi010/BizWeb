function focusRoad(i){Array.from(paths.children).forEach((p,k)=>p.classList.toggle('lit',k===i||i===7))}
const coords=[[26,23,23,22],[52,15,22,19],[81,21,24,21],[90,46,19,24],[81,72,28,28],[22,71,29,28],[12,44,24,23],[53,41,28,31]],routes=['M482 311Q589 324 620 398','M990 218Q1130 243 1028 325','M1310 285Q1110 336 1135 408','M1360 451L1210 455','M1210 594L1080 529','M493 617Q535 554 690 519','M388 427L516 430']
coords.forEach(([x,y,w,h],i)=>{land.insertAdjacentHTML('beforeend','<button class=hot aria-label="'+names[i]+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%" onclick="visit('+i+')"></button>');if(i<7)paths.innerHTML+='<path class=route pathLength="100" d="'+routes[i]+'"/>'})
const fx=document.createElement('canvas');fx.width=1672;fx.height=941;land.prepend(fx);land.querySelector('img').after(fx)
let ctx=fx.getContext('2d'),last=0,burst=[],mx=0
addEventListener('pointermove',e=>mx=e.clientX/innerWidth-.5)
function animate(t){
requestAnimationFrame(animate)
if(!ctx||still||scrollY>story.offsetHeight||document.hidden){fx.hidden=true;return}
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
function reveal(){scrollTo({top:problem.offsetTop+problem.offsetHeight-innerHeight,behavior:still?'instant':'smooth'})}
function transformScene(){
 let k=Math.max(0,Math.min(1,(scrollY-problem.offsetTop)/Math.max(1,problem.offsetHeight-innerHeight)))
 if(still)k=Math.round(k)
 problem.style.setProperty('--k',k);$('.after').inert=k<.5;$('.storytext').inert=k>=.5
}
addEventListener('scroll',transformScene,{passive:true});transformScene()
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
function choice(k,sector=false){
 let list=sector?industries:order,el=sector?sectors:choices,pane=sector?use:feature
 if(!el.children.length)el.innerHTML=list.map((v,j)=>button('<span>0'+(j+1)+'</span>'+(sector?v[0]:names[v])+'<b>→</b>','choice('+j+','+sector+')')).join('')
 Array.from(el.children).forEach((b,j)=>b.setAttribute('aria-pressed',k===j))
 let i=sector?list[k][1]:list[k],d=sector?list[k]:modules[i]
 pane.innerHTML=scene(i,'<small>'+names[i]+'</small><h3>'+d[2]+'</h3><p>'+d[3]+'</p>'+button('Enter showroom →','visit('+i+')','blue'))
}
choice(0);choice(0,true)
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
 if(document.hidden||room>=0&&sequencePaused||room<0&&still)return
 tick++
 if(room>=0){$('#display').innerHTML=preview(room,tick);return}
 if(!full.open){phone.innerHTML=preview(5,tick);if(tick%2===0&&!people.matches(':focus-within,:hover'))perspective((tick/2)%5,false)}
}
phone.innerHTML=preview(5,0)
graph.innerHTML='<div class=sample><small>Illustrative revenue · INR</small>'+chart()+'<div class=matrix>September revenue<b>₹18,000</b>Expenses<b>₹3,000</b>Profit before tax<b>₹15,000</b></div></div>'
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
function tour(){
 toggleMenu(false);room=-1
 full.innerHTML='<div class=film><div id=flight><img src=world.webp alt="Campus journey"><svg viewBox="0 0 1672 941" preserveAspectRatio=none>'+routes.map(d=>'<path class=route pathLength="100" d="'+d+'"/>').join('')+'</svg></div><div id=narrative aria-live=polite></div><div class=transport><div id=chapters></div><div class=row>'+button('Exit tour','full.close()')+button('Previous','seek(chapter-1)')+'<button class=blue id=play onclick="playPause()"></button>'+button('Next','seek(chapter+1)')+button('Skip','seek(9,false)')+button('Replay','seek(0,true)')+'</div></div></div>'
 full.showModal();full.scrollTop=0;seek(0,true)
}
function seek(k,run=playing){
 clearTimeout(clock);chapter=Math.max(0,Math.min(9,k));playing=run&&k<10;elapsed=0
 let [i,n,h,p]=tourSteps[chapter]
 $('#narrative').innerHTML='<small>'+String(chapter+1).padStart(2,'0')+'   /   '+names[i]+'</small><h2>'+h+'</h2><p>'+p+'</p><div id=miniPreview>'+preview(i,n)+'</div>'+(chapter===9?demoLink:'')
 $('#chapters').innerHTML=tourSteps.map((a,j)=>'<button aria-label="'+a[2]+'" class="'+(j<=chapter?'current':'')+'" onclick="seek('+j+')"></button>').join('')
 let flight=$('#flight');flight.style.transform='none'
 all('#flight path').forEach((x,j)=>x.classList.toggle('lit',j===i||j===tourSteps[Math.max(0,chapter-1)][0]))
 $('#play').textContent=playing?'Pause':'Play'
 if(playing)runClock()
}
function runClock(){
 if(!playing)return
 if(!document.hidden)elapsed++
 let [i,n]=tourSteps[chapter]
 if(elapsed===2&&[5,6,8].includes(chapter))$('#miniPreview').innerHTML=preview(i,0);if(elapsed===11&&!still)zoomTo($('#flight'),i,1.68)
 if(elapsed===48)$('#flight').style.transform='none'
 if([5,6,8].includes(chapter)&&[12,24,36,48,60].includes(elapsed))$('#miniPreview').innerHTML=preview(i,Math.min(n,elapsed/12))
 if(elapsed===70){if(chapter<9)seek(chapter+1);else{playing=false;$('#play').textContent='Replay'};return}
 clock=setTimeout(runClock,100)
}
function playPause(){
 if(elapsed>=70){seek(0,true);return}
 clearTimeout(clock);playing=!playing;$('#play').textContent=playing?'Pause':'Play';if(playing)runClock()
}
let chosen=false
function perspective(k,manual=true){
 if(!manual&&chosen)return
 chosen=manual
 if(!people.children.length)people.innerHTML=perspectives.map((p,j)=>button(p[0]+'<b>'+p[2]+'</b>','perspective('+j+')')).join('')
 Array.from(people.children).forEach((el,j)=>el.setAttribute('aria-pressed',j===k))
 let p=perspectives[k];person.innerHTML='<small>'+p[1]+'</small><h3>'+p[2]+'</h3>'+p[3]
}
perspective(0,false)
function galleryView(k){
 let [title,path,info]=galleryItems[k]
 if(!picker.children.length)picker.innerHTML=galleryItems.map((a,j)=>button(a[0],'galleryView('+j+')')).join('')
 Array.from(picker.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
 galleryText.textContent=info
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

