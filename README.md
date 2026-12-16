# O Verme Passeia (The Walking Worm)

> "No applause, no destiny, no purpose... Still, the Worm keeps crawling."

Repository for the official portal of O Verme Passeia (The Walking Worm), a work by Nauiter Master. A brutalist web experience that works as a poetic-existential manifesto, an editorial archive (Caderno do Verme), and, more recently, a showcase for digital products (Sistema Verme).

Live site: overmepasseia.com.br

## Contact form

The Community section on `/` and `/comunidade` includes a bilingual contact form inspired by Nyet Future, adapted to this project's typography and tokens. Submissions are privately stored in Lovable Cloud and trigger an owner notification to the project's Lovable sign-in address. See `docs/CONTATO.md` for access, protection and delivery verification.

## 🌑 Project Overview

The project is a bilingual (PT-BR / EN) Single Page Application (SPA) with four content fronts:

- **Home (manifesto):** hero, quotes, reflections, concept, commandments, dossiers, hydra, echoes, community and donation, all sections rendered at `/`.
- **Caderno do Verme (`/caderno`):** editorial archive of philosophical fragments, with one page per fragment (`/caderno/:slug`) and per tag (`/caderno/tag/:tag`). See `docs/PROTOCOLO_DE_REGISTRO.md` for the fragment-publishing workflow.
- **Publications (`/publicacoes/:slug`):** articles/appearances by Nauiter Master outside the Worm's own domain.
- **Why? (`/por-que`):** editorial dossier on manufactured fear and logical fallacies, with a dedicated call-to-action on the home page. The video has not been published yet; the page shows a placeholder. See `docs/POR_QUE.md`.
- **The name (`/o-nome`):** the meaning of O Verme Passeia (Flores Astrais, Secos & Molhados II, 1974), three readings, a visible FAQ and a short call-to-action on the home page. Article schema with MusicComposition; no FAQPage per project rules. Data in `src/data/oNome.ts`.
- **Videos (`/videos`):** curated collection from the @overmepasseia channel with category filter, click-to-load player, and a call-to-action on the home page. See `docs/VIDEOS.md`.
- **Author, Community and Donation (`/autor`, `/comunidade`, `/doacao`):** standalone pages with dedicated SEO. The Caderno currently has 10 fragments (001 to 010).
- **Sistema Verme (`/sistema-verme`):** landing page for a digital product (a content-production framework for solo creators). Sales paused since 2026-09: the checkout CTAs (Kiwify) are disabled and show "Sales paused". See `docs/SISTEMA_VERME.md`.

Other routes: `/termos`, `/privacidade`, `/cookies` (legal pages) and a catch-all 404.

## 🚀 Tech Stack

- **Core:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS with a brutalist design system via CSS variables (`src/index.css`)
- **UI Components:** shadcn/ui (Radix UI)
- **Routing:** React Router DOM
- **i18n:** custom context (`src/contexts/LanguageContext.tsx` + `src/i18n/translations.ts`), PT/EN
- **SEO/GEO:** react-helmet-async + a central SEO component, which resolves meta tags and delegates to `src/lib/seo/` the schema.org markup per route, Open Graph, Twitter Cards, sitemap and `llms.txt` for citation by AI engines
- **Icons:** Lucide React
- **Optional backend:** Supabase (public keys via `VITE_SUPABASE_*`, see `.env`)

## 🛠️ Installation & Local Development

### Prerequisites
- Node.js 18+
- npm (or bun — there is a `bun.lock` in the repository)

### Steps

```
git clone <repository-url>
cd verme-passeia-portal

npm install        # or: bun install
npm run dev        # development server (Vite)
npm run build      # production build into /dist
npm run preview    # serve the production build locally
npm run lint       # eslint
```

## 📄 Project Structure

```
src/
  components/               Home section components (Hero, Quotes, About, Dossies...)
  components/sistema-verme/ Sections for the /sistema-verme landing page
  components/caderno/       Components reused across the Caderno (FragmentoCard)
  components/shared/        Components shared across pages (Breadcrumb, Footer, LazyImage, LegalPageLayout...)
  components/ui/            shadcn/ui components
  pages/                    Routed pages (Index, Caderno, SistemaVerme, Terms...)
  data/                     Structured data (caderno.ts, publicacoes.ts, sistemaVerme.ts)
  contexts/                 LanguageContext (i18n)
  i18n/                     PT/EN translation dictionary
  hooks/                    Utility hooks (usePrefersReducedMotion, useScrollAnimation, useIntersectionObserver, useTypingEffect...)
  lib/                      Pure logic with no JSX (lib/seo/ for schema.org and metadata, lib/particles.ts for the particle system)
public/
  audio/                     Background track (plays on every page via BackgroundMusic)
  sitemap.xml, robots.txt    Indexing and technical SEO
  llms.txt                   Site summary for citation by AI engines (GEO)
docs/
  VIDEOS.md                  How to add videos to the /videos page
  POR_QUE.md                 Structure of the /por-que page and how to swap the video placeholder
  PROTOCOLO_DE_REGISTRO.md   Workflow for publishing fragments in the Caderno
  SEO_GEO_MELHORIAS.md       History of SEO/GEO improvements in the Caderno
  SISTEMA_VERME.md           Structure and maintenance of the Sistema Verme sales page
  FRAGMENTO_TEMPLATE.ts      Fragment template for the Caderno
```

## 🎨 Design System

Brutalist dark theme, defined entirely via HSL CSS variables in `src/index.css` and mapped in `tailwind.config.ts`. Every new component should reuse these tokens (background, foreground, accent, border, card...) instead of introducing colors or fonts outside the system.

- **Typography:** Inter (`font-sans`, used in headings with wide tracking and uppercase) and IBM Plex Sans (`font-mono`, used in body text and labels).
- **Vertical rhythm:** full-bleed sections follow `py-20 md:py-32`.
- **Tracking:** kickers/labels use `tracking-widest`; section h2/h3 use `tracking-[0.15em] uppercase`; long sentence-style titles (full sentences) stay lowercase-first, no uppercase, `tracking-[0.05em]`.
- **Effects:** subtle grain on the body, `prefers-reduced-motion` respected across all scroll animations.
- **Punctuation:** no em dash in visible text, aria-label, or SEO titles (project editorial preference); use a comma, colon, semicolon, or a visual marker (e.g. square bullet) depending on context.

## 🎵 Background Music

The `BackgroundMusic` component is mounted once in `App.tsx` (outside `<Routes>`), so it plays persistently across any route on the site without restarting on navigation. Audio only loads after the user's first interaction (lazy load) to avoid hurting performance/autoplay policies.

© 2026 Nauiter Master. All Rights Reserved.

### Pre-deploy review (2026-11-05)

Thirteen routes checked at 390px and 1280px, PT and EN: no overflow, correct titles and canonicals, `/segundo-turno-2026` returns 404, sitemap with 68 unique URLs and valid XML.
