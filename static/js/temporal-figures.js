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
      prediction: 'Future Prediction',
      input: 'Observed input', truth: 'Ground truth',
      timeline: 'Observed sequence t₀–t₃ → Future sequence t₄–t₇',
      history: 'Observed · t₀–t₃', future: 'Predicted · t₄–t₇',
      reference: 'Observed · t₄–t₇', methods: 'Compare methods',
      predictionFrame: (label, time) => label + ', t' + time,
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
      prediction: '未来预测',
      input: '输入观测', truth: '实测影像',
      timeline: '已知观测 t₀–t₃ → 未来序列 t₄–t₇',
      history: '已知观测 · t₀–t₃', future: '预测结果 · t₄–t₇',
      reference: '未来实测 · t₄–t₇', methods: '方法对比',
      predictionFrame: (label, time) => label + '，t' + time,
      short: '短期视频插帧', long: '长期城市扩张',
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
    const xs = [36, 256, 477, 697, 918, 1138, 1359];
    const ys = [26, 246, 467, 687];
    const times = ['t₀', 't₁', 't₂', 't₃', 't₄', 't₅', 't₆', 't₇'];
    const labels = [text.input, text.truth, 'ConvLSTM', 'PhyDNet', 'MIM', 'SimVP', 'RingMoWorld'];
    const scroller = () => {
      const node = element('div', 'tf-scroll');
      node.tabIndex = 0;
      node.setAttribute('role', 'region');
      node.setAttribute('aria-label', text.prediction);
      return node;
    };
    const frame = (column, row) => {
      const time = column === 0 ? row : row + 4;
      const cell = element('figure', 'tf-prediction-frame');
      cell.dataset.time = String(time);
      cell.append(crop(source.prediction, 1596, 959, xs[column], ys[row], 210, 210,
        text.predictionFrame(labels[column], time)));
      cell.append(element('figcaption', 'tf-frame-time', times[time]));
      return cell;
    };

    const timeline = element('p', 'tf-prediction-timeline', text.timeline);
    const mainScroll = scroller();
    const main = element('div', 'tf-prediction-main');
    // The paper protocol uses four observed frames to predict the following four.
    // Transpose the original columns into sequences; preserve each 210 × 210 crop.
    [[0, text.history, 'tf-history'], [6, text.future, 'tf-forecast'], [1, text.reference, 'tf-reference']]
      .forEach(([column, description, className]) => {
        const sequence = element('figure', 'tf-prediction-sequence ' + className);
        const heading = element('figcaption', 'tf-prediction-label');
        heading.append(element('strong', '', labels[column]), element('span', '', description));
        const frames = element('div', 'tf-prediction-frames');
        ys.forEach((_, row) => frames.append(frame(column, row)));
        sequence.append(heading, frames);
        main.append(sequence);
      });
    mainScroll.append(main);

    const details = element('details', 'tf-prediction-details');
    details.append(element('summary', '', text.methods));
    const fullScroll = scroller();
    const grid = element('div', 'tf-prediction-grid');
    labels.forEach((label, column) => {
      const figure = element('figure', 'tf-prediction-column' + (column === 6 ? ' tf-forecast' : ''));
      figure.append(element('figcaption', 'tf-method-name', label));
      ys.forEach((_, row) => figure.append(frame(column, row)));
      grid.append(figure);
    });
    fullScroll.append(grid);
    details.append(fullScroll, element('p', 'tf-scroll-hint', text.scroll));
    root.replaceChildren(timeline, mainScroll, element('p', 'tf-scroll-hint tf-main-hint', text.scroll), details);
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
    scroller.setAttribute('aria-label', lang === 'zh' ? '时序插帧动画' : 'Temporal Interpolation animation');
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
