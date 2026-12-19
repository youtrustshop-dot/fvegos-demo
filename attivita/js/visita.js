'use strict';
/* Visita di 15 minuti: domanda, la sua carta, il suo conto, l'offerta, il prossimo passo.
   Il telefono si gira verso il titolare nei passi 2, 3 e 4; il copione resta per chi visita. */
(() => {
  const {$, $$, esc, euro, num, ico, store} = FV;
  const corpo = $('#corpo');
  const visite = store.get('visite', []);
  const v = {settore: '', vuoto: '', nome: '', clienti: 1200, scontrino: 18, margine: 60, esito: '', note: ''};
  let passo = 0;
  $('#contatore').textContent = `Visita ${visite.length + 1} di 100`;

  const settori = [['pizzeria', 'Pizzeria'], ['bar', 'Bar'], ['salone', 'Salone'], ['palestra', 'Palestra']];
  const giorni = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Domenica'];
  const copione = (t, ...righe) => `<div class="copione"><b>${t}</b>${righe.map(r => `<span>${r}</span>`).join('')}</div>`;

  const passi = [
    () => `
      <p class="where">1 · La domanda</p>
      <h1>Qual è il giorno più vuoto della settimana?</h1>
      ${copione('Per chi visita', 'Presentati: "Sono di Fvegos, la carta degli studenti."', 'Fai la domanda e ascolta. Non parlare di prezzo.', 'Se il locale è pieno, chiedi quando ripassare e vai via.')}
      <div class="scelte" role="group" aria-label="Settore">${settori.map(([k, t]) => `<button type="button" data-s="${k}" aria-pressed="${v.settore === k}">${ico(FV.icoSettore[k])}${t}</button>`).join('')}</div>
      <div class="filtri" role="group" aria-label="Giorno più vuoto">${giorni.map(g => `<button type="button" data-g="${g}" aria-pressed="${v.vuoto === g}">${g}</button>`).join('')}</div>`,
    () => `
      <p class="where">2 · La sua carta</p>
      <div class="due">
        <div class="stack">
          <h1>Ecco la carta del tuo locale.</h1>
          <div class="campo"><label for="v-nome">Nome del locale</label><input id="v-nome" maxlength="28" value="${esc(v.nome)}" placeholder="Scrivilo insieme a lui"></div>
          ${copione('Per chi visita', 'Gira il telefono verso il titolare.', '"Il cliente la mette nel Wallet dal QR al banco, senza app. Tu metti il timbro dalla cassa."')}
        </div>
        <div id="v-pass" style="max-width:340px;width:100%;margin:0 auto"></div>
      </div>`,
    () => {
      const iscr = Math.round(v.clienti / 3), inv = Math.round(iscr / 2), vis = Math.round(inv * .06), marg = vis * v.scontrino * v.margine / 100;
      return `
      <p class="where">3 · Il suo conto</p>
      <h1>${v.vuoto ? `Un ${v.vuoto.toLowerCase()} più pieno` : 'Un giorno vuoto più pieno'}, in euro.</h1>
      <div class="due">
        <div class="scheda">
          <div class="cursore"><label for="v-cl">Clienti diversi in un mese <output>${num(v.clienti)}</output></label><input id="v-cl" type="range" min="100" max="3000" step="50" value="${v.clienti}"></div>
          <div class="cursore"><label for="v-sc">Scontrino medio <output>${euro(v.scontrino)}</output></label><input id="v-sc" type="range" min="3" max="80" value="${v.scontrino}"></div>
          <div class="cursore"><label for="v-mg">Ti resta su uno scontrino <output>${v.margine}%</output></label><input id="v-mg" type="range" min="15" max="75" step="5" value="${v.margine}"></div>
        </div>
        <div class="stack">
          <div class="scheda"><span class="etichetta">Se torna una volta in più il 6% degli invitati</span><span class="numero">${euro(marg)}<small>al mese di margine</small></span></div>
          ${copione('Per chi visita', 'Chiedi i numeri a lui, non indovinarli.', '"Non devi crederci: lo misuriamo con metà clienti che non ricevono niente."')}
        </div>
      </div>`;
    },
    () => `
      <p class="where">4 · L'offerta</p>
      <h1>Conti che Tornano: 49 € al mese, e se non rende ti restituiamo tutto.</h1>
      <div class="due">
        <div class="stack">
          <div class="scheda"><ul class="pila">
            <li><span class="ico">${ico('wallet')}</span><div><h4>Carta nel Wallet in 48 ore</h4><p>Setup al banco fatto da noi, kit banco incluso.</p></div></li>
            <li><span class="ico">${ico('messaggio')}</span><div><h4>Inviti ${v.vuoto ? 'il ' + esc(v.vuoto.toLowerCase()) : 'nei giorni vuoti'}</h4><p>Li scriviamo noi, tu approvi con il dito.</p></div></li>
            <li><span class="ico">${ico('scudo')}</span><div><h4>Garanzia di 90 giorni</h4><p>Se il margine in più non copre quello che paghi, ti restituiamo tutto. Due condizioni: QR esposto, inviti approvati entro 48 ore.</p></div></li>
          </ul></div>
          ${copione('Per chi visita', 'Dì il prezzo una volta sola. Poi stai zitto e aspetta.', 'Primi 5 soci: non pagano niente prima, a 90 giorni pagano i tre mesi solo se il margine li copre. Dal sesto al ventesimo 49 € al mese, dal ventunesimo 79 €. Mai sconti sul 49.', 'Solo dopo un no chiaro sul prezzo: la sola carta a 29 €, senza inviti e senza garanzia.')}
        </div>
        <div class="risposte" aria-label="Risposte alle obiezioni">
          <details><summary>"Non ho tempo"</summary><p>Il setup lo facciamo noi al banco. A te resta approvare uno o due inviti a settimana, con il dito.</p></details>
          <details><summary>"I miei clienti tornano già"</summary><p>Benissimo: allora il gruppo di controllo lo mostra, e se non c'è differenza ti restituiamo tutto.</p></details>
          <details><summary>"Ho già una carta"</summary><p>Importiamo i clienti con il loro consenso. La differenza è che qui vedi il margine in più in euro.</p></details>
          <details><summary>"Costa troppo"</summary><p>Facciamo il conto con i tuoi numeri. Se a 90 giorni non si ripaga, non ti è costato niente.</p></details>
          <details><summary>"Devo pensarci"</summary><p>Giusto. Cosa ti serve sapere per decidere? Fissiamo adesso quando ripasso.</p></details>
          <details><summary>"Devo parlare con il socio"</summary><p>Ripasso quando c'è anche lui: che giorno è più comodo?</p></details>
          <details><summary>"Non mi fido delle app"</summary><p>Il cliente non scarica niente. E la garanzia è scritta, con il metodo di calcolo, prima di firmare.</p></details>
        </div>
      </div>`,
    () => `
      <p class="where">5 · Il prossimo passo</p>
      <h1>Come chiudiamo?</h1>
      ${copione('Per chi visita', '"Va benissimo anche un no."', 'Segna l\'esito. Al massimo tre contatti in due settimane, poi 90 giorni di pausa.')}
      <div class="esiti" role="group" aria-label="Esito della visita">
        <button type="button" data-e="setup" aria-pressed="${v.esito === 'setup'}">Setup fissato<small>con giorno e ora</small></button>
        <button type="button" data-e="ripasso" aria-pressed="${v.esito === 'ripasso'}">Ripasso<small>giorno fissato</small></button>
        <button type="button" data-e="no" aria-pressed="${v.esito === 'no'}">No, grazie<small>scrivi il motivo</small></button>
      </div>
      <div class="campo"><label for="v-note">Nota per Federico</label><input id="v-note" maxlength="120" value="${esc(v.note)}" placeholder="Per esempio: giovedì alle 16, c'è anche il socio"></div>`
  ];

  const pronto = () => [v.settore && v.vuoto, v.nome.trim(), true, true, v.esito][passo];
  const disegna = () => {
    corpo.innerHTML = passi[passo]();
    $$('#avanza i').forEach((el, i) => { el.className = i < passo ? 'fatto' : i === passo ? 'ora' : ''; });
    $('#indietro').disabled = passo === 0;
    $('#avanti').textContent = passo === 4 ? 'Salva la visita' : 'Avanti';
    $('#avanti').disabled = !pronto();
    $$('[data-s]', corpo).forEach(b => b.addEventListener('click', () => { v.settore = b.dataset.s; disegna(); }));
    $$('[data-g]', corpo).forEach(b => b.addEventListener('click', () => { v.vuoto = b.dataset.g; disegna(); }));
    $$('[data-e]', corpo).forEach(b => b.addEventListener('click', () => { v.esito = b.dataset.e; v.note = $('#v-note').value; disegna(); }));
    const nome = $('#v-nome');
    if (nome) {
      const pass = () => { $('#v-pass').innerHTML = FV.pass({nome: v.nome.trim() || 'Il tuo locale', settore: v.settore, fatti: 3, cliente: 'Cliente'}); $('#avanti').disabled = !pronto(); };
      nome.addEventListener('input', () => { v.nome = nome.value; pass(); }); pass();
    }
    const lega = (id, k) => { const r = $(id); if (!r) return; const f = () => r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); f(); r.addEventListener('change', () => { v[k] = +r.value; disegna(); }); r.addEventListener('input', () => { f(); r.previousElementSibling.querySelector('output').textContent = k === 'margine' ? r.value + '%' : k === 'scontrino' ? euro(+r.value) : num(+r.value); }); };
    lega('#v-cl', 'clienti'); lega('#v-sc', 'scontrino'); lega('#v-mg', 'margine');
    $('#v-note')?.addEventListener('input', e => v.note = e.target.value);
    corpo.focus({preventScroll: true}); scrollTo(0, 0);
  };
  $('#avanti').addEventListener('click', () => {
    if (passo < 4) { passo++; disegna(); return; }
    visite.push({...v, data: new Date().toISOString().slice(0, 10)}); store.set('visite', visite);
    const fatte = visite.length, firme = visite.filter(x => x.esito === 'setup').length;
    corpo.innerHTML = `<p class="where">Visita salvata</p><h1>${fatte} di 100.</h1>
      <div class="kpi"><div class="scheda"><span class="etichetta">Setup fissati</span><span class="numero">${firme}</span></div><div class="scheda"><span class="etichetta">Una firma ogni</span><span class="numero">${firme ? (fatte / firme).toFixed(1).replace('.', ',') : '·'}<small>visite</small></span></div></div>
      <p class="nota">Obiettivo: una firma ogni cinque visite. Salvato solo su questo telefono nella dimostrazione.</p>
      <button class="btn p big" type="button" id="nuova">Nuova visita</button>`;
    $('#avanza').querySelectorAll('i').forEach(i => i.className = 'fatto');
    $('#nuova').addEventListener('click', () => location.reload());
  });
  $('#indietro').addEventListener('click', () => { if (passo > 0) { passo--; disegna(); } });
  disegna();
})();
