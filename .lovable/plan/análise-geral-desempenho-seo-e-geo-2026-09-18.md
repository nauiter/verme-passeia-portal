# Análise geral: desempenho, SEO e GEO

## O que está bem hoje

A varredura de SEO voltou com tudo passando: página inicial acessível, robots.txt válido, sitemap correto, título e descrição únicos, ícone do site, prévia de compartilhamento e leitura por assistentes de IA (llms.txt). A navegação entre páginas e âncoras já foi corrigida. Não há erros de build.

Pendência externa: o Google Search Console ainda não está totalmente configurado (verificação e envio do sitemap).

## O problema principal: peso das imagens

As oito imagens do site somam cerca de 12 MB. Cada foto de fundo pesa entre 1,4 MB e 2,5 MB, quando o mesmo visual cabe em algo próximo de 150 KB. No celular, isso significa o site abrir bem mais devagar e consumir dados do visitante, o que também derruba a nota de desempenho que o Google usa como sinal de classificação.

A imagem de compartilhamento (`og-image.jpg`) tem 1,4 MB e formato 1408x736. O WhatsApp não mostra prévia de imagens grandes, e o tamanho ideal é 1200x630.

## O que fazer

1. Recomprimir as oito imagens do site mantendo a mesma resolução e aparência, com meta de redução de 85 a 90 por cento no peso total. Comparação visual antes de substituir.
2. Gerar versões menores (largura 800) para telas de celular e servir automaticamente a versão adequada a cada tela, nas imagens de fundo e nos cartões.
3. Refazer a imagem de compartilhamento em 1200x630 e abaixo de 300 KB, a partir da mesma arte atual.
4. Declarar largura e altura nas imagens que ainda não têm, para o texto não "pular" enquanto a página carrega.
5. Trocar o ícone do site e a imagem pré-carregada que hoje vêm de um endereço externo de armazenamento por arquivos hospedados no próprio domínio, mais rápidos e mais confiáveis para buscadores.

## Não entra nesta etapa

Nenhuma mudança de texto, cores, tipografia, seções, rotas ou funcionalidades. O visual permanece idêntico.

## Detalhes técnicos

- Recompressão com `cwebp`/Pillow em qualidade 78 a 82, preservando dimensões originais; variantes `-800w.webp` geradas em paralelo.
- `LazyImage` e as tags `<img>` de fundo passam a receber `srcSet` + `sizes`; `Hero` mantém `fetchPriority="high"` na variante adequada.
- `og:image` e `twitter:image` apontam para o novo `public/og-image.jpg` (1200x630, JPEG qualidade 82).
- Favicon e preload migram de `storage.googleapis.com` para `public/`.
- Verificação: build limpo, checagem visual por captura de tela em 390px e 1280px, comparação de peso antes e depois.
