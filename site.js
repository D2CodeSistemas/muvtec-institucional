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
const hero = select('.hero');
const rotation = select('.rotation');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motion.matches;
let current = 0;
let timer;
let visible = false;
const panels = slides.map(([src, html], i) => {
  const panel = document.createElement('div');
  panel.innerHTML = html;
  panel.classList.toggle('active', i === 0);
  if (i) new Image().src = src;
  return panel;
});
copy.replaceChildren(...panels);
function schedule() {
  clearTimeout(timer);
  if (!paused && visible && !document.hidden && !copy.contains(document.activeElement)) {
    timer = setTimeout(() => change(1), 6000);
  }
}
function change(step) {
  panels[current].classList.remove('active');
  current = (current + step + panels.length) % panels.length;
  panels[current].classList.add('active');
  select('.back').src = slides[current][0];
  select('.pager b').textContent = String(current + 1).padStart(2, '0');
  select('.pager i').style.setProperty('--progress', (current + 1) * 100 / panels.length + '%');
  schedule();
}
function setPaused(value) {
  paused = value;
  rotation.classList.toggle('paused', paused);
  rotation.title = paused ? 'Reproduzir destaques' : 'Pausar destaques';
  rotation.setAttribute('aria-label', rotation.title);
  copy.setAttribute('aria-live', paused ? 'polite' : 'off');
  schedule();
}
select('.previous').onclick = () => change(-1);
select('.next').onclick = () => change(1);
rotation.onclick = () => setPaused(!paused);
motion.addEventListener('change', () => setPaused(motion.matches));
document.addEventListener('visibilitychange', schedule);
copy.addEventListener('focusin', schedule);
copy.addEventListener('focusout', schedule);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(hero);
setPaused(paused);