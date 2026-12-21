

'use strict'
const FVsite=window.FVsite=(()=>{
 const recent=num>=17,markInk=FVBrand.mark, order=['Tutti','Cibo','Cultura','Musica','Sport']
 const symbol=(cl='')=>`<svg class="fv-sign ${cl}" aria-hidden="true" viewBox="0 0 98 100" fill="currentColor"><path d="${markInk}"/></svg>`
 const logo=()=>`<a href="#home" class="fv-logo" aria-label="Fvegos, home">${symbol()}<svg aria-hidden="true" viewBox="0 0 ${FVBrand.width} 112" fill="currentColor"><path d="${FVBrand.word}"/></svg></a>`
 const linkTo=(target,txt,cls='',lbl='')=>`<a href="#${target}" class="${cls}" ${lbl?'aria-label="'+esc(lbl)+'"':''}>${txt}</a>`
 const viewed=()=>location.hash.slice(1).split('/')[0]
 const orario=h=>id2(Math.floor(h))+':'+id2(Math.round(h*60)%60)
 const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').trim()
 const amount=i=>ui.noPrice?.(i)?'Prezzo al banco':money(i)
 const select=(key,label,values,active)=>`<label class="fx-field">${label}<select name="${key}" aria-label="${label}">${values.map(([k,n])=>`<option value="${esc(k)}" ${String(active)===String(k)?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`
 const checkDays=[[-1,'Tutta la settimana'],...allDays.map(k=>[k,days[k]])]
 const checkHours=[[-1,'Qualsiasi ora'],...Array.from({length:34},(_,i)=>[7+i*.5,orario(7+i*.5)])]
 const checkBudget=[[0,'Qualsiasi importo'],...[3,4,5,6,7,8,9,10,11,12,13,14,15,20].map(n=>[n,'Fino a '+eur(n)])]
 const emptyQuery=()=>({q:'',cat:'Tutti',limit:0,week:-1,hr:-1,sort:'km',walk:0,only:false})
 let query=emptyQuery(),visit={},currentImg=0,entered=false
 if(num===20&&(!location.hash||viewed()==='home'))query.limit=FVscena.budget
 const unknown=i=>ui.noPrice?.(+i)||ui.noHours?.(+i)
 const inWindow=(i,h)=>h<0||(!ui.noHours?.(i)&&h>=V[i].start&&h<V[i].end)
 const meets=(i,d,h)=>V[i].days.includes(d)&&inWindow(i,h)
 const hAt=i=>visit[i]??(query.hr>=0?query.hr:V[i].start)
 const quickDay=i=>chosenDay(i)
 const next=(i,d)=>Array.from({length:7},(_,k)=>(d+k+1)%7).find(n=>V[i].days.includes(n))
 function header(){
  if(window.FVApp)return FVApp.header()
  return `<header class="fv-head">${logo()}<nav aria-label="Menu principale">${btn('explore','Esplora')}${linkTo('mappa','Mappa')}${btn('saved','Salvati <i class="fv-num" data-count>'+saved.size+'</i>')}${btn('how','Come funziona')}</nav>
  <div class="fv-head-tools">${circle('search','magnifying-glass','Cerca locali e offerte')}${linkTo('area',I('user-circle'),'circle fv-my','Area personale')}${btn('pass',I('cardholder')+'<span>La mia card</span>','fv-wallet')}${circle('menu','list','Menu','fv-head-menu')}</div></header>`
 }
 function bottom(){
  const top=(t,n)=>linkTo(t,n,'fx-quiet')
  return `<footer class="fx-bottom ${recent?'fv-bottom':''}"><div class="fx-bottomcore">
    <div>${recent?logo():mark()}<p>Fvegos per studenti<br>Bologna · Edizione demo</p>${motion()}</div>
    <div><h3>Scopri</h3>${top('catalogo','Tutti i locali')}${top('mappa','Mappa')}${top('salvati','Salvati')}${top('itinerario','La mia giornata')}</div>
    <div><h3>La card</h3>${top('area','Area personale')}${top('abbonamento','Attivazione e rinnovo')}${top('guida','Come funziona')}${top('aiuto','Assistenza')}</div>
    <div><h3>Collabora</h3>${top('locale-partner','Area convenzionati')}${top('promoter','Area promoter')}${top('classifica','Top partner')}${top('chi-siamo','Chi siamo')}</div>
    </div>${window.FVApp?FVApp.links():''}<div class="fx-bottomline"><span>Offerte e indirizzi di esempio. Card dimostrativa, pagamenti simulati.</span><div>${top('privacy','Privacy')}${top('regolamento','Regolamento')}${top('cookie','Memoria nel browser')}<a href="index.html#proposte" target="_top">15 proposte ${I('arrow-up-right')}</a><a href="Carbonio.html" target="_top">Carbonio ${I('arrow-up-right')}</a></div></div></footer>`
 }
 function endNote(){
  return `<section class="fv-learn"><div class="fv-learn-intro"><div class="carbon-label">${I('graduation-cap')} Per chi studia</div><h2>Come funziona?</h2></div>
  <div class="fv-steps">${[['abbonamento','Inserisci il codice','Prova il codice dimostrativo della tua scuola o università.'],['catalogo','Scegli dove andare','Controlla il prezzo con la card, i giorni e le condizioni.'],['area','Apri la card','Mostrala alla cassa prima di pagare.']].map(([key,l,t],j)=>linkTo(key,`<small>0${j+1}</small><div><h3>${l}</h3><p>${t}</p></div>${I('arrow-up-right')}`)).join('')}</div></section>`
 }
 const match=i=>{
  const v=V[i],q=query
  if(q.only&&!saved.has(i)||q.cat!=='Tutti'&&q.cat!==v.cat||q.walk&&v.walk>q.walk||q.week!==-1&&!v.days.includes(q.week))return 0
  if(!norm([v.n,v.type,v.address,v.cat,v.area,v.tag,v.product,v.offer,v.extra,'Bologna'].join(' ')).includes(norm(q.q)))return 0
  if((q.limit&&ui.noPrice?.(i))||(q.hr>=0&&ui.noHours?.(i)))return -1
  return (!q.limit||price(i)<=q.limit)&&inWindow(i,q.hr)?1:0
 }
 const list=()=>places.filter(i=>match(i)===1).sort((a,b)=>query.sort==='km'?V[a].walk-V[b].walk:query.sort==='eur'?(ui.noPrice?.(a)?1e5:price(a))-(ui.noPrice?.(b)?1e5:price(b)):V[a].n.localeCompare(V[b].n,'it'))
 function tile(i){
  const v=V[i]
  return `<article class="fv-place" data-place="${i}">${link(i,`<div class="fv-place-img">${pic(v.photos[0],'','',true)}<span>${discount(i)}</span></div>
  <div class="fv-place-kicker"><span>${v.type} · ${v.area}</span><span>${I('person-simple-walk')}${v.walk} min</span></div><div class="fv-place-name"><h3>${v.n}</h3>${I('arrow-up-right')}</div>
  <div class="fv-place-price"><span>${unknown(i)?v.offer:v.product}</span>${pricePair(i)}</div><p>${I('clock')} ${hours(i)}</p>`)}${heart(i)}</article>`
 }
 const bucket=()=>[query.limit,query.hr>=0,query.week>=0,query.walk,query.only].filter(Boolean).length
 const chips=()=>[query.week<0?'':days[query.week],query.hr<0?'':orario(query.hr),query.limit?'Entro '+eur(query.limit):'',query.walk?query.walk+' min a piedi':'',query.only?'Solo salvati':''].map((l,k)=>l?btn('fvClear:'+k,l+' '+I('x'),'fv-chip','Rimuovi '+l):'').join('')
 const result=()=>{
  const ids=list(),un=places.filter(i=>match(i)===-1)
  return `<div class="fv-toolbar2"><span role="status">${ids.length} ${ids.length===1?'locale':'locali'}</span>${chips()}${bucket()||query.cat!=='Tutti'||query.q?btn('fvClear:all','Azzera filtri','fv-reset'):''}<label>Ordina per <select id="fv-sort" aria-label="Ordina i risultati">${[['km','Distanza'],['eur','Prezzo con card'],['abc','Nome']].map(([k,l])=>`<option value="${k}" ${query.sort===k?'selected':''}>${l}</option>`).join('')}</select></label></div>
  ${ids.length?`<div class="fv-place-grid">${ids.map(tile).join('')}</div>`:`<div class="fx-empty"><h3>Prova un’altra combinazione</h3><p>Allarga l’orario o la distanza per trovare altri locali.</p>${btn('fvClear:all','Vedi gli 8 locali','fx-action')}</div>`}
  ${un.length?`<div class="fv-incomplete"><h3>Da verificare al banco</h3><p>Il locale deve confermare il prezzo o l’orario. L’offerta resta fuori dai risultati filtrati.</p>${un.map(i=>compact(i)).join('')}</div>`:''}`
 }
 function browser(full=false){
  return `<section class="fv-browse" id="esplora"><div class="fv-browser-top"><${full?'h1':'h2'}>${full?'Tutti i locali':'Sconti a Bologna'}</${full?'h1':'h2'}><div class="fv-browser-actions">
  <label class="fv-seek">${I('magnifying-glass')}<input type="search" id="fv-q" aria-label="Cerca locale, zona o prodotto" placeholder="Cerca un locale o una zona" value="${esc(query.q)}" maxlength="60" autocomplete="off"></label>
  ${btn('fvFilter',I('sliders-horizontal')+'Filtri'+(bucket()?' · '+bucket():''),'fv-morefilters')}</div></div>
  <div class="fv-browser-cats">${order.map(n=>btn('fvCategory:'+n,n,'','',`aria-pressed="${query.cat===n}"`)).join('')}${linkTo('mappa',I('map-trifold')+'Mappa','fv-mapbtn')}</div>
  <div id="fv-result">${result()}</div></section>`
 }
 function refresh(focus=''){
  if(!$('#fv-result'))return
  $('#fv-result').innerHTML=result()
  $('.fv-morefilters').innerHTML=I('sliders-horizontal')+'Filtri'+(bucket()?' · '+bucket():'')
  if($('#fv-q').value!==query.q)$('#fv-q').value=query.q
  $$('[data-a^="fvCategory:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a==='fvCategory:'+query.cat)))
  if(focus)$(focus)?.focus({preventScroll:true})
 }
 function filters(){
  box('Scegli la tua pausa',`<div class="fx-fields">${select('fvweek','Giorno',checkDays,query.week)}${select('fvhr','Ora',checkHours,query.hr)}${select('fvmax','Spesa per persona',checkBudget,query.limit)}${select('fvwalk','A piedi dal campus',[[0,'Qualsiasi distanza'],...[5,10,15,20].map(t=>[t,'Entro '+t+' min'])],query.walk)}<label class="fx-check"><input type="checkbox" name="fvonly" ${query.only?'checked':''}>Solo locali salvati</label>${btn('fvApply','Mostra risultati','fx-action')}${btn('fvClear:all','Azzera i filtri','fx-text')}</div>`,'fx-dialog')
 }
 function setMax(x){query={...emptyQuery(),limit:x};refresh()}
 Object.assign(actions,{
  fvFilter:filters,
  fvApply(){const field=s=>$('[name="fv'+s+'"]',modal);query.week=Number(field('week').value);query.hr=Number(field('hr').value);query.limit=Number(field('max').value);query.walk=Number(field('walk').value);query.only=field('only').checked;closeBox();refresh();exploreFocus()},
  fvClear(k){if(k==='all')query=emptyQuery();else{const name=['week','hr','limit','walk','only'][k];query[name]=emptyQuery()[name]}closeBox();refresh()},
  fvCategory(k,_,b){query.cat=k;refresh();b.focus({preventScroll:true})},
  fvValid(i){i=Number(i);const d=chosenDay(i);if(!V[i].days.includes(d))dayByPlace[i]=next(i,d);visit[i]=V[i].start;$$(`[data-week="${i}"]`).forEach(b=>b.outerHTML=datePick(i));onChoice(i,chosenDay(i));$('.fv-elig .usepass')?.focus({preventScroll:true})},
  fvPhoto(k){const i=pageIndex;currentImg=wrap(currentImg+Number(k),V[i].photos.length);$('.fv-detail-img').outerHTML=photoBox(i);$('[data-a="fvPhoto:'+k+'"]')?.focus({preventScroll:true})},
  fvThumb(k){currentImg=Number(k);$('.fv-detail-img').outerHTML=photoBox(pageIndex);$('[data-a="fvThumb:'+k+'"]')?.focus({preventScroll:true})}
 })
 document.addEventListener('input',e=>{if(e.target.id==='fv-q'){query.q=e.target.value;refresh()}})
 document.addEventListener('change',e=>{
  if(e.target.id==='fv-sort'){query.sort=e.target.value;refresh('#fv-sort')}
  if(e.target.name==='fv-ora'){visit[pageIndex]=Number(e.target.value);onChoice(pageIndex,chosenDay(pageIndex))}
 })
 document.addEventListener('keydown',e=>{if(e.target.id==='fv-q'&&e.key==='Enter')$('#fv-result a')?.focus()})
 function elig(i){
  const d=chosenDay(i),v=V[i],h=hAt(i),good=v.days.includes(d)
  const guide=!good?`Scegli il prossimo giorno disponibile.`:unknown(i)?'Chiedi conferma al banco.':!inWindow(i,h)?`Alle ${orario(h)} sei fuori fascia.`:'Offerta prevista per una persona.'
  const ok=good&&!unknown(i)&&inWindow(i,h)
  return `<div class="fv-elig"><p class="${ok?'':'fv-outside'}" aria-live="polite">${I(ok?'check-circle-fill':'info')}${guide}</p>${ok?usePass(i):good&&unknown(i)?btn('fvUnknown','Verifica le condizioni','cta full'):btn('fvValid:'+i,(!good?days[next(i,d)]+' alle ':'Scegli le ')+orario(v.start)+' '+I('arrow-right'),'cta full')}</div>`
 }
 actions.fvUnknown=()=>box('Libri di seconda mano',`<p>Capitolo applica il 10% sull’usato. Chiedi il prezzo del volume e la fascia oraria prima di presentare la card.</p>${btn('pass:6','Guarda il facsimile','fx-action')}`)
 function onChoice(i,d){
  if($('.fv-elig'))$('.fv-elig').outerHTML=elig(i)
  if($('[name="fv-ora"]'))$('[name="fv-ora"]').value=hAt(i)
 }
 function photoBox(i){
  const v=V[i],k=currentImg
  return `<div class="fv-detail-img"><div class="fv-shot">${btn('photo:'+i+':'+k,pic(v.photos[k],'',v.n+' · '+v.type),'fv-large','Ingrandisci '+v.n)}<span class="fv-foto-count">${id2(k+1)} / ${id2(v.photos.length)}</span>
  <div class="fv-img-arrows">${circle('fvPhoto:-1','arrow-left','Foto precedente')}${circle('fvPhoto:1','arrow-right','Foto successiva')}</div></div>
  <div class="fv-photos">${v.photos.map((key,j)=>btn('fvThumb:'+j,pic(key,'','',true),'','Scegli la foto '+(j+1),`aria-pressed="${j===k}"`)).join('')}${circle('photo:'+i+':'+k,'arrows-out','Apri galleria completa')}</div></div>`
 }
 function venue(i){
  const v=V[i];currentImg=0
  if(query.week>=0)dayByPlace[i]=query.week
  if(query.hr>=0)visit[i]=query.hr
  const right=`<section class="fv-detail-copy fv-arrive">
  <div class="line"><div class="carbon-label">${I(glyphs[i])} ${v.type} <b>/</b> ${v.area}</div><div class="row">${circle('fvShare:'+i,'share-network','Condividi il locale')}${heart(i)}</div></div>
  <h1>${v.n}</h1>${locationLine(i)}
  <div class="fv-detail-deal"><div class="fv-detail-total">${unknown(i)?'<strong>Al banco</strong>':`<strong>${money(i)}</strong><s>${eur(v.price)}</s>`}<span>${discount(i)}</span></div>
  <h2>${v.product}</h2><p>${v.rule}</p></div>
  <div class="fv-times"><div class="line"><h3>Quando vuoi andare?</h3>${unknown(i)?'':select('fv-ora','Ora',checkHours.slice(1),hAt(i))}</div>${datePick(i)}${elig(i)}</div>
  </section>`
  return `<div class="fv-shell fv-detail">${header()}<main>
  <div class="fv-backbar">${back('Torna alla home')}${linkTo('catalogo','Tutti i locali '+I('arrow-up-right'))}</div>
  <div class="fv-detail-main">${right}${photoBox(i)}</div>
  <div class="fv-detail-side"><div><h2>Il locale</h2><p>${v.desc} ${v.extra}.</p></div><div>${btn('city:'+i,I('map-trifold')+'Vedi sulla mappa','fx-hollow')}${btn('fvPlan:'+i,I('calendar-plus')+'Organizza la visita','fx-hollow')}</div></div>
  <div class="fv-other"><h2>Potrebbe piacerti</h2><div class="fv-place-grid">${places.filter(x=>x!==i).sort((a,b)=>Number(V[b].cat===v.cat)-Number(V[a].cat===v.cat)||V[a].walk-V[b].walk).slice(0,4).map(tile).join('')}</div></div>
  </main></div>`
 }
 if(recent){ui.validAt=(i,d)=>!unknown(i)&&meets(i,d,hAt(i));ui.visitAt=()=>orario(hAt(pageIndex))}
 return {apply:q=>{query={...emptyQuery(),...q};visit={};refresh()},clearBudget:l=>{if(query.limit===l)query.limit=0},picked:()=>({...query}),savedOnly:()=>query.only,header,logo,symbol,linkTo,bottom,browser,endNote,setMax,venue,onChoice,orario,norm,amount,select,checkDays,checkHours,unknown,hAt,meets,next,list,refresh,tile,viewed,reset:()=>{query=emptyQuery();visit={}},choose:(i,d,h)=>{query.week=-1;query.hr=-1;dayByPlace[i]=d;visit[i]=h},get entered(){return entered},set entered(x){entered=x}}
})()

