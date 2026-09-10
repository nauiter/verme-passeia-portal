# SISTEMA VERME
## Landing page de vendas: Estrutura e manutenção

---

## O que é

Sistema Verme é um produto digital (framework de produção de conteúdo para criadores solo) vendido via Kiwify, com marca comercial **Nauiter Master** (não usar `@overmepasseia` nem a persona "Verme" na copy comercial, ver spec original em `docs/`). O portal expõe o produto em dois pontos:

1. **Bloco de chamada na home** (`src/components/SistemaVermeChamada.tsx`), seção curta com CTA para a subpágina, renderizada em `src/pages/Index.tsx` entre as seções `community` e `doe`.
2. **Subpágina de vendas** `/sistema-verme` (`src/pages/SistemaVerme.tsx`): funil completo, hero, prova numérica, benefícios, metodologia (6 módulos), bônus, prova social, oferta/preço e garantias.

---

## Estrutura de arquivos

```
src/pages/SistemaVerme.tsx              Página, compõe as seções abaixo + SEO + Footer
src/components/SistemaVermeChamada.tsx  Bloco de chamada da home
src/components/sistema-verme/
  SVHero.tsx           Hero (título, subtítulo, CTA de checkout)
  SVProva.tsx          Estatística de retenção em destaque
  SVDestravar.tsx      Lista "o que você vai destravar" (4 bullets)
  SVMetodologia.tsx    6 módulos do curso (ícone + título + descrição)
  SVBonus.tsx          Bônus "Estética de Nicho"
  SVProvaSocial.tsx    Depoimentos (5 no total, ver seção "Depoimentos" abaixo)
  SVOferta.tsx         Preço, âncora de preço, CTA de checkout, subtítulo de virada
  SVGarantias.tsx      3 cards de garantia
src/data/sistemaVerme.ts                Constante do checkout + lista dos 6 módulos
```

Rota registrada em `src/App.tsx`:
```
<Route path="/sistema-verme" element={<SistemaVerme />} />
```

---

## Link de checkout

> **Status atual (desde 2026-09): vendas pausadas.** Os CTAs em `SVHero` e `SVOferta` foram substituídos por botões inertes com o texto "Vendas pausadas" (`cursor-not-allowed`, sem link). A constante de checkout permanece em `src/data/sistemaVerme.ts` mas não é importada por nenhum componente.

Centralizado em `src/data/sistemaVerme.ts`:

```ts
export const SISTEMA_VERME_CHECKOUT_URL = "https://pay.kiwify.com.br/10fXjAY";
```

Para reativar as vendas: voltar a importar essa constante em `SVHero` e `SVOferta` e restaurar o CTA "QUERO O SISTEMA →". **Nunca hardcodar o link do Kiwify diretamente em um componente.** Trocar apenas neste arquivo caso o checkout mude.

---

## Preço

Definido diretamente em `SVOferta.tsx` (não centralizado em `sistemaVerme.ts`, pois é só texto de apresentação):

- Âncora riscada: `De R$ 195,80`
- Preço atual: `R$ 97,90 à vista` ou `em até 3x`

Ao alterar o preço, atualizar `SVOferta.tsx` e o schema `Product` em `SEO.tsx` (campo `price`). Se o produto ganhar um campo de preço reutilizável em outro lugar, mover para `sistemaVerme.ts`.

---

## Depoimentos (prova social)

`src/components/sistema-verme/SVProvaSocial.tsx` mantém um array `depoimentos` com **5 entradas fixas** (regra de negócio: total de 5 depoimentos na página). Atualmente todas são placeholders de layout, marcadas com:

```ts
// TODO: substituir por depoimentos reais dos primeiros compradores
```

**Antes de qualquer campanha paga ou divulgação ampla, substituir os 5 depoimentos por avaliações reais de compradores.** Publicar depoimento fictício como se fosse avaliação real de cliente é risco de publicidade enganosa. Não remover o aviso `TODO` até a substituição ser feita, e não adicionar `AggregateRating` no schema enquanto os depoimentos forem placeholder.

O grid é responsivo: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (distribui 5 itens em 3+2 nas telas grandes).

---

## Design system

A página reutiliza exclusivamente os tokens já definidos em `src/index.css` / `tailwind.config.ts`: nenhuma cor hex nova, nenhuma fonte fora do projeto. Convenções aplicadas (mesmas do resto do site, ver README):

- Seções full-bleed: `py-20 md:py-32`
- Kickers/labels: `tracking-widest uppercase`
- H2/H3 de seção: `tracking-[0.15em] uppercase`
- Títulos-frase longos (ex: hero, oferta): sem uppercase, `tracking-[0.05em]`
- CTA único e consistente: **"QUERO O SISTEMA →"** (não variar o texto do botão de checkout)
- Sem travessão "—" em texto visível (ver regra geral no README)

---

## Navegação e SEO

- Links "INÍCIO" e "SISTEMA VERME" fixos no `TopNavigation.tsx`, agrupados com os demais itens do menu (Mandamentos, Dossiês, Caderno) do lado direito. Sem breadcrumb na página (removido a pedido).
- SEO via componente `SEO` (title/description próprios, `path="/sistema-verme"`).
- `SEO.tsx` emite, só para esta rota, schema `Product` + `Offer` (preço, moeda BRL, garantia de 7 dias) e um `FAQPage` próprio. Os schemas `Book`/`CreativeWork` (sobre a obra literária "O Verme Passeia") são **excluídos** desta página, só disparam na home. Ver `docs/SEO_GEO_MELHORIAS.md` para o histórico completo.
- URL incluída em `public/sitemap.xml` com `priority 0.9`, `changefreq weekly`.
- URL incluída em `public/llms.txt` com dados factuais do produto (preço, garantia, formato) para citação por motores de IA.

---

## Checklist ao editar a página

```
[ ] Preço/âncora atualizados apenas em SVOferta.tsx
[ ] Se o preço mudar, atualizar também o schema Product em SEO.tsx (campo "price")
[ ] Link de checkout atualizado apenas em src/data/sistemaVerme.ts
[ ] CTA de compra mantém o texto "QUERO O SISTEMA →" em todas as seções
[ ] Depoimentos: se substituídos por reais, remover o comentário TODO
[ ] Nenhuma cor/fonte nova introduzida fora dos tokens do design system
[ ] Sem travessão "—" em texto visível/aria-label (preferência do projeto, ver README)
[ ] lastmod do sitemap.xml atualizado se o conteúdo mudar de forma relevante para SEO
```

---

*Documento de uso interno, O Verme Passeia*
*Última atualização: 2026-07-06*
