# Quality, SEO, Accessibility and Performance Requirements

## Accessibility

- Use semantic landmarks: header, nav, main, section, footer.
- Use one clear page-level H1 and a logical heading hierarchy.
- All interactive controls must be keyboard operable with visible focus styles.
- Use buttons for actions and anchors for navigation.
- Label all form fields; associate help/error text programmatically.
- Announce dynamic status updates where appropriate (`aria-live` sparingly).
- Accordions expose `aria-expanded` and `aria-controls`.
- Menus and lightboxes manage focus and support Escape where applicable.
- Maintain sufficient text/background contrast.
- Do not rely only on colour, hover or animation to convey meaning.
- Respect `prefers-reduced-motion` and maintain a fully usable reduced-motion experience.
- Provide alt text for informative images; use empty alt for decorative images.

## Responsive quality

Test at approximately:
- 360px mobile
- 390px mobile
- 768px tablet
- 1024px laptop/tablet landscape
- 1440px desktop

Check for horizontal overflow, clipped text, overlapping buttons, tiny tap targets, image crop issues, inaccessible menus and floating UI covering content.

## Performance

- Use `next/image` or equivalent responsive image handling.
- Set image dimensions/aspect ratio to prevent layout shift.
- Lazy-load below-the-fold imagery; prioritise the actual hero image only.
- Avoid autoplaying large background videos on mobile; provide a poster/static fallback.
- Use GSAP/animation libraries only for the interactions that need them.
- Avoid loading a 3D engine for a staged image transition.
- Reduce unused dependencies and large client-side bundles.
- Avoid unnecessary re-renders and expensive scroll handlers.

## SEO

- Unique title and meta description per page.
- Canonical URLs where deployment domain is known.
- Open Graph metadata and social preview image.
- Descriptive page headings and image alt text.
- Internal links between services, projects and relevant articles.
- Add sitemap and robots configuration appropriate to the actual routes.
- Use structured data only when the business details are real and verified.
- Do not invent an address, coordinates, hours, ratings or service-area claims.
- Do not generate doorway pages or keyword-stuffed hidden locality lists. Only publish location pages with unique useful content and verified service availability.

## Privacy and security

- Do not collect, log or transmit form entries to a server in this frontend-only demo.
- Do not embed API keys or secrets in client-side code.
- Do not persist contact data without a clear reason and notice.
- External links should use safe link attributes where appropriate.
- WhatsApp is a handoff to an external app/site; the user reviews and sends the message.

## Verification commands

Inspect available scripts and run what exists, such as:
- lint
- typecheck
- test
- build

Report honestly if a command is unavailable or not run. Do not claim tests passed without command output.
