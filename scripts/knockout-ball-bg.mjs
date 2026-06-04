/**
 * Removes near-white OR near-black backgrounds → basketball-transparent.png
 */
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const input = path.join(root, "public/images/basketball-source.png");
const output = path.join(root, "public/images/basketball-transparent.png");

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const avg = (r + g + b) / 3;

  if (avg > 248 || avg < 12) {
    data[i + 3] = 0;
  } else if (avg > 235) {
    data[i + 3] = Math.round(255 - (avg - 235) * 10);
  } else if (avg < 28) {
    data[i + 3] = Math.round(255 - (28 - avg) * 10);
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log("Wrote", output);
