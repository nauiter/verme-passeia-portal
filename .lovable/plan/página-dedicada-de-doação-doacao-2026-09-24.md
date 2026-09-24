# Página dedicada de doação: /doacao

## Objetivo
Um endereço curto e formal (`https://overmepasseia.com.br/doacao`) para virar QR Code em propagandas, reaproveitando o conteúdo da seção de doação da home.

## O que a página mostra
- Mesmo visual escuro do projeto, com a navegação do topo e o rodapé.
- Caminho de volta (Início > Doação) e botão voltar.
- Rótulo "[ APOIO AO PROJETO ]", título e subtítulo já existentes.
- QR Code Pix emoldurado, maior que na home (mais fácil de escanear em tela).
- Botão "Fazer doação via Pix" (mesmo link Nubank atual).
- Uma linha curta e seca explicando para onde vai o apoio (manter o projeto no ar, sem promessas), no tom do Verme, sem travessões.
- PT e EN.

## O que não muda
- A seção de doação da home continua igual.
- Nenhum valor, chave ou link novo é inventado.

## Extras
- Link "Doação" no rodapé, ao lado de Termos/Privacidade/Cookies/Caderno.
- Endereço alternativo `/doe` levando para `/doacao` (útil em anúncio falado).
- Página entra no mapa do site e no resumo para IAs.

## Detalhes técnicos
- `src/pages/Doacao.tsx`: SEO próprio (`path="/doacao"`, title "Doe para O Verme Passeia | Nauiter Master"), Breadcrumb, reusa `pix-qrcode.webp` e chaves `donation.*`; nova chave `donation.page.note` e `footer.donation` em `translations.ts`.
- Link Nubank extraído para constante `DONATION_URL` em `src/lib/seo/constants.ts`, usada pela home e pela página.
- `App.tsx`: rotas `/doacao` e `/doe` (`<Navigate to="/doacao" replace />`) antes do catch-all.
- `public/sitemap.xml` e `public/llms.txt`: nova URL.
- Verificar no preview mobile e desktop, sem erros de console.
