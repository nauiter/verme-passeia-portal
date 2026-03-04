

# Menu Topo Global (TopNavigation)

Criar um menu fixo no topo que substitui `LanguageToggle` e `AnchorNavigation`, presente em todas as páginas.

---

## Alterações

### 1. Criar `src/components/TopNavigation.tsx`
Menu fixo com `fixed top-0 z-[100] h-14 md:h-16`. Transparente no topo (`scrollY <= 20`), transiciona para `bg-background/90 backdrop-blur-sm border-b border-border/20`. Contém:
- **Esquerda**: Logo linkando para `/` ("O Verme Passeia" / "The Walking Worm")
- **Direita**: Link "Caderno" (highlight `text-accent` quando em `/caderno*`), separador `|`, toggle PT/EN

Usa `useLocation` para detecção de rota e `useLanguage` para idioma.

### 2. Editar `src/App.tsx`
Importar e renderizar `<TopNavigation />` dentro do `<BrowserRouter>`, antes de `<Routes>`.

### 3. Editar `src/pages/Index.tsx`
Remover imports e uso de `LanguageToggle` e `AnchorNavigation`.

### 4. Editar `src/pages/Caderno.tsx`
Remover import/uso de `LanguageToggle`. Alterar padding de `py-16` para `pt-28 md:pt-32 pb-16`.

### 5. Editar `src/pages/CadernoFragmento.tsx`
Remover import/uso de `LanguageToggle`. Alterar padding de `py-16` para `pt-28 md:pt-32 pb-16`.

### 6. Editar `src/pages/Terms.tsx`, `Privacy.tsx`, `Cookies.tsx`
Alterar padding de `py-16` para `pt-28 md:pt-32 pb-16` no container principal.

### 7. Deletar `src/components/AnchorNavigation.tsx`

### 8. Deletar `src/components/LanguageToggle.tsx`

---

## Sem alterações
- `BackgroundMusic.tsx`, `ScrollToTop.tsx`, `FloatingParticles.tsx`, `Hero.tsx`
- `translations.ts` (`nav.caderno` já existe)
- Hero não precisa de padding-top extra (menu transparente flutua sobre a imagem)

