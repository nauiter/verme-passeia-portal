
## Adicionar Cards "TOP SECRET" aos Dossiês

### Objetivo
Adicionar 2 cards adicionais à seção Dossiês com visual de "documento confidencial" para gerar curiosidade, totalizando 3 cards.

### Conceito Visual

Os novos cards terão um estilo diferenciado:
- Badge "TOP SECRET" em vermelho/accent
- Ícone de cadeado (`Lock`) em vez de `ScrollText`
- Título e descrição misteriosos
- Sem link clicável (apenas visual de "em breve")
- Efeito visual de "documento censurado"

### Estrutura de Dados Atualizada

```typescript
interface Dossie {
  title: string;
  description: string;
  url?: string;        // Agora opcional
  date?: string;
  isClassified?: boolean;  // Novo campo
}

const dossies: Dossie[] = [
  {
    title: "Crise Nacional e a Era da Gerontocracia",
    description: "Uma análise sobre o peso da liderança envelhecida...",
    url: "https://crise-nacional.lovable.app/",
    date: "2025"
  },
  {
    title: "[CLASSIFICADO]",
    description: "Documento em preparação. Conteúdo restrito até liberação oficial.",
    isClassified: true,
    date: "EM BREVE"
  },
  {
    title: "[CLASSIFICADO]",
    description: "Informações sensíveis. Aguardando autorização para divulgação.",
    isClassified: true,
    date: "EM BREVE"
  }
];
```

### Alterações no Componente

**Arquivo:** `src/components/Dossies.tsx`

1. **Importar ícone Lock:**
   ```typescript
   import { ScrollText, ExternalLink, Lock } from "lucide-react";
   ```

2. **Atualizar interface Dossie:**
   - `url` passa a ser opcional
   - Adicionar campo `isClassified: boolean`

3. **Renderização condicional nos cards:**
   - Cards normais: link clicável com `ScrollText`
   - Cards classificados: div não clicável com `Lock` e badge "TOP SECRET"

4. **Estilo visual dos cards classificados:**
   - Badge vermelho "TOP SECRET" no topo
   - Ícone de cadeado (`Lock`)
   - Borda com efeito "danger" (vermelho sutil)
   - Cursor `not-allowed` ou `default`
   - Texto mais misterioso/redacted

### Design dos Cards Classificados

```text
┌─────────────────────────────────┐
│ 🔒  TOP SECRET        EM BREVE  │
│                                 │
│ [CLASSIFICADO]                  │
│                                 │
│ Documento em preparação.        │
│ Conteúdo restrito até           │
│ liberação oficial.              │
│                                 │
│ ░░░░░░░░░░░░░░░░░               │
└─────────────────────────────────┘
```

### Alterações Necessárias

| Local | Alteração |
|-------|-----------|
| Linha 3 | Adicionar `Lock` aos imports |
| Linhas 5-10 | Atualizar interface com `url?` e `isClassified?` |
| Linhas 12-19 | Adicionar 2 novos dossiês classificados |
| Linhas 72-116 | Renderização condicional para cards normais vs classificados |

### Resultado Esperado

Grid de 3 cards:
1. **Crise Nacional** - Card normal, clicável, com link externo
2. **[CLASSIFICADO]** - Card "TOP SECRET", não clicável, visual misterioso
3. **[CLASSIFICADO]** - Card "TOP SECRET", não clicável, visual misterioso
