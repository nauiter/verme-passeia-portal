

# Correções e Melhorias do Caderno do Verme

8 ajustes conforme o documento enviado.

---

## 1. Footer — Link para o Caderno
**`src/components/shared/FooterNauiterMaster.tsx`**
Adicionar `<Link to="/caderno">` ao lado dos links legais existentes (termos, privacidade, cookies).

## 2. Dossiês — Teaser do Caderno
**`src/components/Dossies.tsx`**
Após o parágrafo `dossies.footer` (linha 172), adicionar bloco com `<Link to="/caderno">` usando a chave `caderno.teaser`.

**`src/i18n/translations.ts`**
Adicionar `caderno.teaser` em PT ("Acessar o Caderno do Verme") e EN ("Access the Worm Notebook").

## 3. Caderno — Botão "Voltar para Home"
**`src/pages/Caderno.tsx`**
Adicionar botão com `ArrowLeft` + `{t("notFound.button")}` após o Breadcrumb, antes do header. Importar `Button` e `ArrowLeft`.

## 4. Fragmento — Navegação Anterior / Próximo
**`src/pages/CadernoFragmento.tsx`**
Calcular `prevFragmento` e `nextFragmento` via índice no array. Renderizar bloco de navegação após o `<article>`, com links e chaves `caderno.prev` / `caderno.next`.

**`src/i18n/translations.ts`**
Adicionar `caderno.prev` (PT: "Fragmento anterior", EN: "Previous fragment") e `caderno.next` (PT: "Próximo fragmento", EN: "Next fragment").

## 5. SEO — Article schema para fragmentos
**`src/components/SEO.tsx`**
Adicionar `fragmentArticleSchema` quando `path.startsWith("/caderno/")` e `publishedTime` existe. Renderizar no Helmet.

## 6. SEO — BreadcrumbList 3 níveis para fragmentos
**`src/components/SEO.tsx`**
Condicionar `breadcrumbSchema` para gerar 3 níveis (Home > Caderno > Fragmento) quando `path.startsWith("/caderno/")`, mantendo 2 níveis para as demais páginas.

## 7. SEO — Corrigir travessões no bookSchema
**`src/components/SEO.tsx`**
Substituir os dois `—` nas descriptions do `bookSchema` (linhas 65-66) por vírgula.

## 8. Sitemap — Dois ajustes
**`public/sitemap.xml`**
- Homepage `lastmod`: `2026-02-27` → `2026-03-04`
- Caderno `changefreq`: `monthly` → `weekly`

---

## Arquivos modificados
- `src/components/shared/FooterNauiterMaster.tsx`
- `src/components/Dossies.tsx`
- `src/pages/Caderno.tsx`
- `src/pages/CadernoFragmento.tsx`
- `src/components/SEO.tsx`
- `src/i18n/translations.ts`
- `public/sitemap.xml`

