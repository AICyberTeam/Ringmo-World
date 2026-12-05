/* Curated experimental images. All image files retain their source pixels. */
(() => {
  'use strict';
  const data = window.RINGMO_CASES;
  if (!data) return;
  let language = 'en';
  const state = {spatial: 0, seasonal: 0, superresolution: 0, scale: '4'};
  const copy = {
    en: {
      examples: 'Examples', case: 'Case', input: 'Input', output: 'RingMoWorld', truth: 'Ground truth',
      enlarge: 'Enlarge image', scale: 'Upscaling factor', masked: 'Masked input', completed: 'Completed image',
      maskedArea: 'masked', composite: 'The completed image uses generated content inside the mask and retains the observed image outside it.',
      raw: 'View model output', generated: 'Generated image', observed: 'Observed image',
      inputEnlarged: 'Input enlarged for display', metrics: 'Case metrics', source: 'View source comparison',
      metricsNote: 'Values supplied with this example; PSNR-Y / SSIM-Y are measured on luminance.',
      spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter',
      smooth_cloud: 'Cloud mask', rectangle_polygon: 'Block mask', stripe_scanline: 'Stripe mask', irregular_brush: 'Brush mask'
    },
    zh: {
      examples: '案例', case: '案例', input: '输入', output: 'RingMoWorld', truth: '真实观测（GT）',
      enlarge: '放大图像', scale: '放大倍率', masked: '遮挡输入', completed: '补全合成结果',
      maskedArea: '遮挡', composite: '补全合成结果在遮挡区域使用生成内容，区域外保留原有观测。',
      raw: '查看模型原始输出', generated: '生成结果', observed: '真实观测',
      inputEnlarged: '输入已放大显示', metrics: '单案例指标', source: '查看原始对比图',
      metricsNote: '数值来自本案例随附结果；PSNR-Y / SSIM-Y 在亮度通道上评估。',
      spring: '春', summer: '夏', autumn: '秋', winter: '冬',
      smooth_cloud: '云状遮挡', rectangle_polygon: '块状遮挡', stripe_scanline: '条带遮挡', irregular_brush: '刷状遮挡'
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
  function picture(type, role, item, imageData) {
    const figure = node('figure', 'case-image case-image-' + role);
    const caption = node('figcaption', 'case-image-caption');
    const label = role === 'output' ? t('output') : t(role);
    let detail;
    if (type === 'seasonal') detail = t(role === 'input' ? item.from : item.to);
    else if (type === 'spatial') detail = role === 'input' ? t('masked') : role === 'output' ? t('completed') : dimensions(512);
    else detail = dimensions(role === 'input' ? imageData.inputSize : 512);
    caption.append(node('strong', '', label), node('span', '', detail));
    const button = node('button', 'zoom-button'); button.type = 'button';
    const image = node('img'); image.id = `case-${type}-${role}`;
    image.src = imageData[role]; image.width = type === 'seasonal' ? 256 : (role === 'input' && type === 'superresolution' ? imageData.inputSize : 512);
    image.height = image.width; image.loading = 'lazy'; image.decoding = 'async';
    image.alt = `${label} · ${detail} · ${item.id}`;
    button.dataset.zoomTarget = image.id;
    button.setAttribute('aria-label', `${t('enlarge')} · ${image.alt}`);
    button.append(image); figure.append(caption, button);
    if (role === 'input' && type === 'superresolution') figure.append(node('p', 'case-input-note', t('inputEnlarged')));
    return figure;
  }
  function renderGallery(type, focusId) {
    const host = document.getElementById(type + '-gallery');
    const cases = data[type]?.cases;
    if (!host || !cases?.length) return;
    const item = cases[state[type]], imageData = type === 'superresolution' ? item.scales[state.scale] : item;
    const toolbar = node('div', 'case-gallery-toolbar');
    const tabs = node('div', 'case-gallery-tabs'); tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', t('examples'));
    cases.forEach((entry, index) => {
      const button = node('button', 'case-gallery-tab'); button.type = 'button';
      button.id = `${type}-case-tab-${index}`; button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', `${type}-case-panel`);
      button.setAttribute('aria-selected', String(state[type] === index));
      button.tabIndex = state[type] === index ? 0 : -1;
      const thumbnail = node('img');
      thumbnail.src = type === 'superresolution' ? entry.scales[state.scale].output : type === 'spatial' ? entry.input : entry.output;
      thumbnail.width = 44; thumbnail.height = 44; thumbnail.alt = ''; thumbnail.loading = 'lazy'; thumbnail.decoding = 'async';
      button.append(thumbnail, node('span', '', caseLabel(type, entry, index)));
      button.addEventListener('click', () => { state[type] = index; renderGallery(type, button.id); });
      tabs.append(button);
    });
    tabs.addEventListener('keydown', event => {
      const buttons = Array.from(tabs.querySelectorAll('[role=tab]'));
      const current = buttons.indexOf(document.activeElement);
      if (current < 0) return;
      let next;
      if (event.key === 'ArrowRight') next = (current + 1) % buttons.length;
      if (event.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next !== undefined) { event.preventDefault(); state[type] = next; renderGallery(type, `${type}-case-tab-${next}`); }
    });
    toolbar.append(tabs);
    if (type === 'superresolution') {
      const scales = node('div', 'case-scale-switch'); scales.setAttribute('role', 'group'); scales.setAttribute('aria-label', t('scale'));
      ['2', '4'].forEach(scale => {
        const button = node('button', '', '×' + scale); button.type = 'button'; button.id = 'case-scale-' + scale;
        button.setAttribute('aria-pressed', String(state.scale === scale));
        button.addEventListener('click', () => { state.scale = scale; renderGallery(type, button.id); }); scales.append(button);
      });
      toolbar.append(scales);
    }
    const panel = node('div', 'case-gallery-panel'); panel.id = `${type}-case-panel`;
    panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', `${type}-case-tab-${state[type]}`);
    const meta = type === 'spatial' ? `${t(item.mask)} · ${item.coverage} ${t('maskedArea')}` : type === 'seasonal' ? seasonLabel(item) : `×${state.scale} · ${dimensions(imageData.inputSize)} → ${dimensions(512)}`;
    const status = node('p', 'case-gallery-meta', meta); status.setAttribute('aria-live', 'polite');
    const grid = node('div', 'case-image-grid');
    ['input', 'output', 'truth'].forEach(role => grid.append(picture(type, role, item, imageData)));
    panel.append(status, grid);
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
    host.replaceChildren(toolbar, panel);
    if (focusId) document.getElementById(focusId)?.focus({preventScroll: true});
  }
  window.renderCaseGalleries = lang => {
    language = lang === 'zh' ? 'zh' : 'en';
    ['spatial', 'seasonal', 'superresolution'].forEach(type => renderGallery(type));
  };
})();
