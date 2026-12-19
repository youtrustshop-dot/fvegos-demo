'use strict';
/* Visita di 15 minuti: domanda, la sua carta, il suo conto, l'offerta, la prova attivata insieme.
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
      ${copione('Per chi visita', 'Presentati: "Sono di Fvegos, faccio carte fedeltà nel Wallet per i locali della zona."', 'Fai la domanda e ascolta. Non parlare di prezzo.', 'Se il locale è pieno, chiedi quando ripassare e vai via.')}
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
      const iscr = Math.round(v.clienti / 3), vis = Math.round(iscr * .06), marg = vis * v.scontrino * v.margine / 100;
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
          <div class="scheda"><span class="etichetta">Se torna una volta in più il 6% di chi ha la carta</span><span class="numero">${euro(marg)}<small>al mese di margine</small></span></div>
          ${copione('Per chi visita', 'Chiedi i numeri a lui, non indovinarli.', '"Non devi crederci: in 14 giorni gratis vedi tu quanti tornano dopo ogni notifica."')}
        </div>
      </div>`;
    },
    () => `
      <p class="where">4 · L'offerta</p>
      <h1>14 giorni gratis. Poi da 24,90 € al mese, e disdici quando vuoi.</h1>
      <div class="due">
        <div class="stack">
          <div class="scheda"><ul class="pila">
            <li><span class="ico">${ico('wallet')}</span><div><h4>Carta nel Wallet in 5 minuti</h4><p>La creiamo adesso insieme. Il QR da stampare gli arriva per email.</p></div></li>
            <li><span class="ico">${ico('messaggio')}</span><div><h4>Notifiche ${v.vuoto ? 'il ' + esc(v.vuoto.toLowerCase()) : 'nei giorni vuoti'}</h4><p>Le manda lui quando vuole, con un dito. L'app gli dice quali ore sono vuote e chi torna.</p></div></li>
            <li><span class="ico">${ico('scudo')}</span><div><h4>Garanzia del primo mese</h4><p>Se nel primo mese pagato nessun cliente torna con la carta, il secondo è gratis.</p></div></li>
          </ul></div>
          ${copione('Per chi visita', 'Dì il prezzo una volta sola. Poi stai zitto e aspetta.', 'Piani: Base 24,90 €, Pro 59 €, Rete 99 € al mese. Consiglia Pro a chi ha un giorno vuoto fisso. Mai sconti sul prezzo.', 'La prova chiede la carta, ma il primo addebito è il giorno 15 e arriva un avviso 3 giorni prima.')}
        </div>
        <div class="risposte" aria-label="Risposte alle obiezioni">
          <details><summary>"Non ho tempo"</summary><p>La carta si crea in 5 minuti, adesso, con me. Poi a te resta mandare una notifica quando il locale è vuoto.</p></details>
          <details><summary>"I miei clienti tornano già"</summary><p>Benissimo: allora in 14 giorni lo vedi nei numeri, e se non ti serve disdici prima del giorno 15.</p></details>
          <details><summary>"Ho già una carta"</summary><p>Questa sta nel Wallet, non si perde e non serve un'app. E vedi chi torna dopo ogni notifica.</p></details>
          <details><summary>"Costa troppo"</summary><p>Facciamo il conto con i tuoi numeri. Bastano due clienti in più al mese per pagare il Base.</p></details>
          <details><summary>"Devo pensarci"</summary><p>Giusto. Per pensarci la prova è gratis: attiviamola, e decidi con i tuoi numeri entro 14 giorni.</p></details>
          <details><summary>"Devo parlare con il socio"</summary><p>Attiviamo la prova, così il socio vede la carta vera sul telefono. Ripasso quando c'è anche lui.</p></details>
          <details><summary>"Non mi fido delle app"</summary><p>Il cliente non scarica niente: la carta sta nel Wallet del suo telefono, come un biglietto aereo.</p></details>
        </div>
      </div>`,
    () => `
      <p class="where">5 · Il prossimo passo</p>
      <h1>Come chiudiamo?</h1>
      ${copione('Per chi visita', '"Va benissimo anche un no."', 'Segna l\'esito. Al massimo tre contatti in due settimane, poi tre mesi di pausa.')}
      <div class="esiti" role="group" aria-label="Esito della visita">
        <button type="button" data-e="setup" aria-pressed="${v.esito === 'setup'}">Prova attivata<small>carta creata insieme</small></button>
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
      <div class="kpi"><div class="scheda"><span class="etichetta">Prove attivate</span><span class="numero">${firme}</span></div><div class="scheda"><span class="etichetta">Una prova ogni</span><span class="numero">${firme ? (fatte / firme).toFixed(1).replace('.', ',') : '·'}<small>visite</small></span></div></div>
      <p class="nota">Obiettivo: una prova ogni tre visite. Salvato solo su questo telefono nella dimostrazione.</p>
      <button class="btn p big" type="button" id="nuova">Nuova visita</button>`;
    $('#avanza').querySelectorAll('i').forEach(i => i.className = 'fatto');
    $('#nuova').addEventListener('click', () => location.reload());
  });
  $('#indietro').addEventListener('click', () => { if (passo > 0) { passo--; disegna(); } });
  disegna();
})();
