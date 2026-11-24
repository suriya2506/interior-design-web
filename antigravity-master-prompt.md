# MASTER INSTRUCTION — Build an Original Premium Interior Design Website

You are the lead product designer and senior frontend engineer. Build a polished, responsive, multi-page interior-design studio website for a fictional/demo brand. This is a portfolio sample, inspired by the *quality of storytelling and interactive structure* described in the supplied reference notes. It must have its own identity. Do not clone a competitor's exact layout, copy, logo, contact information, photography, code or portfolio claims.

## 1. First: inspect, plan, and protect the project

1. Inspect the existing repository before changing anything. Identify its framework, package manager, scripts, installed dependencies and current implementation.
2. Preserve any working code. Do not overwrite or delete unrelated files.
3. If the repository is empty, scaffold the stack specified in `tech-stack.md` using current stable, mutually compatible versions. Do not guess obsolete version numbers.
4. Read all project Markdown instructions: `tech-stack.md`, `ui.md`, `pages-and-sections.md`, `interactions.md`, `architecture.md`, `content-and-assets.md`, `quality-seo-accessibility.md`, `implementation-roadmap.md` and `acceptance-checklist.md`.
5. Before coding, provide a short implementation plan, identify any missing assets or credentials, and state which stage you will build first. Do not ask questions that can be handled with a clearly marked placeholder.
6. Work incrementally. Complete only the current stage, run relevant checks, report changed files and known issues, and stop for review before moving to the next major stage.

## 2. Product goal

Create a premium, editorial, image-led interior-design website that demonstrates:

- A cinematic five-stage room-assembly hero.
- A clear studio philosophy and residential/commercial entry cards.
- Three expandable service pillars containing twelve service links.
- An interactive room-detail explorer with three numbered hotspots.
- A style-direction selector that updates a material moodboard.
- A sample case-study story.
- A stateful project brief builder that prepares a WhatsApp message.
- A studio note and four-stage design/execution process.
- A four-question FAQ accordion.
- An editorial journal preview and final conversion banner.
- Persistent navigation, a minimizable contact dock and a multi-column footer.

The website should feel like a considered architecture/interior-design editorial, not a generic SaaS template. Use strong photography, calm typography, disciplined spacing, carefully chosen motion and restrained colours.

## 3. Brand and factual-content rules

- Temporary brand: `FORMA / INTERIOR STUDIO`. Keep it in one central configuration/content file so it can be replaced easily.
- Treat all projects, case studies, reviews and team details as illustrative demo content unless genuine information is supplied.
- Clearly label the sample case study as `ILLUSTRATIVE CONCEPT` or `DEMO PROJECT`.
- Never invent real customer testimonials, certifications, awards, years in business, completed-project counts, office address, phone number or email.
- Do not copy 4D Interiors' phone number, address, social links, exact phrases or photographs. Use placeholders such as `[STUDIO_PHONE]`, `[STUDIO_EMAIL]`, `[CITY]`, `[STUDIO_ADDRESS]` and `[INSTAGRAM_URL]`.
- Keep contact details and WhatsApp configuration in one typed config module. If a valid WhatsApp number has not been supplied, show a clearly marked demo/contact placeholder or disable the action with helpful copy. Do not silently route enquiries to someone else's number.
- Do not create dozens of thin locality landing pages or keyword-stuffed hidden links. The footer may include an expandable `Published pages` / `Areas served` directory, but only link to real pages with unique, useful content.

## 4. Required page map

Implement these routes, with shared layout and navigation:

- `/` — Home.
- `/services` — service overview and service detail links.
- `/services/[slug]` — reusable service-detail template for the twelve services.
- `/gallery` — filterable project gallery.
- `/projects/[slug]` — project detail template. Demo content must be clearly labelled.
- `/studio` — studio/about page.
- `/process` — detailed design process page.
- `/journal` — journal listing.
- `/journal/[slug]` — article detail template.
- `/contact` — project brief and contact information.

A custom 404 page is also required. If the existing project architecture cannot support a route cleanly, explain the constraint and propose the nearest maintainable alternative before simplifying.

## 5. Global persistent elements

### Header and navigation

- Desktop: wordmark on the left; seven links in the center/right area — Home, Services, Gallery, Studio, Journal, Contact and Our process; primary `Start a project` CTA at the right.
- Use a sticky header. It may begin transparent over the hero if contrast remains accessible, then adopt a solid/light surface after scrolling.
- Clearly indicate the active route.
- Mobile: accessible menu button opens a drawer or full-screen menu. Support Escape to close, focus management, visible focus styles and body-scroll locking where appropriate.
- Use smooth in-page anchors only where they improve navigation; do not hijack normal page scrolling.

### Floating contact dock

- Persistent bottom-right `LET'S TALK` dock on desktop and a compact accessible equivalent on mobile.
- It can expand/minimize. Expanded panel has `Call the studio` and `Start a WhatsApp conversation` actions.
- Read number and URL from the central configuration. When values are placeholders, do not produce fake working contact links.
- Ensure the dock does not cover form submit buttons, mobile navigation, cookie notices or important content. Include an accessible label and keyboard support.

### Footer

- Multi-column layout: brand summary, navigation, services, configurable contact information and social links.
- Include a collapsible `All published pages` / `Areas served` drawer. Populate it only with actual implemented routes or verified area pages. Do not fabricate 50+ landing pages.
- Include copyright and links to privacy/terms placeholder pages or clearly documented future additions. Never claim that a legal policy exists if the route is not implemented.

## 6. Homepage: implement this exact high-level flow

### Section 00 — The Making of a Room (five-stage hero)

- Section kicker: `00 / ILLUSTRATIVE DESIGN CONCEPT`.
- Heading direction: `An empty room. A little possibility.` Use original copy; do not reproduce competitor wording exactly.
- Create five progressive room states: `Empty room`, `Floor`, `Wall finishes`, `Ceiling & light`, `Furniture & décor`.
- Desktop: scroll-driven or pinned progression is acceptable only if it stays smooth, does not trap the user and has a non-scroll alternative. Visitors must also be able to choose a stage using accessible progress pills/buttons.
- Show current stage and clear progress.
- Include `Scroll to explore` and `Skip to the website` anchor.
- If using preloading, make it non-blocking, show image progress, handle failures and expose a skip action. Never keep visitors stuck behind a preloader.
- Use five local image assets or a well-designed fallback. Do not rely on random remote URLs. Use `next/image` or the equivalent image optimisation method.
- Mobile: replace complex pinning with a swipe/tap stage selector or a simple staged carousel.

### Section 01 — The Way We See It

- Kicker `01 / THE WAY WE SEE IT`.
- Concise original studio philosophy.
- Two large visual entry cards: residential warmth/everyday living and light/texture/atmosphere or commercial spaces.
- CTA to the gallery.

### Section 02 — Our Practice (services accordion)

- Kicker `02 / OUR PRACTICE` and a short introduction.
- Three expandable category rows, twelve services total:
  - `Spaces for living`: Home interiors, Modular kitchens, Complete interiors, Luxury interiors.
  - `Spaces for working`: Aluminium partitions, Glass partitions, Shop fittings, Commercial interiors.
  - `Details that finish it`: False ceilings, Wooden ceilings, Wallpaper & finishes, Lighting design.
- Each service links to `/services/[slug]` and has a distinct short description.
- Only one accordion panel needs to remain open at a time. Use semantic buttons and `aria-expanded` / `aria-controls`.

### Interactive room detail explorer — The Details Make the Room

- A sample room image with three numbered, keyboard-accessible hotspots.
- Each hotspot selects a detail panel containing a number, detail title, short explanation and related service link.
- Example topics: layered lighting, considered storage, material transitions. Keep content illustrative.
- Provide a mobile-friendly list/selector alternative; do not rely on tiny image pins alone.

### Find Your Starting Point — style selector and moodboard

- Three selectable styles: `Warm minimal`, `Modern contrast`, `Rooted & natural`.
- Selecting a style visibly updates the active state, short description and three material/colour swatches.
- Example swatches can be walnut / warm ivory / woven linen, but make them data-driven per style.
- Add the note: colour on screen is illustrative; physical samples should be reviewed before final selection.
- Persist the selected style in page state and inject it into the project brief form.

### From Brief to Design — case-study story card

- Use a single illustrative residential concept, explicitly labelled `ILLUSTRATIVE CONCEPT`.
- Three-column story: `The brief`, `The approach`, `The details`.
- Use original demo copy. Do not claim it is a real client project.
- CTA to the relevant gallery/project collection.

### Let's Make It Yours — project brief builder

Create a functional, validated form/configurator with:

- Property type, single select: Apartment, Independent home, Office, Shop/showroom, Other.
- Town/neighbourhood text field.
- Rooms/work required, multi-select: Living room, Kitchen, Bedroom, Complete interiors, Ceiling & lighting, Commercial space.
- Budget range: To be discussed, Under ₹3 lakh, ₹3–6 lakh, ₹6–12 lakh, Above ₹12 lakh.
- Preferred timeline: Flexible, Within 1 month, 1–3 months, 3–6 months, Planning ahead.
- Optional notes field for room dimensions and requirements.
- Selected design style automatically populated from the moodboard. The user can still change it in the form if desired.
- `Review my project brief` action generates a readable message and opens WhatsApp only when a valid configured business number exists.
- URL-encode the message using `encodeURIComponent`. Do not expose secrets. Do not claim the message was sent; WhatsApp merely opens with a prefilled draft for the visitor to review and send.
- Show an on-page review/summary before opening WhatsApp. Validate required fields and provide clear errors.
- Add a fallback `Copy brief` action and a placeholder contact message when WhatsApp configuration is missing.

### Section 03 — A Note From the Studio / process

- Studio note headed around the theme `Good interiors begin with a good conversation` (write original final copy).
- Links to Studio and Our process.
- Four process steps: `Listen`, `Explore`, `Define`, `Create` with one concise explanation each.

### Before We Begin — FAQ

Four accessible accordion questions:
1. Where is the studio located? — use configurable placeholder location and state that visits should be arranged in advance.
2. Can I discuss a single room? — explain that small scopes can be discussed, subject to studio policy.
3. What should I share for a quotation? — location, property type, room list, approximate dimensions, timeline and inspiration references.
4. Are prices and completion dates fixed online? — explain that a written estimate depends on site details, scope and selected materials.

Do not make legal, contractual or guaranteed pricing claims.

### Section 04 — The Notebook / journal

- Three editorial article cards with numbered labels, categories, titles, summaries and links.
- Add `Open the journal` CTA.
- Demo article content should be useful and original, not filler.

### Final conversion banner

- Strong visual, concise closing headline and `Discuss your space` CTA linking to `/contact` or the project brief anchor.

## 7. Other page requirements

- Services page: group and explain all twelve services, with links to individual detail routes.
- Service detail: title, intro, relevant image, what is included, related services, FAQ (where useful) and enquiry CTA.
- Gallery: filter chips for Residential, Commercial and Details/Finishes; project cards; accessible lightbox or detail links; empty state if a filter has no items.
- Project detail: overview, project type, style, illustrative/demo label, image sequence, brief/approach/details and related projects.
- Studio: philosophy, studio note, values and team section only if real information is available; otherwise avoid invented named people.
- Process: explain Listen, Explore, Define, Create in more depth and show what a client should prepare.
- Journal: listing with category filter and article detail template.
- Contact: project brief builder, configurable contact information, location/map placeholder and FAQ. Do not embed a fake map or fabricated address.

## 8. Engineering requirements

- Follow `tech-stack.md` and `architecture.md`.
- Use TypeScript with strict types. Avoid `any` unless there is a documented reason.
- Use reusable components and data-driven content for services, projects, articles, styles and contact details.
- Keep content/configuration separate from presentation.
- Avoid unnecessary dependencies. Use GSAP only for the room-assembly scroll sequence if required; use CSS transitions for simpler interactions.
- Do not add Three.js or a heavy 3D engine unless an actual 3D scene is requested and assets/performance justify it. The five-stage image transformation is sufficient for the first version.
- Do not add a backend/database/authentication for this frontend demo.
- Keep all external links safe (`rel="noopener noreferrer"` when appropriate).
- Use semantic HTML, reusable buttons/links and accessible form labels.
- Respect `prefers-reduced-motion` and provide non-motion alternatives.
- All visible controls must work. No decorative button may pretend to submit, navigate or open a modal when it does nothing.
- Add meaningful loading, empty, error and success states where relevant.

## 9. Responsive, visual and motion quality

- Design from mobile upward, but give desktop a refined editorial composition.
- Test widths around 360px, 390px, 768px, 1024px and 1440px.
- Prevent horizontal overflow, clipped headings and overlapping floating elements.
- Use a consistent type scale, spacing scale, grid, borders, radii and button hierarchy from `ui.md`.
- Keep text readable over photography using overlays or separate text panels.
- Use generous negative space, asymmetric layouts where appropriate, large imagery and restrained colour.
- Animations should be short and purposeful. Do not animate every element. Avoid scroll-jacking and forced scrolling.

## 10. Quality gates before declaring completion

Run the repository's available checks: lint, typecheck, build and tests. If a script is missing, state that fact instead of claiming it ran. Resolve console errors, broken routes, missing keys, type errors and obvious layout problems.

Manually verify:
- Every navigation item and CTA points to a real route or anchor.
- All service links work.
- Hero stage controls work with mouse, keyboard and touch.
- Hotspots and accordions work accessibly.
- Moodboard selection updates the project brief.
- Form validation works and the generated WhatsApp message is correct and URL-encoded.
- Missing contact configuration does not create a false external link.
- Gallery filters, project links and journal links work.
- Mobile menu and contact dock do not block content.
- Reduced-motion mode remains usable.
- All important images have appropriate alt text or are correctly decorative.

## 11. Required working method and reporting

Build in stages exactly as described in `implementation-roadmap.md`:

- Stage 0: inspect repository and propose plan only.
- Stage 1: scaffold/design tokens/shared layout/header/footer and placeholder routes.
- Stage 2: homepage static content and responsive layout.
- Stage 3: interactive hero, service accordion, hotspots, moodboard and project brief.
- Stage 4: secondary pages and data-driven detail templates.
- Stage 5: accessibility, SEO, performance and responsive QA.

After each stage, report:
1. What was implemented.
2. Files created/modified.
3. Commands/checks run and results.
4. Known limitations or missing assets/configuration.
5. The exact next stage awaiting approval.

Do not silently skip stages, invent test results, or claim completion while required controls are non-functional. Begin with Stage 0 only.
