import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const source = path.resolve('../VHT_Asset_Downloader/Vrindavan_Heritage_Tower_Assets');
const output = path.resolve('public/images');
await fs.mkdir(output, { recursive: true });
for (const [file, target, width] of [
  ['Tower_Renders/Untitled_design_(1).jpg', 'vht-night-aerial.webp', 1920],
  ['Skyscraper/temple-image2.jpg', 'vht-night-portrait.webp', 1200],
]) {
  await sharp(path.join(source, file)).resize({ width, withoutEnlargement: true }).webp({ quality: 88 }).toFile(path.join(output, target));
}
await fs.copyFile(path.join(source, 'Logos/logo.png'), path.join(output, 'vht-logo.png'));
console.log('Prepared 2 WebP derivatives and copied the original logo; sources untouched.');
