const themeRoot=document.documentElement
const daylight=()=>themeRoot.dataset.theme==='day'
const environmentURL=(name,day=daylight())=>(day?'day/':'')+name+'.webp'
;(()=>{
 const toggle=document.getElementById('themeSwitch')
 const assets=['world','spaces','workplace','fields','records','film','portraits','employee-bridge']
 function apply(day){
  themeRoot.dataset.theme=day?'day':'night'
  for(const name of assets)themeRoot.style.setProperty('--art-'+name,'url("'+environmentURL(name,day)+'")')
  document.querySelectorAll('[data-environment]').forEach(img=>img.src=environmentURL(img.dataset.environment,day))
  document.querySelector('#employeeCrossing image')?.setAttribute('href',environmentURL('employee-bridge',day))
  toggle.title=day?'Switch to cinematic night':'Switch to architectural daylight'
  toggle.setAttribute('aria-label',toggle.title)
 }
 apply(daylight())
 function prepare(){
  const needed=new Set(['world','employee-bridge'])
  for(const [selector,names] of [['#security',['workplace','portraits']],['#industry',['fields']],['#platform',['spaces']],['#cinema,#problem',['film','records']]]){
   for(const node of document.querySelectorAll(selector)){
    const rect=node.getBoundingClientRect()
    if(rect.top<innerHeight&&rect.bottom>0)names.forEach(n=>needed.add(n))
   }
  }
  return Promise.allSettled([...needed].map(name=>{
   const img=new Image();img.src=environmentURL(name,!daylight());return img.decode()
  }))
 }
 toggle.onpointerenter=prepare
 let pending=false
 toggle.onclick=async()=>{
  if(pending)return
  pending=true
  const next=!daylight()
  await prepare()
  const change=()=>{
   apply(next)
   try{localStorage.setItem('bizflow-theme',next?'day':'night')}catch{}
   pending=false
  }
  if(document.startViewTransition&&!document.body.classList.contains('quiet')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   document.startViewTransition(change).ready.catch(()=>{})
  }else change()
 }
})()

// Defer distant photo sheets. Their CSS boxes keep their measured size.
if ('IntersectionObserver' in window) {
 const near=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   target.removeAttribute('data-defer-art')
   near.unobserve(target)
  }
 },{rootMargin:'700px 0px'})
 for(const section of document.querySelectorAll('#problem,#platform,#cinema,#industry,#security')){
  section.setAttribute('data-defer-art','')
  near.observe(section)
 }
}
