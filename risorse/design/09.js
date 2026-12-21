
let budget=8,focus9=0
const deals9=()=>places.filter(i=>price(i)<=budget).sort((a,b)=>price(b)-price(a))
function bill9(i,detail=false){
 const v=V[i]
 return `<section class="receipt9"><div class="top9">${I('receipt')}<span>FV / PA / ${id2(i+1)}<br>STIMA DI SPESA</span>${detail?heart(i):I('seal-percent')}</div>
 <h2>${v.n}</h2><p>${v.type} · ${v.area}</p>
 <div class="dotted9"><span>${v.product}</span><b>${eur(v.price)}</b><span>Sconto Fvegos</span><strong>−${less(i)}</strong></div>
 <div class="total9"><b>Totale</b><strong>${money(i)}</strong></div>
 ${detail?`<div class="balance9">${I('piggy-bank')} Risparmi ${less(i)} a persona</div>${datePick(i)}${usePass(i)}`:`<div class="balance9">${I('wallet')} ${price(i)===budget?'Rientri nel budget':'Ti restano '+eur(budget-price(i))}</div>${go(i,'Vedi condizioni')}`}</section>`
}
function match9(){
 const ids=deals9()
 focus9=ids.includes(focus9)&&price(focus9)===price(ids[0])?focus9:ids[0]
 if(!ids.length)return `<div class="blank9">${I('wallet')}<h2>Prova con 3 €</h2><p>È il prezzo più basso tra le convenzioni di esempio.</p>${btn('max9:3','Imposta 3 €','cta')}</div>`
 return `<div class="polaroid9">${pic(V[focus9].photos[0],'','',true)}</div>${bill9(focus9)}`
}
function values9(){
 const ids=deals9()
 $('#value9').textContent=eur(budget);$('#range9').value=budget;$('#range9').style.setProperty('--pos',(budget-2)/18*100+'%');$('#range9').setAttribute('aria-valuetext',eur(budget))
 $('#match9').innerHTML=match9();$('#list9').innerHTML=tiles(ids);$('#count9').innerText=ids.length+' '+(ids.length===1?'offerta':'offerte')+' entro '+eur(budget)
 $('#no9').hidden=ids.length>0
}
ui.home=()=>`<main><div class="blue9">${nav()}<div class="pocket9"><section><div class="label">${I('coins')} Palermo / Budget studenti</div><h1>Quanto vuoi <br>spendere?</h1><div class="adjust9">${circle('inc9:-1','minus','Riduci di un euro')}<output id="value9" for="range9">${eur(budget)}</output>${circle('inc9:1','plus','Aumenta di un euro')}</div><input id="range9" type="range" min="2" max="20" value="${budget}" aria-label="Budget massimo in euro"><div class="line"><span>2 €</span><span>20 €</span></div><p>Trova i locali dove il prezzo con la card rientra nel tuo budget. Locali e prezzi di esempio.</p></section><div id="match9" aria-live="polite"></div></div></div><section id="esplora" class="explore"><div class="line"><h2 id="count9">Offerte</h2>${btn('max9:20','Vedi tutte '+I('arrow-right'),'back')}</div><div id="list9" class="tile-grid"></div><p id="no9">Alza il limite per vedere le offerte disponibili.</p></section></main>`
ui.mount=i=>{if(i===-1){values9();$('#range9').oninput=e=>{budget=+e.target.value;values9()}}}
actions.inc9=n=>{budget=Math.max(2,Math.min(20,budget+Number(n)));values9()}
actions.max9=n=>{budget=+n;values9();if(n==='20')$('#esplora').scrollIntoView()}
ui.venue=i=>{const v=V[i];return `${nav()}<main class="check9"><div class="venue-nav">${back('Ricalcola il budget')}${pin()}</div><div class="checkgrid9"><article><div class="label">${v.type} · ${duration(i)}</div><h1>${v.n}</h1><div class="topprice9"><span>${v.product}</span>${pricePair(i)}</div>${gallery(i)}<h2>${v.offer}</h2><p>${v.rule}</p>${locationLine(i)}</article><div class="billboard9">${bill9(i,true)}</div></div></main>${more(i)}`}
