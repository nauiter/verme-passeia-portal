# Revisão de SEO, GEO, robots e tags

O exame automático das bases (páginas acessíveis, robots, sitemap, ícone, prévia social) passou em tudo. O que sobra são ajustes finos, quase todos concentrados no cabeçalho fixo do site e em detalhes de leitura para IA.

## O que está errado hoje

1. **Descrição fixa do site está em inglês e foi gerada automaticamente.** O texto atual começa com um traço solto e diz "artistic landing page... now featuring social media integration". É essa frase que aparece para robôs de rede social e como reserva nos buscadores, no lugar da descrição correta em português.
2. **Duas imagens carregadas com prioridade máxima na abertura.** Uma delas é a imagem de compartilhamento, que ninguém vê na tela; ela disputa banda com a imagem principal e atrasa o primeiro carregamento.
3. **Tags antigas e sem uso.** Lista longa de palavras-chave (ignorada pelo Google desde 2009) mais marcações obsoletas de idioma e classificação, repetidas no cabeçalho fixo e em cada página.
4. **Versão em inglês se declara como português.** Quando o visitante troca para EN, a página continua se anunciando aos buscadores como pt-BR.

## O que será feito

- Reescrever título, descrição e tags sociais do cabeçalho fixo em português, com a frase real da obra, servindo de reserva coerente para todas as páginas.
- Remover o carregamento prioritário da imagem de compartilhamento e manter só a imagem visível de abertura.
- Limpar as palavras-chave e as marcações obsoletas do cabeçalho fixo e do componente de metadados.
- Corrigir o idioma anunciado quando a página está em inglês, incluindo o par de alternativas de idioma.
- Revisar o mapa do site: as 39 páginas listadas conferem com as rotas reais; ajustar as datas de última alteração que não correspondem a mudanças reais de conteúdo.
- Reforçar a leitura por IA: manter o arquivo de resumo atualizado com os quatro cadernos novos, incluir a lista de perfis sociais e a autoria no marcador estruturado do site.

## Detalhes técnicos

- `index.html`: substituir `<meta name="description">`, `og:description`, `twitter:description` e o par de títulos duplicados por texto PT; remover `<meta name="keywords">` e o `<link rel="preload" as="image" href="/og-image.jpg">`.
- `src/components/SEO.tsx`: remover `keywords`, `language`, `rating`; trocar `hrefLang="pt-BR"` fixo por `pt-BR`/`en` conforme o idioma ativo, mantendo `x-default`; manter canônica auto-referente por rota.
- `src/lib/seo/schemas.ts`: adicionar `sameAs` com `SOCIAL_PROFILES` e `author` no schema de site/organização, se ainda não houver.
- `public/sitemap.xml`: revisar `<lastmod>` conforme as datas reais de publicação dos fragmentos.
- Nenhuma alteração em conteúdo visível, rotas, estilos ou funcionalidades.

Depois das mudanças, o efeito no endereço público só aparece na próxima publicação.
