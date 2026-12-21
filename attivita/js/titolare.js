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
    tornato: i % 3 === 0, consenso: i !== 11
  }));
  const stato = store.get('titolare-v2', {clienti: base, approvato: false, timbriOggi: 23, mandate: 12});
  const salva = () => store.set('titolare-v2', stato);
  const soglia = 21; /* giorni oltre i quali un cliente è "da invitare" (il doppio del suo ritmo, semplificato) */

  const iniz = n => n.split(/\s+/).map(p => p[0]).join('').slice(0, 2);
  const daInvitare = () => stato.clienti.filter(c => c.consenso && c.giorni > soglia);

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
        <div class="scheda tasto"><span class="etichetta">Tornati dopo una notifica</span><span class="numero">${num(38)}</span><span class="delta">questo mese</span></div>
      </div>
      <div class="sezione-t"><h2>Ora vuota in arrivo</h2></div>
      ${stato.approvato ? `<div class="scheda tasto"><p class="riga">${ico('ok', 'ok-ico')}<span><b>Notifica mandata.</b> È arrivata ora sul telefono di ${inv.length ? 31 : 0} clienti che non vengono da più di tre settimane. Ti diciamo chi torna.</span></p></div>` : `
      <div class="azione">
        <span class="mono">Martedì 19-21 di solito è vuoto</span>
        <div class="bolla">Ciao, martedì sera da noi c'è posto e si mangia con calma. Ti aspettiamo: con il prossimo timbro ti avvicini alla margherita.</div>
        <p class="nota">Va a 31 clienti che non vengono da più di 3 settimane e hanno accettato le notifiche. Prezzo pieno, nessuno sconto.</p>
        <div class="slitta" id="slitta"><span class="scia"></span><button class="manopola" type="button" aria-label="Manda la notifica">${ico('freccia')}</button><span class="t">Trascina per mandare</span></div>
        <span class="mono">Notifiche del mese: ${stato.mandate} su 30, piano Pro</span>
        <div class="riga-btn"><button class="btn s small" type="button" id="modifica">Cambia il testo</button><button class="btn s small" type="button" id="salta">Non ora</button></div>
      </div>`}
      <div class="sezione-t"><h2>La tua settimana</h2><a href="#mese">Il mese</a></div>
      <div class="scheda tasto">
        <div class="ore">${sett.map(([g, h]) => `<div class="${h < 30 ? 'vuoto-g' : ''}"><i style="--h:${h}%"></i>${g}</div>`).join('')}</div>
        <p class="nota" style="margin-top:12px">Il martedì è il giorno più vuoto. L'app te lo segnala, tu decidi se mandare.</p>
      </div>`;
    if (!stato.approvato) {
      slitta($('#slitta'), () => { stato.approvato = true; stato.mandate++; salva(); FV.toast('Mandata. Arriva ora ai clienti.'); setTimeout(V.oggi, 900); });
      $('#modifica').addEventListener('click', () => FV.toast('Nella versione vera si apre il testo da cambiare.'));
      $('#salta').addEventListener('click', () => FV.toast('Va bene. Ti avvisiamo alla prossima ora vuota.'));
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
      <h1 class="saluto">Clienti<small>212 con la carta · 31 non vengono da 3 settimane</small></h1>
      <label class="cerca">${ico('utenti')}<span class="sr">Cerca un cliente</span><input id="q" placeholder="Cerca per nome"></label>
      <div class="filtri" role="group" aria-label="Filtra">
        <button type="button" data-f="tutti" aria-pressed="true">Tutti</button>
        <button type="button" data-f="assenti" aria-pressed="false">Non vengono da 3 settimane</button>
        <button type="button" data-f="vicini" aria-pressed="false">Vicini al premio</button>
        <button type="button" data-f="tornati" aria-pressed="false">Tornati con una notifica</button>
      </div>
      <ul class="lista" id="elenco" aria-live="polite"></ul>
      <p class="nota">Le notifiche arrivano solo a chi le ha accettate. Chi vuole smette con un tocco.</p>`;
    const disegna = () => {
      const l = stato.clienti.filter(c => (!q || c.nome.toLowerCase().includes(q)) && (
        filtro === 'tutti' || (filtro === 'assenti' && c.giorni > soglia) || (filtro === 'vicini' && c.timbri >= 7) || (filtro === 'tornati' && c.tornato)));
      $('#elenco').innerHTML = l.length ? l.map(c => `<li><span class="avatar">${esc(iniz(c.nome))}</span>
        <div><b>${esc(c.nome)}</b><small>${c.timbri} timbri · ultima visita ${c.giorni ? c.giorni + ' giorni fa' : 'oggi'}</small></div>
        <span class="pill ${!c.consenso ? '' : c.tornato ? 'ok' : c.giorni > soglia ? 'att' : ''}">${!c.consenso ? 'Niente notifiche' : c.tornato ? 'Tornato' : c.giorni > soglia ? 'Da richiamare' : 'Viene spesso'}</span></li>`).join('') : '<li class="vuoto">Nessun cliente con questo filtro.</li>';
    };
    $('#q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); disegna(); });
    $$('.filtri button').forEach(b => b.addEventListener('click', () => { filtro = b.dataset.f; $$('.filtri button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); disegna(); }));
    disegna();
  };

  V.mese = () => {
    const sett = [[4, 31], [6, 33], [9, 32], [8, 35], [11, 34]];
    const mx = 40;
    vista.innerHTML = `
      <h1 class="saluto">Il mese<small>Dicembre · primo mese pagato, giorno 12 di 30</small></h1>
      <div class="duello">
        <div class="scheda tasto inv"><span class="etichetta">Notifiche mandate</span><span class="numero">${num(stato.mandate)}</span><span class="delta">su 30 del piano Pro</span></div>
        <div class="scheda tasto"><span class="etichetta">Clienti tornati</span><span class="numero">${num(38)}</span><span class="delta">entro 7 giorni</span></div>
      </div>
      <div class="scheda tasto">
        <span class="etichetta">Visite nelle ore vuote, per settimana</span>
        <div class="barre doppie">${sett.map(([a, b], i) => `<div><i class="inv" style="height:${a / mx * 100}%;animation-delay:${i * .06}s"></i><i style="height:${b / mx * 100}%;animation-delay:${i * .06}s"></i><small>S${i + 1}</small></div>`).join('')}</div>
        <div class="legenda"><span><i class="inv"></i>Tornati con una notifica</span><span><i></i>Altre visite</span></div>
      </div>
      <div class="scheda tasto">
        <span class="etichetta">Visite in più grazie agli avvisi</span>
        <span class="numero">${num(21)}</span>
        <p class="nota" style="margin-top:8px">Confronto con 1 cliente su 5 che gli avvisi non li riceve: 0,42 visite a testa contro 0,30, su 176 clienti avvisati. Con lo scontrino medio di 18 € dichiarato da te sono circa ${euro(21 * 18)}. Il piano Pro costa ${euro(59)} al mese.</p>
      </div>
      <div class="scheda tasto garanzia-stato">
        <span class="etichetta">Garanzia 100 in 30</span>
        <div class="progresso" style="--p:100%"><i></i></div>
        <p class="nota">Obiettivo: 100 clienti iscritti in 30 giorni. Sei a 142: obiettivo raggiunto al giorno 19.</p>
        <div class="condizione">${ico('ok')}<span>QR stampato e al banco</span><span class="pill ok">Fatto</span></div>
        <div class="condizione">${ico('ok')}<span>Notifiche mandate questo mese</span><span class="pill ok">${stato.mandate}</span></div>
      </div>
      <p class="nota">Numeri di esempio inventati per la dimostrazione.</p>`;
  };

  const vai = () => {
    const v = (location.hash || '#oggi').slice(1);
    (V[v] || V.oggi)();
    $$('.tab a').forEach(a => a.toggleAttribute('aria-current', a.dataset.v === (V[v] ? v : 'oggi')));
    scrollTo(0, 0);
  };
  addEventListener('hashchange', vai); vai();
})();
