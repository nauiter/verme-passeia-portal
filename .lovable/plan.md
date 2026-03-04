

# Revisão de Copy OVP — PT + EN

Substituições diretas de strings, sem alterar estrutura ou lógica.

---

## 1. `src/i18n/translations.ts`

### PT (7 chaves)
| Chave | Novo valor |
|---|---|
| `hero.description` | "Para quem já sentiu o peso de existir sem conseguir explicar. Para quem rasteja quando o mundo exige que se voe." |
| `reflections.1.text` | "Ver o mundo frio e indiferente não parte o coração. O que parte é perceber que você sempre soube disso, e mesmo assim tentou acreditar no contrário." |
| `reflections.2.text` | "Avançar sem destino não é derrota. É a única forma honesta de se mover quando todas as direções prometem o mesmo nada." |
| `about.p2` | "Aqui não se oferece resposta. Se oferece companhia no peso. Um lugar onde a melancolia não precisa se justificar." |
| `hidra.p4` | "Seja Verme. Como sempre foi." |
| `community.cta` | "Rasteje junto. Do seu jeito." |
| `donation.title` | "Se o Verme chegou até você, talvez valha a pena que ele chegue a outros." |
| `donation.subtitle` | "Não é força. É só continuar." |

### EN (7 chaves)
| Chave | Novo valor |
|---|---|
| `hero.description` | "For those who have felt the weight of being alive without being able to explain why. For those who crawl when the world demands flight." |
| `reflections.1.text` | "Seeing the world cold and indifferent doesn't break you. What breaks you is realizing you always knew — and still tried to believe otherwise." |
| `reflections.2.text` | "Moving without destination is not defeat. It is the only honest way to move when every direction promises the same nothing." |
| `about.p2` | "No answers are offered here. Only company in the weight. A place where melancholy doesn't need to justify itself." |
| `hidra.p4` | "Be a Worm. Like you always were." |
| `community.cta` | "Crawl with us. At your own pace." |
| `donation.title` | "If the Worm found its way to you, maybe it's worth letting it find others." |
| `donation.subtitle` | "Not strength. Just continuing." |

---

## 2. `src/components/SEO.tsx`

### Organization description
- **PT**: "Nascido do peso de existir sem explicação. O Verme Passeia não oferece respostas — oferece companhia na escuridão."
- **EN**: "A work born from the weight of existing without explanation. The Walking Worm doesn't offer answers — it offers company in the dark."

### FAQ Answer — "O que é O Verme Passeia?" / "What is The Walking Worm?"
- **PT**: "O Verme Passeia é uma obra de Nauiter Master para quem já sentiu o peso de existir sem conseguir nomear. Ele não explica. Ele acompanha."
- **EN**: "The Walking Worm is a work created by Nauiter Master for those who have felt the weight of existing without being able to name it. It does not explain. It accompanies."

---

## O que NÃO muda
- Nenhuma chave, estrutura, lógica ou componente é alterado
- Apenas valores de string são substituídos

