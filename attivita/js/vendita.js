'use strict';
/* Pagina di vendita su base Carbonio: tessera di metallo in apertura, un solo iPhone in "Come funziona", conti, prenotazione. */
(() => {
  const {$, $$, euro, num, esc} = FV;
  FV.barra(); FV.osserva();
  /* Vetro liquido: il filtro che piega lo sfondo funziona solo sui browser Chromium (Chrome, Edge, Android). */
  if (navigator.userAgentData && !FV.fermo) document.documentElement.classList.add('liquido');

  /* Menu sul telefono */
  const menu = $('.menu-apri'), tendina = $('#tendina');
  const chiudiMenu = () => { tendina.hidden = true; menu.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  menu.addEventListener('click', () => {
    const apri = tendina.hidden; tendina.hidden = !apri; menu.setAttribute('aria-expanded', String(apri));
    document.body.style.overflow = apri ? 'hidden' : '';
  });
  tendina.addEventListener('click', e => { if (e.target.closest('a')) chiudiMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !tendina.hidden) chiudiMenu(); });

  /* Settori e premi: servono alla tessera, al Wallet e alla nota del premio */
  const premi = {
    pizzeria: {totale: 10, premio: 'una margherita', costo: 3, scontrino: 18},
    bar: {totale: 10, premio: 'una colazione', costo: 1.2, scontrino: 4},
    salone: {totale: 8, premio: 'un taglio', costo: 6, scontrino: 25},
    palestra: {totale: 10, premio: 'una settimana in più', costo: 4, scontrino: 45}
  };
  const salvata = FV.store.get('carta', null);
  /* Codice di chi ha portato il locale (agente AI e zona), letto dal link: ?codice=AI-TORINO */
  const codice = (new URLSearchParams(location.search).get('codice') || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 24).toUpperCase();
  let settore = document.body.dataset.settore || salvata?.settore || 'pizzeria';
  let nomeLocale = salvata && salvata.nome !== 'Il tuo locale' ? salvata.nome : '';
  let finitura = FV.store.get('finitura', 0);

  /* Tessera di metallo: il movimento firma della pagina, come in Carbonio.
     Ondeggia piano, segue il puntatore, si trascina per girarla. Ferma con "riduci movimento". */
  const oggetto = $('#oggetto'), modello = $('#modello'), galleggia = $('#galleggia');
  if (oggetto) {
  const [tela, telaRetro] = $$('canvas', modello);
  const dipingi = () => {
    const p = premi[settore], fatti = Math.round(p.totale * .7);
    const opz = {nome: nomeLocale || ({bar: 'Bar Esempio', salone: 'Salone Esempio', palestra: 'Palestra Esempio'}[settore] || 'Pizzeria Esempio'), riga: `${fatti} timbri su ${p.totale} · premio: ${p.premio}`, fatti, totale: p.totale};
    Metallo.base(tela, finitura, false, opz); Metallo.base(telaRetro, finitura, true, opz);
  };
  dipingi(); document.fonts?.ready.then(dipingi);
  const morbido = t => 1 - Math.pow(1 - t, 3);
  let x = 0, y = 0, ix = 0, iy = 0, gradi = 0, meta = 0, vel = 0, presa = null, fase = 0, t0 = performance.now(), ultimo = t0, giro = 0, visibile = true, noClick = 0;
  const passo = ora => {
    giro = 0;
    if (!visibile || document.hidden) return;
    const d = Math.min(38, Math.max(1, ora - ultimo)); ultimo = ora;
    const segui = 1 - Math.exp(-d / 130);
    x += (ix - x) * segui; y += (iy - y) * segui;
    if (FV.fermo) { x = y = 0; gradi = meta; }
    else if (presa) { gradi += (meta - gradi) * (1 - Math.exp(-d / 39)); vel = 0; }
    else { const n = Math.max(1, Math.ceil(d / 6)); for (let j = 0; j < n; j++) { const dt = d / n; vel += ((meta - gradi) * .000169 - vel * .0235) * dt; gradi += vel * dt; } }
    if (!FV.fermo) fase += d * .00069;
    const a = FV.fermo ? 0 : Math.sin(fase + .9), b = FV.fermo ? 0 : Math.cos(fase * .73);
    const arrivo = FV.fermo ? 0 : 1 - morbido(Math.min(1, (ora - t0) / 1520));
    const roll = -10.55 + a * 1.9 + y * 2.3 - arrivo * 9, pitch = 9 + b * 5.2 - y * 15 + arrivo * 13;
    const yaw = -13.6 + x * 18 + gradi + (FV.fermo ? 0 : Math.sin(fase * .95) * 6.7) - arrivo * 42;
    galleggia.style.transform = `translate3d(${arrivo * 12}%,${a * 2.5 + arrivo * 6}%,0) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
    modello.style.setProperty('--pos', ((x * .62 + a * .48) * 48 + 43 + Math.sin(yaw * .01745) * 18 + arrivo * 76).toFixed(2) + '%');
    modello.style.setProperty('--my', (y * 42 + 27).toFixed(2) + '%');
    if (!FV.fermo) giro = requestAnimationFrame(passo);
  };
  const anima = () => { if (!giro && visibile && !document.hidden) giro = requestAnimationFrame(passo); };
  const gira = () => {
    if (performance.now() < noClick) return;
    const retro = meta % 360 === 0; meta = retro ? 180 : 0;
    modello.setAttribute('aria-pressed', String(retro));
    modello.setAttribute('aria-label', retro ? 'Torna al fronte della carta' : 'Gira la carta per vedere il retro');
    $('#gira span:last-child').textContent = retro ? 'Torna al fronte' : 'Gira la carta';
    if (FV.fermo) passo(performance.now()); else anima();
  };
  modello.addEventListener('click', gira);
  $('#gira').addEventListener('click', gira);
  oggetto.addEventListener('pointermove', e => {
    if (FV.fermo || (!presa && e.pointerType === 'touch')) return;
    if (presa) { meta = presa.da + (e.clientX - presa.x) * 190 / Math.max(240, modello.clientWidth * .86); iy = Math.min(1, Math.max(-1, (e.clientY - presa.y) / 110)); return; }
    const r = oggetto.getBoundingClientRect(); ix = (e.clientX - r.left) / r.width * 2 - 1; iy = (e.clientY - r.top) / r.height * 2 - 1;
  });
  oggetto.addEventListener('pointerleave', () => { if (!presa) ix = iy = 0; });
  modello.addEventListener('pointerdown', e => {
    if (FV.fermo || !e.isPrimary || e.button !== 0) return;
    presa = {x: e.clientX, y: e.clientY, da: meta}; modello.setPointerCapture(e.pointerId); modello.classList.add('presa');
  });
  const lascia = e => {
    if (!presa) return;
    const mosso = Math.abs(e.clientX - presa.x) > 12, delta = Math.abs(meta - presa.da), da = presa.da;
    presa = null; modello.classList.remove('presa'); ix = iy = 0; meta = da;
    if (mosso && e.type !== 'pointercancel') { noClick = performance.now() + 360; if (delta > 39) { noClick = 0; gira(); noClick = performance.now() + 360; } }
    anima();
  };
  modello.addEventListener('pointerup', lascia); modello.addEventListener('pointercancel', lascia);
  new IntersectionObserver(([e]) => { visibile = e.isIntersecting; if (visibile) anima(); }).observe(oggetto);
  document.addEventListener('visibilitychange', anima);
  passo(performance.now()); anima();

  /* Finiture della tessera, come le tre di Carbonio */
  const scegliFinitura = n => {
    finitura = n; FV.store.set('finitura', n); dipingi();
    $$('.materiali button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.m === n)));
    $('#finitura').textContent = Metallo.finiture[n];
  };
  $$('.materiali button').forEach(b => b.addEventListener('click', () => scegliFinitura(+b.dataset.m)));
  scegliFinitura(finitura);
  }

  /* Cursori: riempimento colorato fino al pollice */
  const riempi = r => r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  $$('input[type=range]').forEach(r => { riempi(r); r.addEventListener('input', () => riempi(r)); });

  /* Come funziona in 20 secondi: quattro scene animate, si toccano o scorrono da sole */
  const schermo = $('#giro-schermo');
  if (schermo) {
    const p = premi[settore], nome = {bar: 'Bar Esempio', salone: 'Salone Esempio'}[settore] || 'Pizzeria Esempio';
    const premio = p.premio[0].toUpperCase() + p.premio.slice(1);
    const carta = (fatti, nuovo) => FV.pass({nome, settore, fatti, totale: p.totale, premio, cliente: 'Giulia', nuovo});
    /* Quattro schermate come su un iPhone vero (riferimenti Mobbin: schermata di blocco di iOS,
       foglio "Aggiungi a Wallet", schede di Revolut per il conto del titolare). Numeri d'esempio, scritti come tali. */
    const foto = {bar: 'coffee', salone: 'rest2', palestra: 'sport2'}[settore] || 'pizza2';
    const avviso = {bar: 'Oggi dalle 15 alle 17 c’è posto: ogni caffè vale due timbri.',
      salone: 'Martedì pomeriggio due poltrone libere: il timbro vale doppio.',
      palestra: 'Martedì dalle 14 alle 17 la sala è vuota: il timbro vale doppio.'}[settore] || 'Stasera dalle 19 alle 20 c’è posto: il timbro vale doppio.';
    const wallet = '<svg class="ios-wallet" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#111"/><rect x="7" y="9" width="26" height="8" rx="2" fill="#4fb3ff"/><rect x="7" y="14" width="26" height="8" rx="2" fill="#ffc531"/><rect x="7" y="19" width="26" height="8" rx="2" fill="#ff5d4f"/><rect x="5" y="23" width="30" height="10" rx="2.5" fill="#2c2c2e"/></svg>';
    const tasti = '<div class="b-tasti"><i><svg viewBox="0 0 24 24"><path d="M8 2h8v4l-2 3v13h-4V9L8 6z"/></svg></i><i><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></div>';
    const sfondo = `style="--foto:url(../risorse/foto/${foto}.webp)"`;
    const notifica = (titolo, testo, quando, cls = '') => `<div class="ios-notifica ${cls}">${wallet}<div><p><b>${esc(titolo)}</b><time>${quando}</time></p><span>${esc(testo)}</span></div></div>`;
    /* Il telefono mostra l'ora e la data di chi guarda, come un iPhone vero, e le aggiorna ogni minuto */
    const adesso = () => {
      const d = new Date();
      return {ora: d.toLocaleTimeString('it-IT', {hour: '2-digit', minute: '2-digit'}),
              data: d.toLocaleDateString('it-IT', {weekday: 'long', day: 'numeric', month: 'long'})};
    };
    const segnaOra = () => {
      const a = adesso();
      document.querySelectorAll('.telefono .stato-barra > span:first-child, .telefono .b-ora').forEach(e => { if (e.textContent !== a.ora) e.textContent = a.ora; });
      document.querySelectorAll('.telefono .b-data').forEach(e => { if (e.textContent !== a.data) e.textContent = a.data; });
    };
    segnaOra();
    setTimeout(() => { segnaOra(); setInterval(segnaOra, 60000); }, (60 - new Date().getSeconds()) * 1000 + 50);
    const blocco = notifiche => `<div class="ios ios-blocco" ${sfondo}><div class="b-sfondo"></div><p class="b-data">${adesso().data}</p><p class="b-ora">${adesso().ora}</p><div class="b-notifiche">${notifiche}</div>${tasti}</div>`;
    const barre = [22, 30, 18, 26, 34, 20, 92].map((h, i) => `<i style="--h:${h}%"${i === 6 ? ' class="su"' : ''}></i>`).join('');
    const scene = [
      () => `<div class="ios ios-cam" ${sfondo}><div class="cam-foto"></div><div class="cam-cartello"><b>${esc(nome)}</b><div class="cam-qr">${FV.qr(nome)}<i class="mira"></i></div></div><div class="cam-chip">${wallet}<span>Aggiungi a Wallet</span></div><div class="cam-scatto"><i></i></div></div>`,
      () => `<div class="ios ios-foglio"><div class="foglio-barra"><span>Annulla</span><b>Wallet</b><span class="forte">Aggiungi</span></div><div class="foglio-pass">${carta(1, 0)}</div><p class="foglio-nota">Il primo timbro è già sulla carta. Gli avvisi di ${esc(nome)} arrivano qui.</p></div>`,
      () => blocco(notifica(nome, avviso, 'ora', 'arriva')),
      () => `<div class="ios ios-app"><div class="app-testa"><b>Oggi</b><span>Esempio</span></div><div class="app-card"><small>Tornati dopo l'avviso di martedì</small><b><span class="g-n">0</span></b><span class="app-su">su 214 clienti avvisati</span><div class="app-barre">${barre}</div><div class="app-giorni"><span>mer</span><span>gio</span><span>ven</span><span>sab</span><span>dom</span><span>lun</span><span>mar</span></div></div><div class="app-lista"><div class="app-riga"><i>G</i><span><b>Giulia</b>Timbro 3 di ${p.totale} · 19:12</span><em>Tornata</em></div><div class="app-riga"><i>M</i><span><b>Marco</b>Timbro 6 di ${p.totale} · 19:31</span><em>Tornato</em></div></div></div>`
    ];
    const passi = $$('#giro-passi button');
    const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ora = -1, timer = 0, visto = false;
    const mostra = i => {
      ora = (i + scene.length) % scene.length;
      schermo.innerHTML = scene[ora]();
      schermo.closest('.schermo')?.classList.toggle('chiaro', ora === 1);
      $$('.pass-qr,.pass-piede', schermo).forEach(e => e.remove());
      passi.forEach((b, j) => { b.setAttribute('aria-current', String(j === ora)); b.classList.toggle('fatto', j < ora); });
      if (ora === 3) { const n = $('.g-n', schermo); let k = 0; const conta = () => { if (!n.isConnected || k >= 38) return; n.textContent = ++k; setTimeout(conta, 40); }; setTimeout(conta, 900); }
      clearTimeout(timer);
      if (!fermo) timer = setTimeout(() => mostra(ora + 1), 5000);
    };
    passi.forEach(b => b.addEventListener('click', () => mostra(+b.dataset.g)));
    /* ?giro=2 apre direttamente una schermata: serve al controllo visivo automatico (mvp/test/visivo.test.mjs) */
    const prima = Math.min(scene.length - 1, Math.max(0, +new URLSearchParams(location.search).get('giro') || 0));
    new IntersectionObserver(e => { if (e[0].isIntersecting && !visto) { visto = true; mostra(prima); } }, {threshold: .35}).observe(schermo);
    mostra(prima); visto = false; clearTimeout(timer);
  }


  /* Ricevuta: il conto con ipotesi prudenti */
  const ric = $('#ricevuta');
  const conto = () => {
    const cl = +$('#r-clienti').value, sc = +$('#r-scontrino').value, mg = +$('#r-margine').value / 100, rt = +$('#r-ritorno').value / 100;
    $('#ro-clienti').textContent = num(cl); $('#ro-scontrino').textContent = euro(sc); $('#ro-margine').textContent = Math.round(mg * 100) + '%'; $('#ro-ritorno').textContent = Math.round(rt * 100) + '%';
    const iscritti = Math.round(cl / 3), visite = Math.round(iscritti * rt);
    const margine = visite * sc * mg, netto = margine - 24.9;
    ric.innerHTML = `<div class="stampa"><h4>Il tuo conto, al mese</h4>
      <div class="riga"><span>Iscritti alla carta</span><span>${num(iscritti)}</span></div>
      <div class="riga"><span>Tornati dopo una notifica</span><span>${num(visite)}</span></div>
      <div class="riga"><span>Incasso in più</span><span>${euro(visite * sc)}</span></div>
      <div class="riga"><span>Margine in più</span><span>${euro(margine)}</span></div>
      <div class="riga"><span>Piano Base</span><span>- ${euro(24.9, 2)}</span></div>
      <div class="riga tot ${netto > 0 ? 'verde' : ''}"><span>Ti resta</span><span>${netto >= 0 ? '' : '- '}${euro(Math.abs(netto))}</span></div>
      <p style="margin-top:12px;font-size:14px;line-height:1.5">${netto > 0 ? 'Con questi numeri il piano si ripaga.' : 'Con questi numeri non si ripaga: prova i 14 giorni e guarda i tuoi.'}</p></div>`;
  };
  if ($('#rende')) { $$('#rende input').forEach(i => i.addEventListener('input', conto)); conto(); }

  /* Prenotazione: prepara il messaggio, non lo manda */
  const dlg = $('#prenota');
  const anteprima = () => {
    const l = $('#pr-locale').value.trim(), z = $('#pr-zona').value.trim(), q = $('#pr-quando').value;
    $('#pr-anteprima').textContent = l ? `${l}${z ? ', ' + z : ''} · ${q}. La carta è pronta da provare per 14 giorni.` : '';
  };
  $$('#pr-form input,#pr-form select').forEach(i => i.addEventListener('input', anteprima));
  $$('[data-apri="prenota"]').forEach(a => a.addEventListener('click', e => {
    if (typeof dlg.showModal !== 'function') return;
    e.preventDefault(); chiudiMenu();
    if (nomeLocale && !$('#pr-locale').value) $('#pr-locale').value = nomeLocale;
    anteprima(); dlg.showModal();
  }));
  dlg.addEventListener('close', () => {
    if (dlg.returnValue !== 'ok') return;
    if (!$('#pr-locale').value.trim()) return;
    if (document.body.dataset.mvp) { // nella versione vera si passa all'iscrizione con i dati già scritti
      const sett = {Bar: 'bar', Salone: 'salone', 'Ristorante o pizzeria': 'pizzeria'}[$('#pr-quando').value] || 'altro';
      location.href = '/registrati?' + new URLSearchParams({nome: $('#pr-locale').value.trim(), citta: $('#pr-zona').value.trim(), settore: sett, codice}); return;
    }
    FV.toast('Carta creata' + (codice ? ' con il codice ' + codice : '') + '. Nella dimostrazione non si apre nessun account.');
  });
  $('#pr-form').addEventListener('submit', e => {
    if (e.submitter?.value === 'ok' && !$('#pr-locale').value.trim()) { e.preventDefault(); $('#pr-locale').focus(); }
  });

  /* Piani: tre a vista, il centrale consigliato */
  const piani = [
    {nome: 'Base', mese: 24.9, per: 'Un locale che parte', voci: ['1 sede', 'Fino a 500 clienti con la carta', '8 notifiche al mese, mandate da te', 'I clienti portano gli amici: un timbro a chi invita, quando l’amico passa alla cassa', 'Timbri senza limite', 'Ore vuote e clienti tornati']},
    {nome: 'Pro', mese: 59, per: 'Il locale che vuole riempire le ore vuote', top: true, voci: ['Fino a 2 sedi', 'Fino a 2.000 clienti con la carta', '30 notifiche al mese', 'Notifiche automatiche: compleanno, cliente sparito, ora vuota', 'I clienti portano gli amici: un timbro a chi invita, quando l’amico passa alla cassa', 'Timbri senza limite']},
    {nome: 'Rete', mese: 99, per: 'Più sedi, un solo conto', rete: true, voci: ['Fino a 5 sedi', 'Fino a 10.000 clienti con la carta', '100 notifiche al mese', 'Tutto il Pro, più confronto tra sedi e ruoli del personale', 'Timbri senza limite']}
  ];
  let periodo = 'mese';
  const disegnaPiani = () => {
    if (!$('#piani')) return;
    $('#piani').innerHTML = piani.map(p => {
      if (!p.mese) return `<article class="piano-card misura"><h3>${p.nome}</h3><p class="per">${p.per}</p><div class="cifra"><b>A preventivo</b></div><p class="risparmio">Prezzo sul tuo numero di sedi</p><ul>${p.voci.map(x => `<li>${FV.ico('ok')}${x}</li>`).join('')}</ul><a class="btn s largo" href="#prenota" data-apri="prenota">Chiedi il prezzo per le tue sedi</a></article>`;
      const prezzo = periodo === 'anno' ? p.mese * 10 : p.mese;
      return `<article class="piano-card${p.top ? ' top' : ''}${p.rete ? ' rete' : ''}">${p.top ? '<span class="consigliato">Il più scelto</span>' : ''}${p.rete ? '<span class="etichetta-rete">Per più sedi</span>' : ''}
        <h3>${p.nome}</h3><p class="per">${p.per}</p>
        <div class="cifra"><b>${euro(prezzo, prezzo % 1 ? 2 : 0)}</b><span>${periodo === 'anno' ? 'all\'anno' : 'al mese'}</span></div>
        <p class="risparmio">${periodo === 'anno' ? 'Risparmi ' + euro(p.mese * 2, p.mese % 1 ? 2 : 0) : 'Disdici quando vuoi'}</p>
        <ul>${p.voci.map(v => `<li>${FV.ico('ok')}${v}</li>`).join('')}</ul>
        <a class="btn ${p.top ? 'p' : 's'} largo" href="#prenota" data-apri="prenota">Prova 14 giorni gratis</a></article>`;
    }).join('');
    $$('#piani [data-apri="prenota"]').forEach(a => a.addEventListener('click', e => { if (typeof dlg.showModal !== 'function') return; e.preventDefault(); anteprima(); dlg.showModal(); }));
  };
  $$('.periodo button').forEach(b => b.addEventListener('click', () => {
    periodo = b.dataset.p; $$('.periodo button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); disegnaPiani();
  }));
  disegnaPiani();

  /* Domande: apertura e chiusura fluide. Si anima l'altezza del <details> intero, dalla riga della domanda
     all'altezza piena: il contenuto interno Chrome lo tratta come nascosto e lì l'animazione resta ferma. */
  $$('.faq details').forEach(d => {
    const sum = $('summary', d);
    let anim = null;
    sum.addEventListener('click', e => {
      if (FV.fermo || !d.animate) return;
      e.preventDefault();
      const da = d.getBoundingClientRect().height;
      anim?.cancel();
      const apre = !d.open || d.classList.contains('chiude');
      d.style.overflow = 'hidden';
      if (apre) { d.open = true; d.classList.remove('chiude'); d.classList.add('aperta'); }
      else { d.classList.add('chiude'); d.classList.remove('aperta'); }
      const a = apre ? d.scrollHeight : sum.getBoundingClientRect().height;
      anim = d.animate({height: [da + 'px', a + 'px']}, {duration: apre ? 520 : 380, easing: apre ? 'cubic-bezier(.16,1,.3,1)' : 'cubic-bezier(.4,0,.2,1)'});
      anim.onfinish = () => { anim = null; d.style.overflow = ''; if (!apre) { d.open = false; d.classList.remove('chiude'); } };
    });
  });
})();

/* Sul telefono i piani scorrono di lato: si parte dal piano consigliato */
addEventListener('load', () => {
  const fila = document.querySelector('#piani'), top = fila && fila.querySelector('.top');
  if (top && matchMedia('(max-width: 899px)').matches) fila.scrollLeft = top.offsetLeft - (fila.clientWidth - top.offsetWidth) / 2;
});
