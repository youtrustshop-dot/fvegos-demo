'use strict';
/* Admin: posti da fondatore, imbuto delle 100 visite, allarmi della garanzia, soci, ambasciatori. */
(() => {
  const {$, $$, esc, euro, ico} = FV;
  const soci = [
    {n: 'Pizzeria Esempio', q: 'Politeama', g: 47, m: 422, p: 98, qr: true, inv: '6/6'},
    {n: 'Bar del Porto', q: 'Kalsa', g: 33, m: 118, p: 49, qr: true, inv: '4/4'},
    {n: 'Salone Aurora', q: 'Libertà', g: 21, m: 0, p: 49, qr: false, inv: '1/2'},
    {n: 'Palestra Monte', q: 'Noce', g: 12, m: 0, p: 0, qr: true, inv: '0/0'},
    {n: 'Panificio Rosa', q: 'Zisa', g: 2, m: 0, p: 0, qr: false, inv: '0/0'}
  ];
  const presi = soci.length;
  const imbuto = [['Visite fatte', 31], ['Setup fissati', 8], ['Carte attive', 5], ['Garanzia superata', 0]];
  const amb = [['Federico', 14, 3, 3], ['Studente A', 9, 1, 1], ['Studente B', 8, 1, 1]];
  const stato = s => s.g < 14 ? ['', 'Avvio'] : !s.qr || s.inv.split('/')[0] !== s.inv.split('/')[1] ? ['no', 'Condizione a rischio'] : s.m >= s.p ? ['ok', 'Si ripaga'] : ['att', 'Sotto il costo'];

  $('#admin').innerHTML = `
    <section class="scheda c2"><span class="etichetta">Posti da fondatore</span><span class="numero">${presi}<small>su 20</small></span>
      <div class="posti-grande" aria-label="${presi} posti presi su 20">${Array.from({length: 20}, (_, i) => `<i class="${i < presi ? 'preso' : ''}"></i>`).join('')}</div>
      <p class="nota" style="margin-top:12px">Sulla pagina il contatore compare da 5 posti presi: ora si vede. Dal ventunesimo il prezzo è 79 €.</p></section>
    <section class="scheda c2"><span class="etichetta">Le 100 visite</span>
      <div class="imbuto" style="margin-top:10px">${imbuto.map(([t, n]) => `<div class="gradino"><span>${t}</span><span class="barra"><i style="width:${Math.max(2, n / 31 * 100)}%"></i></span><b>${n}</b></div>`).join('')}</div>
      <p class="nota" style="margin-top:12px">Una firma ogni ${(31 / 8).toFixed(1).replace('.', ',')} visite. Obiettivo: una ogni cinque.</p></section>
    <section class="scheda c2"><span class="etichetta">Da fare oggi</span>
      ${soci.filter(s => !s.qr || s.inv.split('/')[0] !== s.inv.split('/')[1]).map(s => `<div class="allarme">${ico('orologio')}<span><b>${esc(s.n)}</b>: ${!s.qr ? 'manca la foto del QR esposto' : 'un invito aspetta l\'approvazione da più di 24 ore'}. Senza, la garanzia non vale: chiamalo.</span></div>`).join('')}
    </section>
    <section class="scheda c2"><span class="etichetta">Margine in più misurato, tutti i soci</span><span class="numero">${euro(soci.reduce((a, s) => a + s.m, 0))}</span>
      <p class="nota" style="margin-top:8px">Contro ${euro(soci.reduce((a, s) => a + s.p, 0))} pagati. Rimborsi possibili oggi: al massimo ${euro(3 * 49 * presi)}.</p></section>
    <section class="scheda c4"><span class="etichetta">Soci</span>
      <div class="scorre"><table class="tabella"><thead><tr><th>Attività</th><th>Quartiere</th><th>Giorno</th><th>Margine in più</th><th>Pagato</th><th>QR</th><th>Inviti</th><th>Stato</th></tr></thead>
      <tbody>${soci.map(s => { const [c, t] = stato(s); return `<tr><td><b>${esc(s.n)}</b></td><td>${s.q}</td><td>${s.g} / 90</td><td>${euro(s.m)}</td><td>${euro(s.p)}</td><td>${s.qr ? 'Sì' : 'No'}</td><td>${s.inv}</td><td><span class="pill ${c}">${t}</span></td></tr>`; }).join('')}</tbody></table></div></section>
    <section class="scheda c4"><span class="etichetta">Ambasciatori · pagati in tre parti: firma, QR e primo invito, 90 giorni superati</span>
      <div class="scorre"><table class="tabella"><thead><tr><th>Nome</th><th>Visite</th><th>Firme</th><th>QR e invito fatti</th><th>Oltre 90 giorni</th></tr></thead>
      <tbody>${amb.map(([n, v, f, q]) => `<tr><td><b>${n}</b></td><td>${v}</td><td>${f}</td><td>${q}</td><td>0</td></tr>`).join('')}</tbody></table></div></section>`;
  $$('.segmenti button').forEach(b => b.addEventListener('click', () => { $$('.segmenti button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); FV.toast('Nella dimostrazione i dati sono gli stessi.'); }));
})();
