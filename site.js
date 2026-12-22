const select = s => document.querySelector(s);
const menu = select('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fechar ×' : 'Menu ☰';
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
select('nav').onclick = () => toggleMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const range = select('#retirada');
function balance() {
  const remaining = Number(range.max) - Number(range.value);
  select('#qtd').textContent = range.value;
  select('output').value = remaining + (remaining === 1 ? ' pallet' : ' pallets');
}
range.oninput = balance;
balance();

const copy = select('.copy');
const slides = [
  ['pallets.jpg', copy.innerHTML],
  ['conferencia.jpg', '<p class="tag">MuvConecta</p><h1>Do vale-pallet<br>digital ao saldo<br><em>confirmado.</em></h1><p class="lead">Motorista, doca e indústria acompanham a mesma movimentação, da entrega à retirada.</p><a class="btn" href="#tecnologia">Conheça o MuvConecta <span>↓</span></a>'],
  ['operacao.jpg', '<p class="tag">Logística reversa</p><h1>Coletas planejadas<br>para cada<br><em>destino.</em></h1><p class="lead">Reúna volumes de diferentes lojas em uma rota e aproveite melhor cada viagem.</p><a class="btn" href="#piloto">Conheça o piloto <span>↓</span></a>']
];
let current = 0;
document.querySelectorAll('.pager button').forEach((button, index) => {
  button.onclick = () => {
    current = (current + (index ? 1 : -1) + slides.length) % slides.length;
    select('.back').src = slides[current][0];
    copy.innerHTML = slides[current][1];
    select('.pager b').textContent = '0' + (current + 1);
    select('.pager i').style.setProperty('--progress', (current + 1) * 100 / slides.length + '%');
  };
});
