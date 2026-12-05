/* Curated experimental images. All image files retain their source pixels. */
(() => {
  'use strict';
  const data = window.RINGMO_CASES;
  if (!data) return;
  let language = 'en';
  const types = ['spatial', 'seasonal', 'superresolution'];
  const state = {spatial: 0, seasonal: 0, superresolution: 0, scale: '4', views: {}, splits: {}};
  const cleanups = new Map();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const copy = {
    en: {
      examples: 'Examples', case: 'Case', input: 'Input', output: 'Generated', truth: 'Ground truth',
      enlarge: 'Enlarge image', scale: 'Upscaling factor', masked: 'Masked input', completed: 'Completed image',
      maskedArea: 'masked', composite: 'The completed image uses generated content inside the mask and retains the observed image outside it.',
      raw: 'View model output', generated: 'Generated image', observed: 'Observed image',
      inputEnlarged: 'Input enlarged for display', metrics: 'Case metrics', source: 'View source comparison',
      metricsNote: 'Values supplied with this example; PSNR-Y / SSIM-Y are measured on luminance.',
      spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter',
      smooth_cloud: 'Cloud mask', rectangle_polygon: 'Block mask', stripe_scanline: 'Stripe mask', irregular_brush: 'Brush mask',
      spatial: 'Image Completion', seasonal: 'Cross-season Generation', superresolution: 'Super-resolution',
      previous: 'Previous case', next: 'Next case', navigation: 'Browse cases', carousel: 'carousel',
      view: 'Comparison view', compare: 'Slide to compare', sideBySide: 'Side by side',
      divider: 'Drag the divider to compare input and generated output',
      swipe: 'Swipe to browse cases.', swipeCompare: 'Swipe beside the comparison to browse cases; drag the divider to compare.',
      showInput: 'Enlarge input', showOutput: 'Enlarge output'
    },
    zh: {
      examples: '案例', case: '案例', input: '输入', output: '生成结果', truth: '真实观测（GT）',
      enlarge: '放大图像', scale: '放大倍率', masked: '遮挡输入', completed: '补全合成结果',
      maskedArea: '遮挡', composite: '补全合成结果在遮挡区域使用生成内容，区域外保留原有观测。',
      raw: '查看模型原始输出', generated: '生成结果', observed: '真实观测',
      inputEnlarged: '输入已放大显示', metrics: '单案例指标', source: '查看原始对比图',
      metricsNote: '数值来自本案例随附结果；PSNR-Y / SSIM-Y 在亮度通道上评估。',
      spring: '春', summer: '夏', autumn: '秋', winter: '冬',
      smooth_cloud: '云状遮挡', rectangle_polygon: '块状遮挡', stripe_scanline: '条带遮挡', irregular_brush: '刷状遮挡',
      spatial: '影像补全', seasonal: '跨季节生成', superresolution: '超分辨率',
      previous: '上一个案例', next: '下一个案例', navigation: '浏览案例', carousel: '轮播',
      view: '对比方式', compare: '滑动对比', sideBySide: '并排查看',
      divider: '拖动分界线，对比输入与生成结果',
      swipe: '左右滑动浏览案例。', swipeCompare: '在对比图旁左右滑动浏览案例，拖动分界线对比结果。',
      showInput: '放大输入', showOutput: '放大结果'
    }
  };
  const t = key => copy[language][key] || key;
  const node = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const dimensions = size => `${size} × ${size}`;
  const seasonLabel = item => `${t(item.from)} → ${t(item.to)}`;
  const caseLabel = (type, item, index) => type === 'seasonal' ? seasonLabel(item) : `${t('case')} ${index + 1}`;
  function imageDetails(type, role, item, imageData) {
    if (type === 'seasonal') return t(role === 'input' ? item.from : item.to);
    if (type === 'spatial') return role === 'input' ? t('masked') : role === 'output' ? t('completed') : dimensions(512);
    return dimensions(role === 'input' ? imageData.inputSize : 512);
  }
  function image(type, role, item, imageData, index) {
    const result = node('img'); result.id = `case-${type}-${index}-${role}`;
    result.src = imageData[role];
    result.width = type === 'seasonal' ? 256 : (role === 'input' && type === 'superresolution' ? imageData.inputSize : 512);
    result.height = result.width; result.loading = 'lazy'; result.decoding = 'async'; result.draggable = false;
    result.alt = `${t(role)} · ${imageDetails(type, role, item, imageData)} · ${item.id}`;
    return result;
  }
  function zoomButton(source, label, className = 'zoom-button') {
    const button = node('button', className, label); button.type = 'button';
    button.dataset.zoomTarget = source.id;
    button.setAttribute('aria-label', `${t('enlarge')} · ${source.alt}`);
    return button;
  }
  function picture(type, role, item, imageData, index) {
    const figure = node('figure', 'case-image case-image-' + role);
    const caption = node('figcaption', 'case-image-caption');
    caption.append(node('strong', '', t(role)), node('span', '', imageDetails(type, role, item, imageData)));
    const source = image(type, role, item, imageData, index);
    const button = zoomButton(source); button.append(source); figure.append(caption, button);
    if (role === 'input' && type === 'superresolution') figure.append(node('p', 'case-input-note', t('inputEnlarged')));
    return figure;
  }
  function comparison(type, item, imageData, index) {
    const figure = node('figure', 'case-image case-image-comparison');
    const caption = node('figcaption', 'case-image-caption');
    const detail = type === 'seasonal' ? seasonLabel(item) : type === 'spatial'
      ? `${t('masked')} → ${t('completed')}` : `${dimensions(imageData.inputSize)} → ${dimensions(512)}`;
    caption.append(node('strong', '', `${t('input')} ↔ ${t('output')}`), node('span', '', detail));
    const box = node('div', 'comparison case-reveal');
    const output = image(type, 'output', item, imageData, index); output.className = 'comparison-output';
    const input = image(type, 'input', item, imageData, index); input.className = 'comparison-input';
    const handle = node('span', 'comparison-handle'); handle.setAttribute('aria-hidden', 'true');
    handle.append(node('span', '', '↔'));
    const range = node('input', 'case-reveal-range'); range.type = 'range'; range.min = '0'; range.max = '100'; range.step = '1';
    const key = `${type}-${index}`;
    range.value = String(state.splits[key] ?? 50);
    range.setAttribute('aria-label', `${t('divider')} · ${caseLabel(type, item, index)}`);
    const update = () => {
      state.splits[key] = Number(range.value);
      box.style.setProperty('--split', range.value + '%');
      range.setAttribute('aria-valuetext', `${t('input')} ${range.value}% · ${t('output')} ${100 - Number(range.value)}%`);
    };
    range.addEventListener('input', update);
    // Range gestures belong to this comparison, not the surrounding case carousel.
    range.addEventListener('pointerdown', event => event.stopPropagation());
    update();
    box.append(output, input, node('span', 'comparison-label label-left', t('input')),
      node('span', 'comparison-label label-right', t('output')), handle, range);
    const links = node('div', 'case-zoom-links');
    links.append(zoomButton(input, t('showInput'), 'case-zoom-link'), zoomButton(output, t('showOutput'), 'case-zoom-link'));
    figure.append(caption, box, links);
    if (type === 'superresolution') figure.append(node('p', 'case-input-note', t('inputEnlarged')));
    return figure;
  }
  function slide(type, item, index, view) {
    const imageData = type === 'superresolution' ? item.scales[state.scale] : item;
    const panel = node('div', 'case-gallery-panel'); panel.id = `${type}-case-panel-${index}`;
    panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', `${type}-case-tab-${index}`);
    const meta = type === 'spatial' ? `${t(item.mask)} · ${item.coverage} ${t('maskedArea')}` : type === 'seasonal'
      ? seasonLabel(item) : `×${state.scale} · ${dimensions(imageData.inputSize)} → ${dimensions(512)}`;
    const grid = node('div', view === 'compare' ? 'case-comparison-grid' : 'case-image-grid');
    if (view === 'compare') grid.append(comparison(type, item, imageData, index), picture(type, 'truth', item, imageData, index));
    else ['input', 'output', 'truth'].forEach(role => grid.append(picture(type, role, item, imageData, index)));
    panel.append(node('p', 'case-gallery-meta', meta), grid);
    if (type === 'spatial') {
      const note = node('p', 'case-gallery-note', t('composite') + ' ');
      const link = node('a', '', t('raw') + ' ↗'); link.href = item.raw; link.target = '_blank'; link.rel = 'noopener noreferrer';
      note.append(link); panel.append(note);
    }
    if (type === 'superresolution') {
      const metrics = node('div', 'case-metrics'); metrics.setAttribute('aria-label', t('metrics'));
      metrics.append(node('span', '', `PSNR-Y ↑  ${imageData.psnr} dB`), node('span', '', `SSIM-Y ↑  ${imageData.ssim}`));
      const source = node('a', '', t('source') + ' ↗'); source.href = imageData.comparison; source.target = '_blank'; source.rel = 'noopener noreferrer';
      metrics.append(source); panel.append(metrics, node('p', 'case-gallery-note', t('metricsNote')));
    }
    return panel;
  }
  function renderGallery(type, focusId) {
    const host = document.getElementById(type + '-gallery');
    const cases = data[type]?.cases;
    if (!host || !cases?.length) return;
    cleanups.get(type)?.();
    state[type] = Math.min(state[type], cases.length - 1);
    const view = state.views[type] || 'compare';
    host.setAttribute('role', 'region'); host.setAttribute('aria-roledescription', t('carousel'));
    host.setAttribute('aria-label', `${t(type)} · ${t('examples')}`);
    const toolbar = node('div', 'case-gallery-toolbar');
    const tabs = node('div', 'case-gallery-tabs'); tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', `${t(type)} · ${t('examples')}`);
    const tabButtons = cases.map((entry, index) => {
      const button = node('button', 'case-gallery-tab'); button.type = 'button';
      button.id = `${type}-case-tab-${index}`; button.setAttribute('role', 'tab'); button.setAttribute('aria-controls', `${type}-case-panel-${index}`);
      const thumbnail = node('img');
      thumbnail.src = type === 'superresolution' ? entry.scales[state.scale].output : type === 'spatial' ? entry.input : entry.output;
      thumbnail.width = 44; thumbnail.height = 44; thumbnail.alt = ''; thumbnail.loading = 'lazy'; thumbnail.decoding = 'async'; thumbnail.draggable = false;
      button.append(thumbnail, node('span', '', caseLabel(type, entry, index)));
      button.addEventListener('click', () => select(index)); tabs.append(button); return button;
    });
    toolbar.append(tabs);
    const options = node('div', 'case-gallery-options');
    const modes = node('div', 'case-view-switch'); modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', t('view'));
    [['compare', 'compare'], ['side', 'sideBySide']].forEach(([value, label]) => {
      const button = node('button', '', t(label)); button.type = 'button'; button.id = `case-view-${type}-${value}`;
      button.setAttribute('aria-pressed', String(view === value));
      button.addEventListener('click', () => { state.views[type] = value; renderGallery(type, button.id); }); modes.append(button);
    });
    options.append(modes);
    if (type === 'superresolution') {
      const scales = node('div', 'case-scale-switch'); scales.setAttribute('role', 'group'); scales.setAttribute('aria-label', t('scale'));
      ['2', '4'].forEach(scale => {
        const button = node('button', '', '×' + scale); button.type = 'button'; button.id = 'case-scale-' + scale;
        button.setAttribute('aria-pressed', String(state.scale === scale));
        button.addEventListener('click', () => { state.scale = scale; renderGallery(type, button.id); }); scales.append(button);
      });
      options.append(scales);
    }
    toolbar.append(options);
    const viewport = node('div', 'case-gallery-viewport'); viewport.id = `${type}-case-panel`; viewport.tabIndex = 0;
    viewport.setAttribute('role', 'group'); viewport.setAttribute('aria-label', `${t(type)} · ${t('navigation')}`);
    const panels = cases.map((entry, index) => slide(type, entry, index, view)); panels.forEach(panel => viewport.append(panel));
    const controls = node('div', 'case-gallery-controls'); controls.setAttribute('role', 'group'); controls.setAttribute('aria-label', t('navigation'));
    const previous = node('button', 'case-gallery-arrow', '←'); previous.type = 'button'; previous.setAttribute('aria-label', t('previous')); previous.setAttribute('aria-controls', viewport.id);
    const next = node('button', 'case-gallery-arrow', '→'); next.type = 'button'; next.setAttribute('aria-label', t('next')); next.setAttribute('aria-controls', viewport.id);
    const progress = node('p', 'case-gallery-progress'); progress.setAttribute('aria-live', 'polite'); progress.setAttribute('aria-atomic', 'true');
    controls.append(previous, progress, next);
    const hint = node('p', 'case-gallery-hint', t(view === 'compare' ? 'swipeCompare' : 'swipe'));
    let settleTimer = 0, initialFrame = 0, pointer = null, suppressClickUntil = 0, disposed = false;
    const scrollTarget = index => panels[index].offsetLeft - panels[0].offsetLeft;
    function updateActive(index) {
      if (disposed) return;
      if (index !== state[type] && panels[state[type]].contains(document.activeElement)) viewport.focus({preventScroll: true});
      state[type] = index;
      tabButtons.forEach((button, i) => { button.setAttribute('aria-selected', String(i === index)); button.tabIndex = i === index ? 0 : -1; });
      panels.forEach((panel, i) => { panel.inert = i !== index; panel.setAttribute('aria-hidden', String(i !== index)); });
      previous.disabled = index === 0; next.disabled = index === cases.length - 1;
      progress.textContent = `${t('case')} ${index + 1} / ${cases.length}`;
      const buttonBounds = tabButtons[index].getBoundingClientRect(), tabBounds = tabs.getBoundingClientRect();
      if (buttonBounds.left < tabBounds.left) tabs.scrollLeft -= tabBounds.left - buttonBounds.left;
      else if (buttonBounds.right > tabBounds.right) tabs.scrollLeft += buttonBounds.right - tabBounds.right;
    }
    function select(index, focusTab = false) {
      index = Math.max(0, Math.min(cases.length - 1, index));
      updateActive(index);
      viewport.scrollTo({left: scrollTarget(index), behavior: reducedMotion.matches ? 'auto' : 'smooth'});
      if (focusTab) tabButtons[index].focus({preventScroll: true});
    }
    function settle() {
      if (disposed) return;
      window.clearTimeout(settleTimer);
      const index = panels.reduce((best, _, i) => Math.abs(scrollTarget(i) - viewport.scrollLeft) < Math.abs(scrollTarget(best) - viewport.scrollLeft) ? i : best, 0);
      updateActive(index);
    }
    previous.addEventListener('click', () => select(state[type] - 1));
    next.addEventListener('click', () => select(state[type] + 1));
    tabs.addEventListener('keydown', event => {
      const current = tabButtons.indexOf(document.activeElement);
      if (current < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.key === 'ArrowRight' ? (current + 1) % cases.length : event.key === 'ArrowLeft' ? (current - 1 + cases.length) % cases.length : event.key === 'Home' ? 0 : event.key === 'End' ? cases.length - 1 : undefined;
      if (target !== undefined) { event.preventDefault(); event.stopPropagation(); select(target, true); }
    });
    viewport.addEventListener('keydown', event => {
      if (event.target.matches('input') || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.key === 'ArrowRight' ? state[type] + 1 : event.key === 'ArrowLeft' ? state[type] - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? cases.length - 1 : undefined;
      if (target !== undefined) { event.preventDefault(); viewport.focus({preventScroll: true}); select(target); }
    });
    viewport.addEventListener('scroll', () => {
      window.clearTimeout(settleTimer); settleTimer = window.setTimeout(settle, 140);
      if (pointer) suppressClickUntil = Date.now() + 400;
    }, {passive: true});
    viewport.addEventListener('scrollend', settle);
    viewport.addEventListener('pointerdown', event => { pointer = {x: event.clientX, y: event.clientY}; }, {passive: true});
    viewport.addEventListener('pointermove', event => {
      if (pointer && Math.abs(event.clientX - pointer.x) > 10 && Math.abs(event.clientX - pointer.x) > Math.abs(event.clientY - pointer.y)) suppressClickUntil = Date.now() + 400;
    }, {passive: true});
    const endPointer = () => { pointer = null; };
    viewport.addEventListener('pointerup', endPointer, {passive: true}); viewport.addEventListener('pointercancel', endPointer, {passive: true});
    // A swipe must not open the image dialog when the finger leaves a zoom button.
    viewport.addEventListener('click', event => {
      if (event.detail !== 0 && Date.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
    }, true);
    host.replaceChildren(toolbar, controls, viewport, hint);
    updateActive(state[type]);
    const align = () => { if (!disposed) viewport.scrollTo({left: scrollTarget(state[type]), behavior: 'auto'}); };
    initialFrame = window.requestAnimationFrame(align);
    const resize = 'ResizeObserver' in window ? new ResizeObserver(align) : null; resize?.observe(viewport);
    cleanups.set(type, () => { disposed = true; window.clearTimeout(settleTimer); window.cancelAnimationFrame(initialFrame); resize?.disconnect(); });
    if (focusId) document.getElementById(focusId)?.focus({preventScroll: true});
  }
  window.renderCaseGalleries = lang => {
    language = lang === 'zh' ? 'zh' : 'en';
    types.forEach(type => renderGallery(type));
  };
})();
