

## Nova Secao "Nao Existe Entrada" - Com Texto Expandido

### Analise do Texto Fornecido

O texto adicional descreve os 5 pilares do que significa "ser um verme". Ele complementa perfeitamente a secao "Nao Existe Entrada", adicionando profundidade filosofica. Recomendo integrar os conceitos como subtopicos visuais apos o manifesto principal, criando uma secao mais completa e impactante.

### Estrutura Final da Secao

A secao tera duas partes visuais distintas:

**Parte 1 - O Manifesto (topo)**
- Titulo: "Nao Existe Entrada"
- Epigrafe: "Todos que compartilham da ideia Verme sao vermes."
- Os 4 paragrafos originais sobre a nao-estrutura do Verme

**Parte 2 - Os Pilares (continuacao)**
- Subtitulo: "O que significa ser Verme"
- 5 blocos compactos baseados no texto fornecido:

| # | Titulo | Essencia (editada para o tom do site) |
|---|--------|---------------------------------------|
| 1 | Aceitacao e Lucidez | Ver o mundo como ele e - frio, indiferente - e entender que essa percepcao nao e desesperanca, mas liberdade. |
| 2 | O Ato de Rastejar | Avancar sem pressa e sem destino. O movimento nao precisa de proposito alem de si mesmo. Quem rasteja conhece segredos que quem olha para o ceu nunca percebera. |
| 3 | Rejeicao a Tirania da Positividade | Um refugio para os exaustos pela cobranca de estarem sempre bem. Aqui, a solidao compartilhada permite rastejar no proprio ritmo sem fingir felicidade. |
| 4 | Sobrevivencia e Multiplicacao | O verme habita este mundo muito antes dos humanos. Quando um cai, nao encerra nada. Apenas se multiplica. |
| 5 | O Pessimista Defensivo | Antecipar o pior nao e desistir. E ganhar controle. Agir sem a paralisia do medo ou a cegueira do otimismo. |

Os textos serao editados para manter o tom poetico-brutalista do site, removendo linguagem academica e mantendo frases curtas e impactantes.

---

### Arquivos a Criar

**`src/assets/metro-station.webp`**
- Imagem fornecida pelo usuario (estacao de metro brutalista)

**`src/components/NaoExisteEntrada.tsx`**
- Background: metro-station.webp com parallax 0.3, opacity 20%
- Parte 1: titulo + epigrafe + 4 paragrafos do manifesto
- Separador visual (linha accent animada)
- Parte 2: subtitulo "O que significa ser Verme" + 5 blocos em grid
- Cada bloco com numero estilizado, titulo em accent e texto em white/80
- Atributos GEO: `data-source="O Verme Passeia"` e `data-author="Nauiter Master"`
- Animacoes de scroll (fade-in com delay progressivo)
- Gradientes de transicao no topo e base

### Arquivos a Modificar

**`src/pages/Index.tsx`**
- Adicionar lazy import de `NaoExisteEntrada`
- Inserir `<section id="nao-existe-entrada">` entre Ecos e Community

**`src/components/AnchorNavigation.tsx`**
- Adicionar `{ id: 'nao-existe-entrada', label: 'Entrada' }` entre Ecos e Comunidade

**`src/components/SEO.tsx`**
- Atualizar `dateModified` para `2025-02-08`

**`.lovable/plan.md`**
- Adicionar secao 9 "Nao Existe Entrada" na hierarquia

---

### Design Visual

```text
+------------------------------------------+
|  [gradiente topo - from-card]            |
|                                          |
|     NAO EXISTE ENTRADA                   |
|     _______________                      |
|                                          |
|  "Todos que compartilham da ideia        |
|   Verme sao vermes."                     |
|                                          |
|  [paragrafo 1 - nao e grupo]            |
|  [paragrafo 2 - ideia difusa]           |
|  [paragrafo 3 - deslocamento horizontal] |
|  [paragrafo 4 - continua]               |
|                                          |
|     _______________                      |
|                                          |
|     O QUE SIGNIFICA SER VERME            |
|                                          |
|  [01] Aceitacao    [02] Rastejar         |
|  e Lucidez         (Resistencia)         |
|                                          |
|  [03] Rejeicao a   [04] Sobrevivencia    |
|  Positividade       e Multiplicacao      |
|                                          |
|        [05] O Pessimista                 |
|            Defensivo                     |
|                                          |
|  [gradiente base - from-background]      |
+------------------------------------------+
|  metro-station.webp (parallax bg)        |
+------------------------------------------+
```

### Layout dos Pilares

- Desktop: grid 2 colunas, ultimo item centralizado
- Tablet: grid 2 colunas
- Mobile: coluna unica
- Cada bloco: bg-card/30, backdrop-blur, border-border/30, hover com accent
- Numero grande (text-4xl, text-accent/30) no canto superior
- Titulo em text-accent, uppercase, tracking-widest
- Texto em font-mono, text-sm, white/80

---

### Hierarquia Final Atualizada

1. Hero
2. Quotes
3. Reflections
4. About
5. Mandamentos
6. Dossies
7. Hidra
8. Ecos
9. **Nao Existe Entrada** (NOVA)
10. Community

