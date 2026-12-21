
 let moment=0
 const rituals=[
  [1,'08:30','Colazione','sun-horizon','Buongiorno,','Bologna.','Cappuccino e brioche da Luce, a quattro minuti a piedi.','rituale'],
  [0,'13:00','Pranzo','sun','A tavola,','si stacca.','La pizza del giorno da Forno Lento, a due passi dalle aule.','pizza2'],
  [7,'16:00','Merenda','cloud-sun','Fai una','pausa.','Un cono con panna da Nuvola per il pomeriggio in centro.','ice'],
  [2,'20:30','Sera','moon-stars','Stasera,','al cinema.','Un biglietto al Cinema Astra, per chiudere la giornata in sala.','cinema']
 ]
 const nav15=()=>`<header class="nav palazzo"><nav>${btn('explore','I locali')}${btn('how','Come funziona')}${btn('saved','Salvati')}</nav>${mark()}<div class="tools">${search()}${navCard('Card studenti')}${menu()}</div></header>`
 const seal=(s='FVEGOS')=>`<div class="wax" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="circle15" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs><text><textPath href="#circle15" textLength="287">• ${s} • BOLOGNA • CARD STUDENTI </textPath></text></svg><span class="emblem"></span></div>`
 function change15(){
  const [i,t,name,icon,h1,h2,p,photo]=rituals[moment],v=V[i]
  return `<div class="day-cover">
   <div class="ceremony"><div class="label">${I(icon)} ${name} · ${t}</div><h1>${h1}<br><em>${h2}</em></h1>
   <p class="text">${p}</p>
   <div class="day-price">${pricePair(i)}<span>con la card studenti</span></div>${go(i,'Scopri '+v.n)}
   </div>
   <div class="still-life">${link(i,pic(photo,'',v.product+' da '+v.n),'arch','Apri '+v.n)}${seal()}<div class="small-tag">${I(glyphs[i])} ${v.offer}</div></div></div>`
 }
 const tabs15=()=>`<div class="sun-dial">${rituals.map((r,k)=>btn('tod:'+k,`${I(r[3])}<span>${r[2]}</span><small>${r[1]}</small>`,'','',`aria-pressed="${k===moment}"`)).join('')}</div>`
 const entry15=i=>link(i,`<div class="medal">${pic(V[i].photos[0],'','',true)}</div><div class="ingredient"><h3>${V[i].n}</h3><span>${V[i].product}</span><small>${hours(i)}</small></div><i></i><strong>${money(i)}</strong>${I('arrow-up-right')}`,'entry15')
 ui.home=()=>`${nav15()}<main><div class="garden"><div class="day-scene" aria-live="polite">${change15()}</div>${tabs15()}</div>
 <section class="book15" id="esplora"><span class="label">${I('flower-lotus')} Sconti a Bologna</span><h2>La guida <em>di Fvegos</em></h2>${catbar()}<div class="list15">${[1,0,7,2,4,3,5,6].map(i=>`<div data-cat="${V[i].cat}" ${filter!=='Tutti'&&V[i].cat!==filter?'hidden':''}>${entry15(i)}</div>`).join('')}</div></section></main>`
 actions.tod=(val)=>{moment=+val;$('.day-scene').innerHTML=change15();$$('.sun-dial button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===moment)))}
 ui.venue=i=>{const v=V[i];return `${nav15()}<main class="pantry"><div class="line">${back('La guida')}${pin()}</div>
 <div class="cupboard">
 <div class="still-venue">${btn(`photo:${i}:0`,pic(v.photos[0],'',v.n)+`<span>${I('images')} ${v.photos.length} foto</span>`,'main15','Vedi le foto di '+v.n)}
 ${btn(`photo:${i}:1`,pic(v.photos[1],'','',true),'inset15','Apri un’altra foto di '+v.n)}${seal()}</div>
 <section class="menu15"><div class="line"><span class="label">${I(glyphs[i])}${v.type} · ${v.area}</span>${heart(i)}</div>
 <h1>${v.n}</h1>${locationLine(i)}
 <div class="menu-rule"><div class="line"><h2>${v.offer}</h2><i></i>${pricePair(i)}</div><p><strong>${v.product}.</strong> ${v.rule}</p></div>
 ${datePick(i)}${usePass(i)}</section>
 </div><div class="postscript"><span class="label">${I('flower-lotus')} ${v.extra}</span><p>${v.desc}</p></div></main>${more(i)}`}
