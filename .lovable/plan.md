

# Caderno do Verme — Plano de Implementação

Criar o sistema de arquivo de fragmentos filosóficos do OVP: dados, listagem, página individual, rotas, sitemap e traduções.

---

## 1. `src/data/caderno.ts` — Arquivo de dados
Criar com as interfaces `Fragmento` e `FragmentoBloco` e o primeiro fragmento (001 - "A Matemática do Descarte Humano") exatamente como especificado no prompt, com conteúdo bilíngue completo.

## 2. `src/pages/Caderno.tsx` — Página de listagem `/caderno`
- Layout brutalista com `SEO`, `Breadcrumb`, `FooterNauiterMaster`, `LanguageToggle`
- Header: "CADERNO DO VERME" / "WORM NOTEBOOK" no padrão tipográfico do projeto
- Subtítulo em `font-mono text-muted-foreground`
- Cards dos fragmentos: número (`text-accent font-mono text-xs tracking-widest`), título (`font-sans font-bold`), descrição (`font-mono text-sm text-muted-foreground`), data
- Link para `/caderno/[slug]`

## 3. `src/pages/CadernoFragmento.tsx` — Página do fragmento `/caderno/:slug`
- Renderização por tipo de bloco: `paragrafo`, `citacao`, `destaque`, `topicos`, `divisor`
- Header com número, título (padrão tipográfico), subtítulo, tags como chips, data
- SEO dinâmico com `type="article"`, `publishedTime`/`modifiedTime`
- Botão "Voltar ao Caderno" no padrão do `Terms.tsx`

## 4. `src/App.tsx` — Adicionar rotas
```tsx
<Route path="/caderno" element={<Caderno />} />
<Route path="/caderno/:slug" element={<CadernoFragmento />} />
```

## 5. `public/sitemap.xml` — Adicionar URLs
- `/caderno` com priority 0.8
- `/caderno/matematica-do-descarte-humano` com priority 0.7

## 6. `src/i18n/translations.ts` — Chaves de navegação
Adicionar `nav.caderno`, `caderno.title`, `caderno.subtitle`, `caderno.back`, `caderno.readMore` em PT e EN.

---

## O que NÃO muda
- Nenhum componente ou página existente além de `App.tsx` e `translations.ts`
- Design system, tokens, hooks, contextos existentes

