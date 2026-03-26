# Portfolio Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild thomasmiller.ch as a single-page dark-themed freelance portfolio with WebGL fluid simulation, bilingual support, and all content sections.

**Architecture:** SvelteKit 5 single-page app with Svelte 5 runes. All sections rendered on one route. i18n via JSON translation files + Svelte store. WebGL fluid sim as a fixed background canvas. Contact form via Formspree.

**Tech Stack:** SvelteKit 5, Svelte 5 (runes), Tailwind CSS 4, GSAP (text scrambler), TypeScript, Netlify adapter

**Spec:** `docs/superpowers/specs/2026-03-26-portfolio-rebuild-design.md`

---

## File Structure

```
src/
  lib/
    components/
      Nav.svelte              -- sticky nav, scroll-aware visibility, mobile hamburger
      Hero.svelte             -- full-height hero with name, scrambler, CTA, socials
      Scrambler.svelte        -- GSAP-powered text scramble animation
      Services.svelte         -- services grid with cards
      Projects.svelte         -- projects grid with cards
      About.svelte            -- about section with stats
      Contact.svelte          -- contact form + direct email
      Footer.svelte           -- minimal footer with back-to-top
      Fluid.svelte            -- WebGL fluid simulation canvas
      ScrollReveal.svelte     -- intersection observer reveal wrapper
    i18n/
      fr.json                 -- French translations
      en.json                 -- English translations
      index.ts                -- i18n store, t() helper, language toggle
    data/
      projects.ts             -- project list with agency context
      services.ts             -- services list with icons
  routes/
    +page.svelte              -- composes all sections
    +layout.svelte            -- global layout (nav, fluid bg, footer)
  app.html                    -- HTML template with font preloads
  app.css                     -- Tailwind imports, @font-face, custom properties
static/
  fonts/
    warownia-*.woff2          -- heading font files
    archivo-*.woff2           -- body font files
  favicon.ico
svelte.config.js
tailwind.config.ts
vite.config.ts
package.json
netlify.toml
.gitignore
```

---

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`, `svelte.config.js`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `src/app.html`, `src/app.css`, `netlify.toml`, `.gitignore`

- [ ] **Step 1: Create SvelteKit 5 project**

```bash
cd /Users/thomas/web/perso/learning/slopfolio
npx sv create . --template minimal --types ts --no-add-ons --no-install
```

Select defaults when prompted. This scaffolds SvelteKit 5 with TypeScript.

- [ ] **Step 2: Install dependencies**

```bash
npm install
npm install -D @sveltejs/adapter-netlify tailwindcss @tailwindcss/vite gsap
```

- [ ] **Step 3: Configure Tailwind CSS 4**

Replace `src/app.css` with:

```css
@import 'tailwindcss';

@theme {
  --color-tblack: #010101;
  --color-tgray: #2E2E2E;
  --color-torange: #FF7D00;
  --color-tbeige: #FFECD1;

  --font-heading: 'Warownia', serif;
  --font-body: 'Archivo', sans-serif;
}

@font-face {
  font-family: 'Warownia';
  src: url('/fonts/warownia-bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Warownia';
  src: url('/fonts/warownia-medium.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Warownia';
  src: url('/fonts/warownia-regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Archivo';
  src: url('/fonts/archivo-light.woff2') format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Archivo';
  src: url('/fonts/archivo-regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Archivo';
  src: url('/fonts/archivo-medium.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'Archivo';
  src: url('/fonts/archivo-semibold.woff2') format('woff2');
  font-weight: 600;
  font-style: normal;
  font-display: swap;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  background-color: var(--color-tblack);
  color: var(--color-tbeige);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@media (min-width: 1024px) {
  html {
    font-size: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

- [ ] **Step 4: Configure Vite with Tailwind plugin**

Update `vite.config.ts`:

```ts
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()]
});
```

- [ ] **Step 5: Configure SvelteKit with Netlify adapter**

Update `svelte.config.js`:

```js
import adapter from '@sveltejs/adapter-netlify';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter()
  }
};

export default config;
```

- [ ] **Step 6: Update app.html with font preloads**

Replace `src/app.html`:

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="Thomas Miller — Développeur web freelance pour des clients dans toute la Suisse" />
    <meta property="og:title" content="Thomas Miller | Développeur web freelance" />
    <meta property="og:description" content="Développeur web freelance pour des clients dans toute la Suisse" />
    <link rel="icon" href="%sveltekit.assets%/favicon.ico" />
    <link rel="preload" href="/fonts/warownia-bold.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/archivo-regular.woff2" as="font" type="font/woff2" crossorigin />
    %sveltekit.head%
  </head>
  <body data-sveltekit-preload-data="hover">
    <div style="display: contents">%sveltekit.body%</div>
  </body>
</html>
```

- [ ] **Step 7: Add netlify.toml**

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "build"
```

- [ ] **Step 8: Update .gitignore**

Append to `.gitignore`:

```
.superpowers/
```

- [ ] **Step 9: Copy font files from existing repo**

```bash
# Clone the existing repo temporarily to get font files
git clone --branch temporary-golive --depth 1 https://github.com/Meuss/thomasmiller-sveltekit.git /tmp/tm-old
mkdir -p static/fonts
cp /tmp/tm-old/static/fonts/*.woff2 static/fonts/
rm -rf /tmp/tm-old
```

Verify fonts are in place:

```bash
ls static/fonts/
```

Expected: warownia and archivo woff2 files.

- [ ] **Step 10: Verify scaffold runs**

```bash
npm run dev -- --open
```

Expected: SvelteKit dev server starts, browser opens to a blank dark page with correct background color.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: scaffold SvelteKit 5 project with Tailwind and fonts"
```

---

### Task 2: i18n System

**Files:**
- Create: `src/lib/i18n/fr.json`, `src/lib/i18n/en.json`, `src/lib/i18n/index.ts`

- [ ] **Step 1: Create French translations**

Create `src/lib/i18n/fr.json`:

```json
{
  "nav": {
    "services": "Services",
    "projects": "Projets",
    "about": "À propos",
    "contact": "Contact"
  },
  "hero": {
    "name": "Thomas Miller",
    "taglines": [
      "Développeur web freelance",
      "Je fais {des sites web}",
      "Je développe {des applications}",
      "Je gère le {frontend}",
      "Je gère le {backend}",
      "Je fais du {e-commerce}",
      "Je suis {un passionné}",
      "{Je suis celui qu'il vous faut}"
    ],
    "description": "Développeur web passionné basé en Suisse, prêt à concrétiser vos projets numériques. Sites web, applications et solutions e-commerce performantes — votre succès, ma priorité.",
    "cta": "Discutons de votre projet"
  },
  "services": {
    "title": "Services",
    "items": [
      {
        "title": "Sites web",
        "description": "Création de sites web modernes, rapides et optimisés pour tous les appareils."
      },
      {
        "title": "Applications",
        "description": "Développement d'applications web sur mesure adaptées à vos besoins spécifiques."
      },
      {
        "title": "E-commerce",
        "description": "Solutions e-commerce complètes pour vendre en ligne efficacement."
      },
      {
        "title": "Frontend",
        "description": "Interfaces utilisateur réactives, accessibles et soignées dans les moindres détails."
      },
      {
        "title": "Backend",
        "description": "APIs et architectures serveur robustes pour des applications fiables."
      },
      {
        "title": "SEO",
        "description": "Optimisation pour les moteurs de recherche afin de maximiser votre visibilité."
      }
    ]
  },
  "projects": {
    "title": "Projets",
    "description_placeholder": "Description à venir",
    "with": "avec",
    "personal": "Projet personnel",
    "visit": "Visiter"
  },
  "about": {
    "title": "À propos",
    "text": "Développeur web passionné basé en Suisse, je mets mon expertise au service de vos projets numériques. Que ce soit pour un site vitrine, une application web ou une solution e-commerce, je m'engage à livrer un travail de qualité, avec une attention particulière aux détails et aux performances. Chaque projet est une opportunité de créer quelque chose d'unique ensemble.",
    "stats": {
      "projects": "projets réalisés",
      "experience": "années d'expérience",
      "location": "Suisse"
    }
  },
  "contact": {
    "title": "Contact",
    "name": "Nom",
    "email": "Email",
    "message": "Message",
    "send": "Envoyer",
    "sending": "Envoi en cours...",
    "success": "Message envoyé ! Je vous répondrai rapidement.",
    "error": "Une erreur est survenue. Veuillez réessayer.",
    "or": "Ou envoyez-moi un email directement",
    "based_in": "Basé en Suisse"
  },
  "footer": {
    "rights": "Tous droits réservés",
    "back_to_top": "Retour en haut"
  }
}
```

- [ ] **Step 2: Create English translations**

Create `src/lib/i18n/en.json`:

```json
{
  "nav": {
    "services": "Services",
    "projects": "Projects",
    "about": "About",
    "contact": "Contact"
  },
  "hero": {
    "name": "Thomas Miller",
    "taglines": [
      "Freelance web developer",
      "I build {websites}",
      "I develop {applications}",
      "I handle the {frontend}",
      "I handle the {backend}",
      "I do {e-commerce}",
      "I am {passionate}",
      "{I'm the one you need}"
    ],
    "description": "Passionate web developer based in Switzerland, ready to bring your digital projects to life. Websites, applications, and high-performance e-commerce solutions — your success is my priority.",
    "cta": "Let's discuss your project"
  },
  "services": {
    "title": "Services",
    "items": [
      {
        "title": "Websites",
        "description": "Modern, fast websites optimized for all devices."
      },
      {
        "title": "Applications",
        "description": "Custom web applications tailored to your specific needs."
      },
      {
        "title": "E-commerce",
        "description": "Complete e-commerce solutions to sell online effectively."
      },
      {
        "title": "Frontend",
        "description": "Responsive, accessible user interfaces with meticulous attention to detail."
      },
      {
        "title": "Backend",
        "description": "Robust APIs and server architectures for reliable applications."
      },
      {
        "title": "SEO",
        "description": "Search engine optimization to maximize your visibility."
      }
    ]
  },
  "projects": {
    "title": "Projects",
    "description_placeholder": "Description coming soon",
    "with": "with",
    "personal": "Personal project",
    "visit": "Visit"
  },
  "about": {
    "title": "About",
    "text": "I'm a passionate web developer based in Switzerland, putting my expertise at the service of your digital projects. Whether it's a showcase website, a web application, or an e-commerce solution, I'm committed to delivering quality work with particular attention to detail and performance. Every project is an opportunity to create something unique together.",
    "stats": {
      "projects": "projects completed",
      "experience": "years of experience",
      "location": "Switzerland"
    }
  },
  "contact": {
    "title": "Contact",
    "name": "Name",
    "email": "Email",
    "message": "Message",
    "send": "Send",
    "sending": "Sending...",
    "success": "Message sent! I'll get back to you shortly.",
    "error": "Something went wrong. Please try again.",
    "or": "Or send me an email directly",
    "based_in": "Based in Switzerland"
  },
  "footer": {
    "rights": "All rights reserved",
    "back_to_top": "Back to top"
  }
}
```

- [ ] **Step 3: Create i18n store and helpers**

Create `src/lib/i18n/index.ts`:

```ts
import { writable, derived } from 'svelte/store';
import fr from './fr.json';
import en from './en.json';

export type Lang = 'fr' | 'en';

const translations: Record<Lang, typeof fr> = { fr, en };

function getInitialLang(): Lang {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('lang');
    if (saved === 'fr' || saved === 'en') return saved;
  }
  return 'fr';
}

export const lang = writable<Lang>(getInitialLang());

lang.subscribe((value) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('lang', value);
    document.documentElement.lang = value;
  }
});

export const t = derived(lang, ($lang) => translations[$lang]);

export function toggleLang() {
  lang.update((l) => (l === 'fr' ? 'en' : 'fr'));
}
```

- [ ] **Step 4: Verify i18n module resolves**

```bash
npm run build
```

Expected: Build succeeds with no errors.

- [ ] **Step 5: Commit**

```bash
git add src/lib/i18n/
git commit -m "feat: add bilingual i18n system (FR/EN)"
```

---

### Task 3: Data Files

**Files:**
- Create: `src/lib/data/projects.ts`, `src/lib/data/services.ts`

- [ ] **Step 1: Create projects data**

Create `src/lib/data/projects.ts`:

```ts
export type Agency = 'freelance' | 'marvelous' | 'macmac';

export interface Project {
  name: string;
  url: string;
  agency: Agency;
}

export const agencyLabels: Record<Agency, { fr: string; en: string }> = {
  freelance: { fr: 'Projet personnel', en: 'Personal project' },
  marvelous: { fr: 'avec Marvelous Digital', en: 'with Marvelous Digital' },
  macmac: { fr: 'avec macmac', en: 'with macmac' }
};

export const projects: Project[] = [
  { name: 'Melocoton', url: 'https://melocoton-club.ch/', agency: 'freelance' },
  { name: 'Swiss Cantons Quiz', url: 'https://swiss-cantons-quiz.netlify.app/', agency: 'freelance' },
  { name: 'Dietschweiler Stiftung', url: 'https://dietschweiler-stiftung.ch/', agency: 'marvelous' },
  { name: 'Gruyère Padel', url: 'https://gruyerepadel.ch/', agency: 'marvelous' },
  { name: 'Camping Muntelier', url: 'https://camping-muntelier.ch/', agency: 'marvelous' },
  { name: 'SPIE', url: 'https://spie.ch/', agency: 'marvelous' },
  { name: 'Bains de Lavey', url: 'https://bains-lavey.ch/', agency: 'marvelous' },
  { name: 'Marvelous Digital', url: 'https://marvelous.digital/', agency: 'marvelous' },
  { name: 'J30x Démarche', url: 'https://j30x.demarche.ch/', agency: 'marvelous' },
  { name: 'Opéra de Lausanne', url: 'https://opera-lausanne.ch/', agency: 'marvelous' },
  { name: 'Verbier Festival', url: 'https://verbierfestival.com/', agency: 'marvelous' },
  { name: 'Lausanne Tourisme', url: 'https://www.lausanne-tourisme.ch/fr/', agency: 'marvelous' },
  { name: 'Ardentis', url: 'https://ardentis.ch/', agency: 'marvelous' },
  { name: 'Retour', url: 'https://info-retour.ch/', agency: 'macmac' },
  { name: 'Metzgerei Aeberhard', url: 'https://metzgerei-aeberhard.ch/', agency: 'macmac' },
  { name: 'Familizy', url: 'https://familizy.ch/', agency: 'macmac' },
  { name: 'macmac', url: 'https://macmac.ch/', agency: 'macmac' },
  { name: 'niche', url: 'https://niche.cc/', agency: 'macmac' },
  { name: 'Sennlab', url: 'https://sennlab.ch/', agency: 'macmac' },
  { name: 'Isler & Pedrazzini', url: 'https://islerpedrazzini.ch/', agency: 'macmac' },
  { name: 'Hertigfleurs', url: 'https://hertigfleurs.ch/', agency: 'macmac' },
  { name: 'Adler Murten', url: 'https://adler-murten.ch/', agency: 'macmac' },
  { name: 'tks architekten', url: 'https://tksarchitekten.ch/', agency: 'macmac' },
  { name: 'cci-cotting', url: 'https://cci-cotting.ch/', agency: 'macmac' },
  { name: 'Bimbosan', url: 'https://bimbosan.ch/', agency: 'macmac' },
  { name: 'The Singlemalt Shop', url: 'https://singlemalt-shop.ch/', agency: 'macmac' },
  { name: 'Le Cric', url: 'https://cricprint.ch/', agency: 'macmac' },
  { name: 'Käserei Murten', url: 'https://kaeserei-murten.ch/', agency: 'macmac' },
  { name: 'AAS Architecture', url: 'https://aas-architecture.ch/', agency: 'macmac' }
];
```

- [ ] **Step 2: Create services data**

Create `src/lib/data/services.ts`:

```ts
export interface Service {
  icon: string;
  key: number;
}

export const services: Service[] = [
  { icon: 'M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418', key: 0 },
  { icon: 'M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0 0 21 18V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v12a2.25 2.25 0 0 0 2.25 2.25z', key: 1 },
  { icon: 'M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0z', key: 2 },
  { icon: 'M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25z', key: 3 },
  { icon: 'M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0h.375a2.625 2.625 0 0 1 0 5.25H3.375a2.625 2.625 0 0 1 0-5.25H3.75', key: 4 },
  { icon: 'M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v-5.5m3 5.5v-5.5m3 5.5v-5.5', key: 5 }
];
```

- [ ] **Step 3: Verify data files compile**

```bash
npm run build
```

Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add src/lib/data/
git commit -m "feat: add projects and services data"
```

---

### Task 4: Layout and ScrollReveal

**Files:**
- Create: `src/lib/components/ScrollReveal.svelte`
- Modify: `src/routes/+layout.svelte`

- [ ] **Step 1: Create ScrollReveal component**

Create `src/lib/components/ScrollReveal.svelte`:

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
    delay?: number;
    threshold?: number;
  }

  let { children, delay = 0, threshold = 0.1 }: Props = $props();

  let el: HTMLDivElement | undefined = $state();
  let visible = $state(false);

  $effect(() => {
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      visible = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);

    return () => observer.disconnect();
  });
</script>

<div
  bind:this={el}
  class="transition-all duration-700 ease-out"
  style:opacity={visible ? 1 : 0}
  style:transform={visible ? 'translateY(0)' : 'translateY(30px)'}
  style:transition-delay="{delay}ms"
>
  {@render children()}
</div>
```

- [ ] **Step 2: Create base layout**

Replace `src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<div class="min-h-screen bg-tblack text-tbeige">
  {@render children()}
</div>
```

- [ ] **Step 3: Verify layout renders**

```bash
npm run dev
```

Visit `http://localhost:5173`. Expected: dark background page.

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/ScrollReveal.svelte src/routes/+layout.svelte
git commit -m "feat: add layout and scroll reveal component"
```

---

### Task 5: Navigation

**Files:**
- Create: `src/lib/components/Nav.svelte`

- [ ] **Step 1: Create Nav component**

Create `src/lib/components/Nav.svelte`:

```svelte
<script lang="ts">
  import { t, lang, toggleLang } from '$lib/i18n';

  let scrolled = $state(false);
  let mobileOpen = $state(false);

  const sections = ['services', 'projects', 'about', 'contact'] as const;

  function handleScroll() {
    scrolled = window.scrollY > window.innerHeight * 0.8;
  }

  function scrollTo(id: string) {
    mobileOpen = false;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<svelte:window onscroll={handleScroll} />

<nav
  class="fixed top-0 left-0 right-0 z-50 transition-transform duration-300 {scrolled
    ? 'translate-y-0'
    : '-translate-y-full'}"
>
  <div class="bg-tblack/80 backdrop-blur-md border-b border-tbeige/10">
    <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
      <button
        onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        class="font-heading text-lg font-bold text-tbeige hover:text-torange transition-colors"
      >
        Thomas Miller
      </button>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-8">
        {#each sections as section}
          <button
            onclick={() => scrollTo(section)}
            class="text-sm text-tbeige/70 hover:text-torange transition-colors"
          >
            {$t.nav[section]}
          </button>
        {/each}
        <button
          onclick={toggleLang}
          class="text-sm font-medium px-3 py-1 border border-tbeige/20 rounded-full text-tbeige/70 hover:text-torange hover:border-torange transition-colors"
        >
          {$lang === 'fr' ? 'EN' : 'FR'}
        </button>
      </div>

      <!-- Mobile hamburger -->
      <button
        class="md:hidden text-tbeige p-2"
        onclick={() => (mobileOpen = !mobileOpen)}
        aria-label="Menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          {#if mobileOpen}
            <path d="M6 18L18 6M6 6l12 12" />
          {:else}
            <path d="M4 6h16M4 12h16M4 18h16" />
          {/if}
        </svg>
      </button>
    </div>
  </div>

  <!-- Mobile menu -->
  {#if mobileOpen}
    <div class="md:hidden bg-tblack/95 backdrop-blur-md border-b border-tbeige/10">
      <div class="px-6 py-4 flex flex-col gap-4">
        {#each sections as section}
          <button
            onclick={() => scrollTo(section)}
            class="text-left text-tbeige/70 hover:text-torange transition-colors"
          >
            {$t.nav[section]}
          </button>
        {/each}
        <button
          onclick={toggleLang}
          class="text-left text-sm font-medium text-tbeige/70 hover:text-torange transition-colors"
        >
          {$lang === 'fr' ? 'English' : 'Français'}
        </button>
      </div>
    </div>
  {/if}
</nav>
```

- [ ] **Step 2: Add Nav to layout**

Update `src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<Nav />
<div class="min-h-screen bg-tblack text-tbeige">
  {@render children()}
</div>
```

- [ ] **Step 3: Verify nav behavior**

```bash
npm run dev
```

Expected: Nav is hidden at top, appears when scrolling down. FR/EN toggle works. Mobile hamburger works at narrow widths.

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/Nav.svelte src/routes/+layout.svelte
git commit -m "feat: add sticky navigation with i18n toggle"
```

---

### Task 6: Hero Section with Scrambler

**Files:**
- Create: `src/lib/components/Scrambler.svelte`, `src/lib/components/Hero.svelte`

- [ ] **Step 1: Create Scrambler component**

Create `src/lib/components/Scrambler.svelte`:

```svelte
<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { gsap } from 'gsap';
  import { TextPlugin } from 'gsap/TextPlugin';

  interface Props {
    phrases: string[];
  }

  let { phrases }: Props = $props();

  let el: HTMLSpanElement | undefined = $state();
  let orangeEl: HTMLSpanElement | undefined = $state();
  let timeline: gsap.core.Timeline | undefined;

  onMount(() => {
    gsap.registerPlugin(TextPlugin);

    if (!el || !orangeEl) return;

    timeline = gsap.timeline({ repeat: -1 });

    for (const phrase of phrases) {
      const match = phrase.match(/^(.*?)\{(.+?)\}(.*)$/);

      if (match) {
        const [, before, highlighted, after] = match;
        timeline
          .to(el, { duration: 0.6, text: before, ease: 'none' }, '+=2')
          .to(orangeEl, { duration: 0.6, text: highlighted, ease: 'none' }, '<')
          .to({}, { duration: 0 }, () => {
            if (el) el.textContent = before;
            if (orangeEl) orangeEl.textContent = highlighted;
          })
          .set({}, {}, '+=2');

        if (after) {
          timeline.to(el, { duration: 0.3, text: before + after, ease: 'none' }, '<+=0.6');
        }
      } else {
        timeline
          .to(orangeEl, { duration: 0.1, text: '', ease: 'none' })
          .to(el, { duration: 0.8, text: phrase, ease: 'none' }, '<')
          .set({}, {}, '+=2');
      }
    }
  });

  onDestroy(() => {
    timeline?.kill();
  });
</script>

<span class="inline">
  <span bind:this={el}></span><span bind:this={orangeEl} class="text-torange"></span>
</span>
```

- [ ] **Step 2: Create Hero component**

Create `src/lib/components/Hero.svelte`:

```svelte
<script lang="ts">
  import { t } from '$lib/i18n';
  import Scrambler from './Scrambler.svelte';

  function scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<section class="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
  <!-- Gradient glow -->
  <div
    class="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] opacity-20"
    style="background: radial-gradient(circle, var(--color-torange) 0%, transparent 70%)"
  ></div>

  <div class="relative z-10 max-w-3xl">
    <h1 class="font-heading text-5xl md:text-7xl font-bold mb-4">
      {$t.hero.name}
    </h1>

    <h2 class="font-heading text-xl md:text-3xl font-medium mb-8 min-h-[2.5rem]">
      <Scrambler phrases={$t.hero.taglines} />
    </h2>

    <p class="text-tbeige/70 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
      {$t.hero.description}
    </p>

    <button
      onclick={scrollToContact}
      class="inline-block bg-torange text-tblack font-semibold px-8 py-3 rounded-lg hover:brightness-110 transition-all mb-12"
    >
      {$t.hero.cta}
    </button>

    <!-- Social links -->
    <div class="flex justify-center gap-6">
      <a
        href="mailto:thomas.miller147@gmail.com"
        class="text-tbeige/50 hover:text-torange transition-colors"
        aria-label="Email"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
          <path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
        </svg>
      </a>
      <a
        href="https://github.com/Meuss"
        target="_blank"
        rel="noopener noreferrer"
        class="text-tbeige/50 hover:text-torange transition-colors"
        aria-label="GitHub"
      >
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </a>
      <a
        href="https://www.linkedin.com/in/thomas-miller-ch/"
        target="_blank"
        rel="noopener noreferrer"
        class="text-tbeige/50 hover:text-torange transition-colors"
        aria-label="LinkedIn"
      >
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Add Hero to page**

Replace `src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
</script>

<Hero />
```

- [ ] **Step 4: Verify hero renders with scrambler**

```bash
npm run dev
```

Expected: Full-height hero with name, animated scrambler text cycling through taglines, CTA button, social icons. Orange highlights appear on bracketed words.

- [ ] **Step 5: Commit**

```bash
git add src/lib/components/Scrambler.svelte src/lib/components/Hero.svelte src/routes/+page.svelte
git commit -m "feat: add hero section with GSAP text scrambler"
```

---

### Task 7: Services Section

**Files:**
- Create: `src/lib/components/Services.svelte`

- [ ] **Step 1: Create Services component**

Create `src/lib/components/Services.svelte`:

```svelte
<script lang="ts">
  import { t } from '$lib/i18n';
  import { services } from '$lib/data/services';
  import ScrollReveal from './ScrollReveal.svelte';
</script>

<section id="services" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.services.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each services as service, i}
        <ScrollReveal delay={i * 100}>
          <div class="group bg-tgray rounded-xl p-6 border border-tbeige/5 hover:border-torange/30 transition-all duration-300">
            <div class="flex items-start gap-4">
              <div class="shrink-0 w-10 h-10 text-torange/70 group-hover:text-torange transition-colors">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d={service.icon} />
                </svg>
              </div>
              <div>
                <h3 class="font-heading text-lg font-bold mb-1 text-tbeige group-hover:text-torange transition-colors">
                  {$t.services.items[service.key].title}
                </h3>
                <p class="text-tbeige/60 text-sm leading-relaxed">
                  {$t.services.items[service.key].description}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add Services to page**

Update `src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
</script>

<Hero />
<Services />
```

- [ ] **Step 3: Verify services section**

```bash
npm run dev
```

Expected: Services section with 6 cards in a 2-col grid, icons, orange hover effects, scroll-reveal animations.

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/Services.svelte src/routes/+page.svelte
git commit -m "feat: add services section with cards and scroll reveal"
```

---

### Task 8: Projects Section

**Files:**
- Create: `src/lib/components/Projects.svelte`

- [ ] **Step 1: Create Projects component**

Create `src/lib/components/Projects.svelte`:

```svelte
<script lang="ts">
  import { t, lang } from '$lib/i18n';
  import { projects, agencyLabels } from '$lib/data/projects';
  import ScrollReveal from './ScrollReveal.svelte';
</script>

<section id="projects" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.projects.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each projects as project, i}
        <ScrollReveal delay={(i % 3) * 100}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            class="group block bg-tgray rounded-xl p-6 border border-tbeige/5 hover:border-torange/30 hover:scale-[1.02] transition-all duration-300"
          >
            <h3 class="font-heading text-lg font-bold text-tbeige group-hover:text-torange transition-colors mb-1">
              {project.name}
            </h3>
            <p class="text-torange/60 text-xs mb-3">
              {agencyLabels[project.agency][$lang]}
            </p>
            <p class="text-tbeige/50 text-sm">
              {$t.projects.description_placeholder}
            </p>
          </a>
        </ScrollReveal>
      {/each}
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add Projects to page**

Update `src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import Projects from '$lib/components/Projects.svelte';
</script>

<Hero />
<Services />
<Projects />
```

- [ ] **Step 3: Verify projects section**

```bash
npm run dev
```

Expected: 29 project cards in 3-col grid, each showing name, agency label, placeholder description. Hover shows orange border + slight scale.

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/Projects.svelte src/routes/+page.svelte
git commit -m "feat: add projects section with agency context"
```

---

### Task 9: About Section

**Files:**
- Create: `src/lib/components/About.svelte`

- [ ] **Step 1: Create About component**

Create `src/lib/components/About.svelte`:

```svelte
<script lang="ts">
  import { t } from '$lib/i18n';
  import ScrollReveal from './ScrollReveal.svelte';
</script>

<section id="about" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.about.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="max-w-3xl">
      <ScrollReveal>
        <p class="text-tbeige/80 text-base md:text-lg leading-relaxed mb-12">
          {$t.about.text}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <div class="flex flex-wrap gap-8">
          <div class="text-center">
            <div class="font-heading text-3xl md:text-4xl font-bold text-torange">25+</div>
            <div class="text-tbeige/60 text-sm mt-1">{$t.about.stats.projects}</div>
          </div>
          <div class="text-center">
            <div class="font-heading text-3xl md:text-4xl font-bold text-torange">7+</div>
            <div class="text-tbeige/60 text-sm mt-1">{$t.about.stats.experience}</div>
          </div>
          <div class="text-center">
            <div class="flex items-center gap-2">
              <span class="text-2xl">🇨🇭</span>
              <span class="font-heading text-xl font-bold text-torange">{$t.about.stats.location}</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add About to page**

Update `src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import About from '$lib/components/About.svelte';
</script>

<Hero />
<Services />
<Projects />
<About />
```

- [ ] **Step 3: Verify about section**

```bash
npm run dev
```

Expected: About section with text, stats row showing 25+ projects, 7+ years, Swiss flag.

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/About.svelte src/routes/+page.svelte
git commit -m "feat: add about section with stats"
```

---

### Task 10: Contact Section

**Files:**
- Create: `src/lib/components/Contact.svelte`

- [ ] **Step 1: Create Contact component**

Create `src/lib/components/Contact.svelte`:

```svelte
<script lang="ts">
  import { t } from '$lib/i18n';
  import ScrollReveal from './ScrollReveal.svelte';

  let name = $state('');
  let email = $state('');
  let message = $state('');
  let status = $state<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    status = 'sending';

    try {
      const res = await fetch(import.meta.env.VITE_FORMSPREE_URL || 'https://formspree.io/f/YOUR_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      if (res.ok) {
        status = 'success';
        name = '';
        email = '';
        message = '';
      } else {
        status = 'error';
      }
    } catch {
      status = 'error';
    }
  }
</script>

<section id="contact" class="py-24 px-6">
  <div class="max-w-6xl mx-auto">
    <ScrollReveal>
      <h2 class="font-heading text-3xl md:text-4xl font-bold mb-2">{$t.contact.title}</h2>
      <div class="w-12 h-1 bg-torange mb-16"></div>
    </ScrollReveal>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
      <ScrollReveal>
        <form onsubmit={handleSubmit} class="flex flex-col gap-5">
          <div>
            <label for="name" class="block text-sm text-tbeige/60 mb-1">{$t.contact.name}</label>
            <input
              id="name"
              type="text"
              bind:value={name}
              required
              class="w-full bg-tgray border border-tbeige/10 rounded-lg px-4 py-3 text-tbeige focus:border-torange focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label for="email" class="block text-sm text-tbeige/60 mb-1">{$t.contact.email}</label>
            <input
              id="email"
              type="email"
              bind:value={email}
              required
              class="w-full bg-tgray border border-tbeige/10 rounded-lg px-4 py-3 text-tbeige focus:border-torange focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label for="message" class="block text-sm text-tbeige/60 mb-1">{$t.contact.message}</label>
            <textarea
              id="message"
              bind:value={message}
              required
              rows="5"
              class="w-full bg-tgray border border-tbeige/10 rounded-lg px-4 py-3 text-tbeige focus:border-torange focus:outline-none transition-colors resize-none"
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            class="bg-torange text-tblack font-semibold px-8 py-3 rounded-lg hover:brightness-110 transition-all disabled:opacity-50 self-start"
          >
            {status === 'sending' ? $t.contact.sending : $t.contact.send}
          </button>

          {#if status === 'success'}
            <p class="text-green-400 text-sm">{$t.contact.success}</p>
          {/if}
          {#if status === 'error'}
            <p class="text-red-400 text-sm">{$t.contact.error}</p>
          {/if}
        </form>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <div class="flex flex-col gap-6 md:pl-8">
          <p class="text-tbeige/70">{$t.contact.or}</p>
          <a
            href="mailto:thomas.miller147@gmail.com"
            class="text-torange hover:brightness-110 transition-all text-lg break-all"
          >
            thomas.miller147@gmail.com
          </a>

          <div class="flex gap-4 mt-4">
            <a
              href="https://github.com/Meuss"
              target="_blank"
              rel="noopener noreferrer"
              class="text-tbeige/50 hover:text-torange transition-colors"
              aria-label="GitHub"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/thomas-miller-ch/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-tbeige/50 hover:text-torange transition-colors"
              aria-label="LinkedIn"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          <p class="text-tbeige/40 text-sm mt-4">🇨🇭 {$t.contact.based_in}</p>
        </div>
      </ScrollReveal>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add Contact to page**

Update `src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import About from '$lib/components/About.svelte';
  import Contact from '$lib/components/Contact.svelte';
</script>

<Hero />
<Services />
<Projects />
<About />
<Contact />
```

- [ ] **Step 3: Verify contact section**

```bash
npm run dev
```

Expected: Contact form with name/email/message fields, send button, direct email link on the right. Form submits (will fail without real Formspree ID but should show error state).

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/Contact.svelte src/routes/+page.svelte
git commit -m "feat: add contact section with form and direct email"
```

---

### Task 11: Footer

**Files:**
- Create: `src/lib/components/Footer.svelte`

- [ ] **Step 1: Create Footer component**

Create `src/lib/components/Footer.svelte`:

```svelte
<script lang="ts">
  import { t } from '$lib/i18n';

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<footer class="border-t border-tbeige/10 py-8 px-6">
  <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
    <p class="text-tbeige/40 text-sm">
      &copy; {new Date().getFullYear()} Thomas Miller. {$t.footer.rights}.
    </p>

    <button
      onclick={scrollToTop}
      class="text-tbeige/40 hover:text-torange text-sm transition-colors flex items-center gap-1"
    >
      {$t.footer.back_to_top}
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>
  </div>
</footer>
```

- [ ] **Step 2: Add Footer to layout**

Update `src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<Nav />
<div class="min-h-screen bg-tblack text-tbeige">
  {@render children()}
</div>
<Footer />
```

- [ ] **Step 3: Verify footer**

```bash
npm run dev
```

Expected: Minimal footer at bottom with copyright and back-to-top button.

- [ ] **Step 4: Commit**

```bash
git add src/lib/components/Footer.svelte src/routes/+layout.svelte
git commit -m "feat: add footer with back-to-top"
```

---

### Task 12: WebGL Fluid Simulation

**Files:**
- Create: `src/lib/components/Fluid.svelte`

This is the largest component. The fluid simulation is based on Pavel Dobryakov's WebGL-Fluid-Simulation, adapted for Svelte 5 with brand-constrained colors.

- [ ] **Step 1: Clone reference implementation and extract shader code**

```bash
git clone --depth 1 https://github.com/PavelDoGreat/WebGL-Fluid-Simulation.git /tmp/webgl-fluid
```

We'll use this as reference for the WebGL shaders and simulation logic.

- [ ] **Step 2: Create Fluid component**

Create `src/lib/components/Fluid.svelte`. This is a large file -- it contains the full WebGL fluid simulation adapted from the reference implementation. Key changes from the original:

- Wrapped in a Svelte 5 component with `$effect` for lifecycle
- Color palette constrained to warm tones (oranges, beiges, reds) -- no random rainbow
- Higher dye resolution (1024) for smoother visuals
- Pauses when tab not visible (Page Visibility API)
- Reduced simulation resolution on mobile for performance
- Initial splat on load with brand colors

```svelte
<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let canvas: HTMLCanvasElement | undefined = $state();
  let animationId: number;

  onMount(() => {
    if (!canvas) return;

    // Brand colors for fluid splats (warm palette only)
    const SPLAT_COLORS = [
      [1.0, 0.49, 0.0],   // #FF7D00 orange
      [1.0, 0.93, 0.82],  // #FFECD1 beige
      [0.8, 0.3, 0.0],    // dark orange
      [1.0, 0.6, 0.2],    // light orange
      [0.6, 0.2, 0.0],    // burnt orange
      [0.9, 0.7, 0.5],    // warm beige
    ];

    const config = {
      SIM_RESOLUTION: 128,
      DYE_RESOLUTION: 1024,
      CAPTURE_RESOLUTION: 512,
      DENSITY_DISSIPATION: 1.5,
      VELOCITY_DISSIPATION: 2.0,
      PRESSURE: 0.1,
      PRESSURE_ITERATIONS: 20,
      CURL: 30,
      SPLAT_RADIUS: 0.25,
      SPLAT_FORCE: 6000,
      SHADING: true,
      COLORFUL: false,
      COLOR_UPDATE_SPEED: 10,
      BACK_COLOR: { r: 1, g: 1, b: 1 },
      TRANSPARENT: true,
      BLOOM: false,
      SUNRAYS: false,
    };

    // Reduce resolution on mobile
    if (window.innerWidth < 768) {
      config.SIM_RESOLUTION = 64;
      config.DYE_RESOLUTION = 512;
    }

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    // -- WebGL fluid simulation implementation --
    // This follows the standard Navier-Stokes fluid simulation approach:
    // 1. Advection (move velocity/dye field)
    // 2. Diffusion (viscosity)
    // 3. Force application (mouse/touch input)
    // 4. Pressure solve (enforce incompressibility)
    // 5. Gradient subtraction

    const ext = {
      formatRGBA: { internalFormat: gl.RGBA16F, format: gl.RGBA },
      formatRG: { internalFormat: gl.RG16F, format: gl.RG },
      formatR: { internalFormat: gl.R16F, format: gl.RED },
      halfFloatTexType: gl.HALF_FLOAT,
      supportLinearFiltering: gl.getExtension('OES_texture_float_linear'),
    };

    gl.getExtension('EXT_color_buffer_float');

    function compileShader(type: number, source: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      return shader;
    }

    function createProgram(vertexSource: string, fragmentSource: string) {
      const program = gl!.createProgram()!;
      gl!.attachShader(program, compileShader(gl!.VERTEX_SHADER, vertexSource));
      gl!.attachShader(program, compileShader(gl!.FRAGMENT_SHADER, fragmentSource));
      gl!.linkProgram(program);
      return program;
    }

    const baseVertexShader = `#version 300 es
      precision highp float;
      in vec2 aPosition;
      out vec2 vUv;
      out vec2 vL;
      out vec2 vR;
      out vec2 vT;
      out vec2 vB;
      uniform vec2 texelSize;
      void main () {
        vUv = aPosition * 0.5 + 0.5;
        vL = vUv - vec2(texelSize.x, 0.0);
        vR = vUv + vec2(texelSize.x, 0.0);
        vT = vUv + vec2(0.0, texelSize.y);
        vB = vUv - vec2(0.0, texelSize.y);
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }`;

    const splatShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      out vec4 fragColor;
      void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        fragColor = vec4(base + splat, 1.0);
      }`;

    const advectionShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      out vec4 fragColor;
      void main () {
        vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
        vec4 result = dissipation * texture(uSource, coord);
        fragColor = result;
      }`;

    const divergenceShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      in vec2 vL;
      in vec2 vR;
      in vec2 vT;
      in vec2 vB;
      uniform sampler2D uVelocity;
      out vec4 fragColor;
      void main () {
        float L = texture(uVelocity, vL).x;
        float R = texture(uVelocity, vR).x;
        float T = texture(uVelocity, vT).y;
        float B = texture(uVelocity, vB).y;
        float div = 0.5 * (R - L + T - B);
        fragColor = vec4(div, 0.0, 0.0, 1.0);
      }`;

    const curlShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      in vec2 vL;
      in vec2 vR;
      in vec2 vT;
      in vec2 vB;
      uniform sampler2D uVelocity;
      out vec4 fragColor;
      void main () {
        float L = texture(uVelocity, vL).y;
        float R = texture(uVelocity, vR).y;
        float T = texture(uVelocity, vT).x;
        float B = texture(uVelocity, vB).x;
        float vorticity = R - L - T + B;
        fragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }`;

    const vorticityShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      in vec2 vL;
      in vec2 vR;
      in vec2 vT;
      in vec2 vB;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      out vec4 fragColor;
      void main () {
        float T = texture(uCurl, vT).x;
        float B = texture(uCurl, vB).x;
        float C = texture(uCurl, vUv).x;
        float L = texture(uCurl, vL).x;
        float R = texture(uCurl, vR).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        force /= length(force) + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 velocity = texture(uVelocity, vUv).xy;
        velocity += force * dt;
        fragColor = vec4(velocity, 0.0, 1.0);
      }`;

    const pressureShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      in vec2 vL;
      in vec2 vR;
      in vec2 vT;
      in vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      out vec4 fragColor;
      void main () {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        float C = texture(uPressure, vUv).x;
        float divergence = texture(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        fragColor = vec4(pressure, 0.0, 0.0, 1.0);
      }`;

    const gradientSubtractShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      in vec2 vL;
      in vec2 vR;
      in vec2 vT;
      in vec2 vB;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      out vec4 fragColor;
      void main () {
        float L = texture(uPressure, vL).x;
        float R = texture(uPressure, vR).x;
        float T = texture(uPressure, vT).x;
        float B = texture(uPressure, vB).x;
        vec2 velocity = texture(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        fragColor = vec4(velocity, 0.0, 1.0);
      }`;

    const displayShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform sampler2D uTexture;
      out vec4 fragColor;
      void main () {
        vec3 c = texture(uTexture, vUv).rgb;
        float a = max(c.r, max(c.g, c.b));
        fragColor = vec4(c, a);
      }`;

    const clearShader = `#version 300 es
      precision highp float;
      in vec2 vUv;
      uniform sampler2D uTexture;
      uniform float value;
      out vec4 fragColor;
      void main () {
        fragColor = value * texture(uTexture, vUv);
      }`;

    // Create programs
    const programs = {
      splat: createProgram(baseVertexShader, splatShader),
      advection: createProgram(baseVertexShader, advectionShader),
      divergence: createProgram(baseVertexShader, divergenceShader),
      curl: createProgram(baseVertexShader, curlShader),
      vorticity: createProgram(baseVertexShader, vorticityShader),
      pressure: createProgram(baseVertexShader, pressureShader),
      gradientSubtract: createProgram(baseVertexShader, gradientSubtractShader),
      display: createProgram(baseVertexShader, displayShader),
      clear: createProgram(baseVertexShader, clearShader),
    };

    // Fullscreen quad
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    function getResolution(resolution: number) {
      let aspectRatio = gl!.canvas.width / gl!.canvas.height;
      if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;
      const min = Math.round(resolution);
      const max = Math.round(resolution * aspectRatio);
      return gl!.canvas.width > gl!.canvas.height ? { width: max, height: min } : { width: min, height: max };
    }

    function createFBO(w: number, h: number, internalFormat: number, format: number, type: number, filter: number) {
      gl!.activeTexture(gl!.TEXTURE0);
      const texture = gl!.createTexture()!;
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, filter);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, filter);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);
      const fbo = gl!.createFramebuffer()!;
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);
      gl!.viewport(0, 0, w, h);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      return { texture, fbo, width: w, height: h, attach(id: number) { gl!.activeTexture(gl!.TEXTURE0 + id); gl!.bindTexture(gl!.TEXTURE_2D, texture); return id; } };
    }

    function createDoubleFBO(w: number, h: number, internalFormat: number, format: number, type: number, filter: number) {
      let fbo1 = createFBO(w, h, internalFormat, format, type, filter);
      let fbo2 = createFBO(w, h, internalFormat, format, type, filter);
      return {
        width: w, height: h,
        get read() { return fbo1; },
        get write() { return fbo2; },
        swap() { const temp = fbo1; fbo1 = fbo2; fbo2 = temp; }
      };
    }

    const simRes = getResolution(config.SIM_RESOLUTION);
    const dyeRes = getResolution(config.DYE_RESOLUTION);
    const texType = ext.halfFloatTexType;
    const rgba = ext.formatRGBA;
    const rg = ext.formatRG;
    const r = ext.formatR;
    const filtering = ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST;

    let dye = createDoubleFBO(dyeRes.width, dyeRes.height, rgba.internalFormat, rgba.format, texType, filtering);
    let velocity = createDoubleFBO(simRes.width, simRes.height, rg.internalFormat, rg.format, texType, filtering);
    let divergenceFBO = createFBO(simRes.width, simRes.height, r.internalFormat, r.format, texType, gl.NEAREST);
    let curlFBO = createFBO(simRes.width, simRes.height, r.internalFormat, r.format, texType, gl.NEAREST);
    let pressure = createDoubleFBO(simRes.width, simRes.height, r.internalFormat, r.format, texType, gl.NEAREST);

    function blit(target: { fbo: WebGLFramebuffer; width: number; height: number } | null) {
      if (target) {
        gl!.viewport(0, 0, target.width, target.height);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, target.fbo);
      } else {
        gl!.viewport(0, 0, gl!.canvas.width, gl!.canvas.height);
        gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
      }
      gl!.drawElements(gl!.TRIANGLES, 6, gl!.UNSIGNED_SHORT, 0);
    }

    function useProgram(prog: WebGLProgram) {
      gl!.useProgram(prog);
      return (name: string) => gl!.getUniformLocation(prog, name);
    }

    function splat(x: number, y: number, dx: number, dy: number, color: number[]) {
      let u = useProgram(programs.splat);
      gl!.uniform1i(u('uTarget'), velocity.read.attach(0));
      gl!.uniform1f(u('aspectRatio'), canvas!.width / canvas!.height);
      gl!.uniform2f(u('point'), x, y);
      gl!.uniform3f(u('color'), dx, dy, 0.0);
      gl!.uniform1f(u('radius'), correctRadius(config.SPLAT_RADIUS / 100.0));
      blit(velocity.write);
      velocity.swap();

      u = useProgram(programs.splat);
      gl!.uniform1i(u('uTarget'), dye.read.attach(0));
      gl!.uniform3f(u('color'), color[0], color[1], color[2]);
      blit(dye.write);
      dye.swap();
    }

    function correctRadius(radius: number) {
      const aspectRatio = canvas!.width / canvas!.height;
      if (aspectRatio > 1) return radius * aspectRatio;
      return radius;
    }

    function randomSplatColor(): number[] {
      return SPLAT_COLORS[Math.floor(Math.random() * SPLAT_COLORS.length)];
    }

    function multipleSplats(amount: number) {
      for (let i = 0; i < amount; i++) {
        const color = randomSplatColor();
        const x = Math.random();
        const y = Math.random();
        const dx = 1000 * (Math.random() - 0.5);
        const dy = 1000 * (Math.random() - 0.5);
        splat(x, y, dx, dy, color);
      }
    }

    // Pointer tracking
    interface Pointer {
      id: number;
      texcoordX: number;
      texcoordY: number;
      prevTexcoordX: number;
      prevTexcoordY: number;
      deltaX: number;
      deltaY: number;
      down: boolean;
      moved: boolean;
      color: number[];
    }

    const pointers: Pointer[] = [{
      id: -1, texcoordX: 0, texcoordY: 0, prevTexcoordX: 0, prevTexcoordY: 0,
      deltaX: 0, deltaY: 0, down: false, moved: false, color: randomSplatColor()
    }];

    function updatePointerPos(pointer: Pointer, posX: number, posY: number) {
      pointer.prevTexcoordX = pointer.texcoordX;
      pointer.prevTexcoordY = pointer.texcoordY;
      pointer.texcoordX = posX / canvas!.width;
      pointer.texcoordY = 1.0 - posY / canvas!.height;
      pointer.deltaX = correctDelta(pointer.texcoordX - pointer.prevTexcoordX);
      pointer.deltaY = correctDelta(pointer.texcoordY - pointer.prevTexcoordY);
      pointer.moved = Math.abs(pointer.deltaX) > 0 || Math.abs(pointer.deltaY) > 0;
    }

    function correctDelta(delta: number) {
      const aspectRatio = canvas!.width / canvas!.height;
      if (aspectRatio < 1) return delta * aspectRatio;
      return delta;
    }

    canvas.addEventListener('mousemove', (e) => {
      const pointer = pointers[0];
      const rect = canvas!.getBoundingClientRect();
      updatePointerPos(pointer, (e.clientX - rect.left) * (canvas!.width / rect.width), (e.clientY - rect.top) * (canvas!.height / rect.height));
      if (!pointer.down) {
        pointer.down = true;
        pointer.color = randomSplatColor();
      }
    });

    canvas.addEventListener('mouseleave', () => {
      pointers[0].down = false;
    });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touches = e.targetTouches;
      const rect = canvas!.getBoundingClientRect();
      for (let i = 0; i < touches.length; i++) {
        const pointer = pointers[i] || (pointers[i] = {
          id: touches[i].identifier, texcoordX: 0, texcoordY: 0, prevTexcoordX: 0, prevTexcoordY: 0,
          deltaX: 0, deltaY: 0, down: true, moved: false, color: randomSplatColor()
        });
        updatePointerPos(pointer, (touches[i].clientX - rect.left) * (canvas!.width / rect.width), (touches[i].clientY - rect.top) * (canvas!.height / rect.height));
      }
    }, { passive: false });

    canvas.addEventListener('touchend', () => {
      pointers.forEach(p => p.down = false);
    });

    // Resize
    function resizeCanvas() {
      if (!canvas) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    }

    // Page visibility
    let paused = false;
    document.addEventListener('visibilitychange', () => {
      paused = document.hidden;
    });

    // Main loop
    let lastUpdateTime = Date.now();

    function step(dt: number) {
      // Curl
      let u = useProgram(programs.curl);
      gl!.uniform2f(u('texelSize'), velocity.read.width, velocity.read.height);
      gl!.uniform2f(u('texelSize'), 1.0 / simRes.width, 1.0 / simRes.height);
      gl!.uniform1i(u('uVelocity'), velocity.read.attach(0));
      blit(curlFBO);

      // Vorticity
      u = useProgram(programs.vorticity);
      gl!.uniform2f(u('texelSize'), 1.0 / simRes.width, 1.0 / simRes.height);
      gl!.uniform1i(u('uVelocity'), velocity.read.attach(0));
      gl!.uniform1i(u('uCurl'), curlFBO.attach(1));
      gl!.uniform1f(u('curl'), config.CURL);
      gl!.uniform1f(u('dt'), dt);
      blit(velocity.write);
      velocity.swap();

      // Advection velocity
      u = useProgram(programs.advection);
      gl!.uniform2f(u('texelSize'), 1.0 / simRes.width, 1.0 / simRes.height);
      gl!.uniform1i(u('uVelocity'), velocity.read.attach(0));
      gl!.uniform1i(u('uSource'), velocity.read.attach(0));
      gl!.uniform1f(u('dt'), dt);
      gl!.uniform1f(u('dissipation'), config.VELOCITY_DISSIPATION);
      blit(velocity.write);
      velocity.swap();

      // Advection dye
      u = useProgram(programs.advection);
      gl!.uniform2f(u('texelSize'), 1.0 / dyeRes.width, 1.0 / dyeRes.height);
      gl!.uniform1i(u('uVelocity'), velocity.read.attach(0));
      gl!.uniform1i(u('uSource'), dye.read.attach(1));
      gl!.uniform1f(u('dissipation'), config.DENSITY_DISSIPATION);
      blit(dye.write);
      dye.swap();

      // Divergence
      u = useProgram(programs.divergence);
      gl!.uniform2f(u('texelSize'), 1.0 / simRes.width, 1.0 / simRes.height);
      gl!.uniform1i(u('uVelocity'), velocity.read.attach(0));
      blit(divergenceFBO);

      // Clear pressure
      u = useProgram(programs.clear);
      gl!.uniform1i(u('uTexture'), pressure.read.attach(0));
      gl!.uniform1f(u('value'), config.PRESSURE);
      blit(pressure.write);
      pressure.swap();

      // Pressure solve
      u = useProgram(programs.pressure);
      gl!.uniform2f(u('texelSize'), 1.0 / simRes.width, 1.0 / simRes.height);
      gl!.uniform1i(u('uDivergence'), divergenceFBO.attach(0));
      for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
        gl!.uniform1i(u('uPressure'), pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      // Gradient subtract
      u = useProgram(programs.gradientSubtract);
      gl!.uniform2f(u('texelSize'), 1.0 / simRes.width, 1.0 / simRes.height);
      gl!.uniform1i(u('uPressure'), pressure.read.attach(0));
      gl!.uniform1i(u('uVelocity'), velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();
    }

    function render() {
      resizeCanvas();
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
      gl!.enable(gl!.BLEND);

      const u = useProgram(programs.display);
      gl!.uniform2f(u('texelSize'), 1.0 / canvas!.width, 1.0 / canvas!.height);
      gl!.uniform1i(u('uTexture'), dye.read.attach(0));
      blit(null);
    }

    function update() {
      const now = Date.now();
      let dt = (now - lastUpdateTime) / 1000;
      dt = Math.min(dt, 0.016666);
      lastUpdateTime = now;

      if (!paused) {
        // Apply pointer splats
        for (const pointer of pointers) {
          if (pointer.moved) {
            pointer.moved = false;
            const dx = pointer.deltaX * config.SPLAT_FORCE;
            const dy = pointer.deltaY * config.SPLAT_FORCE;
            splat(pointer.texcoordX, pointer.texcoordY, dx, dy, pointer.color);
          }
        }

        step(dt);
        render();
      }

      animationId = requestAnimationFrame(update);
    }

    resizeCanvas();

    // Initial splats after a short delay
    setTimeout(() => multipleSplats(Math.floor(Math.random() * 3) + 2), 500);

    update();
  });

  onDestroy(() => {
    if (animationId) cancelAnimationFrame(animationId);
  });
</script>

<canvas
  bind:this={canvas}
  class="fixed inset-0 w-full h-full pointer-events-auto"
  style="z-index: -10;"
></canvas>
```

Note: `pointer-events-auto` is set so the canvas can track mouse movement, but it sits behind all content via negative z-index.

- [ ] **Step 3: Add Fluid to layout**

Update `src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Fluid from '$lib/components/Fluid.svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();
</script>

<Fluid />
<Nav />
<div class="relative z-0 min-h-screen bg-transparent text-tbeige">
  {@render children()}
</div>
<Footer />
```

- [ ] **Step 4: Verify fluid simulation**

```bash
npm run dev
```

Expected: Full-screen fluid simulation behind all content. Moving the mouse creates warm-colored fluid trails. Initial splats appear on load. Content is readable on top.

- [ ] **Step 5: Clean up temporary clone**

```bash
rm -rf /tmp/webgl-fluid
```

- [ ] **Step 6: Commit**

```bash
git add src/lib/components/Fluid.svelte src/routes/+layout.svelte
git commit -m "feat: add WebGL fluid simulation background"
```

---

### Task 13: Final Polish and Build Verification

**Files:**
- Modify: `src/routes/+page.svelte` (final state), `src/app.html`

- [ ] **Step 1: Verify final page composition**

Ensure `src/routes/+page.svelte` contains all sections:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import Services from '$lib/components/Services.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import About from '$lib/components/About.svelte';
  import Contact from '$lib/components/Contact.svelte';
</script>

<svelte:head>
  <title>Thomas Miller | Développeur web freelance</title>
</svelte:head>

<Hero />
<Services />
<Projects />
<About />
<Contact />
```

- [ ] **Step 2: Run production build**

```bash
npm run build
```

Expected: Build succeeds with no errors or warnings.

- [ ] **Step 3: Preview production build**

```bash
npm run preview
```

Expected: Site runs at `http://localhost:4173`. All sections render. Fluid sim works. i18n toggle works. Nav appears on scroll. Scroll reveal animations fire. Contact form shows. Mobile responsive.

- [ ] **Step 4: Verify checklist**

Manual verification:
- [ ] Hero: name, scrambler animation, CTA, social links
- [ ] Services: 6 cards, icons, hover effects
- [ ] Projects: 29 cards, agency labels, external links
- [ ] About: text, stats (25+, 7+, Swiss flag)
- [ ] Contact: form + direct email
- [ ] Footer: copyright, back-to-top
- [ ] Nav: appears on scroll, section links work, FR/EN toggle
- [ ] Fluid: WebGL simulation, cursor-reactive, warm colors
- [ ] i18n: all text switches between FR/EN
- [ ] Mobile: hamburger nav, responsive grids, touch fluid

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: finalize portfolio with all sections and polish"
```
