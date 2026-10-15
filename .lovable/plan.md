# Cores dos candidatos no dossiê

## Ajuste visual

- Representar **Flávio Bolsonaro em verde** e **Lula em vermelho**, seguindo a associação visual da capa.
- Aplicar as cores aos percentuais principais, às linhas e aos pontos do gráfico, aos valores apresentados ao passar sobre o gráfico e aos percentuais da lista de etapas.
- Usar verde também nos percentuais da coluna de Flávio na tabela de fatores, incluindo o resultado final, para manter a mesma identificação em todos os dados.
- Manter nomes visíveis e a diferenciação entre linha contínua e tracejada, sem depender exclusivamente de cores.
- Preservar fundo, títulos, textos editoriais, capa, organização da página e todos os números. A mudança vale para português e inglês.

## Detalhes técnicos

- Criar tokens semânticos HSL próprios para os dois candidatos no sistema de cores e disponibilizá-los no Tailwind, sem alterar as cores globais de destaque ou erro.
- Aplicar os tokens em `SegundoTurno2026.tsx` e `ForecastChart.tsx`, inclusive nos traços SVG do gráfico.
- Escolher tons legíveis sobre o fundo escuro, com contraste mínimo de 4,5:1 para os textos pequenos.

## Validação

- Conferir percentuais, gráfico, detalhes ao passar sobre os pontos e tabela em telas pequenas e grandes.
- Verificar os dois idiomas, ausência de sobreposição e preservação dos valores e cálculos existentes.