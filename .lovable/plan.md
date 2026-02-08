

## Revisao Geral + SEO/GEO + Atualizacao de Documentacao

### Resumo das Alteracoes Realizadas Hoje

| Alteracao | Status |
|-----------|--------|
| Manifestos → Mandamentos (10 itens) | Concluido |
| Linktree → Reddit | Concluido |
| Depoimentos expandidos com foco em pertencimento | Concluido |
| Depoimento real do R.A. adicionado | Concluido |

---

### Problemas Identificados para Correcao

#### 1. SEO.tsx - Correcoes Necessarias

**Problema A**: O `organizationSchema` ainda referencia Linktree
```text
Linha 54: "https://linktr.ee/overmepasseia"
```
**Correcao**: Substituir por Reddit
```text
"https://www.reddit.com/r/oVermePasseia"
```

**Problema B**: O `articleSchema` ainda referencia Linktree no author.url
```text
Linha 131: "url": "https://linktr.ee/overmepasseia"
```
**Correcao**: Substituir por nauitermaster.com
```text
"url": "https://nauitermaster.com/pt"
```

**Problema C**: FAQ Schema ainda menciona Linktree
```text
Linha 175: "YouTube, Instagram, Twitter/X, Facebook, LinkedIn Newsletter e Linktree."
```
**Correcao**: Substituir por Reddit
```text
"YouTube, Instagram, Twitter/X, Facebook, LinkedIn Newsletter e Reddit."
```

**Problema D**: Data de modificacao desatualizada
```text
Linha 142: "dateModified": "2025-02-03"
```
**Correcao**: Atualizar para data atual
```text
"dateModified": "2025-02-08"
```

---

#### 2. sitemap.xml - Atualizacao de Data

**Problema**: lastmod desatualizado
```text
Linha 10: <lastmod>2025-02-03</lastmod>
```
**Correcao**: Atualizar para data atual
```text
<lastmod>2025-02-08</lastmod>
```

---

#### 3. .lovable/plan.md - Substituir Conteudo

O arquivo atualmente contem o plano antigo de depoimentos. Deve ser atualizado com documentacao do projeto.

**Novo conteudo proposto**:
- Estrutura atualizada do site
- Lista das secoes em ordem
- Resumo das redes sociais (com Reddit)
- Referencia aos 10 Mandamentos
- Padroes de codigo e SEO

---

### Melhorias de GEO (Generative Engine Optimization)

#### Adicionar data-source nos Depoimentos (Ecos.tsx)

Os depoimentos atualmente nao tem atributos de citacao que ajudam LLMs a identificar a fonte:

**Adicionar em cada blockquote**:
```text
data-source="O Verme Passeia"
data-testimonial="true"
```

Isso ja e feito em Quotes.tsx, Manifestos.tsx e Hidra.tsx, mas esta faltando em Ecos.tsx.

---

### Verificacao de Consistencia

| Arquivo | Item | Status |
|---------|------|--------|
| Manifestos.tsx | 10 mandamentos | OK |
| SEO.tsx | ItemList com 10 itens | OK |
| SEO.tsx | Speakable com .mandamento-text | OK |
| AnchorNavigation.tsx | Label "Mandamentos" | OK |
| Index.tsx | aria-label atualizado | OK |
| Dossies.tsx | Referencia "mandamentos" | OK |
| Ecos.tsx | Referencia "10 mandamentos" | OK |
| Community.tsx | Reddit com icone SVG | OK |
| SEO.tsx | sameAs com Reddit | PENDENTE |
| SEO.tsx | FAQ com Reddit | PENDENTE |

---

### Arquivos a Modificar

| Arquivo | Alteracoes |
|---------|------------|
| `src/components/SEO.tsx` | Atualizar sameAs, FAQ, author.url e dateModified |
| `src/components/Ecos.tsx` | Adicionar data-source nos depoimentos |
| `public/sitemap.xml` | Atualizar lastmod para 2025-02-08 |
| `.lovable/plan.md` | Substituir com documentacao atualizada do projeto |

---

### Documentacao Atualizada (.lovable/plan.md)

Novo conteudo proposto:

```text
# O Verme Passeia - Documentacao do Projeto

## Visao Geral
Landing page para o manifesto poetico-existencial "O Verme Passeia" por Nauiter Master.

## Estrutura das Secoes

1. **Hero** - Entrada visual com titulo animado
2. **Quotes** - Citacoes rotativas com parallax
3. **Reflections** - Micro-textos poeticos
4. **About** - Conceito filosofico
5. **Mandamentos** - Os 10 Mandamentos do Verme
6. **Dossies** - Relatorios e analises externas
7. **Hidra** - Manifesto visual com efeito de respiracao
8. **Ecos** - Depoimentos da comunidade (foco em pertencimento)
9. **Community** - Redes sociais e CTA de parceria

## Redes Sociais Ativas

- YouTube: @overmepasseia
- Twitter/X: @overmepasseia
- Instagram: @overmepasseia
- Facebook: O Verme Passeia
- LinkedIn: Newsletter
- Reddit: r/oVermePasseia (comunidade)

## Padroes de Codigo

### GEO/SEO
- Usar `data-source="O Verme Passeia"` em citacoes
- Usar `data-author="Nauiter Master"` em conteudo original
- Classes CSS para Speakable: .hero-title, .quote-text, .mandamento-text

### Acessibilidade
- Skip link para navegacao por teclado
- aria-labels em todas as secoes
- focus-visible em elementos interativos

## Dominio
- Producao: https://overmepasseia.com.br
- Preview: https://overmepasseia.lovable.app

## Ultima Atualizacao
2025-02-08
```

---

### Resumo de Acoes

1. Corrigir referencias ao Linktree em SEO.tsx (3 lugares)
2. Atualizar dateModified para 2025-02-08 em SEO.tsx
3. Atualizar lastmod no sitemap.xml
4. Adicionar data-source nos depoimentos em Ecos.tsx
5. Substituir .lovable/plan.md com documentacao atualizada

Apos estas alteracoes, o projeto estara pronto para deploy com SEO/GEO otimizado e documentacao sincronizada.

