

# Redesign da Seção de Doação (DoeParaOVerme.tsx)

Reescrita completa do componente conforme o documento anexado, com 3 zonas verticais e 3 novas chaves de tradução.

---

## Alterações

### 1. `src/components/DoeParaOVerme.tsx` — Reescrever completamente

O componente atual tem layout simples de 2 colunas. O novo layout terá 3 zonas verticais:

- **Zona 1**: Label superior `[ APOIO AO PROJETO ]` em `font-mono text-xs text-accent tracking-widest uppercase`
- **Zona 2**: Corpo principal com flex row (texto `md:w-2/3` + QR code `md:w-1/3` com moldura `border border-border/40 bg-card`)
  - Titulo `h2` mantém escala `text-2xl sm:text-3xl md:text-4xl`
  - Linha decorativa `w-16` (reduzida de `w-24`)
  - Subtítulo com `text-muted-foreground` (corrigindo `text-white/80`)
  - Botão CTA com borda explícita (`border border-accent/60`), removendo `gentlePulse` animation
  - QR code com moldura e label "Pix via QR Code"
- **Zona 3**: Separador + links alternativos (YouTube, Instagram, Newsletter) com `border border-border/30`

Padding da seção aumenta de `py-16 md:py-20` para `py-24 md:py-32`.

### 2. `src/i18n/translations.ts` — 3 novas chaves

PT:
- `donation.label`: `"[ APOIO AO PROJETO ]"`
- `donation.qrLabel`: `"Pix via QR Code"`
- `donation.altLabel`: `"Outras formas de apoiar o rastro"`

EN:
- `donation.label`: `"[ SUPPORT THE PROJECT ]"`
- `donation.qrLabel`: `"Pix via QR Code"`
- `donation.altLabel`: `"Other ways to support the trail"`

---

## Sem alterações

- Nenhum outro componente ou arquivo
- Imports permanecem os mesmos 4 (useRef, useScrollAnimation, qrcode, useLanguage)
- Links externos (Nubank, YouTube, Instagram, LinkedIn) mantidos exatamente como especificados

