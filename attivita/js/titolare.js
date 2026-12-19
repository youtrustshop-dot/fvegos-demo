'use strict';
/* App del titolare: Oggi, Timbra, Clienti, Il mese. Dati di esempio salvati solo in questo browser. */
(() => {
  const {$, $$, esc, euro, num, ico, store} = FV;
  const vista = $('#vista');

  /* Tema chiaro per il sole: decisione aperta, si provano tutti e due al banco */
  const tema = $('#tema');
  const applicaTema = g => {
    document.documentElement.classList.toggle('giorno', g);
    tema.innerHTML = ico(g ? 'luna' : 'sole');
    tema.setAttribute('aria-label', g ? 'Passa al tema scuro' : 'Passa al tema chiaro, per il sole');
    document.querySelector('meta[name=theme-color]').content = g ? '#f2f5f4' : '#04090f';
  };
  applicaTema(store.get('giorno', false));
  tema.addEventListener('click', () => { const g = !document.documentElement.classList.contains('giorno'); store.set('giorno', g); applicaTema(g); });

  /* Dati di esempio */
  const nomi = ['Giulia R.', 'Marco L.', 'Sara P.', 'Davide C.', 'Chiara M.', 'Luca B.', 'Francesca D.', 'Andrea S.', 'Martina G.', 'Paolo V.', 'Elena T.', 'Salvo F.', 'Rosalia A.', 'Totò N.'];
  const base = nomi.map((n, i) => ({
    id: i, nome: n, timbri: [7, 3, 9, 1, 5, 2, 8, 4, 0, 6, 3, 1, 5, 2][i],
    giorni: [4, 26, 9, 41, 12, 33, 6, 19, 52, 15, 28, 61, 8, 37][i],
    gruppo: i % 2 ? 'controllo' : 'invitati', consenso: i !== 11
  }));
  const stato = store.get('titolare', {clienti: base, approvato: false, timbriOggi: 23});
  const salva = () => store.set('titolare', stato);
  const soglia = 21; /* giorni oltre i quali un cliente è "da invitare" (il doppio del suo ritmo, semplificato) */

  const iniz = n => n.split(/\s+/).map(p => p[0]).join('').slice(0, 2);
  const daInvitare = () => stato.clienti.filter(c => c.gruppo === 'invitati' && c.consenso && c.giorni > soglia);

  /* Approva con il dito: si trascina la manopola fino in fondo, oppure Invio con la tastiera */
  const slitta = (el, fatto) => {
    const man = $('.manopola', el);
    let x0 = 0, x = 0, max = 0, tira = false;
    const fine = () => { el.classList.add('fatta'); $('.t', el).textContent = 'Approvato'; fatto(); };
    man.addEventListener('pointerdown', e => { tira = true; x0 = e.clientX - x; max = el.clientWidth - man.offsetWidth - 6; man.setPointerCapture(e.pointerId); });
    man.addEventListener('pointermove', e => { if (!tira) return; x = Math.max(0, Math.min(max, e.clientX - x0)); el.style.setProperty('--x', x + 'px'); });
    const lascia = () => { if (!tira) return; tira = false; if (x > max * .85) fine(); else { x = 0; el.style.setProperty('--x', '0px'); } };
    man.addEventListener('pointerup', lascia); man.addEventListener('pointercancel', lascia);
    man.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fine(); } });
  };

  const V = {};

  V.oggi = () => {
    const inv = daInvitare();
    const sett = [['Lun', 55], ['Mar', 18], ['Mer', 40], ['Gio', 62], ['Ven', 88], ['Sab', 96], ['Dom', 70]];
    vista.innerHTML = `
      <h1 class="saluto">Buonasera<small>Martedì · oggi ${stato.timbriOggi} timbri</small></h1>
      <div class="kpi">
        <div class="scheda tasto"><span class="etichetta">Clienti con la carta</span><span class="numero">${num(212)}</span><span class="delta">+9 questa settimana</span></div>
        <div class="scheda tasto"><span class="etichetta">Margine in più, finora</span><span class="numero">${euro(422)}</span><span class="delta">giorno 47 di 90</span></div>
      </div>
      <div class="sezione-t"><h2>Da approvare</h2></div>
      ${stato.approvato ? `<div class="scheda tasto"><p class="riga">${ico('ok', 'ok-ico')}<span><b>Invito approvato.</b> Parte martedì alle 17 verso 31 clienti che non vengono da più di tre settimane.</span></p></div>` : `
      <div class="azione">
        <span class="mono">Invito per martedì 19-21</span>
        <div class="bolla">Ciao, martedì sera da noi c'è posto e si mangia con calma. Ti aspettiamo: con il prossimo timbro ti avvicini alla margherita.</div>
        <p class="nota">Va a 31 clienti del gruppo invitati che non vengono da più di 3 settimane e hanno accettato i messaggi. Prezzo pieno, nessuno sconto.</p>
        <div class="slitta" id="slitta"><span class="scia"></span><button class="manopola" type="button" aria-label="Approva l'invito">${ico('freccia')}</button><span class="t">Trascina per approvare</span></div>
        <span class="conto-48">${ico('orologio')}Approva entro 31 ore: è una delle due condizioni della garanzia.</span>
        <div class="riga-btn"><button class="btn s small" type="button" id="modifica">Cambia il testo</button><button class="btn s small" type="button" id="salta">Questa volta no</button></div>
      </div>`}
      <div class="sezione-t"><h2>La tua settimana</h2><a href="#mese">Il mese</a></div>
      <div class="scheda tasto">
        <div class="ore">${sett.map(([g, h]) => `<div class="${h < 30 ? 'vuoto-g' : ''}"><i style="--h:${h}%"></i>${g}</div>`).join('')}</div>
        <p class="nota" style="margin-top:12px">Il martedì è il giorno più vuoto: gli inviti partono lì.</p>
      </div>`;
    if (!stato.approvato) {
      slitta($('#slitta'), () => { stato.approvato = true; salva(); FV.toast('Approvato. Parte martedì alle 17.'); setTimeout(V.oggi, 900); });
      $('#modifica').addEventListener('click', () => FV.toast('Nella versione vera si apre il testo da cambiare.'));
      $('#salta').addEventListener('click', () => FV.toast('Va bene. Ti riproponiamo un invito la settimana prossima.'));
    }
  };

  V.timbra = () => {
    vista.innerHTML = `
      <h1 class="saluto">Timbra<small>Inquadra la carta del cliente nel Wallet</small></h1>
      <div class="timbra-box">
        <div class="scanner" id="scanner"><div class="finto">${FV.qr('scan')}</div></div>
        <button class="btn p big" type="button" id="scansiona">${ico('qr')}Prova una scansione</button>
        <details class="risposte"><summary>Il cliente non ha il telefono con sé</summary>
          <div style="padding:0 16px 16px" class="stack"><p class="nota">Scrivi le ultime 4 cifre del suo numero.</p>
          <output id="cifre" class="numero" style="font-size:40px;letter-spacing:.2em;min-height:44px">····</output>
          <div class="tastierino">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(k => k === '' ? '<span></span>' : `<button type="button" data-k="${k}" aria-label="${k === '⌫' ? 'Cancella' : k}">${k}</button>`).join('')}</div></div>
        </details>
      </div>`;
    const timbra = c => {
      c.timbri = Math.min(10, c.timbri + 1); c.giorni = 0; stato.timbriOggi++; salva();
      const premio = c.timbri >= 10;
      vista.innerHTML = `<div class="esito-timbro">
        <h1 class="saluto">${premio ? 'Premio pronto' : 'Timbro messo'}<small>${esc(c.nome)} · ${c.timbri} su 10</small></h1>
        ${FV.pass({nome: 'Pizzeria Esempio', fatti: c.timbri, cliente: c.nome, nuovo: c.timbri - 1})}
        <p class="nota">${premio ? 'Al prossimo passaggio consegna la margherita e la carta riparte da zero.' : `Mancano ${10 - c.timbri} timbri alla margherita.`} La carta nel suo Wallet si è aggiornata.</p>
        <button class="btn p big" type="button" id="ancora">Timbra un altro cliente</button></div>`;
      if (navigator.vibrate) navigator.vibrate(30);
      $('#ancora').addEventListener('click', V.timbra);
    };
    $('#scansiona').addEventListener('click', () => {
      $('#scanner').style.opacity = .5;
      setTimeout(() => timbra(stato.clienti[Math.floor(Math.random() * stato.clienti.length)]), 600);
    });
    let cifre = '';
    $$('.tastierino button').forEach(b => b.addEventListener('click', () => {
      cifre = b.dataset.k === '⌫' ? cifre.slice(0, -1) : (cifre + b.dataset.k).slice(0, 4);
      $('#cifre').textContent = cifre.padEnd(4, '·');
      if (cifre.length === 4) setTimeout(() => timbra(stato.clienti[+cifre % stato.clienti.length]), 300);
    }));
  };

  V.clienti = () => {
    let filtro = 'tutti', q = '';
    vista.innerHTML = `
      <h1 class="saluto">Clienti<small>212 con la carta · metà invitati, metà gruppo di controllo</small></h1>
      <label class="cerca">${ico('utenti')}<span class="sr">Cerca un cliente</span><input id="q" placeholder="Cerca per nome"></label>
      <div class="filtri" role="group" aria-label="Filtra">
        <button type="button" data-f="tutti" aria-pressed="true">Tutti</button>
        <button type="button" data-f="assenti" aria-pressed="false">Non vengono da 3 settimane</button>
        <button type="button" data-f="vicini" aria-pressed="false">Vicini al premio</button>
        <button type="button" data-f="controllo" aria-pressed="false">Gruppo di controllo</button>
      </div>
      <ul class="lista" id="elenco" aria-live="polite"></ul>
      <p class="nota">Il gruppo di controllo non riceve inviti: serve a misurare. I clienti sono scelti a caso il primo giorno.</p>`;
    const disegna = () => {
      const l = stato.clienti.filter(c => (!q || c.nome.toLowerCase().includes(q)) && (
        filtro === 'tutti' || (filtro === 'assenti' && c.giorni > soglia) || (filtro === 'vicini' && c.timbri >= 7) || (filtro === 'controllo' && c.gruppo === 'controllo')));
      $('#elenco').innerHTML = l.length ? l.map(c => `<li><span class="avatar">${esc(iniz(c.nome))}</span>
        <div><b>${esc(c.nome)}</b><small>${c.timbri} timbri · ultima visita ${c.giorni ? c.giorni + ' giorni fa' : 'oggi'}</small></div>
        <span class="pill ${c.gruppo === 'controllo' ? '' : c.giorni > soglia ? 'att' : 'ok'}">${c.gruppo === 'controllo' ? 'Controllo' : !c.consenso ? 'Niente messaggi' : c.giorni > soglia ? 'Da invitare' : 'Torna'}</span></li>`).join('') : '<li class="vuoto">Nessun cliente con questo filtro.</li>';
    };
    $('#q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); disegna(); });
    $$('.filtri button').forEach(b => b.addEventListener('click', () => { filtro = b.dataset.f; $$('.filtri button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); disegna(); }));
    disegna();
  };

  V.mese = () => {
    const sett = [[42, 40], [47, 41], [50, 43], [52, 42], [54, 44], [55, 45]];
    const mx = 75;
    vista.innerHTML = `
      <h1 class="saluto">Il mese<small>Dal 4 novembre, giorno 47 di 90</small></h1>
      <div class="duello">
        <div class="scheda tasto inv"><span class="etichetta">Invitati, visite</span><span class="numero">${num(300)}</span><span class="delta">106 clienti</span></div>
        <div class="scheda tasto"><span class="etichetta">Controllo, visite</span><span class="numero">${num(255)}</span><span class="small">106 clienti</span></div>
      </div>
      <div class="scheda tasto">
        <span class="etichetta">Visite per settimana</span>
        <div class="barre doppie">${sett.map(([a, b], i) => `<div><i class="inv" style="height:${a / mx * 100}%;animation-delay:${i * .06}s"></i><i style="height:${b / mx * 100}%;animation-delay:${i * .06}s"></i><small>S${i + 1}</small></div>`).join('')}</div>
        <div class="legenda"><span><i class="inv"></i>Invitati</span><span><i></i>Controllo</span></div>
      </div>
      <div class="scheda tasto">
        <span class="etichetta">Margine in più dagli invitati</span>
        <span class="numero">${euro(422)}</span>
        <p class="nota" style="margin-top:8px">45 visite in più degli invitati × scontrino medio 18 € × margine 60% dichiarato da te = 486 €. Tolti i premi consegnati in più (64 €) restano ${euro(422)}, contro ${euro(98)} pagati finora.</p>
      </div>
      <div class="scheda tasto garanzia-stato">
        <span class="etichetta">Garanzia Conti che Tornano</span>
        <div class="progresso" style="--p:52%"><i></i></div>
        <p class="nota">Giorno 47 di 90. Finora il margine in più copre il costo ${(422 / 98).toFixed(1).replace('.', ',')} volte.</p>
        <div class="condizione">${ico('ok')}<span>QR esposto al banco</span><span class="pill ok">Foto del 6/11</span></div>
        <div class="condizione">${ico('ok')}<span>Inviti approvati entro 48 ore</span><span class="pill ok">6 su 6</span></div>
      </div>
      <p class="nota">Numeri di esempio inventati per la dimostrazione. Il calcolo vero sta nella pagina firmata all'inizio.</p>`;
  };

  const vai = () => {
    const v = (location.hash || '#oggi').slice(1);
    (V[v] || V.oggi)();
    $$('.tab a').forEach(a => a.toggleAttribute('aria-current', a.dataset.v === (V[v] ? v : 'oggi')));
    scrollTo(0, 0);
  };
  addEventListener('hashchange', vai); vai();
})();
