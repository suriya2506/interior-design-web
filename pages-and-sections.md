# Pages and Section Inventory

## Global navigation

Home · Services · Gallery · Studio · Journal · Contact · Our process · Start a project CTA.

## Route map

| Route | Purpose | Primary content |
|---|---|---|
| `/` | Homepage | Full story sequence and project brief |
| `/services` | Service overview | Three pillars and twelve services |
| `/services/[slug]` | Individual service | Service intro, scope, imagery, related services, enquiry CTA |
| `/gallery` | Portfolio | Filterable project grid |
| `/projects/[slug]` | Case-study detail | Project brief, approach, details and image sequence |
| `/studio` | About | Philosophy, values and studio information |
| `/process` | Process | Listen, Explore, Define, Create |
| `/journal` | Editorial listing | Articles and categories |
| `/journal/[slug]` | Article detail | Title, metadata, body and related articles |
| `/contact` | Enquiry | Project brief, contact configuration and FAQs |
| `not-found` | 404 | Helpful return links |

## Homepage sequence

| Order | Section | Key contents | Main action |
|---:|---|---|---|
| 00 | The Making of a Room | Five staged room images, progress controls, skip link | Skip / explore stages |
| 01 | The Way We See It | Studio philosophy and two visual entry cards | Enter the gallery |
| 02 | Our Practice | Three expandable service pillars, twelve service links | Explore services |
| — | The Details Make the Room | Sample room image and three numbered hotspots | Explore related service |
| — | Find Your Starting Point | Three style choices and dynamic material moodboard | Choose a style |
| — | From Brief to Design | Clearly labelled illustrative case-study story | Explore collection |
| — | Let's Make It Yours | Stateful project brief builder | Review project brief |
| 03 | A Note From the Studio | Studio statement and links | About / Process |
| — | From Idea to Interior | Four-step process grid | How we work |
| — | Before We Begin | Four FAQ accordions | Read answer |
| 04 | The Notebook | Three journal preview cards | Open journal |
| — | Closing CTA | Final visual and invitation | Discuss your space |

## Twelve service slugs

### Spaces for living

1. `home-interiors`
2. `modular-kitchens`
3. `complete-interiors`
4. `luxury-interiors`

### Spaces for working

5. `aluminium-partitions`
6. `glass-partitions`
7. `shop-fittings`
8. `commercial-interiors`

### Details that finish it

9. `false-ceilings`
10. `wooden-ceilings`
11. `wallpaper-finishes`
12. `lighting-design`

## Gallery filters

- All projects
- Residential
- Commercial
- Details & finishes

Use demo project data with visible illustrative labels until real portfolio material is supplied.

## Content model fields (suggested)

### Service
`slug`, `title`, `category`, `shortDescription`, `description`, `image`, `whatIsIncluded[]`, `relatedServiceSlugs[]`, `featured`.

### Project
`slug`, `title`, `type`, `style`, `locationLabel`, `summary`, `brief`, `approach`, `details`, `coverImage`, `galleryImages[]`, `isIllustrative`.

### Article
`slug`, `title`, `category`, `excerpt`, `publishedAt`, `coverImage`, `body`, `readingTime`.

### Style direction
`id`, `label`, `description`, `swatches[]`, `materials[]`.

Keep the content data typed and separated from the presentation components.
