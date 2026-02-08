
## Transformar Manifestos em 10 Mandamentos

### Conceito

Renomear a secao de "Manifestos" para "Mandamentos" e expandir de 5 para 10 itens, criando uma referencia simbolica aos 10 Mandamentos biblicos. Isso adiciona uma camada de profundidade religiosa/existencial a obra.

---

### Arquivos a Modificar

| Arquivo | Alteracao |
|---------|-----------|
| `src/components/Manifestos.tsx` | Renomear componente, expandir para 10 mandamentos |
| `src/components/AnchorNavigation.tsx` | Atualizar label do menu |
| `src/pages/Index.tsx` | Atualizar aria-label e import |
| `src/components/SEO.tsx` | Atualizar schemas SEO com 10 mandamentos |
| `src/components/Dossies.tsx` | Atualizar referencia textual |
| `src/components/Ecos.tsx` | Atualizar referencia textual |

---

### Novos 10 Mandamentos Propostos

Mantendo os 5 originais e adicionando 5 novos no mesmo estilo filosofico-existencial:

| # | Mandamento |
|---|------------|
| 01 | Nao ha grandeza no espetaculo. Ha apenas verdade no silencio. |
| 02 | O concreto nao mente. Ele envelhece, racha, desmorona e ainda assim permanece. |
| 03 | Rastejamos nao por fraqueza, mas por escolha. O chao conhece mais segredos que o ceu. |
| 04 | A beleza nao precisa ser vista para existir. Ela sobrevive melhor assim. |
| 05 | O Verme nao busca redencao. Ele aceita o peso de existir sem proposito. |
| 06 | Nao ha pressa no rastejar. O destino chega para quem espera e para quem corre. |
| 07 | A solidao nao e ausencia. E a presenca mais honesta que existe. |
| 08 | Nao confie na luz que ilumina demais. O que brilha, cega. |
| 09 | O silencio nao e vazio. E o unico lugar onde a verdade respira. |
| 10 | Ser Verme nao e destino. E escolha. E a unica liberdade que resta. |

*Nota: Voce pode ajustar ou fornecer seus proprios 5 mandamentos adicionais.*

---

### Detalhes Tecnicos

#### 1. Renomear Componente (src/components/Manifestos.tsx)

**Alteracoes:**
- Renomear variavel `manifestos` para `mandamentos`
- Atualizar titulo h2 de "Manifestos" para "Mandamentos"
- Atualizar aria-label para "Os 10 Mandamentos do Verme"
- Expandir array de 5 para 10 itens
- Atualizar texto do footer para referenciar mandamentos
- Manter classe CSS `.manifesto-text` ou renomear para `.mandamento-text`

**Impacto visual:**
- A secao ficara mais longa verticalmente (dobro de itens)
- O delay de animacao sera ajustado para nao demorar demais (10 * 150ms = 1.5s total)

#### 2. Atualizar Navegacao (src/components/AnchorNavigation.tsx)

```text
Antes:  { id: 'manifestos', label: 'Manifestos' }
Depois: { id: 'manifestos', label: 'Mandamentos' }
```

*Nota: O id permanece `manifestos` para evitar quebrar links existentes*

#### 3. Atualizar Index (src/pages/Index.tsx)

```text
Antes:  aria-label="Manifestos"
Depois: aria-label="Os 10 Mandamentos"
```

#### 4. Atualizar SEO (src/components/SEO.tsx)

**Alteracoes no schema ItemList:**
- Renomear de "Os 5 Manifestos" para "Os 10 Mandamentos do Verme"
- Expandir array para 10 itens
- Atualizar `name` de cada item para "Mandamento X"

**Alteracoes no Speakable:**
- Atualizar cssSelector de `.manifesto-text` para `.mandamento-text` (se renomear)

**Outras referencias:**
- articleSection: "Mandamentos"
- Manter referencias genericas a "manifesto poetico-existencial" pois descrevem a obra, nao a secao

#### 5. Atualizar Referencias Textuais

**src/components/Dossies.tsx (linha 189):**
```text
Antes:  "Documentos que se aprofundam onde os manifestos apenas tocam"
Depois: "Documentos que se aprofundam onde os mandamentos apenas tocam"
```

**src/components/Ecos.tsx:**
- Manter a citacao original pois e um depoimento de usuario
- Nao alterar para preservar autenticidade

---

### Consideracoes de SEO

- O sitemap nao precisa de alteracao (nao lista secoes internas)
- O schema ItemList sera atualizado automaticamente
- A mudanca de "manifestos" para "mandamentos" pode impactar rankings existentes
- Recomendo manter alguns termos "manifesto" nas keywords para transicao gradual

---

### Resumo de Impacto

| Aspecto | Antes | Depois |
|---------|-------|--------|
| Numero de itens | 5 | 10 |
| Titulo da secao | Manifestos | Mandamentos |
| Referencia biblica | Nenhuma | 10 Mandamentos |
| Tempo animacao total | ~750ms | ~1.5s |
| Altura da secao | ~1 tela | ~2 telas |

---

### Proximos Passos

Apos aprovacao, irei:
1. Atualizar o componente principal com os 10 mandamentos
2. Sincronizar todas as referencias no projeto
3. Atualizar schemas SEO para refletir a mudanca
