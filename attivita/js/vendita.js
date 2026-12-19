'use strict';
/* Pagina di vendita su base Carbonio: tessera di metallo, città del circuito, conti, carta su misura, prenotazione. */
(() => {
  const {$, $$, euro, num, esc} = FV;
  FV.barra(); FV.osserva();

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

  /* Il circuito: città 3D di Carbonio con le attività di esempio */
  const circuito = [
    {nome: 'Pizzeria Esempio', zona: 'Centro', ico: 'pizza', vuoto: 'Martedì, 19-21', invito: 'Martedì sera c\'è posto: con il prossimo timbro arrivi a 8 su 10.', tornati: 6},
    {nome: 'Bar Centrale', zona: 'Piazza', ico: 'tazza', vuoto: 'Lunedì, 15-18', invito: 'Un caffè lunedì pomeriggio? Ti aspettiamo, il timbro è pronto.', tornati: 4},
    {nome: 'Salone Aurora', zona: 'Viale', ico: 'forbici', vuoto: 'Mercoledì mattina', invito: 'Mercoledì mattina abbiamo posto per la piega, senza attese.', tornati: 3},
    {nome: 'Palestra Nord', zona: 'Nord', ico: 'peso', vuoto: 'Venerdì, 14-17', invito: 'Venerdì pomeriggio la sala è libera: ti aspettiamo.', tornati: 5},
    {nome: 'Sushi Riva', zona: 'Porto', ico: 'scontrino', vuoto: 'Mercoledì, 19-21', invito: 'Mercoledì sera c\'è un tavolo per te. Il timbro arriva al conto.', tornati: 7},
    {nome: 'Panificio del Mercato', zona: 'Mercato', ico: 'pizza', vuoto: 'Lunedì pomeriggio', invito: 'Lunedì sfornata delle 16: passa a prenderla calda.', tornati: 2},
    {nome: 'Trattoria Vecchia', zona: 'Borgo', ico: 'scontrino', vuoto: 'Martedì a pranzo', invito: 'Martedì a pranzo c\'è posto, senza prenotare.', tornati: 4},
    {nome: 'Barbiere Due Torri', zona: 'Est', ico: 'forbici', vuoto: 'Giovedì mattina', invito: 'Giovedì mattina la poltrona è libera dalle 9.', tornati: 3}
  ];
  let pin = 0, citta = null;
  const pins = $('#pins');
  pins.innerHTML = circuito.map((c, i) => `<button class="fvt-pin" type="button" data-pin="${i}" aria-pressed="${i === 0}" aria-label="${esc(c.nome)}, ${esc(c.zona)}">${FV.ico(c.ico)}<span>${esc(c.nome)}</span></button>`).join('') + '<span class="fvt-campus">Fvegos</span>';
  const spot = () => {
    const c = circuito[pin];
    $('#spot').innerHTML = `<span class="ico">${FV.ico(c.ico)}</span><div><small>${esc(c.zona)} · ora vuota: ${esc(c.vuoto)}</small><b>${esc(c.nome)}</b><p>${esc(c.invito)}</p><small class="tornati">Tornati dopo l'ultima notifica: <b>${c.tornati}</b></small></div>`;
    $('#c-quale').textContent = c.nome;
  };
  const vai = i => {
    pin = (i + circuito.length) % circuito.length;
    $$('.fvt-pin').forEach((b, j) => b.setAttribute('aria-pressed', String(j === pin)));
    try { citta?.place(pin); } catch {}
    spot();
  };
  try { citta = window.FVTown ? FVTown.init($('#citta'), pin) : null; } catch (e) { citta = null; console.warn('Città 3D non disponibile', e); }
  $$('.fvt-pin').forEach(b => b.addEventListener('click', () => vai(+b.dataset.pin)));
  $('#c-prima').addEventListener('click', () => vai(pin - 1));
  $('#c-dopo').addEventListener('click', () => vai(pin + 1));
  spot();

  /* Cursori: riempimento colorato fino al pollice */
  const riempi = r => r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  $$('input[type=range]').forEach(r => { riempi(r); r.addEventListener('input', () => riempi(r)); });

  /* La tua carta: nome e settore cambiano la tessera in apertura e la carta nel Wallet */
  const aggiornaCarta = () => {
    const p = premi[settore], nome = nomeLocale || 'Il tuo locale';
    $('#c-premio-nota').textContent = `Premio dopo ${p.totale} timbri: ${p.premio}. Lo scegli tu e lo cambi quando vuoi.`;
    $('#wallet-pass').innerHTML = FV.pass({nome, settore, fatti: Math.round(p.totale * .7), totale: p.totale, premio: p.premio[0].toUpperCase() + p.premio.slice(1), cliente: 'Giulia'});
    dipingi();
    FV.store.set('carta', {nome, settore});
  };
  if (nomeLocale) $('#c-nome').value = nomeLocale;
  $$('.settori button').forEach(b => {
    b.setAttribute('aria-pressed', String(b.dataset.s === settore));
    b.addEventListener('click', () => { settore = b.dataset.s; $$('.settori button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); aggiornaCarta(); });
  });
  $('#c-nome').addEventListener('input', () => { nomeLocale = $('#c-nome').value.trim(); aggiornaCarta(); });
  $('#carta-form').addEventListener('submit', e => { e.preventDefault(); nomeLocale = $('#c-nome').value.trim(); aggiornaCarta(); oggetto.scrollIntoView({block: 'center'}); });
  aggiornaCarta();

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
    $('#pr-anteprima').textContent = l ? `${l}${z ? ', ' + z : ''} · ${q}. La carta è pronta da provare per 14 giorni, senza carta di credito.` : '';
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
    FV.toast('Carta creata' + (codice ? ' con il codice ' + codice : '') + '. Nella dimostrazione non si apre nessun account.');
  });
  $('#pr-form').addEventListener('submit', e => {
    if (e.submitter?.value === 'ok' && !$('#pr-locale').value.trim()) { e.preventDefault(); $('#pr-locale').focus(); }
  });

  /* Piani: tre a vista, il centrale consigliato */
  const piani = [
    {nome: 'Base', mese: 24.9, per: 'Un locale che parte', voci: ['1 sede', '2 account staff', '8 notifiche al mese', 'Fino a 500 carte nel Wallet', 'Ore vuote e clienti tornati']},
    {nome: 'Pro', mese: 59, per: 'Il locale che vuole riempire le ore vuote', top: true, voci: ['1 sede', '5 account staff', '30 notifiche al mese', 'Carte illimitate', 'Notifiche programmate', 'Premi diversi per cliente']},
    {nome: 'Rete', mese: 99, per: 'Più sedi, un solo conto', rete: true, voci: ['Fino a 5 sedi', 'Staff illimitato', '100 notifiche al mese', 'Carte illimitate', 'Confronto tra sedi']},
    {nome: 'Su misura', mese: 0, per: 'Catene e franchising', voci: ['Sedi senza limite', 'Una persona dedicata', 'Notifiche su misura', 'Collegamento alla tua cassa', 'Carta col tuo marchio']}
  ];
  let periodo = 'mese';
  const disegnaPiani = () => {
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

  /* Domande: apertura morbida */
  $$('.faq details').forEach(d => {
    const r = $('.faq-r', d);
    $('summary', d).addEventListener('click', e => {
      if (FV.fermo) return;
      e.preventDefault();
      if (d.open) {
        r.style.height = r.scrollHeight + 'px';
        requestAnimationFrame(() => { r.style.height = '0px'; d.classList.remove('aperta'); });
        r.addEventListener('transitionend', () => { d.open = false; r.style.height = ''; }, {once: true});
      } else {
        d.open = true; r.style.height = '0px';
        requestAnimationFrame(() => { r.style.height = r.scrollHeight + 'px'; d.classList.add('aperta'); });
        r.addEventListener('transitionend', () => { r.style.height = 'auto'; }, {once: true});
      }
    });
  });
})();

/* Sul telefono i piani scorrono di lato: si parte dal piano consigliato */
addEventListener('load', () => {
  const fila = document.querySelector('#piani'), top = fila && fila.querySelector('.top');
  if (top && matchMedia('(max-width: 899px)').matches) fila.scrollLeft = top.offsetLeft - (fila.clientWidth - top.offsetWidth) / 2;
});
