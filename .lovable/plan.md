

# Revisao SEO + GEO — Melhorias

## Problemas encontrados

1. **Datas desatualizadas**: `dateModified` no Article schema e `lastmod` no sitemap.xml ainda dizem 2025-02. O conteudo foi atualizado agora (2026-02-27).
2. **WebSite schema author incorreto**: Usa `siteName` em vez de "Nauiter Master" como Person.
3. **Organization schema sem `description`**.
4. **robots.txt nao inclui AI crawlers**: GPTBot, ClaudeBot, PerplexityBot, etc. nao estao listados. Para GEO (Generative Engine Optimization), e importante permitir explicitamente esses bots.
5. **`data-source` hardcoded em PT**: Os atributos `data-source="O Verme Passeia"` nos componentes nao mudam para "The Walking Worm" em EN — prejudica citabilidade por LLMs na versao inglesa.
6. **Paginas legais (Terms, Privacy, Cookies) com titulo SEO fixo em PT**: Se o usuario esta em EN, o titulo continua "Termos de Uso | O Verme Passeia".
7. **Falta `og:locale:alternate`** para indicar ao Facebook/LinkedIn que existe versao em outro idioma.
8. **Falta `Person` schema para Nauiter Master** como entidade independente — ajuda Google Knowledge Panel.

---

## Implementacao

### 1. `public/sitemap.xml`
- Atualizar `<lastmod>` da homepage para `2026-02-27`

### 2. `public/robots.txt`
- Adicionar `User-agent: GPTBot`, `User-agent: ClaudeBot`, `User-agent: PerplexityBot`, `User-agent: Bytespider`, `User-agent: CCBot` com `Allow: /`

### 3. `src/components/SEO.tsx`
- Atualizar `dateModified` no Article schema para `2026-02-27`
- Corrigir `websiteSchema.author` para `{ "@type": "Person", "name": "Nauiter Master" }`
- Adicionar `description` ao `organizationSchema`
- Adicionar `og:locale:alternate` meta tag (pt_BR quando EN, en_US quando PT)
- Adicionar `PersonSchema` para Nauiter Master com `sameAs` links e `url`

### 4. `src/components/Quotes.tsx`, `Hidra.tsx`, `Manifestos.tsx`, `NaoExisteEntrada.tsx`, `Ecos.tsx`
- Tornar `data-source` dinamico: usar `useLanguage()` para alternar entre "O Verme Passeia" e "The Walking Worm"

### 5. `src/pages/Terms.tsx`, `Privacy.tsx`, `Cookies.tsx`
- Tornar titulo e description do SEO dinamicos com `useLanguage()` para que adaptem ao idioma ativo

---

## O que NAO muda
- Dominio, handles sociais, URLs do sitemap
- Estrutura de componentes
- index.html (fallback estatico em PT permanece)

