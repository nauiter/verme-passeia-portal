

# Adicionar Dossiê "Geometria do Caos"

## Mudancas

### 1. `src/i18n/translations.ts`
- Adicionar chaves `dossies.2.title` e `dossies.2.desc` (PT e EN) para o novo dossiê
- Renumerar o dossiê classificado de `dossies.2.*` para `dossies.3.*`

**PT:**
- `dossies.2.title`: "Geometria do Caos: Eleições 2026 e a Assinatura 666"
- `dossies.2.desc`: "Análise de inteligência sobre a convergência numérica 666 nas eleições de 2026."

**EN:**
- `dossies.2.title`: "Geometry of Chaos: 2026 Elections and the 666 Signature"
- `dossies.2.desc`: "Intelligence analysis on the numerical convergence of 666 in Brazil's 2026 elections."

### 2. `src/components/Dossies.tsx`
- Inserir novo dossiê ativo (index 2) com URL `https://geometriadocaos.lovable.app/` e date `"2026"`
- Atualizar o dossiê classificado para usar chaves `dossies.3.*`
- Ajustar grid de `lg:grid-cols-3` para `lg:grid-cols-4` (ou `lg:grid-cols-2` com 2 linhas) para acomodar 4 cards

