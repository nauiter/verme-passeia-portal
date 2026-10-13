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
- `og:image` dedicada para `/sistema-verme` (hoje reaproveita o `/og-image.jpg` do site)

---

## Scan geral 2026-07-06: SEO, GEO, sitemap e robots

Contexto: scan geral solicitado antes de deploy, com foco no que mudou desde a
adição do Sistema Verme (`/sistema-verme`).

### 1. Schemas `Book`/`CreativeWork` vazavam para todas as páginas (`src/components/SEO.tsx`)

**Problema:** `bookSchema` e `creativeWorkSchema`, que descrevem a obra literária
"O Verme Passeia", eram emitidos incondicionalmente em **qualquer** rota,
incluindo `/sistema-verme` (produto comercial) e páginas legais. Um crawler ou
motor de IA lendo o JSON-LD de uma página de venda encontrava schema de "Book"
sobre um manifesto poético, o que é semanticamente incorreto e dilui o sinal
estrutural da página.

**Solução:** ambos os schemas agora só são emitidos quando `path === "/"`,
seguindo o mesmo padrão já usado por `faqSchema`, `articleSchema` e
`speakableSchema`. `websiteSchema` e `personSchema` continuam globais (são
legitimamente sitewide).

### 2. Schema `Product`/`Offer` ausente em `/sistema-verme` (`src/components/SEO.tsx`)

**Problema:** a página de vendas não tinha nenhum schema de produto/preço,
zero sinal estruturado para rich results de preço no Google ou para
assistentes de IA/shopping entenderem o que está à venda e por quanto.

**Solução:** adicionado `Product` + `Offer` com `brand`, `price` (97.90),
`priceCurrency` (BRL), `availability` e `hasMerchantReturnPolicy` (7 dias,
espelhando a garantia real exibida na página). Adicionado também um
`FAQPage` específico da página (o que é, precisa de equipe, preço/garantia,
prazo de acesso), schemas próprios, não reaproveitando o FAQ da home.

### 3. `llms.txt` sem nenhuma menção ao Sistema Verme

**Problema:** o arquivo de GEO (`public/llms.txt`) descrevia só a obra
literária; um motor de IA lendo esse arquivo não teria como saber que o
domínio também vende um produto digital.

**Solução:** adicionada seção `## Sistema Verme (produto)` com nome comercial,
o que é, formato, preço, garantia e canal de checkout, dados factuais curtos,
fáceis de citar por um LLM.

### 4. `robots.txt` sem os crawlers de IA mais recentes

**Problema:** faltavam `Google-Extended` (opt-in de treinamento do
Gemini/AI Overviews, distinto do `Googlebot` de busca), `OAI-SearchBot` e
`ChatGPT-User` (OpenAI), `Perplexity-User`, `Applebot`/`Applebot-Extended`
(Apple Intelligence), `meta-externalagent` (Meta AI) e `Amazonbot`.

**Solução:** todos adicionados com `Allow: /`, mesma política do restante do
arquivo.

### 5. `sitemap.xml`: `lastmod` da home desatualizado

**Problema:** `lastmod` de `/` ainda apontava para 2026-05-07, mas a home
ganhou a seção de chamada do Sistema Verme em 2026-07-06.

**Solução:** `lastmod` de `/` atualizado para 2026-07-06. `/sistema-verme` já
estava correto desde a criação da página.

### Não alterado (avaliado e descartado)

- **`hrefLang`** duplicado (pt-BR e x-default apontam para a mesma URL): é uma
  limitação arquitetural conhecida (já listada em "Próximas melhorias
  mapeadas" antes deste scan). Corrigir de verdade exigiria URLs distintas
  por idioma (`/en/...`), fora do escopo de um scan pontual.
- **`AggregateRating` em `/sistema-verme`**: não adicionado propositalmente. Os
  5 depoimentos da página são placeholders (ver `docs/SISTEMA_VERME.md`).
  Publicar rating agregado sobre avaliação fictícia é risco de dado
  estruturado enganoso perante o Google.
- **`og:image` dedicada por página**: mantido `/og-image.jpg` genérico por
  falta de asset próprio; ver item em "Próximas melhorias mapeadas".
- **Vulnerabilidades de `npm audit`**: nenhuma tem exposição real em produção
  (todas em dependências de build ou em componente shadcn não importado por
  nenhuma página). Não é um item de SEO/GEO, registrado aqui só para
  contexto do scan.

---

*Documento mantido por Claude (Anthropic) a pedido de Nauiter Master.*  
*Última atualização: 2026-07-06*

---

## Revisão geral 2026-09-10: SEO, GEO, robots, tags e conteúdo

Contexto: revisão pré-deploy cobrindo tudo que mudou desde o scan de 2026-07-06.

### 1. Caderno do Verme: fragmentos 003 a 006

Publicados quatro novos fragmentos bilíngues em `src/data/caderno.ts`:

| Nº | Slug | Tema |
|---|---|---|
| 003 | `1971-o-ano-em-que-o-dinheiro-deixou-de-existir` | Fim do padrão-ouro, inflação, geopolítica |
| 004 | `o-brasil-nunca-quis-te-educar` | Modelo prussiano de escola e obediência |
| 005 | `seis-de-cada-dez-nao-sabem-ler` | Analfabetismo funcional como controle |
| 006 | `nao-te-odeiam-por-ser-diferente` | Nivelamento por baixo e ressentimento |

`KNOWN_MENTIONS` ampliado (Tesla, Nixon, De Gaulle, Volcker, Harry Dexter White, Connally, Pompidou, Frederico II, Horace Mann, Von Roon). URLs dos quatro fragmentos e das tags novas adicionadas a `public/sitemap.xml` e a `public/llms.txt`.

### 2. Metadados estáticos de `index.html` limpos

- `<title>` e `description` de fallback reescritos em PT-BR (antes: texto autogerado em inglês).
- Removidos `keywords`, `language`, `rating`, `revisit-after` (sinais obsoletos, ignorados por buscadores).
- Removido o `preload` da `og-image`, que competia com a imagem visível do hero.
- Removidos os `link rel="alternate"` estáticos, agora emitidos dinamicamente (ver item 3).
- Removidas as `og:*`/`twitter:*`/`canonical` duplicadas que brigavam com as do componente `SEO`.
- Mantida uma `description` estática de fallback, de propósito, para crawlers sociais que não executam JS.

### 3. `hrefLang` dinâmico (`src/components/SEO.tsx`)

Os alternates agora refletem o idioma ativo (`pt-BR` ou `en`) mais `x-default`, em vez de emitir sempre o par fixo. A limitação arquitetural continua a mesma: sem URLs distintas por idioma (`/en/...`), a internacionalização real segue em "Próximas melhorias mapeadas".

### 4. GEO / AI

- `public/llms.txt` atualizado com os fragmentos novos e com o bloco de publicações.
- Schema `Article` emitido nas rotas `/publicacoes/*`.
- Atributos `data-source` / `data-author` mantidos nas seções de conteúdo.

### 5. Conteúdo e links sociais

- H1 da home com descritor acessível (`sr-only`) para reforço semântico.
- TikTok (`@overmepasseia`) e Reddit (`/user/Particular-Tension90`) ativos em `Community.tsx` e refletidos em `SOCIAL_PROFILES` (`src/lib/seo/constants.ts`), que alimenta o `sameAs` do schema `Person`.
- Perfil pessoal de Nauiter Master no LinkedIn (`https://www.linkedin.com/in/nauiter-master-678a71144/`) em `AUTHOR_LINKEDIN_URL`: card "Nauiter Master" na seção Comunidade, link no rodapé, bloco "Autor" em `public/llms.txt` e `AUTHOR_PROFILES` (usa `SOCIAL_PROFILES` + o perfil do autor) no `sameAs` do schema `Person`.
- Nova rota interna `/publicacoes/:slug` com artigo completo, capa 16:9 e breadcrumb, sem redirecionamento externo.
- `RouteScrollReset` garante topo da página ao navegar entre rotas, preservando âncoras com hash.

### 6. Verificação de busca

Token META do Google Search Console inserido em `index.html`. A verificação só conclui após o deploy; em seguida, registrar o domínio e submeter `sitemap.xml`.

### Não alterado (avaliado e mantido)

- `public/robots.txt`: já cobre buscadores e crawlers de IA atuais, nada a acrescentar.
- `lastmod` do sitemap: mantidos os valores por rota, sem carimbar data de build.
- `og:image` genérica: segue sem asset dedicado por página.

## Revisão de 2026-09-22 (pré-deploy)

### 7. Página "Por quê?" (`/por-que`)

- Rota indexável com SEO próprio, breadcrumb e JSON-LD `Article` (`buildPorqueArticleSchema`).
- Registrada em `public/sitemap.xml` e em `public/llms.txt`.
- Chamada dedicada na home (`<section id="por-que">`, após Dossiês).
- Vídeo ainda não publicado: espaço reservado, sem iframe nem URL provisória. Ver `docs/POR_QUE.md`.

### 8. robots.txt ampliado

Mantida a liberação geral e o `Sitemap:`. Acrescentados agentes de busca por IA que
faltavam: `meta-externalfetcher`, `Google-CloudVertexBot`, `DuckAssistBot`,
`MistralAI-User`, `YouBot`, `cohere-ai`, `Diffbot` e `Timpibot`.

### 9. llms.txt corrigido

- Sistema Verme: a linha de checkout afirmava que o link estava disponível. Substituída
  por "vendas pausadas desde setembro de 2026".
- "Por quê?": descrição agora deixa claro que o vídeo ainda não foi ao ar.

### Ainda pendente

- Verificação no Google Search Console (depende do deploy) e submissão do `sitemap.xml`.
- URL do vídeo de "Por quê?" para substituir o espaço reservado.

---

*Última atualização: 2026-10-13*

## 2026-10-08 · Fragmentos 007 a 010

Novos cadernos (NPCs, Bets Proibidas, Mordedor de Pilar, Paarthurnax) em `src/data/caderno-007-010.ts`, adicionados ao sitemap e ao llms.txt. Menções conhecidas ampliadas para o JSON-LD.

## 2026-10-13 · Página Vídeos e revisão antes do deploy

- Nova página `/videos` (8 vídeos, schema ItemList + VideoObject com autor Nauiter Master, player sob demanda) e chamada na home.
- Link "Vídeos" no menu do topo (desktop) e no rodapé.
- Sitemap: 14 tags novas dos fragmentos 007 a 010, `lastmod` do Caderno em 2026-10-08, entrada de Vídeos agrupada. Total de 62 URLs.
- llms.txt: seção de vídeos.
- Revisão em 390px e 1280px de início, Caderno, fragmento, Vídeos, Por quê?, Doação, Autor, Comunidade e Sistema Verme: sem rolagem lateral e sem erros no console. robots.txt, sitemap.xml e llms.txt servindo 200.
- Pendente: datas de publicação dos vídeos (`uploadDate`) para rich results.
