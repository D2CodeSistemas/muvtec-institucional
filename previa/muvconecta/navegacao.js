(() => {
  const header = document.querySelector('.mc-header');
  const links = [...header.querySelectorAll('.mc-links a')];
  const sections = links.map(link => document.querySelector(link.hash));
  let current = -1;
  function highlight() {
    const line = header.offsetHeight + 36;
    let next = -1;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= line) next = index;
    });
    if (next === current) return;
    links[current]?.removeAttribute('aria-current');
    links[next]?.setAttribute('aria-current', 'location');
    current = next;
  }
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('resize', highlight);
  window.addEventListener('pageshow', highlight);
  highlight();
})();
