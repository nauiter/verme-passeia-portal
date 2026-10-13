# Página de Vídeos (`/videos`)

## Onde ficam os dados
`src/data/videos.ts`: lista `videos` com `youtubeId`, `title` (título original do YouTube), `duration` (mm:ss), `category` (sociedade, dossie, ensaio, caderno), `hook` PT/EN e `featured` (aparece na home, ideal 4).

## Acrescentar um vídeo
1. Copiar um item da lista e trocar os campos.
2. O gancho segue o tom do projeto: frio, direto, sem travessão, sem marketing.
3. Atualizar `lastmod` de `/videos` em `public/sitemap.xml`.

## Origem
Seleção inicial (2026-10-13) feita com dados públicos do vidIQ (views, engajamento, breakout). Retenção real exige conectar o vidIQ à conta dona do canal.

## Pendente
Datas de publicação de cada vídeo (`uploadDate` no schema VideoObject). Não inventar: adicionar apenas com a data real.
