/* Research pixels are cropped without alteration; all labels are live bilingual text. */
(() => {
  'use strict';
  const ROOT = 'static/images/';
  const source = {
    prediction: ROOT + 'prediction-comparison-en.png',
    // Lossless copy of APNG frame 14. The original observations and predictions are unchanged.
    completion: ROOT + 'temporal-completion-source-frame.png'
  };
  const COPY = {
    en: {
      prediction: 'Future-frame prediction comparison',
      input: 'Input', truth: 'Ground truth',
      short: 'Short-term video interpolation', long: 'Long-term urban expansion',
      observed: 'Observed imagery', generated: 'RingMoWorld generated', missing: 'Missing observation',
      pending: 'To generate', pause: 'Pause animation', play: 'Play animation',
      initial: 'Observations at t1 and t5; three intermediate frames are missing.',
      filling: t => 'RingMoWorld fills the missing observation at t' + t + '.',
      playback: (t, observed) => 'Continuous playback: t' + t + ' (' + (observed ? 'observed' : 'generated') + ').',
      complete: 'Completed temporal sequence without observation gaps.',
      scroll: 'Scroll horizontally to compare all frames.',
      frame: (column, row) => column + ', frame ' + row,
      cell: (row, t, observed) => row + ', t' + t + ', ' + (observed ? 'observed imagery' : 'generated imagery')
    },
    zh: {
      prediction: '未来帧预测对比',
      input: '输入影像', truth: '实测影像',
      short: '短期视频插值', long: '长期城市扩张',
      observed: '观测影像', generated: 'RingMoWorld 生成', missing: '缺失观测',
      pending: '待生成', pause: '暂停动画', play: '播放动画',
      initial: '已知 t1 和 t5 的观测，中间三个时刻的影像缺失。',
      filling: t => 'RingMoWorld 补全 t' + t + ' 时刻的观测。',
      playback: (t, observed) => '连续播放：t' + t + '（' + (observed ? '观测' : '生成') + '）。',
      complete: '缺失时刻已补全，形成连续时间序列。',
      scroll: '横向滑动，查看全部时刻和方法。',
      frame: (column, row) => column + '，第 ' + row + ' 帧',
      cell: (row, t, observed) => row + '，t' + t + '，' + (observed ? '观测影像' : '生成影像')
    }
  };
  const durations = [1200, 650, 650, 650, 600, 600, 600, 600, 600, 600, 600, 600, 600, 600, 1500];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lang = 'en', step = reduced.matches ? 14 : 0, paused = reduced.matches;
  let timer = 0, observer = null, inView = false, completion = null, assetsReady = false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function crop(url, fullWidth, fullHeight, x, y, width, height, label) {
    const box = element('div', 'tf-crop');
    box.style.aspectRatio = width + ' / ' + height;
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', label);
    const image = element('img');
    image.src = url;
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    image.loading = 'lazy';
    image.decoding = 'async';
    image.draggable = false;
    image.style.width = fullWidth / width * 100 + '%';
    image.style.height = fullHeight / height * 100 + '%';
    image.style.left = -x / width * 100 + '%';
    image.style.top = -y / height * 100 + '%';
    box.append(image);
    return box;
  }

  function renderPrediction(root, text) {
    const scroller = element('div', 'tf-scroll');
    scroller.tabIndex = 0;
    scroller.setAttribute('role', 'region');
    scroller.setAttribute('aria-label', text.prediction);
    const grid = element('div', 'tf-prediction-grid');
    const labels = [text.input, text.truth, 'ConvLSTM', 'PhyDNet', 'MIM', 'SimVP', 'RingMoWorld'];
    const xs = [36, 256, 477, 697, 918, 1138, 1359];
    labels.forEach((label, index) => {
      const figure = element('figure', 'tf-prediction-column');
      // Four unmodified 210 × 210 results, preserving their order and gaps.
      figure.append(crop(source.prediction, 1596, 959, xs[index], 26, 210, 871, label));
      figure.append(element('figcaption', '', label));
      grid.append(figure);
    });
    scroller.append(grid);
    const hint = element('p', 'tf-scroll-hint', text.scroll);
    root.replaceChildren(scroller, hint);
  }

  function renderCompletion(root, text) {
    const block = element('div', 'tf-completion');
    const toolbar = element('div', 'tf-toolbar');
    const button = element('button', 'tf-animation-toggle', paused ? text.play : text.pause);
    button.type = 'button';
    button.addEventListener('click', () => {
      paused = !paused;
      button.textContent = paused ? COPY[lang].play : COPY[lang].pause;
      if (!paused && step === 14) step = 0;
      updateAnimation();
      schedule();
    });
    toolbar.append(button);
    const scroller = element('div', 'tf-scroll');
    scroller.tabIndex = 0;
    scroller.setAttribute('role', 'region');
    scroller.setAttribute('aria-label', lang === 'zh' ? '时序补全动画' : 'Temporal completion animation');
    const rows = element('div', 'tf-completion-rows');
    const xs = [40, 220, 399, 577, 752];
    [text.short, text.long].forEach((heading, rowIndex) => {
      const row = element('figure', 'tf-sequence');
      row.append(element('figcaption', 'tf-sequence-title', heading));
      const grid = element('div', 'tf-completion-grid');
      xs.forEach((x, index) => {
        const observed = index === 0 || index === 4;
        const cell = element('div', 'tf-cell ' + (observed ? 'tf-observed' : 'tf-generated'));
        cell.dataset.time = String(index);
        const visual = element('div', 'tf-cell-visual');
        visual.append(crop(source.completion, 962, 600, x, rowIndex ? 308 : 46, 170, 170,
          text.cell(heading, index + 1, observed)));
        if (!observed) visual.append(element('span', 'tf-missing-label', text.pending));
        const time = element('span', 'tf-time', 't' + (index + 1));
        const dot = element('span', 'tf-time-dot');
        dot.setAttribute('aria-hidden', 'true');
        cell.append(visual, time, dot);
        grid.append(cell);
      });
      row.append(grid);
      rows.append(row);
    });
    scroller.append(rows);
    const status = element('p', 'tf-animation-description');
    // The description changes with the visual; do not announce every animation frame.
    const legend = element('div', 'tf-legend');
    [['observed', text.observed], ['generated', text.generated], ['missing', text.missing]].forEach(([kind, label]) => {
      const item = element('span', 'tf-legend-item');
      const marker = element('span', 'tf-legend-marker tf-legend-' + kind);
      marker.setAttribute('aria-hidden', 'true');
      item.append(marker, document.createTextNode(label));
      legend.append(item);
    });
    block.append(toolbar, scroller, status, legend, element('p', 'tf-scroll-hint', text.scroll));
    root.replaceChildren(block);
    completion = block;
    const firstImage = block.querySelector('img');
    assetsReady = firstImage.complete && firstImage.naturalWidth > 0;
    if (!assetsReady) firstImage.addEventListener('load', () => {
      if (completion !== block) return;
      assetsReady = true;
      step = reduced.matches ? 14 : 0;
      updateAnimation();
      schedule();
    }, {once: true});
    updateAnimation();
    if (observer) observer.disconnect();
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        inView = entries.some(entry => entry.isIntersecting);
        if (inView) block.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
        schedule();
      });
      observer.observe(block);
    } else {
      inView = true;
      block.querySelectorAll('img').forEach(image => { image.loading = 'eager'; });
    }
    schedule();
  }

  function updateAnimation() {
    if (!completion) return;
    const text = COPY[lang];
    const active = step >= 4 && step <= 13 ? (step - 4) % 5 : step >= 1 && step <= 3 ? step : -1;
    completion.classList.toggle('tf-highlighting', active >= 0);
    completion.querySelectorAll('.tf-cell').forEach(cell => {
      const time = Number(cell.dataset.time);
      const missing = time > 0 && time < 4 && step < time;
      cell.classList.toggle('is-missing', missing);
      cell.classList.toggle('is-active', time === active);
      const image = cell.querySelector('.tf-crop');
      image.setAttribute('aria-hidden', missing ? 'true' : 'false');
    });
    let description = text.complete;
    if (step === 0) description = text.initial;
    else if (step <= 3) description = text.filling(step + 1);
    else if (step <= 13) description = text.playback(active + 1, active === 0 || active === 4);
    completion.querySelector('.tf-animation-description').textContent = description;
  }

  function schedule() {
    window.clearTimeout(timer);
    if (!completion || !assetsReady || paused || !inView || document.hidden) return;
    timer = window.setTimeout(() => {
      step = (step + 1) % durations.length;
      updateAnimation();
      schedule();
    }, durations[step]);
  }

  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', event => {
    if (event.matches) {
      paused = true;
      step = 14;
      updateAnimation();
      if (completion) completion.querySelector('.tf-animation-toggle').textContent = COPY[lang].play;
      schedule();
    }
  });

  window.renderTemporalFigures = function (language) {
    lang = language === 'zh' ? 'zh' : 'en';
    const text = COPY[lang];
    const prediction = document.getElementById('temporal-prediction-content');
    const completionRoot = document.getElementById('temporal-completion-content');
    if (prediction) renderPrediction(prediction, text);
    if (completionRoot) renderCompletion(completionRoot, text);
  };
})();
