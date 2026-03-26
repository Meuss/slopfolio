# Portfolio Rebuild -- Design Spec

## Overview

Rebuild thomasmiller.ch as a single-page freelance portfolio targeting Swiss clients. SvelteKit 5 + Tailwind CSS, bilingual (FR primary, EN toggle), dark aesthetic with WebGL fluid simulation background.

## Goal

Convert visitors into freelance clients. The site should feel premium, creative, and technically impressive while remaining approachable and easy to navigate.

## Tech Stack

- **Framework:** SvelteKit 5 (Svelte 5 with runes)
- **Styling:** Tailwind CSS 4
- **Animations:** GSAP (text scrambler) + CSS/Intersection Observer (scroll reveals)
- **WebGL:** Custom fluid simulation (upgraded from current Pavel Dobryakov-based implementation)
- **Contact form:** Formspree (or similar service)
- **Deployment:** Netlify (adapter-netlify)
- **Language:** TypeScript

## Visual Identity

### Color Palette

| Token   | Value     | Usage                    |
|---------|-----------|--------------------------|
| black   | `#010101` | Background               |
| gray    | `#2E2E2E` | Card backgrounds, borders|
| orange  | `#FF7D00` | Accent, CTAs, highlights |
| beige   | `#FFECD1` | Primary text             |
| white   | `#FFFFFF` | Secondary text, nav      |

### Typography

- **Headings:** Warownia (slab-serif, custom woff2) -- bold, distinctive personality
- **Body:** Archivo (sans-serif, custom woff2) -- clean, readable
- **Base size:** 24px desktop, scaling down on mobile
- **Heading scale:** Hero name ~4rem, section titles ~2.5rem

### WebGL Fluid Simulation

Full-screen fixed canvas behind all content (z-index: -10, pointer-events: none). Cursor-reactive fluid trails with warm color palette (oranges, beiges, subtle reds). Responds to mouse movement on desktop, touch on mobile. Initial random splat on page load. Upgraded from current implementation:

- Higher dye resolution for smoother visuals
- Color palette constrained to brand colors (warm tones only, no random rainbow)
- Subtler default state, more reactive on interaction
- Performance-optimized: pause when tab not visible, reduce resolution on low-end devices

## Bilingual System

- **Primary language:** French
- **Secondary language:** English
- **Toggle:** FR/EN switch in the navigation bar
- **Implementation:** SvelteKit i18n approach -- translations stored in JSON files (`/src/lib/i18n/fr.json`, `/src/lib/i18n/en.json`). Language state stored in a Svelte store, persisted to localStorage. URL does not change (no `/en/` prefix -- single page, no SEO concern for English version).
- **Default:** French. Browser language detection not needed -- always start in French.

## Page Structure (Single Page, Top to Bottom)

### 1. Navigation (Sticky)

- Hidden at hero (full-screen hero doesn't need nav)
- Appears on scroll past hero section (slide down animation)
- Left: Name/logo "Thomas Miller"
- Right: Section links (Services, Projets, A propos, Contact) + FR/EN toggle
- Translucent dark background with backdrop blur
- Mobile: hamburger menu

### 2. Hero Section

- Full viewport height, vertically centered content
- **Name:** "Thomas Miller" -- large Warownia heading (~4rem)
- **Animated tagline:** Scrambler effect cycling through:
  1. "Developpeur web freelance"
  2. "Je fais [des sites web]" (bracketed = orange)
  3. "Je developpe [des applications]"
  4. "Je gere le [frontend]"
  5. "Je gere le [backend]"
  6. "Je fais du [e-commerce]"
  7. "Je suis [un passionne]"
  8. "[Je suis celui qu'il vous faut]"
- **Value prop:** Short paragraph about being a Swiss-based freelance developer
- **CTA button:** "Discutons de votre projet" -- scrolls to contact section. Orange background, dark text.
- **Social links:** Email, GitHub (github.com/Meuss), LinkedIn -- icon row with hover effects
- **Subtle gradient glow:** Warm orange/beige radial gradient in lower-right corner (like current site)

### 3. Services Section

- Section title: "Services" with orange underline accent
- Grid layout: 2 columns on desktop, 1 on mobile
- 6 service cards:
  1. **Sites web** -- Creation de sites web modernes et performants
  2. **Applications** -- Developpement d'applications web sur mesure
  3. **E-commerce** -- Solutions e-commerce completes
  4. **Frontend** -- Interfaces utilisateur reactives et accessibles
  5. **Backend** -- APIs et architectures serveur robustes
  6. **SEO** -- Optimisation pour les moteurs de recherche
- Each card: icon (simple SVG or emoji-free icon), title, short description
- Card style: dark gray background (#2E2E2E), subtle border, orange accent on hover (left border or icon highlight)
- Scroll-reveal animation: cards fade in and slide up as they enter viewport

### 4. Projects Section

- Section title: "Projets"
- Grid layout: 3 columns desktop, 2 tablet, 1 mobile
- **Context note:** Most projects were completed while working with **macmac** or **Marvelous Digital** agencies. Contribution level varies -- some were fully built by Thomas, others he contributed to. Each card should indicate the agency context and role level.
- Project cards, all structured identically:
  - Project name (heading)
  - Client URL
  - Agency context ("avec macmac" / "avec Marvelous Digital" / "Projet personnel")
  - Role indicator (e.g., "Developpement complet", "Contribution", "Projet personnel")
  - Brief description (placeholder for now: "Description a venir")
  - Hover effect: subtle scale + orange border glow
  - Click: opens client URL in new tab
- Card style: dark gray background, rounded corners
- **Ordering:** newest first (Melocoton at top)

**Projects list:**

*Freelance / Personal:*
1. Melocoton -- melocoton-club.ch (featured/latest)
2. Retour -- info-retour.ch
3. Swiss Cantons Quiz -- swiss-cantons-quiz.netlify.app (personal project)
4. Gruyere Padel -- gruyerepadel.ch

*With Marvelous Digital:*
5. Bains de Lavey -- bains-lavey.ch
6. Marvelous Digital -- marvelous.digital
7. J30x Demarche -- j30x.demarche.ch
8. Opera de Lausanne -- opera-lausanne.ch
9. Verbier Festival -- verbierfestival.com
10. Lausanne Tourisme -- lausanne-tourisme.ch
11. SPIE -- spie.ch
12. Ardentis -- ardentis.ch

*With macmac:*
13. Metzgerei Aeberhard -- metzgerei-aeberhard.ch
14. Dietschweiler Stiftung -- dietschweiler-stiftung.ch
15. Camping Muntelier -- camping-muntelier.ch
16. Familizy -- familizy.ch
17. macmac -- macmac.ch
18. niche -- niche.cc
19. Sennlab -- sennlab.ch
20. Isler & Pedrazzini -- islerpedrazzini.ch
21. Hertigfleurs -- hertigfleurs.ch
22. Adler Murten -- adler-murten.ch
23. tks architekten -- tksarchitekten.ch
24. cci-cotting -- cci-cotting.ch
25. Bimbosan -- bimbosan.ch
26. The Singlemalt Shop -- singlemalt-shop.ch
27. Le Cric -- cricprint.ch
28. Kaserei Murten -- kaeserei-murten.ch
29. AAS Architecture -- aas-architecture.ch

### 5. About Section

- Section title: "A propos"
- Two-column layout on desktop: text left, optional photo/visual right
- Content: who Thomas is, years of experience, Swiss-based, passion for web development, what makes him different (personal attention, quality, reliability)
- Tone: professional but warm, first-person
- Stats row: "25+ projets realises", "7+ annees d'experience", "Suisse" with flag icon
- Scroll-reveal animation

### 6. Contact Section

- Section title: "Contact"
- Two-column layout: form left, info right
- **Form fields:** Name, Email, Message (no phone -- keep it simple)
- **Form submission:** Formspree endpoint (configurable via env var)
- **Form validation:** Client-side (required fields, email format)
- **Success/error states:** Inline feedback after submission
- **Right column:** Direct email link (thomas.miller147@gmail.com), social links, "Basé en Suisse" note
- **Fallback CTA:** "Ou envoyez-moi un email directement" with mailto link

### 7. Footer

- Minimal: copyright, social links, "Built with SvelteKit" (optional)
- Back-to-top button

## Responsive Breakpoints

- **Desktop:** 1024px+
- **Tablet:** 768px - 1023px
- **Mobile:** < 768px
- Mobile-first Tailwind approach

## Scroll Animations

- Intersection Observer-based (no heavy library)
- Sections fade in + slide up on enter
- Staggered card animations in grids
- Keep it subtle -- no jarring movements
- Respect `prefers-reduced-motion`

## Performance

- Static adapter where possible, fallback to Netlify adapter for form handling
- Font preloading for Warownia and Archivo
- WebGL canvas: requestAnimationFrame loop, pause when not visible (Page Visibility API)
- Lazy-load project images (when added later)
- Target: Lighthouse 90+ on all metrics

## File Structure

```
src/
  lib/
    components/
      Hero.svelte
      Services.svelte
      Projects.svelte
      About.svelte
      Contact.svelte
      Nav.svelte
      Footer.svelte
      Fluid.svelte          -- WebGL fluid simulation
      Scrambler.svelte       -- GSAP text animation
      ScrollReveal.svelte    -- intersection observer wrapper
    i18n/
      fr.json
      en.json
      index.ts               -- i18n store and helpers
    data/
      projects.ts            -- project list data
      services.ts            -- services data
  routes/
    +page.svelte             -- single page, composes all sections
    +layout.svelte           -- global layout (nav, fluid bg, footer)
  app.html
  app.css                    -- Tailwind imports, global styles, font-face
static/
  fonts/                     -- Warownia + Archivo woff2 files
  favicon.ico
```
