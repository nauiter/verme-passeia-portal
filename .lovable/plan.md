

## Efeito "Olhar da Hidra" - Quebrando a Quarta Parede

### Conceito

Adicionar um efeito sutil e periódico na imagem de background da Hidra que cria a sensação de que ela está "observando" o usuário. O movimento será automático (não seguirá o mouse) para manter a atmosfera contemplativa.

### Tipo de Efeito Proposto

**Parallax Respiratório** - um movimento lento e cíclico que combina:
- Leve deslocamento vertical (translate Y)
- Escala sutil (scale)
- Movimento suave em X periodicamente

O efeito será semelhante a uma "respiração" visual - como se a Hidra estivesse viva e consciente da presença do usuário.

### Especificacoes Tecnicas

**Arquivo a modificar:** `src/components/Hidra.tsx`

### Implementacao

1. **Criar estado para controlar a animação**
   - Usar `useState` para a fase da animação
   - Usar `useEffect` com `setInterval` para ciclar entre estados

2. **Respeitar prefers-reduced-motion**
   - Usar `usePrefersReducedMotion` do hook existente
   - Desativar animação completamente se usuário preferir

3. **Ciclo de animação (cada 4-5 segundos)**
   - Fase 1: Posição neutra
   - Fase 2: Leve movimento para esquerda + scale up sutil
   - Fase 3: Retorno ao centro
   - Fase 4: Leve movimento para direita
   - Fase 5: Retorno à posição neutra

4. **Valores do transform (muito sutis)**
   - translateX: máximo ±0.5%
   - translateY: máximo ±0.3%
   - scale: entre 1.0 e 1.02

### Codigo Proposto

```typescript
// Adicionar imports
import { useRef, useState, useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/useThrottle";

// Dentro do componente
const prefersReducedMotion = usePrefersReducedMotion();
const [phase, setPhase] = useState(0);

useEffect(() => {
  if (prefersReducedMotion) return;
  
  const interval = setInterval(() => {
    setPhase((prev) => (prev + 1) % 4);
  }, 4000); // Muda fase a cada 4 segundos
  
  return () => clearInterval(interval);
}, [prefersReducedMotion]);

// Calcular transform baseado na fase
const getTransform = () => {
  if (prefersReducedMotion) return {};
  
  const transforms = [
    { transform: 'translate(0%, 0%) scale(1)' },        // Neutro
    { transform: 'translate(-0.5%, -0.2%) scale(1.015)' }, // Esquerda
    { transform: 'translate(0%, 0.1%) scale(1.01)' },   // Centro
    { transform: 'translate(0.5%, -0.1%) scale(1.02)' }, // Direita
  ];
  
  return transforms[phase];
};
```

### Aplicacao no LazyBackgroundImage

Passar o transform via prop `style`:

```typescript
<LazyBackgroundImage
  src={hidraDeVerme}
  className="absolute inset-0 bg-cover bg-center opacity-50"
  style={{
    ...getTransform(),
    transition: 'transform 3s cubic-bezier(0.4, 0, 0.2, 1)'
  }}
  alt="..."
>
```

### Caracteristicas do Efeito

| Aspecto | Valor |
|---------|-------|
| Duração de cada fase | 4 segundos |
| Transição entre fases | 3 segundos (suave) |
| Movimento máximo X | ±0.5% |
| Movimento máximo Y | ±0.3% |
| Scale máximo | 1.02 (2%) |
| Respeita reduced-motion | Sim |

### Por Que Este Approach

- **Sutil**: Os valores são pequenos o suficiente para não distrair
- **Periódico**: Não depende do mouse, movimento automático
- **Inquietante**: Cria sensação de "algo vivo" observando
- **Performático**: Usa apenas CSS transforms (GPU accelerated)
- **Acessível**: Desativa completamente para prefers-reduced-motion

### Arquivos a Modificar

| Arquivo | Alteração |
|---------|-----------|
| `src/components/Hidra.tsx` | Adicionar lógica de animação periódica |

