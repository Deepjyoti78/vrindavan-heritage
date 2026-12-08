# Design system

The normative palette and typography live in DESIGN.md; implementation tokens are in website/src/app/globals.css.

| Role | Value / rule |
| --- | --- |
| Linen | #F3EFE6; editorial background, hero foreground |
| Ivory | #E5DCCD; supporting warm surface |
| Sandstone | #C3AD91; supporting sections |
| Taupe | #8D7D67; decorative supporting colour, not small text on linen |
| Charcoal | #39372F; text, dark fields |
| Heading | Classic Roman intended; local Noto Serif Display 300 temporary fallback (CSS family VHT Roman Light) |
| Body | Arial, Helvetica, sans-serif; system fonts, no downloaded font assets |
| Body size | 16px / 1.6; small metadata separate |
| Desktop gutter | 48px; 24px mobile |
| Section space | clamp(80px, 8.4vw, 120px); mobile 72px |
| Hero | 100svh, edge to edge; object-position 43% desktop / 38% mobile |
| Hero display scale | Desktop clamp(36px, 3.9vw, 72px); tablet 4.6vw; mobile clamp(27px, 8vw, 48px) |
| Header | Initial logo 48px desktop / 36px mobile; controls 10px / 9px within 44px touch targets; compact header 52px, logo hidden after 24px scroll |
| Motion | 280ms cubic-bezier(0.16,1,0.3,1); one 1300ms image entrance; reduced motion disables both |
| Corners / shadows | Square; no decorative shadows |

## Font acquisition
No WOFF, WOFF2, TTF or OTF files exist in the project asset audit. A legally licensed Classic Roman webfont is required before final typography approval. Confirm the exact foundry/font product with the client and obtain a licence covering the final domain and expected use; the CSS family name alone does not establish the vendor or licence. Do not take the file from Janu.

After delivery: store the licensed Classic Roman WOFF2 in website/public/fonts, add its @font-face in globals.css with the supplied font's actual weight, and verify desktop/mobile line breaks. The shared --font-display token already selects it. The latest refinement uses a real light-weight Noto Serif Display 300 fallback, requested because Times New Roman lacks a light face. This temporary font is not an exact Classic Roman match. It is served locally (15,056 bytes), with its SIL OFL licence bundled in website/public/fonts/NotoSerifDisplay-OFL.txt. Arial/Helvetica use the visitor's installed system fonts.

Font source: https://cdn.jsdelivr.net/fontsource/fonts/noto-serif-display@latest/latin-300-normal.woff2; licence source: https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifdisplay/OFL.txt. The font was downloaded once; no runtime third-party font request is made.

Latest homepage refinements: hero render caption removed; introduction title is simply VRINDAVAN HERITAGE TOWER; architecture and development blocks inherit the linen background, as does the homepage footer. Other explanatory image captions retain their factual context. Hero responsive image sizing accounts for the width needed by a portrait viewport's cover crop.

## Components and responsive intent
Homepage preserves the cinematic image composition. SiteHeader supplies the shared transparent-to-linen header, native navigation and enquiry dialogs. Desktop menu pairs local links with an authentic portrait render; mobile uses a compact two-column destination layout. Shared Photo, Heading, TextLink, Gallery, MilestoneList and Footer components preserve tokens across distinct compositions. Dialogs support Escape, keyboard focus containment and return focus. Gallery supports filtering and arrow keys. Every advertised local destination exists.

Reference frame sizes: 1440 × 900 and 390 × 844. Representative wide/tablet checks also cover 1920 × 1080, 1024 × 768 and 768 × 1024. Current composition handover: design/FRONTEND_DESIGN_SPEC.md; archival hero specification: design/HOMEPAGE_HERO.md.

## Reference-aligned homepage placement
Desktop introduction: paired images occupy 58% of the content width, followed by 20% negative space and 22% text. The portraits share a bottom edge; the second is smaller, so its top starts lower. The VHT label, three-line heading, existing paragraph and Our vision link sit on the far right. Desktop architecture feature: 22.3% text, 12% gap, 65.7% landscape image, with a 3:2 image ratio; image left aligns with the smaller portrait above. At 900px and below, copy precedes the paired portraits and the architecture feature stacks to preserve readable columns. The mobile portraits retain the stagger and aligned bottom edges. Linen and the lighter heading weight remain unchanged.
