# Página "O nome": o significado de O Verme Passeia

## O que entra no site
1. **Página própria `/o-nome`** (PT e EN, `?lang=en`), no visual escuro do projeto:
   - Título, abertura com Nauiter Master
   - De onde vem o nome (Flores Astrais, Secos & Molhados II, 1974, João Ricardo e João Apolinário; contexto da ditadura)
   - As três leituras da frase, em três blocos numerados
   - Por que o Verme virou a voz do canal
   - Sobre o criador, com link para `/autor`
   - Perguntas frequentes visíveis (5)
   - Fecho padrão: "Sem aplauso. Sem destino. Sem sentido. Mas o Verme não para. Seja Verme."
2. **Bloco curto na home**, logo após o manifesto de abertura: duas linhas e link "Por que O Verme Passeia", sem repetir o texto.
3. **Links**: "O nome" no menu e no rodapé; menção na página do autor.
4. **Versão em inglês** traduzida por mim, no mesmo tom.

## Revisão editorial aplicada
- Mantidas as ressalvas do texto: sem letra da música (direitos autorais), sem os dados não confirmados (12 repetições, poema de 1961).
- A leitura política fica como leitura do público, não declaração dos autores.
- A resposta "Seja Verme" foi escrita pela outra IA; mantenho, mas você deve confirmar se representa sua intenção.
- Ajuste pontual de pontuação para seguir a regra do projeto (sem travessões nem hífens soltos) e "pro" vira "para" nos trechos formais.
- Não crio fragmento novo no Caderno agora (evita conteúdo duplicado); pode vir depois.

## Detalhes técnicos
- Dados bilíngues em `src/data/oNome.ts`, página `src/pages/ONome.tsx`, rota em `App.tsx`, callout em `Index.tsx`.
- SEO: título, descrição e palavras do arquivo enviado, canonical `https://overmepasseia.com.br/o-nome`, hreflang PT/EN.
- Schema Article com `about` MusicComposition via construtor central de schemas. **Sem FAQPage** (regra do projeto); o FAQ fica só visível.
- Imagem social: reutilizo a imagem social padrão do site (não há arte `o-nome`); posso gerar uma depois se quiser.
- Sitemap (lastmod 2026-11-05), llms.txt e documentação atualizados.
- Validação em 390px e 1280px, PT e EN, menu e volta à home.

## Fora deste plano (aviso)
O texto enviado aponta que robôs sem JavaScript não leem o corpo das páginas. Isso é verdade para o site atual; resolver exige pré-renderização ou migração para TanStack Start, mudança grande que fica para um passo separado.
