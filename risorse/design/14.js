
 let hour=13,weekday=2,showEvery=false
 const formatHour=h=>id2(Math.floor(h))+':'+(h%1?'30':'00')
 const fits=(i,d=weekday,h=hour)=>V[i].days.includes(d)&&V[i].start<=h&&h<V[i].end
 ui.validAt=(i,d)=>fits(i,d);ui.visitAt=()=>formatHour(hour)
 const timeDisplay=h=>`<div class="flip" role="img" aria-label="${formatHour(h)}">${[...formatHour(h)].map((s,k)=>s===':'?'<i aria-hidden="true">:</i>':`<b aria-hidden="true" style="--j:${k}">${s}</b>`).join('')}</div>`
 const matched=()=>places.filter(i=>fits(i))
 const timetools=()=>`<div class="line station-cap">${I('calendar-blank')}<span>${days[weekday]}</span><span class="time-zone">Bologna</span></div>
 <div class="choose-day">${allDays.map(n=>btn('dow:'+n,days[n].slice(0,3),'',days[n],`aria-pressed="${weekday===n}"`)).join('')}</div>
 <div class="time-plate">${timeDisplay(hour)}</div>
 <div class="slider-14">${circle('turn:-0.5','minus','Indietro di mezz’ora')}<div><input id="hour" type="range" min="7" max="23" step=".5" value="${hour}" aria-label="Orario della pausa" aria-valuetext="${formatHour(hour)}"><small><span>07:00</span><span>15:00</span><span>23:00</span></small></div>${circle('turn:0.5','plus','Avanti di mezz’ora')}</div>`
 const row14=i=>{const v=V[i];return link(i,`<div class="bay">${id2(i+1)}</div>${pic(v.photos[0],'','',true)}<div class="arrival"><h3>${v.n}</h3><span>${v.offer}</span></div><div class="t-mark">${showEvery?`<span>${period(i)}</span>`:''}<span>${when(i)}</span><small>${duration(i)}</small></div><div class="bill14">${money(i)}</div>${I('arrow-up-right')}`,'row14')}
 function list14(){const a=showEvery?places:matched();return `${a.length?`<div class="board-key" aria-hidden="true"><div>N°</div><div>Locale</div><div>Fascia</div><div>Con card</div></div>${a.map(row14).join('')}`:`<div class="empty14">${I('clock-countdown')}<h3>Prova un’altra fascia</h3><p>${days[weekday]} alle ${formatHour(hour)} nessuno sconto coincide con la tua pausa.</p>${btn('lunch','Vedi martedì alle 13','cta')}</div>`}`}
 const title14=()=>showEvery?'Tutti i locali':`${matched().length} ${matched().length===1?'offerta':'offerte'} alle ${formatHour(hour)}`
 ui.home=()=>`${nav()}<main class="terminal"><section class="clockboard"><div class="line label">${I('train-simple')} Bologna <span>/</span> Sconti studenti</div><h1>Quando <br>hai pausa?</h1><div class="station-dial">${timetools()}</div></section>
 <section class="platform" id="esplora"><div class="line"><h2 aria-live="polite">${title14()}</h2>${search()}</div>
 <div class="tab14">${btn('show14:0','Alla mia ora','','',`aria-pressed="${!showEvery}"`)}${btn('show14:1','Tutti i locali','','',`aria-pressed="${showEvery}"`)}</div>
 <div class="platform-body">${list14()}</div><p class="station-note">${I('info')} Le fasce indicano quando vale lo sconto. Gli orari di apertura possono variare.</p></section></main>`
 function updateTime(reset=true){
  if(reset)showEvery=false
  const slider=$('#hour');slider.value=hour;slider.setAttribute('aria-valuetext',formatHour(hour))
  $('.station-cap span').textContent=days[weekday]
  $$('.choose-day button').forEach((el,k)=>el.setAttribute('aria-pressed',String(weekday===allDays[k])))
  if($('.flip').getAttribute('aria-label')!==formatHour(hour))$('.time-plate').innerHTML=timeDisplay(hour)
  $$('[data-a^="turn:"]').forEach((el,k)=>el.disabled=k===0?hour<=7:hour>=23)
  $$('.tab14 button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===+showEvery)))
  $('.platform h2').textContent=title14();$('.platform-body').innerHTML=list14()
 }
 actions.dow=k=>{weekday=+k;updateTime()}
 actions.turn=delta=>{hour=Math.min(Math.max(hour+(+delta),7),23);updateTime()}
 actions.show14=k=>{showEvery=k==='1';updateTime(false)}
 actions.lunch=()=>{hour=13;weekday=2;updateTime();$('#hour').focus({preventScroll:true})}
 ui.mount=i=>{if(i===-1){$('#hour').addEventListener('input',e=>{hour=Number(e.target.value);updateTime()});updateTime(false)}}
 function trackValid(i){
  const v=V[i],d=dayByPlace[i]??weekday,valid=fits(i,d)
  return `<div class="timecheck"><div class="hourtrack" style="--start:${(v.start-7)/16*100}%;--end:${(23-v.end)/16*100}%;--h:${(hour-7)/16*100}%">${v.days.includes(d)?'<i></i>':''}<b></b></div><div class="track-key"><small>07</small><small>11</small><small>15</small><small>19</small><small>23</small></div><div class="status14 ${valid?'valid':''}">${I(valid?'check-circle-fill':'clock')}${days[d]} alle ${formatHour(hour)} · ${valid?'Sconto previsto':'Fuori fascia'}</div></div>`
 }
 
 ui.venue=i=>{const v=V[i];dayByPlace[i]=weekday;return `${nav()}<main class="hub">
 <div class="line">${back('Cambia orario')}<span class="label">${I('clock')} ${days[weekday]} · ${formatHour(hour)}</span></div>
 <div class="station"><div class="local14"><div class="station-name"><div class="bay">${id2(i+1)}</div><span class="label">${v.type} <b>/</b> ${v.area}</span>${heart(i)}</div>
 <h1>${v.n}</h1>${locationLine(i)}
 ${gallery(i)}<p class="text">${v.desc}</p></div>
 <section class="coupon14"><div class="line label">${I('ticket')} Fvegos / ${id2(i+1)}<span>${v.type}</span></div><h2>${v.offer}</h2><div class="product">${v.product}${pricePair(i)}</div><p>${v.rule}</p>
 <div class="stub14"><div class="line"><b>Orario dello sconto</b><span>${when(i)}</span></div>${datePick(i)}${trackValid(i)}</div>${usePass(i)}</section></div></main>${more(i)}`}
 ui.onday=(i,d)=>{weekday=d;$('.timecheck').outerHTML=trackValid(i);$('.hub>.line>.label').innerHTML=I('clock')+days[d]+' · '+formatHour(hour)}
