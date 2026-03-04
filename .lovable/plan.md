

# Consistência Tipográfica OVP

5 correções cirúrgicas em classes CSS de h2/h3, sem alterar conteúdo, cores, animações ou lógica.

---

## 1. `NaoExisteEntrada.tsx` — h2 (linha 39)
```
De:   font-mono text-2xl md:text-4xl text-accent tracking-widest uppercase text-center
Para: font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-accent tracking-[0.15em] uppercase text-center
```

## 2. `Community.tsx` — h2 (linha 55)
```
De:   font-sans text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[0.15em] uppercase
Para: font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase
```

## 3. `DoeParaOVerme.tsx` — h2 (linha 29)
```
De:   font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase
Para: font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase
```

## 4. `About.tsx` — h2 (linha 32)
```
De:   tracking-wider
Para: tracking-[0.15em]
```

## 5. `Reflections.tsx` — h2 (linha 30) e h3 (linha 47)
```
h2: tracking-wider → tracking-[0.15em]
h3: tracking-wider → tracking-[0.15em]
```

---

## O que NÃO muda
- Conteúdo textual, cores, opacidades, animações, transições
- Componentes não listados
- Tamanhos de corpo de texto (p, span)

