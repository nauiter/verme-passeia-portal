

## Nova Seção: Dossiês/Relatórios do Verme

### Análise da Estrutura Atual

O site possui a seguinte hierarquia de seções:
1. **Hero** - Apresentação inicial
2. **Quotes** - Citações rotativas
3. **Reflections** - Reflexões filosóficas curtas (3 cards)
4. **About/Conceito** - Descrição do projeto
5. **Manifestos** - Os 5 manifestos (leis)
6. **Ecos** - Depoimentos da comunidade
7. **Community** - Redes sociais e CTA de parceria

### Recomendação de Posicionamento

**Opção Ideal: Entre Manifestos e Ecos**

Justificativa:
- Os **Manifestos** são declarações filosóficas fundamentais
- Os **Dossiês** são análises mais elaboradas/profundas que expandem os temas
- Cria uma progressão natural: Manifestos (leis) → Dossiês (análises) → Ecos (comunidade)
- Mantém os conteúdos "do Verme" agrupados antes dos conteúdos "da comunidade"

### Ícones Sugeridos

Considerando a estética brutalista-existencial do projeto, recomendo:

| Ícone | Nome | Justificativa |
|-------|------|---------------|
| `ScrollText` | Pergaminho com texto | Evoca documentos antigos, manifestos escritos |
| `FileText` | Arquivo de texto | Clássico para documentos/relatórios |
| `BookOpen` | Livro aberto | Para conteúdo mais elaborado/longo |
| `ClipboardList` | Prancheta com lista | Para relatórios estruturados |
| `FileScan` | Arquivo com lupa | Para "dossiês" investigativos |

**Recomendação**: `ScrollText` - combina melhor com a estética poética-existencial e diferencia dos ícones de redes sociais.

### Estrutura do Componente

```text
Novo arquivo: src/components/Dossies.tsx

Estrutura visual:
- Título: "Dossiês do Verme" ou "Relatórios"
- Subtítulo: "Análises mais elaboradas sobre o concreto da existência"
- Grid de cards (similar aos Ecos, mas com mais destaque)
- Cada card:
  - Ícone (ScrollText)
  - Título do dossiê
  - Breve descrição
  - Link externo para o relatório completo
```

### Primeiro Dossiê

**Título:** CRISE NACIONAL E A ERA DA GERONTOCRACIA
**URL:** https://crise-nacional.lovable.app/

### Alterações Necessárias

| Arquivo | Alteração |
|---------|-----------|
| `src/components/Dossies.tsx` | Novo componente |
| `src/pages/Index.tsx` | Adicionar seção entre Manifestos e Ecos |
| `src/components/AnchorNavigation.tsx` | Adicionar item de navegação "Dossiês" |
| `src/components/SEO.tsx` | Adicionar schema para a nova seção |

### Design Visual

O componente seguirá o padrão visual existente:
- Background escuro com gradientes
- Animações de entrada com scroll
- Cards com bordas sutis e efeitos hover
- Cantos decorativos como nos outros componentes
- Ícone `ScrollText` em cor accent

### Estrutura de Dados

```typescript
interface Dossie {
  title: string;
  description: string;
  url: string;
  date?: string;
}

const dossies: Dossie[] = [
  {
    title: "Crise Nacional e a Era da Gerontocracia",
    description: "Uma análise sobre o peso da liderança envelhecida e seus reflexos na sociedade contemporânea.",
    url: "https://crise-nacional.lovable.app/",
    date: "2025"
  }
];
```

### Fluxo de Navegação Atualizado

```text
Hero → Quotes → Reflections → Conceito → Manifestos → [DOSSIÊS] → Ecos → Community
```

