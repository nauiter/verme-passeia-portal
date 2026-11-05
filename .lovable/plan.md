# Revisão geral antes do deploy

## O que será conferido
1. **Erros**: build, TypeScript e ESLint sem falhas; console limpo em todas as páginas.
2. **Restos do Segundo Turno**: buscar qualquer menção, link, imagem ou entrada no mapa do site que tenha ficado para trás e remover.
3. **Páginas no celular (390px) e computador (1280px)**: home, Caderno (incluindo o fragmento 011 com vídeo), Vídeos, Sistema Verme, O nome, Autor, Comunidade, Doação, Por quê?, Publicações e página não encontrada. Sem texto saindo da tela, menu e âncoras funcionando.
4. **Busca e robôs**: robots.txt, sitemap (URLs únicas, datas, sem páginas removidas), llms.txt, títulos, descrições e canonical em overmepasseia.com.br.
5. **Regras do projeto**: só imagens .webp, sem travessões no texto novo, animações respeitando "reduzir movimento".
6. **Documentação**: README, docs e roadmap atualizados (roadmap limpo das tarefas do Segundo Turno, que já saiu).

## Resultado
Corrijo o que for pequeno e seguro; qualquer coisa maior eu listo para você decidir. No fim, digo o que foi verificado e o que falta (ex.: datas dos vídeos, link do "Por quê?").

## Detalhes técnicos
- `rg` por `segundo-turno|SegundoTurno|forecast|candidate-` em src, public, docs.
- Playwright em todas as rotas, PT e `?lang=en`, checando overflow e erros.
- Validar XML do sitemap e status 200 de robots/sitemap/llms.
