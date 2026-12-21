

'use strict'
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)]
const I=name=>SEGNI[name]||'',C=PROGETTO
const root=document.documentElement
const pad=i=>String(i).padStart(2,'0')
const themes=C.slice(17,22)
const intro=['Gira la tessera e cambia il metallo. Ritrovi la finitura che scegli quando mostri la card alla cassa.','Passa dal pranzo al concerto con un gesto. La foto e l’offerta cambiano insieme all’ora.','Ruota Bologna, scegli un’insegna e segui il percorso a piedi dal campus.','Sposta il cursore del budget. Sullo scontrino vedi cosa puoi permetterti, fino all’ultimo euro.','Sfoglia i manifesti in profondità. Apri quello al centro per trovare prezzo e orari.']
const tasks=[
 ['catalogo','sliders-horizontal','Filtra gli sconti','Martedì alle 13, con 8 € a disposizione.'],
 ['locale/0','calendar-plus','Pianifica una visita','Scegli un orario valido e organizza la giornata.'],
 ['area','cardholder','Mostra la card','Prova la cassa e rivedi il risparmio.'],
 ['accesso','user-switch','Cambia profilo','Prova un primo accesso o una tessera scaduta.'],
 ['promoter','ticket','Crea un codice','Attivalo come studente e controlla la classifica.'],
 ['locale-partner','storefront','Gestisci un locale','Modifica la proposta e controlla la scheda.']
]
let cur=17,view='home',venue=0,running=null,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches,device=matchMedia('(max-width:680px)').matches?'phone':'desk',sub=''
try{quiet=quiet||JSON.parse(localStorage.getItem('galleria-fvegos-fermo')||'false')}catch{}
all('[data-ic]').forEach(s=>s.innerHTML=I(s.dataset.ic))
const command=(action,body,label='',pressed=null,cl='')=>`<button type="button" class="${cl}" data-action="${action}" ${label?`aria-label="${label}" title="${label}"`:''} ${pressed===null?'':`aria-pressed="${pressed}"`}>${body}</button>`
const suffix=()=>view==='locale'?'/locale/'+venue:''
const stateHash=()=>'/'+cur+suffix()
const target=()=>sub|| (view==='locale'?'locale/'+venue:'home')
const fileURL=()=>C[cur].file+'#'+target()
function setHash(){const h='#variante'+stateHash();if(location.hash!==h)history.replaceState(null,'',h)}
function updateInfo(){
 const d=C[cur]
 root.style.setProperty('--ac',d.accent)
 document.title='Fvegos · Carbonio / '+d.name
 $('#intro').innerHTML=`<h1>${d.name}<sup>${cur}</sup></h1><p>${intro[cur-17]}</p>`
 $('#arrows').innerHTML=command('prev',I('arrow-left'),'Direzione precedente')+`<span><b>0${cur-16}</b> / 05</span>`+command('next',I('arrow-right'),'Direzione successiva')
 $('#flowTitle').textContent=d.name
 $('#links').innerHTML=tasks.map(([path,ic,n,t])=>`<a href="${d.file}#${path}">${I(ic)}<div><b>${n}</b><small>${t}</small></div>${I('arrow-up-right')}</a>`).join('')
 $('#reel').innerHTML=themes.map((o,k)=>command('show:'+o.id,`<div class="tiny"><img width="1440" height="900" src="risorse/anteprime/${o.id}-home.webp" alt=""></div><div class="tiny-title"><span>${o.id}</span>${o.name}<i></i></div>`,'Prova '+o.name,o.id===cur,'film')).join('')
 updateTools()
}
function updateTools(){
 let d=C[cur]
 $('#duo').href=`index.html#confronta/0/${cur}`+suffix()
 $('#actions').innerHTML=`<a href="${fileURL()}" class="primary">Apri ${d.name}${I('arrow-up-right')}</a><a href="index.html#confronta/3/${cur}${suffix()}" class="compare">${I('columns')} Confronta con 03</a>`
 $('#tools').innerHTML=`<div class="screen-type">${command('home','Home','Mostra la home',!sub&&view==='home')}${command('locale','Locale','Mostra un locale',!sub&&view==='locale')}</div>
 ${!sub&&view==='locale'?`<select aria-label="Scegli il locale">${LUOGHI.map((v,k)=>`<option value="${k}" ${k===venue?'selected':''}>${v.n}</option>`).join('')}</select>`:''}
 <div class="side"><div class="devices">${command('desk',I('desktop'),'Computer',device==='desk')}${command('phone',I('device-mobile'),'Telefono',device==='phone')}</div>
 ${command('pause',I(quiet?'play':'pause'),quiet?'Riproduci animazioni':'Ferma animazioni',null,'motion')}
 <a class="open" href="${fileURL()}" aria-label="Apri il sito a grandezza naturale" title="Apri il sito">${I('arrows-out')}</a></div>`
}
function fit(){
 const box=$('#box'),live=$('#live')
 const wa=box.clientWidth,ha=box.clientHeight
 const desk=device==='desk'
 let w=desk?1440:390,h=desk?900:844
 const sc=Math.min(wa/w,ha/h,desk?1.27:1.04)
 const actualWidth=desk&&wa>h*sc*1.6?Math.min(1710,Math.floor(wa/sc)):w
 live.style.width=actualWidth+'px';live.style.height=h+'px';live.style.transform=`translate(-50%,-50%) scale(${sc})`
 box.classList.toggle('phone',!desk)
 $('#show').classList.toggle('phone-mode',!desk)
}
function dispatch(data){running?.contentWindow?.postMessage(data,'*')}
function start(initial=false){
 const id=cur
 if(running)running.remove()
 const frame=running=document.createElement('iframe')
 frame.title='Fvegos '+C[id].name+' · sito interattivo'
 frame.setAttribute('allow','fullscreen')
 frame.addEventListener('load',()=>{if(frame===running){dispatch({type:'fv-motion',quiet});fit()}})
 frame.src=fileURL()
 $('#live').replaceChildren(frame);fit()
 if(!initial&&!quiet)$('#box').animate([{opacity:.32},{opacity:1}],{duration:480,easing:'ease-out'})
}
function pick(next,init=false){
 if(!themes.find(t=>t.id===next))next=17
 cur=next;sub='';venue=C[cur].primary
 if(init){
  let [,n,s,k]=location.hash.slice(1).split('/')
  if(+n===cur&&s==='locale'){view='locale';venue=LUOGHI[+k]?+k:venue}
 }
 updateInfo();setHash();start(init)
}
function jump(viewTo,v=venue){
 sub='';view=viewTo;venue=v;setHash();updateTools()
 dispatch({type:'fv-go',page:view,venue})
}
function move(step){pick(17+((cur-17+step+5)%5))}
function display(action){
 switch(action){
  case 'phone':case 'desk':device=action;updateTools();fit();break
  case 'home':case 'locale':jump(action);break
  case 'pause':quiet=!quiet;try{localStorage.setItem('galleria-fvegos-fermo',String(quiet))}catch{};root.classList.toggle('quiet',quiet);dispatch({type:'fv-motion',quiet});updateTools();break
  case 'next':move(1);break
  case 'prev':move(-1);break
  default:if(action.startsWith('show:'))pick(Number(action.split(':')[1]))
 }
}
window.addEventListener('message',e=>{
 if(e.source!==running?.contentWindow||!e.data||typeof e.data!=='object')return
 if(e.data.type==='fv-page'&&e.data.id===cur){
  sub='';view=e.data.page==='locale'?'locale':'home'
  if(view==='locale'&&LUOGHI[+e.data.venue])venue=+e.data.venue
  updateTools();setHash()
 }
 if(e.data.type==='fv-extra'&&e.data.id===cur&&/^[a-z-]+(?:\/[0-7])?$/.test(e.data.route)){
  sub=e.data.route;updateTools()
 }
 if(e.data.type==='fv-grid')location.href='index.html#carbonio'
})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return
 const act=b.dataset.action,keyboard=e.detail===0
 display(act)
 if(keyboard)$(`[data-action="${act}"]`)?.focus({preventScroll:true})
 if(act.startsWith('show:')&&innerWidth<700)$('#show').scrollIntoView({behavior:quiet?'instant':'smooth'})
})
document.addEventListener('change',e=>{if(e.target.matches('#tools select'))jump('locale',+e.target.value)})
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('select,input'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);$('[data-action="show:'+cur+'"]')?.focus({preventScroll:true})}
})
const fromHash=()=>{const [,n]=location.hash.slice(1).split('/');pick(+n,true)}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#variante/'))fromHash()})
window.addEventListener('resize',fit)
if(window.ResizeObserver)new ResizeObserver(fit).observe($('#box'))
root.classList.toggle('quiet',quiet)
const initialSection=['#prima','#percorsi','#show'].includes(location.hash)?location.hash:''
fromHash()
if(initialSection)window.addEventListener('load',async()=>{
 await document.fonts.ready
 history.replaceState(null,'',initialSection)
 $(initialSection)?.scrollIntoView({behavior:'instant'})
},{once:true})



;(()=>{
 const group=$('#primi')
 if(!group)return
 function show(first){
  const venue=first==='locale'
  const ids=[0,3,16,22]
  const labels=['Sito storico','Carbonio','Pausa','Sito completo']
  const codes=['00','03','16','FV']
  const detail=['Lo sconto del 20% appare a 785 px.','Il prezzo di 8 € si legge a 547 px.','Il prezzo di 8 € si legge a 497 px.','Il prezzo di 8 € si legge a 473 px.']
  const home=['Cerca un locale dalla lente.','Parti dalla tessera sul fondo nero.','Scegli giorno, orario e budget.','Cambia la finitura e gira la card.']
  const hint=venue?detail:home
  all('[data-prima]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.prima===first)))
  group.innerHTML=ids.map((n,k)=>{
   const file=n===22?'Fvegos.html':C[n].file
   const dest=n===0?venue?'#/it/1/forno_lento':'#/it/home':venue?'#locale/0':'#home'
   return `<a class="primo-card" href="${file+dest}" aria-label="Apri ${venue?'Forno Lento':'la home'} · ${labels[k]}"><div><h3>${labels[k]}</h3>${I('arrow-up-right')}</div><img loading="lazy" src="risorse/anteprime/prima-${codes[k]}-${first}.webp" width="390" height="844" alt=""><p>${hint[k]}</p></a>`
  }).join('')
  $('#primo-esito').textContent=venue?'L’orario della pizza si legge a 1.000 px nel sito storico e a 699 px nel sito completo. Le distanze partono dal bordo superiore della pagina.':'Tocca un’anteprima per provare la home. Nel sito completo trovi anche la mappa 3D e il budget.'
  $('#primo-coppia').href='index.html#confronta/0/22'+(venue?'/locale/0':'')
  $('#primo-file').href=venue?'Tavola-Prima-e-dopo.jpg':'Tavola-Home.jpg'
  if(!quiet)group.animate([{opacity:.48,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'})
 }
 all('[data-prima]').forEach(el=>el.addEventListener('click',()=>show(el.dataset.prima)))
 show('locale')
})()

