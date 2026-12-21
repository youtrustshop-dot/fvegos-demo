
const choices16=[0,1,2],labels16=['Pranzo','Colazione','Cinema'],covers16=['pranzo','rituale','cinema2'],titles16=['Una pizza','Colazione','Al cinema']
let current16=0,limit16=0,day16=-1,at16=-1,order16='distance',text16='',cursor16=0
ui.noHours=i=>i===6
ui.noPrice=i=>i===6
const fmt16=h=>id2(Math.floor(h))+':'+(h%1?'30':'00')
function within16(i,h=at16){return h<0||(!ui.noHours(i)&&h>=V[i].start&&h<V[i].end)}
ui.validAt=(i,d)=>V[i].days.includes(d)&&within16(i)
ui.visitAt=()=>at16>=0?fmt16(at16):'Giorno selezionato'
function header16(){
 return `<header class="nav n16">${mark()}<nav>${btn('explore','Locali')}${btn('saved',I('heart')+' Salvati <span data-count>'+saved.size+'</span>')}${btn('how','Come funziona')}</nav><div class="tools">${pin()}${navCard('La mia card')}${menu()}</div></header>`
}
function hero16(){
 const i=choices16[current16],v=V[i]
 return `<div class="case16"><div class="claim16"><span class="over16">${I('graduation-cap')} Sconti studenti · Bologna</span>
 <h1>${titles16[current16]} <br>a <em>${money(i)}<svg viewBox="0 0 202 20" fill="none" aria-hidden="true"><path d="M5 15Q83 -2 197 11" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></svg></em></h1>
 <p>${['Da <b>Forno Lento</b> la pizza del giorno costa 10 €. Con la card Fvegos ne risparmi 2.','Cappuccino e brioche da <b>Luce</b>. Con la card risparmi 1 € sulla colazione.','Un film al <b>Cinema Astra</b>. Con la card paghi 6 € invece di 9 € sul biglietto intero.'][current16]}</p>
 <div class="row">${go(i,'Vedi lo sconto')}${btn('explore','Tutti i locali '+I('arrow-down'),'sub16')}</div>
 </div>
 <div class="heroimage16">${link(i,pic(covers16[current16],'','')+`<div class="shop16">${pic(v.photos[0],'','',true)}<div><b>${v.n}</b><small>${hours(i)}</small></div>${I('arrow-up-right')}</div>`,'cover16',v.n+', '+hours(i))}<div class="stamp16"><span>${I('seal-percent')} ${discount(i)}</span></div></div></div>`
}
const choose16=()=>`<div class="controls16">${choices16.map((k,j)=>btn('promo16:'+j,I(glyphs[k])+labels16[j],'','',`aria-pressed="${j===current16}"`)).join('')}</div>`
actions.promo16=k=>{current16=+k;$('.feature16').innerHTML=hero16();$$('.controls16 button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===+k)))}
const regular16=t=>t.toLocaleLowerCase('it-IT').normalize('NFD').replace(/\p{Diacritic}/gu,'').trim()
function found16(){
 return places.filter(i=>{
  const v=V[i],query=regular16(text16)
  return (filter==='Tutti'||v.cat===filter)&&(!query||regular16([v.n,v.type,v.tag,v.area,v.cat,v.address,v.product,v.offer].join(' ')).includes(query))&&(day16<0||v.days.includes(day16))
 }).sort((a,b)=>order16==='distance'?V[a].walk-V[b].walk:order16==='price'?(ui.noPrice(a)?1e5:price(a))-(ui.noPrice(b)?1e5:price(b)):V[a].n.localeCompare(V[b].n,'it'))
}
function classify16(i){
 if((limit16&&ui.noPrice(i))||(at16>=0&&ui.noHours(i)))return 0
 return (!limit16||price(i)<=limit16)&&within16(i)?1:-1
}
function tile16(i){
 const v=V[i]
 return `<article class="card16">${link(i,`<div class="pic16">${pic(v.photos[0],'','',true)}<span>${discount(i)}</span></div><div class="line"><small>${v.type} · ${v.area}</small><small>${I('person-simple-walk')} ${v.walk} min</small></div><h3>${v.n}</h3>
 <div class="line price16"><span>${ui.noPrice(i)?v.offer:v.product}</span>${pricePair(i)}</div><div class="hours16">${I('clock')}${hours(i)}</div>`)}${heart(i)}</article>`
}
function selected16(){
 return (limit16?1:0)+(day16>=0?1:0)+(at16>=0?1:0)
}
const extra16=()=>`<div class="tags16">${[
 [day16>=0,days[day16],'date'],[at16>=0,fmt16(at16),'time'],[limit16>0,'Fino a '+eur(limit16),'limit']
 ].filter(a=>a[0]).map(([ok,label,key])=>btn('clear16:'+key,label+I('x'),'','Rimuovi '+label)).join('')}${selected16()?btn('clear16:all','Azzera filtri','reset16'):''}</div>`
function results16(){
 const search=found16(),list=search.filter(i=>classify16(i)>0),check=search.filter(i=>classify16(i)===0)
 return `<div class="totals16"><span aria-live="polite">${list.length} ${list.length===1?'locale':'locali'}${selected16()?' con i filtri scelti':''}</span><label>Ordina per <select id="sort16" aria-label="Ordina i risultati">${[['distance','Distanza'],['price','Prezzo con card'],['name','Nome']].map(([key,l])=>`<option value="${key}" ${order16===key?'selected':''}>${l}</option>`).join('')}</select></label></div>
 ${list.length?`<div class="cards16">${list.map(tile16).join('')}</div>`:`<div class="empty16"><h3>Allarga la ricerca</h3><p>Nessun locale corrisponde a tutti i criteri.</p>${btn('clear16:all','Mostra le 8 offerte','cta')}</div>`}
 ${check.length?`<section class="others16"><h3>Da verificare al banco</h3><p>Qui manca ${limit16&&at16>=0?'il prezzo o l’orario':limit16?'il prezzo':'l’orario'}. L’offerta resta fuori dai risultati filtrati.</p>${check.map(i=>compact(i)).join('')}</section>`:''}`
}
function refresh16(){if(pageIndex!==-1||!$('#results16'))return;$('#results16').innerHTML=results16();$('#tags16').innerHTML=extra16();$('.morefilters16').innerHTML=I('sliders-horizontal')+'Filtri'+(selected16()?' ('+selected16()+')':'');$('#sort16').onchange=e=>{order16=e.target.value;refresh16();$('#sort16').focus({preventScroll:true})}}
ui.onfilter=refresh16
actions.clear16=k=>{
 if(k==='date'||k==='all')day16=-1
 if(k==='time'||k==='all')at16=-1
 if(k==='limit'||k==='all')limit16=0
 if(k==='all'){text16='';$('#search16').value='';doAction('cat:Tutti')}
 refresh16()
}
function filters16(){
 const field=(id,label,pairs,chosen)=>`<label class="select16"><b>${label}</b><select id="${id}">${pairs.map(([value,txt])=>`<option value="${value}" ${chosen===value?'selected':''}>${txt}</option>`).join('')}</select></label>`
 box('Quando vuoi andare?',`<div class="f16">${field('d16','Giorno',[[-1,'Tutta la settimana'],...allDays.map(d=>[d,days[d]])],day16)}
 ${field('t16','Ora',[[-1,'Tutto il giorno'],...Array.from({length:33},(_,j)=>[7+j*.5,fmt16(7+j*.5)])],at16)}
 ${field('b16','Spesa per persona',[[0,'Qualsiasi importo'],...[3,5,7,8,10,12,15,20].map(v=>[v,'Fino a '+eur(v)])],limit16)}
 <p>La fascia vale per lo sconto. Se il locale deve confermare un dato, lo trovi in un elenco separato.</p>
 ${btn('apply16','Mostra risultati','cta full')}${btn('clearbox16','Azzera i filtri','reset16')}</div>`,'settings16')
}
actions.filters16=filters16
actions.apply16=()=>{day16=+$('#d16').value;at16=+$('#t16').value;limit16=+$('#b16').value;closeBox();refresh16();exploreFocus()}
actions.clearbox16=()=>{closeBox();actions.clear16('all');exploreFocus()}
ui.home=()=>`${header16()}<main><section class="top16"><div class="feature16" aria-live="polite">${hero16()}</div>${choose16()}</section>
 <section class="browse16" id="esplora"><div class="line heading16"><h2>Sconti a Bologna</h2><div class="find16"><label>${I('magnifying-glass')}<input type="search" maxlength="60" aria-label="Cerca locale, zona o prodotto" id="search16" placeholder="Cerca un locale, una zona…" value="${esc(text16)}"></label>${btn('filters16',I('sliders-horizontal')+'Filtri','morefilters16')}</div></div>
 ${catbar()}<div id="tags16">${extra16()}</div><div id="results16">${results16()}</div></section></main>`
ui.mount=i=>{if(i===-1){$('#search16').oninput=e=>{text16=e.target.value;refresh16()};$('#search16').onkeydown=e=>{if(e.key==='Enter')$('#results16 .card16 a')?.focus()};refresh16()}}
function shot16(i,k){
 const v=V[i]
 return `<div class="image16">${btn('photo:'+i+':'+k,pic(v.photos[k],'',v.n),'mainpic16','Ingrandisci la foto corrente')}<span>${id2(k+1)} / ${id2(v.photos.length)}</span>
 <div class="row">${circle('change16:-1','arrow-left','Foto precedente')}${circle('change16:1','arrow-right','Foto successiva')}</div></div>`
}
actions.change16=k=>{const i=pageIndex;cursor16=wrap(cursor16+(+k),V[i].photos.length);$('.image16').outerHTML=shot16(i,cursor16);$('[data-a="change16:'+k+'"]').focus({preventScroll:true})}
function call16(i){
 const v=V[i],d=chosenDay(i),isDay=v.days.includes(d)
 let label=at16<0?'':fmt16(at16)+' · '
 const certain=isDay&&within16(i)&&!ui.noHours(i)
 return `<div class="elig16">${certain?`<div class="notice16">${I('check-circle-fill')} ${label}Sconto previsto per una persona</div>${usePass(i)}`:
 !isDay?`<div class="notice16 amber16">${I('calendar-blank')} ${days[d]} lo sconto è escluso.</div>${btn('valid16:'+i,'Vedi il prossimo giorno valido '+I('arrow-right'),'cta full')}`:
 ui.noHours(i)?`<div class="notice16 amber16">${I('info')} Chiedi al banco a che ora vale lo sconto.</div>${usePass(i,'Apri la card demo')}`:
 `<div class="notice16 amber16">${I('clock')} Alle ${fmt16(at16)} sei fuori fascia.</div>${btn('start16:'+i,'Scegli le '+fmt16(v.start)+' '+I('arrow-right'),'cta full')}`}</div>`
}
ui.onday=(i,d)=>{$('.elig16').outerHTML=call16(i)}
actions.valid16=i=>{const d=chosenDay(+i);const newd=Array.from({length:7},(_,k)=>(d+k+1)%7).find(n=>V[i].days.includes(n));doAction('day:'+i+':'+newd)}
actions.start16=i=>{at16=V[i].start;$('.elig16').outerHTML=call16(+i)}
ui.venue=i=>{cursor16=0;const v=V[i];if(day16>=0)dayByPlace[i]=day16
 return `${header16()}<main class="venue16"><div class="line">${back('Tutti gli sconti')}${btn('saved',I('heart')+' Salvati','back')}</div>
 <div class="profile16"><section class="left16">${shot16(i,0)}<div class="foot16"><h3>Il posto</h3><p>${v.desc} ${v.extra}.</p>${locationLine(i)}</div></section>
 <section class="ticket16"><div class="line"><span class="over16">${I(glyphs[i])} ${v.type} · ${v.area}</span>${heart(i)}</div><h1>${v.n}</h1>${locationLine(i)}
 <div class="advantage16"><div class="line"><div><small>${v.product}</small><h2>${v.offer}</h2></div>${pricePair(i)}</div><p>${v.rule}</p></div>
 <h3>Quando vale lo sconto?</h3>${datePick(i)}${call16(i)}</section>
 <div class="mobile16">${placeText(i)}</div></div></main>${more(i)}`}
