# Complete frontend handover — 8 December 2026

Preview: http://127.0.0.1:3000. The local development server was left running for review. No public deployment was performed.

## Delivered
Complete homepage plus /about, /vision, /architecture, /hospitality, /experiences, /exhibitions, /campus, /heritage, /gallery, /development, /contact and /site-information. Legacy education path redirects to exhibitions. Shared navigation, fullscreen menu, enquiry panel, scroll-aware header, footer, filters and keyboard-accessible lightbox are implemented.

## Files to work in
- website/src/components/homepage.tsx: homepage composition and preserved hero.
- website/src/components/editorial.tsx: photographic/editorial primitives, story sections, timeline and footer.
- website/src/components/project-pages.tsx: distinct individual page bodies.
- website/src/components/site-header.tsx, dialog.tsx and gallery.tsx: shared interactions.
- website/src/content/project.ts and pages.ts: navigation, verified contact details and route metadata.
- website/src/app/[slug]/page.tsx: static route generation; not-found.tsx: 404.
- website/src/app/globals.css and editorial.css: design tokens and responsive composition rules.
- website/scripts/prepare-editorial.mjs: 21 selected asset derivatives; sources untouched.
- website/scripts/verify-routes.mjs and qa-contact-sheets.mjs: focused verification helpers.
- design/FRONTEND_DESIGN_SPEC.md: current design handover for later Figma import.

The obsolete Phase 1-only hero-experience.tsx was removed after its hero and dialog behaviours were carried into the shared completed implementation. No original downloaded assets were modified. Dependencies were reused unchanged.

## Verification evidence
Lint, TypeScript and production build passed. design/route-qa.json records 13 successful content routes, valid local destinations, existing local image files, the legacy redirect and 404 behaviour. design/frontend-qa.json records all 12 primary routes at desktop/mobile; design/viewport-qa.json records representative wide/tablet checks. Browser interactions verified menu navigation, enquiry focus, gallery filtering, arrows, Escape and return focus.

Screenshots: design/screenshots/complete. Names follow route-desktop.jpg, route-mobile.jpg and route-*-editorial.jpg; homepage uses home. Additional home-introduction-desktop/mobile and menu-desktop/mobile captures show the new editorial opening and navigation. Review sheets collect sampled page views. Capture sizes are browser viewport evidence, not Figma frames or full-page design exports.

## Not represented as complete
Native editable Figma designs remain pending canvas/import tool availability, despite a connected plugin. No Figma file or frame URL exists. Licensed Classic Roman, approved high-resolution identity and media reuse permission remain client publication dependencies. This is a frontend without booking, payment or form backend. The development preview remains noindex. A full WCAG certification or cross-browser/device test programme is not claimed.

Detailed status: IMPLEMENTATION_STATUS.md. Exact resume point: NEXT_TASK.md.
