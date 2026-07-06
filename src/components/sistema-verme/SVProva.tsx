import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const SVProva = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Prova de resultado"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`max-w-2xl mx-auto bg-card/40 border border-border/40 p-8 sm:p-12 text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase block mb-6">
            Resultado real, não promessa
          </span>

          <span className="block font-sans text-6xl sm:text-7xl md:text-8xl font-bold text-accent leading-none mb-4">
            26,5%
          </span>
          <p className="font-mono text-sm sm:text-base text-foreground/85 uppercase tracking-widest mb-2">
            de retenção em vídeo de 20+ minutos
          </p>
          <p className="font-mono text-xs sm:text-sm text-muted-foreground mb-8">
            (acima da média do nicho, que fica entre 21-24,3%)
          </p>
          <div className="w-16 h-px bg-accent mx-auto mb-8" />
          <p className="font-mono text-sm sm:text-base text-muted-foreground leading-relaxed">
            Construído sozinho: roteiro, edição, thumbnail e publicação —
            sem equipe, sem agência, sem redator contratado.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SVProva;
