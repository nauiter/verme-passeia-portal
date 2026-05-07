# SEO & GEO — Melhorias no Caderno do Verme

> Documento interno. Registra as alterações implementadas em 2026-05-07 para aumentar a superfície de indexação do portal e a legibilidade por motores de IA (GEO).

---

## Contexto

O Caderno do Verme é a área editorial do portal `overmepasseia.com.br`. Cada entrada é um Fragmento: um ensaio filosófico de forma curta publicado em PT e EN. Antes desta atualização, a área tinha base técnica sólida (Open Graph, schema.org, canonical, hrefLang) mas lacunas que limitavam alcance orgânico e visibilidade em respostas geradas por IA.

---

## Alterações implementadas

### 1. Campo `lastmod` no tipo `Fragmento` (`src/data/caderno.ts`)

**Problema:** `dateModified` no schema do artigo era sempre igual a `datePublished`.

**Solução:** Adicionado campo opcional `lastmod?: string` ao tipo `Fragmento`. Quando presente, é usado como `dateModified` no schema e como referência para atualização de conteúdo.

**Como usar ao publicar novo fragmento:**
```ts
{
  data: "2026-05-01",      // data de publicação (imutável)
  lastmod: "2026-05-07",   // atualizar sempre que o conteúdo mudar
}
```

---

### 2. Meta keywords dinâmicos por fragmento (`src/components/SEO.tsx`)

**Problema:** Todos os fragmentos compartilhavam o mesmo bloco de keywords genéricas do projeto.

**Solução:** O componente `SEO` agora aceita prop `tags?: string[]`. Quando presente, as tags do fragmento são injetadas como keywords primárias, seguidas das keywords gerais do projeto.

**Resultado:** cada fragmento tem meta keywords específicas ao seu tema (ex: `biopolitica, trabalho, capitalismo, foucault, alienacao, ...`).

---

### 3. Schema `BlogPosting` enriquecido nos fragmentos (`src/components/SEO.tsx`)

**Problema:** Fragmentos usavam schema `Article` genérico sem contexto semântico para IAs.

**Solução:** Schema atualizado para `BlogPosting` com novos campos:

| Campo | Função |
|---|---|
| `wordCount` | Profundidade do conteúdo — usado por IAs para qualificar a fonte |
| `timeRequired` | Calculado automaticamente (wordCount / 200 palavras/min) |
| `keywords` | Tags do fragmento em formato string |
| `isPartOf` | Declara que o fragmento pertence ao *Caderno do Verme* como `Blog` |
| `about` | Lista de entidades conceituais derivadas das tags |
| `mentions` | Filósofos e autores detectados no texto (Foucault, Agamben, Mbembe...) |
| `speakable` | Sinaliza trechos legíveis por IAs de voz e AI Overviews |

---

### 4. Cálculo automático de `wordCount` e `mentions` (`src/pages/CadernoFragmento.tsx`)

**Problema:** Esses dados precisavam ser computados manualmente ou não existiam.

**Solução:** Calculados automaticamente no render do fragmento:

- **`wordCount`:** soma de palavras em todos os blocos de conteúdo (`paragrafo`, `citacao`, `destaque`, `topicos`).
- **`mentions`:** lista de filósofos e autores reconhecidos detectados no texto do fragmento. Lista atual inclui: Foucault, Agamben, Mbembe, Marx, Nietzsche, Schopenhauer, Kafka, Camus, Sartre, Kierkegaard, Schwartz, Iyengar, Fromm, Debord.

Para adicionar novos autores à detecção automática, editar o array `knownMentions` em `CadernoFragmento.tsx`.

---

### 5. Tags como links navegáveis (`src/pages/CadernoFragmento.tsx`)

**Problema:** Tags eram `<span>` sem funcionalidade. Não geravam linkagem interna.

**Solução:** Tags transformadas em `<Link>` apontando para `/caderno/tag/:tag`. Cada clique leva a uma página indexável com todos os fragmentos daquela tag.

---

### 6. Página de tag `/caderno/tag/:tag` (`src/pages/CadernoTag.tsx`)

**Problema:** Não existia página indexável por tema. A taxonomia do Caderno era invisível para motores de busca.

**Solução:** Nova página gerada dinamicamente a partir das tags dos fragmentos existentes. Cada URL de tag é:
- Indexável (sem `noIndex`)
- Com SEO próprio (title, description, meta keywords)
- Com schema `Article` básico via componente `SEO`
- Listada no sitemap

**Rota adicionada em `App.tsx`:**
```
/caderno/tag/:tag
```

A rota de tag foi posicionada **antes** de `/caderno/:slug` para evitar conflito de matching.

---

### 7. Sitemap atualizado (`public/sitemap.xml`)

**Problema:** Sitemap estático não incluía fragmentos nem tags.

**Solução:** Adicionadas todas as URLs existentes com `lastmod` e `priority` corretos:

| Tipo | Priority | Changefreq |
|---|---|---|
| Home | 1.0 | weekly |
| `/caderno` | 0.9 | weekly |
| Fragmentos | 0.8 | monthly |
| Tags | 0.6 | monthly |
| Páginas legais | 0.4 | monthly |

**Manutenção:** a cada novo fragmento publicado, adicionar manualmente:
1. `<url>` do fragmento no sitemap
2. `<url>` de cada tag nova no sitemap

---

## Protocolo para novos fragmentos

Ao publicar novo fragmento em `caderno.ts`, seguir este checklist:

```
[ ] Definir slug único e descritivo (ex: paradoxo-da-escolha)
[ ] Preencher tags[] com 4-6 termos relevantes
[ ] Preencher data (publicação)
[ ] Adicionar lastmod igual à data de publicação
[ ] Adicionar URL do fragmento ao sitemap.xml
[ ] Adicionar URLs de tags novas ao sitemap.xml (se não existirem)
```

---

## Próximas melhorias mapeadas

- `og:image` por fragmento (atualmente todos usam `/og-image.jpg`)
- `hrefLang` com URL alternativa em `/en/caderno/:slug` para internacionalização real
- Sitemap gerado programaticamente via script `vite` para eliminar manutenção manual
- Página de índice de tags `/caderno/tags` com todas as tags ativas

---

*Documento mantido por Claude (Anthropic) a pedido de Nauiter Master.*  
*Última atualização: 2026-05-07*
