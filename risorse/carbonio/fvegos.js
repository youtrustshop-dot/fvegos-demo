

'use strict'
const FVApp=window.FVApp=(()=>{
 const {logo,linkTo:L}=FVsite
 const groups=[
  ['home','Esplora','compass',fvMetalHero,'Sconti studenti a Bologna'],
  ['oggi','Oggi','sun',fvNight,'Dopo le lezioni'],
  ['citta','Mappa 3D','map-trifold',fvTown,'Bologna in 3D'],
  ['budget','Budget','receipt',fvReceipt,'Scegli il budget'],
  ['manifesti','Manifesti','stack',fvPosters,'Manifesti a Bologna']
 ]
 const section=()=>location.hash.slice(1).split('/')[0]||'home'
 const match=()=>Math.max(0,groups.findIndex(q=>q[0]===section()))
 const selected=()=>groups[match()][0]
 let lastGroup='home',lastMain='home',lastHistory='',point=null
 const validate=x=>/^locale\/[0-7]$|^(?:catalogo|area|mappa|salvati|itinerario|storico|oggi|citta|budget|manifesti|home|locale-partner|verifica|segnala)(?:\/[0-7])?$/.test(x)
 const normalize=x=>validate(x)?x:'home'
 const sectionLinks=(mobile=false)=>groups.map(([target,name,ico],j)=>`<a href="#${target}" ${section()===target?'aria-current="page"':''} ${mobile?'':'class="fa-link"'}>${mobile?I(ico):''}<span>${name}</span></a>`).join('')
 const tabs=()=>`<nav class="fa-tabs" aria-label="Sezioni principali">${sectionLinks(true)}</nav>`
 function header(){
  return `<header class="fv-head fa-head">${logo()}<nav aria-label="Sezioni principali">${sectionLinks()}</nav><div class="fv-head-tools">
   ${circle('search','magnifying-glass','Cerca locali e offerte')}
   ${btn('saved',I('heart')+'<i data-count>'+saved.size+'</i>','circle fa-saved','Locali salvati')}
   ${L('area',I('user-circle'),'circle fv-my','Area personale')}
   ${btn('pass',I('cardholder')+'<span>La mia card</span>','fv-wallet')}
   ${circle('menu','list','Menu','fv-head-menu')}
  </div></header>`
 }
 function before(){
  const raw=location.hash.slice(1)||'home'
  if(lastHistory&&lastHistory!==raw)positions.set(lastHistory,scrollY)
  const target=normalize(raw)
  if(/^(?:home|oggi|citta|budget|manifesti)(?:\/[0-7])?$/.test(raw)){
   if(selected()==='citta'){
    const id=raw.split('/')[1]
    if(id!==undefined&&places.includes(+id))FVscena.city=+id
   }
   if(selected()==='budget'&&lastGroup!=='budget')FVsite.setMax(FVscena.budget)
   if(selected()!=='budget'&&lastGroup==='budget')FVsite.clearBudget?.(FVscena.budget)
   lastGroup=selected()
  }
  if(raw.startsWith('locale/')){
   if(lastHistory&&!lastHistory.startsWith('locale/'))lastMain=normalize(lastHistory)
  }
  root.dataset.style=String(17+match())
  root.dataset.section=selected()
  point=target
  lastHistory=raw
 }
 const positions=new Map()
 function after(path){
  const key=lastHistory
  if(pageIndex===-1){
   document.title='Fvegos · '+groups[match()][4]
   if(key==='home'&&!positions.has('home'))positions.set('home',0)
  }else if(pageIndex>=0)document.title=V[pageIndex].n+' · Fvegos'
  else if(path)document.title=path.title+' · Fvegos'
  const view=$('.fv-detail .fv-backbar')
  if(view){
   const last=normalize(lastMain),from=last.split('/')[0]
   const label=({home:'Torna alla home',catalogo:'Tutti i locali',mappa:'Torna alla mappa',salvati:'Torna ai salvati',itinerario:'La mia giornata',area:'Area personale',storico:'Le mie visite',citta:'Torna alla città',budget:'Torna al budget',manifesti:'Torna ai manifesti',oggi:'Torna a oggi','locale-partner':'Torna al locale',verifica:'Torna alla cassa'})[from]||'Indietro'
   view.firstElementChild.outerHTML=L(last,I('arrow-left')+label,'back')
   if(last==='catalogo')view.lastElementChild.outerHTML=L('mappa/'+pageIndex,I('map-trifold')+' Mappa')
  }
  if(!path&&pageIndex>=0){
   const anchor=$('.fv-detail-side>div:nth-child(2) [data-a^="city:"]')
   if(anchor)anchor.outerHTML=L('citta/'+pageIndex,I('cube')+' Nella città 3D','fx-hollow')
  }
  if(path?.name==='mappa'){
   const a=$('.fx-main a[href*="19-Atlante.html"]')
   if(a)a.outerHTML=L(a.getAttribute('href').split('#').pop(),'Città 3D '+I('cube'),'fx-hollow')
  }
  const main=$('main')
  if(main&&!quiet&&pageIndex===-1)main.animate([{opacity:.64},{opacity:1}],{duration:380,easing:'ease-out'})
  document.querySelectorAll('.fa-tabs').forEach(t=>t.remove())
  app.insertAdjacentHTML('beforeend',tabs())
  const back=lastView.startsWith('locale/')||lastView.startsWith('mappa/')||lastView==='catalogo'||returnExplicit
  const to=positions.get(point)||0
  if(pageIndex===-1||back&&pageIndex===-2)scrollTo({top:back?to:0,behavior:'instant'})
  lastView=key;returnExplicit=false
 }
 let lastView='',returnExplicit=false
 function quick(){
  const samples=[
   ['pausa','pizza','Pranzo entro 8 €','Martedì alle 13.00'],
   ['vicini','person-simple-walk','A piedi in 10 minuti','Dal campus'],
   ['dopo','clock','Dopo le lezioni','Mercoledì alle 19.30']
  ]
  return `<div class="fa-picks" role="group" aria-label="Filtri rapidi">${samples.map(([n,i,t,k])=>btn('faQuick:'+n,I(i)+`<div><b>${t}</b><small>${k}</small></div>`+I('arrow-up-right'),'')).join('')}</div>`
 }
 const reels=[
  ['oggi','notte','Oggi a Bologna','Un’idea per ogni ora della giornata.'],
  ['citta','miniatura','Mappa 3D','Trova le offerte vicino al campus.'],
  ['budget','spicchio','Il mio budget','Scegli la spesa per persona.'],
  ['manifesti','palco','Manifesti','Concerti, cinema e posti da scoprire.']
 ]
 function more(){
  const k=match()
  return `<section class="fa-more"><h2>Esplora Bologna</h2><div class="fa-minis">${reels.filter(([key])=>key!==selected()).map(([key,img,t,te])=>L(key,`<div>${pic(img,'','')}${I('arrow-up-right')}</div><h3>${t}</h3><p>${te}</p>`)).join('')}</div></section>`
 }
 function home(){
  const k=match(),slot=groups[k]
  return `<div class="fv-shell fv-home">${header()}<main><section class="fv-hero" aria-label="In primo piano">${slot[3]()}</section>${k===0?quick():''}${FVsite.browser()}${more()}${FVsite.endNote()}</main></div>`
 }
 function menu(){
  return `<div class="fa-menutop">${groups.map(([target,name,ic])=>L(target,I(ic)+name)).join('')}</div>`
 }
 function links(){
  return `<div class="fa-exit"><a href="00-Fvegos.html" target="_top">Versione storica ${I('arrow-up-right')}</a><a href="index.html#confronta/0/22" target="_top">Prima e dopo ${I('columns')}</a><a href="Marchio.html" target="_top">Il nuovo marchio ${I('arrow-up-right')}</a></div>`
 }
 actions.faQuick=k=>{
  const choices={pausa:{limit:8,week:2,hr:13},vicini:{walk:10},dopo:{week:3,hr:19.5}}
  if(!choices[k])return
  FVsite.apply(choices[k]);exploreFocus()
 }
 const originalExplore=()=>{closeBox();if($('#esplora'))exploreFocus();else location.hash='catalogo'}
 actions.explore=originalExplore
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(!a)return
  if(a.classList.contains('back'))returnExplicit=true
  if((a.closest('.fa-head,.fa-tabs')||a.classList.contains('fv-logo'))&&a.getAttribute('href')==='#'+lastHistory){
   e.preventDefault();e.stopImmediatePropagation();closeBox()
   if(pageIndex===-1&&a.closest('.fa-head,.fa-tabs')&&!a.classList.contains('fv-logo')&&match()===0&&scrollY<100)return exploreFocus()
   scrollTo({top:0,behavior:quiet?'instant':'smooth'})
  }
 },true)
 ui.home=home
 function markCity(i){
  if(match()!==2||!places.includes(i))return
  const to='citta/'+i
  history.replaceState(null,'','#'+to)
  lastHistory=to;lastView=to;point=to
 }
 return {before,after,header,groups,menu,links,match,markCity}
})()

