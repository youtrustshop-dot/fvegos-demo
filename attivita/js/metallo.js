'use strict';
/* Tessera di metallo di Carbonio (materia.js di Astra), adattata alla carta fedeltà del locale.
   Superficie spazzolata, monogramma lucido e incisioni restano quelli di Astra; cambiano solo i testi e i timbri. */
window.Metallo = (() => {
 const markPath=new Path2D(FVBrand.mark),wordPath=new Path2D(FVBrand.word)
 const palettes=[
  ['#586468','#1a2123','#080b0f','#363f43','#c2ffe6','#d6fff5','#9dffcc','#f5fbfb','#4f706b'],
  ['#f3f5f4','#bcc4cc','#ccd3da','#a7b2c2','#e8fafa','#fdf7ff','#f1fafa','#15232e','#abc2ff'],
  ['#0c8b7b','#075047','#012923','#096153','#e6fb99','#f1ffd9','#a4fab6','#f5fff0','#397649']]
 const path=(c,p,x,y,k,col,border=0)=>{c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col;c.fill(p);if(border){c.lineWidth=border;c.strokeStyle='#fcfffecc';c.stroke(p)}c.restore()}
 function gradient(c,x,y,u,v,stops){
  const g=c.createLinearGradient(x,y,u,v)
  stops.forEach(([n,k])=>g.addColorStop(n,k));return g
 }
 const word=(c,x,y,s,col)=>path(c,wordPath,x,y,s,col)
 function base(canvas,j=0,back=false,opz={nome:'Pizzeria Esempio',riga:'7 timbri su 10 · premio: una margherita',fatti:7,totale:10}){
  const [a,b,d,f,k,bright,green,text,ice]=palettes[j],c=canvas.getContext('2d',{alpha:false})
  c.save();c.scale(canvas.width/1422,canvas.height/892)
  c.fillStyle=gradient(c,115,0,1240,892,[[0,a],[.16,b],[.57,d],[.87,b],[1,f]]);c.fillRect(0,0,1422,892)
  // Micro incisioni parallele, fissate al materiale e identiche a ogni fotogramma.
  let seed=547
  function noise(){seed=(seed*16807)%2147483647;return seed/2147483647}
  c.save()
  c.translate(711,446);c.rotate(-.27)
  for(let i=-850;i<850;i++){
   c.fillStyle=noise()<.51?'#ffffff':'#000000';c.globalAlpha=.005+.046*noise()
   c.fillRect(-1040,i,2080,noise()+.37)
  }
  c.restore()
  c.save()
  c.beginPath();c.rect(0,0,1422,892);c.clip()
  for(let n=0;n<124;n++){
   c.beginPath()
   const alpha=(Math.sin(n*.152)+1)*.059+.05
   c.strokeStyle=j===1?'#172f44':k;c.lineWidth=n%4===0?1.38:.82
   c.globalAlpha=alpha
   const x=n*7,y=n*4
   c.moveTo(-50,482+y*1.35)
   c.bezierCurveTo(470,217+y*2.15,600+x*.36,1175-y*1.9,1530,136+y*.52)
   c.stroke()
  }
  c.restore()
  c.fillStyle=text;c.strokeStyle=text;c.lineWidth=5
  c.textBaseline='alphabetic'
    const reg=(sz,t,x,y,sp='-2.6px',w=600)=>{c.font=w+' '+sz+'px dm-sans,system-ui';if('letterSpacing'in c)c.letterSpacing=sp;c.fillText(t,x,y)}
  if(!back){
   word(c,78,56,1.14,text)
   c.save();c.translate(-925,290);c.lineCap='round'
   for(let h of [25,43,61,79]){c.beginPath();c.arc(1098,121,h*.69,-.62,.62);c.stroke()}
   c.restore()
   // Monogramma con un bisello lucido, riflessi spezzati e ombra di contatto.
   c.save();c.translate(545,-70);c.scale(9.68,9.68);c.rotate(.086)
   for(let off=1.35;off>0;off-=.25)path(c,markPath,off*.48,off,1,off>1.05?'#000000a6':off>.4?ice:'#dbfff5')
   const shiny=gradient(c,12,16,92,80,[[0,ice],[.14,bright],[.25,k],[.34,'#496569'],[.427,'#193536'],[.46,'#527976'],[.562,'#fbfff7'],[.644,j===2?'#9ff8aa':'#a3c4c6'],[.697,'#3b5f65'],[.77,'#142d30'],[.86,ice],[.96,bright],[1,k]])
   c.fillStyle=shiny;c.fill(markPath)
   c.lineWidth=.16;c.strokeStyle=bright;c.stroke(markPath)
   c.clip(markPath)
   for(let v=-25;v<204;v+=.21){c.beginPath();c.moveTo(-v,0);c.lineTo(115-v*.8,117);c.strokeStyle=noise()<.5?'#101911':'#ffffff';c.lineWidth=.083;c.globalAlpha=noise()*.145;c.stroke()}
   c.restore()
   c.save();c.fillStyle=text
   reg(38,'Carta fedeltà',84,676,'-0.6px',500)
   reg(68,opz.nome,80,770)
   c.globalAlpha=.9;reg(34,opz.riga,84,830,'-0.6px',500)
   c.restore()
   for(let m=0;m<opz.totale;m++){
    c.beginPath();c.arc(1000+ (m%5)*62,700+Math.floor(m/5)*62,21,0,Math.PI*2)
    if(m<opz.fatti){c.fillStyle=text;c.globalAlpha=.92;c.fill()}else{c.strokeStyle=text;c.globalAlpha=.55;c.lineWidth=2.4;c.stroke()}
   }
   c.globalAlpha=1
  }else{
   c.fillStyle='#070808';c.fillRect(0,78,1422,164);c.fillStyle=text
   reg(52,'Mostra la carta alla cassa.',78,380)
   reg(34,'Un timbro a ogni visita, il premio lo sceglie il locale.',80,446,'-0.6px',500)
   c.globalAlpha=.75;reg(28,'Esempio, solo per la prova',80,776,'-0.3px',500)
   c.globalAlpha=1;path(c,markPath,1108,617,2.1,text)
  }
  c.restore()
 }
 return {base, finiture: ['Grafite', 'Argento', 'Menta']}
})();
