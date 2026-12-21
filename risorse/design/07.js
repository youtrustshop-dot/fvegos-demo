
const playlist=[3,2,0,6,1,7,5,4]
let track=0
function meter(){return `<div class="meter" aria-hidden="true">${Array.from({length:38},(_,k)=>`<i style="--h:${9+Math.round(32*Math.abs(Math.sin(k*17+2)*Math.cos(k/8+1)))}px;--s:${(k*43%67)+37}0ms"></i>`).join('')}</div>`}
function artDisc(i){return `<div class="disc7"><div>${pic('vinyl','','Disco in vinile')}<span>${pic(V[i].photos[0],'','',true)}</span><b></b></div></div>`}
function stage7(){
 const i=playlist[track],v=V[i]
 return `<div class="soundstage"><div class="copy7"><div class="label">${I('radio')} Palermo FM &nbsp; / &nbsp; Selezione studenti</div><h1>${v.n}</h1><p>${v.offer}. <span>${hours(i)}</span></p>${go(i,'Apri il biglietto')}</div>${artDisc(i)}</div>`
}
function controls7(){return `<div class="controls7">${circle('skip7:-1','caret-left','Traccia precedente')}<span>${id2(track+1)} / 08</span>${circle('skip7:1','caret-right','Traccia successiva')}${meter()}${motion()}</div>`}
function list7(){
 return `<section id="esplora" class="tracks"><div class="line"><h2>In scaletta</h2>${btn('search','Cerca un locale '+I('magnifying-glass'),'back')}</div>${playlist.map((i,k)=>`<div class="track" data-live="${k===track}" data-track="${k}">${btn('tune:'+k,`<small>${id2(k+1)}</small>${pic(V[i].photos[0],'','',true)}<span>${V[i].n}<small>${V[i].type}</small></span><i>${I('waveform')}</i>`,'','Seleziona '+V[i].n)}${link(i,`<span>${V[i].offer}</span><small>${hours(i)}</small>${I('arrow-up-right')}`)}</div>`).join('')}</section>`
}
ui.home=()=>`<main><div class="club7">${pic('night','wide7','')}${nav('',`<nav>${btn('explore','Scaletta')}${btn('saved','Salvati')}${btn('how','Come funziona')}</nav>`)}<div id="front7" aria-live="polite">${stage7()}</div><div class="bar7">${controls7()}${btn('explore','Scorri la scaletta '+I('arrow-down'),'back')}</div></div>${list7()}</main>`
actions.skip7=d=>{track=wrap(track+Number(d),8);$('#front7').innerHTML=stage7();$('.controls7 span').textContent=id2(track+1)+' / 08';$$('.track').forEach(e=>e.dataset.live=e.dataset.track==track)}
actions.tune=n=>{track=+n;actions.skip7(0);goHome()}
ui.venue=i=>{const v=V[i];return `${nav()}<main class="room7">${back('Ritorna alla scaletta')}<div class="show7"><div class="bill7">${pic(v.photos[0],'',v.n)}<div class="line"><span class="label">${I('waveform')} ${v.type}</span>${heart(i)}</div><div><h1>${v.n}</h1><p>${v.address} / Palermo</p></div></div>
 <aside><div class="line"><span class="label">${I('ticket')} Pass studenti</span><strong>FV / ${id2(playlist.indexOf(i)+1)}</strong></div><div class="big7">${discount(i)}</div><h2>${v.offer}</h2><div class="product">${v.product}${pricePair(i)}</div><p>${v.rule}</p>${datePick(i)}${usePass(i)}</aside></div><section class="reverse7">${placeText(i)}${gallery(i)}</section></main>${more(i)}`}
