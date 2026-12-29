if (document.body.id === 'inicio' && !document.body.classList.contains('product-page')) {
  const target = new Map(Object.entries({sobre:'quem',pilares:'principios',desafios:'solucoes',servicos:'solucoes',tecnologia:'muvconecta',operacao:'solucoes',localizacao:'sede',diagnostico:'contato'})).get(location.hash.slice(1));
  if (target) location.replace('#'+target);
}
const menu = document.querySelector('.menu');
const nav = document.querySelector('#links');
function show(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fechar ×' : 'Menu ☰';
}
menu.onclick = () => show(menu.getAttribute('aria-expanded') !== 'true');
matchMedia('(max-width:1150px)').onchange = () => show(false);
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && e.target !== menu) show(false);
});
document.addEventListener('click', e => {
  if (e.target.closest('a') || !e.target.closest('header')) show(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    show(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
function highlight() {
  const line = document.querySelector('header').offsetHeight + Math.min(150, innerHeight * .2);
  let active;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) active = links[i];
  });
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('resize', highlight);
window.addEventListener('load', highlight);
highlight();
