/* Export the Future Prediction frames for the README comparison table.
 * Run from the repository root with Node.js and sharp installed:
 *   node scripts/extract_prediction_frames.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'static/images/prediction-comparison-en.png');
const destination = path.join(root, 'assets/prediction');
const columns = [
  ['input', 36, 0],
  ['ground-truth', 256, 4],
  ['convlstm', 477, 4],
  ['phydnet', 697, 4],
  ['mim', 918, 4],
  ['simvp', 1138, 4],
  ['ringmo-world', 1359, 4],
];
// The source montage runs from latest to earliest down each column.
const rows = [687, 467, 246, 26];

async function main() {
  const { width, height } = await sharp(source).metadata();
  if (width !== 1596 || height !== 959) throw new Error('Unexpected prediction source dimensions');
  fs.mkdirSync(destination, { recursive: true });
  for (const [name, left, firstTime] of columns) {
    for (let row = 0; row < rows.length; row++) {
      await sharp(source)
        .extract({ left, top: rows[row], width: 210, height: 210 })
        .png({ compressionLevel: 9 })
        .toFile(path.join(destination, `${name}-t${firstTime + row}.png`));
    }
  }
  console.log('Exported 28 prediction frames at 210 × 210 pixels.');
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
