import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const base = path.resolve('../VHT_Asset_Downloader/Vrindavan_Heritage_Tower_Assets');
const assets = {
  'tower-day': ['Tower_Renders/share_img_new.jpg', 820],
  'campus-day': ['Tower_Renders/archi_small-img.jpg', 712],
  'guest-exterior': ['Accommodation/ban15.jpg', 1595],
  'guest-garden': ['Accommodation/ban25.jpg', 1595],
  'guest-room': ['Accommodation/guest_img_5.jpg', 335],
  'culture-dance': ['Education/110.jpg', 1080],
  'culture-learning': ['Homepage/20250610_105354.jpg', 1600],
  'culture-group': ['Education/cul_g3.jpg', 565],
  'braj-water': ['Homepage/Hariyali_Teej.jpg', 1000],
  'landscape': ['Biodiversity/18.jpg', 1080],
  'forest': ['Biodiversity/103.jpg', 1080],
  'butterfly': ['Biodiversity/63.jpg', 1080],
  'grove': ['Biodiversity/134.jpg', 1080],
  'prabhupada': ['Architecture/prabhupada.png', 720],
  'tower-drawing': ['Architectural_Drawings/holy-2.png', 706],
  'concept-study': ['Architecture/a161.jpg', 385],
  'old-temple': ['Milestones/i1.jpg', 641],
  'temple-night': ['Milestones/i6.jpg', 641],
  'gita-books': ['Homepage/braj-scriptures.jpg', 600],
  'cow-care': ['Homepage/gaushala.jpg', 891],
  'community': ['Homepage/community-empowerment.jpg', 600],
};
const report = [];
for (const [name, [file, width]] of Object.entries(assets)) {
  const dest = `public/images/${name}.webp`;
  if (!(await fs.stat(dest).catch(()=>null))) await sharp(path.join(base,file)).resize({width,withoutEnlargement:true}).webp({quality:86}).toFile(dest);
  report.push({name,source:file,derivative:dest,bytes:(await fs.stat(dest)).size});
}
await fs.writeFile('../references/editorial-selection.json',JSON.stringify(report,null,2));
console.log(`Prepared ${report.length} editorial derivatives; no source changes.`);
