

## Novo Dossiê: "É Melhor Ser Cachorro do Que Filho de Pobre no Brasil"

### Alteração

Adicionar o novo dossiê como segundo item na lista, mantendo um card `[CLASSIFICADO]` ao final para manter a expectativa de conteúdo futuro.

### Resultado no array `dossies`

| # | Título | Tipo | Data |
|---|--------|------|------|
| 1 | Crise Nacional e a Era da Gerontocracia | Ativo | 2025 |
| 2 | **É Melhor Ser Cachorro do Que Filho de Pobre no Brasil** | **Ativo (novo)** | **2026** |
| 3 | [CLASSIFICADO] | Classificado | EM BREVE |

O terceiro card classificado será removido para manter o grid equilibrado (3 cards).

### Detalhes técnicos

**Arquivo:** `src/components/Dossies.tsx` (linhas 13-32)

Novo item a inserir na posição 2 do array:

```typescript
{
  title: "É Melhor Ser Cachorro do Que Filho de Pobre no Brasil",
  description: "Desumanização seletiva e comoção calculada: como o Brasil escolhe quem merece empatia.",
  url: "https://economia-da-dor.lovable.app/",
  date: "2026"
}
```

Um dos dois cards `[CLASSIFICADO]` será removido para manter 3 cards no grid.

