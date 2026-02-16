
# Sistema de Internacionalização PT / EN

## Visão Geral

Adicionar suporte bilíngue (Português / English) ao site com:
1. Detecção automática do idioma do navegador do visitante
2. Toggle PT/EN visível na interface
3. Persistência da escolha do usuario via localStorage

---

## Como vai funcionar para o visitante

- Ao acessar o site pela primeira vez, o sistema detecta o idioma do navegador
- Se for ingles (en, en-US, en-GB...), o site carrega em English
- Caso contrario, carrega em Portugues (padrao)
- Um botao toggle "PT | EN" fica visivel no canto superior direito
- A escolha do usuario e salva e respeitada nas proximas visitas

---

## Estrutura Tecnica

### 1. Contexto de idioma (`src/contexts/LanguageContext.tsx`)
- React Context com provider global
- Detecta `navigator.language` na primeira visita
- Salva preferencia em `localStorage` (chave: `preferredLanguage`)
- Expoe `language`, `setLanguage`, e funcao `t()` (translate)

### 2. Dicionario de traducoes (`src/i18n/translations.ts`)
- Objeto com chaves `pt` e `en`
- Organizado por secao (hero, quotes, reflections, about, manifestos, dossies, hidra, ecos, naoExisteEntrada, community, donation, cookie, footer, navigation, notFound)
- Todas as strings de texto do site mapeadas

### 3. Componente Toggle (`src/components/LanguageToggle.tsx`)
- Botao minimalista "PT | EN" no canto superior direito
- Estilo coerente com a estetica brutalista do site (font-mono, tracking-widest, border sutil)
- Posicao fixa, z-index alto, visivel em todas as paginas
- O idioma ativo fica destacado com `text-accent`

### 4. Atualizacao dos componentes existentes
Cada componente sera atualizado para usar a funcao `t()` em vez de texto hardcoded:

- **Hero.tsx** - titulo, subtitulo, descricao
- **Quotes.tsx** - array de citacoes
- **Reflections.tsx** - titulos e textos das reflexoes
- **About.tsx** - titulo, paragrafos
- **Manifestos.tsx** - titulo, 10 mandamentos, rodape
- **Dossies.tsx** - titulo, subtitulo, descricoes dos dossies, labels
- **Hidra.tsx** - todos os paragrafos poeticos
- **Ecos.tsx** - titulo, subtitulo, depoimentos, rodape
- **NaoExisteEntrada.tsx** - titulo, citacao, paragrafos, pilares
- **Community.tsx** - titulo, labels dos cards, CTA
- **DoeParaOVerme.tsx** - titulo, subtitulo, link
- **CookieBanner.tsx** - titulo, texto, botoes
- **AnchorNavigation.tsx** - labels de navegacao
- **FooterNauiterMaster.tsx** - links e textos
- **NotFound.tsx** - titulo, mensagem, botao
- **BackgroundMusic.tsx** - aria-labels
- **SEO.tsx** - meta tags e structured data adaptados ao idioma

### 5. SEO bilíngue
- Tag `<html lang>` dinamica (pt-BR ou en)
- Meta tags og:locale ajustadas
- `hreflang` alternates para ambos idiomas
- Structured data com `inLanguage` dinamico

---

## Componentes novos

| Arquivo | Descricao |
|---|---|
| `src/contexts/LanguageContext.tsx` | Context + Provider + hook `useLanguage` |
| `src/i18n/translations.ts` | Dicionario completo PT/EN |
| `src/components/LanguageToggle.tsx` | Botao toggle visual |

## Componentes modificados

| Arquivo | Tipo de mudanca |
|---|---|
| `src/App.tsx` | Wrapping com `LanguageProvider` |
| `src/pages/Index.tsx` | Adicionar `LanguageToggle` |
| `src/components/Hero.tsx` | Usar `t()` |
| `src/components/Quotes.tsx` | Usar `t()` |
| `src/components/Reflections.tsx` | Usar `t()` |
| `src/components/About.tsx` | Usar `t()` |
| `src/components/Manifestos.tsx` | Usar `t()` |
| `src/components/Dossies.tsx` | Usar `t()` |
| `src/components/Hidra.tsx` | Usar `t()` |
| `src/components/Ecos.tsx` | Usar `t()` |
| `src/components/NaoExisteEntrada.tsx` | Usar `t()` |
| `src/components/Community.tsx` | Usar `t()` |
| `src/components/DoeParaOVerme.tsx` | Usar `t()` |
| `src/components/CookieBanner.tsx` | Usar `t()` |
| `src/components/AnchorNavigation.tsx` | Usar `t()` |
| `src/components/shared/FooterNauiterMaster.tsx` | Usar `t()` |
| `src/components/BackgroundMusic.tsx` | aria-labels |
| `src/components/SEO.tsx` | Meta tags dinamicas |
| `src/pages/NotFound.tsx` | Usar `t()` |

---

## Detalhes do Toggle

```text
+--------+
| PT  EN |
+--------+
```

- Posicao: `fixed top-6 right-6` (ou `top-4 right-4` em mobile)
- Estilo: fundo semi-transparente com backdrop-blur, borda sutil, font-mono
- O idioma ativo fica em `text-accent`, o inativo em `text-muted-foreground`
- Transicao suave ao trocar

---

## Logica de deteccao automatica

```text
1. Verificar localStorage("preferredLanguage")
   -> Se existe, usar esse valor
2. Se nao existe, verificar navigator.language
   -> Se comeca com "en", definir "en"
   -> Caso contrario, definir "pt"
3. Salvar escolha no localStorage
```

---

## Notas importantes

- Nenhuma biblioteca externa de i18n sera necessaria -- a solucao sera leve e customizada com React Context
- As paginas legais (Termos, Privacidade, Cookies) permanecerao apenas em PT por enquanto, por serem documentos juridicos
- O nome "O Verme Passeia" permanece em portugues mesmo na versao EN (e o nome da marca/obra)
