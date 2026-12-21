
const weekdays=['Dom','Lun','Mar','Mer','Gio','Ven','Sab']
let pick5=-1,order5='distance'
function frame5(content){
 return `<div class="dash"><aside class="side5">${mark()}<small>La tua città</small>${btn('city',I('map-pin-line')+'Bologna'+I('caret-down'),'where5')}<small>Navigazione</small>
 <a href="#home" class="selected5">${I('squares-four')} Esplora</a>${btn('saved',I('heart')+' Salvati <span data-count>'+saved.size+'</span>')}${btn('pass',I('cardholder')+' La mia card')}${btn('how',I('info')+' Come funziona')}
 <div class="help5">${I('graduation-cap')}<b>Studi a Bologna?</b><p>Scopri come ottenere la card dal tuo istituto.</p>${btn('how','Guida alla card '+I('arrow-right'))}</div></aside>
 <main class="desk5"><header>${mark()}${btn('search',I('magnifying-glass')+'<span>Cerca tra le convenzioni</span><kbd>/</kbd>','search5','Cerca locali')}${navCard()}${menu()}</header>${content}</main></div>`
}
function sorted5(){return [...places].sort((a,b)=>order5==='distance'?V[a].walk-V[b].walk:order5==='price'?price(a)-price(b):V[a].n.localeCompare(V[b].n,'it'))}
function result5(){
 const ids=sorted5().filter(i=>(filter==='Tutti'||V[i].cat===filter)&&(pick5===-1||V[i].days.includes(pick5)))
 return `<div class="counter5"><b>${ids.length} ${ids.length===1?'locale':'locali'}</b><label>Ordina per <select id="sort5" aria-label="Ordina i locali">${[['distance','Distanza'],['price','Prezzo con card'],['name','Nome']].map(([k,s])=>`<option value="${k}" ${order5===k?'selected':''}>${s}</option>`).join('')}</select></label></div><div class="tile-grid">${tiles(ids)}</div>${ids.length?'':`<div class="empty5"><h2>Cambia giorno o categoria</h2><p>Con questi filtri non ci sono convenzioni attive.</p>${btn('reset5','Mostra tutte le offerte','cta')}</div>`}`
}
ui.home=()=>frame5(`<div class="heading5"><div><div class="label">${I('map-pin')} Bologna · Zona universitaria</div><h1>Esplora i locali</h1></div>${btn('saved',I('heart')+' I miei salvati','back')}</div><div class="quick5">${link(0,`${pic('pizza2','','')}<div><small>SCELTA DEL CAMPUS</small><h2>Forno Lento</h2><span>20% sulla pizza · Lun–Ven</span><b>Vedi l’offerta ${I('arrow-right')}</b></div>`,'panel5')}
 <aside class="calendar5"><div class="line"><strong>${I('calendar-blank')} Giorno dell’offerta</strong>${btn('wd:-1','Tutti','all5')}</div><div class="days5">${allDays.map(d=>btn('wd:'+d,weekdays[d],'',days[d],`aria-pressed="${d===pick5}"`)).join('')}</div>
 <small id="picked5">${pick5<0?'Tutta la settimana':days[pick5]+' · Offerte valide nel giorno scelto'}</small></aside></div>
 <div id="esplora">${catbar()}<div id="result5" aria-live="polite">${result5()}</div></div>`)
function refresh5(){if(!$('#result5'))return;$('#result5').innerHTML=result5();$('#sort5').onchange=e=>{order5=e.target.value;refresh5()}}
actions.wd=k=>{pick5=+k;$$('[data-a^="wd:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a==='wd:'+k)));$('#picked5').innerText=pick5<0?'Tutta la settimana':days[pick5]+' · Offerte valide nel giorno scelto';refresh5()}
actions.reset5=()=>{doAction('cat:Tutti');actions.wd('-1')}
ui.onfilter=refresh5
ui.mount=i=>{if(i===-1)refresh5()}
ui.venue=i=>{const v=V[i];if(pick5>=0)dayByPlace[i]=pick5;return frame5(`<div class="venue-nav">${back('Elenco locali')}${btn('saved',I('heart')+' Salvati','back')}</div><div class="split5"><div class="rail5"><h3>Cambia locale</h3>${sorted5().map(j=>link(j,`${pic(V[j].photos[0],'','',true)}<span>${V[j].n}<small>${discount(j)} · ${V[j].walk} min</small></span>`,j===i?'focus5':'')).join('')}</div><article class="profile5"><div class="line"><div><div class="label">${v.type} · ${v.area}</div><h1>${v.n}</h1></div>${btn('city:'+i,I('map-pin')+' '+v.walk+' min','walk5')}</div>${gallery(i)}${details(i)}${placeText(i)}</article></div>`)}
