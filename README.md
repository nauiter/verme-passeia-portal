# O Verme Passeia

> **"Sem aplauso, sem destino, sem sentido... Ainda assim, o Verme continua a rastejar."**

Repositório do portal oficial de **O Verme Passeia** (*The Walking Worm*), obra de Nauiter Master. Uma experiência web brutalista que funciona como manifesto poético-existencial, arquivo editorial (Caderno do Verme) e, mais recentemente, vitrine de produtos digitais (Sistema Verme).

Site em produção: **overmepasseia.com.br**

## 🌑 Visão geral

O projeto é uma **Single Page Application (SPA)** bilíngue (PT-BR / EN) com quatro frentes de conteúdo:

- **Home (manifesto):** hero, citações, reflexões, conceito, mandamentos, dossiês, hidra, ecos, comunidade e doação, todas as seções renderizadas em `/`.
- **Caderno do Verme (`/caderno`):** arquivo editorial de fragmentos filosóficos, com página por fragmento (`/caderno/:slug`) e por tag (`/caderno/tag/:tag`). Ver `docs/PROTOCOLO_DE_REGISTRO.md` para o fluxo de publicação de novos fragmentos.
- **Publicações (`/publicacoes/:slug`):** artigos/aparições de Nauiter Master fora do domínio do Verme.
- **Por quê? (`/por-que`):** dossiê editorial sobre medo manufaturado e falácias lógicas, com chamada dedicada na home. O vídeo ainda não foi publicado; a página mostra um espaço reservado. Ver `docs/POR_QUE.md`.
- **Segundo Turno 2026 (`/segundo-turno-2026`):** registro eleitoral de 15/10/2026, com cenário autoral, gráfico, fontes e limitações metodológicas. Chamada após Dossiês; sem atualização automática dos números. Ver `docs/SEGUNDO_TURNO_2026.md`.
- **O nome (`/o-nome`):** significado de O Verme Passeia (Flores Astrais, Secos & Molhados II, 1974), três leituras, FAQ visível e chamada curta na home. Schema Article com MusicComposition; sem FAQPage por regra do projeto. Dados em `src/data/oNome.ts`.
- **Vídeos (`/videos`):** acervo curado do canal @overmepasseia com filtro por categoria, player que só carrega ao clicar e chamada na home. Ver `docs/VIDEOS.md`.
- **Autor, Comunidade e Doação (`/autor`, `/comunidade`, `/doacao`):** páginas próprias com SEO dedicado. O Caderno tem hoje 10 fragmentos (001 a 010).
- **Sistema Verme (`/sistema-verme`):** landing page de produto digital (framework de produção de conteúdo para criadores solo). **Vendas pausadas desde 2026-09:** os CTAs de checkout (Kiwify) estão desativados e exibem "Vendas pausadas". Ver `docs/SISTEMA_VERME.md`.

Outras rotas: `/termos`, `/privacidade`, `/cookies` (páginas legais) e catch-all 404.

## 🚀 Stack técnica

- **Core:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite](https://vitejs.dev/)
- **Estilo:** [Tailwind CSS](https://tailwindcss.com/) com design system brutalista via CSS variables (`src/index.css`)
- **Componentes de UI:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Roteamento:** [React Router DOM](https://reactrouter.com/)
- **i18n:** contexto próprio (`src/contexts/LanguageContext.tsx` + `src/i18n/translations.ts`), PT/EN
- **SEO/GEO:** `react-helmet-async` + componente `SEO` central, que resolve meta tags e delega a `src/lib/seo/` os schemas.org por rota, Open Graph, Twitter Cards, sitemap e `llms.txt` para citação por motores de IA
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Backend opcional:** Supabase (chaves públicas via `VITE_SUPABASE_*`, ver `.env`)

## 🛠️ Instalação e desenvolvimento local

### Pré-requisitos
- Node.js 18+
- npm (ou bun, há `bun.lock` no repositório)

### Passos

```bash
git clone <url-do-repositorio>
cd verme-passeia-portal

npm install        # ou: bun install
npm run dev        # servidor de desenvolvimento (Vite)
npm run build      # build de produção em /dist
npm run preview    # serve o build de produção localmente
npm run lint       # eslint
```

## 📄 Estrutura do projeto

```
src/
  components/            Componentes de seções da home (Hero, Quotes, About, Dossies...)
  components/sistema-verme/  Seções da landing page /sistema-verme
  components/caderno/     Componentes reutilizados pelo Caderno (FragmentoCard)
  components/shared/      Componentes reutilizáveis entre páginas (Breadcrumb, Footer, LazyImage, LegalPageLayout...)
  components/ui/          Componentes shadcn/ui
  pages/                  Páginas roteadas (Index, Caderno, SistemaVerme, Terms...)
  data/                   Dados estruturados (caderno.ts, publicacoes.ts, sistemaVerme.ts)
  contexts/               LanguageContext (i18n)
  i18n/                   Dicionário de traduções PT/EN
  hooks/                  Hooks utilitários (usePrefersReducedMotion, useScrollAnimation, useIntersectionObserver, useTypingEffect...)
  lib/                    Lógica pura sem JSX (lib/seo/ para schemas.org e metadados, lib/particles.ts para o sistema de partículas)
public/
  audio/                  Trilha de fundo (toca em todas as páginas via BackgroundMusic)
  sitemap.xml, robots.txt Indexação e SEO técnico
  llms.txt                Sumário do site para citação por motores de IA (GEO)
docs/
  VIDEOS.md                  Como acrescentar vídeos à página /videos
  POR_QUE.md                 Estrutura da página /por-que e troca do espaço reservado do vídeo
  PROTOCOLO_DE_REGISTRO.md   Fluxo de publicação de fragmentos no Caderno
  SEO_GEO_MELHORIAS.md       Histórico de melhorias de SEO/GEO no Caderno
  SISTEMA_VERME.md           Estrutura e manutenção da página de vendas Sistema Verme
  FRAGMENTO_TEMPLATE.ts      Template de fragmento para o Caderno
```

## 🎨 Design system

Tema escuro brutalista, definido inteiramente via CSS variables HSL em `src/index.css` e mapeado no `tailwind.config.ts`. Todo componente novo deve reutilizar esses tokens (`background`, `foreground`, `accent`, `border`, `card`...) em vez de introduzir cores ou fontes fora do sistema.

- **Tipografia:** Inter (`font-sans`, usada em títulos com tracking largo e uppercase) e IBM Plex Sans (`font-mono`, usada no corpo de texto e labels).
- **Ritmo vertical:** seções full-bleed seguem `py-20 md:py-32`.
- **Tracking:** kickers/labels em `tracking-widest`; h2/h3 de seção em `tracking-[0.15em]` uppercase; títulos-frase longos (sentenças completas) sem uppercase, `tracking-[0.05em]`.
- **Efeitos:** grain sutil no `body`, `prefers-reduced-motion` respeitado em todas as animações de scroll.
- **Pontuação:** não usar travessão "—" em texto visível, aria-label ou título de SEO (preferência editorial do projeto); usar vírgula, dois-pontos, ponto-e-vírgula ou um marcador visual (ex: bullet quadrado) conforme o contexto.

## 🎵 Música de fundo

O componente `BackgroundMusic` é montado uma única vez em `App.tsx` (fora do `<Routes>`), então toca de forma persistente em qualquer rota do site sem reiniciar ao navegar. O áudio só carrega após a primeira interação do usuário (lazy load) para não travar performance/autoplay.

---

© 2026 Nauiter Master. Todos os direitos reservados.
