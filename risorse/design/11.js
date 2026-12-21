
 const stripes=`<i class="stripes" aria-hidden="true"></i>`
 const raceLabel=(i)=>`<span class="race-label">${I(glyphs[i])} ${V[i].type} <b>/</b> ${V[i].area}</span>`
 const podium=(i)=>`<div class="podium">${[["Con la card",money(i)],["Sconto",discount(i)],["A piedi",V[i].walk+"′"]].map(([l,x])=>`<div><small>${l}</small><strong>${x}</strong></div>`).join('')}</div>`
 const ranking=i=>link(i,`<span class="ord">${id2(i+1)}</span>${pic(V[i].photos[0],'','',true)}<span class="player">${V[i].n}<small>${V[i].product}</small></span><span class="team">${hours(i)}</span><strong>${money(i)}</strong>${I('arrow-up-right-bold')}`,'ranking')
 ui.home=()=>`${nav()}<main><section class="track">${pic('corsa','athlete','Una ragazza corre in città')}<div class="speed-paint"></div><div class="sprint"><div class="label">${stripes} Palermo &nbsp; / &nbsp; Sconti studenti</div><h1><span>Palestra</span><span>a 7 €.</span></h1><p>Da <b>Forma</b> l’ingresso giornaliero costa 10 €: con la card studenti hai il <b>30%</b> di sconto.<br>Palestra e prezzi di esempio.</p>${go(4,'Vedi la palestra')}</div>
 <div class="badge-run">${I('lightning-fill')} <b>−30%</b></div></section>
 <div class="lane"><span class="label">${I('flag-checkered')} Scegli la tua corsia</span>${categories.slice(1).map((c,k)=>btn('lane:'+c,`<small>0${k+1}</small> ${c} ${I('arrow-down-right')}`)).join('')}</div>
 <section class="other-races" id="esplora"><div class="line"><h2>In città</h2>${search()}</div>${catbar()}${[4,0,1,7,5,3,2,6].map(i=>`<div data-cat="${V[i].cat}" ${filter!=='Tutti'&&V[i].cat!==filter?'hidden':''}>${ranking(i)}</div>`).join('')}</section></main>`
 actions.lane=c=>{doAction('cat:'+c);exploreFocus()}
 ui.venue=i=>{const v=V[i];return `${nav()}<main class="race"><div class="line">${back('Torna in pista')}${raceLabel(i)}</div>
 <section class="arena"><div class="score">${btn('photo:'+i+':0',pic(v.photos[0],'',v.n)+`<span>${I('images')} ${v.photos.length} foto</span>`,'gym','Apri le foto di '+v.n)}<div class="teamname"><small class="label">${stripes} FVEGOS / ${id2(i+1)}</small><h1>${v.n}</h1></div></div>
 <div class="ticket-run"><div class="line"><span class="label">${I('timer')} Orario dello sconto</span>${heart(i)}</div><h2>${when(i)}</h2>${datePick(i)}
 <div class="off-run"><h3>${v.offer}</h3><div class="product">${v.product}${pricePair(i)}</div><p>${v.rule}</p></div>${usePass(i)}</div></section>
 <section class="swim">${podium(i)}${placeText(i)}</section></main>${more(i)}`}
