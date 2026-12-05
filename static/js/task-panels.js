/* Keep each capability group compact while preserving task deep links. */
(() => {
  'use strict';
  const groups = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  for (const section of document.querySelectorAll('[data-task-group]')) {
    const list = section.querySelector('.task-tabs');
    const tabs = Array.from(list.querySelectorAll('[role=tab]'));
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    let selected = 0;
    const keepSelectedVisible = () => {
      if (!list.clientWidth) return;
      const active = tabs[selected].getBoundingClientRect(), bounds = list.getBoundingClientRect();
      if (active.left < bounds.left) list.scrollLeft -= bounds.left - active.left;
      else if (active.right > bounds.right) list.scrollLeft += active.right - bounds.right;
    };
    const select = index => {
      selected = index;
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      keepSelectedVisible();
    };
    tabs.forEach((tab, index) => tab.addEventListener('click', event => {
      event.preventDefault();
      select(index);
      // Keep the control in view; the URL still opens the same task when shared.
      history.replaceState(null, '', tab.getAttribute('href'));
    }));
    list.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      const next = event.key === 'ArrowRight' ? (current + 1) % tabs.length
        : event.key === 'ArrowLeft' ? (current - 1 + tabs.length) % tabs.length
        : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : undefined;
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus({preventScroll: true});
      tabs[next].click();
    });
    select(0);
    if (window.ResizeObserver) {
      const resize = new ResizeObserver(keepSelectedVisible);
      [list, ...tabs].forEach(node => resize.observe(node));
    }
    groups.push({panels, select});
  }
  function reveal(hash, scroll) {
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (!target) return;
    const panels = [];
    for (let panel = target.closest('.task-panel'); panel; panel = panel.parentElement?.closest('.task-panel')) panels.unshift(panel);
    if (!panels.length) return;
    for (const panel of panels) {
      for (const group of groups) {
        const index = group.panels.indexOf(panel);
        if (index >= 0) group.select(index);
      }
    }
    if (scroll) window.requestAnimationFrame(() => {
      target.scrollIntoView({block: 'start', behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    });
  }
  // Expand a hidden task before the browser follows an in-page link to it.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && !link.closest('.task-tabs')) reveal(link.getAttribute('href'), false);
  }, true);
  window.addEventListener('hashchange', () => reveal(window.location.hash, true));
  reveal(window.location.hash, true);
})();
