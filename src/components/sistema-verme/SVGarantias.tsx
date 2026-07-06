import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ShieldCheck, Infinity as InfinityIcon, Zap } from "lucide-react";

const garantias = [
  {
    icon: ShieldCheck,
    titulo: "Garantia de 7 Dias",
    descricao: "Reembolso total, sem perguntas",
  },
  {
    icon: InfinityIcon,
    titulo: "Acesso Sem Prazo",
    descricao: "Conteúdo e atualizações liberados para sempre",
  },
  {
    icon: Zap,
    titulo: "Aplicação Imediata",
    descricao: "Comece a usar hoje, sem curva de aprendizado longa",
  },
];

const SVGarantias = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Garantias"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {garantias.map((garantia, index) => {
            const Icon = garantia.icon;
            return (
              <div key={index} className="text-center">
                <Icon className="w-8 h-8 text-accent mx-auto mb-4" aria-hidden="true" />
                <h3 className="font-sans text-base font-bold uppercase tracking-wide text-foreground mb-2">
                  {garantia.titulo}
                </h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  {garantia.descricao}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SVGarantias;
