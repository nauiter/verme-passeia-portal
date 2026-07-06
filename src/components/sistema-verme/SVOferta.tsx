import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SISTEMA_VERME_CHECKOUT_URL } from "@/data/sistemaVerme";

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
          <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-[0.15em] uppercase text-foreground mb-10">
            O primeiro passo é agora.
          </h2>

          <p className="font-sans text-4xl sm:text-5xl font-bold text-foreground mb-2">
            R$ 97,00 <span className="text-lg sm:text-xl font-mono font-normal text-muted-foreground">à vista</span>
          </p>
          <p className="font-mono text-sm text-muted-foreground mb-10">
            ou em até 3x
          </p>

          <a
            href={SISTEMA_VERME_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-sans text-sm sm:text-base tracking-widest uppercase text-accent hover:text-foreground border border-accent/60 hover:border-accent px-8 py-4 transition-colors duration-300 mb-8"
          >
            Quero o sistema →
          </a>

          <p className="font-mono text-xs sm:text-sm text-muted-foreground tracking-wide">
            ✓ Garantia de 7 dias. Reembolso total, sem perguntas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SVOferta;
