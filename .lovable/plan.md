

## Redesign da Secao "Doe para o Verme"

### Problema
A secao atual ocupa muito espaco vertical com tudo centralizado em coluna. O QR Code esta grande demais.

### Solucao

Reestruturar o layout do componente `DoeParaOVerme.tsx`:

**Desktop (md+):** Layout lado a lado com flexbox
- Esquerda: titulo, linha accent, subtexto, email e link
- Direita: QR Code (tamanho menor, ~40x40 / w-40 h-40)
- Texto alinhado a esquerda
- Padding vertical reduzido (py-16 md:py-20 em vez de py-24 md:py-32)

**Mobile (<md):** Layout em cascata (coluna), tudo centralizado como esta hoje, mas com QR Code menor (w-40 h-40)

### Arquivo
`src/components/DoeParaOVerme.tsx` - reescrever o layout interno:
- Container principal: `flex flex-col md:flex-row md:items-center md:justify-between gap-8`
- Lado esquerdo: `text-center md:text-left` com titulo, subtexto, email e link
- Lado direito: QR Code centralizado no mobile, alinhado a direita no desktop
- `max-w-3xl` em vez de `max-w-xl` para acomodar o layout horizontal
- QR Code reduzido para `w-40 h-40`

