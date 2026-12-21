
const stops=[0,1,6,2]
let stop=0
function model(selected,detail=false){
 const coords=[[24,55],[68,47],[81,65],[44,34]]
 const mapstops=detail&&!stops.includes(selected)?[selected]:stops
 return `<div class="model">${pic('miniatura','','Piazza illustrata di Bologna')}${mapstops.map((n,j)=>btn((detail?'goto:':'stop:')+n,`${I(glyphs[n])}<span>${V[n].n}</span>`,'poi '+(n===selected?'picked':''),'Seleziona '+V[n].n,`style="--px:${coords[j][0]}%;--py:${coords[j][1]}%" aria-pressed="${n===selected}"`)).join('')}</div>`
}
const choice=i=>`<div class="poi-info">${pic(V[i].photos[0],'','',true)}<div><small>${V[i].type} · ${duration(i)}</small><b>${V[i].n}</b><span>${V[i].offer}</span></div>${link(i,I('arrow-up-right'),'circle','Apri '+V[i].n)}</div>`
ui.home=()=>`<main><div class="sky">${nav('',`<nav>${pin()}${btn('saved','Salvati')}${btn('how','Come funziona')}</nav>`)}<div class="cityStage"><div class="city-intro"><div class="label">${I('compass')} Campus di Bologna</div><h1>Dove <br>andiamo<span>?</span></h1><p class="text">Tocca un posto nella piazza e scopri quanto risparmi con la tua card studenti.</p>${btn('search',I('magnifying-glass')+'Cerca un locale o una zona'+I('arrow-right'),'city-search')}<div class="switch-stop">${stops.map((k,j)=>btn('stop:'+k,I(glyphs[k]),'circle',V[k].type,`aria-pressed="${stop===k}"`)).join('')}</div></div><div class="city-side">${model(stop)}<div id="city-choice" aria-live="polite">${choice(stop)}</div></div></div>
 <div class="city-floor"><small>${I('map-trifold')} Piazza illustrata · Distanze indicative</small>${btn('explore','Tutti gli 8 locali'+I('arrow-down'),'back')}</div></div>${explore('A pochi passi')}</main>`
actions.stop=a=>{stop=+a;$$('[data-a^="stop:"]').forEach(b=>{let flag=b.dataset.a==='stop:'+a;b.setAttribute('aria-pressed',String(flag));b.classList.toggle('picked',flag)});$('#city-choice').innerHTML=choice(stop)}
actions.goto=a=>{if(+a===pageIndex)showCity(+a);else goPlace(+a)}
ui.venue=i=>{const v=V[i];return `${nav()}<main class="cityfile">${back('Ritorna in piazza')}<div class="citypair"><article><div class="label">${I(glyphs[i])} ${v.type} · ${v.area}</div><h1>${v.n}</h1>${locationLine(i)}
 ${gallery(i)}<p class="text">${v.desc} ${v.extra}.</p></article><aside>${details(i)}<div class="tinycity">${model(i,true)}<strong>${I('person-simple-walk')} ${duration(i)}</strong></div></aside></div></main>${more(i)}`}
