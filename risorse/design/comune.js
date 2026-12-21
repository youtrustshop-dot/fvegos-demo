'use strict';
/* Strato comune delle 15 proposte (si carica dopo base.js e prima di NN.js).
   Porta le anteprime a Palermo, usa il marchio di risorse/marchio e scrive i fatti di Fvegos.
   Locali, prezzi e indirizzi restano esempi inventati: lo dice il piè di pagina. */
const FVP=(()=>{
 const zone={'Forno Lento':'Ballarò','Luce':'Quattro Canti','Cinema Astra':'Politeama','Frequenza':'Kalsa','Forma':'Libertà','Nami':'Vucciria','Capitolo':'Capo','Nuvola':'Teatro Massimo'}
 for(const v of LUOGHI)if(zone[v.n])v.area=zone[v.n]
 const fatti='Fvegos è nata a Palermo nel 2020 come card sconto per studenti. Da gennaio 2027 i locali possono dare anche una carta fedeltà nel Wallet del telefono.'
 /* Pianta schematica del centro storico: Cassaro e via Maqueda si incrociano ai Quattro Canti e dividono i quattro mandamenti. */
 const mappa=(cls='')=>`<svg class="fvp-map ${cls}" viewBox="0 0 1400 1000" role="img" aria-label="Pianta schematica del centro storico di Palermo">
 <defs><pattern id="fvp-onde" width="44" height="22" patternUnits="userSpaceOnUse"><path d="M0 15q11-9 22 0t22 0" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="3"/></pattern></defs>
 <clipPath id="fvp-bordo"><rect width="1400" height="1000" rx="56"/></clipPath>
 <g clip-path="url(#fvp-bordo)"><path class="fvp-mare" d="M1120 0H1400V1000H1195Q1170 800 1200 650Q1235 510 1170 390Q1110 250 1120 0Z"/><path d="M1120 0H1400V1000H1195Q1170 800 1200 650Q1235 510 1170 390Q1110 250 1120 0Z" fill="url(#fvp-onde)"/></g>
 <path class="fvp-terra" d="M150 140Q420 70 760 90L1120 90Q1110 250 1170 390Q1235 510 1200 650Q1170 800 1190 905Q760 965 420 915Q150 870 110 640Q80 380 150 140Z"/>
 ${[[230,200,170,120],[450,170,150,140],[250,360,190,100],[470,345,140,115],[800,180,170,120],[990,250,90,120],[790,345,160,115],[980,400,110,85],[230,620,180,120],[440,610,160,140],[260,780,170,90],[460,790,150,90],[790,610,170,130],[990,620,100,120],[800,780,180,90],[1000,775,70,80]].map(([x,y,w,h])=>`<rect class="fvp-isolato" x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/>`).join('')}
 <path class="fvp-via" d="M120 525Q700 505 1165 500"/><path class="fvp-via" d="M690 105Q705 520 712 910"/>
 <circle class="fvp-canti" cx="702" cy="512" r="34"/>
 <g class="fvp-nomi"><text x="330" y="330">Capo</text><text x="880" y="330">Loggia</text><text x="330" y="590">Albergheria</text><text x="880" y="590">Kalsa</text><text x="1290" y="470" class="fvp-blu">Cala</text><text x="668" y="482" class="fvp-piccolo" style="text-anchor:end">Quattro Canti</text><text x="400" y="545" class="fvp-piccolo">Corso Vittorio Emanuele</text><text x="725" y="880" class="fvp-piccolo">Via Maqueda</text></g>
 </svg>`
 /* Marchio ufficiale: il segno e la scritta sono un'unica forma, il segno prende il verde Fvegos. */
 mark=function(){return `<a class="brand fvm" href="#home" aria-label="Fvegos, home"><i class="fvm-m" aria-hidden="true"></i></a>`}
 const footer0=footer
 footer=function(){return footer0().replace(/Anteprima per studenti · Bologna/,'Card studenti a Palermo dal 2020').replace(/La card è un facsimile\./,'Foto generate come segnaposto, card in facsimile.')}
 const info0=showInfo
 showInfo=function(){info0();$('#dialog .modal-body')?.insertAdjacentHTML('beforeend',`<p class="fvp-fatti">${fatti}</p>`)}
 const city0=showCity
 showCity=function(i){city0(i);const p=$('#dialog .cityPic');if(p){p.innerHTML=mappa();p.classList.add('fvp-citypic')}}
 /* I testi condivisi (base.js, avvio.js, carbonio) nominano ancora Bologna: li correggiamo mentre si disegnano. */
 const fix=s=>s.replace(/\bBologna\b/g,'Palermo')
 const walk=node=>{
  if(node.nodeType===3){if(node.data.includes('Bologna'))node.data=fix(node.data);return}
  if(node.nodeType!==1)return
  for(const a of ['alt','aria-label','title','placeholder'])if(node.getAttribute(a)?.includes('Bologna'))node.setAttribute(a,fix(node.getAttribute(a)))
  for(const c of node.childNodes)walk(c)
 }
 const watch=new MutationObserver(list=>{for(const m of list){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk)}if(document.title.includes('Bologna'))document.title=fix(document.title)})
 watch.observe(document.body,{childList:true,subtree:true,characterData:true})
 return {mappa,fatti}
})()
