
 let stack=[0,3,2,1,7,5,4,6]
 const tape='<i class="tape" aria-hidden="true"></i>'
 const doodle=`<svg viewBox="0 0 295 57" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"><path d="M5 32 Q138 -9 290 23 Q80 17 61 47 Q164 31 228 49"/></svg>`
 const sticker=(i)=>`<span class="stick ${V[i].kind==='gift'?'gift-tag':''}" aria-hidden="true"><span>${I(glyphs[i])}<b>${discount(i)}</b></span></span>`
 function stackHTML(){
  const i=stack[0]
  return stack.slice(0,3).reverse().map((k,j)=>{let position=2-j;return btn('bring:'+k,`${position===0?tape:''}${pic(k===0?'studenti':V[k].photos[0],'',V[k].n)}<span>${I('map-pin-fill')} ${V[k].n}<small>${id2(k+1)} / 08</small></span>`, `print print${position}`,position===0?'Apri '+V[k].n:'Porta avanti '+V[k].n)}).join('')+sticker(i)+`<span class="sticker-star" aria-hidden="true">${I('smiley-wink')}</span>`
 }
 function pick(){const i=stack[0];return `<div class="choice">${pic(V[i].photos[0],'','',true)}<div><strong>${V[i].n}</strong><p>${V[i].offer} · ${money(i)}</p></div>${link(i,I('arrow-up-right-bold'),'circle','Vedi '+V[i].n)}</div>`}
 ui.home=()=>`<div class="pinboard">${nav()}<main class="common"><section class="notes"><div class="pinned">${I('push-pin-fill')} Palermo · Sconti studenti</div><h1>La pizza<br><em>a 8 €${doodle}</em></h1><p class="text">Con la card studenti da Forno Lento la paghi 8 € invece di 10 €. Tocca “Mescola” e pesca un altro posto. Locali di esempio.</p>
 <div class="scrap-choice" aria-live="polite">${pick()}</div><div class="row papers">${btn('mix',I('shuffle')+'Mescola','cta')}${go(stack[0],'Vedi offerta','to-deal')}</div>
 </section><div class="scraps">${stackHTML()}</div></main></div>
 <section class="desk" id="esplora"><div class="line"><h2>In bacheca</h2>${search()}</div>${catbar()}<div class="cuts">${places.map((i)=>`<article data-cat="${V[i].cat}" ${filter!=='Tutti'&&V[i].cat!==filter?'hidden':''}>${link(i,`${tape}${pic(V[i].photos[0],'','',true)}<h3>${V[i].n}</h3><div class="line">${V[i].offer}${I('arrow-up-right')}</div><small>${hours(i)}</small>`)}${heart(i)}</article>`).join('')}</div></section>`
 function swap(k,keepFocus=false){
  stack=[k,...stack.filter(i=>i!==k)];$('.scraps').innerHTML=stackHTML();$('.scrap-choice').innerHTML=pick();$('.to-deal').outerHTML=go(k,'Vedi offerta','to-deal')
  if(keepFocus)$('.print0').focus({preventScroll:true})
 }
 actions.bring=(k,arg,b,e)=>+k===stack[0]?goPlace(+k):swap(+k,e.detail===0)
 actions.mix=()=>swap(stack[1+Math.floor(Math.random()*7)])
 ui.mount=i=>{
  if(i>=0)return
  const pile=$('.scraps');let x=null,ignore=false
  pile.addEventListener('pointerdown',e=>{if(e.button!==0||!e.target.closest('.print0'))return;x=e.clientX;ignore=false;$('.print0').setPointerCapture(e.pointerId)})
  pile.addEventListener('pointermove',e=>{if(x===null)return;const d=e.clientX-x;if(Math.abs(d)>4&&!quiet)$('.print0').style.translate=(d*.75)+'px 0'})
  pile.addEventListener('pointercancel',()=>{x=null;$('.print0').style.translate=''})
  pile.addEventListener('pointerup',e=>{if(x===null)return;const d=e.clientX-x;x=null;$('.print0').style.translate='';if(Math.abs(d)>48){ignore=true;swap(stack[d>0?1:2]);setTimeout(()=>ignore=false,380)}})
  pile.addEventListener('click',e=>{if(ignore){e.preventDefault();e.stopPropagation();ignore=false}},true)
 }
 ui.venue=i=>{const v=V[i];return `<div class="pinboard">${nav()}<main class="board"><div class="line">${back('Alla bacheca')}${pin()}</div>
 <div class="notebook"><section class="cuts-photos"><div class="prints">${btn('photo:'+i+':0',`${tape}${pic(v.photos[0],'',v.n)}<span>${I('camera')} ${v.photos.length} foto &nbsp; / &nbsp; ${v.area}</span>`,'main-print','Apri le foto di '+v.n)}${sticker(i)}
 ${btn('photo:'+i+':1',pic(v.photos[1],'','',true),'print-tiny','Apri la seconda foto')}</div>
 <div class="caption"><p>${v.desc}</p>${locationLine(i)}</div></section>
 <div class="leaf"><div class="line"><span class="label">${I(glyphs[i])} ${v.type} · N° ${id2(i+1)}</span>${heart(i)}</div><h1>${v.n}</h1>
 <h2><mark>${v.offer}</mark></h2><div class="product">${v.product}${pricePair(i)}</div><p>${v.rule}</p>
 <div class="stub">${datePick(i)}${usePass(i)}</div></div></div></main></div>${more(i)}`}
