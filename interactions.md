# Interaction and Functionality Specification

## 1. Five-stage room-assembly hero

Stages in order:

1. Empty room
2. Floor
3. Wall finishes
4. Ceiling & light
5. Furniture & décor

Behavior:
- A stage is selected by scroll progression on desktop if the effect is stable, or by direct progress buttons/pills.
- Direct controls are always available and usable by keyboard/touch.
- Show stage number, label and progress state.
- Provide a `Skip to the website` link that jumps to the next section.
- Preload images opportunistically; never block the page. If a file fails, show a designed fallback and keep the controls usable.
- Mobile should use taps/swipes or a simple step carousel, not a complex pinned timeline.
- If GSAP ScrollTrigger is used, clean up triggers/listeners on unmount and handle resize/reduced-motion.

## 2. Services accordion

- Three categories, twelve service links.
- One open category at a time is sufficient.
- Use native buttons with `aria-expanded` and `aria-controls`.
- Enter/Space toggles the selected category.
- Each service navigates to its own service route.

## 3. Detail hotspots

- Three numbered hotspot buttons placed over a sample room image.
- Clicking/tapping a pin updates the detail panel.
- The selected pin has a visible active state and is announced accessibly.
- Provide a parallel list/selector on small screens or as an accessible alternative.
- Hotspot positions should be stored as data percentages, not hard-coded into scattered CSS rules.

## 4. Style selector and moodboard

Styles:
- Warm minimal
- Modern contrast
- Rooted & natural

Selecting a style updates:
- Active selection styling.
- Style description.
- Three material/colour swatches (and optional image).
- Shared selected-style state used by the project brief builder.

Use one source of truth for selected style. If the user changes style in the form, update the selector only if that is the intended UX; otherwise treat the form's selection as an override and explain it clearly.

## 5. Project brief builder

Fields:
- Property type (single-select): Apartment, Independent home, Office, Shop/showroom, Other.
- Town/neighbourhood (text).
- Rooms/work required (multi-select): Living room, Kitchen, Bedroom, Complete interiors, Ceiling & lighting, Commercial space.
- Budget: To be discussed, Under ₹3 lakh, ₹3–6 lakh, ₹6–12 lakh, Above ₹12 lakh.
- Timeline: Flexible, Within 1 month, 1–3 months, 3–6 months, Planning ahead.
- Style direction: inherited from the moodboard, user-editable.
- Notes: optional free text, dimensions and other requirements.

Behavior:
- Validate required fields before review.
- Show field-level error text and an accessible error summary if useful.
- `Review my project brief` displays a human-readable summary.
- `Open WhatsApp` prepares a message with all entered values and opens `https://wa.me/<configured-number>?text=<encoded-message>` only if a valid configured number exists.
- Number should be digits with country code, no `+`, spaces or punctuation in the wa.me path.
- Use `encodeURIComponent` for message text.
- Do not say that a message has been sent. The visitor must review and send it in WhatsApp.
- Provide `Copy brief` as a fallback.
- If contact configuration remains a placeholder, show a demo-state notice rather than creating a bogus link.
- Avoid putting sensitive personal information in analytics or logs.

## 6. FAQ accordions

Questions:
1. Where is the studio located?
2. Can I discuss only one room?
3. What should I share for a quotation?
4. Are prices and completion dates fixed online?

Use button-based toggles, semantic regions, visible focus and sensible keyboard behavior. A single-open or multiple-open pattern is acceptable; keep it consistent.

## 7. Gallery

- Filter buttons update the visible project list.
- Include an `All` reset option.
- Cards open the project route or an accessible lightbox.
- Lightbox supports close button, Escape and focus management if implemented.
- Display an empty state if a category has no projects.

## 8. Global navigation and contact dock

- Mobile drawer opens/closes, closes after navigation, closes on Escape and has appropriate focus behavior.
- Floating dock expands/minimizes and keeps its state local. It must not obscure the form or mobile controls.
- Telephone and WhatsApp actions are only active when real configuration has been supplied.

## 9. State and persistence

- Keep state local unless it genuinely needs to be shared between sibling components.
- Lift selected style state to the nearest common parent of the moodboard and brief form.
- No localStorage or cookies are required for version 1. Do not persist visitor form data without a clear purpose and consent.
