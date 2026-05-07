# PROTOCOLO DE REGISTRO
## Caderno do Verme — Fluxo Operacional

---

## O que é

O Protocolo de Registro é o fluxo que transforma conteúdo bruto de vídeos e pesquisas em fragmentos permanentes do Caderno do Verme. Cada vídeo publicado pode gerar um ou mais fragmentos indexáveis no portal.

---

## Quando ativar

- Ao concluir o roteiro ou pesquisa de um novo vídeo
- Ao produzir um material filosófico ou analítico que mereça registro permanente
- Ao querer depositar referências, dossiês ou reflexões avulsas no arquivo

---

## O fluxo em 3 passos

```
[1] CONTEÚDO BRUTO
PDF, roteiro, texto, apresentação ou anotações do vídeo

        ↓

[2] PROCESSAMENTO — Claude
Estrutura o conteúdo no formato FragmentoBloco[]
com versões PT e EN, metadados e slug

        ↓

[3] PUBLICAÇÃO — Lovable
Adiciona o fragmento ao array em src/data/caderno.ts
Atualiza sitemap.xml com a nova URL e URLs de tags novas
```

---

## Como ativar no Claude

Traga qualquer um dos seguintes:

- **PDF** do roteiro ou pesquisa
- **Texto bruto** colado diretamente no chat
- **Apresentação** exportada ou printada
- **Anotações** ou tópicos do vídeo, mesmo que incompletos

Diga apenas: **"Protocolo de Registro — [título provisório]"**

O Claude irá:
- Estruturar o conteúdo em blocos tipados (`paragrafo`, `citacao`, `destaque`, `topicos`)
- Criar versões PT e EN
- Gerar o `id`, `numero`, `slug`, `tags`, `data` e `lastmod`
- Entregar o objeto pronto para colar no `caderno.ts`

---

## O que entregar ao Lovable no passo 3

Após o Claude processar, você recebe um bloco de código TypeScript. Passe ao Lovable com o seguinte prompt padrão:

```
Adicione o seguinte fragmento ao array `fragmentos` em `src/data/caderno.ts`,
mantendo a ordem crescente de ID. Após adicionar, inclua a nova URL
no `public/sitemap.xml` com lastmod de hoje e priority 0.8.
Se houver tags novas (que ainda não existem no sitemap), inclua também
as URLs /caderno/tag/[tag] com priority 0.6.

[COLAR O OBJETO AQUI]
```

---

## Estrutura completa de um fragmento

O template completo está em `docs/FRAGMENTO_TEMPLATE.ts`.

Resumo dos campos obrigatórios:

```typescript
{
  id: "002",                           // sequencial, 3 dígitos
  numero: "FRAGMENTO 002",             // igual ao id, formato fixo
  titulo: { pt: "...", en: "..." },
  subtitulo: { pt: "...", en: "..." },
  descricao: { pt: "...", en: "..." }, // máx 160 chars — aparece no SEO
  conteudo: {
    pt: [ ...blocos ],
    en: [ ...blocos ]
  },
  tags: ["tema1", "tema2"],            // 4–6 tags, minúsculas, sem acentos
  data: "YYYY-MM-DD",                  // publicação — imutável
  lastmod: "YYYY-MM-DD",               // última edição — atualizar ao editar
  slug: "titulo-em-kebab-case",        // URL — imutável após publicar
  videoUrl: "https://youtu.be/..."     // opcional
}
```

---

## Tipos de bloco disponíveis

| Tipo | Uso |
|---|---|
| `paragrafo` | Corpo de texto corrido |
| `citacao` | Frase de impacto, com destaque visual. Campo `autor` opcional. |
| `destaque` | Bloco em fundo escuro, para teses ou sínteses |
| `topicos` | Lista de itens (campo `itens: string[]`) |
| `divisor` | Separador de seções |

Estrutura recomendada de blocos:

```
citacao → paragrafo → destaque → paragrafo(s) → citacao
→ topicos → paragrafo(s) → destaque → citacao → paragrafo (final)
```

---

## Checklist de publicação

Antes de commitar um fragmento novo:

```
[ ] id sequencial (último id em caderno.ts + 1)
[ ] slug único, sem acentos, sem espaços
[ ] descricao.pt com máx 160 chars
[ ] 4–6 tags, todas em minúsculas sem acento
[ ] data preenchida (YYYY-MM-DD)
[ ] lastmod = data (será atualizado em edições futuras)
[ ] versões PT e EN com mesma quantidade de blocos
[ ] último bloco PT = "Seja Verme." | último bloco EN = "Be a Worm."
[ ] URL do fragmento adicionada ao sitemap.xml (priority 0.8)
[ ] URLs de tags novas adicionadas ao sitemap.xml (priority 0.6)
```

---

## Quando editar um fragmento existente

Se o conteúdo de um fragmento for alterado após publicação:

1. Atualizar o campo `lastmod` para a data da edição
2. Atualizar o `<lastmod>` correspondente no `sitemap.xml`

Não alterar `data`, `slug` ou `id`.

---

## Registro de fragmentos publicados

| # | Fragmento | Publicação | Última edição | Slug |
|---|---|---|---|---|
| 001 | A Matemática do Descarte Humano | 2026-03-04 | 2026-03-04 | matematica-do-descarte-humano |
| 002 | O Que É o Bem? | 2026-05-07 | 2026-05-07 | o-que-e-o-bem |

---

## Rotas geradas automaticamente

Cada fragmento publicado gera:

- `/caderno/[slug]` — página do fragmento
- `/caderno/tag/[tag]` — página por tag (para cada tag do fragmento)

As tags são clicáveis na página do fragmento e levam para a listagem filtrada.

---

*Documento de uso interno — O Verme Passeia*
*Última atualização: 2026-05-07*
