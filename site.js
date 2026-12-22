const select = s => document.querySelector(s);
const menu = select('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fechar ×' : 'Menu ☰';
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
const links = select('#links');
function closeOutside(event) {
  if (menu.getAttribute('aria-expanded') === 'true' &&
      !menu.contains(event.target) && !links.contains(event.target)) {
    toggleMenu(false);
  }
}
links.addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
matchMedia('(max-width: 860px)').addEventListener('change', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const copy = select('.copy');
const slides = [
  ['pallets.jpg', copy.innerHTML],
  ['conferencia.jpg', '<p class="tag">MuvConecta</p><h1>Nosso diferencial<br>é o vale-pallet<br><em>digital.</em></h1><p class="lead">O motorista registra, a doca confere, o responsável confirma e a indústria acompanha.</p><a class="btn" href="#tecnologia">Conheça o MuvConecta <span>↓</span></a>'],
  ['operacao.jpg', '<p class="tag">Logística reversa</p><h1>Da expedição<br>ao retorno<br><em>dos pallets.</em></h1><p class="lead">Começamos com um piloto em uma rota ou em um grupo de destinos antes de ampliar o atendimento.</p><a class="btn" href="#piloto">Conheça o piloto <span>↓</span></a>']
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
