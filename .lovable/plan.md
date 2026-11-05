# Remover a frase solta sobre a origem do nome

## O que muda
1. **Home:** remover o bloco curto "O nome vem de uma música de 1974, de um verme passeando sob a lua cheia." com o link. A home volta a ficar como antes.
2. **Página /o-nome, abertura:** tirar a frase "O nome vem de uma música de 1974" do primeiro parágrafo, para a abertura destacar a criação de Nauiter Master. Fica:
   "O Verme Passeia é um canal e um portal criados por Nauiter Master. Carrega uma ideia simples: o pequeno continua andando, mesmo quando tudo em volta foi feito para esmagar."
   (mesmo ajuste na versão em inglês)
3. A origem na música continua só na seção "De onde vem o nome", já com os compositores citados.

## Fica igual
Menu, rodapé, link na página do autor e o restante da página.

## Detalhes técnicos
- Apagar `src/components/ONomeHomeCallout.tsx` e sua seção/import em `src/pages/Index.tsx`.
- Editar `oNomeMeta.intro` em `src/data/oNome.ts`.
