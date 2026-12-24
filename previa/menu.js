const menu = document.querySelector('.menu');
const nav = document.querySelector('#links');
const groups = [...nav.querySelectorAll('.group')];
const mobile = matchMedia('(max-width:960px)');
function expand(active) {
  for (const group of groups) {
    group.querySelector('.toggle').setAttribute('aria-expanded', String(group === active));
    group.querySelector('.drop').hidden = group !== active;
  }
}
function show(open) {
  expand(null);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fechar ×' : 'Menu ☰';
}
menu.onclick = () => show(menu.getAttribute('aria-expanded') !== 'true');
mobile.onchange = () => show(false);
for (const group of groups) {
  const trigger = group.querySelector('.toggle');
  group.onpointerenter = e => {
    if (!mobile.matches && e.pointerType === 'mouse') expand(group);
  };
  group.onpointerleave = e => {
    if (!mobile.matches && e.pointerType === 'mouse') expand(null);
  };
  trigger.onclick = e => {
    const hover = e.detail && !mobile.matches && matchMedia('(hover:hover)').matches;
    expand(hover || trigger.getAttribute('aria-expanded') === 'false' ? group : null);
  };
}
document.addEventListener('focusin', e => {
  if (!nav.contains(e.target) && e.target !== menu) show(false);
  else if (e.target.matches('.toggle') && e.target.getAttribute('aria-expanded') === 'false') expand(null);
});
document.addEventListener('click', e => {
  const service = e.target.closest('[data-service]');
  if (service) {
    const dialog = document.getElementById('info'+service.dataset.service);
    const back = service.closest('nav') ? (mobile.matches ? menu : service.closest('.group').querySelector('.toggle')) : service;
    show(false);
    dialog.onclose = () => back.focus({preventScroll:true});
    dialog.showModal();
    dialog.scrollTop = 0;
  } else if (e.target.closest('a') || !e.target.closest('header')) show(false);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  const current = nav.querySelector('[aria-expanded=true]');
  if (current) {expand(null);current.focus()}
  else if (menu.getAttribute('aria-expanded') === 'true') {show(false);menu.focus()}
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.onclick = e => {
    if (e.target === dialog) dialog.close();
    if (e.target.closest('a')) {
      dialog.onclose = null;
      dialog.close();
    }
  };
});

const serviceUrl = new URL(location.href);
const requested = serviceUrl.searchParams.get('servico');
const card = [...document.querySelectorAll('.service[data-service]')].find(item =>
  requested && document.querySelector('#info'+item.dataset.service+' [data-topic]')?.dataset.topic === requested);
if (card) {
  history.replaceState(null, '', location.pathname + '#solucoes');
  card.click();
}
