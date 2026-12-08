// Export measured frontend geometry as editable SVG layers, never screenshots.
import fs from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('..');
const layouts = JSON.parse(await fs.readFile(path.join(root, 'design/hero-layouts.json'), 'utf8'));
const hero = 'data:image/webp;base64,' + (await fs.readFile('public/images/vht-night-aerial.webp')).toString('base64');
const logo = 'data:image/png;base64,' + (await fs.readFile('public/images/vht-logo.png')).toString('base64');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
for (const [name, frame] of Object.entries(layouts)) {
  const { width: w, height: h } = frame;
  const scale = Math.max(w / 1920, h / 1080);
  const [px, py] = frame.crop.split(' ').map(s => parseFloat(s) / 100);
  const x = (w - 1920 * scale) * px, y = (h - 1080 * scale) * py;
  const mobile = name === 'mobile';
  const texts = frame.texts.map((t, i) => {
    const size = parseFloat(t.fontSize), spacing = t.letterSpacing === 'normal' ? 0 : parseFloat(t.letterSpacing);
    const content = t.textTransform === 'uppercase' ? t.text.toUpperCase() : t.text;
    return `<text id="editable-text-${i}" data-name="${escape(t.selector)}" x="${t.rect.x}" y="${t.rect.y + (t.rect.height - size) / 2 + size * .84}" font-family="${escape(t.fontFamily)}" font-size="${size}" letter-spacing="${spacing}" fill="#F3EFE6">${escape(content)}</text>`;
  }).join('\n');
  const b = frame.logo, m = frame.menu;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>Vrindavan Heritage Tower — ${name} hero — temporary heading font</title>
<desc>Editable image, vector and typography layers measured from the responsive frontend. Not a native Figma file. Licensed Classic Roman pending.</desc>
<defs>
<clipPath id="frame"><rect width="${w}" height="${h}"/></clipPath>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="black" stop-opacity="${mobile ? '.5' : '.4'}"/><stop offset=".22" stop-color="black" stop-opacity="0"/><stop offset=".5" stop-color="black" stop-opacity="0"/><stop offset="1" stop-color="black" stop-opacity="${mobile ? '.76' : '.5'}"/></linearGradient>
<linearGradient id="side-shade"><stop offset=".5" stop-color="black" stop-opacity="0"/><stop offset="1" stop-color="black" stop-opacity=".16"/></linearGradient>
<filter id="ivory-logo"><feColorMatrix type="matrix" values="0 0 0 0 .953 0 0 0 0 .937 0 0 0 0 .902 0 0 0 1 0"/></filter>
</defs>
<g id="hero-frame" clip-path="url(#frame)">
<image id="authentic-architecture" href="${hero}" x="${x}" y="${y}" width="${1920 * scale}" height="${1080 * scale}"/>
<rect id="contrast-overlay" width="${w}" height="${h}" fill="url(#shade)"/>
${mobile ? '' : `<rect width="${w}" height="${h}" fill="url(#side-shade)"/>`}
<image id="official-logo" href="${logo}" x="${b.x}" y="${b.y}" width="${b.width}" height="${b.height}" filter="url(#ivory-logo)"/>
<g id="menu-strokes" stroke="#F3EFE6" stroke-width="1"><path d="M${m.x} ${m.y + .5}h${m.width}M${m.x} ${m.y + 7.5}h${m.width}"/></g>
${texts}
</g></svg>`;
  await fs.writeFile(path.join(root, `design/homepage-hero-${name}.svg`), svg);
}
console.log('Exported editable desktop and mobile SVG frames from measured frontend geometry.');
