import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Compass, ImageIcon, FileText, Tags, Layers, UploadCloud } from "lucide-react";
import { sistemaVermeModulos } from "@/data/sistemaVerme";

const icones = [Compass, ImageIcon, FileText, Tags, Layers, UploadCloud];

const SVMetodologia = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.15 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Metodologia"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`text-center max-w-2xl mx-auto mb-14 sm:mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase block mb-6">
            Método aplicado em produção real
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground mb-6">
            O framework por trás de um canal que roda sozinho
          </h2>
          <p className="font-mono text-sm sm:text-base text-muted-foreground">
            Sem enrolação: 6 módulos práticos, direto ao que resolve.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {sistemaVermeModulos.map((modulo, index) => {
            const Icon = icones[index];
            return (
              <div
                key={modulo.numero}
                className={`bg-card/30 border border-border/30 p-6 sm:p-8 transition-all duration-700 hover:border-accent/50 hover:bg-card/50 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <Icon className="w-6 h-6 text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted-foreground/60 tracking-widest">
                    {modulo.numero}
                  </span>
                </div>
                <h3 className="font-sans text-base sm:text-lg font-bold text-foreground mb-2 uppercase tracking-wide">
                  {modulo.titulo}
                </h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  {modulo.descricao}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SVMetodologia;
