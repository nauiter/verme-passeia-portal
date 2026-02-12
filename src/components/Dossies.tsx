import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ScrollText, ExternalLink, Lock } from "lucide-react";

interface Dossie {
  title: string;
  description: string;
  url?: string;
  date?: string;
  isClassified?: boolean;
}

const dossies: Dossie[] = [
  {
    title: "Crise Nacional e a Era da Gerontocracia",
    description: "Uma análise sobre o peso da liderança envelhecida e seus reflexos na sociedade contemporânea.",
    url: "https://crise-nacional.lovable.app/",
    date: "2025"
  },
  {
    title: "É Melhor Ser Cachorro do Que Filho de Pobre no Brasil",
    description: "Desumanização seletiva e comoção calculada: como o Brasil escolhe quem merece empatia.",
    url: "https://economia-da-dor.lovable.app/",
    date: "2026"
  },
  {
    title: "[CLASSIFICADO]",
    description: "Documento em preparação. Conteúdo restrito até liberação oficial.",
    isClassified: true,
    date: "EM BREVE"
  }
];

const Dossies = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const contentVisible = useScrollAnimation(contentRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[70vh] flex items-center py-20 md:py-32 px-4 sm:px-6 overflow-hidden bg-background before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-card before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10"
      aria-label="Dossiês do Verme"
    >
      <div className="container mx-auto relative z-10">
        <div
          ref={contentRef}
          className={`max-w-5xl mx-auto space-y-12 sm:space-y-16 transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Section Header */}
          <div className="text-center">
            <div
              className={`inline-flex items-center justify-center w-16 h-16 border border-accent/30 mb-6 transition-all duration-700 ${
                contentVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
              }`}
            >
              <ScrollText className="w-8 h-8 text-accent" />
            </div>
            <h2
              className={`font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground mb-6 sm:mb-8 px-4 transition-all duration-700 ${
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              Dossiês do Verme
            </h2>
            <div
              className={`w-20 sm:w-24 h-px bg-accent mx-auto mb-6 transition-all duration-700 delay-200 ${
                contentVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
              }`}
            ></div>
            <p
              className={`font-mono text-sm sm:text-base text-muted-foreground uppercase tracking-widest transition-all duration-700 delay-300 ${
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              Análises mais elaboradas sobre o concreto da existência
            </p>
          </div>

          {/* Dossies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {dossies.map((dossie, index) => 
              dossie.isClassified ? (
                /* Classified Card */
                <div
                  key={index}
                  className={`group relative bg-card/20 backdrop-blur-sm border border-destructive/20 p-6 sm:p-8 transition-all duration-700 cursor-not-allowed ${
                    contentVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                  aria-label={`Dossiê classificado: ${dossie.title}`}
                >
                  {/* Corner decorations - red tint */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-destructive/40"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-destructive/40"></div>

                  {/* TOP SECRET Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-destructive/70" />
                      <span className="font-mono text-[10px] sm:text-xs font-bold text-destructive uppercase tracking-widest border border-destructive/40 px-2 py-0.5">
                        TOP SECRET
                      </span>
                    </div>
                    {dossie.date && (
                      <span className="font-mono text-xs text-muted-foreground/60 tracking-wider">
                        {dossie.date}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-foreground/60 mb-3 uppercase tracking-wide">
                    {dossie.title}
                  </h3>

                  {/* Description */}
                  <p className="font-mono text-sm text-muted-foreground/50 leading-relaxed mb-4">
                    {dossie.description}
                  </p>

                  {/* Redacted effect */}
                  <div className="flex items-center gap-1">
                    <div className="h-2 w-16 bg-muted-foreground/20"></div>
                    <div className="h-2 w-8 bg-muted-foreground/15"></div>
                    <div className="h-2 w-12 bg-muted-foreground/10"></div>
                  </div>
                </div>
              ) : (
                /* Normal Card */
                <a
                  key={index}
                  href={dossie.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative bg-card/30 backdrop-blur-sm border border-border/30 p-6 sm:p-8 transition-all duration-700 hover:border-accent/50 hover:bg-card/50 block ${
                    contentVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                  aria-label={`Ler dossiê: ${dossie.title}`}
                >
                  {/* Corner decorations */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-accent/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-accent/60"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-accent/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-accent/60"></div>

                  {/* Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <ScrollText className="w-6 h-6 text-accent/60 transition-colors duration-300 group-hover:text-accent" />
                    {dossie.date && (
                      <span className="font-mono text-xs text-muted-foreground tracking-wider">
                        {dossie.date}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-foreground mb-3 uppercase tracking-wide group-hover:text-accent transition-colors duration-300">
                    {dossie.title}
                  </h3>

                  {/* Description */}
                  <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-4">
                    {dossie.description}
                  </p>

                  {/* Link indicator */}
                  <div className="flex items-center gap-2 font-mono text-xs text-accent/70 uppercase tracking-widest group-hover:text-accent transition-colors duration-300">
                    <span>Explorar</span>
                    <ExternalLink className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </a>
              )
            )}
          </div>

          {/* Footer */}
          <p
            className={`font-mono text-xs sm:text-sm text-muted-foreground italic text-center px-4 transition-all duration-700 delay-700 ${
              contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            Documentos que se aprofundam onde os mandamentos apenas tocam
          </p>
        </div>
      </div>
    </section>
  );
};

export default Dossies;
