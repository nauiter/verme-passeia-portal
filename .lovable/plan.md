

# Reordenar e alinhar cards dos Dossiês

## Mudanças em `src/components/Dossies.tsx`

### 1. Reordenar array de dossiês
Nova ordem (esquerda → direita):
1. **[CLASSIFICADO]** (TOP SECRET — o que ainda virá)
2. **Geometria do Caos** (2026 — mais recente)
3. **É Melhor Ser Cachorro** (2026)
4. **Crise Nacional** (2025 — mais antigo)

### 2. Alinhar conteúdo dos cards verticalmente
Usar `flex flex-col h-full` em cada card para que títulos, descrições e botão "EXPLORAR" fiquem alinhados entre si:
- Header (ícone + data): altura fixa com `min-h-[40px]`
- Título: `min-h-[80px]` para alinhar independente do tamanho do texto, com `text-base sm:text-lg` para controlar tamanho
- Descrição: `flex-grow` para ocupar espaço restante e empurrar o botão para baixo
- Botão "EXPLORAR" / redacted bars: `mt-auto` para ficar sempre no fundo do card

### 3. Limite de 4 cards
Adicionar `.slice(0, 4)` no array antes do `.map()` como segurança.

