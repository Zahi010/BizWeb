const initial=()=>({name:'Apex Ventures Pvt. Ltd.',lead:0,staff:'Neha Rao',follow:'',base:0,tax:18,app:-1,doc:'',reason:'',inv:false,utr:'',paid:false,costs:[],team:['Operations','Operations'],log:[]})
let data=initial(),role=0,room=-1,range=12,metric=0,month=-1,guide=-1,playing=false,timer,transition,toastTimer
const life=['New','Documents Pending','Under Review','Processing','Waiting for Approval','Completed'],people=['Neha Rao','Ravi Das'],departments=['CRM','Operations','Documents'],brief=['Executive overview','Operations desk','Accounts ledger','My assignments','My services'],landing=[7,1,3,1,5],tints=['#62ebff','#afadff','#ffcd78','#74edd2','#ffb695'],allowed=[[0,1,2,3,4,5,6,7],[0,1,2,4,6,7],[0,3,4],[1,2],[5]],FY=['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar']
const next=d=>!d.lead?0:d.lead===1?1:!d.base?2:d.app<0?3:d.app===0?4:d.doc!=='Verified'?(d.doc==='Submitted'?6:5):d.app<5?7:!d.inv?8:!d.utr?9:!d.paid?10:11
const targets=[0,0,3,1,1,5,2,1,3,5,3,4],actors=[0,1,2,1,3,4,3,3,2,4,2,0],tasks=['Create lead','Convert to customer','Create quotation','Create application','Request documents','Upload sample ID','Verify document','Advance application','Convert to invoice','Submit UTR','Confirm payment','View financial report']
const total=d=>Math.round(d.base*(100+d.tax)/100),balance=d=>d.inv&&!d.paid?total(d):0,expenses=d=>d.costs.reduce((v,c)=>v+c.amount,0)
function act(d,k,v=''){
let n=next(d),msg=tasks[n],origin=targets[n]
if(k==='advance'){
switch(n){
case 0:d.name=v||d.name;d.lead=1;msg='Lead created';break
case 1:d.lead=2;msg='Customer onboarded';break
case 2:d.base=Number(v||18000);msg='Quote Q-52 issued · '+rs(total(d));break
case 3:d.app=0;msg='Application #308 assigned to '+d.staff;break
case 4:d.app=1;msg='Sample identity proof requested';break
case 5:d.doc='Submitted';d.reason='';msg='Sample ID submitted';break
case 6:d.doc='Verified';d.app=2;msg='Sample ID verified · Under Review';break
case 7:d.app++;msg='Application · '+life[d.app];break
case 8:d.inv=true;msg='Invoice BF-108 issued · '+rs(total(d));break
case 9:d.utr=v||'DEMO902418';msg='Payment reference received';break
case 10:d.paid=true;msg='Payment confirmed · Receipt R-108';break
default:return
}}else if(k==='assign'){d.staff=v;msg='Assigned to '+v;origin=6}
else if(k==='follow'){d.follow=v;msg='Follow-up scheduled · '+v;origin=0}
else if(k==='reject'){d.doc='Rejected';d.reason=v;msg='ID rejected · '+v;origin=2}
else if(k==='expense'){d.costs.push(v);msg=v.category+' · '+rs(v.amount);origin=3}
else if(k==='team'){d.team[v.index]=v.unit;msg=people[v.index]+' joined '+v.unit;origin=6}
else if(k==='return'){d.utr='';msg='Reference returned for correction';origin=3}
d.log.unshift({msg,origin,by:rolesList[d===data?role:actors[n]],client:k==='advance'&&n>1||['return','reject'].includes(k)||k==='assign'&&d.app>=0})
}
function doIt(k,v){
if(guide>=0)return
let n=next(data)
if(k==='advance'&&(!can(n)||room!==targets[n]))return
if(['team','assign','follow'].includes(k)&&role>1||['expense','return'].includes(k)&&![0,2].includes(role)||k==='reject'&&![0,3].includes(role))return
if(n===11&&k==='advance'){enter(4,0);return}
act(data,k,v);let a=data.log[0];notify(a.msg);pulse(a.origin,targets[next(data)]);draw();chapters()
}
const can=n=>role===actors[n]||role===0&&![5,9].includes(n)||n===0&&role===1||role===1&&[4,7].includes(n)
function notify(t){clearTimeout(toastTimer);notice.innerHTML=t;toastTimer=setTimeout(()=>notice.textContent='',2400)}
const btn=(label,fn,cls='line')=>'<button class="'+cls+'" onclick="'+fn+'">'+label+'</button>',primary=(label,fn)=>btn(label,fn,'blue'),options=(list,v)=>list.map(x=>'<option '+(x===v?'selected':'')+'>'+x+'</option>').join(''),stats=items=>'<div class=stats>'+items.map(([l,x])=>'<div>'+l+'<strong>'+x+'</strong></div>').join('')+'</div>',line=(l,v)=>'<div class=entry>'+l+' · <b>'+v+'</b></div>',form=(fields,fn,label)=>'<form onsubmit="event.preventDefault();'+fn+'">'+fields+'<button class=blue>'+label+'</button></form>',amount=(v)=>'<input required name=val type=number min=1 max=10000000 value="'+v+'">',selectStaff=d=>'<label>Assigned consultant<select onchange="doIt(\'assign\',this.value)">'+options(people,d.staff)+'</select></label>'
function action(d){
let n=next(d),label=tasks[n];if(n===11&&role===3)return '<p>Application completed.</p>'
if(guide>=0)return '<div class=record>Tour preview · '+(d.log[0]?.msg||'Inquiry received')+'</div>'
if(n===11&&room===4)return '<div class=record>Case complete · '+rs(total(d))+' received</div>'
if(n===11&&role===4)return '<p>Your receipt is ready under My billing.</p>';if(n===11)return primary('View financial report →','enter(4,0)')
if(!can(n)||room!==targets[n])return '<p>Next · '+label+'</p>'+primary((can(n)?names[targets[n]]:'Switch to '+rolesList[actors[n]])+' →','enter('+targets[n]+','+(can(n)?role:actors[n])+')')
if(n===0)return form('<label>Fictional company<input required name=val maxlength=55 pattern=".*\\S.*" value="Apex Ventures Pvt. Ltd."></label>',"doIt('advance',escapeText(this.val.value.trim()))",label)
if(n===2)return form('<label>Service fee (₹)'+amount(18000)+'</label><label>Illustrative GST<select name=g><option>18</option><option>12</option><option>5</option><option>0</option></select></label>',"data.tax=+this.g.value;doIt('advance',this.val.value)",label)
if(n===9)return form('<label>Demo reference<input required name=val pattern="[A-Za-z0-9]{6,24}" value="DEMO902418"></label>',"doIt('advance',this.val.value)",label)
return primary(n===7?'Move to '+life[d.app+1]:label,"doIt('advance')")+(n===6?form('<label>Reason for rejection<select name=val><option>Sample expired</option><option>Unreadable scan</option><option>Name mismatch</option></select></label>',"doIt('reject',this.val.value)",'Reject document'):'')+(n===10?btn('Return reference',"doIt('return')"):'')
}
function logView(d){return '<h3>'+(role===4?'My notifications':'Recent activity')+'</h3>'+ (d.log.filter(e=>role===4?e.client:role===3?[1,2,5,6].includes(e.origin):role===2?[0,3,5].includes(e.origin):true).map(e=>'<li>'+e.msg+'<br><small>'+e.by+'</small></li>').join('')||'<p>No updates yet.</p>')}
const mini=()=>'<div class=mini>'+coords.map(([x,y],i)=>btn(['CRM','Ops','Vault','Finance','BI','Portal','Team','HQ'][i],'enter('+i+','+(allowed[role].includes(i)?role:0)+')').replace('<button','<button aria-label="Visit '+names[i]+'" style="left:'+Math.min(86,Math.max(14,x))+'%;top:'+y+'%"')).join('')+'</div>'
const progressView=d=>'<div class=kan>'+life.map((x,i)=>'<div class="'+(i===d.app?'current':'')+'">'+(i<d.app?'✓ ':i+1+' · ')+x+'</div>').join('')+'</div>'
function billing(d){return d.base?line('Quote Q-52',rs(d.base)+' + '+d.tax+'% GST ('+rs(total(d)-d.base)+')')+line('Total',rs(total(d)))+(d.inv?line('BF-108',d.paid?'Paid':d.utr?'Pending verification':'Unpaid')+(d.utr?line('UTR',d.utr):'')+(d.paid?btn('View receipt R-108','showReceipt()'):''):''):'<p>Quotation pending</p>'}
function showReceipt(){openBox('<small>Simulated receipt R-108</small><h2>'+rs(total(data))+' received</h2>'+data.name+line('Invoice','BF-108')+line('Reference',data.utr)+line('Outstanding','₹0'))}
function view(d,i){
let assigned=role<2&&guide<0,active=d.app>=0&&d.app<5,app=life[d.app]||'Not started',proof=line('KYC · Sample-ID.pdf',d.doc||'Awaiting sample')+(d.reason?line('Reason',d.reason):''),profit=(d.paid?d.base:0)-expenses(d)
switch(i){
case 0:return '<h3>Lead pipeline</h3><div class=kan>'+['Inquiry','Lead','Customer'].map((x,j)=>'<div class="'+(j===d.lead?'current':'')+'">'+x+'<strong>'+(j===d.lead?1:0)+'</strong>'+(j===d.lead?d.name:'')+'</div>').join('')+'</div>'+line('Profile','Company formation · Kochi')+line('Owner',d.staff)+line('Follow-up',d.follow||'Unscheduled')+(assigned&&d.lead?selectStaff(d)+form('<label>Next call<input type=date required name=val></label>',"doIt('follow',this.val.value)",'Schedule follow-up'):'')+(role===2?'<p>Read-only CRM access</p>':'')
case 1:return '<h3>Company formation '+(d.app>=0?'· #308':'')+'</h3>'+progressView(d)+line('Consultant',d.staff)+(assigned&&d.app<5?selectStaff(d):'')+proof
case 2:return '<h3>Customer vault / '+(d.app>=0?'#308':'Intake')+'</h3><div class="record rise">▤ &nbsp; Identity records'+proof+'</div><p>Only a fictional sample is available. No personal files are collected.</p>'+line('Application',app)
case 3:return stats([['Receivable',rs(balance(d))],['Collected',rs(d.paid?total(d):0)],['Cash profit ex GST',rs(profit)]])+billing(d)+'<h3>Expense ledger</h3>'+d.costs.map(c=>line(c.category,rs(c.amount))).join('')+(guide<0?form('<label>Category<select name=cat><option>Filing</option><option>Travel</option><option>Operations</option></select></label><label>Expense (₹)'+amount(3000)+'</label>',"doIt('expense',{category:this.cat.value,amount:+this.val.value})",'Record expense'):'')
case 4:return report(d)
case 5:return '<h3>My registration · '+app+'</h3>'+progressView(d)+line('Consultant',d.app>=0?d.staff:'Pending')+proof+'<h3>My billing</h3>'+billing(d)
case 6:return '<h3>Team directory</h3>'+people.map((p,k)=>line(p,'Consultant · '+d.team[k]+' · '+(active&&d.staff===p?1:0)+' open')+(assigned?'<select aria-label="'+p+' department" onchange="doIt(\'team\',{index:'+k+',unit:this.value})">'+options(departments,d.team[k])+'</select>':'')).join('')+(assigned?selectStaff(d):'')+'<p>Consultants review assigned applications and documents. Managers coordinate staff. Administrators control the demo.</p>'
case 7:return stats([['Revenue ex GST',rs(d.paid?d.base:0)],['Receivables',rs(balance(d))],['Active applications',+active],['Open leads',+(d.lead===1)]])+'<h3>Department network</h3>'+mini()+line('Pending',next(d)===11?'None':tasks[next(d)])+line('Staff workload',d.staff+' · '+(+active)+' active')+'<h3>Activity by department</h3>'+names.slice(0,7).map((x,k)=>stripe(x,d.log.filter(e=>e.origin===k).length,d.log.length)).join('')
}}
function stripe(l,v,m){return l+' · '+v+'<div class=stripe><i style="width:'+100*v/Math.max(1,m)+'%"></i></div>'}
function report(d){
let rev=d.paid?d.base:0,cost=expenses(d),values=[rev,cost,rev-cost,+(d.lead===2),balance(d)],titles=['Revenue','Expenses','Cash profit','Customers acquired','Outstanding'],fmt=x=>metric===3?x:rs(x)
return '<h3>FY 2026–27 · April to March</h3><p>Single-case cash view. Sample entries are dated December 2026. GST excluded from revenue and profit.</p><div class=row>'+[12,9,3].map((x,i)=>btn(['Full year','Apr – Dec','Oct – Dec'][i],'range='+x+';month=-1;draw()',range===x?'blue':'line')).join('')+'</div>'+stats(titles.map((x,i)=>[x,i===3?values[i]:rs(values[i])]))+'<select aria-label="Chart metric" onchange="metric=this.selectedIndex;draw()">'+options(titles,titles[metric])+'</select><div class=chart>'+FY.map((x,i)=>range===3&&i<6||range!==12&&i>8?'':'<button aria-label="'+x+' '+fmt(i===8?values[metric]:0)+'" style="height:'+(i===8&&values[metric]?95:2)+'%;'+(i===8&&values[metric]<0?'background:coral':'')+'" onclick="month='+i+';draw()"><span>'+x+'</span></button>').join('')+'</div>'+line(FY[month<0?8:month],fmt(month===8||month<0?values[metric]:0))+'<h3>Expenses by category · INR</h3>'+['Filing','Travel','Operations'].map(x=>stripe(x,d.costs.filter(c=>c.category===x).reduce((s,c)=>s+c.amount,0),cost)).join('')+'<h3>Application status</h3>'+life.map((x,i)=>stripe(x,+(d.app===i),1)).join('')
}
