// Annotate cached metadata from the five visually reviewed contact sheets.
// This reads the cache only; it never rescans or changes original assets.
import fs from 'node:fs/promises';
const rows = JSON.parse(await fs.readFile('../references/asset-inventory.json', 'utf8'));
for (const r of rows) {
  const p = r.path;
  if (p.endsWith('.mp4')) {
    r.probableContent = 'Video asset; not played or frame-audited in Phase 1';
    r.recommendedUsage = 'Hold; inspect content and motion/performance requirements before use';
  } else if (p.endsWith('.svg')) {
    r.probableContent = 'Source-site decorative feature icon; not selected';
    r.recommendedUsage = 'Archive; avoid unnecessary iconography';
  } else if (r.category === 'Logos') {
    r.probableContent = 'Official tower silhouette and wordmark; small transparent raster';
    r.recommendedUsage = 'Header at modest size; request higher-resolution approved identity for final handover';
  } else if (r.category === 'Tower_Renders' || r.category === 'Skyscraper') {
    r.probableContent = /Untitled|video_thumb/.test(p) ? 'Night-time aerial tower and surrounding campus architectural render' : /Ammenities/.test(p) ? 'Night-time frontal architectural render' : /temple-image2/.test(p) ? 'High-resolution portrait night architectural render' : /share_img/.test(p) ? 'Daytime frontal tower architectural render' : 'Daytime aerial tower architectural render';
    r.recommendedUsage = /Untitled/.test(p) ? 'Selected homepage hero; 1920 × 1080; development/render disclosure required' : /temple-image2/.test(p) ? 'Selected desktop menu image; future portrait architecture layout' : /video_thumb/.test(p) ? 'Reject for full-screen hero: only 506 × 419; retain as reference' : 'Candidate for architecture/editorial sections; confirm current design approval';
  } else if (/Architecture|Architectural_Drawings/.test(r.category)) {
    r.probableContent = /prabhupada/.test(p) ? 'Portrait of Srila Prabhupada' : /archi_img/.test(p) ? 'Composite reference photographs of historic Braj temple architecture' : 'Architectural concept/evolution sketch; several visibly different tower designs';
    r.recommendedUsage = /prabhupada/.test(p) ? 'Institutional inspiration section after content review' : 'Architecture story only; label historic concept, never present all variants as current approved design';
  } else if (r.category === 'Accommodation') {
    r.probableContent = /guest_img/.test(p) ? 'Interior guest room, dining, kitchen or bathroom photograph; small 335 × 295 source' : 'Exterior photograph of existing guest-accommodation buildings';
    r.recommendedUsage = 'Hospitality page after location, current service and reuse rights confirmation; small interiors unsuitable for full-bleed use';
  } else if (r.category === 'Biodiversity') {
    r.probableContent = 'Landscape, plants, fruit, bird habitat, butterfly or sky photograph';
    r.recommendedUsage = 'Campus and conservation editorial photography; do not equate photographs with completion of a master plan';
  } else if (r.category === 'Education') {
    r.probableContent = 'Cultural performance, students, teaching or school group photograph';
    r.recommendedUsage = 'Culture and education story after context and permissions confirmation';
  } else if (r.category === 'Exhibitions') {
    r.probableContent = /Visitor/.test(p) ? 'Visitor meal/feeding photograph' : 'Illustrative museum, convention, institute or performing-arts interior; completion status unverified';
    r.recommendedUsage = 'Exhibitions planning only until client confirms whether each image is a render, reference or completed facility';
  } else if (r.category === 'Milestones') {
    r.probableContent = /milestoneimg3/.test(p) ? 'Aerial architectural render' : /i6/.test(p) ? 'Illuminated temple building photograph' : /i1/.test(p) ? 'Existing temple exterior photograph' : 'Deities, ritual or institutional milestone photograph; identify event against official timeline';
    r.recommendedUsage = 'Development history with sourced captions; render is not construction evidence';
  } else {
    r.probableContent = /FAQ|Menu_drop_down_1|holy-1/.test(p) ? 'Tower/campus architectural visualisation' : /Maps|temple\.jpg|CES/.test(p) ? 'Facility interior or exterior illustration; completion status unverified' : /background_img/.test(p) ? 'Pale panoramic architectural decorative illustration' : /braj-scriptures/.test(p) ? 'Books and scriptures photograph' : /DeWatermark.*175886/.test(p) ? 'Historic Braj temple street photograph; filename suggests processing, provenance needs review' : /atithigriha/.test(p) ? 'Guest-accommodation building photograph' : /biodiversity/.test(p) ? 'Campus landscape photograph' : /cow|gaushala/.test(p) ? 'Cows and care photograph' : /l-11|l-12/.test(p) ? 'Institutional leader portrait; identify before use' : /partner/.test(p) ? 'Generic handshake image; not selected' : 'Cultural, devotional, community service or institutional event photograph; verify exact event before captioning';
    r.recommendedUsage = /partner/.test(p) ? 'Do not use generic handshake imagery' : /remove_watermark|DeWatermark|pxbee_eraser/.test(p) ? 'Hold for provenance and rights confirmation; filename indicates image processing' : 'Curate for relevant future page after caption and operational-status review';
  }
}
await fs.writeFile('../references/asset-inventory.json', JSON.stringify(rows, null, 2));
const keys = Object.keys(rows[0]);
const q = v => '"' + String(v ?? '').replaceAll('"','""') + '"';
await fs.writeFile('../references/asset-inventory.csv',keys.join(',')+'\n'+rows.map(r=>keys.map(k=>q(r[k])).join(',')).join('\n'));
const categories = [...new Set(rows.map(r=>r.category))].map(c=>`| ${c} | ${rows.filter(r=>r.category===c).length} |`).join('\n');
await fs.writeFile('../docs/ASSET_INVENTORY.md', `# Asset audit — 8 December 2026

164 media files: 148 raster images, 13 SVGs and 3 videos. All 164 SHA-256 hashes are unique; zero exact byte duplicates. Similar scenes at different sizes/crops remain distinct (no perceptual duplicate assertion). No font files found.

Machine-readable records: [CSV](../references/asset-inventory.csv) and [JSON](../references/asset-inventory.json). Each includes relative path, source URL, category, dimensions, byte size, aspect ratio, hash, duplicate status, probable visual content, recommended use and permission status. Dimensions are recorded for supported images; video dimensions are not audited.

| Source folder | Media count |
| --- | --- |
${categories}

Five contact sheets cover every raster image. All five were visually reviewed; the three strongest night candidates were also inspected individually. SVG icons and video contents were not visually reviewed because they are not selected for Phase 1. Original assets and source manifest remain untouched.

## Hero selection
Selected: Tower_Renders/Untitled_design_(1).jpg, 1920 × 1080, 284428 bytes. Source: https://www.vhtofficial.com/includefiles/news/Untitled_design_%281%29.jpg. The high-resolution night aerial preserves the illuminated tower, campus and useful right-side negative space. Main derivative: website/public/images/vht-night-aerial.webp. No generated or substituted architecture.

video_thumb.jpg is only 506 × 419 (45180 bytes); unsuitable for a full-screen premium hero. Skyscraper/temple-image2.jpg is 1807 × 2560; selected for the menu portrait. Other concept drawings represent different historical designs and require explicit historical captions.

## Rights and content review
All assets require client reuse clearance. Public downloads do not establish permission. Logo is a low-resolution 98 × 112 raster; obtain an approved vector/high-resolution original for final delivery. File names suggesting watermark processing are flagged for provenance review and are not used. Exhibition interiors require confirmation of render/reference/completion status. No construction chronology or hospitality availability is inferred from pictures.

## Reuse the cache
Do not rescan unchanged sources. After adding assets, run website/scripts/audit-assets.mjs once from website, then refresh visual annotations with annotate-inventory.mjs after reviewing the new sheets. The latter operates on cached metadata only.
`);
console.log('Annotated cached asset inventory and wrote concise audit summary.');
