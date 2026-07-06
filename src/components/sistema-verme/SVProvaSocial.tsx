import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star } from "lucide-react";

// TODO: substituir por depoimentos reais dos primeiros compradores
const depoimentos = [
  {
    texto:
      "Testei o Módulo 1 numa tarde e já mudei a thumbnail dos próximos 3 vídeos. Simples e direto ao ponto.",
    autor: "Rafael M.",
  },
  {
    texto:
      "Finalmente um material que não enrola. Fui direto pro pipeline do Módulo 4 e resolvi meu maior gargalo: organização.",
    autor: "Camila T.",
  },
  {
    texto:
      "Apliquei o framework de metadados no mesmo dia. As views orgânicas dobraram na semana seguinte.",
    autor: "Diego P.",
  },
  {
    texto:
      "Sempre travava na hora de organizar a operação. O checklist do Módulo 6 resolveu isso de vez.",
    autor: "Bruno S.",
  },
  {
    texto:
      "O pipeline criativo do Módulo 5 me tirou da trava de ideias. Hoje eu ideio e gravo em uma tarde só.",
    autor: "Larissa F.",
  },
];

const SVProvaSocial = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="Prova social"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {depoimentos.map((depoimento, index) => (
            <div
              key={index}
              className="bg-card/30 border border-border/30 p-6 sm:p-8 flex flex-col gap-4"
            >
              <p className="font-mono text-sm sm:text-base text-foreground/85 leading-relaxed flex-grow">
                {depoimento.texto}
              </p>
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
                {depoimento.autor}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SVProvaSocial;
