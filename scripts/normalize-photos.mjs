// Usage: node scripts/normalize-photos.mjs <srcDir> <outDir>
// Bakes EXIF orientation into pixels and writes 2400px max JPEGs (placeholders until graded exports arrive).
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
const [src, out] = process.argv.slice(2);
for (const f of readdirSync(src).filter((f) => /\.jpe?g$/i.test(f) && !f.startsWith('._'))) {
  const info = await sharp(join(src, f)).rotate().resize(2400, 2400, { fit: 'inside' }).jpeg({ quality: 86, mozjpeg: true }).toFile(join(out, f));
  console.log(f, info.width + 'x' + info.height);
}
