import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const SVOferta = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Oferta"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`max-w-xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] text-foreground leading-tight mb-6">
            O primeiro passo para a transformação será dado agora.
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground leading-relaxed mb-12">
            Esse é o ponto de virada. A partir daqui, você abandona o amadorismo
            e entra no jogo real do YouTube.
          </p>

          <p className="font-mono text-sm text-muted-foreground mb-1">
            De <span className="line-through text-muted-foreground/70">R$ 195,80</span>
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Por apenas
          </p>
          <p className="font-sans text-4xl sm:text-5xl font-bold text-foreground mb-2">
            R$ 97,90 <span className="text-lg sm:text-xl font-mono font-normal text-muted-foreground">à vista</span>
          </p>
          <p className="font-mono text-sm text-muted-foreground mb-10">
            ou em até 3x
          </p>

          <button
            disabled
            className="inline-block font-sans text-sm sm:text-base tracking-widest uppercase text-muted-foreground/60 border border-muted-foreground/30 px-8 py-4 cursor-not-allowed mb-8"
          >
            Vendas pausadas
          </button>

          <p className="font-mono text-xs sm:text-sm text-muted-foreground tracking-wide">
            ✓ Garantia de 7 dias. Reembolso total, sem perguntas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SVOferta;
