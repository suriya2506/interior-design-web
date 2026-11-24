# Staged Implementation Roadmap

Build incrementally and pause for review after every stage. Do not start all stages in one run.

## Stage 0 — Repository inspection and plan

- Inspect repository, package manager, framework and existing code.
- Read all project instructions.
- Identify missing imagery, branding and contact configuration.
- Propose a small implementation plan and list risks.
- Do not make code changes yet.

**Exit condition:** a clear plan and confirmed starting point.

## Stage 1 — Scaffold and design foundation

- Set up or adapt Next.js App Router + React + TypeScript + Tailwind.
- Establish global design tokens, fonts and base styles.
- Build shared header, desktop navigation, mobile drawer, footer and floating contact dock.
- Create route placeholders and shared page layout.
- Add central site configuration with safe placeholders.

**Exit condition:** all route shells render, shared layout works at mobile/desktop, no obvious overflow.

## Stage 2 — Homepage static composition

- Build all homepage sections in the specified order using real layout and responsive image placeholders/local assets.
- Add service, project, process, FAQ and journal preview content from typed data.
- Keep interactive sections visually complete but use simple static states until Stage 3.

**Exit condition:** homepage hierarchy, spacing, imagery and content flow are coherent at all target widths.

## Stage 3 — Homepage interactions

- Implement five-stage room hero and skip path.
- Implement service accordion and service links.
- Implement image hotspots and detail panel.
- Implement style selector/moodboard and shared style state.
- Implement validated project brief builder, review summary, copy action and safe WhatsApp handoff.
- Implement FAQ behavior, gallery interactions if already scaffolded, and floating dock behavior.

**Exit condition:** every visible homepage control works with keyboard, mouse and touch; no false contact links.

## Stage 4 — Secondary pages and content templates

- Build Services overview and dynamic service detail template.
- Build Gallery with filters and project detail template.
- Build Studio and Process pages.
- Build Journal list and article detail template.
- Build Contact page using the same brief builder component.
- Add proper not-found behavior.

**Exit condition:** all required routes render meaningful content and navigation works.

## Stage 5 — Final quality pass

- Run lint, typecheck, tests and production build where scripts exist.
- Audit responsive layouts and keyboard access.
- Verify reduced-motion behavior.
- Review image loading, layout shift and bundle weight.
- Verify metadata, internal links and sitemap/robots behavior.
- Check all contact/WhatsApp configuration and placeholder states.
- Fix defects and provide a concise final report.

**Exit condition:** acceptance checklist is complete or every remaining limitation is clearly documented.
