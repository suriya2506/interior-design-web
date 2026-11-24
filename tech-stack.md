# Technology Stack

## Recommended stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js App Router | Multi-page routing, layouts, metadata and image optimisation |
| UI | React | Reusable interactive components |
| Language | TypeScript (`strict`) | Safer component and form contracts |
| Styling | Tailwind CSS | Consistent, responsive utility styling |
| Animation | CSS transitions first; GSAP + ScrollTrigger for the staged hero only if needed | Keep ordinary interactions lightweight while allowing controlled scroll storytelling |
| Icons | Lucide React | Consistent lightweight icon set |
| Forms | React state + native validation or React Hook Form if complexity grows | Functional brief builder without a backend |
| Images | `next/image` with local assets | Responsive images and optimisation |
| Hosting | Vercel or another Next.js-compatible host | Straightforward deployment |
| Content | Typed local data files initially | No CMS or database required for the demo |

## Dependency policy

- Use current stable, mutually compatible package versions at project setup time.
- Do not hard-code old version numbers copied from tutorials.
- Check the existing package manager and lockfile; do not switch package managers without a reason.
- Install only dependencies needed for the current stage.
- Use the browser's native APIs and HTML elements before adding a library.
- Avoid adding Three.js, Spline runtime, a CMS, analytics, authentication or a database in the first version.

## Suggested packages

- `next`, `react`, `react-dom`
- `typescript`
- `tailwindcss` and its current Next.js integration
- `lucide-react`
- `gsap` only if the staged hero needs ScrollTrigger
- Optional: `react-hook-form` and a schema validator if form rules become large

Antigravity should check current setup guidance and the existing repo before installing packages.

## Rendering approach

- Prefer Server Components for static page composition and data-driven content.
- Use Client Components only for stateful interactions: mobile menu, floating dock, hero stage selector, hotspots, moodboard, accordions, filters and project brief builder.
- Do not turn the whole application into a Client Component unnecessarily.
- Keep client-side state local to the component that owns it, and pass only the needed values/callbacks.

## Backend scope

No backend is required for version 1. The project brief is prepared in the browser and opened in WhatsApp after the visitor reviews it. No form submission should be described as stored or sent to the studio unless a real backend/integration is added later.
