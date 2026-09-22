# Revisão geral antes do deploy: robots e documentação

## Situação atual

- A compilação mais recente está OK (14:05 UTC), sem erros.
- O sitemap já inclui a página "Por quê?" e os seis fragmentos do Caderno.
- Três pontos estão desatualizados e valem corrigir antes de publicar.

## O que será ajustado

### 1. Arquivo de instruções para buscadores (robots)

- Manter a liberação geral atual (nada será bloqueado).
- Acrescentar os robôs de busca por IA que ainda não estão listados, para que o site possa ser lido e citado por eles: DuckAssistBot, MistralAI-User, YouBot, cohere-ai, Diffbot, Timpibot, meta-externalfetcher e Google-CloudVertexBot.
- Manter a linha do sitemap apontando para overmepasseia.com.br.

### 2. Resumo do site para motores de IA (llms.txt)

- Corrigir a linha do Sistema Verme, que ainda afirma que o checkout está disponível: passará a registrar que as vendas estão pausadas desde setembro de 2026.
- Pequeno acerto de descrição da página "Por quê?" para refletir que o vídeo ainda não foi ao ar.

### 3. Documentação

- README: incluir a página "Por quê?" (`/por-que`) na lista de frentes de conteúdo e na árvore de arquivos, e citar o novo documento de páginas editoriais.
- Criar `docs/POR_QUE.md`: origem do conteúdo, estrutura dos nove blocos, onde ficam os textos, como trocar o espaço reservado do vídeo pela URL quando ela chegar, e a regra de não inventar fontes ou números.
- `docs/SEO_GEO_MELHORIAS.md`: registrar a entrada desta revisão (página "Por quê?", robots ampliado, llms.txt corrigido).

## Fora do escopo

- Nenhuma mudança em páginas, textos visíveis, layout ou comportamento do site.
- Vendas do Sistema Verme continuam pausadas.
- Nenhum link ou estatística nova será inventada.

## Pendência que depende de você

- A verificação no Google Search Console só conclui depois da publicação; o código de verificação já está no site.
- Quando o vídeo de "Por quê?" for ao ar, envie a URL para substituir o espaço reservado.
