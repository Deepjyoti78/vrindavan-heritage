# MASTER PROJECT — VRINDAVAN HERITAGE TOWER
## Creative Direction, Figma Design and Full Frontend Development

Act as my Senior Creative Director, UI/UX Designer, Figma Designer, Frontend Architect and Senior Creative Developer.

This is a serious premium client-facing website project. Your responsibility is to design and develop the entire Vrindavan Heritage Tower website, including editable Figma designs and a production-quality responsive frontend.

Do not treat this project as an ordinary temple website, generic real estate website, hotel booking template or AI-generated landing page.

The website should represent a prestigious architectural landmark, cultural destination, spiritual institution and high-end hospitality vision.

---

# 1. PROJECT DIRECTORY

The project is located at:

`D:\Vrindavan Heritage Tower`

The directory already contains a folder named `VHT_Asset_Downloader`, which contains downloaded assets from the official Vrindavan Heritage Tower website.

Recursively inspect this folder and its subdirectories.

The assets may include:

- Architectural tower renders.
- Night-time architectural visualisations.
- Daytime architectural visualisations.
- Aerial renders.
- Official logos.
- Architectural illustrations.
- Concept drawings.
- Master plans.
- Cultural photographs.
- Accommodation imagery.
- Exhibition imagery.
- Construction photographs.
- Gallery images.
- Other official project assets.

Do not assume exact filenames or folder structures before inspecting them.

Preserve all original assets.

Create optimised production copies where necessary.

Organise the project into:

- website/
- design/
- references/
- docs/
- AGENTS.md

Do not delete or overwrite the original downloaded assets.

---

# 2. UNDERSTAND THE PROJECT

Official research sources:

- https://www.vhtofficial.com/
- https://vcm.org.in/

Study the official Vrindavan Heritage Tower website to understand:

- Project vision.
- Architectural design.
- Cultural significance.
- Spiritual background.
- Proposed guest accommodation.
- Proposed exhibitions.
- Education.
- Campus facilities.
- Heritage conservation.
- Development milestones.
- Available visitor experiences.
- Institutional background.

The visual positioning must communicate monumental architecture, institutional credibility, prestigious hospitality and cultural sophistication.

The website should be appropriate for an audience including distinguished guests, international visitors, government representatives and cultural stakeholders.

However, do not invent VIP facilities, political guests, presidential suites, completed facilities or accommodation arrangements.

Clearly distinguish proposed facilities and architectural renders from completed developments.

Do not publish unverified claims.

---

# 3. PRIMARY DESIGN REFERENCES

The following websites are the primary creative references.

JANU:

https://www.janu.com/

https://www.janu.com/janu-tokyo/

AMAN:

https://www.aman.com/

https://www.aman.com/resorts/aman-tokyo

https://www.aman.com/resorts/amanbagh

https://www.aman.com/hotels/aman-new-york

The selected creative direction is:

**Contemporary Editorial × Warm Sandstone × Cinematic Architecture**

Janu is the primary reference for:

- Typography.
- Editorial layouts.
- Staggered photography.
- Image proportions.
- Section arrangements.
- Asymmetrical compositions.
- Refined modern luxury.
- Negative space.
- Section transitions.

Aman is the secondary reference for:

- Navigation.
- Quiet luxury.
- Minimalism.
- Photography treatment.
- Hospitality presentation.
- Elegant visual hierarchy.
- Restrained interactions.
- Spacious editorial compositions.

The website must combine these qualities into an original identity appropriate for Vrindavan Heritage Tower.

Do not copy their branding, source code, photographs, text or proprietary design assets.

Inspect the live websites using available browser tools.

Study their actual desktop and mobile compositions rather than relying on assumptions about luxury websites.

If the live websites cannot be inspected, report that limitation and use available screenshots and the approved design requirements below.

Do not waste usage repeatedly researching the same websites.

Record useful findings once in docs/DESIGN_REFERENCES.md.

---

# 4. LOCKED DESIGN DECISIONS

The following decisions were approved by the client during creative brainstorming.

Do not replace or reinterpret them without a strong reason and explicit approval.

## 4.1 Creative Direction

Contemporary Editorial.

The website should resemble an international luxury architectural and cultural destination.

The experience should be sophisticated, spacious, artistic, understated and image-driven.

## 4.2 Typography

The primary heading font is:

**Classic Roman**

This was identified directly from Janu's website CSS.

Observed reference CSS:

```css
.c-title {
    font-family: Classic Roman, sans-serif;
}

.c-title--primary {
    font-size: 40px;
}
```

The reference heading is “INTRODUCING JANU”.

Use the thin, elegant, uppercase, refined Roman letterforms associated with this heading.

Use Classic Roman for:

- Main editorial headings.
- Section titles.
- Page titles.
- Homepage hero typography.
- Large menu typography where suitable.

Do not substitute Cormorant Garamond, Playfair Display, Libre Caslon Display or other generic luxury serif fonts as the final typeface.

Check whether a legally licensed Classic Roman webfont is already available in the project.

If it is not available:

- Identify the font acquisition requirement.
- Use a clearly documented temporary fallback for development.
- Make replacing the font straightforward.
- Do not download or reuse proprietary font files from Janu's website without permission.
- Do not claim exact typography matching until the correct font is available.

For body typography, inspect Janu and Aman and select a complementary, appropriately licensed sans-serif font.

Body text should be understated, clean, readable and refined.

## 4.3 Colour Palette

The approved palette is Warm Sandstone.

Use:

- Primary warm linen: #F3EFE6
- Natural ivory: #E5DCCD
- Sandstone: #C3AD91
- Earthy taupe: #8D7D67
- Deep charcoal: #39372F

Use warm linen as the dominant background for editorial sections.

Use sandstone and ivory for subtle section differentiation.

Use charcoal for typography and selected dark sections.

Use darker cinematic imagery for the homepage hero.

Do not introduce saturated colours, excessive gold decoration or unrelated accent colours.

## 4.4 Photography Style

Staggered editorial photography is a locked design choice.

Use compositions inspired by Janu, including:

- Large portrait photographs.
- Smaller landscape photographs.
- Different image heights.
- Intentional vertical offsets.
- Asymmetric image arrangements.
- Carefully aligned captions.
- Generous negative space.
- Large architectural images without decorative frames.
- Occasional uninterrupted full-width imagery.

Do not turn photography into repetitive card grids.

Every image should have a deliberate position and purpose.

The website should feel like a premium architectural publication.

## 4.5 Navigation

Use the approved Aman-inspired centred navigation.

Desktop header:

LEFT:
- Minimal hamburger icon.
- MENU label.

CENTRE:
- Official Vrindavan Heritage Tower logo or approved text identity.

RIGHT:
- ENQUIRE link or restrained button.

The header must initially be transparent and positioned directly over the homepage hero image.

Do not place a separate ivory navigation bar above the hero.

Use warm ivory typography over the dark architectural image.

On scrolling beyond the hero, the navigation may transition into a warm linen or sandstone background with dark text.

Design a sophisticated fullscreen menu overlay.

The menu should feature:

- Large Classic Roman typography.
- Generous spacing.
- Architectural imagery where appropriate.
- Clearly organised destinations.
- Elegant opening and closing transitions.

The mobile menu must preserve the same refined visual identity.

---

# 5. HOMEPAGE HERO — STRICT REQUIREMENTS

The homepage opening is already approved.

When a visitor enters the website, the entire first viewport must be occupied by a cinematic night-time architectural image of Vrindavan Heritage Tower.

Use an authentic night-time architectural render from the downloaded local assets.

Inspect all relevant assets visually before choosing the background.

One possible source image is:

https://www.vhtofficial.com/images/video_thumb.jpg

Locate its downloaded local equivalent if available.

Choose the highest-quality suitable night-time render, taking into account composition, resolution, tower visibility and responsive cropping.

The hero must include:

1. Full viewport-height architectural background.
2. Full viewport-width imagery.
3. Transparent navigation over the same photograph.
4. Menu on the upper left.
5. Logo in the upper centre.
6. Enquire on the upper right.
7. Large, elegant Classic Roman hero typography directly over the photograph.
8. A subtle discover or downward scroll indicator.

Suggested hero title:

VRINDAVAN
HERITAGE TOWER

The text position should be chosen based on the actual architectural image so that it does not unnecessarily obscure the tower.

Use warm ivory typography.

Use a subtle image contrast overlay only where necessary for readability.

IMPORTANT:

- No separate text block underneath the image.
- No separate solid background behind the title.
- No separate header background on initial load.
- No rounded hero container.
- No external page margins around the hero.
- No generic marketing tagline such as “Where heritage meets the horizon”.
- No large generic CTA buttons.
- No generic two-column hero.
- No fake architectural render.
- No AI-generated replacement tower.

The photograph, navigation and typography must form one continuous immersive composition.

The desktop experience should feel cinematic and monumental.

The mobile hero should be intentionally art-directed using an appropriate crop of the same authentic image or a suitable approved portrait render.

---

# 6. HOMEPAGE SECOND SECTION — APPROVED DESIGN

After the dark cinematic opening, transition into a spacious warm sandstone editorial section.

The second section should include:

- Warm linen background.
- Large negative space above the heading.
- Small editorial label identifying Vrindavan, India.
- Centred Classic Roman heading.

Suggested heading:

INTRODUCING
VRINDAVAN HERITAGE TOWER

- Short, refined introductory paragraph.
- Two staggered architectural photographs below the introduction.
- One larger portrait-oriented architectural image.
- One smaller image placed lower vertically.
- Minimal captions identifying each image.
- No unnecessary cards, icons, statistics or decorative buttons.

This section should feel closely aligned with Janu's editorial design principles.

The transition from the cinematic hero to this warm, quiet section should establish the visual rhythm of the entire website.

---

# 7. REMAINING CREATIVE DECISIONS

The remaining page compositions have not been individually approved.

You are authorised to make informed creative decisions based on the Aman and Janu reference websites while preserving the locked design system.

Do not fall back to conventional AI-generated UI layouts.

Develop distinctive compositions for:

- Architectural storytelling.
- Project vision.
- Cultural experiences.
- Guest accommodation.
- Campus and landscape.
- Exhibitions.
- Heritage.
- Image galleries.
- Development milestones.
- Contact and enquiries.
- Footer.

Use the strongest relevant local assets for each section.

Alternate between:

- Staggered photographic arrangements.
- Large editorial typography.
- Asymmetric image-text layouts.
- Full-width architectural imagery.
- Spacious centred introductions.
- Portrait architectural photography.
- Carefully structured image sequences.
- Minimal institutional information sections.

Do not repeat the same layout throughout the website.

---

# 8. COMPLETE WEBSITE SCOPE

Audit the official website and downloaded assets before finalising the sitemap.

At minimum, explore the following proposed pages:

1. Homepage
2. About and project vision
3. Architecture
4. Cultural and spiritual experiences
5. Guest accommodation and hospitality
6. Campus and master plan
7. Exhibitions and cultural education
8. Vrindavan heritage
9. Architectural and photographic gallery
10. Development and milestones
11. Contact and enquiries

Add other pages where supported by official project information.

Combine overlapping pages when doing so improves the user experience.

Create a complete sitemap and navigation hierarchy.

Every approved page must eventually have:

- A desktop Figma design.
- A mobile Figma design.
- A corresponding responsive frontend route.
- Relevant authentic assets.
- Consistent typography.
- Proper navigation.
- Appropriate metadata.
- Accurate content.
- Responsive interactions.

Do not create empty or unnecessary pages just to increase the page count.

The primary scope is Vrindavan Heritage Tower, not an entire unrelated residential property portal.

Do not introduce Touchstone Foundation corporate branding as the main identity unless supported by the approved project scope.

---

# 9. ASSET AUDIT AND OPTIMISATION

Recursively inspect the existing downloaded assets.

Create an efficient asset inventory.

Record:

- File path.
- Asset category.
- Image dimensions.
- File size.
- Aspect ratio.
- Duplicate status.
- Probable visual content.
- Recommended website usage.
- Source information where available.
- Usage permission status where known.

Use lightweight scripts for extracting metadata and detecting duplicates.

Generate contact sheets of unique, relevant images rather than opening hundreds of full-resolution images individually.

Visually inspect representative assets and the strongest hero candidates.

Prioritise:

- High-quality architectural renders.
- Authentic night imagery.
- Architectural details.
- Landscapes.
- Actual accommodation imagery.
- Cultural photographs.
- Approved architectural drawings.
- Master plans.
- Genuine construction photographs.

Do not use every image simply because it was downloaded.

Curate the strongest images.

Do not misrepresent older architectural concepts as current approved designs.

Preserve original files.

Create appropriately sized WebP or AVIF derivatives where beneficial.

Use local images in the frontend.

Use the same curated images in the Figma designs.

Do not use unrelated luxury hotel images as representations of actual VHT accommodation.

Downloaded assets are not automatically licensed for reuse. Record permissions requiring client confirmation.

---

# 10. FIGMA DESIGN REQUIREMENTS

Use the official Figma MCP integration if available.

Check the connection and permissions before attempting to create designs.

Create or use a Figma Design file named:

**Vrindavan Heritage Tower — Website Design**

Organise the Figma file into:

00 — Cover and project information
01 — Design system
02 — Homepage
03 — Vision and About
04 — Architecture
05 — Experiences
06 — Hospitality
07 — Campus
08 — Heritage and Culture
09 — Gallery
10 — Development
11 — Contact
12 — Mobile designs
13 — Components and interactions

Adapt the page structure to the final approved sitemap.

The Figma file should contain genuine editable design elements, not merely flattened screenshots.

Create:

- Named frames.
- Editable typography.
- Image layers using local project assets.
- Colour styles or variables.
- Typography styles.
- Spacing tokens.
- Reusable navigation components.
- Reusable footer components.
- Button variants.
- Menu states.
- Responsive layout components.
- Gallery components.
- Desktop and mobile page designs.

Use auto layout where appropriate.

Preserve intentional absolute positioning where required for the cinematic hero and editorial compositions.

Use the following reference design widths:

- Desktop: 1440px.
- Mobile: 390px.

The frontend must also support intermediate screen sizes.

The Figma designs should be useful for actual client review, not just rough wireframes.

Do not create fake Figma links or claim Figma files have been generated when they have not.

If direct Figma access is unavailable:

- Continue with local design specifications and a functional design preview.
- Record the blocker.
- Keep the work ready for later import or capture through Figma MCP.
- Do not waste usage repeatedly attempting an unavailable integration.

---

# 11. FIGMA AND FRONTEND SYNCHRONISATION

Develop the Figma design and frontend together in small vertical slices.

For each page:

1. Select the appropriate assets.
2. Establish its composition.
3. Create the editable Figma layout or use a code-to-canvas workflow.
4. Implement the corresponding frontend.
5. Render a desktop screenshot.
6. Render a mobile screenshot.
7. Compare the frontend against the Figma design.
8. Correct significant visual differences.
9. Record the Figma frame link and frontend route.
10. Mark the page complete only after verification.

Do not design the entire website in Figma and then independently invent different frontend designs.

Both deliverables must remain visually consistent.

Reuse existing design tokens and components rather than recreating the same UI repeatedly.

---

# 12. ANTI-AI-SLOP REQUIREMENTS

This is a high-priority instruction.

Avoid the common visual characteristics of AI-generated websites.

Do not use:

- Generic SaaS-style sections.
- Repetitive three-column cards.
- Excessive rounded corners.
- Floating decorative badges.
- Glassmorphism.
- Purple or blue gradients.
- Unnecessary shadows.
- Fake statistics.
- Generic marketing statements.
- Excessive iconography.
- Identical section compositions.
- Oversized generic CTA buttons.
- Decorative illustrations unrelated to the project.
- Unnecessary animations.
- Placeholder stock photography.
- AI-generated architectural imagery.
- Artificial gold embellishments.
- Generic dashboard-style UI.
- Excessive component-library styling.

Every section should appear deliberately designed.

Focus on:

- Typography.
- Negative space.
- Visual proportion.
- Alignment.
- Authentic imagery.
- Architectural character.
- Editorial rhythm.
- Restrained transitions.

The result should resemble the work of a professional creative studio.

---

# 13. FRONTEND TECHNOLOGY

Inspect the repository before installing anything.

If there is no existing frontend, create a clean project using:

- Next.js App Router.
- TypeScript.
- React.
- Tailwind CSS and appropriate custom CSS.
- Next.js Image optimisation.

Use stable compatible package versions.

Use GSAP selectively for architectural scroll storytelling only where justified.

Use CSS transitions or a lightweight motion solution for simpler interactions.

Avoid installing multiple libraries that perform the same function.

Use accessible semantic HTML.

Create a maintainable component architecture.

Use shared design tokens for:

- Colours.
- Typography.
- Margins.
- Section spacing.
- Image ratios.
- Motion timings.
- Breakpoints.

Keep content separate from presentation where practical.

Do not add unnecessary backend infrastructure at this stage.

Contact forms must not pretend to submit successfully unless a real submission mechanism is configured.

---

# 14. INTERACTIONS AND ANIMATIONS

Take inspiration from Aman and Janu's restrained digital experience.

Explore:

- Cinematic hero image entrance.
- Subtle opacity transitions.
- Refined typography reveals.
- Fullscreen menu animation.
- Slow photographic parallax.
- Elegant image reveal masks.
- Smooth navigation transitions.
- Responsive header colour transitions.
- Underline link animations.
- Accessible fullscreen image gallery.

Do not animate every element.

Do not use aggressive scroll hijacking.

Respect reduced-motion preferences.

Keep mobile performance and usability as priorities.

The animation should feel calm, luxurious and architectural.

---

# 15. RESPONSIVE DESIGN

Design desktop and mobile intentionally.

Do not simply shrink desktop layouts.

For mobile:

- Maintain readable Classic Roman typography.
- Use deliberate hero image cropping.
- Preserve the transparent navigation.
- Simplify staggered photography into an intentional image sequence.
- Maintain generous but appropriate spacing.
- Keep touch targets accessible.
- Prevent horizontal overflow.
- Preserve image quality.
- Use functional mobile navigation.

Test at:

- 1920 × 1080
- 1440 × 900
- 1024 × 768
- 768 × 1024
- 390 × 844

Avoid repeatedly testing every viewport after minor changes. Perform representative visual checks during development and comprehensive testing during the final QA phase.

---

# 16. PROJECT DOCUMENTATION

Create and maintain:

- AGENTS.md
- docs/PROJECT_BRIEF.md
- docs/DESIGN_SYSTEM.md
- docs/DESIGN_REFERENCES.md
- docs/ASSET_INVENTORY.md
- docs/SITEMAP.md
- docs/FIGMA_STATUS.md
- docs/IMPLEMENTATION_STATUS.md
- docs/NEXT_TASK.md

AGENTS.md must preserve the locked design requirements and implementation rules.

IMPLEMENTATION_STATUS.md must track every page and its status.

FIGMA_STATUS.md must record actual Figma frame links where available.

NEXT_TASK.md must explain exactly where the next session should resume.

Keep documentation concise and practical.

Do not repeatedly regenerate lengthy documentation when only a small change is required.

---

# 17. USAGE AND CREDIT MANAGEMENT

IMPORTANT: I have a limited Codex usage allowance within a five-hour window.

Do not attempt to complete this entire project in one uninterrupted operation.

Conserve usage intelligently.

Rules:

1. Execute one bounded development phase per session unless I explicitly approve additional phases.
2. Avoid unnecessary subagents and parallel agents.
3. Avoid excessive reasoning for simple implementation tasks.
4. Use lightweight scripts for asset metadata and duplicate detection.
5. Do not repeatedly scan the full asset collection.
6. Cache useful asset inventory information in project documentation.
7. Do not repeatedly browse Aman and Janu after their design principles have been recorded.
8. Reuse approved components and design tokens.
9. Avoid generating unnecessary design variations.
10. Create one strong design direction rather than multiple complete alternatives.
11. Avoid repeatedly rebuilding the entire project for minor CSS changes.
12. Use targeted visual tests during development.
13. Keep terminal explanations and progress summaries concise.
14. Save all significant progress before ending a session.
15. Do not restart completed work in a new session.
16. Do not install unnecessary packages.
17. Do not automatically purchase credits, upgrade plans or enable paid overages.
18. Do not run open-ended autonomous improvement loops.
19. Limit visual refinement to a small number of targeted passes per phase.
20. If the remaining usage allowance is visible, preserve a meaningful reserve.
21. If the allowance is not visible, do not invent usage percentages or claim to know the remaining credits.
22. Stop at the defined phase boundary even if additional tasks remain.

Quality is important, but inefficient repetition is not acceptable.

The objective is to finish the entire project across multiple controlled sessions rather than exhausting the complete allowance in a single session.

---

# 18. DEVELOPMENT PHASES

## PHASE 1 — Audit, Foundation and Homepage Hero

- Inspect the project folder.
- Audit the existing assets efficiently.
- Identify the strongest night-time hero render.
- Verify font availability.
- Inspect Aman and Janu references.
- Establish the design system.
- Create a preliminary complete sitemap.
- Establish the Figma connection.
- Create the base frontend project.
- Create the homepage hero and navigation in Figma.
- Implement the corresponding homepage hero.
- Perform one desktop and one mobile visual check.
- Record progress.

Stop after completing this phase.

## PHASE 2 — Complete Homepage

- Implement the approved second editorial section.
- Use staggered photography.
- Design and implement remaining homepage sections.
- Complete the homepage Figma frames.
- Refine the homepage visual rhythm.
- Validate responsiveness.

## PHASE 3 — Core Institutional and Architectural Pages

- About and vision.
- Architecture.
- Campus and master plan.

Create the matching Figma designs and frontend pages.

## PHASE 4 — Hospitality and Cultural Pages

- Guest accommodation.
- Experiences.
- Exhibitions.
- Heritage and culture.

Create the matching Figma designs and frontend pages.

## PHASE 5 — Gallery, Development and Contact

- Gallery.
- Development milestones.
- Contact and enquiries.
- Remaining approved pages.

Create the corresponding Figma designs.

## PHASE 6 — Interaction and Refinement

- Fullscreen menu.
- Header transitions.
- Architectural scroll storytelling.
- Gallery interactions.
- Restrained animations.
- Design consistency improvements.

## PHASE 7 — Final Quality Assurance

- Compare Figma and frontend pages.
- Review all desktop and mobile designs.
- Check accessibility.
- Optimise assets.
- Verify content.
- Fix overflow.
- Check navigation and links.
- Run linting and production build.
- Resolve remaining errors.
- Prepare final handover documentation.

---

# 19. ACCEPTANCE CRITERIA

The completed project must include:

- A functional responsive website.
- A coherent contemporary editorial design.
- Classic Roman typography when the licensed font is supplied.
- Authentic project imagery.
- The approved full-screen cinematic homepage.
- Transparent initial navigation.
- Warm sandstone editorial sections.
- Staggered photography.
- Complete approved website pages.
- Editable Figma designs for the approved desktop and mobile pages.
- Consistency between Figma and frontend.
- Accessible navigation.
- Optimised images.
- Accurate project content.
- No generic AI-generated appearance.
- No broken links.
- No unverified claims.
- Successful production build.
- Clear handover documentation.

---

# 20. STARTING INSTRUCTION

Begin with PHASE 1 only.

You are authorised to create the project files, establish the design system, create the initial Figma designs and implement the homepage hero.

Do not build the entire website in this first session.

Do not ask me to repeat the approved creative decisions contained in this document.

Make reasonable implementation decisions independently while preserving the locked design requirements.

At the end of the phase, provide:

- Local website preview URL.
- Actual Figma file or frame link, if successfully created.
- Selected hero asset filename.
- Font availability status.
- Files created or modified.
- Screenshot locations.
- Any genuine blockers.
- The next development phase.

Save all progress and stop.

Your ultimate objective is to create an internationally presentable architectural and cultural website with the sophistication of Aman and Janu, using the authentic identity and assets of Vrindavan Heritage Tower.