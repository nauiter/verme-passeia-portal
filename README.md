# O Verme Passeia

Bilingual editorial portal for critical essays, videos and an archive of ideas.

**PT-BR:** Portal editorial bilíngue de ensaios críticos, vídeos e um arquivo de ideias.

> "No applause, no destiny, no purpose... Still, the Worm keeps crawling."

**Live site:** [overmepasseia.com.br](https://overmepasseia.com.br)

![Home page of O Verme Passeia](docs/readme-preview.jpg)

## Overview

- **Problem:** essays and videos spread across social networks lose context and disappear in the feed.
- **Solution:** one permanent home for the work, with a manifesto, an essay archive and a video collection in Portuguese and English.
- **Role of AI:** the content is structured so AI engines can read and cite it, with schema.org data per route and an `llms.txt` summary.

## Features

- **Caderno do Verme (`/caderno`):** archive of philosophical fragments, with a page for each text and each tag.
- **Videos (`/videos`):** curated collection from the channel, with category filter and click-to-load player.
- **Editorial dossiers (`/por-que`, `/o-nome`):** long-form pages on manufactured fear and on the meaning of the name.
- **Bilingual interface:** Portuguese and English across the site.
- **Community (`/comunidade`):** official channels and a contact form with private storage.
- **Brutalist design system:** dark theme driven by CSS variables, with reduced-motion support.

## Tech Stack

- **Core:** React 18, TypeScript, Vite
- **Interface:** Tailwind CSS, shadcn/ui
- **Routing and SEO:** React Router, react-helmet-async, schema.org
- **Backend:** Supabase (contact form)
- **Platform:** Lovable

## Getting Started

Requires Node.js 18 or higher.

```bash
git clone https://github.com/nauiter/verme-passeia-portal.git
cd verme-passeia-portal
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Project Structure

```
src/
  components/   Home sections, Caderno, videos and shared UI
  contexts/     Language context
  data/         Texts, publications and videos
  i18n/         Portuguese and English dictionary
  lib/          SEO and pure logic
  pages/        Application routes
supabase/       Contact function and database
docs/           Editorial and maintenance guides
```

Guides: [publishing a fragment](docs/PROTOCOLO_DE_REGISTRO.md), [adding videos](docs/VIDEOS.md), [the `/por-que` page](docs/POR_QUE.md), [contact form](docs/CONTATO.md).

## License

All rights reserved. The code is public for viewing only. Texts, images and audio may not be reused.

© Nauiter Master

*Sic Mundus Creatus Est*
