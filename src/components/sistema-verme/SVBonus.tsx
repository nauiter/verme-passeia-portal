import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const SVBonus = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Bônus"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`relative max-w-2xl mx-auto bg-card/30 border border-accent/40 p-8 sm:p-10 text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.2em] uppercase bg-background border border-accent/60 text-accent px-4 py-1">
            Bônus
          </span>
          <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-[0.15em] uppercase text-foreground mt-4 mb-4">
            Estética de Nicho
          </h3>
          <p className="font-mono text-sm sm:text-base text-muted-foreground leading-relaxed">
            Como aplicar referência filosófica e visual como diferencial de
            posicionamento, não decoração.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SVBonus;
