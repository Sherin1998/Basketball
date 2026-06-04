/**
 * Splits player-grid-source.png into a 4×3 grid of portrait tiles.
 * Run: node scripts/split-testimonial-grid.mjs
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const input = path.join(root, "public/images/testimonials/player-grid-source.png");
const outDir = path.join(root, "public/images/testimonials");

const COLS = 4;
const ROWS = 3;

const meta = await sharp(input).metadata();
const { width, height } = meta;
const cellW = Math.floor(width / COLS);
const cellH = Math.floor(height / ROWS);

let index = 1;
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    const left = col * cellW;
    const top = row * cellH;
    const out = path.join(
      outDir,
      `player-${String(index).padStart(2, "0")}.png`
    );
    await sharp(input)
      .extract({
        left,
        top,
        width: col === COLS - 1 ? width - left : cellW,
        height: row === ROWS - 1 ? height - top : cellH,
      })
      .png({ quality: 92 })
      .toFile(out);
    index++;
  }
}

console.log(`Wrote ${index - 1} tiles to ${outDir}`);
