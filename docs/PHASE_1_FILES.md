# Phase 1 file handover

## Frontend
- website/package.json and package-lock.json: pinned compatible Next.js 16.5.1, React 19.3.1, Tailwind 4.3.5 and TypeScript 6.0.3 foundation; ESLint 9 is the compatible installed lint major (npm marks it unsupported upstream; revisit maintenance without breaking Next compatibility).
- website/next.config.ts, tsconfig.json, next-env.d.ts, postcss.config.mjs, eslint.config.mjs, README.md.
- website/src/app/layout.tsx, page.tsx, globals.css.
- website/src/components/hero-experience.tsx and website/src/content/project.ts.
- website/public/images/vht-night-aerial.webp, vht-night-portrait.webp and vht-logo.png.
- website/scripts/audit-assets.mjs, annotate-inventory.mjs, prepare-images.mjs and export-design.mjs.

## Design and references
- design/HOMEPAGE_HERO.md, hero-layouts.json, homepage-hero-desktop.svg, homepage-hero-mobile.svg.
- design/screenshots/homepage-desktop-1440.jpg, homepage-mobile-390.jpg, menu-desktop-1440.jpg, menu-mobile-390.jpg.
- references/asset-inventory.csv, asset-inventory.json and contact-sheet-1.jpg through contact-sheet-5.jpg.

## Project records
- AGENTS.md (including generated Next.js agent notes), PRODUCT.md, DESIGN.md, .gitignore.
- docs/PROJECT_BRIEF.md (complete supplied brief), DESIGN_SYSTEM.md, DESIGN_REFERENCES.md, CONTENT_SOURCES.md, ASSET_INVENTORY.md, SITEMAP.md, FIGMA_STATUS.md, IMPLEMENTATION_STATUS.md, NEXT_TASK.md and this handover index.

The original VHT_Asset_Downloader directory was read only. No original asset was overwritten, removed or renamed. No existing frontend files were present.
