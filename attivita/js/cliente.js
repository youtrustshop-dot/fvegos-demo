'use strict';
/* Carta del cliente: anteprima viva del pass, consenso separato e non spuntato, aggiunta al Wallet simulata. */
(() => {
  const {$} = FV;
  const box = $('#pass-cliente'), nome = $('#nome');
  const disegna = (nuovo = -1, fatti = 1) => box.innerHTML = FV.pass({nome: 'Pizzeria Esempio', fatti, cliente: nome.value.trim() || 'Il tuo nome', nuovo});
  disegna();
  nome.addEventListener('input', () => disegna());
  $('#aggiungi').addEventListener('click', () => {
    if (!nome.value.trim()) { nome.focus(); FV.toast('Scrivi il tuo nome per la carta.'); return; }
    disegna(0, 1);
    $('#aggiungi').innerHTML = FV.ico('ok') + 'Nel Wallet';
    $('#aggiungi').disabled = true;
    FV.toast($('#msg').checked ? 'Carta aggiunta. Ti avvisiamo quando c\'è posto.' : 'Carta aggiunta. Primo timbro messo.');
  });
})();
