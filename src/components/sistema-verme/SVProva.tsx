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
          className={`max-w-2xl mx-auto bg-card/40 border border-border/40 p-8 sm:p-10 text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <p className="font-sans text-2xl sm:text-3xl font-bold tracking-[0.05em] text-foreground mb-3">
            Retenção 26,5% em vídeo de 20+ minutos
          </p>
          <p className="font-mono text-sm text-muted-foreground mb-8">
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
