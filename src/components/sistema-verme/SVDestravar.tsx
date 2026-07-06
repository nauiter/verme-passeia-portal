import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const itens = [
  "Thumbnail que já nasce testado por dado, não por gosto",
  "Roteiro com estrutura que sustenta retenção do início ao fim",
  "Metadados que fazem o vídeo ser encontrado, não só publicado",
  "Pipeline de produção sem depender de equipe",
];

const SVDestravar = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label="O que você vai destravar"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          className={`max-w-3xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground text-center mb-12 sm:mb-16">
            Do zero à publicação consistente
          </h2>

          <ul className="space-y-6">
            {itens.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-4 font-mono text-base sm:text-lg text-foreground/85 leading-relaxed"
              >
                <span className="text-accent shrink-0 font-sans font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SVDestravar;
