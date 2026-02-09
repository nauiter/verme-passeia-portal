

## Analise de Consistencia + Remocao de Travessoes e Hifens Soltos

### Contradicao Encontrada: Ecos vs Nao Existe Entrada

| Secao | O que diz |
|-------|-----------|
| **Nao Existe Entrada** | "Nao oferece pertencimento como recompensa" / "Nao existem membros" |
| **Ecos** (depoimento 3) | "Nunca pensei que **encontraria pessoas** que entendem..." |
| **Ecos** (depoimento 6) | "**Entrei** por curiosidade. **Fiquei** porque **encontrei um lugar**..." |

Depoimentos 3 e 6 sugerem adesao e pertencimento, contradizendo o manifesto.

### Correcoes de Consistencia

| # | Texto atual | Texto proposto |
|---|-------------|----------------|
| Depoimento 3 | "Nunca pensei que encontraria pessoas que entendem o peso de existir. Voces me fizeram sentir menos sozinho na escuridao." | "Nunca pensei que existissem outros que entendem o peso de existir. Saber disso me fez sentir menos sozinho na escuridao." |
| Depoimento 6 | "Entrei por curiosidade. Fiquei porque finalmente encontrei um lugar onde nao preciso fingir estar bem." | "Cheguei por acaso. Reconheci algo que ja sentia. Aqui nao preciso fingir estar bem." |

---

### Remocao de Travessoes (—) e Hifens Soltos ( - )

Criterio: remover todo hifen ou travessao usado como separador de ideias. Manter apenas em palavras compostas (ex: "backdrop-blur").

| Arquivo | Linha | Atual | Proposto |
|---------|-------|-------|----------|
| **NaoExisteEntrada.tsx** | 10 | "ele e **—** frio, indiferente **—** e entender" | "ele e, frio, indiferente, e entender" |
| **NaoExisteEntrada.tsx** | 55 | alt="...brutalista **—** nao existe entrada" | alt="...brutalista, nao existe entrada" |
| **NaoExisteEntrada.tsx** | 62 | `{/* Part 1 — Manifesto */}` | `{/* Part 1: Manifesto */}` |
| **NaoExisteEntrada.tsx** | 110 | `{/* Part 2 — Pilares */}` | `{/* Part 2: Pilares */}` |
| **Ecos.tsx** | 25 | "ver o mundo **-** e que outros veem igual" | "ver o mundo, e que outros veem igual" |
| **Ecos.tsx** | 105 | `— {testimonial.author}` | `{testimonial.author}` (sem prefixo) |

---

### Consistencia Ideologica Geral (sem problemas)

| Secao | Mensagem central | Conflito? |
|-------|-----------------|-----------|
| Hero | Manifesto sobre isolamento e sobrevivencia silenciosa | Nao |
| Quotes | Beleza no invisivel, silencio, rastejo | Nao |
| Reflections | Solidao, lucidez, rastejo sem destino | Nao |
| About | Refugio de melancolia, procura sentido (nao luz) | Nao |
| Mandamentos | 10 leis sobre silencio, rastejo, escolha | Nao |
| Dossies | Analises sobre o concreto da existencia | Nao |
| Hidra | Multiplicacao, continuidade, "Seja Verme" | Nao |
| Ecos | Depoimentos (2 correcoes propostas acima) | **Sim, corrigido** |
| Nao Existe Entrada | Nao ha entrada, reconhecimento individual | Nao |
| Community | Acompanhe os rastros, parceria | Nao |

A repeticao tematica entre Reflections (Lucidez) e NaoExisteEntrada (Pilar 1) e intencional e funciona como eco entre secoes.

---

### Resumo

| Arquivo | Alteracoes |
|---------|------------|
| `src/components/Ecos.tsx` | Ajustar depoimentos 3 e 6 + remover hifen do depoimento 5 + remover travessao do autor |
| `src/components/NaoExisteEntrada.tsx` | Remover 2 travessoes no texto + 1 no alt + 2 em comentarios |

Total: 2 arquivos, 8 alteracoes pontuais.

