## Contexto

O bloco "Publicações" já existe dentro da seção `About` (`src/components/Publicacoes.tsx`), com um card cujo botão "Ler artigo" hoje aponta para `href="#"`. O pedido agora é renderizar o artigo completo (texto anexado) como uma página interna navegável do projeto, em vez de link externo. A capa permanece a imagem já presente em `src/assets/publicacao-inpi.webp` (16:9). A nova página deve respeitar o design system existente (mesmas cores, tipografia mono/sans, bordas brutalistas, espaçamentos, header global, footer Nauiter, partículas, idiomas PT/EN).

## Plano

### 1. Nova rota `/publicacoes/:slug`
- Criar `src/pages/PublicacaoArtigo.tsx` (página interna de artigo, padrão visual idêntico a `Caderno`/`CadernoFragmento`).
- Registrar a rota em `src/App.tsx` acima do catch-all `*`, mantendo `TopNavigation` e `LanguageProvider` já globais.
- Slug do primeiro artigo: `exercito-inpi`.

### 2. Estrutura da página de artigo
Layout sob `min-h-screen bg-background pt-24 md:pt-32 pb-20` com `max-w-4xl mx-auto px-4 sm:px-6`:

- **Breadcrumb** reutilizando `src/components/shared/Breadcrumb.tsx` (Início › Publicações › título do artigo). Sem criar novo componente.
- **Kicker** `font-mono text-xs tracking-[0.2em] uppercase text-white/50` → "Artigo • Nauiter Master".
- **Título H1** `font-sans text-4xl md:text-6xl font-bold tracking-[0.05em] text-foreground leading-tight`.
- **Subtítulo** `font-mono text-base md:text-lg text-white/70 leading-relaxed mt-6`.
- **Meta line** `font-mono text-xs text-white/50 tracking-[0.2em] uppercase`: data + tempo de leitura ("5 MIN").
- **Capa 16:9** `aspect-video overflow-hidden mt-12` com `LazyImage` de `publicacao-inpi.webp`, gradient overlay padrão.
- **Corpo do artigo** em `prose-like` manual (sem dependência nova): wrapper `space-y-8 mt-16 font-mono text-base md:text-lg text-white/80 leading-relaxed max-w-3xl`. Headings de seção em `font-sans uppercase tracking-[0.15em] text-foreground` com a barrinha `w-12 h-px bg-accent mb-4`. Listas com bullets quadrados `before:content-[''] before:w-1.5 before:h-1.5 before:bg-accent`.
- **Final**: bloco de assinatura "Nauiter Master | AI Strategist, Digital Artist & Automation" em `font-mono uppercase tracking-[0.2em] text-white/60 border-t border-border/40 pt-8 mt-16`. **Sem link externo, sem CTA.**
- **Botão "Voltar"** discreto no topo (`Link` para `/#about`) usando `ArrowLeft` do lucide, mesmo estilo do botão de parceria (border accent, mono uppercase). Navegação interna apenas.
- `FooterNauiterMaster`, `FloatingParticles`, `ScrollToTop`, `SEO` (com title/description/canonical do artigo) e `BackgroundMusic` opcional? Manter padrão da página `CadernoFragmento` para consistência (verificar e replicar; sem música nas páginas internas).

### 3. Conteúdo do artigo
Renderizado integralmente a partir do anexo, dividido em seções (PT e EN):

1. Intro (3 parágrafos: "Não é todo dia…", "Mas foi exatamente…", "Esse registro não foi um acidente…").
2. **O começo: telecomunicações militares como escola de sistemas críticos** (3 parágrafos).
3. **A virada: quando percebi que IA era o próximo nível** (2 parágrafos).
4. **Os projetos: 6 plataformas ativas** com sub-blocos: Avalia Macapá, Sweet Life Animes, Sweet Life Academy, O Verme Passeia, Chaos Oracle (subtítulos `h3`, descrições em parágrafo, URL como texto puro, **não como link externo**).
5. **O que aprendi construindo enquanto servia** (lista de 4 itens).
6. **Onde estou agora** (parágrafo).
7. Assinatura final.

Conteúdo armazenado em `src/data/publicacoes.ts` (estrutura `{ slug, title, subtitle, kicker, date, readTime, cover, sections: [...] }`) para PT e EN, no mesmo padrão do `src/data/caderno.ts`. A página lê do array via `useParams().slug` e `useLanguage()`.

### 4. Atualizar o card em `Publicacoes.tsx`
- Trocar `<a href="#" target="_blank">` por `<Link to="/publicacoes/exercito-inpi">` (react-router-dom), mantendo classes, ícone `ArrowUpRight` e `aria-label` traduzido.
- Remover `target="_blank"`/`rel` (navegação interna).

### 5. i18n
Adicionar em `src/i18n/translations.ts` (PT e EN) chaves do artigo:
- `artigo.exercito-inpi.kicker`, `.title`, `.subtitle`, `.date`, `.readTime`, `.back`, `.signature`
- `artigo.exercito-inpi.s1.title` … `s7.title` + parágrafos/itens (`s4.projects.0.name`, `.0.desc`, …; `s5.items.0`…`.3`).
- `breadcrumb.publicacoes`, `breadcrumb.home`.

### 6. SEO
Reusar `src/components/SEO.tsx` na nova página com title/description/canonical do artigo (`https://overmepasseia.com.br/publicacoes/exercito-inpi`), seguindo a memória de domínio canônico.

### 7. Garantias
- Nenhuma alteração em outras seções, componentes ou rotas.
- Sem novas cores, fontes, sombras, raios, bibliotecas.
- Apenas `.webp`, sem preload em `index.html`.
- Respeita `prefers-reduced-motion` (usa hooks já existentes).
- Sem em-dashes ou hífens soltos no copy editorial.

## Arquivos
- **Criar**: `src/pages/PublicacaoArtigo.tsx`, `src/data/publicacoes.ts`
- **Editar**: `src/App.tsx` (nova rota), `src/components/Publicacoes.tsx` (trocar `<a>` por `<Link>` interno), `src/i18n/translations.ts` (chaves do artigo + breadcrumb)
