
const stories=[
 {img:'tavola',title:'Palermo,<br><em>dopo lezione.</em>',label:'Pausa pranzo',k:0,tag:'Una pizza tra amici'},
 {img:'rituale',title:'Prima di<br><em>entrare in aula.</em>',label:'Colazione',k:1,tag:'Il primo caffè'},
 {img:'night',title:'Ci vediamo<br><em>sotto il palco.</em>',label:'Musica live',k:3,tag:'Questa sera'}
]
let story=0
function scene(){
 const s=stories[story],v=V[s.k]
 return `<div class="scene-in">${pic(s.img,'cover-art','')}<div class="caption"><div class="label">${I('map-pin-fill')} Palermo, Italia</div>
 <h1>${s.title}</h1><p>Dalla colazione al concerto, i locali convenzionati fanno lo sconto a chi mostra la card Fvegos. Card nata a Palermo nel 2020.</p>${btn('explore','Esplora i locali'+I('arrow-down'),'cta')}</div>
 ${link(s.k,`<div>${pic(v.photos[0],'','',true)}</div><span><small>${s.label} · ${v.walk} min</small><b>${v.n}</b><strong>${v.offer}</strong></span><i>${I('arrow-up-right')}</i>`,'focus-ticket',`Vedi ${v.n}, ${v.offer}`)}</div>`
}
function pager(){
 return `<div class="stage-nav">${circle('turn:-1','arrow-left','Scena precedente')}${circle('turn:1','arrow-right','Scena successiva')}<b>${id2(story+1)}</b><div class="stage-steps">${stories.map((s,i)=>btn('pick:'+i,`<span></span>`,'',s.tag,`aria-pressed="${i===story}"`)).join('')}</div><span>03</span>${motion()}</div>`
}
ui.home=()=>`<main><section class="stage">${nav('white-nav')}<div id="scene" aria-live="polite">${scene()}</div><div id="pager">${pager()}</div></section>${explore('La città con la card')}</main>`
actions.pick=a=>{story=+a;$('#scene').innerHTML=scene();$$('.stage-steps button').forEach((b,j)=>b.setAttribute('aria-pressed',j===story));$('.stage-nav b').textContent=id2(story+1)}
actions.turn=a=>actions.pick(wrap(story+Number(a),stories.length))
ui.venue=i=>{const v=V[i];return `${nav()}<main class="fc-detail"><div class="venue-nav">${back('Torna in città')}${pin()}</div><div class="pairing"><section class="postcard">${pic(v.photos[0],'',v.n)}<div><div class="label">${v.area} / ${v.type}</div><h1>${v.n}</h1></div>${btn('photo:'+i+':0',I('images')+' '+v.photos.length+' foto','photo-btn')}</section>
 <div class="ticket"><div class="line label"><span class="emblem"></span>Vantaggio studenti ${heart(i)}</div><h2>${v.offer}</h2><p>${v.rule}</p><div class="tear"></div><div class="product">${v.product}${pricePair(i)}</div><div class="saving">Risparmi ${less(i)} a persona</div>${datePick(i)}${usePass(i)}</div></div><div class="two-facts">${placeText(i)}<div><h3>Alla cassa</h3><p>Apri la card di Fvegos e mostrala al personale prima di pagare. Lo sconto vale per una persona.</p></div></div></main>${more(i)}`}
