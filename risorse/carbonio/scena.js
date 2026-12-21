

'use strict'
const FVmotion=(()=>{
 let release=null
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 function swipe(el,move,drag){
  if(!el)return ()=>{}
  let first=null,inhibit=0
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||e.target.closest('input,a,.circle,.fvn-controls'))return
   first={x:e.clientX,y:e.clientY,t:e.timeStamp,target:e.target.closest('button')||el}
  }
  el.onpointermove=e=>{
   if(!first)return
   const x=e.clientX-first.x,y=e.clientY-first.y
   if(!first.held&&Math.abs(y)>Math.abs(x)&&Math.abs(y)>8){first=null;return}
   if(Math.abs(x)>8||first.held){
    if(!first.held){first.held=true;first.target.setPointerCapture(e.pointerId)}
    drag?.(x)
   }
  }
  el.onpointerup=e=>{
   if(!first)return
   if(first.held){
    const dx=e.clientX-first.x
    inhibit=performance.now()+360
    if(Math.abs(dx)>Math.min(62,el.clientWidth/10))move(dx<0?1:-1)
    drag?.(0)
   }
   first=null
  }
  el.onpointercancel=()=>{first=null;drag?.(0)}
  el.addEventListener('click',e=>{if(e.detail!==0&&performance.now()<inhibit){e.preventDefault();e.stopPropagation()}},true)
  el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){move(e.key==='ArrowLeft'?-1:1);e.preventDefault()}})
  return ()=>{first=null}
 }
 function nocturne(){
  const el=$('.fvn-stage')
  if(!el)return
  function select(index){
   const j=FVscena.night=wrap(index,notti.length)
   $$('.fvn-slide').forEach((b,k)=>{b.classList.toggle('is-active',j===k);b.setAttribute('aria-hidden',String(j!==k))})
   $$('.fvn-bands button').forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)))
   $('.fvn-content').innerHTML=fvNightText()
  }
  actions.notte=k=>select(+k);actions.passanotte=k=>select(FVscena.night+Number(k))
  return swipe(el,actions.passanotte)
 }
 function receipt(){
  const bar=$('#fv-euro'),press=$('.fvr-printer'),out=$('#fv-euro-amount strong')
  if(!bar)return
  let pending
  function stamp(transition=true){
   const ids=fvTckList(),k=FVscena.ticket=wrap(FVscena.ticket,ids.length||1)
   $('.fvr-disp b').textContent=id2(k+1)+' / '+id2(ids.length)
   $('.fvr-idx').textContent=ids.length+' '+(ids.length===1?'offerta':'offerte')
   $('.fvr-paper').innerHTML=fvTckPaper()
   if(transition&&!quiet){
    $('.fvr-paper').getAnimations().forEach(x=>x.cancel())
    $('.fvr-paper').animate([
     {transform:'translateY(-79%)',offset:0},{transform:'translateY(-55%)',offset:.19},{transform:'translateY(-53%)',offset:.25},{transform:'translateY(-24%)',offset:.54},{transform:'translateY(-21%)',offset:.62},{transform:'translateY(0)',offset:1}
    ],{duration:480,easing:'cubic-bezier(.27,.65,.36,1)'})
   }
  }
  function adjust(x,init=false){
   const n=FVscena.budget=clamp(Number(x),3,15)
   bar.value=n;bar.setAttribute('aria-valuetext',n+' euro')
   bar.parentElement.style.setProperty('--pos',(n-3)/12*100+'%')
   if(!init)FVscena.ticket=0
   $('[data-a="ticketEuro:-1"]').disabled=n===3
   $('[data-a="ticketEuro:1"]').disabled=n===15
   const old=Number(out.textContent);out.textContent=n
   if(!quiet&&n!==old){
    out.getAnimations().forEach(x=>x.cancel())
    out.animate([{transform:'translateY('+(n>old?'28':'-28')+'%)',opacity:.25},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.21,.82,.22,1)'})
   }
   stamp(!init);if(!init)FVsite.setMax(n)
  }
  actions.ticketEuro=k=>adjust(FVscena.budget+Number(k))
  actions.ticketSet=k=>adjust(k)
  actions.ticketStep=k=>{FVscena.ticket+=Number(k);stamp()}
  actions.ticketExplore=()=>{FVsite.setMax(FVscena.budget);exploreFocus()}
  actions.resetBudget=()=>adjust(Math.min(15,Math.ceil(Math.min(...places.filter(i=>i!==6).map(price)))))
  bar.oninput=()=>adjust(bar.value)
  adjust(FVscena.budget,true)
  const stop=swipe(press,actions.ticketStep)
  return ()=>{stop();clearTimeout(pending)}
 }
 function archive(){
  const shelf=$('.fvp-shelf'),cards=$$('.poster'),n=cards.length
  if(!shelf)return
  let grab=0
  function place(){
   const w=shelf.clientWidth,sz=cards[0].offsetWidth,s=shelf.offsetWidth<750
   cards.forEach((card,j)=>{
    let offset=wrap(j-FVscena.post+n/2,n)-n/2
    const ratio=offset+grab,abs=Math.abs(ratio),dir=Math.sign(ratio)
    const x=(s?.77:.93)*sz*ratio
    const angle=(s?19:23)*clamp(ratio,-1.45,1.45)
    const rotZ=clamp(ratio,-2,2)*2.5
    card.style.setProperty('--tx',`${x}px`)
    card.style.setProperty('--tz',`${-abs*sz*.48}px`)
    card.style.setProperty('--a',-angle+'deg')
    card.style.setProperty('--k',rotZ+'deg')
    card.style.setProperty('--y',abs*sz*.047+'px')
    card.style.setProperty('--shade',Math.min(.83,abs*.32))
    card.style.setProperty('--alpha',Math.min(1,Math.max(0,3.8-abs)))
    card.style.zIndex=String(7-Math.abs(offset))
    card.tabIndex=offset===0?0:-1
    card.inert=Math.abs(offset)>2
    card.setAttribute('aria-pressed',String(offset===0))
    card.setAttribute('aria-label',(offset===0?'Apri ':'Metti al centro ')+V[posters[j]].n)
   })
  }
  function choose(k){
   FVscena.post=wrap(Number(k),n)
   const byKey=document.activeElement?.matches('.poster')
   place()
   $$('.fvp-pages button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===FVscena.post)))
   if(byKey)cards[FVscena.post].focus({preventScroll:true})
   $('.fvp-active').innerHTML=posterFoot()
  }
  actions.postStep=k=>choose(FVscena.post+Number(k))
  actions.postSelect=k=>choose(k)
  actions.showPoster=j=>+j===FVscena.post?goPlace(posters[j]):choose(j)
  const obs=new ResizeObserver(place);obs.observe(shelf)
  const stop=swipe(shelf,actions.postStep,x=>{grab=clamp(x/cards[0].offsetWidth,-.72,.72);shelf.classList.toggle('held',!!x);place()})
  place()
  return ()=>{obs.disconnect();stop()}
 }
 function atlas(){
  const main=$('.fvt-content')
  if(!main)return
  const scene=window.FVTown.init(main,FVscena.city)
  function change(n){
   FVscena.city=wrap(n,places.length)
   $('.fvt-spot').innerHTML=fvCitySpot()
   $$('button.fvt-pin').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===FVscena.city)))
   $('[data-town-count]').textContent=id2(FVscena.city+1)
   if(window.FVApp)FVApp.markCity(FVscena.city)
   else if(location.hash.startsWith('#citta/'))history.replaceState(null,'','#citta/'+FVscena.city)
   scene.place(FVscena.city)
  }
  actions.pin3d=k=>change(Number(k))
  actions.pinStep=k=>change(FVscena.city+Number(k))
  actions.townZoom=k=>scene.zoom(Number(k))
  return Object.assign(()=>scene.dispose(),{poke:scene.wake})
 }
 function attach(i){
  if(i>=0){release=swipe($('.fv-shot'),n=>actions.fvPhoto(n))}
  else release=[Metallo.mount,nocturne,atlas,receipt,archive][Number(root.dataset.style)-17]?.()
  return ()=>{if(typeof release==='function')release();release=null}
 }
 return {attach,quiet:x=>release?.poke?.()}
})()

