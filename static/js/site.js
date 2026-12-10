/* Buildless RingMo-World showcase. Media load on interaction or when visible. */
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
const textFor = value => value && typeof value === 'object' ? (value[lang] ?? value.en ?? '') : (value ?? '');
const t = key => textFor(key.split('.').reduce((obj, part) => obj?.[part], content));
const describe = (...parts) => parts.join(lang === 'zh' ? '，' : ', ');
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
    const article = el('article', 'paper-item');
    article.id = paper.id;
    const heading = el('h3');
    heading.lang = 'en';
    if (paper.url) {
      const link = el('a', 'paper-name-link', paper.title);
      link.href = paper.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      heading.append(link);
    } else {
      heading.textContent = paper.title;
    }
    const publication = el('div', 'paper-publication');
    const status = el('p', 'paper-status', textFor(paper.status));
    status.lang = 'en';
    publication.append(status);
    if (paper.resourceUrl) {
      const link = el('a', 'paper-resource', textFor(paper.resourceLabel));
      link.href = paper.resourceUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      if (paper.resourceId) link.id = paper.resourceId;
      publication.append(link);
    }
    if (paper.documentationUrl) {
      const note = el('a', 'paper-resource', textFor(paper.documentationLabel));
      note.href = paper.documentationUrl;
      note.target = '_blank';
      note.rel = 'noopener noreferrer';
      publication.append(lang === 'zh' ? '（' : ' (', note, lang === 'zh' ? '）' : ')');
    }
    article.append(heading, publication);
    parent.append(article);
  }
}
function renderCrossmodal() {
  const panel = $('#crossmodal-panel');
  const memory = renderCrossmodal.memory ||= {sar: {selected: 0, splits: {}}, nir: {selected: 0, splits: {}}};
  const labels = lang === 'zh' ? {
    generated: '生成结果', truth: '实测影像', compare: '滑动对比',
    previous: '上一个案例', next: '下一个案例', browse: '浏览案例',
    inputZoom: '放大输入', outputZoom: '放大结果',
    divider: '拖动分界线，对比输入与生成结果'
  } : {
    generated: 'Generated', truth: 'Ground truth', compare: 'Slide to compare',
    previous: 'Previous case', next: 'Next case', browse: 'Browse cases',
    inputZoom: 'Enlarge input', outputZoom: 'Enlarge output',
    divider: 'Drag the divider to compare input and generated output'
  };
  const groups = [];
  for (const modality of ['sar', 'nir']) {
    const state = memory[modality];
    const scenes = modality === 'sar' ? ['marina', 'village'] : ['river', 'farmland'];
    const group = el('div', 'crossmodal-group'); group.id = `crossmodal-group-${modality}`;
    const title = el('h4', '', t('crossmodal.' + modality)); title.id = 'crossmodal-title-' + modality;
    group.setAttribute('role', 'group'); group.setAttribute('aria-labelledby', title.id);
    const controls = el('div', 'crossmodal-controls'); controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', describe(t('crossmodal.' + modality), labels.browse)); controls.tabIndex = 0;
    const previous = el('button', 'crossmodal-arrow', '←'); previous.type = 'button'; previous.setAttribute('aria-label', labels.previous);
    const next = el('button', 'crossmodal-arrow', '→'); next.type = 'button'; next.setAttribute('aria-label', labels.next);
    const progress = el('p', 'crossmodal-progress'); progress.setAttribute('aria-live', 'polite'); progress.setAttribute('aria-atomic', 'true');
    const stage = el('div', 'crossmodal-case'); stage.id = `crossmodal-case-${modality}`;
    previous.setAttribute('aria-controls', stage.id); next.setAttribute('aria-controls', stage.id);
    controls.append(previous, progress, next); group.append(title, controls, stage); groups.push(group);
    const renderScene = () => {
      const name = scenes[state.selected], sceneLabel = t('crossmodal.' + name);
      const inputLabel = `${modality.toUpperCase()} ${t('ui.input')}`;
      const count = `${state.selected + 1}/${scenes.length}`;
      progress.textContent = lang === 'zh' ? `${sceneLabel}（${count}）` : `${sceneLabel} (${count})`;
      previous.disabled = state.selected === 0; next.disabled = state.selected === scenes.length - 1;
      const layout = el('div', 'crossmodal-case-layout');
      const media = [];
      const fitNativeSize = () => {
        const sizes = media.map(image => image.naturalWidth).filter(size => size > 0);
        if (sizes.length) layout.style.setProperty('--crossmodal-native-size', Math.min(...sizes) + 'px');
        media.forEach(image => { if (image.naturalWidth) { image.width = image.naturalWidth; image.height = image.naturalHeight; } });
      };
      const makeImage = type => {
        const image = el('img'); image.id = `crossmodal-${modality}-${name}-${type}`;
        image.src = `static/images/cases/crossmodal/crossmodal-${modality}-${name}-${type}.png`;
        image.alt = describe(sceneLabel, type === 'input' ? t('crossmodal.' + modality + 'Input') : labels[type]);
        image.loading = 'lazy'; image.decoding = 'async'; image.draggable = false;
        image.addEventListener('load', fitNativeSize, {once: true}); media.push(image); return image;
      };
      const makeZoom = (image, text, className) => {
        const button = el('button', className, text); button.type = 'button'; button.dataset.zoomTarget = image.id;
        button.setAttribute('aria-label', describe(t('ui.enlarge'), image.alt)); return button;
      };
      const comparisonFigure = el('figure', 'crossmodal-image');
      const reveal = el('div', 'comparison crossmodal-reveal');
      const generated = makeImage('generated'); generated.className = 'comparison-output';
      const input = makeImage('input'); input.className = 'comparison-input';
      const handle = el('span', 'comparison-handle'); handle.setAttribute('aria-hidden', 'true'); handle.append(el('span', '', '↔'));
      const range = el('input', 'crossmodal-range'); range.type = 'range'; range.id = `crossmodal-${modality}-range`;
      range.min = '0'; range.max = '100'; range.step = '1'; range.value = String(state.splits[name] ?? 50);
      range.setAttribute('aria-label', describe(labels.divider, t('crossmodal.' + modality), sceneLabel));
      const updateSplit = () => {
        state.splits[name] = Number(range.value); reveal.style.setProperty('--split', range.value + '%');
        range.setAttribute('aria-valuetext', describe(`${inputLabel} ${range.value}%`, `${labels.generated} ${100 - Number(range.value)}%`));
      };
      range.addEventListener('input', updateSplit); updateSplit();
      reveal.append(generated, input, el('span', 'comparison-label label-left', inputLabel),
        el('span', 'comparison-label label-right', labels.generated), handle, range);
      const zoomLinks = el('div', 'crossmodal-zoom-links');
      zoomLinks.append(makeZoom(input, '⤢', 'crossmodal-zoom-link'), makeZoom(generated, '⤢', 'crossmodal-zoom-link'));
      comparisonFigure.append(reveal, zoomLinks);
      const truthFigure = el('figure', 'crossmodal-image');
      const truth = makeImage('truth'); const truthZoom = makeZoom(truth, undefined, 'zoom-button'); truthZoom.append(truth); truthFigure.append(truthZoom, el('figcaption', 'crossmodal-caption', labels.truth));
      layout.append(comparisonFigure, truthFigure); stage.replaceChildren(layout); fitNativeSize();
    };
    const select = index => {
      index = Math.max(0, Math.min(scenes.length - 1, index));
      if (index !== state.selected) { state.selected = index; renderScene(); }
    };
    previous.addEventListener('click', () => select(state.selected - 1));
    next.addEventListener('click', () => select(state.selected + 1));
    controls.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.key === 'ArrowRight' ? state.selected + 1 : event.key === 'ArrowLeft' ? state.selected - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? scenes.length - 1 : undefined;
      if (target !== undefined) { event.preventDefault(); controls.focus({preventScroll: true}); select(target); }
    });
    renderScene();
  }
  panel.replaceChildren(...groups);
}

const videos = [
  {id: 'overview-video', key: 'overviewVideo', poster: 'overviewPoster', label: 'overviewLabel', error: 'overview-error', links: []},
  {id: 'hefei-video', key: 'hefeiVideo', poster: 'hefeiPoster', label: 'hefeiLabel', error: 'hefei-error', links: ['hefei-video-link']}
];
let hlsLibrary;
function loadHlsLibrary() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (!hlsLibrary) {
    hlsLibrary = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'static/js/vendor/hls.min.js';
      script.onload = () => resolve(window.Hls);
      script.onerror = () => { hlsLibrary = null; script.remove(); reject(new Error('Video player failed to load')); };
      document.head.append(script);
    });
  }
  return hlsLibrary;
}
function resetVideo(config) {
  config.generation = (config.generation || 0) + 1;
  const video = $('#' + config.id);
  config.cancelLoad?.(); config.cancelLoad = null;
  video.pause(); config.hls?.destroy(); config.hls = null;
  if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load(); }
  delete video.dataset.attachedSource;
}
function showVideoError(config) {
  resetVideo(config);
  $('[data-play="' + config.id + '"]').hidden = false;
  $('#' + config.error).hidden = false;
}
async function attachVideo(config, url, generation) {
  const video = $('#' + config.id);
  if (video.dataset.attachedSource === url) return;
  const aborted = () => new DOMException('Video source changed', 'AbortError');
  if (!url.endsWith('.m3u8') || video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = url; video.dataset.attachedSource = url; video.load(); return;
  }
  const Hls = await loadHlsLibrary();
  if (video.dataset.source !== url || config.generation !== generation) throw aborted();
  if (!Hls?.isSupported()) throw new Error('Streaming playback is unavailable');
  const hls = new Hls({maxBufferLength: 20, backBufferLength: 30});
  config.hls = hls;
  await new Promise((resolve, reject) => {
    config.cancelLoad = () => reject(aborted());
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      config.cancelLoad = null;
      video.dataset.attachedSource = url;
      resolve();
    });
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (!data.fatal || config.hls !== hls || video.dataset.source !== url) return;
      config.cancelLoad = null;
      reject(new Error('Video stream failed to load'));
      showVideoError(config);
    });
    hls.attachMedia(video); hls.loadSource(url);
  });
}
function updateVideos() {
  videos.forEach(config => {
    const video = $('#' + config.id);
    const url = textFor(content.media[config.key]);
    if (video.dataset.source !== url) {
      resetVideo(config);
      video.dataset.source = url; video.controls = false;
      $('[data-play="' + config.id + '"]').hidden = false;
      $('#' + config.error).hidden = true;
    }
    video.poster = textFor(content.media[config.poster]);
    video.setAttribute('aria-label', t('ui.' + config.label));
    config.links.forEach(id => { $('#' + id).href = url; });
  });
}
videos.forEach(config => {
  const video = $('#' + config.id), start = $('[data-play="' + config.id + '"]');
  start.addEventListener('click', async () => {
    const url = video.dataset.source, generation = config.generation;
    start.hidden = true; video.controls = true; $('#' + config.error).hidden = true;
    try {
      await attachVideo(config, url, generation);
      if (video.dataset.source !== url || config.generation !== generation) return;
      await video.play();
    } catch (error) {
      if (error.name !== 'AbortError' && video.dataset.source === url && config.generation === generation) showVideoError(config);
    }
  });
  video.addEventListener('play', () => {
    start.hidden = true;
    videos.forEach(other => { if (other.id !== config.id) $('#' + other.id).pause(); });
  });
  video.addEventListener('error', () => {
    if (video.hasAttribute('src') && !config.hls) showVideoError(config);
  });
});
all('[data-retry]').forEach(button => button.addEventListener('click', () => {
  $('[data-play="' + button.dataset.retry + '"]').click();
}));
const sarGallery = $('#sar-reconstruction');
const sarTargetButtons = all('[data-sar-target]');
const sarAngleButtons = all('#sar-reconstruction .sar-angles button');
const sarVideo = $('#sar-rotation');
const sarRotationButton = $('#sar-rotate');
const sarRotationLink = $('#sar-rotation-link');
const simulatedAngles = [30, 90, 150, 210, 270, 330];
const sarAngles = { kodiak: [35, 95, 155, 215, 275, 335], boeing737: simulatedAngles, '2s1': simulatedAngles };
let sarTarget = 'kodiak';
let sarAngleIndex = 0;

function renderSarReconstruction() {
  const localize = key => t('sarReconstruction.' + key);
  const targetName = localize(sarTarget);
  const directory = 'static/images/sar-reconstruction/' + sarTarget + '/';
  const angles = sarAngles[sarTarget];
  const angleLabel = angles[sarAngleIndex] + '°';
  const frame = String(angles[sarAngleIndex]).padStart(3, '0');
  const referenceType = sarTarget === 'kodiak' ? 'measured' : 'simulated';

  sarGallery.dataset.target = sarTarget;
  sarTargetButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.sarTarget === sarTarget)));
  sarAngleButtons.forEach((button, index) => {
    button.textContent = angles[index] + '°';
    button.setAttribute('aria-pressed', String(index === sarAngleIndex));
  });

  for (const [id, file, description] of [
    ['geometry', 'geometry.png', localize('geometry')],
    ['field', 'field.png', localize('field')],
    ['reference', frame + '-reference.png', describe(angleLabel, localize(referenceType))],
    ['render', frame + '-render.png', describe(angleLabel, localize('render'))]
  ]) {
    const image = $('#sar-' + id);
    if (image.getAttribute('src') !== directory + file) image.src = directory + file;
    image.alt = describe(targetName, description);
    const zoom = image.closest('button');
    zoom.title = describe(t('ui.enlarge'), image.alt);
    zoom.setAttribute('aria-label', zoom.title);
  }
  $('#sar-reference-label').textContent = localize(referenceType);
  $('#sar-field').closest('button').hidden = !sarVideo.hidden;
  sarVideo.setAttribute('aria-label', describe(targetName, localize('rotation')));
  sarRotationButton.textContent = localize(sarVideo.hidden ? 'play' : 'still');
  sarRotationButton.setAttribute('aria-pressed', String(!sarVideo.hidden));
  sarRotationLink.href = directory + 'rotation.mp4';
}

function selectSarTarget(target) {
  sarTarget = target;
  sarAngleIndex = 0;
  sarVideo.pause();
  sarVideo.hidden = true;
  if (sarVideo.hasAttribute('src')) {
    sarVideo.removeAttribute('src');
    sarVideo.load();
  }
  sarRotationLink.hidden = true;
  renderSarReconstruction();
}
sarTargetButtons.forEach(button => button.addEventListener('click', () => {
  if (sarTarget !== button.dataset.sarTarget) selectSarTarget(button.dataset.sarTarget);
}));
const sarPanel = $('#sar-conditions');
new MutationObserver(() => {
  if (sarPanel.hidden && !sarVideo.paused) sarVideo.pause();
}).observe(sarPanel, {attributes: true, attributeFilter: ['hidden']});
sarAngleButtons.forEach((button, index) => button.addEventListener('click', () => {
  sarAngleIndex = index;
  renderSarReconstruction();
}));
sarRotationButton.addEventListener('click', () => {
  if (sarVideo.hidden) {
    sarVideo.hidden = false;
    sarVideo.src = sarRotationLink.href;
    sarVideo.play().catch(error => {
      if (error.name !== 'AbortError' && !sarVideo.hidden) sarRotationLink.hidden = false;
    });
  } else {
    sarVideo.pause();
    sarVideo.hidden = true;
    sarRotationLink.hidden = true;
  }
  renderSarReconstruction();
});

const localizedCharts = all('img[data-zh-src]').map(image => {
  const link = image.closest('a');
  return {image, link, englishSrc: image.getAttribute('src'), englishHref: link.getAttribute('href')};
});

function setLanguage(next) {
  lang = next; document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  try { localStorage.setItem('ringmo-world-language-v2', lang); } catch (_) {}
  all('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  all('[data-label]').forEach(node => node.setAttribute('aria-label', t(node.dataset.label)));
  all('[data-alt]').forEach(node => { node.alt = t(node.dataset.alt); });
  for (const {image, link, englishSrc, englishHref} of localizedCharts) {
    const src = lang === 'zh' ? image.dataset.zhSrc : englishSrc;
    if (image.getAttribute('src') !== src) image.src = src;
    link.href = lang === 'zh' ? src : englishHref;
  }
  all('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  all('[data-zoom-target]').forEach(button => {
    const source = document.getElementById(button.dataset.zoomTarget);
    const label = source?.alt ? describe(t('ui.enlarge'), source.alt) : t('ui.enlarge');
    button.setAttribute('aria-label', label);
    button.title = label;
  });
  $('.language-switch').setAttribute('aria-label', t('ui.language'));
  $('.close-dialog').setAttribute('aria-label', t('ui.close'));
  renderPapers(); renderCrossmodal(); updateVideos(); renderSarReconstruction();
  window.renderCaseGalleries?.(lang);
  window.renderTemporalFigures?.(lang);
  all('.sar-examples img[data-condition][data-role]').forEach(image => {
    image.alt = describe(image.dataset.condition, t('ui.' + image.dataset.role));
    const button = image.closest('button');
    button.title = describe(t('ui.enlarge'), image.alt);
    button.setAttribute('aria-label', button.title);
  });
  document.title = lang === 'zh' ? '时空世界模型RingMo-World' : 'RingMo-World';
}
all('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
all('.comparison input[type=range]').forEach(slider => {
  slider.addEventListener('input', () => slider.closest('.comparison').style.setProperty('--split', slider.value + '%'));
});
const dialog = $('#image-dialog'); let lastFocus = null;
document.addEventListener('click', event => {
  const button = event.target.closest('[data-zoom-target]');
  if (!button) return;
  const source = document.getElementById(button.dataset.zoomTarget), target = dialog.querySelector('img');
  target.src = source.src; target.alt = source.alt; lastFocus = button; dialog.showModal(); $('.close-dialog').focus();
});
$('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); }
});
dialog.addEventListener('close', () => lastFocus?.focus());
all('[role=tab][aria-selected=false]').forEach(button => { button.tabIndex = -1; });
setLanguage(lang);
})();
