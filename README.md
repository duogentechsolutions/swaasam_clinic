# Swaasam Chest Clinic: website

A multi-page site for Dr. C. Siddhuraj, interventional pulmonologist. It is frontend only, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Lucide icons and Motion (Framer Motion). Every route is statically prerendered.

## Run

```bash
npm install
npm run dev                  # http://localhost:3000, shows placeholders
npm run build && npm start   # production, placeholders hidden
```

## Pages

| Route | Contents |
|---|---|
| `/` | Hero, trust strip, doctor intro, specialities, conditions, why choose us, diagnostics tabs, journey, patient voices, articles, final CTA |
| `/about` | Profile, qualifications timeline, clinical interests, approach to care |
| `/specialities` | 10 specialities with details, plus diagnostic and treatment services |
| `/conditions`, `/conditions/[slug]` | 11 symptom and condition guides (what it is, symptoms, causes, diagnosis, treatment, when to consult) |
| `/resources`, `/resources/[slug]` | Filterable articles with reading time, FAQ |
| `/book` | Appointment request form (validation, loading and success states) |
| `/contact` | Phone, WhatsApp, email, hours, map, directions, emergency guidance |
| `/privacy` | Privacy notice for the booking form |

## Before launch: fill in `src/content/site.ts`

| Field | Why |
|---|---|
| `url`, `city` | Canonical links, sitemap, local SEO ("Pulmonologist in …") |
| `contact.phone`, `phoneDisplay`, `whatsapp`, `email`, `address`, `hours` | Shown site-wide, in the top bar, footer, contact page and mobile action bar |
| `contact.mapEmbedQuery` | Embeds a live Google Map on `/contact` |
| `booking.endpoint` | Where booking requests go. Use a form service that accepts JSON POST, such as Formspree. Without it, requests open in WhatsApp; with neither, `/book` shows "coming soon" in production |
| `portrait` | Doctor's photo. Until then the site uses anatomical artwork, never a stock photo |
| `profileExtras` | Education institutions, hospital affiliations, memberships and achievements for the About page |
| `testimonials` | Real, consented testimonials only. Empty = links to Google reviews |

**Placeholders:** empty contact fields show a dashed "Placeholder" tag in `npm run dev` so you can see the layout. A production build never shows them, and placeholder numbers are never clickable.

**Clinical content** in `src/content/conditions.ts`, `articles.ts` and `care.ts` is general patient education and should be reviewed by the doctor. Specialities marked `confirmed: false` (asthma, COPD, infections and TB, ILD) fall within general pulmonology but were not explicitly listed by the doctor.

## Structure

```
src/app/            routes, layout, template (page transition), sitemap, robots, OG image, icon
src/components/     layout/ (header, footer, page hero, CTA), home/ (sections), ui/, art/
src/content/        site.ts, care.ts, conditions.ts, articles.ts: all copy and data
src/lib/            contact.ts (placeholder logic, links), seo.ts (metadata, JSON-LD)
legacy-editorial/   previous editorial Next.js version (archived)
legacy-static/      original static HTML version (archived)
```
