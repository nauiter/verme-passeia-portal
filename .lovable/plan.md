

# Renomear projeto para "The Walking Worm" na versao EN

## Visao Geral

Substituir todas as ocorrencias de "O Verme Passeia" por "The Walking Worm" exclusivamente na versao em ingles, mantendo o portugues inalterado. Inclui ajustes em traducoes, SEO, meta tags e structured data.

---

## Arquivos afetados

### 1. `src/i18n/translations.ts` (somente bloco `en`)

Trocar "O Verme Passeia" por "The Walking Worm" nas seguintes chaves:

| Chave | Antes | Depois |
|---|---|---|
| `hero.title` | O Verme Passeia | The Walking Worm |
| `hero.aria` | Main section, O Verme Passeia | Main section, The Walking Worm |
| `about.highlight` | O Verme Passeia | The Walking Worm |
| `entrada.p0` | O Verme Passeia is not a closed group... | The Walking Worm is not a closed group... |
| `notFound.title` | ...O Verme Passeia | ...The Walking Worm |
| `notFound.description` | ...O Verme Passeia homepage | ...The Walking Worm homepage |

### 2. `src/components/SEO.tsx`

Atualizar as referencias dinamicas para EN:

- `defaultTitle` (EN): "The Walking Worm | Nauiter Master"
- `siteName`: tornar dinamico -- "O Verme Passeia" em PT, "The Walking Worm" em EN
- `og:site_name`: usar siteName dinamico
- `og:image:alt`: usar siteName dinamico
- `twitter:image:alt`: usar siteName dinamico
- JSON-LD schemas:
  - `WebSite.name`: dinamico por idioma
  - `Organization.name`: dinamico por idioma
  - `CreativeWork.name`: dinamico por idioma
  - `Article.headline` (EN): "The Walking Worm - Poetic-Existential Manifesto"
  - `FAQPage` perguntas EN: substituir "O Verme Passeia" por "The Walking Worm"

### 3. `index.html`

Adicionar tag `hreflang="en"` com titulo alternativo. Como o index.html e estatico e serve como fallback para bots que nao executam JS, ele permanece em PT (comportamento padrao). Nenhuma alteracao necessaria aqui -- o SEO.tsx ja sobrescreve dinamicamente via React Helmet.

---

## O que NAO muda

- Versao em portugues: "O Verme Passeia" permanece intacto em todas as strings PT
- URLs e dominio: overmepasseia.com.br permanece (e o dominio registrado)
- Handles de redes sociais: @overmepasseia permanece
- `index.html` estatico: mantem PT como fallback para crawlers
- `sitemap.xml`: mantem em PT (URLs nao mudam)

---

## Detalhes tecnicos

A mudanca e puramente de conteudo textual. Nenhuma logica nova, nenhum componente novo, nenhuma dependencia adicional. Apenas atualizacao de strings no dicionario de traducoes e no componente SEO para refletir o nome "The Walking Worm" quando o idioma ativo for ingles.

