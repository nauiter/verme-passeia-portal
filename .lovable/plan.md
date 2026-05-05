## Contexto

Existe a seção `About` (`src/components/About.tsx`), id `about`, traduzida como "Conceito". É o lugar natural para um bloco "Publicações" sem criar nova seção principal e sem quebrar a hierarquia já memorizada das 11 seções da landing.

## Plano

### 1. Asset
- Copiar a imagem anexada (`user-uploads://ChatGPT-Image-5-de-mai.-de-2026_-09_18_25.webp`) para `src/assets/publicacao-inpi.webp`. Será importada como módulo ES6 e usada via `LazyImage` no aspect 16:9 (padrão do projeto).

### 2. Novo componente `src/components/Publicacoes.tsx`
Bloco renderizado **dentro** da seção `About`, abaixo do grid existente (sem alterar o conteúdo atual de Conceito). Estrutura visual idêntica ao restante:

- Wrapper com `max-w-7xl mx-auto` e `mt-24 md:mt-32`.
- Header no padrão das outras seções: linha `w-16 h-px bg-accent`, título `font-sans text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase` ("Publicações" / "Publications"), subtítulo curto em `font-mono text-white/70`.
- Grid `grid md:grid-cols-1 lg:grid-cols-2 gap-8` (preparado para mais cards no futuro, começando com 1 card).
- Animação via `useScrollAnimation` (mesmo padrão de About/Dossies).

### 3. Card de publicação
Reusa tokens já existentes (sem cores ou sombras novas):

- Container: `group relative bg-card border border-border/40 hover:border-accent/40 transition-all duration-500`.
- Capa 16:9: `aspect-video overflow-hidden` com `LazyImage` da imagem anexada, `hover:scale-105 transition-transform duration-700`, gradient overlay `from-background/60` igual ao About.
- Badge de destaque opcional no canto superior esquerdo da capa: reutiliza estilo dos badges do projeto (`Dossies` usa "TOP SECRET") — texto "DESTAQUE" / "FEATURED" em `font-mono text-[10px] tracking-[0.2em] uppercase bg-background/80 text-accent border border-accent/30 px-3 py-1`.
- Corpo `p-6 md:p-8 space-y-4`:
  - Meta line `font-mono text-xs tracking-[0.2em] uppercase text-white/50` → "Artigo • Nauiter Master".
  - Título `font-sans text-2xl md:text-3xl font-bold tracking-[0.05em] text-foreground`: "Do Exército ao INPI: como construí 6 plataformas de IA enquanto servia ao Brasil".
  - Subtítulo `font-mono text-base text-white/70 leading-relaxed`: "Como mais de 14 anos entre telecomunicações militares, IA e estratégia digital culminaram no registro do Avalia Cidade no INPI (BR 51 2025 006241-9)."
  - Botão "Ler artigo" / "Read article": `<a>` estilizado igual ao botão de parceria já memorizado (border accent, font-mono uppercase tracking, hover invertido), `href="#"` (vazio por enquanto), `target="_blank" rel="noopener noreferrer"`, `aria-label` traduzido. Ícone `ArrowUpRight` do lucide-react à direita.

### 4. Integração
- Importar e renderizar `<Publicacoes />` **dentro** de `About.tsx`, após o grid principal (mesmo `<section>`, mantendo id `about` e a estrutura atual intocada). Nenhuma mudança em `Index.tsx`, `TopNavigation.tsx`, ordem das seções ou outras features.

### 5. i18n
Adicionar em `src/i18n/translations.ts` (PT e EN), seguindo a convenção:
- `publicacoes.title`, `publicacoes.subtitle`, `publicacoes.badge`
- `publicacoes.0.kicker`, `publicacoes.0.title`, `publicacoes.0.subtitle`, `publicacoes.0.cta`, `publicacoes.0.ctaAria`

### 6. Garantias
- Sem novas cores, fontes, sombras, raios ou animações fora das já existentes.
- Sem alterar nenhuma outra seção, componente ou rota.
- Respeita `prefers-reduced-motion` (usa hooks já existentes).
- Apenas `.webp` (regra de assets) e nada de preload em `index.html`.

## Arquivos
- **Criar**: `src/assets/publicacao-inpi.webp`, `src/components/Publicacoes.tsx`
- **Editar**: `src/components/About.tsx` (apenas adicionar `<Publicacoes />` ao final), `src/i18n/translations.ts` (apenas adicionar chaves novas)
