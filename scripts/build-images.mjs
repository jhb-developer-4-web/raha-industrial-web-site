// Builds the web images: `npm run images`.
//
// For every entry in src/content/images.json it reads image-sources/masters/<key>.(png|jpg|webp)
// and writes AVIF + WebP copies at several widths into public/assets/.
// To replace a picture, put the better file in image-sources/masters/ under the same key and run this again.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const list = JSON.parse(readFileSync("src/content/images.json", "utf8"));
const DEFAULT_WIDTHS = [240, 640, 1200]; // 240 serves the phone thumbnails
const manifest = {};

const master = (key) => {
  const found = ["png", "jpg", "jpeg", "webp"].map((ext) => `image-sources/masters/${key}.${ext}`).find(existsSync);
  if (!found) throw new Error(`No master image for "${key}" in image-sources/masters/`);
  return found;
};

// Clear only the folders this script writes, so rebuilding leaves no orphans (public/assets/videos stays).
for (const folder of ["brand", "products"]) rmSync(`public/assets/${folder}`, { recursive: true, force: true });

for (const [key, entry] of Object.entries(list)) {
  const source = master(key);
  const { width, height } = await sharp(source).metadata();
  // Never enlarge: only widths meaningfully smaller than the master, then the master's own width.
  const widths = [...(entry.widths ?? DEFAULT_WIDTHS).filter((w) => w < width * 0.9), width];
  const base = join("public/assets", entry.out);
  // The file name carries a fingerprint of the picture, so a replaced image is never served from an old browser cache.
  const hash = createHash("sha1").update(readFileSync(source)).digest("hex").slice(0, 8);
  mkdirSync(dirname(base), { recursive: true });
  for (const w of widths) {
    const resized = sharp(source).resize({ width: w });
    await resized.clone().avif({ quality: entry.quality ?? 64, effort: 4 }).toFile(`${base}.${hash}-${w}.avif`);
    await resized.clone().webp({ quality: entry.quality ? 94 : 84, alphaQuality: 92, effort: 4 }).toFile(`${base}.${hash}-${w}.webp`);
  }
  // A single PNG for places that need a plain file, such as structured data.
  if (entry.png) await sharp(source).png({ compressionLevel: 9 }).toFile(`${base}.png`);
  manifest[key] = { path: `/assets/${entry.out}.${hash}`, width, height, widths };
}

writeFileSync("src/content/image-manifest.json", `${JSON.stringify(manifest, null, 1)}\n`);
console.log(`Built ${Object.keys(manifest).length} images into public/assets/`);
