'use strict'
const FVPortal=window.FVPortal=(()=>{


 const {header,logo,symbol,linkTo:L,bottom,browser,orario:hm,norm,amount,select,checkDays,checkHours,unknown,hAt,meets,next,tile}=FVsite
 const fresh=num>=17,validPlace=x=>Number.isInteger(x)&&x>=0&&x<V.length,validDay=x=>Number.isInteger(x)&&x>=0&&x<=6,validHour=x=>Number.isFinite(x)&&x>=7&&x<=23.5&&x*2===Math.round(x*2)
 const sKey='prove2',overKey='offerta2',base=V.map(v=>({...v,days:v.days.slice(),photos:v.photos.slice()}))
 const pad=id2, team=['Campus Nord','Rete Studenti','Fuori Aula'],schools=['Università','Scuola superiore'],cards=['CAMPUS26','SCUOLA26']
 const ticketTypes=['Orario diverso','Prezzo da aggiornare','Locale chiuso','Card non riconosciuta','Problema di accessibilità']
 const stateKeys=['attiva','ospite','scaduta'], prices=[0,5,10,15,20,25,30,35,40,45,50]
 const finiteCents=k=>Number.isInteger(k)&&k>=0&&k<=99999, stamp=k=>Number.isSafeInteger(k)&&k>0&&k<8e15
 const arr=(x,valid,max)=>Array.isArray(x)?x.filter(t=>t&&valid(t)).slice(0,max):[]
 const validateVisit=v=>validPlace(v.id)&&validDay(v.day)&&validHour(v.hr)
 const toDate=(date,opts={})=>new Date(date).toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric',...opts})
 const labs=['Studente','Convenzionato','Promoter']
 function loadData(){
   const s=storeGet(sKey,{})||{}
   const badge=stateKeys.includes(s.badge)?s.badge:'attiva'
   return {
    badge,kind:s.kind===1?1:0,club:[0,1,2].includes(s.club)?s.club:0,
    start:stamp(s.start)?s.start:Date.now(),until:stamp(s.until)?s.until:Date.now()+365*864e5,
    log:arr(s.log,v=>validateVisit(v)&&stamp(v.when)&&finiteCents(v.paid)&&finiteCents(v.saved),120).map(v=>({id:v.id,day:v.day,hr:v.hr,when:v.when,paid:v.paid,saved:v.saved})),
    trips:arr(s.trips,validateVisit,40).map(({id,day,hr})=>({id,day,hr})),
    reports:arr(s.reports,r=>validPlace(r.id)&&ticketTypes.includes(r.what)&&stamp(r.when),20),
    renewals:arr(s.renewals,r=>stamp(r.when)&&stamp(r.until)&&[0,1].includes(r.kind)&&[0,1,2].includes(r.club),24),
    codes:arr(s.codes,r=>Number.isSafeInteger(r.id)&&r.id>0&&r.id<100000&&[0,1,2].includes(r.club)&&[0,1].includes(r.kind)&&typeof r.used==='boolean',24)
   }
 }
 let state=loadData()
 function persist(){
  state.log=state.log.slice(0,120);state.trips=state.trips.slice(0,40)
  state.reports=state.reports.slice(0,20);state.renewals=state.renewals.slice(0,24)
  try{localStorage.setItem('fv-demo-'+sKey,JSON.stringify(state));return true}
  catch{return false}
 }
 const active=()=>state.badge==='attiva'&&state.until>Date.now()
 const labelState=()=>active()?'Attiva':state.badge==='ospite'?'Da attivare':'Scaduta'
 const labelClass=()=>active()?'fx-valid':'fx-warn'
 const codeName=r=>`FV${r.kind?'S':'U'}${r.club+1}${String(r.id).padStart(3,'0')}`
 let reg={kind:state.kind,found:null,mode:'inizio'},mapChoice=0,mapFilter='Tutti',merchant=0,member=state.club,stage=0
 const routes={
  catalogo:'Tutti i locali',mappa:'Mappa dei locali',area:'Area personale',salvati:'Locali salvati',
  itinerario:'La mia giornata',storico:'Le mie visite',abbonamento:'Attivazione e rinnovo',rinnovi:'Storico abbonamenti',profilo:'Il mio profilo',accesso:'Prova un profilo',
  'locale-partner':'Area convenzionati','modifica':'Modifica offerta',verifica:'Prova in cassa',promoter:'Area promoter',classifica:'Top partner',
  guida:'Come funziona',aiuto:'Assistenza','chi-siamo':'Chi siamo',regolamento:'Regolamento della prova',privacy:'Privacy della demo',cookie:'Memoria nel browser',segnala:'Segnala un problema',card:'La mia card',recupero:'Recupero accesso'
 }
 const icon=(name)=>I(name)
 const cta=(route,label,ico='arrow-right',cl='fx-action')=>L(route,label+(ico?I(ico):''),cl)
 const backHome=()=>L('home',I('arrow-left')+'Home','fx-back')
 const note=t=>`<div class="fx-notice">${I('info')}<p>${t}</p></div>`
 const flag=(text,icon='seal-check',cl='')=>`<span class="fx-pill ${cl}">${I(icon)} ${text}</span>`
 const mono=t=>`<span class="fx-label">${t}</span>`
 const grid=(a,b)=>`<div class="fx-columns"><div class="fx-stack">${a}</div><div class="fx-stack">${b}</div></div>`
 const pane=(title,body,cls='')=>`<section class="fx-section ${cls}">${title?`<h2>${title}</h2>`:''}${body}</section>`
 const butt=(a,t,ico='',cls='fx-action')=>btn(a,(ico?I(ico):'')+t,cls)
 const linkItem=(path,ic,note,txt='')=>L(path,`${I(ic)}<div><b>${note}</b>${txt?`<small>${txt}</small>`:''}</div>${I('caret-right')}`,'fx-item')
 const venueRow=(i,str,side='',sub='')=>`<div class="fx-line">${link(i,pic(V[i].photos[0],'','',true)+`<div><b>${V[i].n}</b><small>${str}</small>${sub?`<small>${sub}</small>`:''}</div>`,'fx-row-main')}${side}</div>`
 const btnRow=(...els)=>`<div class="fx-acts">${els.join('')}</div>`
 const selectPlaces=(name,id,choices=places)=>select(name,'Locale',choices.map(i=>[i,V[i].n]),id)
 const route=()=>{
  const [name,extra,more]=location.hash.slice(1).split('/')
  if(!Object.hasOwn(routes,name))return null
  return {name,title:routes[name],i:validPlace(+extra)?+extra:null,tag:more}
 }
 function go(path){
  closeBox()
  if(location.hash==='#'+path){mount();return}
  location.hash=path
 }
 function view(path){
  closeBox();const old=location.hash
  if(old==='#'+path)mount();else {history.replaceState(null,'','#'+path);mount()}
 }
 function update(focus,keep=false){
  const y=scrollY
  const p=route()
  if(!p)return
  const main=$('.fx-body');if(!main)return
  main.innerHTML=contents(p)
  drawSaved();runMotion()
  if(keep)window.scrollTo({top:y,behavior:'instant'})
  else window.scrollTo({top:0,behavior:'instant'})
  if(focus)$(focus)?.focus({preventScroll:true})
 }
 function status(t){const el=$('[data-feedback]');if(el){el.textContent=t;el.hidden=false}else showToast(t)}
 const feedback='<div role="status" data-feedback class="fx-feedback" hidden></div>'
 function foot(isPlace){
  if(fresh)return bottom()
  const a=isPlace?`<div class="fx-extra-buttons">${butt('fvPlan:'+pageIndex,'Organizza la visita','calendar-plus','fx-hollow')}${butt('fvShare:'+pageIndex,'Condividi','share-network','fx-hollow')}</div>`:''
  return `<section class="fx-shortcuts" aria-label="Altre funzioni">${a}<div class="fx-shortlinks">${L('catalogo',I('sliders-horizontal')+'Tutti i filtri')}${L('mappa',I('map-trifold')+'Mappa')}${L('itinerario',I('calendar')+'La mia giornata')}${L('area',I('user-circle')+'Area personale')}${btn('menu',I('list')+'Menu')}</div></section>`+footer()
 }
 function output(p){
  prepare(p)
  const generic=fresh?header():`<header class="fx-head">${mark()}<div>${search()}${navCard()}${circle('menu','list','Menu')}</div></header>`
  const info=['mappa','catalogo'].includes(p.name)
  const category=['locale-partner','modifica','verifica'].includes(p.name)?'Convenzionati':['promoter','classifica'].includes(p.name)?'Promoter':['privacy','regolamento','cookie','aiuto','chi-siamo','guida','segnala'].includes(p.name)?'Informazioni':'Studenti'
  return `<div class="fx-screen">${generic}<main class="fx-main"><div class="fx-crumb">${backHome()}<span>/</span>${L(info?'catalogo':category==='Studenti'?'area':category==='Promoter'?'promoter':category==='Convenzionati'?'locale-partner':'guida',info?'Scopri':category==='Studenti'?'La mia area':category,'fx-back')}<span class="fx-proof">PROVA LOCALE</span></div>
  ${p.name==='catalogo'?'':`<h1>${p.title}</h1>`}<div class="fx-body">${contents(p)}</div></main>${bottom()}</div>`
 }
 const walletPaint=()=>{
  const fin=Number(storeGet('metallo',0))
  const k=[0,1,2].includes(fin)?fin:0
  return `<div class="fx-card fx-m${k}"><div>${logo()}${I('graduation-cap')}</div><div class="fx-card-wm">${symbol()}</div><div><div class="fx-card-txt"><small>CARD STUDENTI</small><b>FACSIMILE</b></div><small>BOLOGNA</small></div></div>`
 }
 function balance(){
  return state.log.reduce((s,v)=>s+v.saved,0)/100
 }
 const stamps=(i,h)=>`<small>${days[i]} · ${hm(h)}</small>`
 function recentList(log,change=false){
  return log.map(v=>venueRow(v.id,`${days[v.day]} · ${hm(v.hr)} · ${toDate(v.when,{year:undefined})}`,`<div class="fx-values"><b>${eur(v.paid/100)}</b><small>−${eur(v.saved/100)}</small>${change?btn('fxRevoke:'+v.when,'Annulla prova','fx-txt','Annulla prova di '+V[v.id].n):''}</div>`)).join('')
 }
 function empty(title,t,c){return `<div class="fx-empty"><h3>${title}</h3><p>${t}</p>${c}</div>`}
 function account(){
  return grid(
  pane('',`${walletPaint()}<div class="fx-line fx-identity"><div><b>${schools[state.kind]}</b><small>${active()?'Fino al '+toDate(state.until):'Bologna'}</small></div>${flag(labelState(),'cardholder',labelClass())}</div>
   ${btnRow(butt('pass','Mostra la card','cardholder'),cta('abbonamento',active()?'Prova il rinnovo':'Attiva la card','arrow-right','fx-hollow'))}`)+
  pane('Il tuo risparmio',`<div class="fx-metric">${eur(balance())}<small>${state.log.length} ${state.log.length===1?'visita simulata':'visite simulate'}</small></div>${state.log.length?recentList(state.log.slice(0,3)): '<p>Scegli un locale e prova a usare lo sconto alla cassa. Il risparmio della simulazione comparirà qui.</p>'}${btnRow(cta(state.log.length?'storico':'catalogo',state.log.length?'Vedi le visite':'Scegli un locale','arrow-right','fx-hollow'))}`),
  pane('I tuoi posti',linkItem('salvati','heart','Salvati',saved.size+' locali')+linkItem('itinerario','calendar','La mia giornata',state.trips.length+' visite in programma')+linkItem('mappa','map-trifold','Mappa dei locali')+linkItem('storico','clock','Visite e risparmi'))+
  pane('Il tuo profilo',linkItem('profilo','user-circle','Dati di esempio e preferenze')+linkItem('rinnovi','receipt','Storico abbonamenti')+linkItem('accesso','user-switch','Cambia profilo di prova')+linkItem('aiuto','lifebuoy','Assistenza'))+
  pane('Altri ruoli',linkItem('locale-partner','storefront','Area convenzionati','Prova la cassa e modifica un’offerta')+linkItem('promoter','users-three','Area promoter','Crea un codice dimostrativo'))
  )
 }
 function showWallet(i){
  if(i==null||i==='')i=pageIndex
  i=Number(i)
  const v=V[i],d=v?chosenDay(i):1,h=v?timeAt(i):0,u=v&&unknown(i)
  const valid=!!v&&!u&&meets(i,d,h)&&(ui.validAt?ui.validAt(i,d):true)
  const verdict=!v?'':!v.days.includes(d)?'Sconto non previsto':u?'Orario da confermare':!valid?'Sconto non previsto':'Sconto previsto'
  const detail=v?`<div class="pass-deal fx-pass"><div class="line"><h3>${v.n}</h3>${pricePair(i)}</div><p>${v.offer} · ${hours(i)}</p>
  <div class="pass-status ${valid?'':'pass-out'}">${I(valid?'check-circle':'clock')}${days[d]} ${u?'':'· '+hm(h)} · ${verdict}</div><p>${v.rule}</p></div>`:`<div class="fx-wallettext"><b>${active()?'Card di prova attiva':'Prova l’attivazione'}</b><p>Scegli un locale per vedere lo sconto applicabile e provare la cassa.</p></div>`
  const action=!active()?cta('abbonamento','Attiva la card demo'):valid?butt('fxCheckout:'+i,'Prova alla cassa','receipt'):v?butt('close','Torna alla scheda'):cta('catalogo','Scegli un locale')
  box('La mia card',`${walletPaint()}${detail}<div class="fx-walletacts">${action}${cta('area','Area personale','user-circle','fx-hollow')}</div><p class="fx-fine">Questa è una simulazione. La card di prova non dà diritto a sconti.</p>`,'wallet fx-dialog')
 }
 function timeAt(i){
  if(fresh)return hAt(i)
  const chosen=ui.visitAt?.(),m=/^(\d\d):(\d\d)/.exec(chosen||'')
  return m?Number(m[1])+Number(m[2])/60:num===16?V[i].start:hAt(i)
 }
 function cash(i,d,h){
  if(!validPlace(i)||!validDay(d)||!validHour(h))return
  const v=V[i],valid=meets(i,d,h)&&!unknown(i)&&active()
  const reason=!active()?'Card da attivare':unknown(i)?'Importo o orario da confermare':!valid?'Fuori dai giorni o dagli orari previsti':'Offerta prevista'
  const prev=state.log.find(row=>row.id===i&&row.day===d&&row.hr===h)
  const summary=valid?`<div class="fx-bill"><div><span>${v.product}</span><b>${eur(v.price)}</b></div><div><span>${v.offer}</span><b>−${less(i)}</b></div><div><span>Totale di prova</span><strong>${money(i)}</strong></div></div>`:''
  box('Prova alla cassa',`<div class="fx-wallettext"><h3>${v.n}</h3><p>${days[d]} · ${hm(h)} · ${hours(i)}</p>${flag(reason,valid?'check-circle':'clock',valid?'fx-valid':'fx-warn')}${summary}<p>${v.rule}</p></div>
  ${valid&&!prev?butt('fxRecord:'+i+':'+(d*100+h*2),'Registra la prova','check'):prev?`<p>Questa visita è già nello storico.</p>${cta('storico','Vedi le visite')}`:!active()?cta('abbonamento','Prova l’attivazione'):btn('close','Cambia selezione','fx-action')}
  <p class="fx-fine">Solo in questo browser. Importo addebitato 0 €.</p>`,'fx-dialog')
 }
 Object.assign(actions,{
  pass:showWallet,
  fxCheckout:n=>cash(+n,chosenDay(+n),timeAt(+n)),
  fxRecord:(n,code)=>{
   const i=+n,d=Math.floor(Number(code)/100),h=(Number(code)%100)/2
   if(!validPlace(i)||!validDay(d)||!validHour(h)||unknown(i)||!active()||!meets(i,d,h))return cash(i,d,h)
   if(state.log.some(row=>row.id===i&&row.day===d&&row.hr===h))return cash(i,d,h)
   const v=V[i],result={id:i,day:d,hr:h,when:Date.now(),paid:Math.round(price(i)*100),saved:Math.round((v.price-price(i))*100)}
   state.log.unshift(result);const ok=persist()
   if(route())update('',true)
   box('Prova registrata',`<div class="fx-success">${I('check-circle')}<p>Con ${v.n} risparmi</p><strong>${less(i)}</strong><small>${days[d]} · ${hm(h)} · Totale ${money(i)}</small></div>${btnRow(cta('storico','Vedi le visite'),butt('close','Chiudi','','fx-hollow'))}<p class="fx-fine">${ok?'Salvata in questo browser.':'Valida per questa sessione.'} Pagamento simulato.</p>`,'fx-dialog')
  },
  fxRevoke:k=>{
   const entry=state.log.find(v=>v.when===+k);if(!entry)return
   box('Annullare la prova?',`<p>La simulazione di ${V[entry.id].n} uscirà dallo storico e il risparmio di ${eur(entry.saved/100)} verrà sottratto dal totale.</p>${btnRow(butt('fxUndo:'+k,'Annulla prova'),butt('close','Mantieni','','fx-hollow'))}`,'fx-dialog')},
  fxUndo:k=>{
   state.log=state.log.filter(v=>v.when!==+k);persist();closeBox();update();showToast('Prova annullata')
  }
 })



 const pick=(name,root=document)=>$(`[name="${name}"]`,root)
 const val=(name,fallback=-1,root=document)=>pick(name,root)?+pick(name,root).value:fallback
 const visitFields=(id,day,hour)=>`<div class="fx-fields fx-pair">${select('fx-day','Giorno',checkDays.slice(1),day)}${select('fx-hour','Orario',checkHours.slice(1),hour)}</div>`
 const visitAt=(i,d,h)=>`${V[i].n} · ${days[d]} alle ${hm(h)}`
 const onDay=(i,d)=>V[i].days.includes(d)?d:next(i,d)
 const readTrip=()=>({id:+$('[data-visit]').dataset.visit,day:val('fx-day'),hr:val('fx-hour')})
 const findTrip=(i,d,h)=>state.trips.findIndex(k=>k.id===i&&k.day===d&&k.hr===h)
 const niceSlot=(i,d,h)=>!unknown(i)&&meets(i,d,h)
 function retime(i,d,h){
  if(!validPlace(i)||!validDay(d)||!validHour(h))return
  FVsite.choose(i,d,h)
  if(num===14){weekday=d;hour=h}
  if(num===16){day16=d;at16=h}
 }
 function checkTrip(){
  const v=$('[data-visit]')
  if(!v)return
  const {id:i,day:d,hr:h}=readTrip()
  const valid=niceSlot(i,d,h),exists=findTrip(i,d,h)!==-1
  const checked=valid?flag('Sconto previsto','check-circle','fx-valid'):flag('Fuori fascia','clock','fx-warn')
  const txt=valid?`${money(i)} con la card. Risparmi ${less(i)}.`:`L’offerta vale ${hours(i)}.`
  v.innerHTML=`${checked}<p>${txt}</p>`+(exists&&valid?`${cta('itinerario','Visita già in programma')}`:valid?butt('fxAgenda','Aggiungi alla giornata','calendar-plus'):butt('fxSoon',`${days[onDay(i,d)]} alle ${hm(V[i].start)}`,'arrow-right','fx-hollow'))
 }
 function plan(id){
  const i=+id,v=V[i];if(!v)return
  if(unknown(i))return box('Orario da confermare',`<p>${v.n} conferma disponibilità e prezzo al banco. Puoi salvare il locale per ritrovarlo prima di uscire.</p>${saved.has(i)?cta('salvati','Apri i salvati'):butt('fxSavePlan:'+i,'Salva '+v.n,'heart')}`,'fx-dialog')
  let day=chosenDay(i),hour=timeAt(i)
  if(!validHour(hour))hour=v.start
  box('Organizza la visita',`${venueRow(i,v.offer,pricePair(i),hours(i))}${visitFields(i,day,hour)}<div class="fx-plan-state" data-visit="${i}" aria-live="polite"></div><p class="fx-fine">Promemoria nel browser. Nessuna prenotazione presso il locale.</p>`,'fx-dialog')
  checkTrip()
 }
 const bySlot=t=>allDays.indexOf(t.day)*48+t.hr*2
 function itinerary(){
  const sorted=state.trips.map((v,k)=>({...v,k})).sort((a,b)=>bySlot(a)-bySlot(b))
  if(!sorted.length)return pane('',empty('Scegli la tua prima tappa','Apri un locale e usa “Organizza la visita” per scegliere giorno e ora.',btnRow(cta('catalogo','Trova un locale'),cta('mappa','Esplora la mappa','map-trifold','fx-hollow'))))
  const valid=sorted.filter(t=>niceSlot(t.id,t.day,t.hr))
  const sections=allDays.map(d=>{
   const slots=sorted.filter(t=>t.day===d)
   if(!slots.length)return ''
   return pane(days[d],slots.map(t=>{
    const i=t.id,cont=niceSlot(i,t.day,t.hr),atOdds=slots.some(v=>v.k!==t.k&&v.hr===t.hr)
    return `<article class="fx-stop"><h3>${hm(t.hr)} ${atOdds?flag('Stessa ora di un’altra tappa','clock','fx-warn'):''}</h3>
      ${venueRow(i,V[i].area,cont?pricePair(i):flag('Da rivedere','clock','fx-warn'),hours(i))}
      <div class="fx-acts">${butt('fxOpenPlan:'+t.k,cont?'Apri con questo orario':'Rivedi offerta','arrow-up-right','fx-hollow')}${butt('fxDrop:'+t.k,'Rimuovi','','fx-txt')}</div></article>`
   }).join(''))
  }).join('')
  const sum=f=>eur(valid.reduce((s,v)=>s+Math.round(f(v.id)*100),0)/100)
  return grid(sections,pane('Riepilogo settimanale',`<div class="fx-metric">${sum(price)}<small>con la card</small></div><p>Il risparmio previsto sulle ${valid.length} tappe in fascia è ${sum(i=>V[i].price-price(i))}.</p>${btnRow(cta('catalogo','Aggiungi una tappa'),cta('salvati','Salvati','heart','fx-hollow'))}`)+note('Ogni riga è un promemoria settimanale. Verifica le condizioni del locale prima di pagare.'))
 }
 function share(id){
  const i=Number(id),v=V[i];if(!v)return
  const msg=[v.n+' · Bologna',v.address+' · '+v.area,v.offer+(unknown(i)?' · Prezzo da verificare':' · '+money(i)+' con Fvegos'),hours(i),v.rule,'Fvegos · Offerta dimostrativa'].join('\n')
  box('Condividi il locale',`<p>Copia il riepilogo per un amico.</p><textarea class="fx-copy" readonly rows="6" aria-label="Riepilogo del locale">${esc(msg)}</textarea>${feedback}${btnRow(butt('fxCopy','Copia il testo','copy-simple'),butt('close','Chiudi','','fx-hollow'))}`,'fx-dialog')
 }
 async function copyFromBox(){
  const area=$('.fx-copy');if(!area)return
  try{await navigator.clipboard.writeText(area.value);if(area.isConnected)status('Testo copiato.')}
  catch{area.focus();area.select();status('Testo selezionato. Usa Copia dal menu o premi Ctrl+C.')}
 }
 function savedPage(){
  return saved.size?grid(pane('I tuoi preferiti',Array.from(saved,i=>venueRow(i,V[i].area+' · '+amount(i),heart(i),hours(i))).join('')),pane('Organizza una visita',`<p>Controlla quando vale lo sconto di ogni posto.</p>${Array.from(saved,i=>btn('fvPlan:'+i,I('calendar-plus')+V[i].n+I('caret-right'),'fx-pick')).join('')}${btnRow(cta('itinerario','La mia giornata'))}`)):pane('',empty('Salva i locali con il cuore','Li ritrovi qui per scegliere dove andare e organizzare una visita.',cta('catalogo','Esplora i locali')))
 }
 function savedPopup(){
  showSaved()
  $('.modal-body',modal).insertAdjacentHTML('beforeend',btnRow(cta('salvati','I miei preferiti','heart','fx-hollow'),cta('itinerario','La mia giornata','calendar','fx-hollow')))
 }
 function savePlace(k){
  if(!validPlace(+k))return
  const i=+k
  if(saved.has(i))saved.delete(i);else saved.add(i)
  storeSet('luoghi',[...saved])
  drawSaved()
  if(route()?.name==='salvati')update('',true)
  else if(FVsite.savedOnly?.())FVsite.refresh()
  if(modal.open)savedPopup()
  else showToast(saved.has(i)?V[i].n+' salvato':V[i].n+' rimosso dai salvati')
 }
 function menuWindow(){
  const items=[['catalogo','compass','Tutti i locali'],['mappa','map-trifold','Mappa'],['salvati','heart','Salvati · '+saved.size],['itinerario','calendar','La mia giornata'],['area','user-circle','Area personale'],['abbonamento','cardholder','Attivazione e rinnovo'],['locale-partner','storefront','Area convenzionati'],['promoter','users-three','Area promoter'],['guida','question','Come funziona'],['aiuto','lifebuoy','Assistenza']]
  box('Fvegos',`${window.FVApp?FVApp.menu():''}<nav class="mini-menu fx-menu">${btn('search',I('magnifying-glass')+'Cerca un locale')}${btn('pass',I('cardholder')+'Mostra la card')}${items.map(([t,ic,s])=>L(t,I(ic)+s)).join('')}<div>Animazioni ${motion()}</div></nav>`,'fx-dialog')
 }
 Object.assign(actions,{
  menu:menuWindow,save:savePlace,saved:savedPopup,fvPlan:plan,fvShare:share,fxCopy:copyFromBox,
  how(){
   showInfo()
   $('.detail-note',modal).textContent='Prova un codice di esempio e il pass. Tutti gli importi sono simulati.'
   $('.modal-body',modal).insertAdjacentHTML('beforeend',btnRow(cta('abbonamento','Attivazione','arrow-right','fx-hollow'),cta('guida','Guida','question','fx-hollow')))
  },
  city(k){
   showCity(k===undefined?NaN:+k)
   $('.modal-body',modal).insertAdjacentHTML('beforeend',btnRow(cta('mappa'+(validPlace(+k)?'/'+k:''),'Esplora la mappa','map-trifold','fx-hollow')))
  },
  fxSavePlan(k){closeBox();if(!saved.has(+k))savePlace(k)},
  fxSoon(){
   const {id,day}=readTrip()
   pick('fx-day').value=onDay(id,day);pick('fx-hour').value=V[id].start;checkTrip()
   $('[data-a="fxAgenda"]')?.focus()
  },
  fxAgenda(){
   const t=readTrip()
   if(!validateVisit(t)||!niceSlot(t.id,t.day,t.hr))return checkTrip()
   if(findTrip(t.id,t.day,t.hr)===-1){
    if(state.trips.length>=40)return status('Rimuovi una tappa dal programma per aggiungerne una nuova.')
    state.trips.push(t);persist()
   }
   if(route())update('',true)
   box('Visita in programma',`<div class="fx-success">${I('calendar-check')}<p>${visitAt(t.id,t.day,t.hr)}</p><strong>${money(t.id)}</strong><small>Spesa prevista con la card</small></div>${btnRow(cta('itinerario','La mia giornata'),butt('close','Continua','','fx-hollow'))}`,'fx-dialog')
  },
  fxOpenPlan(k){
   const t=state.trips[+k];if(!t)return
   if(pageIndex===t.id)closeBox()
   retime(t.id,t.day,t.hr);goPlace(t.id)
  },
  fxDrop(k){
   const t=state.trips[+k];if(!t)return
   state.trips.splice(+k,1);persist();update('',true);showToast('Tappa rimossa')
  }
 })



 const mapSpots=[[72,43],[39,53],[73,78],[35,14],[87,20],[13,59],[29,84],[54,29]]
 const track=['H635V344H720','H390V424','H630V625H730','H510V238H350V112','H630V222H870V160','H307V472H130','H463V616H290V672','V312H540V232']
 function mapPage(p){
  if(validPlace(p.i))mapChoice=p.i
  const i=mapChoice,v=V[i]
  if(mapFilter!=='Tutti'&&mapFilter!==v.cat)mapFilter='Tutti'
  const ids=places.filter(k=>mapFilter==='Tutti'||V[k].cat===mapFilter).sort((a,b)=>V[a].walk-V[b].walk)
  const width=1000,height=800
  const fields=[]
  for(let j=0;j<20;j++)for(let k=0;k<19;k++){
   let x=k*65-70,y=j*54-110,b=(k*11+j*7+1)%11<6,r=(Math.sin(j*3+k*137)+1)/2
   const color=r>.95?'#183d32':r<.4?'#283535':'#202c2e'
   fields.push(`<path fill="${color}" d="M${x} ${y}${b?'h57v22H'+x+'zM'+x+' '+(y+28)+'h57v18z':'h38v44H'+x+'zM'+(x+44)+' '+y+'h13v44z'}"/>`)
  }
  const lines=`<svg aria-hidden="true" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
   <g transform="rotate(-16 500 400)">${fields.join('')}</g>
   <g stroke="#101c1f" fill="none" stroke-width="23" stroke-linejoin="round"><path d="M-25 225L354 130 631 550 895 660 1050 555M20 585L480 510 760 340 940 -40M324 804L443 624 835 546 1040 550"/><ellipse cx="516" cy="394" rx="395" ry="325" transform="rotate(-12 516 394)"/></g>
   <g stroke="#122024" stroke-width="17" stroke-linejoin="round" fill="none">${track.map(r=>`<path d="M568 468${r}"/>`).join('')}</g>
   <path d="M568 468${track[i]}" stroke="#acf9d4" pathLength="1" class="fx-walk" stroke-linejoin="round" fill="none" stroke-width="6"/><circle cx="568" cy="468" r="13" fill="#adefcd" stroke="#1b433d" stroke-width="5"/></svg>`
  return `<div class="fx-map-filters">${categories.map(n=>btn('fxDistrict:'+n,n,'','',`aria-pressed="${mapFilter===n}"`)).join('')}</div>
  <div class="fx-district">
  <div class="fx-map">${lines}<span class="fx-pinorigin">Campus</span><span class="fx-north">${I('navigation-arrow')} N</span><span class="fx-maptag">Bologna · Schema illustrativo</span>
  ${ids.map(k=>btn('fxPoint:'+k,I(glyphs[k]),'fx-pin',V[k].n+' · '+duration(k),`style="left:${mapSpots[k][0]}%;top:${mapSpots[k][1]}%" aria-pressed="${i===k}" title="${V[k].n}"`)).join('')}</div>
  <div>${pane('',`<div class="fx-mapselect" role="status">${selectPlaces('fx-mapchoice',i,ids)}</div><div class="fx-mappic">${link(i,pic(v.photos[0],'',v.n))}${heart(i)}</div><div class="fx-line"><h2>${v.n}</h2>${pricePair(i)}</div><p>${v.address} · ${v.area}<br>${v.offer} · ${hours(i)}</p>
  ${flag(duration(i)+' dal campus','person-simple-walk')}${btnRow(link(i,'Vedi il locale'+I('arrow-right'),'fx-action'),butt('fvPlan:'+i,'Organizza','calendar-plus','fx-hollow'))}`)}</div></div>
  <div class="fx-acts">${cta('catalogo','Vedi elenco','list','fx-hollow')}${num===19?L('home','Torna alla città 3D'+I('cube'),'fx-hollow'):`<a class="fx-hollow" href="19-Atlante.html#citta/${i}" target="_top">Apri Atlante 3D ${I('cube')}</a>`}</div>`
 }
 const point=(k,focus)=>{
  if(!validPlace(+k))return
  mapChoice=+k;if(num===19)FVscena.city=mapChoice
  history.replaceState(null,'','#mappa/'+mapChoice)
  update(focus||`[data-a="fxPoint:${k}"]`,true)
 }
 Object.assign(actions,{
  fxPoint:k=>point(k),
  fxDistrict:k=>{if(categories.includes(k)){mapFilter=k;point(k==='Tutti'?mapChoice:places.find(i=>V[i].cat===k),`[data-a="fxDistrict:${k}"]`)}}
 })
 function historyView(){
  return grid(pane('Risparmio registrato',`<div class="fx-metric">${eur(balance())}<small>${state.log.length} prove in cassa</small></div>`+(state.log.length?recentList(state.log,true):empty('La prima visita','Scegli una fascia valida e premi “Prova alla cassa” sulla card.',cta('catalogo','Trova un locale')))),pane('Il tuo account',linkItem('area','user-circle','Area personale')+linkItem('itinerario','calendar','Visite programmate')+linkItem('segnala','flag','Segnala un problema'))+note('Lo storico conta una prova per locale, giorno della settimana e orario. Puoi annullarla e riprovare.'))
 }
 function renewals(){
  return grid(pane('La tua card',`${walletPaint()}<div class="fx-line">${flag(labelState(),'cardholder',labelClass())}<b>${schools[state.kind]}</b></div>${btnRow(cta('abbonamento',active()?'Prova il rinnovo':'Attiva la card'))}`),pane('Operazioni di prova',state.renewals.map(t=>`<div class="fx-line"><div><b>${toDate(t.when)} · ${schools[t.kind]}</b><small>${team[t.club]} · fino al ${toDate(t.until)}</small></div><b>0 €</b></div>`).join('')||'<p>La prima attivazione di prova comparirà qui. La card iniziale fa parte del profilo di esempio.</p>')+note('La demo non crea contratti e non addebita alcun importo.'))
 }
 const edu=(k,cls='fx-type')=>`<div class="${cls}">${schools.map((l,i)=>btn('fxStudy:'+i,l,'','',`aria-pressed="${i===k}"`)).join('')}</div>`
 const steps=['Codice','Riepilogo','Card']
 const named=(k,v)=>`<div class="fx-line"><span>${k}</span><b>${v}</b></div>`
 const demoLabel=()=>`<div class="fx-progress">${steps.map((s,i)=>`<div class="${i<=stage?'done':''}" ${stage===i?'aria-current="step"':''}><b>${i+1}</b>${s}</div>`).join('')}</div>`
 function signup(){
  const k=reg.kind,renew=active(),code=reg.found,cost='0 €'
  if(stage===2)return `${demoLabel()}${grid(pane('È tutto pronto',`<div class="fx-success">${I('check-circle')}<p>La tua card demo è attiva.</p><strong>${schools[state.kind]}</strong><small>Fino al ${toDate(state.until)}</small></div>${btnRow(butt('pass','Mostra la card','cardholder'),cta('catalogo','Trova un locale','arrow-right','fx-hollow'))}`),pane('Vai alla tua area',linkItem('area','user-circle','Il tuo profilo')+linkItem('rinnovi','receipt','Storico rinnovi')+linkItem('promoter','users-three','Controlla i codici di prova')))}`
  if(stage===1&&code)return `${demoLabel()}${grid(pane(renew?'Prova il rinnovo':'Prova l’attivazione',named('Profilo',schools[k])+named('Codice',code.name)+named('Gruppo',team[code.club])+named('Periodo di prova','365 giorni')+named('Totale addebitato',cost)+`<div class="fx-fields"><label class="fx-check"><input type="checkbox" name="fx-rules"> Ho letto le regole della simulazione.</label>${btn('fxRules','Leggi le regole','fx-txt')}${feedback}${butt('fxPay',renew?'Simula rinnovo · 0 €':'Simula attivazione · 0 €','check')}${butt('fxCancel','Torna al codice','','fx-hollow')}</div>`),pane('Cosa succede?',`<p>Questa prova riproduce il risultato di una conferma di pagamento. Resta in questo browser. L’operazione si interrompe tornando al codice.</p>${btnRow(butt('fxFailure','Prova un pagamento interrotto','','fx-hollow'))}`)+note('PayPal è disconnesso. Non servono dati personali o bancari.'))}`
  return `${demoLabel()}${grid(pane('Dove studi?',`${edu(k)}<label class="fx-field">Codice di prova<input name="fx-code" autocomplete="off" type="text" maxlength="14" placeholder="${cards[k]}" value="${esc(code?.name||'')}" autocapitalize="characters" spellcheck="false"></label><p>Prova il codice <b>${cards[k]}</b> oppure scegline uno creato dal promoter.</p>${feedback}${btnRow(butt('fxSample','Usa '+cards[k],'ticket','fx-hollow'),butt('fxRedeem','Controlla codice','arrow-right'))}`),pane('La tua card',`<div class="fx-line">${flag(labelState(),'cardholder',labelClass())}<span>${active()?'Fino al '+toDate(state.until):'Da attivare'}</span></div><p>La prova dura 365 giorni. Un rinnovo estende la card di esempio a partire dalla scadenza.</p>${linkItem('accesso','user-switch','Cambia profilo di prova')}${linkItem('promoter','ticket','Crea un codice da promoter')}`)+note('Usa solo codici di esempio. Non è previsto alcun pagamento.'))}`
 }
 function proofCode(){
  const input=pick('fx-code'),s=input.value.toUpperCase().trim(),k=reg.kind
  const own=state.codes.find(v=>codeName(v)===s)
  if(own?.used)return status('Questo codice è già stato usato. Creane uno nuovo nell’area promoter.')
  if(s===cards[1-k]||own&&own.kind!==k)return status('Codice riservato al profilo “'+schools[1-k]+'”. Cambia selezione e riprova.')
  if(s!==cards[k]&&!own)return status('Codice non riconosciuto. Prova '+cards[k]+' o il codice di un promoter demo.')
  reg.found={name:s,kind:k,club:own?.club??(k===0?0:1),own:!!own}
  stage=1;update('[name=fx-rules]')
 }
 function resetEnrollment(k=state.kind){stage=0;reg={kind:k,found:null}}
 function paySimulation(){
  const c=reg.found
  if(!c||stage!==1)return
  if(!pick('fx-rules')?.checked)return status('Leggi le regole della prova e seleziona la casella per continuare.')
  if(c.own){
   const code=state.codes.find(v=>codeName(v)===c.name)
   if(!code||code.used){resetEnrollment();update();return status('Codice già usato o eliminato. Scegli un altro codice.')}
   code.used=true
  }
  const now=Date.now(),until=(active()?state.until:now)+365*864e5
  state.renewals.unshift({kind:c.kind,club:c.club,when:now,until})
  state.kind=c.kind;state.club=c.club;state.badge='attiva';state.start=now;state.until=until
  persist();stage=2;update('[data-a="pass"].fx-action')
 }
 Object.assign(actions,{
  fxStudy(k){resetEnrollment(+k);update('[data-a="fxStudy:'+k+'"]',true)},
  fxSample(){const i=pick('fx-code');i.value=cards[reg.kind];i.focus();status('Codice di esempio inserito.')},
  fxRedeem:proofCode,fxPay:paySimulation,
  fxRules(){box('Regole della prova','<p>Il codice e la tessera funzionano solo nella demo. La conferma memorizza un periodo di esempio, esclude addebiti e non attiva alcun abbonamento reale.</p>'+butt('close','Torna al riepilogo'),'fx-dialog')},
  fxCancel(){stage=0;update('[name=fx-code]')},
  fxFailure(){status('Pagamento interrotto. La card e il codice sono rimasti invariati. Puoi riprovare ora.')}
 })



 const mainInfo=(key,values)=>`<div class="fx-info-box">${mono(key)}${values.map(pair=>named(...pair)).join('')}</div>`
 const vocab=['Studente attivo','Nuovo studente','Card scaduta']
 function switcher(){
  return grid(pane('Prova come studente',`<p>Scegli uno stato della card. Le prove e i locali salvati restano disponibili.</p>${vocab.map((name,k)=>btn('fxLogin:'+k,`${I(['user-check','student','clock'][k])}<div><b>${name}</b><small>${['Usa subito gli sconti','Attiva la card con un codice','Prova il rinnovo'][k]}</small></div>${I((k===0?active():k===1?state.badge==='ospite':!active()&&state.badge!=='ospite')?'check-circle':'caret-right')}`,'fx-item')).join('')}`),pane('Prova come collaboratore',linkItem('locale-partner','storefront','Gestisci un locale')+linkItem('promoter','users-three','Gestisci un gruppo')+linkItem('recupero','keyhole','Prova il recupero accesso'))+note('Si tratta di profili fittizi selezionabili liberamente per valutare le schermate. Il login reale è scollegato.'))
 }
 function profilePage(){
  return grid(pane('Studente di esempio',`${named('Città','Bologna')}${named('Profilo',schools[state.kind])}${named('Gruppo',team[state.club])}${named('Card',labelState())}<div class="fx-fields">${select('fx-level','Percorso di studi',schools.map((n,k)=>[k,n]),state.kind)}${butt('fxProfile','Salva preferenza','check')}${feedback}</div>`),pane('Impostazioni',`<div class="fx-line">Animazioni ${motion()}</div>`+linkItem('accesso','user-switch','Cambia profilo')+linkItem('rinnovi','receipt','Rinnovi')+linkItem('privacy','shield-check','Privacy della prova')+linkItem('cookie','arrow-counter-clockwise','Gestisci i dati locali'))+note('Il profilo usa solo dati di esempio. Nome, e-mail e password restano fuori dalla demo.'))
 }
 function recovery(){
  return grid(pane('Rientra con un profilo demo',`<p>Scegli il percorso di studi e genera un collegamento di prova in questa pagina.</p><div class="fx-fields">${select('fx-recover','Profilo',schools.map((n,k)=>[k,n]),state.kind)}${butt('fxRecover','Crea link di esempio','keyhole')}</div><div class="fx-link-demo" aria-live="polite"></div>`),note('Nessuna e-mail inviata. Il collegamento riapre il profilo di esempio e funziona una sola volta su questa schermata.'))
 }
 function promote(){
  const mine=state.codes.filter(c=>c.club===member)
  const redeemed=state.renewals.filter(c=>c.club===member)
  return grid(
  pane('Il tuo gruppo',`<div class="fx-fields">${select('fx-team','Scegli il gruppo',team.map((n,k)=>[k,n]),member)}</div>`+mainInfo('Attività locale',[['Codici creati',mine.length],['Codici utilizzati',mine.filter(c=>c.used).length],['Attivazioni e rinnovi',redeemed.length]])+btnRow(cta('classifica','Vedi classifica','medal','fx-hollow')))+
  pane('Crea un codice',`<p>Ogni codice vale per una sola prova. Il gruppo riceve un’attivazione dopo la conferma.</p><div class="fx-fields">${select('fx-promo-type','Percorso di studi',schools.map((n,k)=>[k,n]),state.kind)}${butt('fxGenerate','Crea codice demo','ticket')}${feedback}</div>`),
  pane('Codici del gruppo',mine.length?mine.map(c=>`<div class="fx-line fx-coupon"><div><b>${codeName(c)}</b><small>${schools[c.kind]}</small></div>${c.used?flag('Usato','check-circle','fx-valid'):btnRow(butt('fxCode:'+c.id,'Prova codice','arrow-right','fx-hollow'),circle('fxRemoveCode:'+c.id,'x','Elimina codice '+codeName(c)))}</div>`).join(''):'<p>Crea un codice per iniziare. Lo troverai qui con il suo stato.</p>')+
  pane('Gestione',linkItem('abbonamento','cardholder','Prova un codice di esempio')+linkItem('rinnovi','receipt','Operazioni studente')+linkItem('accesso','user-switch','Cambia profilo')))
 }
 function ranking(){
  const rank=team.map((name,k)=>({name,k,count:state.renewals.filter(c=>c.club===k).length})).sort((a,b)=>b.count-a.count)
  return grid(pane('Attivazioni e rinnovi',rank.map((g,k)=>`<div class="fx-rank"><span>${pad(rank.findIndex(l=>l.count===g.count)+1)}</span><div><b>${g.name}</b><div style="--pct:${g.count/(rank[0].count||1)*100}%"></div></div><b>${g.count}</b></div>`).join('')+btnRow(cta('promoter','Area promoter'))),note('Contiamo le ultime 24 attivazioni e i rinnovi di prova in questo browser. I gruppi a pari merito occupano la stessa posizione.'))
 }
 let redeemNext=null
 Object.assign(actions,{
  fxLogin(k){
   state.badge=stateKeys[+k]
   if(+k===0&&state.until<=Date.now()){state.until=Date.now()+365*864e5;state.start=Date.now()}
   if(+k===2)state.until=Date.now()-864e5
   persist();resetEnrollment();go(+k===0?'area':'abbonamento')
  },
  fxProfile(){
   state.kind=val('fx-level')===1?1:0;persist();update('[name=fx-level]',true);status('Percorso di studi aggiornato.')
  },
  fxRecover(){
   const k=val('fx-recover')
   $('.fx-link-demo').innerHTML=btnRow(butt('fxRecovered:'+k,'Rientra · '+schools[k],'arrow-right','fx-hollow'))
  },
  fxRecovered(k){state.kind=+k===1?1:0;persist();go('area')},
  fxGenerate(){
   if(state.codes.length>=24)return status('Hai raggiunto 24 codici. Rimuovine uno libero o azzera i dati della prova.')
   let id=storeGet('seqCode',0)
   if(!Number.isInteger(id)||id<0||id>99998)id=0
   do{id=id===99999?1:id+1}while(state.codes.find(c=>c.id===id))
   storeSet('seqCode',id)
   const kind=val('fx-promo-type')===1?1:0
   const c={id,club:member,kind,used:false}
   state.codes.unshift(c);persist();update('[data-a="fxCode:'+id+'"]',true)
   status('Codice creato. '+codeName(c))
   $('[data-a="fxCode:'+id+'"]')?.scrollIntoView({block:'nearest',behavior:quiet?'instant':'smooth'})
  },
  fxCode(k){
   const code=state.codes.find(c=>c.id===+k);if(!code||code.used)return
   redeemNext=code;go('abbonamento')
  },
  fxRemoveCode(k){
   const code=state.codes.find(c=>c.id===+k);if(!code||code.used)return
   state.codes=state.codes.filter(c=>c!==code);persist();update('',true);showToast('Codice eliminato')
  }
 })
 const workDays=[['Lun–Ven',[1,2,3,4,5]],['Lun–Sab',[1,2,3,4,5,6]],['Mar–Sab',[2,3,4,5,6]],['Lun–Gio',[1,2,3,4]],['Mer–Sab',[3,4,5,6]],['Sab–Dom',[6,0]],['Ogni giorno',[0,1,2,3,4,5,6]]]
 const scopedStorage=fresh?overKey:overKey+'-'+num
 const fromOffer=(v,i)=>({id:i,price:v.price,amount:v.amount,when:workDays.findIndex(t=>t[1].join()===v.days.join()),start:v.start,end:v.end,shot:base[i].photos.indexOf(v.photos[0])})
 const discountOptions=(v,p)=>v.kind==='pct'?prices.slice(1):v.kind==='gift'?[1]:Array.from({length:Math.max(1,Math.min(10,Math.floor(p-1)))},(_,k)=>k+1)
 function validOffer(t){
  if(!t||!validPlace(t.id)||!Number.isInteger(t.shot)||!base[t.id].photos[t.shot]||!Number.isInteger(t.when)||!workDays[t.when])return false
  if(!Number.isInteger(t.price)||t.price<4||t.price>35||!discountOptions(base[t.id],t.price).includes(t.amount))return false
  if(!Number.isInteger(t.start)||!Number.isInteger(t.end)||t.start<7||t.end>24||t.start>=t.end)return false
  return t.id!==6
 }
 function materialize(t){
  const v=base[t.id],imgs=v.photos.slice()
  imgs.unshift(...imgs.splice(t.shot,1))
  const offer=v.kind==='gift'?v.offer:v.offer.replace(/^\d+/,String(t.amount))
  return {...v,days:workDays[t.when][1].slice(),photos:imgs,amount:t.amount,price:t.price,start:t.start,end:t.end,offer}
 }
 let overrides={}
 function loadOverrides(){
  const candidates=storeGet(scopedStorage,[])
  overrides={}
  for(const t of arr(candidates,validOffer,8))overrides[t.id]=fromOffer(materialize(t),t.id)
  if(fresh)for(const i of places)V[i]=overrides[i]?materialize(overrides[i]):base[i]
 }
 loadOverrides()
 const dataV=i=>overrides[i]?materialize(overrides[i]):base[i]
 const editsActive=()=>Object.keys(overrides).length>0
 const bill=v=>Math.round((v.kind==='pct'?v.price*(1-v.amount/100):v.price-v.amount)*100)/100
 const dayStr=v=>workDays.find(t=>t[1].join()===v.days.join())?.[0]||''
 function offerPreview(t){
  if(!validOffer(t))return `<p class="fx-feedback">Controlla la fascia oraria e lo sconto prima di salvare.</p>`
  const v=materialize(t)
  return `<div class="fx-promo-img">${pic(v.photos[0],'',v.n)}</div>
  ${named(v.n,v.offer)}${named(v.product,eur(v.price))}${named('Con la card',eur(bill(v)))}${named(dayStr(v),`${hm(v.start)}–${hm(v.end)}`)}<p>${v.rule}</p>`
 }
 const pTitle=i=>`<div class="fx-fields">${selectPlaces('fx-merchant',i)}</div>`
 function merchantPage(){
  const i=merchant,v=V[i],k=state.log.filter(r=>r.id===i)
  const subtitle=i===6?'Offerta da confermare':!overrides[i]?'Scheda di partenza':fresh?'Modifica locale attiva':'Bozza salvata'
  const edit=i===6?note('Il prezzo dei libri usati varia per volume. Gestisci i dettagli al banco o scegli un altro locale per provare l’editor.'):offerPreview(fromOffer(dataV(i),i))
  return grid(pane('Il tuo locale',pTitle(i)+flag(subtitle,'storefront')+edit+btnRow(i===6?'':cta('modifica/'+i,'Modifica offerta','pencil-simple'),link(i,'Apri scheda'+I('arrow-up-right'),'fx-hollow'))),
  pane('Prova come esercente',`<p>Scegli giorno e ora, controlla il profilo di esempio e verifica quanto pagherebbe lo studente.</p>`+btnRow(cta('verifica/'+i,'Vai alla cassa','receipt'),cta('accesso','Cambia profilo','user-switch','fx-hollow')))+
  pane('Visite di prova',`<div class="fx-metric">${k.length}<small>registrate in questo browser</small></div>${named('Totale con la card',eur(k.reduce((s,t)=>s+t.paid,0)/100))}${named('Sconti riconosciuti',eur(k.reduce((s,t)=>s+t.saved,0)/100))}${btnRow(cta('storico','Vedi lo storico','clock','fx-hollow'))}`)+
  note('Il selettore del locale serve alla prova. In produzione, ogni esercente dovrà poter accedere esclusivamente ai locali di sua competenza.'))
 }
 function readEdit(){
  return {id:merchant,price:val('fx-price'),amount:val('fx-discount'),when:val('fx-week'),start:val('fx-start'),end:val('fx-end'),shot:val('fx-cover')}
 }
 const amountSelect=(v,p,k)=>select('fx-discount',v.kind==='gift'?'Omaggio':'Sconto',discountOptions(v,p).map(j=>[j,v.kind==='pct'?j+'%':eur(j)]),k)
 const timesWhole=Array.from({length:18},(_,k)=>[7+k,hm(7+k)])
 function editPage(){
  const i=merchant,v=dataV(i),t=fromOffer(v,i)
  if(i===6)return pane('Prezzo del singolo libro',`<p>Ogni volume ha un prezzo diverso. Scegli un locale con un importo fisso per provare la modifica.</p>${cta('locale-partner','Scegli locale')}`)
  return grid(pane(v.n,`<div class="fx-fields fx-pair fx-editor">${select('fx-price','Prezzo intero',Array.from({length:32},(_,k)=>[k+4,eur(k+4)]),t.price)}${amountSelect(v,t.price,t.amount)}${select('fx-week','Validità',workDays.map((t,k)=>[k,t[0]]),t.when)}${select('fx-cover','Foto principale',base[i].photos.map((_,k)=>[k,'Foto '+(k+1)]),t.shot)}${select('fx-start','Dalle',timesWhole.slice(0,-1),t.start)}${select('fx-end','Alle',timesWhole.slice(1),t.end)}</div>${feedback}${btnRow(butt('fxEditSave',fresh?'Applica alla demo':'Salva bozza','check'),cta('locale-partner/'+i,'Annulla','','fx-hollow'))}${overrides[i]?btnRow(butt('fxEditClear','Ripristina l’offerta iniziale','arrow-counter-clockwise','fx-txt')):''}`)+note(fresh?'Queste modifiche compaiono nelle cinque varianti di Carbonio che condividono la memoria del browser. Le visite già registrate mantengono il valore originario.':'Questa è una bozza privata. Nelle quindici proposte e in Pausa il catalogo resta quello di partenza. Per simulare la pubblicazione, usa una delle cinque varianti di Carbonio.'),pane('Anteprima studente',`<div class="fx-draft" aria-live="polite">${offerPreview(t)}</div>`))
 }
 function checkPage(){
  const i=merchant,v=V[i]
  return grid(pane('Verifica lo sconto',pTitle(i)+visitFields(i,onDay(i,today),v.start)+btnRow(butt('fxMerchantCheck','Verifica card','cardholder'),cta('locale-partner/'+i,'Torna al locale','','fx-hollow'))),pane('Profilo di prova',named('Card',labelState())+named('Studente',schools[state.kind])+named('Offerta',v.offer)+named('Validità',hours(i))+btnRow(cta('accesso','Cambia profilo','user-switch','fx-hollow')))+note('Questa cassa è una simulazione separata dal sistema di pagamento.'))
 }
 function updateOffers(){
  storeSet(scopedStorage,Object.values(overrides))
  if(fresh)V[merchant]=dataV(merchant)
  go('locale-partner/'+merchant)
 }
 Object.assign(actions,{
  fxMerchantCheck(){cash(merchant,val('fx-day'),val('fx-hour'))},
  fxEditSave(){
   const t=readEdit()
   if(!validOffer(t))return status(t.end<=t.start?'Scegli una fine successiva all’inizio.':'Controlla il prezzo e lo sconto.')
   overrides[merchant]=t
   updateOffers()
  },
  fxEditClear(){delete overrides[merchant];updateOffers()}
 })



 const help=[
  ['Come trovo un posto per le 13?', 'Apri i filtri, indica il giorno e scegli le 13. Il catalogo separa le offerte con condizioni da verificare.','catalogo','Filtra i locali'],
  ['Come uso la card?', 'Controlla il prezzo nella scheda e scegli un giorno valido. Mostra la card prima del pagamento. Nella demo puoi provare la cassa e rivedere il risparmio.','area','Apri la tua area'],
  ['Da dove arriva il codice?', 'A scuola o in università lo ricevi dal gruppo convenzionato. Per la prova sono disponibili CAMPUS26 e SCUOLA26.','abbonamento','Prova un codice'],
  ['La card è scaduta. Come la rinnovo?', 'Apri Attivazione e rinnovo e usa il codice di esempio del tuo percorso. Puoi annullare la simulazione fino alla conferma.','abbonamento','Vai al rinnovo'],
  ['Come cambio il giorno della visita?', 'Riapri la tappa dal programma. Cambia giorno e ora sulla scheda e aggiungi la nuova visita. Rimuovi la precedente dalla giornata.','itinerario','Apri la giornata'],
  ['Ho perso l’accesso. Come rientro?', 'Nella demo puoi provare il rientro con il profilo di esempio. Le operazioni restano sul dispositivo.','recupero','Prova il recupero']
 ]
 const stepsHelp=[
  ['Usa il codice della scuola o dell’università','Scegli un profilo e prova il tuo codice nella procedura guidata.','abbonamento','Attiva la card'],
  ['Trova un locale nel tuo budget','Cerca per categoria, zona, orario e distanza dal campus. Organizza una visita o salva il locale.','catalogo','Trova un locale'],
  ['Mostra la card alla cassa','Scegli l’orario in cui usi lo sconto. Se la fascia è valida, la demo ti permette di registrare una prova.','area','Prova la card']
 ]
 const faq=rows=>`<div class="fx-details">${rows.map(([t,body,dest,txt])=>`<details><summary>${t}</summary><p>${body}</p>${dest?cta(dest,txt,'arrow-right','fx-txt'):''}</details>`).join('')}</div>`
 const stepsBlock=rows=>rows.map(([t,body,dest,txt],j)=>`<article class="fx-how">${mono('0'+(j+1))}<div><h3>${t}</h3><p>${body}</p>${cta(dest,txt,'arrow-right','fx-txt')}</div></article>`).join('')
 function guide(){
  return grid(pane('Inizia qui',stepsBlock(stepsHelp)),pane('Domande frequenti',faq(help))+pane('Assistenza',linkItem('aiuto','lifebuoy','Trova una risposta')+linkItem('segnala','flag','Segnala un problema')))
 }
 function about(){
  return grid(pane('Una card per chi studia',`<div class="fx-promo-img">${pic(fresh?'notte':'studenti','','Studenti a Bologna')}</div><p>Fvegos riunisce in un solo posto gli sconti dei locali convenzionati con scuole superiori e università. A Bologna puoi provare un pranzo vicino alle aule, un ingresso in palestra o una serata al cinema.</p>${btnRow(cta('guida','Come funziona'),cta('catalogo','Esplora Bologna','compass','fx-hollow'))}`),pane('Entra nella rete',linkItem('locale-partner','storefront','Gestisci un locale')+linkItem('promoter','users-three','Rappresenta un gruppo')+linkItem('aiuto','lifebuoy','Assistenza'))+note('Questa edizione locale usa nomi, indirizzi, immagini e offerte a scopo dimostrativo.'))
 }
 function support(){
  return grid(pane('Come possiamo aiutarti?',faq(help)),pane('Segnalazioni',`<p>Prova a compilare una segnalazione su un’offerta. La bozza resta solo in questo browser.</p>${btnRow(cta('segnala','Prepara una segnalazione'))}`)+pane('Il tuo accesso',linkItem('recupero','keyhole','Recupero accesso')+linkItem('cookie','arrow-counter-clockwise','Gestisci la memoria locale')+linkItem('accesso','user-circle','Profili di prova')))
 }
 let reportID=0,reportType=0
 function reports(p){
  return grid(pane('Cosa è successo?',`<div class="fx-fields">${selectPlaces('fx-report-venue',reportID)}${select('fx-report-type','Problema',ticketTypes.map((n,k)=>[k,n]),reportType)}${feedback}${butt('fxReport','Salva bozza locale','flag')}</div>`)+note('Questo modulo salva solo la categoria e il locale. Nessun messaggio viene inviato.'),pane('Bozze in questo browser',state.reports.map(r=>venueRow(r.id,r.what,circle('fxDeleteReport:'+r.when,'x','Elimina bozza per '+V[r.id].n),toDate(r.when))).join('')||'<p>La prima bozza comparirà qui.</p>'))
 }
 function privacy(p){
  const legal=p.name==='regolamento',storage=p.name==='cookie'
  const txt=legal?[
   ['Validità della prova','Queste pagine illustrano delle proposte di design. Le offerte sono esempi e la card è un facsimile.'],
   ['Offerte e orari','Leggi le esclusioni di ogni scheda. L’ora indicata come fine fascia è esclusa. Le cifre si riferiscono a una persona e a una singola consumazione.'],
   ['Visite e operazioni','Gli importi servono al confronto. Le prove alla cassa, le segnalazioni e i rinnovi restano sul dispositivo.']
  ]:storage?[
   ['Cosa salviamo','Il browser ricorda i locali salvati, lo stato della tessera, la finitura, le visite, le bozze, i codici di prova e la preferenza di movimento.'],
   ['Dove restano i dati','Le schede con lo stesso indirizzo locale condividono la memoria. Aprendo gli HTML da disco il browser può separare le preferenze per singolo file.'],
   ['Come ripartire','Puoi cancellare i dati dei percorsi di prova qui sotto. La selezione della galleria e le preferenze di movimento restano invariate.']
  ]:[
   ['Solo dati dimostrativi','Prova i profili e i codici di esempio. Evita dati identificativi e credenziali reali.'],
   ['Sul dispositivo','Le visite programmate e il riepilogo delle prove restano nel browser. Su un computer condiviso puoi azzerare le prove prima di lasciare la postazione.'],
   ['Servizi scollegati','Le mappe sono illustrazioni. I pulsanti della demo non effettuano pagamenti, registrazioni o invii di e-mail. Copia il testo di un’offerta solo quando vuoi usare gli appunti.']
  ]
  return grid(pane(legal?'Uso della card demo':storage?'Memoria locale':'I tuoi dati',txt.map(([n,t])=>`<div class="fx-block"><h3>${n}</h3><p>${t}</p></div>`).join('')+(storage?btnRow(butt('fxResetQuery','Azzera prove locali','arrow-counter-clockwise','fx-hollow')):'')),pane('Altre informazioni',Object.entries({privacy:'Privacy della demo',regolamento:'Regole di utilizzo',cookie:'Memoria nel browser',aiuto:'Assistenza'}).filter(([k])=>k!==p.name).map(([k,t])=>linkItem(k,k==='aiuto'?'lifebuoy':'info',t)).join(''))+note('Queste indicazioni descrivono il prototipo che stai usando.'))
 }
 function cardPage(){return grid(pane('',`${walletPaint()}${named('Stato',labelState())}${btnRow(butt('pass','Mostra la card','cardholder'),cta('abbonamento','Attivazione e rinnovo','arrow-right','fx-hollow'))}`),pane('Il tuo profilo',linkItem('area','user-circle','Area personale')+linkItem('storico','clock','Visite')+linkItem('guida','question','Guida alla card')))}
 Object.assign(actions,{
  fxReport(){
   const i=val('fx-report-venue'),what=ticketTypes[val('fx-report-type')]
   if(!validPlace(i)||!what)return
   if(state.reports.some(r=>r.id===i&&r.what===what))return status('Questa bozza è già presente.')
   state.reports.unshift({id:i,what,when:Date.now()});persist();update('',true)
   status('Bozza per '+V[i].n+' salvata in questo browser.')
  },
  fxDeleteReport(k){state.reports=state.reports.filter(t=>t.when!==+k);persist();update('',true);status('Bozza eliminata.')},
  fxResetQuery(){box('Azzerare le prove?',`<p>Rimuovi preferiti dei locali, tessera, prove alla cassa, visite, bozze, offerte e codici dimostrativi condivisi in questo browser. Le scelte della galleria restano.</p>${btnRow(butt('fxResetLocal','Azzera le prove'),butt('close','Conserva i dati','','fx-hollow'))}`,'fx-dialog')},
  fxResetLocal(){
   const keys=[sKey,'luoghi','metallo','seqCode',overKey,...Array.from({length:16},(_,k)=>overKey+'-'+(k+1))]
   try{for(const k of keys)localStorage.removeItem('fv-demo-'+k)}catch{}
   saved.clear();state=loadData();resetEnrollment();member=0;mapChoice=0;mapFilter='Tutti';merchant=0;reportID=0;reportType=0;loadOverrides()
   FVsite.reset();dayByPlace={};if(fresh)FVscena.fin=0
   closeBox();update();showToast('Prove locali azzerate')
  }
 })
 let lastRoute=''
 function contents(p){
  const screens={catalogo:()=>browser(true),mappa:mapPage,area:account,salvati:savedPage,itinerario:itinerary,storico:historyView,abbonamento:signup,rinnovi:renewals,profilo:profilePage,accesso:switcher,'locale-partner':merchantPage,modifica:editPage,verifica:checkPage,promoter:promote,classifica:ranking,guida:guide,aiuto:support,'chi-siamo':about,regolamento:privacy,privacy,cookie:privacy,segnala:reports,card:cardPage,recupero:recovery}
  return screens[p.name](p)
 }
 function prepare(p){
  if(p&&['locale-partner','verifica','modifica'].includes(p.name)&&validPlace(p.i))merchant=p.i
  if(p?.name==='segnala'){reportID=p.i??reportID}
  if(p?.name==='abbonamento'){
   resetEnrollment()
   if(redeemNext){reg={kind:redeemNext.kind,found:{name:codeName(redeemNext)}};redeemNext=null}
  }
 }
 document.addEventListener('keydown',e=>{
  if(e.target.name==='fx-code'&&e.key==='Enter'){e.preventDefault();proofCode()}
 })
 document.addEventListener('change',e=>{
  const n=e.target.name
  if(!n?.startsWith('fx-'))return
  const k=+e.target.value
  if(['fx-day','fx-hour'].includes(n))checkTrip()
  if(n==='fx-report-venue'&&validPlace(k))reportID=k
  if(n==='fx-report-type'&&ticketTypes[k])reportType=k
  if(n==='fx-mapchoice')point(k,'[name=fx-mapchoice]')
  if(n==='fx-merchant'&&validPlace(k)){merchant=k;history.replaceState(null,'','#'+route().name+'/'+k);update('[name=fx-merchant]',true)}
  if(n==='fx-team'&&team[k]){member=k;update('[name=fx-team]',true)}
  if(e.target.closest('.fx-editor')){
   if(n==='fx-price'){
    const el=pick('fx-discount'),v=base[merchant]
    el.closest('label').outerHTML=amountSelect(v,k,v.kind==='pct'?+el.value:Math.min(+el.value,k-1))
   }
   $('.fx-draft').innerHTML=offerPreview(readEdit())
   $('[data-feedback]').hidden=true
  }
 })
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-locale]');if(!a)return
  const i=+a.dataset.locale
  if(a.closest('.fvn-stage')){
   const scene=notti[FVscena.night],parts=scene.when.split(':').map(Number)
   retime(i,onDay(i,today),parts[0]+parts[1]/60)
  }
  if(!fresh){
   if(a.closest('#fv-result')){
    const picked=FVsite.picked?.()
    if(picked)retime(i,picked.week>=0?picked.week:onDay(i,today),picked.hr>=0?picked.hr:V[i].start)
   }
  }
 },true)
 function sync(event){
  const k=event.key?.replace(/^fv-demo-/,'')
  if(k==='luoghi'||!k){
   const next=storeGet('luoghi',[])
   if(Array.isArray(next))saved=new Set(next.filter(validPlace))
   drawSaved();if(FVsite.savedOnly?.())FVsite.refresh()
   if(modal.open&&$('.savedrow',modal))savedPopup()
  }
  if(k===sKey||!k)state=loadData()
  if(k===scopedStorage||!k){loadOverrides();if(!modal.open&&pageIndex>=-1){const top=scrollY;mount();scrollTo({top,behavior:'instant'})}}
  if(k==='metallo'&&fresh){const fin=storeGet('metallo',0);FVscena.fin=[0,1,2].includes(fin)?fin:0}
  const p=route()
  if(p&&!modal.open&&!['abbonamento','recupero','modifica','verifica','profilo','segnala','catalogo'].includes(p.name))update('',true)
 }
 window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('fv-demo-'))sync(e)})
 function onMount(p){
  if(p?.name==='mappa'&&num===19)FVscena.city=mapChoice
  if(fresh&&editsActive()&&!p){
   const node=$('.fv-head')
   if(node)node.insertAdjacentHTML('afterend',`<div class="fx-live">Offerte modificate sul dispositivo ${cta('locale-partner','Gestisci','arrow-up-right','fx-txt')}</div>`)
  }
  if(frame&&p)parent.postMessage({type:'fv-extra',id:num,route:p.name+(p.i===null?'':'/'+p.i)},'*')
  lastRoute=p?.name||''
 }
 return {route,output,foot,mount:onMount,prepare}


})()
