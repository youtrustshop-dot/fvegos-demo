

'use strict'
const Metallo=(()=>{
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
 function base(canvas,j=0,back=false){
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
  const mono=(n,t,x,y,space=1.6)=>{c.font='400 '+n+'px space-mono,monospace';if('letterSpacing'in c)c.letterSpacing=space+'px';c.fillText(t,x,y)}
  const reg=(sz,t,x,y)=>{c.font='600 '+sz+'px onest,system-ui';if('letterSpacing'in c)c.letterSpacing='-1.6px';c.fillText(t,x,y)}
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
   mono(25,'STUDENT PASS',84,692,5.5)
   reg(64,'Palermo',80,780)
   c.globalAlpha=.88;mono(23,'FV   /   01',85,828,3)
   c.restore()
   c.save();c.translate(1345,754);c.rotate(-Math.PI/2);mono(21,'FACSIMILE',0,0,3.8);c.restore()
   for(let m=0;m<7;m++)for(let n=0;n<7;n++){
    c.fillStyle=text;c.globalAlpha=(m===0||n===6)?.72:.38
    c.beginPath();c.arc(91+m*9,372+n*9,1.9,0,Math.PI*2);c.fill()
   }
  }else{
   c.fillStyle='#070808';c.fillRect(0,78,1422,164);c.fillStyle=text;mono(27,'CARD STUDENTI    /    PALERMO',80,331,3.6)
   reg(52,'Mostra la card prima del conto.',78,430)
   reg(35,'Controlla nella scheda i giorni e gli orari dello sconto.',80,496)
   c.globalAlpha=.75;mono(26,'DEMO   •   SOLO PER LA PROVA',80,776,3)
   c.globalAlpha=1;path(c,markPath,1108,617,2.1,text)
  }
  c.restore()
 }
 function paint(container,j){
  const face=$('.fvc-obverse canvas',container),back=$('.fvc-reverse canvas',container)
  if(face&&back){base(face,j);base(back,j,true)}
 }
 function mount(){
  const shell=$('.lega-oggetto'),card=$('.fvc-model'),wrap=$('.lega-float')
  if(!card)return ()=>{}
  let active=true,show=true,frameId=0,t0=performance.now(),last=t0,x=0,y=0,ix=0,iy=0,deg=0,goal=0,speed=0,hold=null,noClick=0,spinPhase=0,flash=0,reverse=false
  const idx=()=>FVscena.fin|0
  paint(shell,idx())
  document.fonts.ready.then(()=>{if(active)paint(shell,idx())})
  const animate=()=>{if(!active||frameId||!show||document.hidden)return;frameId=requestAnimationFrame(loop)}
  function loop(now){
   frameId=0
   if(!active||!show||document.hidden)return
   const d=Math.min(38,Math.max(1,now-last));last=now
   const impulse=1-Math.exp(-d/85),follow=1-Math.exp(-d/130)
   x+=(ix-x)*follow;y+=(iy-y)*follow
   if(quiet){x=0;y=0;deg=goal;speed=0}
   else{
    if(hold){deg+=(goal-deg)*(1-Math.exp(-d/39));speed=0}
    else{const n=Math.max(1,Math.ceil(d/6));for(let j=0;j<n;j++){let dt=d/n;speed+=((goal-deg)*.000169-speed*.0235)*dt;deg+=speed*dt}}
    spinPhase+=d*.00069
   }
   const a=quiet?0:Math.sin(spinPhase+.9),b=quiet?0:Math.cos(spinPhase*.73)
   const z=quiet?1:Math.min(1,(now-t0)/1520)
   const approach=1-FVTimed.settle[Math.max(0,Math.min(1000,Math.round(z*1000)))]
   const roll=-10.55+a*1.9+y*2.3-approach*9
   const pitch=9+b*5.2-y*15+approach*13
   const yaw=-13.6+x*18+deg+(quiet?0:Math.sin(spinPhase*.95)*6.7)-approach*42
   wrap.style.transform=`translate3d(${approach*12}%,${a*2.5+approach*6}%,0) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg)`
   const gl=(x*.62+a*.48)*48+43+Math.sin(yaw*.01745)*18+approach*76
   card.style.setProperty('--pos',gl.toFixed(2)+'%')
   card.style.setProperty('--my',(y*42+27).toFixed(2)+'%')
   shell.style.setProperty('--ray',((a+x)*6-12)+'deg')
   shell.style.setProperty('--bias',(x*5+1.5)+'%')
   if(!quiet)animate()
  }
  function flip(event){
   if(event&&event.detail>0&&performance.now()<noClick)return
   reverse=!reverse;goal=reverse?180:0
   card.setAttribute('aria-pressed',String(reverse))
   card.setAttribute('aria-label',reverse?'Torna al fronte della card':'Gira la card per vedere il retro')
   $('.lega-flip span').textContent=reverse?'Torna al fronte':'Gira la card'
   animate()
  }
  actions.gira=(_v,_a,_b,e)=>flip(e)
  actions.materiale=(n,_,b)=>{
   FVscena.fin=Number(n);storeSet('metallo',idx());paint(shell,idx())
   $$('[data-a^="materiale:"]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
   $('#lega-choice').textContent=finiture[idx()]
   if(!quiet){speed+=.122;$('.fvc-obverse').animate([{opacity:.55},{opacity:1}],{duration:420})}
   animate()
  }
  shell.onpointermove=e=>{
   if(quiet||(!hold&&e.pointerType==='touch'))return
   if(hold){goal=hold.origin+(e.clientX-hold.x)*190/Math.max(240,card.clientWidth*.86);iy=Math.min(1,Math.max(-1,(e.clientY-hold.y)/110));return}
   const r=shell.getBoundingClientRect()
   ix=(e.clientX-r.left)/r.width*2-1;iy=(e.clientY-r.top)/r.height*2-1
  }
  shell.onpointerleave=()=>{if(!hold)ix=iy=0}
  card.onpointerdown=e=>{
   if(quiet||!e.isPrimary||e.button!==0)return
   hold={x:e.clientX,y:e.clientY,origin:goal};card.setPointerCapture(e.pointerId);card.classList.add('grabbing')
  }
  function end(e){
   if(!hold)return
   const changed=Math.abs(e.clientX-hold.x)>12,delta=Math.abs(goal-hold.origin)
   goal=reverse?180:0
   hold=null;card.classList.remove('grabbing');ix=iy=0
   if(changed&&e.type!=='pointercancel'){
    noClick=performance.now()+360
    if(delta>39){const sign=deg>=goal?1:-1;flip();if(Math.abs(deg-goal)>195)deg+=sign>0?-360:360}
   }
   animate()
  }
  card.onpointerup=card.onpointercancel=end
  const obs=new IntersectionObserver(([e])=>{show=e.isIntersecting;if(show)animate()});obs.observe(shell)
  document.addEventListener('visibilitychange',animate)
  animate()
  return Object.assign(()=>{active=false;cancelAnimationFrame(frameId);obs.disconnect();document.removeEventListener('visibilitychange',animate)},{poke:animate})
 }
 return {mount,base}
})()

