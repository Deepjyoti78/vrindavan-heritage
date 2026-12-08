# Current frontend design handover

The code is the functional design preview. This document and the screenshot collection support future native Figma synchronisation; they do not claim that editable Figma frames already exist.

## Shared design
Desktop reference width 1440px; mobile 390px. Core tokens live in DESIGN.md, website/src/app/globals.css and editorial.css. Classic Roman is required when licensed; current display fallback is local Noto Serif Display Light (300), with system Arial body text. Authentic image derivatives live in website/public/images and their source mapping in references/editorial-selection.json.

Fixed navigation is transparent over the homepage hero and linen after scrolling; interior pages start with linen navigation. Official identity is centred, Menu left and Enquire right. Fullscreen menu exposes all 12 primary destinations, with an architectural portrait on desktop. A charcoal footer connects all pages and verified official sources. Enquiries open actual email/phone handlers.

## Homepage sequence
| Section | Composition |
| --- | --- |
| Cinematic hero | Preserved full-viewport night aerial; lower-right title on desktop, two-line low title with tower-focused mobile crop |
| Introduction | Two bottom-aligned portrait images at left, one smaller and lower; narrow VHT heading/paragraph/vision link column at far right |
| Architecture | Narrow 22.3% left editorial column, 12% gap and 65.7% wide aerial at 3:2; image starts on the same vertical guide as the smaller portrait above |
| Scale | Vertical tower image between editorial heading and unboxed 700ft/70-floor proposed annotations |
| Hospitality | Large building photograph opposite lower text and a secondary landscape photograph |
| Culture | Dominant performance image paired with restrained text and two destination links |
| Campus | Spacious two-column introduction followed by an uninterrupted wide aerial |
| Heritage | Text, portrait photograph and smaller lower landscape; deliberate three-part rhythm |
| Gallery | Three unequal staggered photographs; functional fullscreen image controls |
| Development | Editorial title opposite a fine-rule dated timeline |
| Contact | Centred Roman closing with restrained outlined enquiry link |
| Footer | Charcoal identity, institution, genuine contact details and editorial navigation |

## Individual page bodies
About pairs institutional text and Prabhupada portrait, then community imagery. Vision uses an open typographic statement followed by a landscape and three institutional priorities. Architecture uses a broad daytime render, architectural context, vertical scale and historical drawings. Hospitality uses an uninterrupted exterior, a text/room inset and another building sequence. Experiences uses participation photography followed by performance and scripture imagery. Exhibitions uses an offset book portrait and native expandable programme descriptions. Campus uses a wide visualisation and a staggered nature sequence. Heritage combines water/architecture with a two-column essay and portrait/square photographs. Gallery presents a filtered two-column staggered image sequence. Development pairs an original-temple photograph and complete sourced timeline. Contact uses a two-column direct-contact and visitor-guidance composition. Website information is a restrained reading page.

Mobile stacks compositions intentionally, keeps staggered image insets where useful, and preserves image captions, contact access and touch controls. No artificial master-plan hotspots or booking affordances are present.

## Interactions and states
Native dialog menu, enquiry panel and lightbox: initial, open, keyboard focus, Escape and return focus. Gallery: All/Architecture/Campus/Culture/Heritage filters, previous/next, arrow keys and image counter. Native details: open/closed on exhibitions and contact. Header: transparent/solid. Links: hover/focus. Reduced motion disables transitions and animations. Invalid route: designed 404 with real navigation.

## Evidence and pending delivery
design/screenshots/complete contains desktop/mobile openings, editorial viewport samples, introduction and menu states. Review contact sheets summarise primary pages. Browser geometry, route and viewport check results are stored as JSON beside this file. No complete-UI raster is represented as an editable design. Native Figma layers, variables, reusable components and frame links remain pending canvas-tool access.
