

## Nova Secao: "Doe para o Verme"

### Posicionamento

Inserida entre a secao Community e o Footer, como um encerramento silencioso e emocional.

### Estrutura Visual

Layout minimalista e centralizado:

1. Headline: "Doe para o Verme" (uppercase, tracking wide)
2. Linha decorativa (accent)
3. Texto de suporte: "Leve a palavra do Verme. Sustente a caminhada."
4. QR Code do Pix (imagem enviada pelo usuario)
5. Chave Pix exibida discretamente: overmepasseia@gmail.com
6. Link clicavel para o pagamento Nubank

Tom visual: fundo escuro, sem cores vibrantes, sem CTA agressivo. Funciona como um momento de pausa antes do footer.

### Arquivos Envolvidos

| Arquivo | Acao |
|---------|------|
| `src/assets/pix-qrcode.webp` | Copiar a imagem do QR Code enviada pelo usuario |
| `src/components/DoeParaOVerme.tsx` | Novo componente com a secao de doacao |
| `src/pages/Index.tsx` | Lazy load do novo componente, posicionado apos Community e antes do Footer |

### Detalhes Tecnicos

**Componente `DoeParaOVerme.tsx`:**
- Utiliza `useScrollAnimation` para fade-in ao entrar na viewport (padrao do projeto)
- QR Code importado como asset ES6 (`import qrcode from "@/assets/pix-qrcode.webp"`)
- Link do Nubank como ancora discreta abaixo do QR Code
- Chave Pix exibida em texto `font-mono` com opacidade reduzida
- Sem background image, apenas `bg-background` solido para contraste com a secao anterior
- Separador `accent` de 24px centralizado

**Copy final:**
- Headline: "Doe para o Verme"
- Subtexto: "Leve a palavra do Verme. Sustente a caminhada."
- Label do link: "Fazer doacao via Pix" (discreto, sem icone chamativo)
- Nenhum uso de "ajuda", "caridade", "apoio financeiro"

**Index.tsx:**
- Adicionar lazy import: `const DoeParaOVerme = lazy(() => import("@/components/DoeParaOVerme"))`
- Inserir `<section id="doe" aria-label="Doe para o Verme"><DoeParaOVerme /></section>` apos a secao Community e antes de `</Suspense>`

