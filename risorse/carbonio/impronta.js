

'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],I=k=>SEGNI[k]||''
const logo=[
 ['Fvegos-notte','Notte','#060c0a','#a1fcd0','Menta e bianco su fondo scuro'],
 ['Fvegos-giorno','Giorno','#f5fbf9','#00734d','Verde intenso e nero su fondo chiaro'],
 ['Fvegos-inchiostro','Nero','#eaf0ee','#0a0c0d','Nero pieno'],
 ['Fvegos-bianco','Bianco','#21272a','#ffffff','Bianco pieno'],
 ['FV','Monogramma','#060c0a','#a1fcd0','Simbolo FV su fondo trasparente'],
 ['Icona','Icona','#ecf5f0','#060c0a','Simbolo su base scura']
]
let pick=0
const pause=matchMedia('(prefers-reduced-motion:reduce)').matches
const sources=(k,only=false)=>['svg','png'].map(ft=>`<a href="Marchio/${logo[k][0]}.${ft}" download class="${only?'outline':''}" aria-label="Scarica ${logo[k][1]}, ${ft.toUpperCase()}">${I('download-simple')} ${ft.toUpperCase()}</a>`).join('')
all('[data-ic]').forEach(x=>x.innerHTML=I(x.dataset.ic))
function animateMark(explicit=false){
 const el=$('#lockup')
 if(explicit||!pause){
  el.getAnimations().forEach(a=>a.cancel())
  el.animate([{opacity:.4,clipPath:'inset(0 100% 0 0)',transform:'translateX(15px)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'translateX(0)'}],{duration:780,easing:'cubic-bezier(.15,.83,.26,1)'})
 }
}
function select(k){
 pick=k;const [file,n,bg,ink,alt]=logo[k]
 $('#field').style.background=bg;$('#field').style.color=ink
 $('#lockup').src='Marchio/'+file+'.svg';$('#lockup').alt='Fvegos · '+alt
 $('#field').classList.toggle('square',k>=4)
 $('#get').innerHTML=sources(k,true)
 all('[data-version]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.version===k)))
 animateMark()
}
$('#variants').innerHTML=logo.slice(0,4).map((v,k)=>`<button type="button" data-version="${k}">${v[1]}</button>`).join('')
$('#download-list').innerHTML=logo.map(([file,n,bg,ink,alt],k)=>`<article><button type="button" data-preview="${k}" aria-label="Vedi ${n}" style="background:${bg}"><img src="Marchio/${file}.svg" alt="${n}" class="${k>=4?'small':''}"></button><div><h3>${n}</h3><span>${alt}</span></div><div class="download-urls">${sources(k)}</div></article>`).join('')
const sw=[['Menta','#A1FCD0','#060c0a'],['Verde intenso','#00734D','#fff'],['Neve','#F5FBF9','#09100b'],['Inchiostro','#0A0C0D','#edf8f2']]
$('#swatches').innerHTML=sw.map(([n,c,fg],k)=>`<button type="button" data-copy="${k}" style="background:${c};color:${fg}" aria-label="Copia ${n}, ${c}"><b>${n}</b><span>${c} ${I('copy-simple')}</span></button>`).join('')
$('#paper').innerHTML=`<svg aria-label="Costruzione del monogramma FV" role="img" viewBox="-20 -10 140 120">
 <g stroke="#c1efdb" stroke-width=".28" fill="none" opacity=".39">
 ${[4,22,33,51,96.1].map(y=>`<path d="M-17 ${y}H117"/>`).join('')}
 <path d="M-11 0 53 111M-11 42 17 -6M12 116 84 -9M20 116 92 -9M41 117 113 -8"/></g>
 <path class="f" fill="#a1fcd0" d="${FVBrand.f}"/><path class="v" fill="#f3f9f7" d="${FVBrand.v}"/></svg>`
function move(){
 const t=+$('#gutter').value
 $('#paper .f').setAttribute('transform',`translate(${-t*.15},0)`)
 $('#paper .v').setAttribute('transform',`translate(${t*.15},0)`)
 $('#pct').value=t+'%'
}
$('#gutter').addEventListener('input',move)
$('#repeat').addEventListener('click',()=>animateMark(true))
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.hasAttribute('data-version'))select(+b.dataset.version)
 if(b.hasAttribute('data-preview')){select(+b.dataset.preview);$('.lock').scrollIntoView({block:'start',behavior:pause?'instant':'smooth'});$('#repeat').focus({preventScroll:true})}
 if(b.hasAttribute('data-copy')){
  const code=sw[+b.dataset.copy][1]
  try{await navigator.clipboard.writeText(code);$('.message').textContent='Copiato '+code}
  catch{$('.message').textContent='Codice da copiare '+code;const r=new Range();r.selectNodeContents($('.message').firstChild);r.setStart($('.message').firstChild,19);getSelection().removeAllRanges();getSelection().addRange(r)}
 }
})
move();select(0)

