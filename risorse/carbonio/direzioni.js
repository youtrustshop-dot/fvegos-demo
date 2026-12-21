

'use strict'
const nuovaSerie=num>=17
const FVscena={fin:Math.max(0,Math.min(2,Number(storeGet('metallo',0))||0)),night:1,city:/^#citta\/[0-7]$/.test(location.hash)?Number(location.hash.at(-1)):0,budget:8,ticket:0,post:0,slide:0}
const finiture=['Grafite','Argento','Laguna']
const notti=[
 {when:'13:00',type:'Pranzo',img:'tavola',venue:0,body:'La pizza del giorno sotto i portici.',t:'Ci vediamo',em:'a pranzo?',alt:'Una fetta di pizza appena sfornata.'},
 {when:'19:30',type:'Cinema',img:'notte',venue:2,body:'Un film al Cinema Astra con la tua card.',t:'Bologna',em:'dopo le lezioni.',alt:'Tre amici all’uscita del cinema sotto i portici di Bologna.'},
 {when:'21:30',type:'Concerto',img:'palco',venue:3,body:'Musica dal vivo in Bolognina.',t:'Sotto',em:'il palco.',alt:'Una cantante sul palco di un piccolo club.'}
]
const posters=[3,0,2,4,1,5,6,7]
const copertine=['tavola','rituale','cinema2','palco','corsa','ramen','book2','ice2']
const posterText=[['Pizza','del giorno'],['Un caffè','al volo'],['Luci','in sala'],['Sotto','il palco'],['Al tuo','ritmo'],['Ora di','ramen'],['Tra le','pagine'],['Panna','extra']]
const clickArrow=(kind='arrow-up-right')=>`<span class="fva-circle">${I(kind)}</span>`
const fvCta=(a,t,ic='arrow-right',cl='')=>btn(a,`<span>${t}</span>`+clickArrow(ic),'fva-cta '+cl)
const fvFull=(i,t,cl='')=>link(i,`<span>${t}</span>`+clickArrow(),'fva-cta '+cl)
const tabFV=(a,v,html,active,aria='')=>btn(a+':'+v,html,'',aria,`aria-pressed="${active}"`)
function fvMetalHero(){
 return `<div class="lega">
 <div class="lega-intro fv-arrive">
 <div class="carbon-label"><span class="pulse-dot"></span> Card studenti <b>/</b> Bologna</div>
 <h1>La tua città<br><em>costa meno.</em></h1>
 <p>Una pizza a ${money(0)}, un film a ${money(2)}. Trova uno sconto e mostra la tua card prima di pagare.</p>
 <div class="row">${fvCta('explore','Esplora i locali','arrow-down')}${btn('how',I('play-fill')+'Come funziona','fv-more')}</div>
 </div>
 <div class="lega-oggetto">
 <div class="lega-light"></div>
 <div class="lega-plane"><div class="lega-float"><button type="button" class="fvc-model" aria-label="Gira la card per vedere il retro" data-a="gira" aria-pressed="false">
 ${[0,1,2,3,4,5].map(i=>`<span class="fvc-edge" style="--lv:${i}"></span>`).join('')}
 <span class="fvc-reverse"><canvas width="1422" height="892" aria-hidden="true"></canvas></span><span class="fvc-obverse"><canvas width="1422" height="892" aria-hidden="true"></canvas></span>
 </button></div></div>
 <div class="lega-tools"><div class="lega-material" role="group" aria-label="Finitura della card">${finiture.map((n,k)=>tabFV('materiale',k,`<i class="sw${k}"></i>`,FVscena.fin===k,n)).join('')}<span id="lega-choice" aria-live="polite">${finiture[FVscena.fin]}</span></div>
 <i></i>${btn('gira',I('arrows-clockwise')+'<span>Gira la card</span>','lega-flip')}</div>
 </div>
 </div>
 <div class="fv-filiera"><div class="carbon-label">In evidenza</div>${[0,2,3].map(i=>link(i,`${pic(V[i].photos[0],'','',true)}<div class="fv-name"><strong>${V[i].n}</strong><small>${V[i].type}</small></div><b>${discount(i)}</b>${I('arrow-up-right')}`)).join('')}</div>`
}
function fvNightText(){
 const j=FVscena.night,{when,type,img,venue:i,body,t,em,alt}=notti[j]
 return `<div class="night-text fv-arrive"><div class="carbon-label"><span class="pulse-dot"></span> Bologna <b>/</b> ${when}</div>
 <h1>${t}<br><em>${em}</em></h1><p>${body}</p>${fvFull(i,V[i].n+' · '+money(i))}</div>`
}
function fvNight(){
 const j=FVscena.night
 return `<div class="fvn-stage"><div class="fvn-slides">${notti.map((n,k)=>`<div class="fvn-slide ${j===k?'is-active':''}" aria-hidden="${j!==k}">${pic(n.img,'',n.alt)}</div>`).join('')}</div>
 <div class="fvn-content" aria-live="polite">${fvNightText()}</div>
 <div class="fvn-controls"><div class="fvn-bands" role="group" aria-label="Scena della giornata">${notti.map((n,k)=>tabFV('notte',k,`<b>${n.when}</b> <span>${n.type}</span><i></i>`,j===k,n.type+' alle '+n.when)).join('')}</div>
 <div class="fvn-details">${btn('how','Come usare la card '+I('arrow-up-right'),'fv-more')}<div class="fvn-prev">${circle('passanotte:-1','arrow-left','Scena precedente')}${circle('passanotte:1','arrow-right','Scena successiva')}</div></div>
 </div></div>`
}
function fvCitySpot(){
 const i=FVscena.city,v=V[i]
 return `<div class="fvt-spot-inner">${link(i,pic(v.photos[0],'','',true)+`<div><small>${duration(i)} · ${v.area}</small><h2>${v.n}</h2><p>${v.offer}</p></div>`+clickArrow(),'fvt-link')}${heart(i)}</div>`
}
function fvTown(){
 return `<div class="fvt-stage">
 <div class="fvt-caption fv-arrive"><div class="carbon-label">${I('map-pin')} Bologna <b>/</b> ${V.length} locali</div><h1>A due passi<br><em>dal campus.</em></h1>
 <p>Scegli un’insegna sulla mappa per vedere lo sconto e il tempo a piedi.</p>
 <div class="fvt-spot" aria-live="polite">${fvCitySpot()}</div>
 <div class="fvt-choices">${circle('pinStep:-1','caret-left','Locale precedente')}<span><b data-town-count>${id2(FVscena.city+1)}</b> / ${id2(places.length)}</span>${circle('pinStep:1','caret-right','Locale successivo')}${btn('explore',I('list-bullets')+'Vedi elenco','fv-more')}</div></div>
 <div class="fvt-map">
 <div class="fvt-content"><canvas class="fvt-canvas" aria-hidden="true"></canvas><div class="fvt-pins">
 ${places.map(i=>btn('pin3d:'+i,`<i>${I(glyphs[i])}</i><span>${V[i].n}</span>`,'fvt-pin',V[i].n+', '+duration(i),`style="--ix:${i}" aria-pressed="${i===FVscena.city}"`)).join('')}<span class="fvt-campus">Campus</span></div></div>
 <div class="fvt-dock"><span class="town-instruct">${I('hand-swipe-left')}<span>Trascina per ruotare</span></span><div>${circle('townZoom:-1','minus','Allontana la mappa')}${circle('townZoom:1','plus','Avvicina la mappa')}${circle('townZoom:0','crosshair','Ripristina prospettiva')}</div></div></div>
 </div>`
}
function fvTckList(){return places.filter(i=>i!==6&&price(i)<=FVscena.budget).sort((a,b)=>price(b)-price(a)||a-b)}
function fvTckPaper(){
 const ids=fvTckList(),k=wrap(FVscena.ticket,ids.length||1),i=ids[k],v=V[i]
 return v?`<div class="paper-text"><div class="fvr-stamp">${FVsite.symbol()}<b>Fvegos</b></div>
 <div class="fvr-divider"></div><small>BOLOGNA <b>${id2(k+1)} / ${id2(ids.length)}</b></small>
 <h2>${v.n}</h2><p>${v.product}</p>
 <div class="fvr-lines"><span>Prezzo</span><s>${eur(v.price)}</s><span>${v.kind==='gift'?'Panna inclusa':'Sconto Fvegos'}</span><b>−${less(i)}</b></div>
 <div class="fvr-divider"></div>
 <div class="fvr-total">Con la card <strong>${money(i)}</strong></div><div class="fvr-dates">${hours(i)}</div>
 ${link(i,'Apri l’offerta '+I('arrow-up-right'),'fvr-open')}
 <div class="fvr-bars" aria-hidden="true"></div></div>`:`<div class="paper-text"><h2>Aumenta il budget</h2><p>Prova il primo importo disponibile.</p>${btn('resetBudget','Cambia importo')}</div>`
}
function fvReceipt(){
 return `<div class="fvr-stage">
 <div class="fvr-content fv-arrive"><div class="carbon-label">${I('wallet')} Budget <b>/</b> A persona</div>
 <h1>Quanto vuoi <br>spendere?</h1>
 <div class="fvr-pick">${circle('ticketEuro:-1','minus','Un euro in meno')}<output for="fv-euro" id="fv-euro-amount"><strong>${FVscena.budget}</strong> €</output>${circle('ticketEuro:1','plus','Un euro in più')}</div>
 <div class="fvr-ruler"><div class="fvr-ticks"></div><input id="fv-euro" type="range" min="3" max="15" step="1" value="${FVscena.budget}" aria-label="Budget massimo in euro"><div class="fvr-range">${[3,6,9,12,15].map(t=>btn('ticketSet:'+t,t+' €')).join('')}</div></div>
 <div class="row">${fvCta('ticketExplore','Vedi le offerte','arrow-down')}${btn('how','Come funziona '+I('arrow-up-right'),'fv-more')}</div></div>
 <div class="fvr-printer">
 <div class="fvr-base"><div class="fvr-disp"><span><i></i> Fvegos</span><b>01</b></div><div class="fvr-mouth"></div></div>
 <div class="paper-slot"><div class="fvr-paper" aria-live="polite">${fvTckPaper()}</div></div>
 <div class="fvr-next">${circle('ticketStep:-1','caret-left','Scontrino precedente')}<span class="fvr-idx"></span>${circle('ticketStep:1','caret-right','Scontrino successivo')}</div></div></div>`
}
function posterPiece(i,j,active){
 const v=V[i]
 return `<button type="button" class="poster poster${i}" data-a="showPoster:${j}" style="--index:${j}" aria-label="${active?'Apri ':'Metti al centro '}${v.n}" aria-pressed="${active}">${pic(copertine[i],'','')}<span class="poster-content"><span class="poster-no">${FVsite.symbol()}<b>${id2(j+1)} / 08</b></span><span class="poster-writing">${posterText[i][0]}<br><em>${posterText[i][1]}</em></span><span class="poster-foot">${v.n}<b>${discount(i)}</b></span></span></button>`
}
function posterFoot(){
 const i=posters[FVscena.post],v=V[i]
 return `<div class="fvp-details"><span><b>${v.n}</b> <em>${v.area}</em></span><small>${v.offer} · ${hours(i)}</small></div>${fvFull(i,i===6?'Scopri il locale':'Vedi l’offerta · '+money(i))}`
}
function fvPosters(){
 return `<div class="fvp-stage"><div class="fvp-copy fv-arrive"><div class="carbon-label"><i class="pulse-dot"></i> A Bologna <b>/</b> 08 locali</div><h1>Cosa ti va <span>di <em>fare?</em></span></h1></div>
 <div class="fvp-shelf" tabindex="0" role="group" aria-label="Locandine, sfoglia con le frecce sinistra e destra">${posters.map((i,j)=>posterPiece(i,j,j===FVscena.post)).join('')}
 <div class="fvp-step">${circle('postStep:-1','arrow-left','Manifesto precedente')}${circle('postStep:1','arrow-right','Manifesto successivo')}</div></div>
 <div class="fvp-toolbar"><div class="fvp-pages">${posters.map((i,j)=>tabFV('postSelect',j,`<i></i>`,j===FVscena.post,'Scegli '+V[i].n)).join('')}</div>
 <div class="fvp-active" aria-live="polite">${posterFoot()}</div></div></div>`
}
ui.home=()=>`<div class="fv-shell fv-home">${FVsite.header()}<main><section class="fv-hero" aria-label="In primo piano">${[fvMetalHero,fvNight,fvTown,fvReceipt,fvPosters][num-17]()}</section>${FVsite.browser()}${FVsite.endNote()}</main></div>`
ui.venue=i=>FVsite.venue(i)
ui.mount=i=>FVmotion.attach(i)
ui.motion=x=>FVmotion.quiet(x)
ui.noPrice=i=>i===6
ui.noHours=i=>i===6
ui.onday=(i,d)=>FVsite.onChoice(i,d)

