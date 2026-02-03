

## Seção Exclusiva: A Hidra de Verme

### Visao Geral

Criar uma seção institucional e simbólica dedicada à arte canônica da Hidra de Verme. Não é uma galeria nem um post — é um marco conceitual que representa a continuidade estrutural do projeto.

### Posicionamento na Hierarquia

Considerando o fluxo narrativo do site e o peso simbólico da Hidra, recomendo posicionar entre **Dossiês** e **Ecos**:

```text
Hero → Quotes → Reflections → Conceito → Manifestos → Dossiês → [HIDRA] → Ecos → Community
```

**Justificativa:**
- Após os Dossiês (análises elaboradas), a Hidra funciona como um "selo" visual
- Antes dos Ecos (comunidade), reforça que o Verme se multiplica
- Não compete com Hero nem Manifestos por atenção
- Pode também ser acessada diretamente via âncora/menu

### Nome da Seção

Para âncora e navegação, sugiro: **"Hidra"** ou **"Continuidade"**

O rótulo no menu será discreto, alinhado à estética silenciosa.

### Estrutura do Componente

```text
Novo arquivo: src/components/Hidra.tsx
```

### Layout Visual

```text
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                                                         │
│                                                         │
│           [ IMAGEM DA HIDRA - FULLWIDTH ]               │
│              (sem moldura, sem efeitos)                 │
│                                                         │
│                                                         │
│                                                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│   Os vermes habitam este mundo muito antes dos humanos. │
│   E continuarão aqui depois deles.                      │
│                                                         │
│   Porque cada verme que cai                             │
│   não encerra nada.                                     │
│                                                         │
│   Ele apenas se multiplica.                             │
│                                                         │
│   Seja Verme...                                         │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Especificacoes Tecnicas

#### Imagem
- Copiar `user-uploads://5.webp` para `src/assets/hidra-de-verme.webp`
- Importar como módulo ES6
- Exibir em largura ampla (max-w-6xl ou max-w-7xl)
- Sem bordas, sem sombras, sem efeitos decorativos
- A imagem "respira" com padding generoso

#### Tipografia do Texto
- Font: `font-mono` (IBM Plex Sans)
- Tamanho: `text-lg md:text-xl lg:text-2xl`
- Cor: `text-foreground/90` ou `text-muted-foreground`
- Alinhamento: centralizado
- Tracking: `tracking-wide`
- Leading: `leading-relaxed`

#### Texto Exato (sem alteracoes)
```text
Os vermes habitam este mundo muito antes dos humanos.
E continuarão aqui depois deles.

Porque cada verme que cai
não encerra nada.

Ele apenas se multiplica.

Seja Verme...
```

#### Paleta Visual
- Background: `bg-background` (preto/cinza escuro)
- Sem gradientes chamativos
- Sensação de permanência, não de destaque
- Animação: apenas fade-in sutil no scroll (ou nenhuma)

#### Comportamento
- Sem CTA comercial
- Sem legendas extras
- Sem explicações
- O silêncio faz parte da seção

### Arquivos a Modificar/Criar

| Arquivo | Alteracao |
|---------|-----------|
| `src/assets/hidra-de-verme.webp` | Copiar imagem do upload |
| `src/components/Hidra.tsx` | Novo componente |
| `src/pages/Index.tsx` | Adicionar seção entre Dossiês e Ecos |
| `src/components/AnchorNavigation.tsx` | Adicionar item "Hidra" à navegação |

### Codigo do Componente

O componente seguirá a estrutura minimalista:

```typescript
// src/components/Hidra.tsx
import { useRef } from "react";
import hidraDeVerme from "@/assets/hidra-de-verme.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Hidra = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center py-20 md:py-32 px-4 sm:px-6 bg-background"
      aria-label="A Hidra de Verme"
    >
      {/* Imagem central - sem moldura, sem efeitos */}
      <div className={`w-full max-w-6xl mx-auto mb-16 md:mb-24 transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}>
        <img
          src={hidraDeVerme}
          alt="A Hidra de Verme - arte canônica representando a continuidade estrutural"
          className="w-full h-auto"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Texto fixo - silencioso e permanente */}
      <div className={`max-w-2xl mx-auto text-center space-y-6 transition-all duration-1000 delay-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        <p className="font-mono text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed tracking-wide">
          Os vermes habitam este mundo muito antes dos humanos.
          <br />
          E continuarão aqui depois deles.
        </p>

        <p className="font-mono text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed tracking-wide">
          Porque cada verme que cai
          <br />
          não encerra nada.
        </p>

        <p className="font-mono text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed tracking-wide">
          Ele apenas se multiplica.
        </p>

        <p className="font-mono text-xl md:text-2xl lg:text-3xl text-accent italic tracking-widest pt-8">
          Seja Verme...
        </p>
      </div>
    </section>
  );
};

export default Hidra;
```

### Navegacao Atualizada

```typescript
// AnchorNavigation.tsx - adicionar entre dossies e ecos
const navItems: NavItem[] = [
  { id: 'hero', label: 'Início' },
  { id: 'quotes', label: 'Citações' },
  { id: 'reflections', label: 'Reflexões' },
  { id: 'about', label: 'Conceito' },
  { id: 'manifestos', label: 'Manifestos' },
  { id: 'dossies', label: 'Dossiês' },
  { id: 'hidra', label: 'Hidra' },      // NOVO
  { id: 'ecos', label: 'Ecos' },
  { id: 'community', label: 'Comunidade' },
];
```

### O Que NAO Fazer

- Nao explicar a Hidra
- Nao romantizar
- Nao adicionar legendas extras
- Nao usar animacoes chamativas
- Nao adicionar CTA ou botoes
- Nao usar molduras ou efeitos decorativos

### Resultado Esperado

Uma seção que funciona como **manifesto visual** — a imagem e o texto sustentam o sentido sozinhos. O silêncio faz parte da experiência. A Hidra se torna a coluna vertebral simbólica do site.

