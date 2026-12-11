# Design Benchmark: Swaasam Chest Clinic

The quality bar for this site. Every version is scored against this before it ships.
Direction: **Premium editorial**: a luxury-healthcare feel, typography-led, calm and confident.

**Pass mark: 85 / 100**, and no single category below 3 / 5.

---

## How to score

Each category is scored 1–5 and multiplied by its weight.
`Total = Σ (score / 5 × weight)`

| Score | Meaning |
|---|---|
| 5 | Matches award-level work (Awwwards SOTD / FWA calibre) |
| 4 | Clearly premium; one or two rough edges |
| 3 | Competent, professional template quality |
| 2 | Generic; looks like a page builder |
| 1 | Broken or amateur |

---

## Categories

### 1. Typography (weight 15)
- [ ] Display serif used at true editorial scale: hero type ≥ 9vw on desktop, tight tracking (−0.03em to −0.05em)
- [ ] Two type families at most; a clear modular scale (display / h2 / body / caption)
- [ ] Editorial details: italic accents, small-caps or tracked uppercase labels, tabular/old-style numerals for stats
- [ ] Body measure 55–75 characters; line-height 1.5–1.7
- [ ] No orphaned single words in headlines (balanced wrapping)

### 2. Layout & grid (weight 15)
- [ ] Consistent 12-column grid with deliberate asymmetry (not everything centred)
- [ ] Generous whitespace: section padding ≥ 160px desktop, ≥ 96px mobile
- [ ] Every section uses a **different** composition; no repeated "3-card grid" pattern
- [ ] Hairline rules, index numbers and running labels used as structural devices
- [ ] Clear reading order; one focal point per screen

### 3. Art direction & imagery (weight 15)
- [ ] One consistent visual language (e.g., anatomical line plates) used throughout
- [ ] Large-format visuals; at least one full-bleed or near-full-bleed moment
- [ ] No generic icons-in-rounded-squares, stock clip art or emoji
- [ ] Real photography of the doctor/clinic *(content dependency, see Gaps)*

### 4. Motion & transitions (weight 15)
- [ ] One shared easing curve and duration scale across the site
- [ ] Text revealed through masks (line/word), not plain fades
- [ ] At least two scroll-linked set pieces (e.g., scrubbed text, pinned horizontal scroll)
- [ ] Smooth/inertial scrolling that never fights the user
- [ ] Motion supports reading and is never decorative noise (no particle confetti, cursor gimmicks)
- [ ] 60fps: only `transform`/`opacity` animated; no layout thrash
- [ ] Full `prefers-reduced-motion` fallback

### 5. Narrative & content (weight 10)
- [ ] The page reads as a story: who → proof → expertise → facilities → how care works → visit
- [ ] Specific, verifiable proof up front (3000+ bronchoscopies, 750+ thoracoscopies, 16 yrs, Reg. 83049)
- [ ] Calm, confident, plain-English copy; no filler superlatives
- [ ] Every claim traceable to information supplied by the clinic

### 6. Trust & credibility (weight 10)
- [ ] Qualifications and registration number clearly visible
- [ ] Real address, phone, hours and map *(content dependency)*
- [ ] Medical disclaimer and emergency guidance
- [ ] No fabricated testimonials, ratings or awards

### 7. Interaction detail (weight 5)
- [ ] Every link and button has a designed hover **and** keyboard focus state
- [ ] Navigation shows the current section
- [ ] Mobile menu is a designed moment, not a default drawer

### 8. Responsive (weight 5)
- [ ] Composed for 390px, 768px, 1440px and 1920px, not just "stacked"
- [ ] Type scales fluidly with `clamp()`; no horizontal overflow

### 9. Accessibility (weight 5)
- [ ] Text contrast ≥ 4.5:1 (≥ 3:1 for large display type)
- [ ] Semantic landmarks, one `h1`, logical heading order
- [ ] Animated/split text keeps an accessible label
- [ ] Fully keyboard navigable

### 10. Performance (weight 5)
- [ ] Lighthouse Performance ≥ 90 on desktop
- [ ] LCP < 2.5s, CLS < 0.1
- [ ] Fonts preconnected, `display=swap`; no render-blocking scripts
- [ ] Animation loops pause when off-screen or the tab is hidden

---

## Scorecard

| # | Category | Weight | v2 | v3 (static) | v4 (Next.js) |
|---|---|---|---|---|---|
| 1 | Typography | 15 | 3 | 4 | 4 |
| 2 | Layout & grid | 15 | 2 | 4 | 4 |
| 3 | Art direction & imagery | 15 | 2 | 3 | 3 |
| 4 | Motion & transitions | 15 | 3 | 4 | 4 |
| 5 | Narrative & content | 10 | 4 | 5 | 5 |
| 6 | Trust & credibility | 10 | 3 | 3 | 3 |
| 7 | Interaction detail | 5 | 3 | 4 | 5 |
| 8 | Responsive | 5 | 3 | 4 | 4 |
| 9 | Accessibility | 5 | 3 | 4 | 4 |
| 10 | Performance | 5 | 3 | 3 | 4 |
| | **Total** | **100** | **56** | **76** | **78** |

### Why v2 scores 56 (fails)
- **Layout (2):** template rhythm: centred hero + 3-card grid + 5-col tile grid + card row. Three sections are "boxes in a grid".
- **Art direction (2):** icons in rounded squares, gradient blobs and a cartoon lung read as a generic health template.
- **Typography (3):** good fonts but the hero tops out at ~5.4rem; no editorial scale or detailing.
- **Motion (3):** lots of motion but not much intent: particles, a cursor dot, magnetic buttons and tilt cards compete with each other. There are no masked text reveals and no smooth scrolling.
- **Trust (3):** credentials are present; address, hours, phone and photo are missing.

### v4: Next.js rebuild, 78 (still below the bar, blocked on content)
Gains over v3:
- **Interaction (5):** the nav label shows the current section with a masked swap; the facilities legend highlights Diagnostics, Treatment and Recovery; a label follows the cursor across the index; the mobile menu is a designed full-screen moment; every control has a focus state.
- **Performance (4):** self-hosted fonts via `next/font`, static prerender, no CDN scripts. Measured locally (unthrottled): LCP ~0.35s, CLS 0, 154 KB JS, 7 KB CSS. **Lighthouse not yet run.**
- **Motion:** verified in a real browser: page-wide theme cross-fades (light, dark, forest), the hero plate draws then breathes in sync with the Inhale/Exhale guide, the pinned horizontal expertise section has a roman-numeral counter, and the loader hand-off takes about 1.9s (0.6s on repeat visits) with a timer fallback for background tabs.
- **SEO and sharing:** schema.org Physician JSON-LD, a generated Open Graph image, sitemap, robots and canonical tags.

Still blocked (content, not code): **portrait** (Art direction 3 → 5) and **address, phone and hours** (Trust 3 → 5). Both have ready slots in `src/content/site.ts`. With them, plus Lighthouse ≥ 90, the projected score is about 88.

### Why v3 scores 76 (still below the bar)
What improved:
- **Typography (4):** Instrument Serif at 13vw with tight tracking, italic accents, tracked labels and tabular numerals.
- **Layout (4):** every section uses a different composition: masthead hero, indented statement, ruled numbers, sticky-side list, pinned horizontal panels, index table, timeline, full-bleed quote, definition list, giant wordmark. No card grids.
- **Motion (4):** one easing curve; a loader counter; masked line and word reveals; scroll-scrubbed statement; pinned horizontal expertise; SVG line drawing; Lenis smooth scroll; full reduced-motion fallback. The gimmicks (particles, cursor dot, tilt, magnetic buttons) were removed.
- **Narrative (5):** reads as who → proof → training → expertise → facilities → process → visit. Every claim comes from the clinic's brief.

What still holds it back:
- **Art direction (3):** the anatomical line plates are consistent, but there is still **no photography**. Capped until a portrait and clinic photos arrive.
- **Trust (3):** **address, phone number and hours are still placeholders.** Capped until supplied.
- **Performance (3):** not yet measured with Lighthouse; Lenis loads from a CDN.
- Motion has only been checked in code and a headless browser; it still needs one pass in a real browser on desktop and phone.

**Route to 85+:** add a real portrait (Art direction → 4–5), real contact details and hours (Trust → 5), and run Lighthouse ≥ 90 (Performance → 4). That gives roughly 87.

---

## Known gaps (content, not design)
These cap the score until the clinic supplies them:
1. Professional portrait of Dr. C. Siddhuraj and clinic photography
2. Full address, phone number, consultation hours
3. Hospital affiliations (if any)

## Benchmark references (what "5" looks like)
Study for patterns, never copy: editorial healthcare and luxury-brand sites featured on Awwwards / Siteinspire under *Health* and *Editorial*. Look for oversized serif typography, hairline grids, pinned horizontal storytelling, masked text reveals and restrained colour.

---

## v5: Clinic brief rebuild (Dec 2026)

The client brief replaced the editorial direction. It asks for navy and teal colours, Manrope and Inter type, a multi-page site, booking, and a focus on turning visitors into appointment enquiries. The earlier builds are archived in `legacy-editorial/` and `legacy-static/`. v5 is scored against the brief's own eight questions:

| # | Brief benchmark question | Status | Notes |
|---|---|---|---|
| 1 | Looks like a premium specialist practice? | ✅ | Navy and teal system, anatomical SVG art instead of stock photos, consistent tokens |
| 2 | First screen establishes trust in seconds? | ✅ | Qualifications, years, registration no., 3000+ bronchoscopies above the fold |
| 3 | Doctor's expertise clearly communicated? | ✅ | Hero, intro, stats, About timeline. ⚠ Portrait still missing |
| 4 | Effortless booking? | ✅ dev / ⚠ prod | Validated form, loading and success states. Needs `booking.endpoint` or WhatsApp to receive requests |
| 5 | Mobile as polished as desktop? | ✅ | Bottom action bar, full-screen menu, compact cards; checked at 390px |
| 6 | Pages visually consistent? | ✅ | Shared PageHero, CtaBand, cards and section headers across 31 routes |
| 7 | Fast, accessible, SEO-ready? | ✅ | Static prerender, per-page metadata, JSON-LD (Physician, MedicalClinic, MedicalWebPage, FAQPage, Article, BreadcrumbList), sitemap. Lighthouse not yet run |
| 8 | Every decision serves trust, clarity or conversion? | ✅ | No invented reviews or contact details; placeholders appear only in dev |

**Blocking launch (content):** portrait, phone, WhatsApp, address, hours, booking endpoint, production URL and city. Have the doctor review the clinical content and the specialities marked `confirmed: false`.
