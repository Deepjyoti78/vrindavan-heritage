# Vrindavan Heritage Tower

A responsive architectural and cultural website built with Next.js App Router, React, TypeScript and Tailwind CSS. The visual direction combines editorial photography, warm sandstone colours and an authentic cinematic tower render.

## Run locally

Requires Node.js 20.9 or newer.

```sh
cd website
npm ci
npm run dev
```

Open http://127.0.0.1:3000.

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Pages

Homepage, About, Vision, Architecture, Hospitality, Experiences, Exhibitions, Campus, Heritage, Gallery, Development, Contact and Website Information. Shared navigation includes a fullscreen menu, compact scrolling header, enquiry dialog and keyboard-accessible gallery.

Contact options use email and telephone links. No booking, payment or contact-form backend is configured.

## Project structure

- `website/` — frontend source, production images, fonts and verification helpers.
- `design/` — local specifications, screenshots and QA evidence.
- `references/` — cached asset inventory, contact sheets and image provenance.
- `docs/` — briefs, implementation status and handover notes.
- `VHT_Asset_Downloader/` — original downloaded official media and its source manifest.

Start with [the frontend handover](docs/FRONTEND_HANDOVER.md), [implementation status](docs/IMPLEMENTATION_STATUS.md) and [the design system](docs/DESIGN_SYSTEM.md). The latest composition references are recorded in [DESIGN_REFERENCES.md](docs/DESIGN_REFERENCES.md).

## Delivery status

The frontend is implemented. Native editable Figma delivery remains pending canvas-tool availability. Classic Roman is the intended final heading typeface; a locally served Noto Serif Display Light fallback is currently used, with its SIL Open Font License bundled in `website/public/fonts/`.

Architectural renders depict proposed development. Downloaded images and branding retain their respective owners’ rights; inclusion here does not grant a reuse licence. Client media clearance, the final licensed typeface and an approved high-resolution identity remain publication dependencies. No general open-source licence is assigned to this project. The website remains a development preview with search indexing disabled.
