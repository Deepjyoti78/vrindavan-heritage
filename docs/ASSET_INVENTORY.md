# Asset audit — 8 December 2026

164 media files: 148 raster images, 13 SVGs and 3 videos. All 164 SHA-256 hashes are unique; zero exact byte duplicates. Similar scenes at different sizes/crops remain distinct (no perceptual duplicate assertion). No font files found.

Machine-readable records: [CSV](../references/asset-inventory.csv) and [JSON](../references/asset-inventory.json). Each includes relative path, source URL, category, dimensions, byte size, aspect ratio, hash, duplicate status, probable visual content, recommended use and permission status. Dimensions are recorded for supported images; video dimensions are not audited.

| Source folder | Media count |
| --- | --- |
| Accommodation | 13 |
| Architectural_Drawings | 13 |
| Architecture | 11 |
| Biodiversity | 29 |
| Education | 7 |
| Exhibitions | 6 |
| Gallery | 1 |
| Homepage | 69 |
| Logos | 1 |
| Milestones | 7 |
| Skyscraper | 2 |
| Tower_Renders | 5 |

Five contact sheets cover every raster image. All five were visually reviewed; the three strongest night candidates were also inspected individually. SVG icons and video contents were not visually reviewed because they are not selected for Phase 1. Original assets and source manifest remain untouched.

## Hero selection
Selected: Tower_Renders/Untitled_design_(1).jpg, 1920 × 1080, 284428 bytes. Source: https://www.vhtofficial.com/includefiles/news/Untitled_design_%281%29.jpg. The high-resolution night aerial preserves the illuminated tower, campus and useful right-side negative space. Main derivative: website/public/images/vht-night-aerial.webp. No generated or substituted architecture.

video_thumb.jpg is only 506 × 419 (45180 bytes); unsuitable for a full-screen premium hero. Skyscraper/temple-image2.jpg is 1807 × 2560; selected for the menu portrait. Other concept drawings represent different historical designs and require explicit historical captions.

## Rights and content review
All assets require client reuse clearance. Public downloads do not establish permission. Logo is a low-resolution 98 × 112 raster; obtain an approved vector/high-resolution original for final delivery. File names suggesting watermark processing are flagged for provenance review and are not used. Exhibition interiors require confirmation of render/reference/completion status. No construction chronology or hospitality availability is inferred from pictures.

## Reuse the cache
Do not rescan unchanged sources. After adding assets, run website/scripts/audit-assets.mjs once from website, then refresh visual annotations with annotate-inventory.mjs after reviewing the new sheets. The latter operates on cached metadata only.

## Editorial production selection
The continuation added 21 WebP derivatives, without upscaling or changing originals. Provenance and output byte sizes are cached in references/editorial-selection.json. Existing night hero/menu assets are reused. Small accommodation-room photography appears only as an inset. Unverified exhibition interiors and watermark-processed files remain unused. No approved precise master-plan or complete construction-photo series was available in the curated material, so no invented hotspots or construction progress imagery is presented.
