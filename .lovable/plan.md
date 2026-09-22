# Plano: página dedicada "Por quê?"

## Objetivo

Criar uma página própria para o projeto "Por quê?", com uma chamada na home page levando para ela. A página nasce como peça editorial do O Verme Passeia e fica pronta para receber a URL do vídeo quando ele for publicado.

## Leitura dos materiais enviados

1. O roteiro traz a espinha narrativa: medo manufaturado, falácias lógicas, oito blocos de confronto e um veredito final do Verme.
2. O relatório traz a base empírica: Nixon Shock, divórcios, família nuclear, automação, alfabetização, natalidade, etarismo, solidão e teoria da gestão do terror.
3. O infográfico traz a estrutura visual de dados, mas será adaptado ao design brutalista escuro do projeto. Não vou copiar a estética clara, a fonte Inter, CDN externo ou o visual indigo do arquivo enviado.

## Página dedicada

1. Criar a rota `/por-que` com título principal "Por quê?".
2. Usar uma abertura curiosa e seca, sem linguagem de venda: medo, fato, falácia e quem lucra com a ansiedade.
3. Incluir um espaço de vídeo em estado "em breve", sem iframe e sem URL inventada.
4. Organizar o corpo em blocos editoriais curtos:
   1. Dinheiro que não existe.
   2. Amor e chances reais.
   3. Família que você acha que existiu sempre.
   4. A máquina que ia acabar com seu emprego.
   5. Analfabetismo e acesso à informação.
   6. Escassez e natalidade.
   7. O caso real: etarismo no trabalho.
   8. Quem lucra com sua solidão.
   9. Veredito do Verme.
5. Fechar com uma síntese fiel ao roteiro: o problema não é todo medo, é olhar para o medo errado.

## Dados e fidelidade

1. Usar os números fortes do relatório apenas onde eles sustentam a tese.
2. Manter ressalvas quando o próprio relatório diz que um dado exato não foi localizado.
3. Ajustar trechos do roteiro que soam como marcação de gravação, instrução de edição ou frase provisória.
4. Remover do texto final marcações como "ILUSTRAR", aquecimento vocal, CTA de like, instruções de CapCut e notas de produção.
5. Preservar o tom do Verme: simples, direto, desconfortável, sem consolo e sem marketing.

## Seção na home page

1. Adicionar uma nova seção de chamada para "Por quê?" na home.
2. Posicionar como um convite editorial, não como anúncio.
3. Usar card ou faixa no mesmo sistema visual da página, com botão interno para `/por-que`.
4. Não mexer na ordem central já consolidada da home além de inserir essa chamada onde fizer mais sentido editorialmente.

## SEO, GEO e buscadores

1. Criar metadados próprios para `/por-que`: title, description, canonical e tags sociais via SEO existente.
2. Adicionar JSON LD de Article para a página, aproveitando o sistema atual de schemas de publicações.
3. Atualizar `sitemap.xml` com a nova URL em `https://overmepasseia.com.br/por-que`.
4. Atualizar `llms.txt` para que assistentes de IA reconheçam a nova página como dossiê audiovisual e editorial.
5. Manter `og:image` atual até existir uma imagem social específica aprovada.

## Visual e interação

1. Construir os dados em módulos nativos do projeto, sem Chart.js por CDN.
2. Usar componentes leves com HTML, CSS e, se necessário, Recharts já disponível no projeto.
3. Priorizar leitura em celular: blocos curtos, dados escaneáveis, navegação interna simples e sem excesso de animação.
4. Respeitar `prefers-reduced-motion`.
5. Usar somente imagens `.webp` se uma capa nova for necessária.

## Detalhes técnicos

1. Criar uma página React dedicada e registrar a rota em `App.tsx`.
2. Criar dados estruturados para os blocos do projeto, evitando texto duplicado dentro do componente.
3. Adicionar traduções PT e EN quando a interface exigir, mantendo PT como fonte principal.
4. Integrar a chamada na home em componente isolado para não afetar as seções existentes.
5. Evitar dependências novas.
6. Verificar desktop e mobile após implementar.

## Não entra nesta etapa

1. Não publicar vídeo embutido antes da URL real.
2. Não alterar Sistema Verme, Caderno, comunidade, doação ou redes sociais.
3. Não reabrir venda de cursos.
4. Não transformar o infográfico enviado em página isolada com visual próprio fora do design do site.
5. Não inventar fontes, links ou estatísticas além do material enviado.

## Validação antes de finalizar

1. Conferir navegação da home para `/por-que`.
2. Conferir retorno e rolagem no mobile e desktop.
3. Conferir SEO da página dedicada, sitemap e `llms.txt`.
4. Conferir que não há erro de renderização.
5. Avisar que a URL do vídeo pode ser adicionada depois sem refazer a página.
