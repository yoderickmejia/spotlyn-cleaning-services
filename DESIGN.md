---
name: Spotlyn Cleaning Services
description: From spot to spotless — a two-register cleaning landing page where the reveal is the medium.
colors:
  teal-950: "#06262e"
  teal-900: "#0a3843"
  teal-800: "#0f4c5c"
  teal-700: "#155e71"
  teal-600: "#1c7488"
  teal-500: "#2a8ca3"
  spot-700: "#159a8c"
  spot-600: "#1aa89a"
  spot-500: "#22b8a7"
  spot-400: "#4fcabb"
  spot-300: "#94ddd5"
  spot-200: "#c2ece7"
  spot-100: "#e3f6f3"
  mint-50: "#f2fbfa"
  paper: "#fbfefd"
  mist-300: "#aec7cb"
  mist-200: "#dbe4e7"
  ink: "#0b2f38"
  ink-soft: "#3a5a63"
  placeholder: "#566d74"
typography:
  display:
    fontFamily: "var(--font-bricolage), 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "var(--font-bricolage), 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "var(--font-bricolage), 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  body:
    fontFamily: "var(--font-hanken), 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "var(--font-hanken), 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  2xl: "2rem"
  full: "9999px"
spacing:
  section: "clamp(3.5rem, 8vw, 7rem)"
  shell-inline: "clamp(1.25rem, 5vw, 3rem)"
  shell-max: "75rem"
components:
  button-primary:
    backgroundColor: "{colors.spot-500}"
    textColor: "{colors.teal-950}"
    rounded: "{rounded.full}"
    height: "3.5rem"
    padding: "0 1.75rem"
  button-primary-hover:
    backgroundColor: "{colors.spot-400}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    height: "3.5rem"
    padding: "0 1.75rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.teal-800}"
    rounded: "{rounded.full}"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "3rem"
    padding: "0 1rem"
  card-service:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.teal-800}"
    rounded: "{rounded.xl}"
    padding: "1.25rem"
  pin-trust:
    backgroundColor: "{colors.teal-800}"
    textColor: "{colors.spot-100}"
    rounded: "{rounded.full}"
    padding: "0.5rem 0.875rem"
---

# Design System: Spotlyn Cleaning Services

## Overview

**Creative North Star: "From Spot to Spotless"**

Spotlyn is built as a single, literal transformation. The page is not a brochure that describes clean work — it *performs* the clean. Every surface belongs to one of two registers: the dull, dusty teal "before" world and the bright mint/paper "spotless" world, separated by a soft squeegee "wipe edge." The hero reveal, the one-time intro, and the on-scroll heading wipes are all the same gesture repeated at different scales, so the brand promise is demonstrated rather than claimed.

The system is warm, trustworthy, and meticulous — a licensed local team, not a tech startup. Density is generous: wide section rhythm, roomy cards, and a single honest call to action (the quote form) that the whole page funnels toward. Turquoise is treated as a scarce resource; it marks only what is live or active, which keeps the energy focused and the teal ground calm.

Confirmed rejections (brand-locked): no Inter font, no generic purple gradients, no fabricated testimonials or numbers, and no emoji or unicode glyphs standing in for icons. The icon set is authored SVG with a single consistent stroke.

**Key Characteristics:**
- Two registers — dulled teal "before," pristine mint/paper "after" — divided by a luminous wipe edge.
- Turquoise reserved strictly for live/active elements (CTAs, the active wipe line, the "spot" shine).
- The wipe/reveal is the signature motion, recurring on the hero, the intro, and every section heading.
- Authored circular/badge geometry echoing the logo; "enamel pin" trust marks with layered depth and real cast shadow.
- Bricolage Grotesque display over Hanken Grotesk body; tight tracking, balanced headings.

## Colors

A cool, aquatic palette derived entirely from the logo: a deep teal ground, a single bright turquoise accent, and mint/cream plates for the clean register.

### Primary
- **Brand Deep Teal** (#0f4c5c, `teal-800`): The core brand color — section grounds (services feature card, why-choose pin, step numerals), display headings on light backgrounds, and the logo ring. The anchor of the "before/unclean" register.
- **Teal Ground** (#0a3843, `teal-900`): The full-bleed dark register — the hero and quote sections, the intro cover panel. The darkest working surface for large fields.
- **Deepest Teal** (#06262e, `teal-950`): Reserved deep shadow and the text color that sits *on* turquoise (CTA label, "After" badge), where turquoise needs maximum-contrast dark ink.

### Secondary
- **Spot Turquoise** (#22b8a7, `spot-500`): THE accent. Primary button fill, the active wipe edge, the hand underline on "spotless," consent checkbox accent, focus rings, the seal's spark. Never used as a large passive fill.
- **Spot Light** (#4fcabb / #94ddd5, `spot-400` / `spot-300`): Hover state for the primary button (`spot-400`); hairline rings, connector dashes, and the logo's light turquoise (`spot-300`).
- **Spot Tints** (#e3f6f3 / #c2ece7, `spot-100` / `spot-200`): Soft chips on teal grounds, icon tiles on light grounds, body copy over dark teal (`spot-100` at reduced opacity).

### Neutral
- **Paper** (#fbfefd, `paper`): The default page background and the color of cards/forms sitting on teal. The "spotless" base.
- **Mint** (#f2fbfa, `mint-50`): Alternating light section tint (how-it-works), the cloth highlight, the logo center.
- **Ink** (#0b2f38, `ink`): Default body text on paper.
- **Ink Soft** (#3a5a63, `ink-soft`): Secondary/supporting copy, muted labels, nav links.
- **Placeholder** (#566d74, `placeholder`): Form placeholder text — AA-compliant on paper (~5.3:1).
- **Mist** (#aec7cb / #dbe4e7, `mist-300` / `mist-200`): Input borders (`mist-300`) and divider/card hairlines (`mist-200`).

### Named Rules
**The Reserved Spot Rule.** Turquoise (`spot-500`/`spot-400`) marks only what is live, active, or the single next action — CTAs, the active wipe line, the active form state, the spark. It is never a passive background. Its rarity is what makes "spotless" read as an event.

**The Two-Register Rule.** Every surface is either the dark teal "before" register or the paper/mint "spotless" register. Do not blend them into a mid-tone wash; the contrast between them is the brand.

## Typography

**Display Font:** Bricolage Grotesque (with Segoe UI, system-ui fallback), bound via `--font-bricolage`.
**Body Font:** Hanken Grotesk (with Segoe UI, system-ui fallback), bound via `--font-hanken`.

**Character:** Bricolage brings a confident, slightly characterful grotesque voice to headings; Hanken keeps body copy clean, friendly, and highly legible. The pairing reads approachable and professional, never corporate-generic. `font-synthesis-weight: none` prevents faux-bold.

### Hierarchy
- **Display** (800, clamp(2.6rem, 7vw, 4.6rem), line-height 1.02): The single hero H1 only ("From spot to spotless."). Tight tracking (-0.02em), balanced wrap.
- **Headline** (800, clamp(2rem, 4.5vw, 3.1rem), line-height 1.05): Section H2s, always delivered through the signature wipe reveal.
- **Title** (700, 1.1–1.25rem): Card and step titles (service names, "Punctual & reliable"), in display font.
- **Body** (400, 1.125rem, line-height 1.6): Section intros and supporting paragraphs; `text-wrap: pretty`.
- **Label** (600, 0.875rem): Field labels, nav links, trust-pin text, chip copy. Uppercase + wide tracking only on photo badges ("Before"/"After") and the seal arc text.

### Named Rules
**The One Voice Rule.** Headings are Bricolage, body is Hanken — no third display face, and never a system default stand-in. Headings carry -0.02em tracking and `text-wrap: balance`.

## Layout

A single centered column governs the whole page: the `.shell` utility caps content at 75rem and pads inline with `clamp(1.25rem, 5vw, 3rem)`. Vertical rhythm comes from `.section-pad` — `padding-block: clamp(3.5rem, 8vw, 7rem)` — intentionally placing more air above a heading than below it.

Sections alternate register: dark teal grounds (hero, quote) against paper/mint grounds (services, why-choose, how-it-works). The page is anchor-navigated (`#top`, `#services`, `#how`, `#areas`, `#faq`, `#quote`) with `scroll-padding-top` set to the fixed header height (`--header-h: 4.25rem`) and smooth scroll (disabled under reduced motion).

Hero and content blocks use asymmetric two-column grids (e.g. `md:grid-cols-[1.05fr_1fr]`, `lg:grid-cols-[0.9fr_1.1fr]`) rather than equal splits — a deliberate refusal of the category's symmetric hero template. Service cards sit in a 1→2→3 responsive grid behind a single wide featured card. Mobile is the primary target: `overflow-x: hidden` guards against sub-pixel overflow, and after the intro on <768px the page scrolls straight to `#quote`.

## Elevation & Depth

A hybrid system. The light register is mostly flat, using hairline rings (`ring-1 ring-mist-200`) for separation rather than shadows at rest; depth appears as a *response* to interaction (service cards gain a deep teal-tinted drop shadow on hover). The dark register and the "enamel pin" marks carry real, layered cast shadows to feel physically placed — this is a deliberate signature, not ambient default.

### Shadow Vocabulary
- **Enamel pin** (`.pin`): inset top highlight + 1px contact line + `0 10px 24px -14px` teal-tinted cast shadow. Trust chips, service marks, and the hero handle. The layered-material look that reads as a physical badge.
- **Primary button lift** (`0 14px 30px -12px rgba(15,76,92,0.7)` + `-translate-y-0.5` on hover): the turquoise CTA sits slightly proud and lifts on hover.
- **Featured surface** (`0 40px 80px -48px rgba(15,76,92,0.7)`): the wide service card and hero aperture — a long, soft teal-tinted shadow grounding large plates.
- **Card hover** (`0 30px 60px -34px rgba(15,76,92,0.55)`): revealed only on service-card hover; flat at rest.
- **Header on scroll** (`0 1px 0 ... , 0 12px 28px -22px`): the sticky header gains a faint hairline + shadow and `backdrop-blur` once scrolled past 8px.

### Named Rules
**The Flat-At-Rest Rule.** Light-register surfaces are flat with hairline rings until a state (hover, scroll, focus) earns a shadow. Only the enamel pins and dark plates carry shadow at rest, because they are meant to read as physical objects.

## Shapes

Roundness is the default silhouette, tiered by element size. Small chips, pills, buttons, and the hero handle are fully round (`rounded-full`); inputs and icon tiles use `0.75rem–1rem`; cards use `1.5rem–2rem`; the hero aperture is the largest radius (`2.25rem`) wrapped in a concentric ring that echoes the logo's circular badge. Circles recur as a motif — the certification seal, the "spot" spark, icon bubbles — all tracing back to the round logo mark.

One diagonal structural move recurs as the "wipe angle": the hand-drawn underline under "spotless," the gentle diagonal dashed connector between how-it-works steps, and the squeegee wipe edge itself. Borders are hairline (1px rings in `mist-200`/`mist-300` or translucent `spot-300`), never heavy strokes.

## Components

### Buttons
- **Shape:** Fully rounded pill (`rounded-full`), `inline-flex` with `gap-2`, semibold, tight tracking, `transition-all duration-200 ease-out`. Sizes: md (`h-11 px-5`), lg (`h-14 px-7`).
- **Primary:** Turquoise fill (`spot-500`) with deep-teal ink (`teal-950`) and a soft teal drop shadow; the single live action. Used for every "Get a free quote" / "Request my free quote."
- **Hover / Focus:** Lightens to `spot-400` and lifts `-translate-y-0.5` (returns to baseline on `:active`). Focus-visible gets a 3px `spot-500` outline with 2px offset (global rule).
- **Secondary:** Transparent with an inset `paper/40` ring and paper text — used on dark teal grounds beside the primary (e.g. "Call us"). Ring brightens on hover.
- **Ghost:** Transparent, `teal-800` text shifting to `spot-600` on hover; inline text-style actions ("Send another request").
- **Disabled:** `opacity-60`, pointer-events disabled; the submit button swaps its label for a spinner + "Sending…".

### Cards / Containers
- **Corner Style:** `rounded-3xl`/`rounded-[2rem]` for cards; `rounded-[2.25rem]` for the hero aperture.
- **Background:** Paper cards on light sections; teal-800 plates for the featured service and why-choose badge.
- **Shadow Strategy:** Flat with a `mist-200` ring at rest; deep teal-tinted shadow on hover (see Elevation). Featured/dark plates carry shadow at rest.
- **Image treatment:** Photos sit in rounded apertures; secondary service images are desaturated (`grayscale-[0.5] brightness-95`) and bloom to full color on hover — a micro before→after.
- **Internal Padding:** `1.25rem` (small cards) to `1.75rem–2.5rem` (featured/forms).

### Inputs / Fields
- **Style:** `h-12`, `rounded-xl`, paper background, 1px `mist-300` border, `0.95rem` ink text, `placeholder:text-placeholder`. Labels are semibold `teal-800` above the field; optional fields marked with a muted "(optional)".
- **Focus:** Border color transition + `focus-visible:ring-2 ring-spot-500` (native outline removed in favor of the brand ring). Hover deepens the border to `teal-600`.
- **Error:** `border-red-400` + faint red fill, `aria-invalid`, and a `role="alert"` message in `red-600` below the field. State is never signaled by color alone — text + aria accompany it.
- **Select:** Custom teal chevron via inline SVG `background-image` (no glyph arrow); `appearance-none`.
- **Checkbox:** `h-5 w-5`, `accent-spot-500`; two separate, unchecked SMS-consent boxes, neither required.

### Navigation
- **Style:** Sticky header at `--header-h` (4.25rem), transparent at top, transitioning to `paper/90` + `backdrop-blur` + hairline shadow once scrolled. Links are `0.875rem` semibold `ink-soft` → `teal-800` on hover.
- **Mobile:** Hamburger toggles a full-width paper drop panel (opacity + `-translate-y-2`), body scroll locked while open; a persistent "Free quote" CTA.

### The Wipe Reveal (signature)
A draggable before/after comparator in the hero: one clean photo (the LCP image) with a dulled, grimed copy clipped over it via `clip-path: inset(...)`. The divider carries the `.wipe-edge` (a white-to-turquoise foam highlight) and a round `.pin` handle with a turquoise ring. It auto-demonstrates once on load (eased cubic over 1400ms), is pointer-draggable and keyboard-operable (`role="slider"`, arrow/Home/End keys, live `aria-valuetext`), and settles to a static split under reduced motion. "Before"/"After" badges label the two registers in uppercase.

### Enamel Pins & Seal (signature)
Trust marks render as pill/rounded chips with the `.pin` shadow stack (inset highlight + contact line + cast shadow) for a physical enamel-badge feel. A circular certification seal (`SealBadge`) echoes the logo with arc text ("FROM SPOT / TO SPOTLESS") and the turquoise spark, anchored to the hero aperture.

## Do's and Don'ts

### Do:
- **Do** reserve turquoise (`spot-500`/`spot-400`) for the live/active element — the next action, the active state, the spark. (The Reserved Spot Rule.)
- **Do** keep every surface in one of the two registers: dark teal "before" or paper/mint "spotless." (The Two-Register Rule.)
- **Do** deliver section headings through the `wipe` reveal and cards through the soft `up` rise, so the signature gesture recurs down the page.
- **Do** keep light-register surfaces flat at rest with `mist-200` hairline rings; let shadows appear only on hover/scroll/focus. (The Flat-At-Rest Rule.)
- **Do** draw icons and decorative marks as authored SVG with a consistent 1.6px round-cap stroke.
- **Do** respect `prefers-reduced-motion` on every animation (intro, hero demo, scroll reveals) and label form state with text + aria, never color alone.
- **Do** round elements by size tier (pills for chips/buttons, `0.75–1rem` for inputs, `1.5–2rem` for cards, `2.25rem` for the hero aperture).

### Don't:
- **Don't** use Inter, a system default display face, or any generic purple/violet gradient. (Brand-locked.)
- **Don't** use emoji or unicode glyphs as icons.
- **Don't** scatter turquoise as a passive background fill, or let two or more primary turquoise actions compete on one screen.
- **Don't** fabricate testimonials, ratings, counts, pricing, or credentials; the reviews section stays hidden while empty.
- **Don't** fall back to the category's symmetric split-hero with an equal-card row; grids are asymmetric and the hero leads with the reveal.

<!-- not-canonized: none. The icon set is authored SVG (no glyphs); the uppercase "Before"/"After" photo badges are functional labels on the comparator, not editorial kickers; the `.pin` cast shadows are the world's own enamel-badge material, not a generic offset-shadow defect. No prohibited device is canonized and no defect was recorded to legitimize a finding. -->
