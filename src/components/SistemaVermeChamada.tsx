import { useRef } from "react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const SistemaVermeChamada = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Sistema Verme — framework de produção para criadores solo"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase block mb-8">
            Framework de produção para criadores solo
          </span>

          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.15em] uppercase text-foreground mb-6">
            Sistema Verme
          </h2>

          <p className="font-mono text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10">
            O método usado para construir um canal de nicho denso, sem editor,
            sem redator, sem equipe.
          </p>

          <Link
            to="/sistema-verme"
            className="inline-block font-sans text-sm tracking-widest uppercase text-accent hover:text-foreground border border-accent/60 hover:border-accent px-6 py-3 transition-colors duration-300"
          >
            Conhecer o sistema →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SistemaVermeChamada;
