(() => {
  const link = message => 'https://wa.me/5511997468782?text=' + encodeURIComponent(message);
  const shortcut = document.querySelector('.zap');
  if (shortcut) shortcut.href = link('Olá! Vim pelo site da MuvTec e gostaria de falar sobre pallets.');
  const form = document.querySelector('#pedido');
  if (!form) return;
  const send = form.querySelector('button');
  send.disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const val = id => document.getElementById(id).value.trim();
    const message = [
      'Olá, sou ' + val('nome') + ', da empresa ' + val('empresa') + '.',
      'Vim pelo site da MuvTec. Meu interesse é ' + val('assunto') + '.',
      val('rota') && 'Operação: ' + val('rota')
    ].filter(Boolean).join('\n');
    window.location.assign(link(message));
  });
})();
