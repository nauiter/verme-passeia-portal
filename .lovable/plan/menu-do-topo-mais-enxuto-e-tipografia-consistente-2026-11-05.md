# Menu do topo mais enxuto e tipografia consistente

## 1. Menu do topo (hoje são 9 itens no computador)
Hoje: Início | Mandamentos | Dossiês | Vídeos | O nome | Caderno | Sistema Verme | PT | EN

Proposta, com 6 itens:
**Início | Caderno | Vídeos | Sistema Verme | PT | EN**
- "O nome" sai do topo, mas continua no rodapé e na página do autor.
- "Mandamentos" e "Dossiês" saem do topo porque só levam a trechos da própria home. Continuam acessíveis rolando a página.
- No celular continua como hoje: Início | Caderno | Sistema Verme | PT | EN.

## 2. Revisão de tipografia
Encontrei variações sem motivo. Por exemplo, os títulos principais das páginas vão de 2xl a 8xl e o espaçamento entre letras tem 10 variações diferentes. O padrão que vou aplicar:

| Elemento | Padrão |
|---|---|
| Título da página (H1) | maiúsculas, negrito, espaçamento 0.12em, de 4xl no celular a 7xl no computador |
| Títulos de seção (H2) | maiúsculas, negrito, espaçamento 0.15em, de 2xl a 4xl |
| Subtítulos (H3) | maiúsculas, negrito, espaçamento 0.15em, de lg a xl |
| Texto corrido | base no celular, lg no computador, com entrelinha folgada |
| Rótulos pequenos (data, categoria, menu) | xs, maiúsculas, espaçamento 0.2em |

- Troco tamanhos avulsos (10px, 11px, 0.8rem) pelo tamanho xs, com mínimo de 12px para leitura.
- Mantenho como estão os números gigantes decorativos (150px e 200px), por serem intencionais.
- As fontes não mudam.
- As cores não mudam e o contraste continua seguindo a regra do site.

## 3. Validação
Comparar a home, o Caderno, um fragmento, Vídeos, O nome, Por quê?, Segundo Turno, Autor e Doação em 390px e 1280px, sem textos estourando a tela.

## Detalhes técnicos
- Criar classes utilitárias em `src/index.css` (`.type-h1`, `.type-h2`, `.type-h3`, `.type-body`, `.type-label`) e aplicá-las nas páginas e seções, removendo as combinações soltas.
- Editar `TopNavigation.tsx` para remover os três links.
