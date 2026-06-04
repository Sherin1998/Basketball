/**
 * Splits the 2×4 product grid into individual PNGs with transparent backgrounds.
 * Order: row-major — Elite Pro, Phantom X, Velocity, Fusion | Titanium, EcoSphere, AirFlow 360, Signature
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const input = path.join(
  root,
  "public/images/products/product-grid-source.png"
);

const COLS = 4;
const ROWS = 2;

const gridIds = [
  ["elite-pro", "phantom-x", "velocity", "fusion"],
  ["titanium", "ecosphere", "airflow-360", "signature-series"],
];

function knockOutBackground(data, info) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const avg = (r + g + b) / 3;

    if (avg > 248) {
      data[i + 3] = 0;
    } else if (avg > 232) {
      data[i + 3] = Math.round(255 - (avg - 232) * 12);
    }
  }
  return data;
}

const meta = await sharp(input).metadata();
const cellW = Math.floor(meta.width / COLS);
const cellH = Math.floor(meta.height / ROWS);
const outDir = path.join(root, "public/images/products");

for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    const id = gridIds[row][col];
    const left = col * cellW;
    const top = row * cellH;
    const width = col === COLS - 1 ? meta.width - left : cellW;
    const height = row === ROWS - 1 ? meta.height - top : cellH;

    const { data, info } = await sharp(input)
      .extract({ left, top, width, height })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    knockOutBackground(data, info);

    const trimmed = await sharp(data, {
      raw: { width: info.width, height: info.height, channels: 4 },
    })
      .png()
      .toBuffer();

    const outPath = path.join(outDir, `${id}.png`);

    await sharp(trimmed)
      .trim({ threshold: 12 })
      .resize(512, 512, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9 })
      .toFile(outPath);

    console.log("Wrote", outPath);
  }
}
