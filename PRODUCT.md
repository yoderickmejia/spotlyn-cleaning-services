# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (latest stable, App Router) + TypeScript + Tailwind CSS, `output: "standalone"`. Animation library: **Framer Motion** (declarative, native `prefers-reduced-motion` support, well-suited to the short intro sequence and on-scroll reveals; GSAP would be overkill for this scope). Forms: react-hook-form + Zod. Lead submission via a route handler `/api/quote` that forwards to `QUOTE_WEBHOOK_URL`. Containerized with a multi-stage Dockerfile + docker-compose. Build path: **code-first** (recorded in `.impeccable/config.json`).

## Users

Primary: homeowners and busy families/professionals in Florida (US, English-speaking) who need residential cleaning and are deciding whether to request a quote. They arrive from search/ads/social, often on mobile, and want to quickly judge trust ("are they legit, local, licensed?") and get a price/booking started with minimal friction. Secondary: renters needing move-in/move-out cleaning, and short-term-rental (Airbnb) hosts needing turnover cleaning.

## Product Purpose

A single conversion-focused landing page for **Spotlyn Cleaning Services LLC** whose job is to turn a visitor into a qualified lead via the "Get A Quote" form. Success = a completed, qualified quote submission (service type + bedrooms/bathrooms/sq ft + ZIP + valid contact) with correct SMS consent, plus phone-call leads for mobile visitors.

## Positioning

Licensed Florida LLC offering residential cleaning with a trust-first, no-fabrication approach: verifiable trust signals instead of invented testimonials, a clear qualified-quote flow, and a polished branded experience ("From Spot to Spotless"). Differentiation is execution and trust, not a novel service — so craft, clarity, and credibility carry the positioning.

## Operating Context

- Single long landing page (not a multi-page site). Navigation is anchor-based.
- Services offered (quote form select): Standard Clean, Deep Clean, Recurring Cleaning (Weekly/Bi-Weekly/Monthly), Move-In / Move-Out, Post-Construction, Airbnb / Vacation Rental.
- Lead attribution: hidden UTM (source, medium, campaign, content, term) + referrer captured from the URL on the quote form.
- Legal/compliance: SMS consent must follow TCPA-style patterns — two **separate, unchecked** consent checkboxes (service + promotional), variable frequency, message/data rates, STOP/HELP, "consent is not a condition of purchase"; plus a disclaimer that submitting does not create a confirmed booking. Links to `/privacy-policy` and `/terms` (template pages marked "TODO: review with attorney").
- Mobile behavior: on <768px, after the intro ends/skips, the page opens directly at `#quote` (smooth scroll); on desktop it opens at the hero. A fixed "Free Quote" button is present on mobile.

## Capabilities and Constraints

- Animated full-screen intro (~3–4s): dirty screen → spray bottle enters (SVG) → sprays mist → cloth wipes across (mask reveal) → subtle "spot" shine → landing revealed. Shows once per session (`sessionStorage`, wrapped in try/catch), has a Skip button, respects `prefers-reduced-motion` (simple fade), targets 60fps on mid-range phones by animating only `transform`/`opacity`; the landing renders underneath from the start so LCP is unaffected.
- Quote form: First Name, Phone, Email, ZIP, cleaning type (select), Bedrooms, Bathrooms, Square Feet, optional notes; hidden UTM + referrer; two SMS consent checkboxes; honeypot anti-spam. Validated with Zod + react-hook-form; loading/success/error states.
- Reviews are **data-driven** (`src/data/reviews.ts`, empty initially); the reviews section is hidden while empty. No fabricated testimonials, customers, ratings, or benchmarks.
- Quality bars: responsive 320–1920px+ with no horizontal scroll; WCAG AA (contrast, labels, visible focus, keyboard nav); Lighthouse ≥90 across the board on mobile; SEO metadata + Open Graph + JSON-LD `HouseCleaning` + `sitemap.xml` + `robots.txt`.
- All business/contact data is configurable via `src/config/site.ts` fed by env vars; never hard-coded in components.

## Brand Commitments

- Name: **Spotlyn Cleaning Services LLC**. Tagline (from logo): **"From Spot to Spotless."**
- Logo: circular badge, provided in `logos/` (PNG/SVG/EPS/PDF). Brand palette is derived from the logo: deep teal/navy, bright turquoise, mint/cream, white. **No Inter font, no generic purple gradients.**
- Creative concept: a spotless, bright home ("spotless"); the "spot" (the logo's shine) is a recurring motif.
- Voice: close/approachable, trustworthy, professional. Copy is original and in **English** (US audience). No copying any competitor's text, brand, images, reviews, or contact data.
- Real photography of houses provided in `fotos de las casas/` → to be curated into `public/images/houses`; logos → `public/images/logos`. Use `next/image` with correct `sizes`.

## Evidence on Hand

- Real assets: Spotlyn logos (`logos/`), real house photos (`fotos de las casas/`). Reference analysis + screenshots in `/analysis`.
- **No testimonials, no review counts, no ratings, no customer names, no pricing, no years-in-business, no license number on hand.** Future work must not fabricate these. Verifiable trust claims approved for use: "Licensed Florida LLC", "Free quotes", "Flexible scheduling", and "Satisfaction guarantee" (owner-approved 2026-10-09).
- Business contact details (phone, email, city, business hours, service areas, social links) are **not yet provided** — use clearly-marked `TODO` placeholders in `.env.example`/`site.ts` (owner will fill via env). This is a tracked open item, not a fact to invent.

## Product Principles

1. **Trust over theater.** Prefer verifiable signals (Licensed FL LLC, free quotes) to invented social proof; never fabricate testimonials, numbers, or credentials.
2. **The quote form is the product.** Every section should move the visitor toward a confident, qualified submission; reduce friction, never sacrifice compliance.
3. **One source of truth.** Business data lives once in config; no duplicated or inconsistent contact info (a specific failure of the reference).
4. **Mobile-first, fast, accessible.** The majority arrive on mobile; the experience must be 60fps, AA-accessible, and never block LCP with the intro.
5. **Impeccable, literally.** The brand promise is spotlessness — craft, correctness (no typos), and polish are the positioning.

## Accessibility & Inclusion

WCAG 2.1 AA target: sufficient color contrast across the teal palette, labels associated with every field, `aria-invalid`/error messaging on the form, visible focus states, full keyboard navigation, reduced-motion fallback for the intro and on-scroll animations, and no reliance on color alone for form state.
