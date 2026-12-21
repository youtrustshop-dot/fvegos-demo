'use strict';
/* Fvegos per le attività: funzioni comuni a tutti i pezzi. Nessun dato lascia il dispositivo. */
const FV = window.FV = {};
FV.$ = (s, r = document) => r.querySelector(s);
FV.$$ = (s, r = document) => [...r.querySelectorAll(s)];
FV.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
FV.euro = (n, dec = 0) => new Intl.NumberFormat('it-IT', {style: 'currency', currency: 'EUR', maximumFractionDigits: dec, minimumFractionDigits: dec}).format(n);
FV.num = n => new Intl.NumberFormat('it-IT').format(Math.round(n));
FV.fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
FV.store = {
  get(k, d) { try { const v = localStorage.getItem('fv-att:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('fv-att:' + k, JSON.stringify(v)); } catch {} }
};
FV.toast = (testo, ms = 2600) => {
  FV.$('.toast')?.remove();
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = testo;
  document.body.append(t); setTimeout(() => t.remove(), ms);
};

/* Icone a tratto, un solo set, spessore 1,7 */
const P = {
  freccia: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ok: '<path d="M5 12.5l4.2 4.2L19 7"/>',
  no: '<path d="M6 6l12 12M18 6L6 18"/>',
  meno: '<path d="M6 12h12"/>',
  timbro: '<path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',
  campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  telefono: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
  orologio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  euro: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M4 10.5h9M4 13.5h9"/>',
  scudo: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  persone: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M16.5 14.6c2.3.2 4 1.7 4.5 4.4"/>',
  studenti: '<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4V11M21.5 9v5"/>',
  banco: '<path d="M3 10h18v10H3zM5 10V6.5h14V10M8 14h3"/>',
  grafico: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  messaggio: '<path d="M4 5.5h16v10H9l-5 4z"/>',
  casa: '<path d="M4 11l8-6.5 8 6.5V20H4z"/><path d="M10 20v-5h4v5"/>',
  utenti: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  mese: '<path d="M4 19h16M6 16l4-5 3 3 5-7"/>',
  matita: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"/>',
  foto: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="12" cy="12" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  luogo: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  sole: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  luna: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  firma: '<path d="M3 17c3-1 4-8 6-8s0 8 3 8 3-4 5-4 2 3 4 3M3 21h18"/>',
  chiave: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>',
  pizza: '<path d="M12 21L3.5 6.5C8.8 3.5 15.2 3.5 20.5 6.5z"/><circle cx="10" cy="9.5" r="1"/><circle cx="14" cy="12" r="1"/><circle cx="11.5" cy="15" r="1"/>',
  tazza: '<path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 9.5h1.5a2.5 2.5 0 0 1 0 5H16M7 3.5v2M11 3.5v2"/>',
  forbici: '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 17M8 15.5L20 7"/>',
  peso: '<path d="M3 9.5v5M21 9.5v5M6 7v10M18 7v10M6 12h12"/>',
  scontrino: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  lampo: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
  bersaglio: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  cerchio: '<circle cx="12" cy="12" r="8.5"/>'
};
FV.ico = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.cerchio}</svg>`;
FV.icoSettore = {pizzeria: 'pizza', bar: 'tazza', salone: 'forbici', palestra: 'peso'};

/* Marchio: segno FV e parola, dai tracciati di Carbonio */
FV.marchio = (piccolo = '') => {
  const B = window.FVBrand;
  const segno = B ? `<svg class="segno" viewBox="0 0 98 100" fill="currentColor" aria-hidden="true"><path d="${B.mark}"/></svg>` : FV.ico('timbro', 'segno');
  const parola = B ? `<svg class="parola" viewBox="0 0 ${B.width} 112" fill="currentColor" aria-hidden="true"><path d="${B.word}"/></svg>` : '<span>Fvegos</span>';
  return `${segno}${parola}<span class="sr">Fvegos</span>${piccolo ? `<small>${piccolo}</small>` : ''}`;
};
FV.$$('[data-marchio]').forEach(el => el.innerHTML = FV.marchio(el.dataset.marchio));
FV.$$('[data-ico]').forEach(el => el.insertAdjacentHTML('afterbegin', FV.ico(el.dataset.ico, el.dataset.icoClass || '')));

/* Entrate allo scorrimento: entra, svela. Una volta sola. */
FV.osserva = (root = document) => {
  const els = FV.$$('.entra:not(.vista),.svela:not(.vista)', root);
  if (FV.fermo || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('vista')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vista'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px', threshold: .12});
  els.forEach(e => io.observe(e));
};


/* Barra in alto che si stringe scorrendo e invito fisso sul telefono */
FV.barra = () => {
  const nav = FV.$('.nav'), fisso = FV.$('.fisso'), hero = FV.$('.hero');
  let ultimo = 0;
  const su = () => {
    const y = scrollY;
    nav?.classList.toggle('stretta', y > 40);
    if (fisso && hero) {
      // la barra compare solo quando il bottone grande dell'apertura è uscito dallo schermo
      const cta = hero.querySelector('.btn.p'), c = cta?.getBoundingClientRect();
      const ctaFuori = c ? c.bottom < 0 : y > hero.offsetTop + hero.offsetHeight * .7;
      const offerta = FV.$('#offerta'), r = offerta?.getBoundingClientRect();
      const sopraOfferta = r && r.top < innerHeight && r.bottom > 0;
      const piede = FV.$('.piede')?.getBoundingClientRect(), sulPiede = piede && piede.top < innerHeight;
      fisso.classList.toggle('su', ctaFuori && !sopraOfferta && !sulPiede);
    }
    ultimo = y;
  };
  addEventListener('scroll', su, {passive: true}); su();
};

/* Shader WebGL scritto per Fvegos: aurora menta con grana (prima schermata) e varianti.
   Si ferma fuori schermo e con "riduci movimento" disegna un solo fotogramma. */
FV.shader = (canvas, tipo = 'aurora') => {
  const gl = canvas.getContext('webgl', {antialias: false, alpha: true, premultipliedAlpha: false});
  if (!gl) { canvas.remove(); return null; }
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const comune = `precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}`;
  const fs = {
    aurora: comune + `void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.);
      float tt=t*.045;vec2 q=vec2(fbm(p*1.4+tt),fbm(p*1.4-tt+3.1));
      float cort=fbm(vec2(p.x*1.1+q.x*1.6,p.y*.35+tt*1.3));
      float banda=smoothstep(.15,.95,uv.y)*smoothstep(1.05,.45,uv.y);
      float a=pow(cort,2.2)*banda*1.9;
      vec2 mm=m/r;float vic=.35*exp(-8.*distance(uv,mm));
      vec3 menta=vec3(.63,.99,.82),ciano=vec3(.25,.96,1.),bosco=vec3(.02,.12,.1);
      vec3 c=mix(bosco,mix(menta,ciano,smoothstep(.3,.8,q.y)),clamp(a+vic,0.,1.));
      c*=a+vic*.8;float g=(h(gl_FragCoord.xy+fract(t))-.5)*.06;
      gl_FragColor=vec4(c+g,clamp(a*1.2+vic,0.,1.));}`,
    caustica: comune + `void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.)*3.;float tt=t*.25;
      vec2 i=p;float c=1.;for(int k=0;k<4;k++){float s=tt*(1.-3.5/float(k+1));i=p+vec2(cos(s-i.x)+sin(s+i.y),sin(s-i.y)+cos(s+i.x));
      c+=1./length(vec2(p.x/(sin(i.x+s)/.006),p.y/(cos(i.y+s)/.006)));}
      c/=4.;c=1.17-pow(c,1.4);float v=pow(abs(c),8.);
      vec3 col=vec3(.02,.09,.08)+vec3(.35,.95,.78)*v*.55+vec3(.25,.9,1.)*v*.25;
      gl_FragColor=vec4(col,.9);}`,
    labirinto: comune + `void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.)*9.;vec2 id=floor(p),f=fract(p)-.5;
      float s=step(.5,h(id))*2.-1.;f.x*=s;float d=abs(abs(f.x+f.y)-.5)*.7071;
      vec2 c2=f-sign(f.x+f.y+.001)*.5;float arco=abs(length(c2)-.5);
      float onda=.5+.5*sin(t*.6+id.x*.4+id.y*.3);
      float l=smoothstep(.06,.0,arco)*(.25+.75*onda);
      vec3 col=mix(vec3(.01,.05,.05),vec3(.55,.98,.8),l*.55);
      gl_FragColor=vec4(col,l*.8+.1);}`,
    costellazione: comune + `void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.);float col=0.;
      for(int i=0;i<24;i++){float fi=float(i);vec2 c=vec2(h(vec2(fi,1.)),h(vec2(fi,7.)));c+=.08*vec2(sin(t*.3+fi),cos(t*.25+fi*1.3));c.x*=r.x/r.y;
      float d=distance(p,c);col+=.0016/(d*d+.0006);}
      vec3 c3=vec3(.63,.99,.82)*min(col,1.2);gl_FragColor=vec4(c3,min(col,1.)*.9);}`
  }[tipo] || '';
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { canvas.remove(); return null; }
  gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't'), uM = gl.getUniformLocation(pr, 'm');
  let vis = true, raf = 0, mx = -999, my = -999;
  const scala = Math.min(devicePixelRatio, 1.5) * (tipo === 'aurora' ? .6 : .5);
  const misura = () => { canvas.width = Math.max(1, canvas.clientWidth * scala); canvas.height = Math.max(1, canvas.clientHeight * scala); gl.viewport(0, 0, canvas.width, canvas.height); };
  const disegna = ms => { gl.uniform2f(uR, canvas.width, canvas.height); gl.uniform1f(uT, ms / 1000 + 20); gl.uniform2f(uM, mx * scala, (canvas.clientHeight - my) * scala); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const ciclo = ms => { if (vis && !document.hidden) disegna(ms); raf = requestAnimationFrame(ciclo); };
  new ResizeObserver(() => { misura(); disegna(4000); }).observe(canvas);
  new IntersectionObserver(es => vis = es[0].isIntersecting).observe(canvas);
  misura();
  // Regole Korteno e manuale dei siti: niente sfondi animati, si disegna un fotogramma fermo.
  disegna(4000);
  return {stop: () => cancelAnimationFrame(raf)};
};
FV.$$('canvas.shader[data-tipo]').forEach(c => FV.shader(c, c.dataset.tipo));

/* Tessera 3D: si inclina verso il dito, riflesso olografico */
FV.tessera = el => {
  if (!el) return;
  const muovi = e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', ((x - .5) * 34) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * 24) + 'deg');
    el.style.setProperty('--lx', (x * 100) + '%'); el.style.setProperty('--ly', (y * 100) + '%');
    el.style.setProperty('--sh', ((x - .5) * 160) + '%');
  };
};
FV.$$('.tessera').forEach(FV.tessera);

/* QR finto ma deterministico, solo per disegno (la carta vera usa il QR del pass) */
FV.qr = (seme = 'FV') => {
  let s = [...seme].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const n = 21, q = [];
  const occhio = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let on;
    if (occhio(x, y)) continue;
    on = rnd() > .52;
    if (on) q.push(`M${x} ${y}h1v1h-1z`);
  }
  const occhi = [[0, 0], [14, 0], [0, 14]].map(([x, y]) => `<rect x="${x + .5}" y="${y + .5}" width="6" height="6" rx="1.1" fill="none" stroke="#06100c"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".7" fill="#06100c"/>`).join('');
  return `<svg viewBox="0 0 21 21" aria-hidden="true"><path d="${q.join('')}" fill="#06100c"/>${occhi}</svg>`;
};

/* Pass del Wallet: usato in vendita, app e carta */
FV.pass = ({nome = 'Pizzeria Esempio', settore = 'pizzeria', fatti = 3, totale = 10, premio = 'Una margherita', cliente = 'Giulia', colore = '#34e874', nuovo = -1} = {}) => {
  const B = window.FVBrand;
  const segno = B ? `<svg viewBox="0 0 98 100" fill="currentColor" aria-hidden="true"><path d="${B.mark}"/></svg>` : '';
  const timbri = Array.from({length: totale}, (_, i) => `<span class="timbro ${i < fatti ? 'pieno' : ''} ${i === nuovo ? 'nuovo' : ''} ${i === totale - 1 ? 'premio' : ''}">${i < fatti ? segno : i === totale - 1 ? '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"9\" width=\"17\" height=\"11\" rx=\"2\"/><path d=\"M3.5 13h17M12 9v11M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9Zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9Z\"/></svg>' : ''}</span>`).join('');
  const mancano = Math.max(0, totale - fatti);
  return `<div class="pass" style="--acc:${colore}">
    <div class="pass-top"><span class="pass-logo">${segno}</span><span class="pass-nome">${FV.esc(nome)}</span><span class="pass-campo"><small>Timbri</small><b>${fatti}/${totale}</b></span></div>
    <div class="pass-striscia"><small>Carta fedeltà</small><b>${mancano ? (mancano === 1 ? 'Manca 1 timbro' : `Mancano ${mancano} timbri`) : 'Premio pronto'}</b>
      <div class="timbri" style="--n:${totale}" aria-label="${fatti} timbri su ${totale}">${timbri}</div></div>
    <div class="pass-campi"><div><small>Premio</small><b>${FV.esc(premio)}</b></div><div style="text-align:right"><small>Cliente</small><b>${FV.esc(cliente)}</b></div></div>
    <div class="pass-qr">${FV.qr(nome + cliente)}</div><p class="pass-piede">Mostra alla cassa</p></div>`;
};

/* A capo per unità di senso: le paroline restano attaccate alla parola dopo,
   i numeri alla loro unità, e l'ultima parola di titoli e paragrafi non resta mai da sola. */
(() => {
  const DEBOLI = 'il lo la i gli le un uno una di a da in con su per tra fra e o ed ma se che non al allo alla ai agli alle del dello della dei degli delle dal dalla dai nel nella nei nelle sul sulla sui col è ci ti mi si ne poi più come dopo ogni nessun quando'.split(' ');
  const deboli = new RegExp(`(^|[\\s\\u00a0(«])(${DEBOLI.join('|')}) `, 'giu');
  const numeri = /(\d[\d.,]*%?) (?=\S)/g;
  const BLOCCHI = 'H1,H2,H3,H4,P,LI,SUMMARY,LABEL,FIGCAPTION,DD,DT,SPAN,SMALL';
  const sistema = radice => {
    const w = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT, {acceptNode: n => n.parentElement?.closest('script,style,svg,textarea,input,code,[data-libero]') ? 2 : 1});
    const nodi = []; let n; while ((n = w.nextNode())) nodi.push(n);
    for (const t of nodi) {
      let s = t.nodeValue;
      s = s.replace(deboli, (m, a, p) => `${a}${p}\u00a0`).replace(deboli, (m, a, p) => `${a}${p}\u00a0`).replace(numeri, '$1\u00a0');
      if (s !== t.nodeValue) t.nodeValue = s;
    }
    // ultima parola mai sola: si lega alla penultima nel testo finale del blocco
    radice.querySelectorAll?.(BLOCCHI.toLowerCase()).forEach(b => {
      const w2 = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let ult = null, x;
      while ((x = w2.nextNode())) if (x.nodeValue.trim()) ult = x;
      if (!ult || ult.parentElement.closest('svg,[data-libero]')) return;
      const v = ult.nodeValue, fine = v.trimEnd(), i = fine.lastIndexOf(' ');
      // già legata (l'ultimo spazio è indivisibile) o parola unica: non si tocca, così la regola non si ripete
      if (i > 0 && fine.lastIndexOf('\u00a0') < i && fine.slice(i + 1).length < 14) ult.nodeValue = v.slice(0, i) + '\u00a0' + v.slice(i + 1);
    });
  };
  FV.acapo = sistema;
  sistema(document.body);
  let attesa = 0; const da = new Set();
  new MutationObserver(ms => {
    ms.forEach(m => m.addedNodes.forEach(a => { const e = a.nodeType === 1 ? a : a.parentElement; if (e) da.add(e); }));
    if (attesa) return;
    attesa = requestAnimationFrame(() => { attesa = 0; const l = [...da]; da.clear(); l.forEach(e => e.isConnected && sistema(e.parentElement || e)); });
  }).observe(document.body, {childList: true, subtree: true});
})();
