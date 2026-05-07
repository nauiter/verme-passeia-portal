/**
 * TEMPLATE DE FRAGMENTO — Caderno do Verme
 * ─────────────────────────────────────────
 * Copie este objeto, preencha os campos e adicione ao array
 * `fragmentos` em src/data/caderno.ts.
 *
 * Não altere a estrutura de tipos. Só adicione blocos novos ao conteúdo.
 * Para publicar, siga o PROTOCOLO_DE_REGISTRO.md.
 */

import type { Fragmento } from "../src/data/caderno";

export const FRAGMENTO_TEMPLATE: Fragmento = {

  // ── METADADOS ────────────────────────────────────────────────────────────

  id: "000",
  // Sequencial, 3 dígitos. Próximo: checar o último id em caderno.ts e incrementar.

  numero: "FRAGMENTO 000",
  // Igual ao id. Formato fixo — não alterar.

  data: "YYYY-MM-DD",
  // Data de publicação. Imutável após publicar.

  lastmod: "YYYY-MM-DD",
  // Data da última edição de conteúdo. Atualizar sempre que o texto mudar.
  // Inicialmente igual a `data`. Omitir não gera erro — cai para `data`.

  slug: "titulo-do-fragmento-em-kebab-case",
  // URL do fragmento: overmepasseia.com.br/caderno/[slug]
  // Regras: apenas letras minúsculas, números e hífens. Sem acentos.
  // Imutável após publicar (quebra links existentes se mudar).

  videoUrl: "https://youtu.be/XXXXXXXXXXX",
  // Opcional. URL do vídeo relacionado no YouTube.
  // Remover o campo (não deixar vazio) se não houver vídeo.

  // ── TEXTOS PÚBLICOS ───────────────────────────────────────────────────────

  titulo: {
    pt: "Título em português",
    // Aparece no H1 da página, no card da listagem e no <title> SEO.
    // Tom OVP: inversão, confissão, tensão. Máx ~60 chars para SEO.
    en: "Title in English",
  },

  subtitulo: {
    pt: "Subtítulo ou linha temática em português",
    // Aparece abaixo do H1. Contextualiza o tema sem revelar a conclusão.
    en: "Subtitle or thematic line in English",
  },

  descricao: {
    pt: "Parágrafo curto de 1-2 frases que resume o fragmento.",
    // Aparece no card da listagem e na meta description do SEO.
    // Máx 160 chars para não ser cortado nos resultados de busca.
    en: "Short 1-2 sentence paragraph summarizing the fragment.",
  },

  // ── TAXONOMIA ─────────────────────────────────────────────────────────────

  tags: ["tema-central", "filosofo-ou-conceito", "area-tematica"],
  // 4 a 6 tags. Minúsculas, sem acentos, sem espaços (usar hífen se necessário).
  // Cada tag gera uma rota navegável: /caderno/tag/[tag]
  // Adicionar a URL de cada tag nova ao sitemap.xml.
  // Preferir termos com volume de busca: alienacao, capitalismo, existencialismo,
  // niilismo, biopolitica, trabalho, consumismo, filosofia, sociedade, poder.

  // ── CONTEÚDO ──────────────────────────────────────────────────────────────
  //
  // Estrutura recomendada de blocos (ordem sugerida, não obrigatória):
  //
  //   1. citacao      — frase de abertura que ancora o tom
  //   2. paragrafo    — contextualização do problema (o "gancho")
  //   3. destaque     — tese central do fragmento (1 frase forte)
  //   4. paragrafo+   — desenvolvimento analítico
  //   5. citacao      — citação de autor ou conceito-chave
  //   6. topicos      — lista de conceitos, fases ou estruturas
  //   7. paragrafo+   — aprofundamento
  //   8. destaque     — síntese ou virada de perspectiva
  //   9. citacao      — fechamento contemplativo
  //  10. topicos      — consequências ou perguntas abertas (opcional)
  //  11. paragrafo    — última linha — o Verme não conclui, ele encerra
  //
  // Média do fragmento 001: ~19 parágrafos, 8 citações, 4 destaques, 6 tópicos.
  // Fragmentos mais curtos são válidos — mínimo recomendado: 6-8 blocos.

  conteudo: {
    pt: [
      {
        tipo: "citacao",
        texto: "Frase de abertura em português. Deve carregar o peso do tema inteiro.",
        // autor: "Nome Sobrenome", // opcional — omitir se for do próprio Verme
      },
      {
        tipo: "paragrafo",
        texto:
          "Parágrafo de contextualização. Apresenta o fenômeno sem julgamento. " +
          "Tom: observacional, lúcido, sem autoajuda.",
      },
      {
        tipo: "destaque",
        texto: "Tese central do fragmento. Uma frase. Pesada. Sem rodeios.",
      },
      {
        tipo: "paragrafo",
        texto: "Desenvolvimento. Pode haver múltiplos parágrafos aqui.",
      },
      {
        tipo: "citacao",
        texto: "Citação de filósofo ou conceito que ancora o argumento.",
        autor: "Nome do Autor",
      },
      {
        tipo: "topicos",
        itens: [
          "Conceito A: descrição breve do que significa e como opera.",
          "Conceito B: descrição breve.",
          "Conceito C: descrição breve.",
        ],
      },
      {
        tipo: "paragrafo",
        texto: "Aprofundamento analítico. Conecta os conceitos ao fenômeno central.",
      },
      {
        tipo: "destaque",
        texto: "Síntese ou virada. O que o Verme observa nesse ponto.",
      },
      {
        tipo: "citacao",
        texto: "Fechamento contemplativo. Não resolve, apenas nomeia.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Última linha. O Verme não conclui. Ele apenas para de observar por aqui.",
      },
      {
        tipo: "paragrafo",
        texto: "Seja Verme.",
        // CTA fixo. Sempre o último bloco de todo fragmento. Nunca remover ou alterar.
      },
    ],

    en: [
      {
        tipo: "citacao",
        texto: "Opening quote in English. Must carry the full weight of the theme.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Context paragraph. Introduces the phenomenon without judgment. " +
          "Tone: observational, lucid, no self-help.",
      },
      {
        tipo: "destaque",
        texto: "Central thesis of the fragment. One sentence. Heavy. No hedging.",
      },
      {
        tipo: "paragrafo",
        texto: "Development. Multiple paragraphs may follow.",
      },
      {
        tipo: "citacao",
        texto: "Quote from a philosopher or concept anchoring the argument.",
        autor: "Author Name",
      },
      {
        tipo: "topicos",
        itens: [
          "Concept A: brief description of what it means and how it operates.",
          "Concept B: brief description.",
          "Concept C: brief description.",
        ],
      },
      {
        tipo: "paragrafo",
        texto: "Analytical deepening. Connects concepts to the central phenomenon.",
      },
      {
        tipo: "destaque",
        texto: "Synthesis or turning point. What the Worm observes at this stage.",
      },
      {
        tipo: "citacao",
        texto: "Contemplative closing. Doesn't resolve. Just names.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Final line. The Worm does not conclude. It simply stops observing here.",
      },
      {
        tipo: "paragrafo",
        texto: "Be a Worm.",
        // Fixed CTA. Always the last block of every fragment. Never remove or change.
      },
    ],
  },
};

/**
 * CHECKLIST DE PUBLICAÇÃO
 * ───────────────────────
 * Antes de commitar o fragmento, verificar:
 *
 * [ ] id sequencial (último id + 1)
 * [ ] slug único, sem acentos, sem espaços
 * [ ] descricao.pt com máx 160 chars
 * [ ] 4–6 tags, todas em minúsculas sem acento
 * [ ] data preenchida (YYYY-MM-DD)
 * [ ] lastmod = data (será atualizado em edições futuras)
 * [ ] versões PT e EN com mesma quantidade de blocos
 * [ ] último bloco PT = "Seja Verme." | último bloco EN = "Be a Worm."
 * [ ] URL do fragmento adicionada ao sitemap.xml (priority 0.8)
 * [ ] URLs de tags novas adicionadas ao sitemap.xml (priority 0.6)
 */
