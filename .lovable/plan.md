# Autoria "Nauiter Master": páginas de Autor e Comunidade

## O que já existe (não muda)
- Os cadernos já mostram "por Nauiter Master · data", têm títulos "Título | Nauiter Master", e os cards mostram o seu nome.
- A home, o Caderno, as Publicações, o Sistema Verme e as páginas de tag já têm título, descrição e endereço oficial (canônico) próprios.
- O robots.txt e o mapa do site já existem e estão ligados entre si: 41 endereços, incluindo a home, todos os cadernos, as tags, /por-que e /doacao.

## O que falta e será feito
1. **Nova página /autor (Nauiter Master)**
   - Título da página "Nauiter Master" e título da aba "Nauiter Master | Autor de O Verme Passeia".
   - Uma bio curta usando apenas os dados que já temos (autor da obra, site oficial, LinkedIn). Não vou inventar nenhum fato biográfico. Se você quiser uma bio mais completa, me mande o texto.
   - Lista de todos os cadernos, com link para cada um.
   - Dados para o Google declarando quem é o autor (perfil, nome, site oficial e perfis nas redes).
2. **Nova página /comunidade**
   - Mostra os mesmos cards de redes sociais da seção Comunidade da home, reaproveitados sem mudar o visual.
   - Título, descrição e endereço oficial próprios, com crédito a Nauiter Master.
3. **Links para o Google encontrar essas páginas**
   - Nos cadernos, o nome "Nauiter Master" na assinatura passa a levar para /autor. O seu site oficial continua com link na página do autor.
   - No rodapé, entram os links "Autor" e "Comunidade".
4. **Mapa do site e robots**
   - /autor e /comunidade entram no mapa do site. O robots.txt continua igual: tudo liberado, com o mapa já indicado.
   - O resumo para IAs também passa a citar as duas páginas.

## Detalhes técnicos
- Novos arquivos `src/pages/Autor.tsx` e `src/pages/Comunidade.tsx`. As rotas entram em `App.tsx` antes do catch-all.
- `Comunidade.tsx` reaproveita `<Community />`. A seção da home continua com `id` intacto.
- O schema `ProfilePage` + `Person` (`sameAs: AUTHOR_PROFILES`) vai em `src/lib/seo/schemas.ts`. A página da comunidade recebe `CollectionPage` com `author`.
- A assinatura em `CadernoFragmento.tsx` passa a usar `<Link to="/autor" rel="author">`.
- Traduções PT/EN em `translations.ts` e links em `FooterNauiterMaster.tsx`.
- `public/sitemap.xml` ganha 2 `<url>`, sem `lastmod` inventado. `public/llms.txt` também é atualizado.
- O texto visível não terá travessões, e o visual segue o design system atual.
