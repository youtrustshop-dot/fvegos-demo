
let mode8='dots',index8=0,paint8=()=>{}
function view8(i){
 return `<div class="visual8"><div class="monitor8">${pic(V[i].photos[0],'','Foto di '+V[i].n)}<canvas aria-hidden="true"></canvas><div class="tag8">${id2(i+1)} / PA</div></div><div class="modes">${[['dots','Retino'],['text','ASCII'],['photo','Foto']].map(([k,t])=>btn('screen8:'+k,t,'',t,`aria-pressed="${mode8===k}"`)).join('')}${motion()}</div></div>`
}
const rail8=(ids=places)=>`<section class="list8" id="esplora"><div class="line"><h2>Indice locali</h2>${btn('search','Cerca '+I('magnifying-glass'),'back')}</div>${ids.map(i=>link(i,`<small>${id2(i+1)}</small><b>${V[i].n}</b><span>${V[i].type}</span><em>${hours(i)}</em><strong>${discount(i)}</strong>${I('arrow-up-right')}`)).join('')}</section>`
function write8(i){let v=V[i];return `<div class="data8"><div class="label"><i></i> PALERMO / SCONTI STUDENTI</div><h1>${v.n}</h1><h2>${discount(i)}</h2><p>${v.product} · ${money(i)} con la card</p><p>${hours(i)}</p><div class="row">${go(i,'Scheda locale')}${circle('walk8:-1','arrow-left','Precedente')}${circle('walk8:1','arrow-right','Successivo')}</div></div>`}
ui.home=()=>`<main>${nav()}<div class="hero8" id="screen8">${write8(index8)}${view8(index8)}</div>${rail8()}</main>`
ui.venue=i=>{const v=V[i];return `<main>${nav()}<div class="hero8 detail8"><section>${back('Indice locali')}<h1>${v.n}</h1>${locationLine(i)}${view8(i)}</section><aside><div class="line">${I('ticket')} <span>FV / ${id2(i+1)} / ${v.type}</span>${heart(i)}</div><h2>${v.offer}</h2><div class="product">${v.product}${pricePair(i)}</div><p>${v.rule}</p>${datePick(i)}${usePass(i)}<div class="blurb8">${v.desc} ${v.extra}.</div>${btn('photo:'+i+':0','Apri le foto '+I('images'),'back')}</aside></div>${rail8(places.filter(j=>j!==i).slice(0,4))}</main>`}
function render8(i){
 const mock=$('.monitor8'),canvas=$('canvas',mock)
 const im=new Image()
 let stamp=-1,id=0,gone=false
 const stop=()=>{gone=true;cancelAnimationFrame(id)}
 im.onload=()=>{
   if(gone)return
   const c=document.createElement('canvas'),w=126,h=99,init=c.getContext('2d',{willReadFrequently:true})
   c.width=w;c.height=h
   const zoom=Math.max(w/im.width,h/im.height)
   init.drawImage(im,(w-im.width*zoom)/2,(h-im.height*zoom)/2,im.width*zoom,im.height*zoom)
   const buf=init.getImageData(0,0,w,h).data
   const dots=Array.from({length:w*h},(_,k)=>(buf[k*4]*.31+buf[k*4+1]*.6+buf[k*4+2]*.09)/255)
   const ctx=canvas.getContext('2d',{alpha:false}),table=' .·:+ox8#@'
   canvas.width=w*10;canvas.height=h*10
   function paint(t){
    if(gone||!canvas.isConnected)return
    if(!quiet&&mode8!=='photo')id=requestAnimationFrame(paint)
    if(t-stamp<80&&stamp>0)return
    stamp=t;ctx.fillStyle='#10130d';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#c2ff42';ctx.font='bold 13px monospace'
    const wave=quiet?-.4:((t*.00009)%1)*1.6-.3
    ctx.beginPath()
    for(let k=0;k<dots.length;k++){
     const x=k%w,y=Math.floor(k/w),q=Math.abs(wave-x/w*.86-y/h*.14),l=Math.min(1,Math.max(0,(dots[k]-.12)*1.25)+Math.max(0,.22-q*3))
     if(mode8==='text'){ctx.fillText(table[Math.round(l*9)],x*10+1,y*10+9)}
     else{const r=Math.pow(l,.82)*6;if(r>.33){ctx.moveTo(x*10+5+r,y*10+5);ctx.arc(x*10+5,y*10+5,r,0,2*Math.PI)}}
    }
    ctx.fill()
   }
   paint8=()=>{cancelAnimationFrame(id);stamp=-1;mock.classList.toggle('real8',mode8==='photo');if(mode8!=='photo')paint(performance.now())}
   paint8()
 }
 im.src=RASTER[i]
 return stop
}
ui.mount=i=>render8(i<0?index8:i)
ui.motion=()=>paint8()
actions.screen8=n=>{mode8=n;$$('.modes [data-a^="screen8"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a==='screen8:'+n)));paint8()}
actions.walk8=v=>{stopScene?.();index8=wrap(index8+Number(v),V.length);$('#screen8').innerHTML=write8(index8)+view8(index8);stopScene=render8(index8)}
