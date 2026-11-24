# Acceptance Checklist

Use this checklist during review. Do not mark an item complete until it has been tested.

## Global shell
- [ ] Brand wordmark is configurable and clearly a demo brand until replaced.
- [ ] Desktop navigation contains Home, Services, Gallery, Studio, Journal, Contact and Our process.
- [ ] Start a project CTA navigates to the project brief/contact path.
- [ ] Sticky header remains readable over the hero and after scrolling.
- [ ] Mobile menu opens, closes, supports Escape and closes after navigation.
- [ ] Active navigation state is correct.
- [ ] Floating contact dock expands/minimizes and does not cover content.
- [ ] Contact actions are disabled or clearly marked when no real contact configuration exists.
- [ ] Footer links work and the published-pages drawer lists only real implemented routes.

## Homepage content
- [ ] Five-stage room-assembly hero shows correct stage label and progress.
- [ ] Skip-to-website link works.
- [ ] Hero does not trap scrolling or block loading indefinitely.
- [ ] Philosophy cards and gallery CTA work.
- [ ] Three service pillars contain all twelve requested service links.
- [ ] Detail hotspots update the correct content and service link.
- [ ] Style selector updates moodboard content.
- [ ] Selected style is carried into the project brief.
- [ ] Case study is labelled as illustrative/demo.
- [ ] Four process steps render correctly.
- [ ] All four FAQ questions work as accordions.
- [ ] Three journal cards link to real article routes.
- [ ] Final CTA works.

## Project brief
- [ ] Required fields validate.
- [ ] Multi-select rooms allow more than one choice.
- [ ] Style is pre-populated from the moodboard.
- [ ] Review screen/summary reflects current selections.
- [ ] WhatsApp message contains the selected data and is URL-encoded.
- [ ] WhatsApp does not use a third-party/reference phone number.
- [ ] No claim is made that the enquiry was sent automatically.
- [ ] Copy brief fallback works.
- [ ] Missing WhatsApp configuration has a safe fallback state.

## Secondary routes
- [ ] Services overview renders all categories.
- [ ] Each service detail slug renders the correct content.
- [ ] Gallery filters work and `All` resets the filter.
- [ ] Project detail pages show the illustrative label where applicable.
- [ ] Studio page renders without invented team/credential claims.
- [ ] Process page explains all four stages.
- [ ] Journal listing and article detail pages work.
- [ ] Contact page reuses the project brief builder correctly.
- [ ] Unknown slugs render a proper not-found page.

## Quality
- [ ] No horizontal overflow at 360, 390, 768, 1024 and 1440px.
- [ ] Keyboard focus is visible and logical.
- [ ] All controls have appropriate accessible names and labels.
- [ ] Images have suitable alt text or are decorative.
- [ ] Reduced-motion preference is respected.
- [ ] No broken images, routes, console errors or dead buttons.
- [ ] Lint/typecheck/build results are reported accurately.
- [ ] Metadata is unique on every important route.
- [ ] No fabricated business information or copied competitor assets/content.
