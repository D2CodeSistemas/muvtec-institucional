(() => {
  const tabs = [...document.querySelectorAll('#segmentos [role="tab"]')];
  function select(active) {
    for (const tab of tabs) {
      const current = tab === active;
      tab.setAttribute('aria-selected', String(current));
      tab.tabIndex = current ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).inert = !current;
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const next = {
        ArrowRight: (i+1) % tabs.length,
        ArrowLeft: (i+tabs.length-1) % tabs.length,
        Home: 0,
        End: tabs.length-1
      }[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
    });
  });
})();
