# Plano de Melhorias - O Verme Passeia

## ✅ Concluído (2025-01-30)

### SEO & GEO
- [x] Adicionado Schema Speakable para Voice Search
- [x] Adicionado Schema ItemList para os 5 Manifestos
- [x] Adicionado Schema Article para melhor GEO
- [x] Atributos `data-source` e `data-author` nos manifestos e citações
- [x] Atualizado sitemap.xml com lastmod atual

### Acessibilidade
- [x] Cookie Banner responsivo para mobile (antes estava hidden)
- [x] aria-live="polite" nas citações que mudam automaticamente
- [x] focus-visible nos cards de redes sociais

### Performance
- [x] Console.logs condicionais (só em DEV)
- [x] Removidas imagens PNG/JPEG duplicadas (mantidas apenas .webp)

---

## 📋 Melhorias Futuras (Opcionais)

### UX/Engajamento
- [ ] ReadingProgress.tsx - Barra de progresso de leitura
- [ ] Modo de leitura focada (ocultar partículas)
- [ ] Compartilhamento de citações nas redes

### Performance Avançada
- [ ] Srcset para imagens responsivas em LazyImage.tsx
- [ ] Preload de fontes woff2 críticas
