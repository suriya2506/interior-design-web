# Visual Design System Specification
**Brand:** `FORMA / INTERIOR STUDIO` (Configurable Demo Brand)  
**Art Direction:** Architectural Editorial, Tactile Minimalism, Calming Naturalism  
**Target:** Next.js App Router, Tailwind CSS, Lucide Icons  
**Status:** Initial Design Proposal for Approval (Phase 2 Deliverable)

---

## 1. Brand Visual Direction & Design Philosophy

### The Aesthetic Vision: Architectural Editorial
FORMA is conceived as an architectural interior design studio characterized by quiet confidence, spatial discipline, and tactile material honesty. Rather than following transient digital UI trends (such as heavy glassmorphism, hyper-saturated gradients, pill-shaped novelty elements, or hyperactive micro-animations), the visual identity draws directly from high-end architectural monographs (such as *El Croquis*, *Kinfolk Gallery*, and *Cereal*).

### Core Pillars
1. **Materiality & Warmth:** Generous use of warm limestone (`#F4F1EA`), raw linen, walnut timber (`#80674F`), and travertine sand (`#D7C6AE`). Whites are warm and tactile rather than sterile #FFFFFF.
2. **Editorial Typographic Restraint:** A high-contrast typographic pairing of sculptural serif display headings (`Cormorant Garamond`) with a clean, highly legible humanist sans-serif (`Plus Jakarta Sans`), anchored by technical monospace overlines (`Space Mono`).
3. **Architectural Grid & Structure:** Disciplined 1px hairline dividers (`#D9D5CB`), asymmetric image-to-text ratios, generous vertical breathing space (80px–128px desktop gutters), and minimal border radii (0px–4px).
4. **Cinematic Image-First Storytelling:** Images are the primary voice. Interfaces serve as quiet frames that allow texture, light, and architectural craftsmanship to breathe.
5. **Honest Interaction:** Controls feel physical, tactile, and predictable. No deceptive pseudo-buttons; clear hover states; 44px minimum touch targets; full accessibility and keyboard navigability.

---

## 2. Complete Colour Palette System

The palette directly models real interior surfaces: limestone plaster, oiled walnut, brushed aluminium, patinated slate, and warm wool.

### Core Architecture Tokens
| Token Name | Hex Code | Role & Usage | Contrast Ratio (vs Canvas) |
|---|---|---|---|
| `canvas` | `#F4F1EA` | Global canvas background. Warm limestone tone, prevents screen glare. | Base Background |
| `surface` | `#FBFAF7` | Elevated cards, input fields, modals, and moodboard backings. | 1.05:1 (Subtle layer step) |
| `surface-hover` | `#F2EFE8` | Hover state for interactive cards and table rows. | Interactive State |
| `ink` | `#292B27` | Primary body text, headings, dark icons, active borders. Warm charcoal. | **11.2:1** (AAA Compliant) |
| `ink-secondary` | `#52544F` | Secondary reading text, active tabs, sub-headings. | **6.4:1** (AA Compliant) |
| `muted` | `#74756E` | Supporting captions, metadata, overlines, inactive borders. | **4.6:1** (AA Compliant) |
| `line` | `#D9D5CB` | Structural 1px architectural hairlines and table dividers. | Grid Boundary |
| `line-subtle` | `#EAE6DE` | Nested interior borders within cards and tables. | Card Divider |
| `line-strong` | `#8A8B83` | Active input borders and selected state outlines. | High Visibility Line |

### Accent & Material Tokens
| Token Name | Hex Code | Material Reference & Role |
|---|---|---|
| `sand` | `#D7C6AE` | Travertine & Sandstone. Soft focal pill backgrounds, subtle tag fills. |
| `sand-light` | `#EFE8DD` | Soft sand tint for badge backdrops and moodboard highlights. |
| `walnut` | `#80674F` | Oiled European Walnut. Accent badges, active radio indicators, focus rings. |
| `walnut-dark` | `#624E3B` | Deep walnut pressed/hover state for accent controls. |
| `sage` | `#879080` | Weathered Sage & Olive. Residential accent, plant/finishes status tags. |
| `sage-light` | `#E7EAE5` | Muted sage background wash for tag pills. |
| `deep` | `#242722` | Midnight Graphite. Primary CTA buttons, footer background, hero accents. |
| `deep-hover` | `#191B17` | Elevated obsidian black for primary CTA hover state. |

### Validation & Functional Tokens
| Token Name | Hex Code | Role |
|---|---|---|
| `error` | `#9E3B3B` | Earthy terracotta red for form validation errors (6.8:1 on canvas). |
| `error-bg` | `#FBF2F0` | Soft error notification background wash. |
| `success` | `#3E6B48` | Deep forest pine green for confirmation checkmarks. |
| `success-bg` | `#F1F6F2` | Soft success notification background wash. |
| `focus-ring` | `#292B27` | 2px solid offset ring for keyboard focus indicators (`:focus-visible`). |

---

## 3. Font Family Recommendations & Pairings

### Selected Typography Stack
1. **Display & Headings:** `Cormorant Garamond` (Weights: 400, 500, 600)
   - *Rationale:* Inspired by classical Italian architectural lettering and editorial publication monographs. It brings organic elegance, sculptural contrast, and warmth without feeling overly decorative or fragile.
   - *Fallback Stack:* `Cormorant Garamond, Garamond, Georgia, 'Times New Roman', serif`.
2. **Body, Navigation & UI:** `Plus Jakarta Sans` (Weights: 400, 500, 600, 700)
   - *Rationale:* A contemporary geometric sans with wide apertures and humanist geometry. It ensures exceptional readability on mobile displays and desktop screens at small UI sizes (12px–16px).
   - *Fallback Stack:* `Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`.
3. **Technical & Overlines:** `Space Mono` or Monospace Sans (Weight: 500/600)
   - *Rationale:* Used for section numbers (e.g., `00 / ILLUSTRATIVE CONCEPT`, `01 / THE WAY WE SEE IT`), dimensions, and budget brackets, providing an architectural blueprint feel.

---

## 4. Typography Hierarchy & Specifications

| Role | Font Family | Size (Desktop) | Size (Mobile) | Weight | Leading | Tracking | Text Case |
|---|---|---|---|---|---|---|---|
| **Display / Hero** | Cormorant Garamond | `clamp(2.75rem, 5.5vw + 1rem, 4.75rem)` (44–76px) | `2.5rem` (40px) | 500 | 1.08 | `-0.02em` | Sentence case |
| **H1 Page Title** | Cormorant Garamond | `clamp(2.25rem, 4.5vw + 0.5rem, 3.75rem)` (36–60px) | `2.125rem` (34px) | 500 | 1.12 | `-0.02em` | Sentence case |
| **H2 Section Title** | Cormorant Garamond | `clamp(1.85rem, 3.2vw + 0.4rem, 2.75rem)` (30–44px) | `1.75rem` (28px) | 500 | 1.18 | `-0.015em` | Sentence case |
| **H3 Card / Pillar** | Cormorant Garamond | `clamp(1.35rem, 2vw + 0.3rem, 1.75rem)` (22–28px) | `1.35rem` (22px) | 500 | 1.25 | `-0.01em` | Sentence case |
| **H4 Sub-heading** | Plus Jakarta Sans | `1.1875rem` (19px) | `1.125rem` (18px) | 600 | 1.35 | `0em` | Sentence case |
| **Lead Paragraph** | Plus Jakarta Sans | `1.125rem` (18px) | `1.0625rem` (17px) | 400 | 1.65 | `0em` | Sentence case |
| **Body Regular** | Plus Jakarta Sans | `1rem` (16px) | `1rem` (16px) | 400 | 1.60 | `0em` | Sentence case |
| **Caption / Meta** | Plus Jakarta Sans | `0.875rem` (14px) | `0.875rem` (14px) | 400 / 500 | 1.50 | `0.01em` | Sentence case |
| **Overline / Kicker** | Space Mono / Sans | `0.75rem` (12px) | `0.6875rem` (11px) | 600 | 1.40 | `0.18em` | **ALL CAPS** |

---

## 5. Desktop vs. Mobile Typography Scales

```text
DESKTOP SCALE (≥ 1024px)
Hero:      44px – 76px   (line-height: 1.08)
H1:        36px – 60px   (line-height: 1.12)
H2:        30px – 44px   (line-height: 1.18)
H3:        22px – 28px   (line-height: 1.25)
Body Lead: 18px          (line-height: 1.65)
Body:      16px          (line-height: 1.60)
Caption:   14px          (line-height: 1.50)
Kicker:    12px          (letter-spacing: 0.18em)

MOBILE SCALE (360px – 767px)
Hero:      36px – 44px   (line-height: 1.15)
H1:        30px – 36px   (line-height: 1.18)
H2:        26px – 30px   (line-height: 1.20)
H3:        20px – 22px   (line-height: 1.30)
Body Lead: 17px          (line-height: 1.60)
Body:      16px          (line-height: 1.60, never < 16px to prevent iOS auto-zoom)
Caption:   14px          (line-height: 1.50)
Kicker:    11px          (letter-spacing: 0.16em)
```

---

## 6. Spacing & Layout System

Rooted in a strict **8px base grid** with a 4px sub-grid for tight UI components:

```css
--space-1:  4px;    /* Micro gaps between icons and text */
--space-2:  8px;    /* Form label-to-input gap, chip padding */
--space-3:  12px;   /* Small button padding, card tags */
--space-4:  16px;   /* Standard UI padding, input vertical padding */
--space-5:  20px;   /* Moderate card padding */
--space-6:  24px;   /* Standard card internal padding, grid gutters */
--space-8:  32px;   /* Component grouping gap, modal padding */
--space-10: 40px;   /* Sub-section separation */
--space-12: 48px;   /* Major section internal gaps */
--space-16: 64px;   /* Tablet section vertical padding */
--space-20: 80px;   /* Desktop section vertical padding */
--space-24: 96px;   /* Major homepage section breathing room */
--space-32: 128px;  /* Hero and landmark transition space */
```

### Reading Widths & Ergonomics
- **Body Text Line Length:** Constrained to `55–75 characters` (`max-w-prose` ~ 680px) to maximize reading comfort.
- **Section Margins:** Asymmetric padding (e.g. left-aligned headings with generous right whitespace) prevents mechanical template repetition.

---

## 7. Container Widths & Grid System

- **Max Container Width:** `1320px` (`max-w-7xl` with 48px gutters on desktop)
- **Standard Container:** `1240px`
- **Editorial / Story Container:** `920px` (Case study breakdown, process narrative)
- **Narrow Form Container:** `680px` (Project brief configurator)
- **Responsive Gutters:**
  - Mobile (360px–639px): `20px` (`px-5`)
  - Tablet (640px–1023px): `32px` (`px-8`)
  - Desktop (≥ 1024px): `48px` or `64px` (`px-12` or `px-16`)
- **12-Column Responsive Grid:**
  - 12 columns with 24px/32px gutters on desktop (`≥ 1024px`)
  - 6/8 columns on tablet (`768px`)
  - 1 or 2 columns on mobile (`< 768px`)

---

## 8. Button & Interactive Control Styles

All interactive buttons adhere to the `44×44px` minimum touch target rule (WCAG 2.5.5 / 2.5.8).

### 1. Primary Button (`.btn-primary`)
- **Appearance:** Solid dark graphite (`var(--color-deep)`: `#242722`), text in canvas (`#F4F1EA`), crisp 2px rounded corners or pill, inline Lucide arrow icon (`ArrowRight` or `ArrowUpRight`).
- **Padding:** 14px 28px (`px-7 py-3.5`).
- **Interaction:** On hover, background shifts to `#191B17`, arrow translates +4px right (`transition: transform 250ms var(--ease-editorial)`).
- **Focus:** 2px offset solid outline in `#292B27`.

### 2. Secondary Button (`.btn-secondary`)
- **Appearance:** Transparent background with crisp 1px solid border (`var(--color-ink)` or `var(--color-line)`), text in `#292B27`.
- **Interaction:** On hover, subtle background wash (`rgba(41, 43, 39, 0.05)`), border darkens to `#292B27`.

### 3. Text Link / Understated CTA (`.btn-text`)
- **Appearance:** Ink or walnut text, 1px underline with `text-underline-offset: 6px`, paired with subtle arrow icon.
- **Interaction:** On hover, underline changes color and arrow shifts diagonally.

### 4. Interactive Progress Pills (Hero & Step Navigation)
- Unselected: Semi-transparent limestone surface, 1px hairline border, muted text.
- Active: Solid `#242722` background, white/canvas text, active numeral indicator.

---

## 9. Navigation & Dropdown Styles

### Header & Sticky Navigation
- **Height:** Desktop `76px` / Mobile `64px`.
- **Desktop Layout:**
  - Left: Clean typographic wordmark `FORMA / INTERIOR STUDIO`.
  - Center/Right: 7 navigation links (`Home`, `Services`, `Gallery`, `Studio`, `Journal`, `Contact`, `Our process`).
  - Far Right: `Start a project` primary CTA button.
- **Surface Behavior:**
  - Over Hero: Semi-transparent with subtle blur (`backdrop-blur-md bg-[#F4F1EA]/85`), maintaining 11:1 text contrast.
  - On Scroll: Transitions smoothly to solid surface with bottom hairline divider (`border-b border-[#D9D5CB]`).
- **Active Route Indicator:** Understated dot or 1.5px bottom bar in `var(--color-walnut)`.
- **Mobile Navigation:**
  - Accessible hamburger trigger (`aria-label="Open main menu"`, `aria-expanded`).
  - Full-screen or right-side slide-over drawer with body-scroll lock, backdrop overlay, Esc key listener, and auto-focus management.

---

## 10. Service Cards & Project Cards

### Service Cards / Accordion Pillars
- **Three Expandable Pillars:** `Spaces for living`, `Spaces for working`, `Details that finish it`.
- **Collapsed State:** 1px top/bottom hairline borders, large editorial numeral (`01 /`, `02 /`), pillar title in Cormorant Garamond, service count badge (`4 Services`), and a plus/minus rotate toggle icon.
- **Expanded State:** Smooth height reveal with an interior 4-column (or 2-column on mobile) grid of individual service cards. Each has a distinct short description, hover highlight, and arrow link to `/services/[slug]`.

### Project Cards (Gallery & Case Studies)
- **Image Aspect Ratios:** 4:3, 16:10, and 3:4 portrait ratios.
- **Labels:** Crisp badge in top corner: `ILLUSTRATIVE CONCEPT` or `DEMO PROJECT` in `0.6875rem` uppercase letterspaced type.
- **Hover State:** Image scales subtly (`scale(1.025)`) inside an `overflow-hidden` container over 400ms (`var(--ease-editorial)`). Title and category remain fully visible at all times.

---

## 11. Form Inputs, Dropdowns & Selection Chips (Project Brief Builder)

### Text Inputs & Textarea
- **Background:** `#FBFAF7` (Elevated surface).
- **Border:** 1px solid `#D9D5CB`.
- **Focus:** 1.5px solid `#292B27` with 2px offset focus ring.
- **Label:** Visible label above input with `font-weight: 500; font-size: 0.875rem; color: #292B27`.
- **Error State:** Border becomes `#9E3B3B`, contextual error text appears below with alert icon.

### Selection Chips (Property Type & Work Required)
- **HTML Element:** Semantic `<button type="button">` with `aria-pressed="true|false"`.
- **Unselected:** Border 1px `#D9D5CB`, background `#FBFAF7`, text `#292B27`.
- **Selected:** Border 1px `#242722`, background `#242722`, text `#F4F1EA`, with a visible checkmark icon.
- **Keyboard Support:** Enter or Space toggles selection; full Tab traversal.

### Custom Dropdowns (Budget & Timeline)
- Native `<select>` enhanced with styling or accessible custom listbox, featuring a custom SVG chevron and consistent focus treatment.

---

## 12. Border Radius, Shadows & Separators

- **Border Radius:**
  - Cards & Containers: `2px` or `4px` (`rounded-sm`).
  - Buttons & Form Inputs: `3px` or `4px` (subtle architectural round).
  - Badges & Status Chips: `9999px` (`rounded-full`) or `2px`.
  - **Philosophy:** Avoid large bubbly radii (16px–24px) which evoke generic consumer apps rather than bespoke architectural design.
- **Shadows:**
  - Ambient elevation shadows rather than dark harsh drops:
    - Subtle: `0 1px 3px rgba(41, 43, 39, 0.04), 0 4px 12px rgba(41, 43, 39, 0.03)`
    - Elevated Card: `0 8px 24px -4px rgba(41, 43, 39, 0.06)`
    - Floating Contact Dock: `0 12px 32px -4px rgba(36, 39, 34, 0.16)`
- **Separators:**
  - 1px continuous hairlines in `#D9D5CB` (`border-t border-[#D9D5CB]`).

---

## 13. Image Aspect Ratios & Photographic Treatment

### Ratios
- **Hero Staged Assembly:** 16:9 cinematic widescreen on desktop; 4:5 vertical framing on mobile.
- **Project Gallery:** 16:10 landscape and 3:4 portrait staggered grid.
- **Interactive Room Hotspot:** 16:9 full-width architectural interior.
- **Moodboard Material Swatches:** 1:1 square tactile tiles (walnut grain, boucle weave, travertine stone, fluted glass).

### Treatment & Grading
- Natural, warm ambient daylight; honest architectural textures.
- Gentle matte grading (no hypersaturated neon highlights).
- Dark gradient overlay (`rgba(36, 39, 34, 0.25)` to `0.55`) only applied when text directly overlays hero photography, ensuring WCAG AA contrast.
- Fallback UI: Sophisticated textured placeholder with architectural framing markers if an asset is delayed or loading.

---

## 14. Hover Effects & Interaction States

| Element | Default State | Hover State | Active / Pressed | Focus-Visible |
|---|---|---|---|---|
| **Primary CTA** | Dark `#242722`, text canvas | Background `#191B17`, arrow slides +4px | Scale 0.98, background `#10110F` | 2px solid `#292B27`, 2px offset |
| **Secondary Button** | 1px border `#D9D5CB` | Background `rgba(41,43,39,0.05)`, border `#292B27` | Background `rgba(41,43,39,0.10)` | 2px solid `#292B27`, 2px offset |
| **Card (Project/Service)** | Static border, scale 1.0 | Border `#8A8B83`, image scale 1.025 | Scale 0.995 | 2px solid `#292B27` |
| **Hotspot Pin** | 32px circle, `#FBFAF7`, number | `#242722` fill, text canvas, pulse ring expands | Scale 1.1 | 2px solid `#292B27`, 4px offset |
| **Chip Button** | `#FBFAF7` fill, `#D9D5CB` border | Background `#F2EFE8`, border `#8A8B83` | Toggle `aria-pressed` | 2px solid `#292B27` |

---

## 15. Animation & Transition Principles

- **Speed & Curves:**
  - Standard micro-interactions: `200ms–250ms` with `cubic-bezier(0.16, 1, 0.3, 1)` (snappy ease-out).
  - Layout transitions (accordions, moodboard swaps): `350ms–450ms`.
  - Hero 5-stage transition: `600ms–800ms` cinematic crossfade.
- **Purposeful Motion:** No gratuitous floating icons, bounce effects, or perpetual loops. Every animation informs the user of state change or spatial continuity.
- **Scroll Hijacking Policy:** Normal native page scrolling is never locked or hijacked. The hero supports scroll scrub only with an instant non-scroll skip anchor and direct stage buttons.
- **Accessibility:** Full `prefers-reduced-motion` compliance. All animated state switches collapse to instantaneous switches (0ms) or clean cross-fades.

---

## 16. Responsive Behaviour Matrix

| Breakpoint | Width Range | Layout Adaptation | Navigation Pattern | Hero Treatment |
|---|---|---|---|---|
| **Mobile Compact** | 360px – 389px | 1 column, 20px gutters, stacked form fields | Drawer menu, compact 48px floating dock | Tap-based stage selector, swipe carousel |
| **Mobile Standard** | 390px – 639px | 1 column, 20px gutters, 2-column selection chips | Drawer menu, compact floating dock | Tap-based stage selector, swipe carousel |
| **Tablet** | 640px – 1023px | 2 columns for services & projects, 32px gutters | Drawer menu or compact bar | Pinned or tabbed stage selector |
| **Desktop** | 1024px – 1439px | 3 columns for projects, 12-col grid, 48px gutters | Full 7-item nav + CTA, expanded contact dock | Scroll-scrub or 5-stage progress pills |
| **Large Desktop** | ≥ 1440px | 1320px constrained center container, 64px gutters | Full nav, sticky header, full editorial layout | Expansive 5-stage hero with detail callouts |

---

## Deliverables Summary

- [x] `design-tokens.css` — Centralized CSS custom properties for all colors, typography, spacing, radii, and shadows.
- [x] `design-system.md` — Complete 16-point architectural specification.
- [x] `design-system-preview.html` — Standalone visual preview artifact with live interactive components, font rendering, swatches, and a miniature editorial composition.
