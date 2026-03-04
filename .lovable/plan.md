

# Correção e Melhoria do TopNavigation

Reescrita completa do `src/components/TopNavigation.tsx` conforme o documento anexado. Nenhum outro arquivo será alterado.

---

## Alterações em `src/components/TopNavigation.tsx`

### 1. Smart Navbar (hide on scroll down, show on scroll up)
- Adicionar `visible` state + `lastScrollY` ref
- Esconder com `-translate-y-full` ao rolar para baixo (após 80px), reaparecer ao rolar para cima
- Manter `scrolled` para fundo escuro após 20px

### 2. Links de seção (desktop only)
- Adicionar "Mandamentos" e "Dossiês" como âncoras da homepage (visíveis apenas em `md+`)
- Na homepage: `button` com `scrollIntoView({ behavior: "smooth" })`
- Fora da homepage: `Link to="/#manifestos"` / `Link to="/#dossies"`

### 3. Mobile
- Apenas "Caderno" + toggle PT/EN (sem Mandamentos/Dossiês)

### 4. Ajustes de estilo
- Container com `px-4 sm:px-6` e `h-full`
- Gaps ajustados para `gap-4 md:gap-5`
- Separador com `text-border/50`

As chaves `nav.mandamentos` e `nav.dossies` já existem no translations.ts.

