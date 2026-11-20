// Copies Lightroom exports from src/assets/photos/Photos-Edited into web-size slot files.
// Edit the map below to change which frame goes where, then: node scripts/import-edited.mjs
import sharp from 'sharp';
const SRC = 'src/assets/photos/Photos-Edited';
const OUT = 'src/assets/photos';
export const map = {
  'ritual-pour': 'DSC01111',
  'ritual-aroma': 'DSC01124',
  'ritual-light': 'DSC01135',
  'ritual-smoke': 'DSC01139',
  'ritual-rest': 'DSC01198',
  'ritual-lift': 'DSC01250',
  'inside-board': 'DSC01248',
  product: '_B063552',
  'case-open': 'DSC01289',
  'case-open-portrait': 'DSC01294',
  plate: '_B063594',
  'case-lid': '_B063571',
  'case-lid-portrait': '_B063572',
  aromas: 'DSC01277',
  serve: '_B063548',
  'smoke-2': 'DSC01251',
  craft: 'proccess',
  'aroma-cherry-cinnamon': 'Chip-05-Cherry-Cinnamon',
  'aroma-cherry-orange': 'Chip-03-Cherry-Orange',
  'aroma-apple-orange': 'chip-01-apple-orange',
  'aroma-oak-orange': 'Chip-04-Oak-Orange',
  'aroma-almond': 'Chip-02-Almond-Mild',
};
for (const [slot, src] of Object.entries(map)) {
  const info = await sharp(`${SRC}/${src}.jpg`).rotate().resize(2400, 2400, { fit: 'inside' })
    .jpeg({ quality: 85, mozjpeg: true }).toFile(`${OUT}/${slot}.jpg`);
  console.log(slot.padEnd(20), src.padEnd(10), `${info.width}x${info.height}`, Math.round(info.size / 1024) + 'KB');
}
