'use strict';
/* Admin: prove di 14 giorni, attività che pagano, agenti AI per canale e paese. */
(() => {
  const {$, $$, esc, euro, ico} = FV;
  const locali = [
    {n: 'Pizzeria Esempio', c: 'Torino', piano: 'Pro', g: 42, t: 38, notif: '12/30', qr: true},
    {n: 'Bar del Porto', c: 'Genova', piano: 'Base', g: 31, t: 9, notif: '6/8', qr: true},
    {n: 'Salone Aurora', c: 'Bologna', piano: 'Prova', g: 9, t: 0, notif: '0/8', qr: false},
    {n: 'Barberia Nove', c: 'Madrid', piano: 'Prova', g: 4, t: 0, notif: '0/8', qr: true},
    {n: 'Caffè Centrale', c: 'Varsavia', piano: 'Prova', g: 12, t: 5, notif: '3/8', qr: true}
  ];
  const prezzo = {Base: 24.9, Pro: 59, Rete: 99, Prova: 0};
  const imbuto = [['Prove iniziate', 26], ['QR al banco', 19], ['Prima notifica', 15], ['Passati a pagamento', 9]];
  const agenti = [['Grok Bot', 'Email', 'Italia', 120, 14, 6, 3], ['Hermes', 'Instagram', 'Spagna', 80, 11, 4, 1], ['Grok Bot', 'WhatsApp', 'Italia', 40, 9, 3, 1]];
  const mrr = locali.reduce((a, l) => a + prezzo[l.piano], 0);
  const stato = l => l.piano !== 'Prova' ? ['ok', 'Paga'] : !l.qr ? ['no', 'Manca il QR'] : l.t ? ['ok', 'Clienti tornati'] : ['att', 'Nessuna notifica'];

  $('#admin').innerHTML = `
    <section class="scheda c2"><span class="etichetta">Dalla prova al pagamento</span>
      <div class="imbuto" style="margin-top:10px">${imbuto.map(([t, n]) => `<div class="gradino"><span>${t}</span><span class="barra"><i style="width:${Math.max(2, n / 26 * 100)}%"></i></span><b>${n}</b></div>`).join('')}</div>
      <p class="nota" style="margin-top:12px">Passano a pagamento ${Math.round(9 / 26 * 100)} prove su 100. Il numero da spingere: la prima notifica nei primi 7 giorni.</p></section>
    <section class="scheda c2"><span class="etichetta">Incasso ricorrente, questi locali</span><span class="numero">${euro(mrr)}<small>al mese</small></span>
      <p class="nota" style="margin-top:8px">Tre prove in corso. Se passano tutte al piano Base, ${euro(mrr + 3 * 24.9)} al mese.</p></section>
    <section class="scheda c4"><span class="etichetta">Da fare oggi</span>
      ${locali.filter(l => l.piano === 'Prova' && (!l.qr || !l.t)).map(l => `<div class="allarme">${ico('orologio')}<span><b>${esc(l.n)}</b>, giorno ${l.g} di 14: ${!l.qr ? 'il QR non è ancora al banco. Mandagli di nuovo il file da stampare' : 'nessun cliente è ancora tornato. Aiutalo a mandare la prima notifica'}.</span></div>`).join('')}
    </section>
    <section class="scheda c4"><span class="etichetta">Locali</span>
      <div class="scorre"><table class="tabella"><thead><tr><th>Attività</th><th>Città</th><th>Piano</th><th>Giorni</th><th>Tornati</th><th>Notifiche del mese</th><th>QR</th><th>Stato</th></tr></thead>
      <tbody>${locali.map(l => { const [c, t] = stato(l); return `<tr><td><b>${esc(l.n)}</b></td><td>${l.c}</td><td>${l.piano}</td><td>${l.piano === 'Prova' ? l.g + ' / 14' : l.g}</td><td>${l.t}</td><td>${l.notif}</td><td>${l.qr ? 'Sì' : 'No'}</td><td><span class="pill ${c}">${t}</span></td></tr>`; }).join('')}</tbody></table></div></section>
    <section class="scheda c4"><span class="etichetta">Agenti AI · ogni messaggio parte solo dopo l'approvazione</span>
      <div class="scorre"><table class="tabella"><thead><tr><th>Agente</th><th>Canale</th><th>Paese</th><th>Locali contattati</th><th>Risposte</th><th>Prove attivate</th><th>Passate a pagamento</th></tr></thead>
      <tbody>${agenti.map(([n, c, p, v, r, a, f]) => `<tr><td><b>${n}</b></td><td>${c}</td><td>${p}</td><td>${v}</td><td>${r}</td><td>${a}</td><td>${f}</td></tr>`).join('')}</tbody></table></div></section>
    <section class="scheda c4"><span class="etichetta">Da approvare</span>
      <div class="allarme">${ico('messaggio')}<span><b>14 primi messaggi</b> scritti da Grok Bot per saloni di Torino. Nessuno parte finché non li approvi.</span></div>
      <div class="allarme">${ico('messaggio')}<span><b>3 risposte</b> di Hermes a titolari con domande sul prezzo. Da guardare prima dell'invio.</span></div>
    </section>`;
  $$('.segmenti button').forEach(b => b.addEventListener('click', () => { $$('.segmenti button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); FV.toast('Nella dimostrazione i dati sono gli stessi.'); }));
})();
