
 let focusOrb=0
 function orbitCoord(k){
  const a=(k-focusOrb)*Math.PI/4
  return `--x:${50+43*Math.sin(a)}%;--y:${50-40*Math.cos(a)}%`
 }
 function orbitText(){const i=focusOrb,v=V[i];return `<div class="orb-copy"><span class="star-label">${I('star-four-fill')} ${v.type} · ${duration(i)}</span><h1>${v.n}</h1><p>${v.offer}</p><small>${hours(i)}</small>${go(i,'Scopri a '+money(i))}</div>`}
 const sky=()=>`<div class="sky" aria-hidden="true"><div class="cloud"></div><div class="cloud"></div><div class="cloud"></div></div>`
 const sparkle=()=>Array.from({length:6},(_,n)=>`<i class="shine sh${n}">${I('star-four-fill')}</i>`).join('')
 function pills(){return `<div class="orb-control">${circle('orbit:'+wrap(focusOrb-1,8),'arrow-left','Offerta precedente')}<span>${id2(focusOrb+1)} / 08</span>${circle('orbit:'+wrap(focusOrb+1,8),'arrow-right','Offerta successiva')}</div>`}
 ui.home=()=>`<div class="heaven">${sky()}${nav('orbit-nav',`<nav>${pin()}${btn('saved','Salvati')}${btn('how','Come funziona')}</nav>`)}<main>
 <section class="cosmos">${sparkle()}<div class="orbit"><div class="orbit-inner"></div><div class="orbit-center" aria-live="polite">${orbitText()}</div>
 ${V.map((v,i)=>btn('orbit:'+i,pic(v.photos[0],'','',true)+`<span aria-hidden="true">${I('check-fat')}</span>`,'planet',v.n+', '+v.offer,`style="${orbitCoord(i)}" aria-pressed="${i===focusOrb}"`)).join('')}</div></section>
 <div class="orb-bottom"><span class="touch-tip">${I('cursor-click')} Scegli una foto</span>${pills()}${btn('explore','Tutti gli sconti '+I('arrow-down'),'back')}</div></main></div>${explore('La tua Bologna')}`
 actions.orbit=val=>{
  let active=document.activeElement?.closest('.orb-control')?.querySelector(':focus')?.getAttribute('aria-label')
  focusOrb=+val;$$('.planet').forEach((el,k)=>{el.setAttribute('style',orbitCoord(k));el.setAttribute('aria-pressed',String(k===focusOrb))})
  $('.orbit-center').innerHTML=orbitText();$('.orb-control').outerHTML=pills()
  if(active)$$('.orb-control button').find(a=>a.getAttribute('aria-label')===active)?.focus({preventScroll:true})
 }
 function orbPhoto(i,j){return btn(`photo:${i}:${j}`,pic(V[i].photos[j],'',V[i].n)+I('arrows-out-simple'),'orb-photo','Ingrandisci la foto')}
 ui.venue=i=>{const v=V[i];return `<div class="heaven sky-place">${sky()}${nav()}<main class="orbital"><div class="line">${back('Torna in orbita')}${pin()}</div>
 <div class="observatory"><div class="porthole"><div class="orb-rim">${orbPhoto(i,0)}<div class="sun-seal">${I('star-four-fill')}<strong>${discount(i)}</strong></div><i class="shine sh2">${I('star-four-fill')}</i></div>
 <div class="pebbles">${v.photos.map((p,j)=>btn(`orbpic:${i}:${j}`,pic(p,'','',true),'','Visualizza foto '+(j+1),`aria-pressed="${j===0}"`)).join('')}</div></div>
 <section class="orb-ticket"><div class="line"><span class="star-label">${I(glyphs[i])} ${v.type} · ${v.area}</span>${heart(i)}</div><h1>${v.n}</h1>${locationLine(i)}
 <div class="orb-deal"><h2>${v.offer}</h2><div class="product">${v.product}${pricePair(i)}</div><p>${v.rule}</p></div>
 ${datePick(i)}${usePass(i)}</section></div></main></div><div class="orbit-below"><div><h2>${v.extra}</h2><p class="text">${v.desc}</p></div>${btn('photo:'+i+':0',I('images')+' Tutte le foto','cta')}</div>${more(i)}`}
 actions.orbpic=(i,j)=>{$('.orb-photo').outerHTML=orbPhoto(+i,+j);$$('.pebbles button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===+j)))}
