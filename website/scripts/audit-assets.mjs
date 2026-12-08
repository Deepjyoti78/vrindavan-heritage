// Read-only source audit. Run once; reuse references/asset-inventory.json afterward.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const root = path.resolve('..');
const source = path.join(root, 'VHT_Asset_Downloader/Vrindavan_Heritage_Tower_Assets');
const output = path.join(root, 'references');
await fs.mkdir(output, { recursive: true });
const manifest = await fs.readFile(path.join(source, 'asset_inventory.csv'), 'utf8');
const sources = new Map(manifest.split(/\r?\n/).slice(1).filter(Boolean).map(line => {
  const [file, url] = line.split(','); return [file.replaceAll('\\', '/'), url];
}));
async function walk(dir) {
  const result = [];
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) result.push(...await walk(full));
    else if (/\.(jpe?g|png|svg|webp|avif|mp4|woff2?|ttf|otf)$/i.test(item.name)) result.push(full);
  }
  return result;
}
const files = (await walk(source)).sort();
const seen = new Map();
const rows = [];
for (const file of files) {
  const relative = path.relative(source, file).replaceAll('\\', '/');
  const bytes = await fs.readFile(file);
  const hash = crypto.createHash('sha256').update(bytes).digest('hex');
  let metadata = {};
  if (!/\.mp4$/i.test(file)) {
    try { metadata = await sharp(bytes).metadata(); } catch { /* Record unsupported media. */ }
  }
  const category = relative.split('/')[0];
  const duplicateOf = seen.get(hash) ?? null;
  if (!duplicateOf) seen.set(hash, relative);
  rows.push({ id: rows.length + 1, path: relative, category, width: metadata.width ?? null,
    height: metadata.height ?? null, bytes: bytes.length,
    aspectRatio: metadata.width && metadata.height ? +(metadata.width / metadata.height).toFixed(3) : null,
    sha256: hash, duplicateOf, sourceUrl: sources.get(relative) ?? null,
    probableContent: `Source folder: ${category}; visual verification in contact sheet required`,
    recommendedUsage: /Tower_Renders|Architecture|Homepage|Skyscraper/.test(category) ? 'Architecture curation / hero candidate review' : `${category} page curation`,
    permission: 'Client confirmation required; download is not a reuse licence' });
}
await fs.writeFile(path.join(output, 'asset-inventory.json'), JSON.stringify(rows, null, 2));
const keys = Object.keys(rows[0]);
const quote = v => '"' + String(v ?? '').replaceAll('"', '""') + '"';
await fs.writeFile(path.join(output, 'asset-inventory.csv'), keys.join(',') + '\n' + rows.map(r => keys.map(k => quote(r[k])).join(',')).join('\n'));
const unique = rows.filter(r => !r.duplicateOf && r.width && !r.path.endsWith('.svg'));
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
for (let offset = 0; offset < unique.length; offset += 30) {
  const batch = unique.slice(offset, offset + 30);
  const layers = [];
  for (let i = 0; i < batch.length; i++) {
    const r = batch[i], left = (i % 5) * 280, top = Math.floor(i / 5) * 202;
    const thumb = await sharp(path.join(source, r.path)).resize(264, 160, { fit: 'contain', background: '#e5dccd' }).jpeg({ quality: 76 }).toBuffer();
    layers.push({ input: thumb, left: left + 8, top: top + 4 });
    const label = `<svg width="280" height="38"><text x="8" y="15" fill="#39372f" font-family="Arial" font-size="11">${r.id} · ${escape(r.path.slice(0, 42))}</text><text x="8" y="31" fill="#39372f" font-family="Arial" font-size="11">${r.width} × ${r.height}</text></svg>`;
    layers.push({ input: Buffer.from(label), left, top: top + 164 });
  }
  await sharp({ create: { width: 1400, height: Math.ceil(batch.length / 5) * 202, channels: 3, background: '#f3efe6' } }).composite(layers).jpeg({ quality: 84 }).toFile(path.join(output, `contact-sheet-${Math.floor(offset / 30) + 1}.jpg`));
}
console.log(JSON.stringify({ media: rows.length, unique: seen.size, duplicates: rows.filter(r => r.duplicateOf).length, rasterSheets: Math.ceil(unique.length / 30), fonts: rows.filter(r => /\.(woff2?|ttf|otf)$/i.test(r.path)).length }));
