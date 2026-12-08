/* Export the website's four-input/four-output comparison for GitHub Markdown.
 * Run from the repository root with Node.js and sharp installed:
 *   node scripts/render_prediction_figure.cjs
 * Source crops match static/js/temporal-figures.js. Scientific pixels are
 * embedded at their native 210 x 210 size; only layout and labels are added.
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'static/images/prediction-comparison-en.png'));
const sourceURI = 'data:image/png;base64,' + source.toString('base64');
// The source montage runs from latest to earliest down each column.
const ys = [687, 467, 246, 26];
const xs = [36, 1359, 256];
const timeLabels = ['t₀', 't₁', 't₂', 't₃', 't₄', 't₅', 't₆', 't₇'];
const copy = {
  en: {
    timeline: 'Observed sequence t₀–t₃ → Future sequence t₄–t₇',
    rows: [['Observed input', 'Observed at t₀–t₃'], ['RingMo-World', 'Predicted at t₄–t₇'], ['Ground truth', 'Observed at t₄–t₇']],
  },
  zh: {
    timeline: '已知观测 t₀–t₃ → 未来序列 t₄–t₇',
    rows: [['输入观测', '已知观测 t₀–t₃'], ['RingMo-World', '预测结果 t₄–t₇'], ['实测影像', '未来实测 t₄–t₇']],
  },
};

async function render(language) {
  const text = copy[language];
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="854" viewBox="0 0 1080 854">',
    '<rect width="1080" height="854" fill="white"/>',
    '<style>text{font-family:Arial,"Noto Sans CJK SC",sans-serif;fill:#2e3339}.muted{fill:#626b75}</style>',
    `<text x="540" y="34" text-anchor="middle" font-size="23" class="muted">${text.timeline}</text>`,
    `<defs><image id="source" width="1596" height="959" xlink:href="${sourceURI}"/></defs>`,
  ];
  text.rows.forEach(([label, detail], row) => {
    const top = 64 + row * 260;
    svg.push(`<text x="16" y="${top + 101}" font-size="21" font-weight="600">${label}</text>`);
    svg.push(`<text x="16" y="${top + 128}" font-size="16" class="muted">${detail}</text>`);
    ys.forEach((y, frame) => {
      const left = 180 + frame * 222;
      const time = row === 0 ? frame : frame + 4;
      const color = row === 0 ? '#1b61ac' : row === 1 ? '#4f722c' : '#2e3339';
      svg.push(`<svg x="${left}" y="${top}" width="210" height="210" viewBox="${xs[row]} ${y} 210 210" overflow="hidden"><use xlink:href="#source"/></svg>`);
      svg.push(`<text x="${left + 105}" y="${top + 237}" text-anchor="middle" font-size="23" style="fill:${color}">${timeLabels[time]}</text>`);
    });
  });
  svg.push('</svg>');
  const destination = path.join(root, `assets/future-prediction-${language}.png`);
  await sharp(Buffer.from(svg.join('\n'))).png().toFile(destination);
  console.log(path.relative(root, destination));
}

(async () => { for (const language of ['en', 'zh']) await render(language); })().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
