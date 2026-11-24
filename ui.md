# UI / Visual Design Specification

## Art direction

Create an original, premium interior-design editorial. It should feel architectural, tactile, calm and image-led. Avoid a generic agency template, excessive gradients, glassmorphism, neon colours, pill-shaped everything or over-animated cards.

## Temporary brand

`FORMA / INTERIOR STUDIO` is a replaceable demo wordmark, not a real registered brand. Keep brand text in a shared config.

## Colour tokens

Use these as initial design tokens; adjust contrast after testing.

| Token | Hex | Usage |
|---|---|---|
| `canvas` | `#F4F1EA` | Main warm background |
| `surface` | `#FBFAF7` | Cards and form surfaces |
| `ink` | `#292B27` | Main text |
| `muted` | `#74756E` | Secondary text |
| `line` | `#D9D5CB` | Borders and dividers |
| `sand` | `#D7C6AE` | Soft accent |
| `walnut` | `#80674F` | Earthy accent |
| `sage` | `#879080` | Secondary accent |
| `deep` | `#242722` | Dark CTA/footer surfaces |

Do not use colour alone to communicate selection or errors. Pair it with labels, icons or borders.

## Typography

- Display headings: editorial serif with strong but restrained character.
- Body/UI: clean sans-serif with high legibility.
- Use available, properly licensed web fonts or a robust system fallback.
- Keep headings short and allow intentional line breaks only where responsive behavior remains safe.
- Use fluid typography with `clamp()` where appropriate.

## Layout and spacing

- Use a consistent spacing scale based on 4px/8px increments.
- Main content width: approximately 1180–1320px on large screens, with comfortable side gutters.
- Sections should have generous vertical breathing room; vary section composition rather than repeating identical centred blocks.
- Use editorial grids, asymmetric image/text blocks and full-bleed imagery selectively.
- Avoid excessive rounded corners; prefer square or subtly rounded cards.
- Body copy should have readable line length (roughly 55–75 characters where practical).

## Components

### Header
- Wordmark on left; seven nav items and CTA on desktop.
- Sticky behavior; clear active state.
- Mobile drawer with a large, easy-to-tap close/menu control.
- Header height and CTA should not dominate the first screen.

### Buttons
- Primary: dark background, light text, compact arrow icon.
- Secondary: transparent or light background with clear border.
- Text link: understated underline/arrow treatment.
- Minimum interactive target should be about 44×44 CSS pixels.
- Define hover, active, focus-visible and disabled states.

### Cards
- Use strong photography with a consistent aspect-ratio strategy.
- Titles and descriptions must remain readable on mobile.
- Hover motion should be subtle (small image scale or arrow movement); do not make essential content hover-only.

### Form controls
- Visible labels, clear selected state, helper/error text and keyboard support.
- Chip groups need semantic buttons or checkbox/radio inputs, not clickable generic divs.
- Ensure selected chips remain distinguishable in high-contrast environments.

### Floating contact dock
- Small and quiet when minimized; clear, readable panel when expanded.
- Respect mobile safe-area insets and never obscure critical content.

## Image direction

- Warm natural light, honest materials, architectural composition and realistic scale.
- Prioritise wide establishing views, tactile close-ups, detail shots and before/after pairs.
- Avoid images with visible watermarks, mismatched styles or obviously inconsistent architecture.
- Do not use the reference company's images without permission.
- Use local assets and descriptive filenames. Add focal-point handling where the crop matters.

## Responsive behavior

- Mobile: single-column editorial flow; horizontally scrollable chips only when clearly signposted; no hover-only interactions; simplified hero stages; compact dock.
- Tablet: two-column grids where content allows; avoid cramped three-column layouts.
- Desktop: expansive hero and gallery layouts, three-column process/story grids where appropriate.
- Verify around 360, 390, 768, 1024 and 1440 pixels.

## Motion principles

- Motion should clarify progression or add subtle polish, not distract.
- Prefer opacity/transform animations.
- Respect `prefers-reduced-motion` globally.
- Do not force scroll, block browser navigation or trap users in a pinned section.
- All animated experiences must have direct controls or a static alternative.
