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

  /* Apertura: il telefono di un cliente il martedì pomeriggio. Arriva l'avviso sulla carta del locale,
     accanto il conto di chi è tornato. Numeri d'esempio, scritti come tali. */
  const scena = $('#scena');
  const disegnaScena = () => {
    if (!scena) return;
    const p = premi[settore], nome = nomeLocale || {bar: 'Bar Esempio', salone: 'Salone Esempio', palestra: 'Palestra Esempio'}[settore] || 'Pizzeria Esempio';
    const avviso = {bar: 'Oggi dalle 15 alle 17 c’è posto: ogni caffè vale due timbri. Mostra la carta alla cassa.',
      salone: 'Martedì pomeriggio abbiamo due poltrone libere: prenota e ti mettiamo un timbro in più.',
      palestra: 'Martedì dalle 14 alle 17 la sala è vuota: vieni e il timbro vale doppio.'}[settore] || 'Stasera dalle 19 alle 20 la margherita è con il timbro doppio. Ti aspettiamo.';
    $('#scena-pass').innerHTML = FV.pass({nome, settore, fatti: Math.round(p.totale * .6), totale: p.totale, premio: p.premio[0].toUpperCase() + p.premio.slice(1), cliente: 'Giulia'});
    $('#scena-pass .pass-qr')?.remove(); $('#scena-pass .pass-piede')?.remove();
    $('#scena-avviso b').textContent = nome; $('#scena-avviso p').textContent = avviso;
  };
  disegnaScena();
  if (scena && !FV.fermo) requestAnimationFrame(() => setTimeout(() => scena.classList.add('viva'), 500));
  else scena?.classList.add('viva');

  /* Cursori: riempimento colorato fino al pollice */
  const riempi = r => r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  $$('input[type=range]').forEach(r => { riempi(r); r.addEventListener('input', () => riempi(r)); });

  /* Come funziona in 20 secondi: quattro scene animate, si toccano o scorrono da sole */
  const schermo = $('#giro-schermo');
  if (schermo) {
    const p = premi[settore], nome = {bar: 'Bar Esempio', salone: 'Salone Esempio'}[settore] || 'Pizzeria Esempio';
    const premio = p.premio[0].toUpperCase() + p.premio.slice(1);
    const carta = (fatti, nuovo) => FV.pass({nome, settore, fatti, totale: p.totale, premio, cliente: 'Giulia', nuovo});
    const scene = [
      () => `<div class="g-scena g-qr"><p class="g-cap">Alla cassa</p><div class="g-cartello"><b>La nostra carta fedeltà</b><div class="g-codice">${FV.qr(nome)}<span class="g-mira"></span></div><small>Inquadra con la fotocamera</small></div></div>`,
      () => `<div class="g-scena g-wallet"><div class="g-banner">${FV.ico('wallet')}<span><b>Aggiunta al Wallet</b>${esc(nome)}</span></div>${carta(1, 0)}</div>`,
      () => `<div class="g-scena g-notifica"><p class="g-cap">App del titolare · martedì, 18:40</p><div class="g-bolla">Martedì sera c'è posto: con il prossimo timbro ti avvicini al premio.</div><div class="g-invia"><span></span>Mandata a 214 clienti</div><div class="g-arriva">${FV.ico('campana')}<span><b>${esc(nome)}</b>Martedì sera c'è posto: ti aspettiamo.</span></div></div>`,
      () => `<div class="g-scena g-torna">${carta(2, 1)}<div class="g-conto"><small>Tornati dopo la notifica</small><b><span class="g-n">0</span></b></div></div>`
    ];
    const passi = $$('#giro-passi button');
    const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ora = -1, timer = 0, visto = false;
    const mostra = i => {
      ora = (i + scene.length) % scene.length;
      schermo.innerHTML = scene[ora]();
      $$('.pass-qr,.pass-piede', schermo).forEach(e => e.remove());
      passi.forEach((b, j) => { b.setAttribute('aria-current', String(j === ora)); b.classList.toggle('fatto', j < ora); });
      if (ora === 3) { const n = $('.g-n', schermo); let k = 0; const conta = () => { if (!n.isConnected || k >= 38) return; n.textContent = ++k; setTimeout(conta, 40); }; setTimeout(conta, 900); }
      clearTimeout(timer);
      if (!fermo) timer = setTimeout(() => mostra(ora + 1), 5000);
    };
    passi.forEach(b => b.addEventListener('click', () => mostra(+b.dataset.g)));
    new IntersectionObserver(e => { if (e[0].isIntersecting && !visto) { visto = true; mostra(0); } }, {threshold: .35}).observe(schermo);
    schermo.innerHTML = scene[0]();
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
    {nome: 'Base', mese: 24.9, per: 'Un locale che parte', voci: ['1 sede', 'Fino a 500 clienti con la carta', '8 notifiche al mese, mandate da te', 'Timbri senza limite', 'Ore vuote e clienti tornati']},
    {nome: 'Pro', mese: 59, per: 'Il locale che vuole riempire le ore vuote', top: true, voci: ['Fino a 2 sedi', 'Fino a 2.000 clienti con la carta', '30 notifiche al mese', 'Notifiche automatiche: compleanno, cliente sparito, ora vuota', 'Timbri senza limite']},
    {nome: 'Rete', mese: 99, per: 'Più sedi, un solo conto', rete: true, voci: ['Fino a 5 sedi', 'Fino a 10.000 clienti con la carta', '100 notifiche al mese', 'Tutto il Pro, più confronto tra sedi e ruoli del personale', 'Timbri senza limite']}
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
