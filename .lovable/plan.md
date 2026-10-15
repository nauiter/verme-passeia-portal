# Segundo Turno 2026: novo dossiê do Verme

## Onde a matéria vai entrar

Criar a página **`/segundo-turno-2026`**, com uma chamada visual na home **logo depois de Dossiês e antes de Por quê?**.

É uma análise eleitoral com gráficos, fontes e prazo definido. Uma página própria acomoda melhor esse formato do que numerá-la como novo Caderno ou misturá-la à publicação sobre a trajetória profissional do autor. Os quatro cartões atuais de Dossiês e os dez Cadernos ficam intactos.

**Título sugerido:** “Segundo Turno 2026: pesquisas, cenário e previsão”.

## O que a análise dos arquivos encontrou

- O Markdown traz o resumo editorial. O HTML contém também a trajetória das probabilidades, pesos, tabela, critérios de confirmação, observações e fontes. Usar os dois, sem perder o conteúdo que só aparece pelo código do HTML.
- A imagem enviada será a capa da matéria e da chamada na home, convertida para WebP, sem substituir sua arte.
- A referência da FGV consultada confirma os percentuais de primeiro turno citados e apresenta uma estimativa própria de 70,5%, além de outro modelo com aproximadamente 81%. **Os 74,5% são a estimativa do material enviado, não uma previsão da FGV nem um resultado oficial.**
- O HTML desenha números previamente definidos; não recalcula o modelo. Aplicar os pesos sucessivamente às chances relativas aproxima os resultados intermediários, mas há diferenças de arredondamento. A passagem de 84,94% para 74,46% representa um desconto de **10,48 pontos percentuais**, cuja regra não foi fornecida. As análises de sensibilidade também não vêm acompanhadas de fórmulas reproduzíveis.

## Página completa

1. Abertura com título, resumo, capa 16:9, data de referência **15/10/2026** e assinatura **Nauiter Master**, ligada à página do autor.
2. Destaque da estimativa enviada: **74,5% para Flávio e 25,5% para Lula**, identificada como cenário autoral condicionado às premissas do material. Distinguir probabilidade de vitória de percentual de votos.
3. Gráfico das etapas do modelo, com nomes dos candidatos por extenso e alternativa textual acessível. Explicar que representa mudanças de premissas, **não uma série temporal de pesquisas**.
4. Tabela dos fatores, pesos e probabilidades intermediárias, acompanhada de uma nota transparente sobre a metodologia incompleta. Não apresentar “cálculo aberto” ou precisão estatística validada como fatos estabelecidos.
5. Datas da análise e do segundo turno, sem sugerir acompanhamento em tempo real ou atualizações automáticas.
6. Conclusão e fatores que poderiam alterar o cenário, preservando o sentido do texto enviado e atribuindo as faixas de sensibilidade ao material original.
7. **Veredito do Verme** separado visualmente dos resultados quantitativos, como comentário editorial.
8. Perguntas frequentes visíveis, lista de fontes com links e chamada para o canal oficial do YouTube. Não inventar um vídeo específico para a matéria.

## Rigor editorial antes da disponibilização

- Conferir as sete pesquisas, datas de campo, bases de votos e a média de 3,63 pontos. Não chamar uma média de pesquisas de “dentro da margem de erro” sem explicar a limitação dessa comparação.
- Conferir o histórico eleitoral, a tramitação da PEC e distinguir aprovação de calendário, votação da proposta e mudança efetiva da lei.
- Conferir os US$ 181 milhões da Polymarket e os R$ 338.178 atribuídos à Quaest. Números sem confirmação ficam fora da versão publicada ou explicitamente identificados como não verificados, nunca como fatos confirmados.
- Preservar os números do cenário como fornecidos, com suas ressalvas; não inventar fórmulas, recalibrar a previsão silenciosamente ou atribuir os 74,5% a uma instituição.
- Tratar a página como **registro da análise de 15/10/2026**. Depois do prazo eleitoral, manter uma indicação de análise anterior à votação, sem inventar o resultado. Novos dados só entram em revisão editorial explícita.

## Visual e navegação

- Manter o fundo escuro, tipografia, botões, espaçamentos e linguagem do projeto, sem importar as fontes e estilos próprios do HTML anexado.
- Chamada horizontal não emoldurada na home, com a capa, título curto, data e botão **“Ler análise”**. Sem percentual sensacionalista no título da chamada.
- Página com navegação atual, caminho “Início > Segundo Turno 2026”, botão voltar e rodapé existente.
- Português e inglês, traduzindo os textos sem alterar os dados ou as ressalvas.
- Em celular, conteúdo em coluna, capa inteira e tabelas com rolagem contida. Contraste, foco por teclado e redução de movimento preservados.

## Busca e documentação

- Título, descrição, endereço canônico e referências de idioma próprios, usando exclusivamente **https://overmepasseia.com.br**.
- Dados estruturados de **Article**, autoria de Nauiter Master e navegação. Não importar automaticamente o Event ou FAQPage do HTML, nem criar promessas de destaque no Google.
- Usar a capa da matéria nos metadados dinâmicos compatíveis com a estrutura atual. Prévias específicas em redes que não executam JavaScript continuam limitadas ao conteúdo estático do site; esta entrega não inclui migração para renderização no servidor.
- Acrescentar a página ao sitemap estático e ao resumo para IAs, identificando a data do cenário. Revisar a origem dos `lastmod` existentes, preservando datas de origem desconhecida e removendo somente valores comprovadamente derivados de geração/build. Não carimbar todas as páginas com a data atual.
- **Robots permanece como está:** já permite acesso geral e aponta para o sitemap correto.
- Atualizar README e documentação editorial com a localização da matéria, fontes, limitações do modelo e procedimento de revisão dos números.

## Detalhes técnicos

- Criar dados próprios em `src/data/segundoTurno2026.ts`, página em `src/pages/SegundoTurno2026.tsx` e chamada independente para a home; aproveitar os padrões de Por quê?, os controles existentes e o sistema PT/EN.
- Registrar a rota em `App.tsx` e inserir a chamada em `Index.tsx`, sem mexer no conteúdo de Publicações ou Caderno.
- Recriar gráficos e tabela como elementos da aplicação, sem iframe, execução do JavaScript anexado ou injeção de HTML bruto.
- Otimizar a imagem em WebP e hospedá-la pelo fluxo de assets do projeto, com dimensões explícitas e carregamento adequado.
- Sem integração de pesquisas em tempo real, novas dependências, mudanças no banco ou alterações no Sistema Verme. Registrar as decisões estruturais em `AGENTS.md` durante a implementação.

## Validação e entrega

Testar a chamada na home até a abertura da matéria, retorno, idiomas, capa, gráfico, tabela, fontes e metadados em celular e computador. Conferir ausência de conteúdo cortado, erros e regressões no artigo existente.

A entrega deixa a matéria pronta no preview para revisão. A publicação no domínio será uma etapa posterior, após sua aprovação do conteúdo.