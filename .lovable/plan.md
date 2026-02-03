

## Reformular Seção Hidra - Estilo Quotes

### Problema Atual
A seção Hidra está exibindo a imagem de forma separada do texto, com um visual simples e sem a atmosfera imersiva das outras seções do site.

### Solução Proposta
Reformular a seção Hidra para seguir o mesmo padrão visual da seção Quotes:
- Imagem da Hidra como **background** (não como elemento separado)
- Texto centralizado sobre a imagem com overlay escuro
- Gradientes de transição no topo e base
- Sem alternância - texto fixo e permanente

### Comparacao Visual

**Antes (atual):**
```text
┌─────────────────────────────────┐
│                                 │
│   [ IMAGEM SEPARADA ]           │
│                                 │
├─────────────────────────────────┤
│                                 │
│   Texto abaixo da imagem        │
│                                 │
└─────────────────────────────────┘
```

**Depois (proposto):**
```text
┌─────────────────────────────────┐
│▓▓▓▓▓ GRADIENT TOP ▓▓▓▓▓▓▓▓▓▓▓▓│
│                                 │
│  ┌─ IMAGEM HIDRA (BACKGROUND) ─┐│
│  │                             ││
│  │  "Os vermes habitam este    ││
│  │   mundo muito antes..."     ││
│  │                             ││
│  │  "Seja Verme..."            ││
│  │                             ││
│  └─────────────────────────────┘│
│                                 │
│▓▓▓▓▓ GRADIENT BOTTOM ▓▓▓▓▓▓▓▓▓│
└─────────────────────────────────┘
```

### Alteracoes Tecnicas

**Arquivo:** `src/components/Hidra.tsx`

1. **Importar LazyBackgroundImage** para carregar a imagem como background
2. **Usar a imagem da Hidra como background** com opacity reduzida (30-40%)
3. **Adicionar gradientes** no topo e base (igual Quotes)
4. **Overlay escuro** sobre a imagem para legibilidade do texto
5. **Manter texto centralizado** com tipografia italic grande
6. **Remover a tag img** separada

### Estrutura do Componente Reformulado

```typescript
// Imports necessarios
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";
import hidraDeVerme from "@/assets/hidra-de-verme.webp";

// Section com gradientes
className="... before:absolute before:top-0 ... before:bg-gradient-to-b 
           after:absolute after:bottom-0 ... after:bg-gradient-to-t"

// Background Image (igual Quotes)
<LazyBackgroundImage
  src={hidraDeVerme}
  className="absolute inset-0 bg-cover bg-center opacity-30"
  alt="A Hidra de Verme"
>
  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-card/30" />
</LazyBackgroundImage>

// Texto centralizado (sem imagem separada)
<div className="relative z-10 text-center">
  <p className="font-mono text-xl md:text-4xl italic">...</p>
</div>
```

### Estilos Mantidos

- Tipografia `font-mono` com `italic`
- Tamanhos responsivos (`text-xl` ate `text-5xl`)
- Cor `text-foreground` para legibilidade
- "Seja Verme..." em cor `accent`
- Animacao de fade-in no scroll
- Espacamento `leading-relaxed`

### Resultado Esperado

A seção Hidra tera o mesmo visual imersivo da seção Quotes - a arte da Hidra como pano de fundo atmosferico, texto centralizado flutuando sobre a imagem, gradientes suaves nas bordas. O silencio visual sera preservado, mas com uma apresentacao muito mais elegante e integrada ao restante do site.

