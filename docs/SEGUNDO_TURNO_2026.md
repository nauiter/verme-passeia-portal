# Segundo Turno 2026

## Localização e estrutura

- Página: `/segundo-turno-2026`, PT e EN, referência editorial de 15/10/2026.
- Chamada na home após Dossiês e antes de Por quê?. Os Cadernos e Publicações não foram alterados.
- Dados: `src/data/segundoTurno2026.ts`. Página: `src/pages/SegundoTurno2026.tsx`.
- Gráfico acessível: `src/components/segundo-turno/ForecastChart.tsx`, Recharts já instalado, sem animações e com alternativa textual completa.
- Capa enviada preservada em WebP via Lovable Assets, com variante menor e versão social 1200x630.
- Rota carregada sob demanda para não carregar o gráfico na home.

## Origem e ressalvas

O Markdown enviado contém resumo, veredito e perguntas; o HTML também contém dados das etapas, pesos, fontes e observações. Nenhum JavaScript ou HTML bruto do anexo é executado.

Os 74,46% (exibidos como 74,5%) e 25,54% são probabilidades do cenário autoral enviado. Não são intenções de voto, estimativas da FGV ou resultados oficiais. A referência da FGV consultada apresenta 70,5% no RPA e aproximadamente 81% em um modelo híbrido.

O ponto inicial de 75,38% não tem derivação completa. A atualização sucessiva de chances relativas pelos pesos 0,78 / 1,99 / 1,48 / 0,80 aproxima as etapas, mas há diferenças de arredondamento. O desconto entre 84,94% e 74,46% corresponde a 10,48 pontos percentuais, sem regra de calibração fornecida. Não inventar uma fórmula para justificá-lo.

As faixas 68,5% / 83,9%, o cenário de 66,7% e o recorte de 72,1% são atribuídos ao material original, não apresentados como cálculos reproduzidos ou intervalos de confiança validados. O gráfico mostra etapas de premissas, não cronologia de pesquisas.

## Checagem editorial

- FGV: leitura direta confirmou os votos válidos do primeiro turno (47,03% e 45,16%), a diferença de 1,87 ponto e seus próprios modelos.
- Agregação: não há tabela completa com os sete valores, bases padronizadas e datas no anexo. A média de 3,63 pontos e extremos são atribuídos ao material, com limitação explícita. Nunca aplicar automaticamente uma margem individual à média.
- Quaest e PoderData: diferenciar intenções totais de votos válidos. As referências ficam listadas; tentativas diretas de leitura de Poder360 durante esta entrega retornaram falha temporária do site, portanto não constituem nova confirmação primária.
- PEC 6x1: 75 votos a 1 são atribuídos ao calendário especial. A página não diz que uma nova jornada entrou em vigor nem confunde calendário com votação definitiva.
- O volume de US$ 181 milhões em apostas e o custo de R$ 338.178 da pesquisa não receberam comprovação primária suficiente nesta revisão e foram omitidos da versão visível. A permanência aproximada de três meses no Senado também não foi reproduzida como fato.
- Links de referência não validam o conjunto do modelo. Não acrescentar estatísticas ou links inventados.

## Revisão futura

1. Solicitar a tabela das sete pesquisas (registro, campo, votos totais/válidos e fonte) e a fórmula completa, caso seja desejada validação quantitativa.
2. Alterar números e textos apenas por decisão editorial explícita, incluindo PT e EN. Não buscar pesquisas automaticamente.
3. Se houver mudança significativa, atualizar a data de referência, os metadados e somente o `lastmod` da página no sitemap com a data real da revisão.
4. Depois do prazo eleitoral (fim de 25/10, horário de Brasília), aparece aviso de análise arquivada anterior à votação. Não inferir nem inventar o vencedor.

## Busca e compartilhamento

SEO central com Article, Person e BreadcrumbList; sem novo FAQPage ou Event. Canonical e hreflang usam o domínio oficial. A capa social WebP tem 1200x630 e tipo MIME correspondente. O sitemap continua estático, sem data de build, e robots já permite a rota.

Metadados específicos são aplicados no navegador; crawlers de redes que não executam JavaScript continuam sujeitos à prévia estática geral. Não prometer compartilhamento individualizado nessas redes sem renderização no servidor.

A entrega não publica o projeto: mudanças alcançam o domínio apenas na próxima publicação.

## Verificação da entrega

- Playwright em 390px e 1280px: chamada na home, abertura com rolagem no topo, retorno à mesma seção, PT/EN e artigo INPI existente, sem erros de execução ou rolagem lateral.
- Gráfico renderizado, alternativa textual completa e tabela com foco e rolagem horizontal contida no celular. Aviso de arquivo validado com relógio posterior ao prazo.
- Article único na nova rota, autor correto, canônico por idioma e tipo social WebP. Marcador de gerenciamento no fallback de tipo de imagem evita duplicata conflitante JPEG/WebP.
- Sitemap válido com 63 URLs únicas; robots, sitemap e llms respondem 200. Datas antigas preservadas: nenhuma geração automática ou fallback de build identificado.
- Três capas hospedadas responderam 200 como image/webp. No teste local, o caminho de infraestrutura de assets foi encaminhado ao domínio oficial apenas no script de teste, pois o Vite puro retorna HTML nesse caminho; os arquivos hospedados reais foram usados, sem imagens simuladas.
- ESLint dos arquivos TypeScript alterados sem erros; compilação automática sem erros.