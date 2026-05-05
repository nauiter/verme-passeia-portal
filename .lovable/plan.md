## Problema

Ao clicar em "Ler artigo" no card de Publicações, a navegação para `/publicacoes/exercito-inpi` acontece, mas a página abre na mesma posição vertical em que o usuário estava (fim da home, onde fica a seção About/Publicações). Isso dá a impressão de que o artigo "joga para o fim da página".

Causa: o componente atual `src/components/ScrollToTop.tsx` é apenas o botão flutuante "voltar ao topo". Não existe nenhum listener que faça `window.scrollTo(0,0)` quando a rota muda. O React Router não reseta scroll automaticamente.

O mesmo comportamento provavelmente afeta `/caderno/:slug`, `/termos`, `/privacidade`, `/cookies`, etc., mas hoje passa despercebido porque essas rotas geralmente são acessadas a partir do topo.

## Solução

Criar um pequeno componente `RouteScrollReset` que escuta mudanças de `pathname` via `useLocation` e força o scroll para o topo, respeitando `prefers-reduced-motion` (regra do projeto) e ignorando navegações com hash (ex.: `/#about`, para não quebrar o "Voltar" do artigo que volta para a âncora `#about`).

### Arquivos

1. Novo: `src/components/shared/RouteScrollReset.tsx`
   - `useLocation()` -> `useEffect` em `[pathname]`
   - Se `hash` estiver presente, não faz nada (deixa o navegador rolar para a âncora)
   - Caso contrário: `window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? "auto" : "auto" })` (instantâneo, evita "viagem" visual entre páginas)
   - Retorna `null`

2. Editar: `src/App.tsx`
   - Importar e montar `<RouteScrollReset />` dentro de `<BrowserRouter>`, antes de `<Routes>`

Nada mais é alterado. O botão flutuante atual `ScrollToTop` continua intacto. Nenhum estilo, conteúdo ou outro componente é tocado.

### Resultado

- Clicar em "Ler artigo" abre `/publicacoes/exercito-inpi` no topo, mostrando o cabeçalho e a capa.
- Clicar em "Voltar" (que aponta para `/#about`) continua rolando até a seção About, pois o hash é preservado.
- Demais rotas internas (`/caderno`, `/caderno/:slug`, legais) também passam a abrir no topo.
