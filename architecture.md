# Frontend Architecture and Folder Structure

Use this as a suggested structure. Adapt to the existing repository rather than forcing a rewrite.

```text
interior-studio/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── services/
│   │   ├── projects/
│   │   ├── details/
│   │   └── journal/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── projects/[slug]/page.tsx
│   │   ├── studio/page.tsx
│   │   ├── process/page.tsx
│   │   ├── journal/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/page.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx
│   │   │   ├── MobileNavigation.tsx
│   │   │   ├── FloatingContactDock.tsx
│   │   │   └── SiteFooter.tsx
│   │   ├── home/
│   │   │   ├── RoomAssemblyHero.tsx
│   │   │   ├── PhilosophySection.tsx
│   │   │   ├── ServicesAccordion.tsx
│   │   │   ├── DetailExplorer.tsx
│   │   │   ├── StyleMoodboard.tsx
│   │   │   ├── CaseStudyStory.tsx
│   │   │   ├── ProjectBriefBuilder.tsx
│   │   │   ├── StudioNote.tsx
│   │   │   ├── ProcessOverview.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── JournalPreview.tsx
│   │   │   └── ClosingCTA.tsx
│   │   ├── services/
│   │   ├── gallery/
│   │   ├── projects/
│   │   ├── journal/
│   │   ├── forms/
│   │   └── ui/
│   ├── config/
│   │   └── site.ts
│   ├── data/
│   │   ├── navigation.ts
│   │   ├── services.ts
│   │   ├── projects.ts
│   │   ├── styles.ts
│   │   ├── process.ts
│   │   └── articles.ts
│   ├── lib/
│   │   ├── whatsapp.ts
│   │   ├── validation.ts
│   │   └── utils.ts
│   └── types/
│       └── content.ts
├── README.md
└── package.json
```

## Component boundaries

- Keep global layout components in `components/layout`.
- Keep homepage section components in `components/home`.
- Keep data outside visual components; map typed content into reusable cards and detail templates.
- Keep WhatsApp message creation in a pure helper under `lib/whatsapp.ts`.
- Keep the brand/contact configuration in `config/site.ts`.
- Avoid giant components. A page file should mainly compose sections.
- Use Server Components by default; add `"use client"` only where interaction requires it.

## Suggested site configuration

A typed config should centralise:
- Demo brand name and short description.
- City and address placeholders.
- Phone and email placeholders.
- WhatsApp number placeholder.
- Social URLs.
- Navigation data.
- Footer service-area links that correspond to real pages only.

Example shape (not literal contact data):

```ts
export const siteConfig = {
  brandName: "FORMA / INTERIOR STUDIO",
  city: "[CITY]",
  address: "[STUDIO_ADDRESS]",
  phone: "[STUDIO_PHONE]",
  email: "[STUDIO_EMAIL]",
  whatsappNumber: "", // digits with country code when configured
  social: {
    instagram: "",
    facebook: "",
  },
};
```

## Error and missing-data behavior

- Unknown service/project/article slug should use `notFound()` or an equivalent proper 404 response.
- Missing image assets should have deliberate fallback UI, not broken-image icons.
- Missing contact values should be displayed as configuration placeholders in development, or omitted/disabled in a public demo build.
