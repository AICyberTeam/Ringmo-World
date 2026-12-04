/* Buildless RingMoWorld showcase. Media load on interaction or when visible. */
(() => {
'use strict';
const content = window.RINGMO_CONTENT;
if (!content) return;
const $ = q => document.querySelector(q);
const all = q => Array.from(document.querySelectorAll(q));
let lang = 'en';
try { const saved = localStorage.getItem('ringmo-world-language-v2'); if (saved === 'en' || saved === 'zh') lang = saved; } catch (_) {}
const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
if (requestedLanguage === 'en' || requestedLanguage === 'zh') lang = requestedLanguage;
let currentCase = 2;
const textFor = value => value && typeof value === 'object' ? (value[lang] ?? value.en ?? '') : (value ?? '');
const t = key => textFor(key.split('.').reduce((obj, part) => obj?.[part], content));
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
function renderPapers() {
  const parent = $('#paper-list');
  parent.replaceChildren();
  for (const paper of content.papers.items) {
    const article = el('article', 'paper-item'); article.id = paper.id;
    const top = el('div', 'paper-top');
    top.append(el('h3', '', paper.name), el('span', 'paper-status', textFor(paper.status)));
    article.append(top, el('p', 'paper-title', paper.title), el('p', 'paper-topic', textFor(paper.topic)));
    const actions = el('div', 'paper-actions');
    if (paper.url) {
      const link = el('a', 'paper-link', t('ui.paperLink') + ' ↗');
      link.href = paper.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', paper.name + ' · ' + t('ui.paperLink'));
      actions.append(link);
    } else if (paper.publicationPending) {
      actions.append(el('p', 'paper-pending', t('ui.publicationPending')));
    }
    article.append(actions); parent.append(article);
  }
}
function setCase(index) {
  currentCase = index;
  const offset = index * 5;
  $('#comparison-output').src = 'static/images/image' + (offset + 5) + '.png';
  $('#comparison-input').src = 'static/images/image' + (offset + 2) + '.png';
  $('#ground-truth-image').src = 'static/images/image' + (offset + 1) + '.png';
  $('#comparison-output').alt = 'RingMoWorld · ' + t('ui.case' + index);
  $('#comparison-input').alt = t('ui.input') + ' · ' + t('ui.case' + index);
  $('#ground-truth-image').alt = t('ui.groundTruth') + ' · ' + t('ui.case' + index);
  $('#case-panel').setAttribute('aria-labelledby', 'case-tab-' + index);
  all('[data-case]').forEach(button => {
    const selected = Number(button.dataset.case) === index;
    button.setAttribute('aria-selected', String(selected)); button.tabIndex = selected ? 0 : -1;
  });
  const grid = $('#baseline-grid'); grid.replaceChildren();
  [t('ui.groundTruth'), t('ui.input'), 'AlphaEarth', 'OlmoEarth', 'RingMoWorld'].forEach((label, i) => {
    const figure = el('figure'), image = el('img');
    image.src = 'static/images/image' + (offset + i + 1) + '.png';
    image.alt = label + ' · ' + t('ui.case' + index);
    image.width = 211; image.height = 211; image.loading = 'lazy'; image.decoding = 'async';
    figure.append(image, el('figcaption', '', label)); grid.append(figure);
  });
}
const videos = [
  {id: 'overview-video', key: 'overviewVideo', label: 'overviewLabel', error: 'overview-error'},
  {id: 'hefei-video', key: 'hefeiVideo', label: 'hefeiLabel', error: 'hefei-error'}
];
function updateVideos() {
  videos.forEach(config => {
    const video = $('#' + config.id);
    const url = textFor(content.media[config.key]);
    if (video.dataset.source !== url) {
      video.pause();
      if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
      video.dataset.source = url; video.controls = false;
      $('[data-play="' + config.id + '"]').hidden = false;
      $('#' + config.error).hidden = true;
    }
    video.setAttribute('aria-label', t('ui.' + config.label));
  });
  $('#hefei-video-link').href = textFor(content.media.hefeiVideo);
}
videos.forEach(config => {
  const video = $('#' + config.id), start = $('[data-play="' + config.id + '"]');
  start.addEventListener('click', async () => {
    const url = video.dataset.source;
    if (video.getAttribute('src') !== url) { video.src = url; video.load(); }
    video.controls = true; start.hidden = true; $('#' + config.error).hidden = true;
    try { await video.play(); } catch (error) {
      if (error.name !== 'AbortError' && video.dataset.source === url) {
        start.hidden = false; $('#' + config.error).hidden = false;
      }
    }
  });
  video.addEventListener('play', () => {
    start.hidden = true;
    videos.forEach(other => { if (other.id !== config.id) $('#' + other.id).pause(); });
  });
  video.addEventListener('error', () => {
    if (video.hasAttribute('src')) { start.hidden = false; $('#' + config.error).hidden = false; }
  });
});
const scene = $('#synthesis-figure'), sceneButton = $('#toggle-scene');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let sceneVisible = false, scenePaused = reducedMotion.matches, scenePlaying = false;
function updateScene() {
  scenePlaying = sceneVisible && !scenePaused && !document.hidden;
  const src = scenePlaying ? content.media.sceneAnimation : content.media.scenePoster;
  if (scene.getAttribute('src') !== src) scene.src = src;
  sceneButton.textContent = t(scenePlaying ? 'ui.pauseAnimation' : 'ui.playAnimation');
  sceneButton.setAttribute('aria-pressed', String(scenePlaying));
}
sceneButton.addEventListener('click', () => { scenePaused = !scenePaused; updateScene(); });
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    sceneVisible = entries.some(entry => entry.isIntersecting); updateScene();
  }, {threshold: 0.05});
  observer.observe(scene);
} else { sceneVisible = true; }
document.addEventListener('visibilitychange', updateScene);
reducedMotion.addEventListener('change', event => { if (event.matches) scenePaused = true; updateScene(); });
function setLanguage(next) {
  lang = next; document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  try { localStorage.setItem('ringmo-world-language-v2', lang); } catch (_) {}
  all('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  all('[data-label]').forEach(node => node.setAttribute('aria-label', t(node.dataset.label)));
  all('[data-alt]').forEach(node => { node.alt = t(node.dataset.alt); });
  all('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  all('[data-zoom-target]').forEach(button => button.setAttribute('aria-label', t('ui.enlarge')));
  $('.language-switch').setAttribute('aria-label', t('ui.language'));
  $('.close-dialog').setAttribute('aria-label', t('ui.close'));
  renderPapers(); setCase(currentCase); updateVideos(); updateScene();
  window.renderTemporalFigures?.(lang);
  document.title = lang === 'zh' ? 'RingMoWorld · 时空世界模型' : 'RingMoWorld';
}
all('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
all('[data-case]').forEach(button => button.addEventListener('click', () => setCase(Number(button.dataset.case))));
$('#reveal').addEventListener('input', event => $('#comparison').style.setProperty('--split', event.target.value + '%'));
all('[data-temporal]').forEach(button => button.addEventListener('click', () => {
  all('[data-temporal]').forEach(tab => {
    const active = tab === button; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
    $('#temporal-' + tab.dataset.temporal).hidden = !active;
  });
}));
all('[role=tablist]').forEach(list => list.addEventListener('keydown', event => {
  const tabs = Array.from(list.querySelectorAll('[role=tab]'));
  const current = tabs.indexOf(document.activeElement); if (current < 0) return;
  let next;
  if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
  if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = tabs.length - 1;
  if (next !== undefined) { event.preventDefault(); tabs[next].focus(); tabs[next].click(); }
}));
const dialog = $('#image-dialog'); let lastFocus = null;
all('[data-zoom-target]').forEach(button => button.addEventListener('click', () => {
  const source = document.getElementById(button.dataset.zoomTarget), target = dialog.querySelector('img');
  target.src = source.src; target.alt = source.alt; lastFocus = button; dialog.showModal(); $('.close-dialog').focus();
}));
$('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); }
});
dialog.addEventListener('close', () => lastFocus?.focus());
all('[role=tab][aria-selected=false]').forEach(button => { button.tabIndex = -1; });
setLanguage(lang);
})();
