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
  let settore = salvata?.settore || 'pizzeria';
  let nomeLocale = salvata && salvata.nome !== 'Il tuo locale' ? salvata.nome : '';
  let finitura = FV.store.get('finitura', 0);

  /* Tessera di metallo: il movimento firma della pagina, come in Carbonio.
     Ondeggia piano, segue il puntatore, si trascina per girarla. Ferma con "riduci movimento". */
  const oggetto = $('#oggetto'), modello = $('#modello'), galleggia = $('#galleggia');
  const [tela, telaRetro] = $$('canvas', modello);
  const dipingi = () => {
    const p = premi[settore], fatti = Math.round(p.totale * .7);
    const opz = {nome: nomeLocale || 'Pizzeria Esempio', riga: `${fatti} timbri su ${p.totale} · premio: ${p.premio}`, fatti, totale: p.totale};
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
    {nome: 'Pizzeria Esempio', zona: 'Kalsa', ico: 'pizza', vuoto: 'Martedì, 19-21', invito: 'Martedì sera c\'è posto: con il prossimo timbro arrivi a 8 su 10.'},
    {nome: 'Bar del Cassaro', zona: 'Centro', ico: 'tazza', vuoto: 'Lunedì, 15-18', invito: 'Un caffè lunedì pomeriggio? Il timbro vale doppio fino alle 18.'},
    {nome: 'Salone Libertà', zona: 'Libertà', ico: 'forbici', vuoto: 'Mercoledì mattina', invito: 'Mercoledì mattina abbiamo posto per la piega, senza attese.'},
    {nome: 'Palestra Politeama', zona: 'Politeama', ico: 'peso', vuoto: 'Venerdì, 14-17', invito: 'Venerdì pomeriggio la sala è libera: ti aspettiamo.'},
    {nome: 'Sushi Politeama', zona: 'Politeama', ico: 'scontrino', vuoto: 'Mercoledì, 19-21', invito: 'Mercoledì sera c\'è un tavolo per te. Il timbro arriva al conto.'},
    {nome: 'Panificio Ballarò', zona: 'Ballarò', ico: 'pizza', vuoto: 'Lunedì pomeriggio', invito: 'Lunedì sfornata delle 16: passa a prenderla calda.'},
    {nome: 'Trattoria del Capo', zona: 'Capo', ico: 'scontrino', vuoto: 'Martedì a pranzo', invito: 'Martedì a pranzo c\'è posto, senza prenotare.'},
    {nome: 'Barbiere della Zisa', zona: 'Zisa', ico: 'forbici', vuoto: 'Giovedì mattina', invito: 'Giovedì mattina la poltrona è libera dalle 9.'}
  ];
  let pin = 0, citta = null;
  const pins = $('#pins');
  pins.innerHTML = circuito.map((c, i) => `<button class="fvt-pin" type="button" data-pin="${i}" aria-pressed="${i === 0}" aria-label="${esc(c.nome)}, ${esc(c.zona)}">${FV.ico(c.ico)}<span>${esc(c.nome)}</span></button>`).join('') + '<span class="fvt-campus">Fvegos</span>';
  const spot = () => {
    const c = circuito[pin];
    $('#spot').innerHTML = `<span class="ico">${FV.ico(c.ico)}</span><div><small>${esc(c.zona)} · giorno vuoto: ${esc(c.vuoto)}</small><b>${esc(c.nome)}</b><p>${esc(c.invito)}</p></div>`;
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

  /* Il conto dello sconto */
  const sconto = () => {
    const e = +$('#s-euro').value, c = +$('#s-clienti').value, q = +$('#s-quota').value / 100;
    $('#o-euro').textContent = euro(e, e % 1 ? 2 : 0); $('#o-clienti').textContent = num(c); $('#o-quota').textContent = Math.round(q * 100) + '%';
    const reg = e * c * q;
    $('#o-regalato').textContent = euro(reg); $('#o-anno').textContent = euro(reg * 12) + ' in un anno';
  };
  $$('#sconto input').forEach(i => i.addEventListener('input', sconto)); sconto();

  /* La tua carta: nome e settore cambiano la tessera in apertura e la carta nel Wallet */
  const aggiornaCarta = () => {
    const p = premi[settore], nome = nomeLocale || 'Il tuo locale';
    $('#c-premio-nota').textContent = `Premio dopo ${p.totale} timbri: ${p.premio}. A te costa circa ${euro(p.costo, p.costo % 1 ? 2 : 0)}, il cliente ha speso circa ${euro(p.scontrino * p.totale)} prima di riceverlo.`;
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
    const iscritti = Math.round(cl / 3), invitati = Math.round(iscritti / 2), visite = Math.round(invitati * rt);
    const margine = visite * sc * mg, netto = margine - 49;
    ric.innerHTML = `<div class="stampa"><h4>Il tuo conto, al mese</h4>
      <div class="riga"><span>Iscritti alla carta</span><span>${num(iscritti)}</span></div>
      <div class="riga"><span>Invitati (metà)</span><span>${num(invitati)}</span></div>
      <div class="riga"><span>Visite in più</span><span>${num(visite)}</span></div>
      <div class="riga"><span>Incasso in più</span><span>${euro(visite * sc)}</span></div>
      <div class="riga"><span>Margine in più</span><span>${euro(margine)}</span></div>
      <div class="riga"><span>Fvegos fondatori</span><span>- ${euro(49)}</span></div>
      <div class="riga tot ${netto > 0 ? 'verde' : ''}"><span>Ti resta</span><span>${netto >= 0 ? '' : '- '}${euro(Math.abs(netto))}</span></div>
      <p style="margin-top:12px;font-size:14px;line-height:1.5">${netto > 0 ? 'Con questi numeri Fvegos si ripaga.' : 'Con questi numeri non si ripaga: a 90 giorni scatta la garanzia e ti restituiamo tutto.'}</p></div>`;
  };
  $$('#rende input').forEach(i => i.addEventListener('input', conto)); conto();

  /* Prenotazione: prepara il messaggio, non lo manda */
  const dlg = $('#prenota');
  const anteprima = () => {
    const l = $('#pr-locale').value.trim(), z = $('#pr-zona').value.trim(), q = $('#pr-quando').value;
    $('#pr-anteprima').textContent = l ? `Ciao Federico, sono di ${l}${z ? ' (' + z + ')' : ''}. Mi interessa Conti che Tornano: potete passare per la visita di 15 minuti? Il momento più tranquillo è: ${q.toLowerCase()}.` : '';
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
    FV.toast('Messaggio pronto. Nella dimostrazione non parte.');
  });
  $('#pr-form').addEventListener('submit', e => {
    if (e.submitter?.value === 'ok' && !$('#pr-locale').value.trim()) { e.preventDefault(); $('#pr-locale').focus(); }
  });
})();
