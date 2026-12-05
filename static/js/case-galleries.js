/* Curated research cases with a compact carousel and optional detail disclosures. */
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
      enlarge: 'Enlarge image', scale: 'Upscaling factor', masked: 'Masked input', completed: 'Completed composite',
      maskedArea: 'masked', composite: 'Generated pixels fill the masked region; observed pixels are retained elsewhere.',
      raw: 'Model output', inputEnlarged: 'Input (enlarged)', metrics: 'Current case', source: 'Source comparison',
      metricsNote: 'PSNR-Y and SSIM-Y are the supplied luminance-channel values for this case.',
      spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter',
      smooth_cloud: 'Cloud mask', rectangle_polygon: 'Block mask', stripe_scanline: 'Stripe mask', irregular_brush: 'Brush mask',
      spatial: 'Spatial Completion', seasonal: 'Cross-season Generation', superresolution: 'Super-resolution',
      previous: 'Previous case', next: 'Next case', navigation: 'Browse cases', carousel: 'carousel',
      compare: 'Slider', sideBySide: 'Side by side', details: 'Case details',
      divider: 'Drag the divider to compare input and generated output',
      showInput: 'Enlarge input', showOutput: 'Enlarge output'
    },
    zh: {
      examples: '案例', case: '案例', input: '输入', output: '生成结果', truth: '实测影像',
      enlarge: '放大图像', scale: '放大倍率', masked: '遮挡输入', completed: '合成补全',
      maskedArea: '遮挡', composite: '遮挡区使用生成结果，其余区域保留实测像素。',
      raw: '模型原始输出', inputEnlarged: '输入（放大显示）', metrics: '当前案例', source: '原始对比图',
      metricsNote: 'PSNR-Y、SSIM-Y 为此案例随附的亮度通道指标。',
      spring: '春', summer: '夏', autumn: '秋', winter: '冬',
      smooth_cloud: '云状遮挡', rectangle_polygon: '块状遮挡', stripe_scanline: '条带遮挡', irregular_brush: '刷状遮挡',
      spatial: '空间补全', seasonal: '跨季节生成', superresolution: '超分辨率',
      previous: '上一个案例', next: '下一个案例', navigation: '浏览案例', carousel: '轮播',
      compare: '滑动', sideBySide: '并排', details: '案例信息',
      divider: '拖动分界线，对比输入与生成结果',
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
  const caseLabel = (type, item, index) => type === 'seasonal' ? seasonLabel(item)
    : type === 'spatial' ? t(item.mask) : `${t('case')} ${index + 1}`;
  const roleLabel = (type, role) => role === 'output' && type === 'spatial' ? t('completed')
    : role === 'input' && type === 'superresolution' ? t('inputEnlarged') : t(role);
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
    button.title = `${t('enlarge')} · ${source.alt}`;
    return button;
  }
  function picture(type, role, item, imageData, index) {
    const figure = node('figure', 'case-image case-image-' + role);
    const source = image(type, role, item, imageData, index);
    const button = zoomButton(source); button.append(source);
    figure.append(button, node('figcaption', 'case-image-caption', roleLabel(type, role)));
    return figure;
  }
  function comparison(type, item, imageData, index) {
    const figure = node('figure', 'case-image case-image-comparison');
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
    range.addEventListener('pointerdown', event => event.stopPropagation());
    update();
    box.append(output, input, node('span', 'comparison-label label-left', roleLabel(type, 'input')),
      node('span', 'comparison-label label-right', roleLabel(type, 'output')), handle, range);
    const zooms = node('div', 'case-zoom-links');
    for (const [source, label] of [[input, 'showInput'], [output, 'showOutput']]) {
      const button = zoomButton(source, '⤢', 'case-zoom-link'); button.title = t(label); zooms.append(button);
    }
    figure.append(box, zooms);
    return figure;
  }
  function slide(type, item, index, view) {
    const imageData = type === 'superresolution' ? item.scales[state.scale] : item;
    const panel = node('div', 'case-gallery-panel'); panel.id = `${type}-case-panel-${index}`;
    panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', caseLabel(type, item, index));
    const grid = node('div', view === 'compare' ? 'case-comparison-grid' : 'case-image-grid');
    if (view === 'compare') grid.append(comparison(type, item, imageData, index), picture(type, 'truth', item, imageData, index));
    else ['input', 'output', 'truth'].forEach(role => grid.append(picture(type, role, item, imageData, index)));
    panel.append(grid);
    if (type === 'spatial') {
      const details = node('details', 'case-details');
      const body = node('div', 'case-details-body');
      body.append(node('p', '', `${t(item.mask)} · ${item.coverage} ${t('maskedArea')}`), node('p', '', t('composite')));
      const link = node('a', '', t('raw') + ' ↗'); link.href = item.raw; link.target = '_blank'; link.rel = 'noopener noreferrer';
      body.append(link); details.append(node('summary', '', t('details')), body); panel.append(details);
    }
    return panel;
  }
  function updateCaseMetrics(item, index) {
    const body = document.querySelector('#superresolution > .task-metrics > .task-metrics-body');
    if (!body) return;
    let current = body.querySelector('.current-case-metrics');
    if (!current) { current = node('div', 'current-case-metrics'); body.prepend(current); }
    const metrics = item.scales[state.scale];
    const heading = node('h4', '', `${t('metrics')} ${index + 1} · ×${state.scale}`);
    const sizes = node('p', '', `${dimensions(metrics.inputSize)} → ${dimensions(512)}`);
    const values = node('p', '', `PSNR-Y ${metrics.psnr} dB · SSIM-Y ${metrics.ssim}`);
    const source = node('a', '', t('source') + ' ↗'); source.href = metrics.comparison; source.target = '_blank'; source.rel = 'noopener noreferrer';
    current.replaceChildren(heading, sizes, values, node('p', '', t('metricsNote')), source);
  }
  function renderGallery(type, focusId) {
    const host = document.getElementById(type + '-gallery'), cases = data[type]?.cases;
    if (!host || !cases?.length) return;
    cleanups.get(type)?.(); state[type] = Math.min(state[type], cases.length - 1);
    const view = state.views[type] || 'compare';
    host.setAttribute('role', 'region'); host.setAttribute('aria-roledescription', t('carousel'));
    host.setAttribute('aria-label', `${t(type)} · ${t('examples')}`);
    const viewport = node('div', 'case-gallery-viewport'); viewport.id = `${type}-case-panel`; viewport.tabIndex = 0;
    viewport.setAttribute('role', 'group'); viewport.setAttribute('aria-label', `${t(type)} · ${t('navigation')}`);
    const panels = cases.map((entry, index) => slide(type, entry, index, view)); panels.forEach(panel => viewport.append(panel));
    const controls = node('div', 'case-gallery-controls'); controls.setAttribute('role', 'group'); controls.setAttribute('aria-label', t('navigation'));
    const previous = node('button', 'case-gallery-arrow', '←'); previous.type = 'button'; previous.setAttribute('aria-label', t('previous')); previous.setAttribute('aria-controls', viewport.id);
    const next = node('button', 'case-gallery-arrow', '→'); next.type = 'button'; next.setAttribute('aria-label', t('next')); next.setAttribute('aria-controls', viewport.id);
    const progress = node('p', 'case-gallery-progress'); progress.setAttribute('aria-live', 'polite'); progress.setAttribute('aria-atomic', 'true');
    controls.append(previous, progress, next);
    if (type === 'superresolution') {
      const scales = node('div', 'case-scale-switch'); scales.setAttribute('role', 'group'); scales.setAttribute('aria-label', t('scale'));
      ['2', '4'].forEach(scale => {
        const button = node('button', '', '×' + scale); button.type = 'button'; button.id = 'case-scale-' + scale;
        button.setAttribute('aria-pressed', String(state.scale === scale));
        button.addEventListener('click', () => { state.scale = scale; renderGallery(type, button.id); }); scales.append(button);
      });
      controls.append(scales);
    }
    const mode = node('button', 'case-view-toggle', t(view === 'compare' ? 'sideBySide' : 'compare'));
    mode.type = 'button'; mode.id = `case-view-${type}`;
    mode.addEventListener('click', () => { state.views[type] = view === 'compare' ? 'side' : 'compare'; renderGallery(type, mode.id); });
    controls.append(mode);
    let settleTimer = 0, initialFrame = 0, pointer = null, suppressClickUntil = 0, disposed = false;
    const scrollTarget = index => panels[index].offsetLeft - panels[0].offsetLeft;
    function updateActive(index) {
      if (disposed) return;
      if (index !== state[type] && panels[state[type]].contains(document.activeElement)) viewport.focus({preventScroll: true});
      state[type] = index;
      panels.forEach((panel, i) => { panel.inert = i !== index; panel.setAttribute('aria-hidden', String(i !== index)); });
      previous.disabled = index === 0; next.disabled = index === cases.length - 1;
      progress.textContent = `${caseLabel(type, cases[index], index)} · ${index + 1} / ${cases.length}`;
      if (type === 'superresolution') updateCaseMetrics(cases[index], index);
    }
    function select(index) {
      index = Math.max(0, Math.min(cases.length - 1, index)); updateActive(index);
      viewport.scrollTo({left: scrollTarget(index), behavior: reducedMotion.matches ? 'auto' : 'smooth'});
    }
    function settle() {
      if (disposed || !viewport.clientWidth) return;
      window.clearTimeout(settleTimer);
      const index = panels.reduce((best, _, i) => Math.abs(scrollTarget(i) - viewport.scrollLeft) < Math.abs(scrollTarget(best) - viewport.scrollLeft) ? i : best, 0);
      updateActive(index);
    }
    previous.addEventListener('click', () => select(state[type] - 1));
    next.addEventListener('click', () => select(state[type] + 1));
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
    viewport.addEventListener('click', event => {
      if (event.detail !== 0 && Date.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
    }, true);
    host.replaceChildren(controls, viewport); updateActive(state[type]);
    const align = () => { if (!disposed && viewport.clientWidth) viewport.scrollTo({left: scrollTarget(state[type]), behavior: 'auto'}); };
    initialFrame = window.requestAnimationFrame(align);
    const resize = 'ResizeObserver' in window ? new ResizeObserver(align) : null; resize?.observe(viewport);
    cleanups.set(type, () => { disposed = true; window.clearTimeout(settleTimer); window.cancelAnimationFrame(initialFrame); resize?.disconnect(); });
    if (focusId) document.getElementById(focusId)?.focus({preventScroll: true});
  }
  window.renderCaseGalleries = lang => {
    language = lang === 'zh' ? 'zh' : 'en'; types.forEach(type => renderGallery(type));
  };
})();
