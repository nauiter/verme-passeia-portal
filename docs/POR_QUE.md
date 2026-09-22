# Por quê? (`/por-que`)

## O que é

Dossiê editorial sobre medo manufaturado e falácias lógicas, derivado do roteiro
do documentário "Por quê?" de Nauiter Master. A página existe antes do vídeo:
traz o texto completo e um espaço reservado onde o vídeo entrará quando for ao ar.

Título deliberadamente curto e sem explicação, para gerar curiosidade. Vale para
PT e EN (o título em inglês também é "Por quê?", por decisão editorial).

## Onde fica cada coisa

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/porque.ts` | Metadados (`porqueMeta`), armadilhas lógicas (`porqueLogic`), os 9 blocos com métricas (`porqueBlocks`) e as fontes (`porqueSources`). Tudo bilíngue PT/EN. |
| `src/pages/PorQue.tsx` | Página roteada: SEO, breadcrumb, espaço reservado do vídeo, mapa lateral, blocos e fontes. |
| `src/components/PorqueHomeCallout.tsx` | Chamada na home, dentro de `<section id="por-que">` em `Index.tsx`, logo após Dossiês. |
| `src/i18n/translations.ts` | Chaves `porque.home.*` e `section.porque`. |
| `src/lib/seo/schemas.ts` | `buildPorqueArticleSchema` (JSON-LD `Article`). |
| `public/sitemap.xml`, `public/llms.txt` | Rota registrada para indexação e citação por IA. |

A rota está declarada em `src/App.tsx` antes do catch-all 404.

## Estrutura editorial

1. Abertura seca, sem promessa e sem resumo.
2. Três armadilhas lógicas que se repetem no discurso público (`porqueLogic`).
3. Nove blocos temáticos: dinheiro fiduciário, amor, família, trabalho, educação,
   natalidade, etarismo, economia da solidão e o veredito final (`#veredito`).
4. Lista de fontes ao final.

Cada bloco pode carregar métricas (`PorqueMetric`). Quando o número exato não foi
localizado na pesquisa original, o texto registra a ressalva em vez de arredondar.

## Quando o vídeo for ao ar

1. Receber a URL definitiva do vídeo do autor.
2. Substituir o bloco do espaço reservado em `src/pages/PorQue.tsx` pelo player.
3. Atualizar `public/llms.txt` (linha da página "Por quê?") removendo a menção de
   que o vídeo ainda não foi publicado.
4. Atualizar `lastmod` da rota em `public/sitemap.xml`.

Até lá, **não** inserir iframe, embed ou URL provisória.

## Regras do conteúdo

- Nunca inventar fonte, link ou estatística. Se o dado não estiver na pesquisa
  original, ou se omite ou se declara a incerteza.
- Linguagem simples e direta, sem jargão acadêmico e sem tom de marketing.
- Sem travessão "—" no texto visível (preferência editorial do projeto).
- PT é a fonte da verdade; EN é tradução fiel, não reescrita.
- Mobile first: o espaço reservado do vídeo usa `min-h-[260px] md:aspect-video`
  para não cortar o texto em telas estreitas.
- `prefers-reduced-motion` respeitado em qualquer animação adicionada aqui.
