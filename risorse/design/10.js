
const reels=[2,3,7,5,4,0,1,6],covers=['pizza','rituale','cinema2','night','corsa','ramen','book2','ice']
let reel=0,shot=0
function photo10(i,pos){
 const d=wrap(pos-reel+4,8)-4,v=V[i]
 return `<div class="reel10" data-spot="${pos}" style="--d:${d};--abs:${Math.abs(d)}" ${Math.abs(d)>2?'inert':''}>${btn('focus10:'+pos,`${pic(covers[i],'',v.n)}<span class="code10">FV • ${id2(pos+1)}</span><strong>${v.n}</strong>`,'film10','Seleziona '+v.n)}${link(i,`<span><small>${v.type} · ${duration(i)}</small><b>${v.offer}</b></span>${I('arrow-up-right')}`,'card10')}</div>`
}
function strip10(){
 return `<div class="strip10" role="group" aria-label="Rullino dei locali">${reels.map(photo10).join('')}</div>`
}
ui.home=()=>`<main class="reels10">${nav('',`<nav>${btn('search','Cerca')}${btn('saved','Salvati')}${btn('how','Come funziona')}</nav>`)}<div class="top10"><div class="label">${I('film-strip')} Palermo • Sconti studenti</div><h1>Fuori dall’aula</h1></div>
 ${strip10()}<div class="controller10">${circle('turn10:-1','arrow-left','Locale precedente')}<span id="current10">${id2(reel+1)}</span><div class="line10">${reels.map((i,j)=>btn('focus10:'+j,'','',V[i].n,`aria-pressed="${reel===j}"`)).join('')}</div><span>08</span>${circle('turn10:1','arrow-right','Locale successivo')}</div>${explore('L’intera selezione')}</main>`
actions.turn10=a=>{reel=wrap(reel+(+a),8);$$('[data-spot]').forEach((el,j)=>{const d=wrap(j-reel+4,8)-4;el.style.setProperty('--d',d);el.style.setProperty('--abs',Math.abs(d));el.toggleAttribute('inert',Math.abs(d)>2);el.classList.toggle('center10',d===0);$('.film10',el).setAttribute('aria-label',(d===0?'Apri ':'Seleziona ')+V[reels[j]].n);$('.card10',el).tabIndex=d===0?0:-1});$$('.line10 button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===reel)));$('#current10').textContent=id2(reel+1)}
actions.focus10=(j,arg,b)=>{if(+j===reel&&b.classList.contains('film10'))goPlace(reels[j]);else actions.turn10(+j-reel)}
function stage10(i){const v=V[i];return `<div class="story10">${btn('photo:'+i+':'+shot,pic(v.photos[shot],'',v.n),'mainpic10','Apri foto intera')}<div class="storybar10">${v.photos.map((_,j)=>btn('image10:'+j,'','',`Mostra foto ${j+1}`,`aria-pressed="${j===shot}"`)).join('')}</div><div class="line storytools10">${circle('step10:-1','arrow-left','Foto precedente')}<b>${id2(shot+1)} / ${id2(v.photos.length)}</b>${circle('step10:1','arrow-right','Foto successiva')}</div></div>`}
ui.venue=i=>{shot=0;const v=V[i];return `${nav()}<main class="detail10"><div id="show10">${stage10(i)}</div><section>${back('Rullino')}<div class="kicker10">${I(glyphs[i])} ${v.type} · ${v.area}</div><h1>${v.n}</h1>${locationLine(i)}${details(i)}<p>${v.desc}</p></section></main>${more(i)}`}
actions.image10=j=>{shot=+j;$('#show10').innerHTML=stage10(pageIndex)}
actions.step10=a=>actions.image10(wrap(shot+(+a),V[pageIndex].photos.length))
ui.mount=i=>{
 if(i===-1)actions.turn10(0)
 const target=$(i<0?'.strip10':'#show10')
 let x=0,y=0
 target.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 target.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)(i<0?actions.turn10:actions.step10)(dx>0?-1:1)},{passive:true})
}
