

# Melhorias SEO / GEO / Schema / Indexacao (sem item 3)

6 alteracoes conforme plano aprovado, excluindo a correcao de `personSchema.sameAs`.

---

## 1. `index.html` — Atualizar meta description (linha 7)
Substituir description antiga por:
`"Para quem já sentiu o peso de existir sem conseguir explicar. Para quem rasteja quando o mundo exige que se voe."`

## 2. `src/components/SEO.tsx` — Substituir `organizationSchema` por `bookSchema`
Remover o bloco `organizationSchema` (linhas 55-72) e criar `bookSchema` com tipo `Book`, author/publisher como Person "Nauiter Master", genre, sameAs com links sociais do OVP, sem `logo`. Atualizar o render (linha 260) para usar `bookSchema`.

## 3. `src/components/SEO.tsx` — Expandir FAQ com 3 novas perguntas
Adicionar ao array `mainEntity` do `faqSchema` (linhas 113-163), em ambos os idiomas:
- "O que sao os Mandamentos do Verme?" / "What are the Commandments of the Worm?"
- "O que significa ser Verme?" / "What does it mean to be a Worm?"
- "O Verme Passeia e gratuito?" / "Is The Walking Worm free?"

## 4. `src/components/SEO.tsx` — Expandir `speakableSchema`
Adicionar seletores `.reflections-text`, `.entrada-text`, `.hidra-text` ao array `cssSelector` (linha 200).

## 5. `public/sitemap.xml` — Atualizar lastmod das paginas legais
De `2025-01-01` para `2026-03-04` nas 3 URLs: `/termos`, `/privacidade`, `/cookies`.

## 6. `src/components/SEO.tsx` — Atualizar `articleSchema.dateModified`
De `2026-02-27` para `2026-03-04` (linha 176).

---

## O que NAO muda
- `personSchema.sameAs` (removido do escopo a pedido do usuario)
- Estrutura de rotas, componentes ou logica de idioma
- Schemas ja corretos: `websiteSchema`, `creativeWorkSchema`, `breadcrumbSchema`

