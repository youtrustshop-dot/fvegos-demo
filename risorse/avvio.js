
'use strict';
function reveal(rootNode=app){
 if(quiet||!('IntersectionObserver' in window))return
 const observer=new IntersectionObserver((records)=>{for(const r of records)if(r.isIntersecting){r.target.classList.add('visible');observer.unobserve(r.target)}},{rootMargin:'0px 0px 60px 0px'})
 for(const e of $$('.tile,.more,.reveal',rootNode))if(e.getBoundingClientRect().top>innerHeight+50){e.classList.add('waiting');observer.observe(e)}
 return ()=>observer.disconnect()
}
let stopReveal
function goHome(){if(pageIndex!==-1||window.FVApp&&location.hash&&location.hash!=='#home')location.hash='home';else scrollTo({top:0,behavior:quiet?'instant':'smooth'})}
function exploreFocus(){closeBox();const e=$('#esplora');if(e)e.scrollIntoView({behavior:quiet?'instant':'smooth'});else showSearch()}
function goPlace(i){closeBox();if(i===pageIndex)window.scrollTo(0,0);else location.hash='locale/'+i}
function doAction(a,b,e){
 const [act,val,arg]=a.split(':'),n=Number(val)
 if(actions[act])return actions[act](val,arg,b,e)
 switch(act){
 case 'search':return showSearch()
 case 'saved':return showSaved()
 case 'city':return showCity(n)
 case 'pass':return showPass(val===undefined?pageIndex:n)
 case 'close':return closeBox()
 case 'how':return showInfo()
 case 'explore':return exploreFocus()
 case 'motion':quiet=!quiet;storeSet('pausa',quiet);runMotion();if(typeof ui.motion==='function')ui.motion(quiet);return
 case 'random':return goPlace((Math.floor(Math.random()*7)+Math.max(pageIndex,0)+1)%8)
 case 'menu':return box('Fvegos',`<nav class="mini-menu">${btn('search',I('magnifying-glass')+'Cerca un locale')}${btn('saved',I('heart')+'Locali salvati')}${btn('how',I('info')+'Come funziona')}${btn('city',I('map-pin')+'Palermo')}${btn('pass',I('cardholder')+'Mostra la card')}<div>Animazioni ${motion()}</div></nav>`)
 case 'cat':filter=val;$$('[data-a^="cat:"]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.a==='cat:'+val)));$$('[data-cat]').forEach(x=>{x.hidden=val!=='Tutti'&&val!==x.dataset.cat;x.classList.add('visible')});ui.onfilter?.(val);return
 case 'save':if(saved.has(n))saved.delete(n);else saved.add(n);storeSet('luoghi',[...saved]);drawSaved();if(modal.open)showSaved();else showToast(saved.has(n)?V[n].n+' salvato':V[n].n+' rimosso dai salvati');return
 case 'photo':return photo(n,Number(arg))
 case 'day':dayByPlace[n]=Number(arg);$$(`[data-week="${n}"]`).forEach(box=>box.outerHTML=datePick(n));$(`[data-a="day:${n}:${arg}"]`)?.focus({preventScroll:true});ui.onday?.(n,+arg);return
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button')
 if(!a)return
 if(a.hasAttribute('href')&&a.getAttribute('href')===location.hash&&location.hash!=='#home'&&pageIndex===-2){e.preventDefault();closeBox();scrollTo({top:0,behavior:'instant'});return}
 if(a.matches('.skip')){e.preventDefault();$('#contenuto')?.focus();return}
 if(a.dataset.a){e.preventDefault();return doAction(a.dataset.a,a,e)}
 if(a.matches('a[href^="#"]')){
  closeBox()
  if(a.getAttribute('href')==='#home'){e.preventDefault();goHome()}
  else if(a.hasAttribute('data-locale')){e.preventDefault();goPlace(Number(a.dataset.locale))}
 }
})
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey)return
 if(modal.open){
  if(modal.classList.contains('lightbox')&&['ArrowLeft','ArrowRight'].includes(e.key))photo(modalPhoto.i,modalPhoto.k+(e.key==='ArrowRight'?1:-1))
  return
 }
 if(e.key==='Escape'){if(pageIndex!==-1)goHome();else if(frame)parent.postMessage({type:'fv-grid'},'*')}
 if(e.key==='/'){e.preventDefault();showSearch()}
})
function mount(){
 window.FVApp?.before()
 const old=pageIndex
 const hash=location.hash.match(/^#locale(?:\/([0-7]))?$/)
 const path=window.FVPortal?.route();if(pageIndex===-1&&(hash||path))homeY=scrollY
 if(stopScene)stopScene()
 if(stopReveal)stopReveal()
 closeBox()
 $('.toast').hidden=true
 pageIndex=path?-2:hash?Number(hash[1]??design.primary):-1
 const isPlace=pageIndex>=0
 root.classList.toggle('locale',isPlace);root.classList.toggle('fx-more',!!path)
 root.classList.toggle('framed',frame)
 document.title=`${isPlace?V[pageIndex].n+' · ':''}Fvegos · ${design.name}`
 if(path){document.title=path.title+' · Fvegos · '+design.name;app.innerHTML=FVPortal.output(path)}
 else app.innerHTML=(isPlace?ui.venue(pageIndex):ui.home())+(window.FVPortal?FVPortal.foot(isPlace):footer())
 const content=$('main',app)||app.firstElementChild
 if(content){content.id=content.id||'contenuto';content.tabIndex=-1}
 if(old!==pageIndex||path)content?.focus({preventScroll:true})
 runMotion()
 window.scrollTo({top:(isPlace||path)?0:homeY,behavior:'instant'})
 drawSaved()
 stopScene=path?undefined:ui.mount?.(pageIndex);window.FVPortal?.mount(path);window.FVApp?.after(path)
 stopReveal=reveal()
 if(frame&&!path)parent.postMessage({type:'fv-page',page:isPlace?'locale':'home',id:num,venue:pageIndex},'*')
}
window.addEventListener('hashchange',mount)
window.addEventListener('message',e=>{
 if(e.source!==parent||!e.data||!frame)return
 if(e.data.type==='fv-go'){closeBox();if(e.data.page==='locale')goPlace(places.includes(e.data.venue)?e.data.venue:design.primary);else{homeY=0;goHome()}}
 if(e.data.type==='fv-motion'){quiet=!!e.data.quiet;runMotion();ui.motion?.(quiet)}
})
history.scrollRestoration='manual'
mount()
