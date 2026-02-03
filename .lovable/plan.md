

## Plano de Atualizacao SEO/GEO/Indexacao

### Resumo das Correcoes

Apos revisao completa dos arquivos de SEO, documentacao e indexacao, identifiquei 5 itens que precisam de atualizacao para manter a conformidade com boas praticas de SEO e GEO.

---

### 1. Corrigir Sitemap XML

**Arquivo:** `public/sitemap.xml`

**Problema:** As datas `lastmod` das paginas legais estao com data futura invalida (`2025-12-16`), e a homepage nao reflete atualizacoes recentes.

**Correcao:**
- Homepage: atualizar `lastmod` para `2025-02-03` (data atual)
- Paginas legais (/termos, /privacidade, /cookies): corrigir para `2025-01-01` (data de publicacao real)

---

### 2. Adicionar Classe hero-title no Hero

**Arquivo:** `src/components/Hero.tsx`

**Problema:** O schema Speakable no SEO.tsx referencia `.hero-title`, mas o h1 do Hero nao tem essa classe.

**Correcao:**
- Adicionar classe `hero-title` ao elemento h1 (linha 27)

**Antes:**
```html
<h1 className="font-sans text-4xl ...">
```

**Depois:**
```html
<h1 className="hero-title font-sans text-4xl ...">
```

---

### 3. Atualizar dateModified no Article Schema

**Arquivo:** `src/components/SEO.tsx`

**Problema:** O schema Article tem `dateModified: "2025-01-30"` hardcoded.

**Correcao:**
- Atualizar para `2025-02-03` (ou idealmente usar a data do ultimo commit/deploy)

---

### 4. Adicionar Atributos GEO na Secao Hidra

**Arquivo:** `src/components/Hidra.tsx`

**Problema:** A secao Hidra reformulada nao tem os atributos `data-source` e `data-author` para otimizacao GEO/LLM.

**Correcao:**
- Adicionar `data-source="O Verme Passeia"` e `data-author="Nauiter Master"` nos paragrafos de texto

---

### 5. Adicionar Prefetch da Imagem Hidra

**Arquivo:** `index.html`

**Problema:** A imagem `hidra-de-verme.webp` nao esta no prefetch, causando delay de carregamento.

**Correcao:**
- Adicionar linha de prefetch (linha 66):
```html
<link rel="prefetch" as="image" href="/src/assets/hidra-de-verme.webp">
```

---

### Resumo de Alteracoes por Arquivo

| Arquivo | Alteracao |
|---------|-----------|
| `public/sitemap.xml` | Corrigir datas lastmod |
| `src/components/Hero.tsx` | Adicionar classe `hero-title` |
| `src/components/SEO.tsx` | Atualizar `dateModified` |
| `src/components/Hidra.tsx` | Adicionar atributos GEO |
| `index.html` | Adicionar prefetch da imagem Hidra |

---

### Impacto

- **SEO:** Sitemap valido melhora indexacao no Google Search Console
- **GEO/LLM:** Atributos de citacao aumentam probabilidade de ser citado por IAs
- **Speakable:** Classe no Hero permite voice search encontrar o titulo principal
- **Performance:** Prefetch da Hidra reduz tempo de carregamento da secao

