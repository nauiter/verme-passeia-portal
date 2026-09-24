# Nome "Nauiter Master" em pontos que ajudam na busca

Hoje o nome aparece quase só no rodapé e nos dados escondidos para os buscadores. Nos cadernos, na home e nos títulos das páginas, ele não aparece como texto visível. O Google dá mais peso a nomes que aparecem no título da aba, na descrição e como assinatura visível.

## O que será feito

1. **Cadernos (principal)**
   - Assinatura visível em cada fragmento, logo abaixo do título: "por Nauiter Master · data", com link para o site oficial.
   - Títulos das abas dos fragmentos no formato "Título do fragmento | Nauiter Master".
   - Descrição do Caderno cita o autor: "Registros filosóficos de Nauiter Master no arquivo de O Verme Passeia."
   - Os cards da lista do Caderno mostram a assinatura curta ao lado da data.
2. **Home**
   - Título da aba: "O Verme Passeia, de Nauiter Master: Manifesto Poético-Existencial".
   - Linha discreta de autoria no topo, abaixo do subtítulo: "uma obra de Nauiter Master".
3. **Por quê? e Publicações**: título da aba termina com "| Nauiter Master".
4. **Cabeçalho reserva do site** (lido por redes sociais e robôs sem JavaScript): título e descrição incluem o nome do autor.
5. **Dados para buscadores**: cada fragmento passa a declarar o autor com site e perfis completos (hoje só leva o nome); resumo para IAs ganha uma linha "Autor de todos os cadernos: Nauiter Master".

## Por que O Verme Passeia não aparece no Google

Isso não se resolve só com texto. Três passos fora do código contam mais:
- **Publicar** depois destas mudanças.
- **Confirmar a verificação no Google Search Console** (o código já está no site) e enviar o mapa do site `https://overmepasseia.com.br/sitemap.xml`.
- **Link do seu site nauitermaster.com para overmepasseia.com.br** (e do LinkedIn). Hoje o Google conhece você pelo nauitermaster.com; um link de lá mostra que os dois são do mesmo autor e acelera a indexação.

Depois de publicar, posso consultar o Search Console para ver o estado real da indexação.

## Detalhes técnicos

- `src/pages/CadernoFragmento.tsx`: byline com `AUTHOR_NAME`/`AUTHOR_URL` (`rel="author"`), título SEO com sufixo.
- `src/components/caderno/FragmentoCard.tsx`, `src/pages/Caderno.tsx`, `CadernoTag.tsx`: assinatura e descrições.
- `src/components/SEO.tsx`: `defaultTitle` PT/EN com autor; `src/components/Hero.tsx` + `translations.ts`: chave `hero.byline`.
- `src/lib/seo/schemas.ts`: Article dos fragmentos com `author` = Person completo (`url`, `sameAs: AUTHOR_PROFILES`).
- `index.html`: title/description/og/twitter estáticos com o nome; `public/llms.txt`.
- Sem travessões no texto visível; visual e rotas intactos.
