

## Ajustar Seção Hidra - Texto e Opacidade

### Alterações Necessárias

**Arquivo:** `src/components/Hidra.tsx`

### 1. Reduzir Tamanho do Texto em 30%

**Antes:**
- Parágrafos principais: `text-xl sm:text-2xl md:text-3xl lg:text-4xl`
- "Seja Verme...": `text-2xl sm:text-3xl md:text-4xl lg:text-5xl`

**Depois:**
- Parágrafos principais: `text-lg sm:text-xl md:text-2xl lg:text-3xl`
- "Seja Verme...": `text-xl sm:text-2xl md:text-3xl lg:text-4xl`

### 2. Reduzir Opacidade do Overlay em 30%

**Antes:**
- Background image: `opacity-35`

**Depois:**
- Background image: `opacity-50` (mais visível - reduzir o filtro escuro significa aumentar a opacidade da imagem)

*Nota: Se "reduzir filtro/opacidade" significa deixar a imagem mais visível, aumento para ~50%. Se significa escurecer mais, reduzo para ~25%.*

### Linhas a Alterar

| Linha | Alteração |
|-------|-----------|
| 18 | `opacity-35` → `opacity-50` (ou `opacity-25`) |
| 26, 32, 37 | Reduzir classes de tamanho dos parágrafos |
| 41 | Reduzir classes de tamanho do "Seja Verme..." |

