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
Atualiza sitemap.xml com a nova URL
```

---

## O que entregar ao Claude no passo 2

Para ativar o protocolo, traga qualquer um dos seguintes:

- **PDF** do roteiro ou pesquisa (como o HUMAN_ASSET_DISPOSAL.pdf)
- **Texto bruto** colado diretamente no chat
- **Apresentação** exportada ou printada
- **Anotações** ou tópicos do vídeo, mesmo que incompletos

Diga apenas: **"Protocolo de Registro — [título provisório]"**

O Claude irá:
- Estruturar o conteúdo em blocos tipados (`paragrafo`, `citacao`, `destaque`, `topicos`)
- Criar versões PT e EN
- Gerar o `id`, `numero`, `slug`, `tags` e `data`
- Entregar o objeto pronto para colar no `caderno.ts`

---

## O que entregar ao Lovable no passo 3

Após o Claude processar, você recebe um bloco de código TypeScript. Passe ao Lovable com o seguinte prompt padrão:

```
Adicione o seguinte fragmento ao array `fragmentos` em `src/data/caderno.ts`,
mantendo a ordem crescente de ID. Após adicionar, inclua a nova URL
no `public/sitemap.xml` com lastmod de hoje e priority 0.7.

[COLAR O OBJETO AQUI]
```

---

## Estrutura de um fragmento

```typescript
{
  id: "002",                          // sequencial
  numero: "FRAGMENTO 002",
  titulo: { pt: "...", en: "..." },
  subtitulo: { pt: "...", en: "..." },
  descricao: { pt: "...", en: "..." }, // aparece na listagem e no SEO
  conteudo: {
    pt: [ ...blocos ],
    en: [ ...blocos ]
  },
  tags: ["tema1", "tema2"],
  data: "YYYY-MM-DD",
  slug: "titulo-em-kebab-case",
  videoUrl: "https://youtube.com/..."  // opcional
}
```

---

## Tipos de bloco disponíveis

| Tipo | Uso |
|---|---|
| `paragrafo` | Corpo de texto corrido |
| `citacao` | Frase de impacto, com destaque visual |
| `destaque` | Bloco em fundo escuro, para conclusões ou sínteses |
| `topicos` | Lista de itens, sem bullets visuais |
| `divisor` | Separador de seções |

---

## Registro atual

| # | Fragmento | Data | Slug |
|---|---|---|---|
| 001 | A Matemática do Descarte Humano | 2026-03-04 | matematica-do-descarte-humano |

---

*Documento de uso interno — O Verme Passeia*
