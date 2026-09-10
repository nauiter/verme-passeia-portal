# Subir 4 novos fragmentos no Caderno do Verme

Os quatro textos enviados são roteiros de vídeo (com marcações de câmera, B-roll, tempos e blocos). Eles serão convertidos em fragmentos de leitura, no mesmo formato dos dois já publicados (001 e 002), com versões PT e EN completas.

## Títulos ajustados

| # | Arquivo | Título (PT) | Subtítulo (PT) | Slug |
|---|---|---|---|---|
| 003 | americanos | 1971: O Ano em que o Dinheiro Deixou de Existir | Camp David, o fim do padrão-ouro e a origem do teu desgaste | `1971-o-ano-em-que-o-dinheiro-deixou-de-existir` |
| 004 | O Brasil Nunca Quis Te Educar | O Brasil Nunca Quis Te Educar | Da Prússia de Frederico ao ENEM, dois séculos de obediência em série | `o-brasil-nunca-quis-te-educar` |
| 005 | 6 de Cada 10 | Seis de Cada Dez Não Sabem Ler | Analfabetismo funcional como ferramenta silenciosa de controle | `seis-de-cada-dez-nao-sabem-ler` |
| 006 | Sistema Odeia Sonhadores | Não Te Odeiam Por Ser Diferente | Te odeiam porque você prova que talento existe | `nao-te-odeiam-por-ser-diferente` |

Motivo do ajuste no 003: o título original traz palavrão e ficaria exposto em busca, redes e leitores de IA. O conteúdo mantém o tom cru do texto, o título fica editorial.

Títulos em inglês equivalentes serão criados para os quatro.

## Tratamento do conteúdo

- Remover marcações de produção: enquadramento, B-roll, gráficos, ilustrações, trilha, tempos, "pausar", "ATO I/II/III", "BLOCO 1".
- Manter integralmente as ideias, dados, nomes, datas e números de cada texto.
- Converter para os blocos existentes do Caderno: `paragrafo`, `citacao`, `destaque`, `topicos`, `divisor`.
  - Frases de impacto isoladas viram `citacao` ou `destaque`.
  - Listas (grupos do INAF, planos econômicos, sintomas) viram `topicos`.
- Fechar cada fragmento com "Seja Verme." como nos existentes.
- Sem travessões longos e sem hifens soltos, seguindo a política editorial do projeto.
- Tradução EN completa e fiel para os quatro.

## Tags e datas

- 003: `capitalismo`, `dinheiro`, `historia`, `inflacao`, `geopolitica`, `brasil`
- 004: `educacao`, `obediencia`, `historia`, `brasil`, `controle`
- 005: `educacao`, `analfabetismo`, `brasil`, `controle`, `desigualdade`
- 006: `talento`, `nivelamento`, `ressentimento`, `liberdade`, `cultura`

Data de publicação: a data de hoje para os quatro, com numeração 003 a 006 na ordem da tabela.

## Detalhes técnicos

- `src/data/caderno.ts`: adicionar os quatro objetos `Fragmento` ao array `fragmentos`, seguindo exatamente a interface atual (id, numero, titulo, subtitulo, descricao, conteudo pt/en, tags, data, slug). Sem `videoUrl` por enquanto.
- `KNOWN_MENTIONS`: incluir Nikola Tesla, Richard Nixon, Charles de Gaulle, Paul Volcker, Frederico II e Horace Mann para enriquecer o JSON-LD.
- `public/sitemap.xml`: adicionar as 4 URLs de fragmento e as URLs das novas tags.
- `public/llms.txt`: adicionar os quatro na lista de exemplos do Caderno.
- Nenhuma outra seção, rota ou componente é alterado. As páginas `/caderno`, `/caderno/:slug` e `/caderno/tag/:tag` já renderizam automaticamente.

## Observação

Se você tiver links de vídeo no YouTube para algum destes quatro, me envie depois e eu adiciono o campo de vídeo, como já existe em "O Que É o Bem".
