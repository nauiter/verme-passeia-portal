# Revisão geral do site

Análise completa de O Verme Passeia, sem mudar visual, textos ou estrutura além do que for erro.

## Etapas

1. **Erros e funcionamento**: abrir todas as páginas (home, Caderno e fragmentos, Vídeos, Sistema Verme, Por quê?, O nome, Autor, Comunidade, Doação, Publicações, páginas legais, 404) em PT e EN; conferir menu, âncoras, player de vídeo, música e links externos.
2. **Celular e computador**: 390px e 1280px, sem conteúdo saindo da tela, tipografia consistente com o padrão definido.
3. **Velocidade**: peso das imagens e do código carregado na primeira visita; apontar o que pesa mais.
4. **Google e IAs**: varredura de SEO, títulos, descrições, canonical, hreflang, mapa do site, robots e guia para IAs; dados do Search Console se estiver conectado.
5. **Segurança**: varredura rápida do que fica guardado e das dependências com falhas conhecidas.
6. **Correções**: aplicar só correções seguras (erros, links quebrados, metadados faltando, dependências vulneráveis). Mudanças maiores ficam listadas para você decidir.
7. **Documentação**: atualizar notas do projeto e lista de pendências.

## Detalhes técnicos

- Playwright headless em 390/1280, PT e `?lang=en`, checando overflow horizontal, console e runtime errors.
- `seo_chat` scan + list_findings; `google_search_console--diagnose`.
- `security--run_security_scan`, `supabase--linter`, `security--dependency_scan`.
- Análise de bundle via `vite build` (tamanho dos chunks).
- Sem novas dependências; respeitar regras de memória (WebP, sem travessões, domínio canônico).
