
'use strict';
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s))
const root=document.documentElement,app=$('#app'),modal=$('#dialog'),frame=parent!==window
const num=+root.dataset.style, design=PROGETTO[num], V=LUOGHI, places=V.map((_,i)=>i), allDays=[1,2,3,4,5,6,0], days=['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato']
const categories=['Tutti','Cibo','Cultura','Musica','Sport'],glyphs=['pizza','coffee','film-slate','music-notes','barbell','bowl-food','book-open','ice-cream']
const id2=n=>String(n).padStart(2,'0'), titleCase=s=>s[0].toUpperCase()+s.slice(1),wrap=(n,length)=>(n%length+length)%length
const photoSrc=(name,small=false)=>'risorse/foto/'+name+(small&&!['pranzo','portici','spicchio','miniatura','studenti','corsa','rituale'].includes(name)?'-s':'')+'.webp'
const pic=(name,cls='',alt='',small=false)=>`<img class="${cls}" alt="${alt}" src="${photoSrc(name,small)}" draggable="false" decoding="async">`
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const I=(k)=>{if(!SEGNI[k])console.warn('Icona mancante',k);return SEGNI[k]||''}
const btn=(a,html,cls='',aria='',other='')=>`<button type="button" class="${cls}" data-a="${a}"${aria?' aria-label="'+esc(aria)+'"':''} ${other}>${html}</button>`
const link=(id,text,cls='',aria='')=>`<a href="#locale/${id}" class="${cls}" data-locale="${id}"${aria?' aria-label="'+esc(aria)+'"':''}>${text}</a>`
const circle=(a,icon,label,cls='')=>btn(a,I(icon),'circle '+cls,label,`title="${esc(label)}"`)
const row=(content,cls='')=>`<div class="row ${cls}">${content}</div>`
const go=(i,text='Vedi offerta',cls='')=>link(i,text+I('arrow-up-right'),'cta '+cls)
const price=i=>Math.round((V[i].kind==='pct'?V[i].price*(1-V[i].amount/100):V[i].price-V[i].amount)*100)/100
const eur=n=>Number(n).toLocaleString('it-IT',{maximumFractionDigits:2,minimumFractionDigits:Number.isInteger(+n)?0:2})+' €'
const less=i=>eur(V[i].price-price(i)),money=i=>eur(price(i))
const discount=i=>V[i].kind==='gift'?'Omaggio':`−${V[i].amount}${V[i].kind==='pct'?'%':' €'}`
const when=i=>ui.noHours?.(i)?'Orario da confermare':`${id2(V[i].start)}:00–${id2(V[i].end)}:00`,period=i=>V[i].days.length===7?'Ogni giorno':days[V[i].days[0]].slice(0,3)+'–'+days[V[i].days.at(-1)].slice(0,3)
const hours=i=>`${period(i)} · ${when(i)}`, unit=i=>V[i].kind==='gift'?'Una porzione':'Per persona'
const duration=i=>V[i].walk+' min a piedi'
const today=new Date().getDay()
const storeGet=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('fv-demo-'+k))??fallback}catch{return fallback}}
const storeSet=(k,x)=>{try{localStorage.setItem('fv-demo-'+k,JSON.stringify(x))}catch{}}
let saved=new Set((Array.isArray(storeGet('luoghi',[]))?storeGet('luoghi',[]):[]).filter(i=>places.includes(i)))
let quiet=matchMedia('(prefers-reduced-motion: reduce)').matches||storeGet('pausa',false),pageIndex=-1,filter='Tutti',homeY=0,activeFocus=null,dayByPlace={},modalPhoto=0,toastTimer,stopScene
const ui={}; const actions={}
const runMotion=()=>{root.classList.toggle('quiet',!!quiet);$$('[data-a="motion"]').forEach(b=>{b.innerHTML=I(quiet?'play':'pause');b.title=quiet?'Avvia animazioni':'Pausa animazioni';b.setAttribute('aria-label',b.title)})}
function mark(label='Fvegos'){return `<a class="brand" href="#home" aria-label="Fvegos, home"><span class="emblem"></span><span>${label}</span></a>`}
const pin=()=>btn('city',I('map-pin')+'Palermo','cityBtn')
const heart=i=>btn('save:'+i,I(saved.has(i)?'heart-fill':'heart'),'circle favorite',saved.has(i)?'Rimuovi dai salvati':'Salva '+V[i].n,`aria-pressed="${saved.has(i)}"`)
const motion=()=>circle('motion',quiet?'play':'pause',quiet?'Avvia animazioni':'Pausa animazioni','motion')
const search=()=>circle('search','magnifying-glass','Cerca locali e offerte','findBtn')
const navCard=(label='La mia card')=>btn('pass',I('cardholder')+label,'passBtn')
const menu=()=>circle('menu','list','Menu','menuBtn')
function nav(cls='',middle=''){
 return `<header class="nav ${cls}">${mark()}${middle||`<nav>${btn('explore','Esplora')}${btn('saved','Salvati')}${btn('how','Come funziona')}</nav>`}<div class="tools">${search()}${navCard()}${menu()}</div></header>`
}
function back(text='Tutti i locali'){return `<a class="back" href="#home">${I('arrow-left')}${text}</a>`}
function footer(){
 return `<footer class="end"><div>${mark()}<span class="footnote">Anteprima per studenti · Palermo</span></div><div class="end-links">${btn('how','Come funziona')}${btn('saved','Salvati')}${btn('search','Cerca')}${btn('pass','Card demo')}${motion()}</div><div class="disclaimer"><span>Locali, prezzi, indirizzi e distanze di esempio. La card è un facsimile.</span><a href="index.html#proposte" target="_top">Galleria delle proposte ${I('arrow-up-right')}</a></div></footer>`
}
function pricePair(i){if(ui.noPrice?.(i))return '<span class="askPrice">Prezzo al banco</span>';return `<span class="pair"><s>${eur(V[i].price)}</s><b>${money(i)}</b></span>`}
const chosenDay=i=>dayByPlace[i]??(V[i].days.includes(today)?today:V[i].days[0])
function datePick(i){
 const v=V[i],d=chosenDay(i)
 return `<div class="validity" data-week="${i}"><div class="days">${allDays.map(n=>btn('day:'+i+':'+n,days[n].slice(0,3),v.days.includes(n)?'day-ok':'day-off',days[n]+(v.days.includes(n)?', offerta prevista':', offerta esclusa'),`aria-pressed="${n===d}"`)).join('')}</div>
 <div class="date-result" aria-live="polite">${I('clock')}<span>${days[d]}${v.days.includes(d)?' · '+when(i):' · Sconto non previsto'}</span></div></div>`
}
function usePass(i,label='Mostra la card'){return btn('pass:'+i,I('cardholder')+label,'cta usepass')}
function locationLine(i){return btn('city:'+i,I('map-pin')+`<span>${V[i].address} · ${duration(i)}</span>`+I('arrow-up-right'),'routeBtn')}
function details(i,cls=''){
 const v=V[i]
 return `<section class="conditions ${cls}"><div class="line"><h2>${v.offer}</h2>${heart(i)}</div><div class="product">${v.product}${pricePair(i)}</div><p class="rule">${v.rule}</p>${datePick(i)}${usePass(i)}</section>`
}
function gallery(i,cls=''){
 const v=V[i]
 return `<div class="gallery ${cls}">${v.photos.map((p,j)=>btn('photo:'+i+':'+j,pic(p,'',v.n+' · Foto '+(j+1),j!==0)+(j===0?`<span>${I('images')} ${v.photos.length} foto</span>`:''),'g-img','Apri foto '+(j+1)+' di '+v.n)).join('')}</div>`
}
function placeText(i){return `<div class="about-place"><h3>${V[i].type} · ${V[i].area}</h3><p>${V[i].desc} ${V[i].extra}.</p>${locationLine(i)}</div>`}
function more(i,ids=places){
 return `<section class="more"><div class="line"><h2>Altri posti a Palermo</h2>${btn('search','Cerca '+I('magnifying-glass'),'back')}</div><div class="more-grid">${ids.filter(k=>i!==k).slice(0,3).map(k=>compact(k)).join('')}</div></section>`
}
function compact(i){const v=V[i];return link(i,pic(v.photos[0],'',v.type,true)+`<span><b>${v.n}</b><small>${v.offer}</small><small>${hours(i)}</small></span>`+I('arrow-up-right'),'compact')}
function catbar(){return `<div class="cats">${categories.map(k=>btn('cat:'+k,k,'cat','',`aria-pressed="${filter===k}"`)).join('')}</div>`}
function tiles(ids=places){
 return ids.map(i=>{const v=V[i];return `<article data-cat="${v.cat}" class="tile" ${filter!=='Tutti'&&v.cat!==filter?'hidden':''}>${link(i,`<div class="t-photo">${pic(v.photos[0],'','',true)}<strong>${discount(i)}</strong></div><div class="t-info"><small>${v.type} · ${duration(i)}</small><h3>${v.n}</h3><div class="line"><span>${v.offer}</span>${I('arrow-up-right')}</div><small>${hours(i)}</small></div>`)}${heart(i)}</article>`}).join('')
}
function explore(label='Esplora Palermo',ids=places){return `<section class="explore" id="esplora"><div class="line"><h2>${label}</h2>${search()}</div>${catbar()}<div class="tile-grid">${tiles(ids)}</div></section>`}
function showToast(t){let el=$('.toast');clearTimeout(toastTimer);el.innerText=t;el.hidden=false;toastTimer=setTimeout(()=>el.hidden=true,2300)}
function drawSaved(){
 $$('[data-a^="save:"]').forEach(b=>{const i=+b.dataset.a.split(':')[1];b.innerHTML=I(saved.has(i)?'heart-fill':'heart');b.setAttribute('aria-pressed',String(saved.has(i)));b.setAttribute('aria-label',saved.has(i)?'Rimuovi dai salvati':'Salva '+V[i].n)})
 $$('[data-count]').forEach(x=>x.textContent=saved.size)
}
function box(title,inner,cls=''){
 if(!modal.open)activeFocus=document.activeElement
 modal.className=cls;modal.innerHTML=`<div class="modal-head"><h2 id="modal-heading">${title}</h2>${circle('close','x','Chiudi')}</div><div class="modal-body">${inner}</div>`
 if(!modal.open)modal.showModal();else modal.querySelector(".modal-head button")?.focus({preventScroll:true})
 document.body.classList.add('dialog-open');modal.scrollTop=0
}
function closeBox(){if(modal.open)modal.close()}
modal.addEventListener('close',()=>{document.body.classList.remove('dialog-open');if(activeFocus?.isConnected)activeFocus.focus({preventScroll:true});activeFocus=null})
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeBox()}})
function showPass(i){
 const v=V[i],d=v?chosenDay(i):null,unknown=!!(v&&ui.noHours?.(i)&&v.days.includes(d)),valid=v&&(ui.validAt?ui.validAt(i,d):v.days.includes(d))
 const verdict=v?`<p class="pass-status ${valid?'':'pass-out'}">${I(valid?'calendar-check':'clock')} ${days[d]}${ui.visitAt?' · '+ui.visitAt():''} · ${unknown?'Orario da confermare':valid?'Sconto previsto':'Sconto non previsto'}</p>`:''
 box('La mia card',`<div class="demo-card"><div class="line"><strong><span class="emblem"></span>Fvegos</strong>${I('graduation-cap')}</div><div><span>CARD STUDENTI</span><strong>FACSIMILE</strong></div><span>Palermo · Solo per dimostrazione</span></div>${v?`<div class="pass-deal"><div class="line"><h3>${v.n}</h3>${pricePair(i)}</div>${v.offer} · Per persona<br><b>${hours(i)}</b>${verdict}<p>${v.rule}</p></div>`:''}<p>${v&&!valid?'Verifica giorni e orari nella scheda prima di andare al locale.':'Mostra la card digitale al personale prima di pagare.'} Questa anteprima non dà diritto a sconti.</p>${btn('close','Ho capito','cta full')}`,'wallet')
}
function photo(i,j){
 const v=V[i],k=wrap(j,v.photos.length);modalPhoto={i,k}
 box(v.n,`<div class="large-photo">${pic(v.photos[k],'','Foto di '+v.n)}</div><div class="line photobar">${circle('photo:'+i+':'+(k-1),'arrow-left','Foto precedente')}<span>${k+1} / ${v.photos.length}</span>${circle('photo:'+i+':'+(k+1),'arrow-right','Foto successiva')}</div>`,'lightbox')
}
function showSaved(){
 box('Locali salvati',saved.size?`<div class="modal-rows">${[...saved].map(i=>`<div class="savedrow">${compact(i)}${heart(i)}</div>`).join('')}</div>`:`<div class="empty">${I('heart')}<h3>Tieni qui i posti che ti piacciono</h3><p>Tocca il cuore accanto a un locale per ritrovarlo qui.</p>${btn('search','Trova un locale','cta')}</div>`)
}
function showSearch(){
 box('Cerca a Palermo',`<label class="searchInput">${I('magnifying-glass')}<input type="search" aria-label="Locale, zona o categoria" placeholder="Pizza, cinema, Pratello…" maxlength="60" autocomplete="off"></label><div class="search-list modal-rows" aria-live="polite"></div>`)
 const inp=$('.searchInput input');inp.focus()
 const update=()=>{const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').trim()
 const list=places.filter(i=>norm([V[i].n,V[i].type,V[i].area,V[i].tag,V[i].cat,V[i].address,V[i].product,V[i].offer,'Palermo'].join(' ')).includes(norm(inp.value)))
 $('.search-list').innerHTML=list.map(compact).join('')||`<div class="empty"><h3>Prova un’altra ricerca</h3><p>Puoi cercare una zona o un tipo di locale, ad esempio “cinema”.</p>${btn('search','Mostra tutti','cta')}</div>`}
 inp.oninput=update;inp.onkeydown=e=>{if(e.key==='Enter')$('.search-list a')?.click()}; update()
}
function showCity(i){
 const v=V[i]
 box(v?v.n:'Palermo',`<div class="cityPic">${pic('miniatura','','Illustrazione della città')}</div>${v?`<h3>${v.address} · ${v.area}</h3><p>${duration(i)} dal campus. ${v.extra}.</p>`:'<p>Per questa anteprima abbiamo scelto Palermo. Le distanze partono da un campus di esempio.</p>'}<p class="detail-note">Illustrazione indicativa. Gli indirizzi e i tempi di percorrenza sono simulati.</p>${v?btn('close','Torna alla scheda','cta full'):btn('search','Vedi gli 8 locali','cta full')}`)
}
function showInfo(){
 box('Come funziona',`<div class="steps">${[['graduation-cap','Usa il codice della scuola','L’istituto o l’associazione universitaria ti fornisce un codice riservato per l’abbonamento.'],['compass','Scegli un locale','Controlla nella scheda cosa comprende lo sconto, per chi vale e in quali orari.'],['cardholder','Mostra la card','Apri la tessera e mostrala al personale prima di pagare.']].map(([icon,title,body])=>`<div>${I(icon)}<div><h3>${title}</h3><p>${body}</p></div></div>`).join('')}</div><p class="detail-note">In questa demo puoi provare la card. L’abbonamento e i pagamenti restano disattivati.</p>${btn('pass','Apri la card demo','cta full')}`)
}
