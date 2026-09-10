# Reativar Reddit na seção Comunidade

## Objetivo
Incluir o link do Reddit recém-reativado do Verme na seção Comunidade, usando o novo destino fornecido, e manter a consistência com o design system e SEO.

## Alterações

1. **src/components/Community.tsx**
   - Descomentar e reativar o item "Reddit" no array `socialLinks`.
   - Atualizar a URL para `https://www.reddit.com/user/Particular-Tension90`.
   - Manter o ícone `RedditIcon` existente e o label `t("community.reddit")`.
   - O card deve herdar os mesmos estilos, hover e animações 3D dos demais cards.

2. **src/lib/seo/constants.ts**
   - Atualizar a entrada do Reddit em `SOCIAL_PROFILES` para `https://www.reddit.com/user/Particular-Tension90`.

3. **Verificação**
   - Build de produção deve continuar limpo.
   - O card Reddit deve aparecer no grid, respeitando a ordem visual e o layout responsivo existente.

## Notas
- Nenhuma outra seção, componente ou funcionalidade será alterada.
- Não é necessário criar novas traduções, pois `community.reddit` já existe em PT/EN.
