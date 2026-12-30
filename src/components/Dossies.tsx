import { useRef } from "react";
import { Link } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ScrollText, ExternalLink, Lock, BookOpen } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Dossie {
  title: string;
  description: string;
  url?: string;
  date?: string;
  isClassified?: boolean;
}

const Dossies = () => {
  const { t } = useLanguage();
  
  const dossies: Dossie[] = [
    {
      title: t("dossies.3.title"),
      description: t("dossies.3.desc"),
      isClassified: true,
      date: t("dossies.comingSoon")
    },
    {
      title: t("dossies.2.title"),
      description: t("dossies.2.desc"),
      url: "https://geometriadocaos.lovable.app/",
      date: "2026"
    },
    {
      title: t("dossies.1.title"),
      description: t("dossies.1.desc"),
      url: "https://economia-da-dor.lovable.app/",
      date: "2026"
    },
    {
      title: t("dossies.0.title"),
      description: t("dossies.0.desc"),
      url: "https://crise-nacional.lovable.app/",
      date: "2025"
    }
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const contentVisible = useScrollAnimation(contentRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[70vh] flex items-center py-20 md:py-32 px-4 sm:px-6 overflow-hidden bg-background before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-card before:to-transparent before:z-10 before:pointer-events-none after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10 after:pointer-events-none"
      aria-label={t("dossies.aria")}
    >
      <div className="container mx-auto relative z-10">
        <div
          ref={contentRef}
          className={`max-w-5xl mx-auto space-y-12 sm:space-y-16 transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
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
              {t("dossies.title")}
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
              {t("dossies.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {dossies.slice(0, 4).map((dossie, index) => 
              dossie.isClassified ? (
                <div
                  key={index}
                  className={`group relative bg-card/20 backdrop-blur-sm border border-destructive/20 p-6 sm:p-8 flex flex-col h-full transition-all duration-700 cursor-not-allowed ${
                    contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                  aria-label={`${t("dossies.topSecret")}: ${dossie.title}`}
                >
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-destructive/40"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-destructive/40"></div>
                  <div className="flex items-center justify-between mb-4 min-h-[40px]">
                    <div className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-destructive/70" />
                      <span className="font-mono text-xs font-bold text-destructive uppercase tracking-widest border border-destructive/40 px-2 py-0.5">
                        {t("dossies.topSecret")}
                      </span>
                    </div>
                    {dossie.date && (
                      <span className="font-mono text-xs text-muted-foreground/60 tracking-wider">
                        {dossie.date}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-base sm:text-lg font-bold text-foreground/60 mb-3 uppercase tracking-wide min-h-[80px]">
                    {dossie.title}
                  </h3>
                  <p className="font-mono text-sm text-muted-foreground/50 leading-relaxed mb-4 flex-grow">
                    {dossie.description}
                  </p>
                  <div className="flex items-center gap-1 mt-auto pt-4">
                    <div className="h-2 w-16 bg-muted-foreground/20"></div>
                    <div className="h-2 w-8 bg-muted-foreground/15"></div>
                    <div className="h-2 w-12 bg-muted-foreground/10"></div>
                  </div>
                </div>
              ) : (
                <a
                  key={index}
                  href={dossie.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative bg-card/30 backdrop-blur-sm border border-border/30 p-6 sm:p-8 flex flex-col h-full transition-all duration-700 hover:border-accent/50 hover:bg-card/50 block ${
                    contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                  aria-label={`${t("dossies.explore")}: ${dossie.title}`}
                >
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-accent/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-accent/60"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-accent/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-accent/60"></div>
                  <div className="flex items-center justify-between mb-4 min-h-[40px]">
                    <ScrollText className="w-6 h-6 text-accent/60 transition-colors duration-300 group-hover:text-accent" />
                    {dossie.date && (
                      <span className="font-mono text-xs text-muted-foreground tracking-wider">
                        {dossie.date}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-base sm:text-lg font-bold text-foreground mb-3 uppercase tracking-wide group-hover:text-accent transition-colors duration-300 min-h-[80px]">
                    {dossie.title}
                  </h3>
                  <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                    {dossie.description}
                  </p>
                  <div className="flex items-center gap-2 font-mono text-xs text-accent/70 uppercase tracking-widest group-hover:text-accent transition-colors duration-300 mt-auto pt-4">
                    <span>{t("dossies.explore")}</span>
                    <ExternalLink className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </a>
              )
            )}
          </div>

          <p
            className={`font-mono text-xs sm:text-sm text-muted-foreground italic text-center px-4 transition-all duration-700 delay-700 ${
              contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {t("dossies.footer")}
          </p>

          <div
            className={`text-center transition-all duration-700 delay-800 ${
              contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <Link
              to="/caderno"
              aria-label={t("caderno.teaserAria")}
              className="inline-flex items-center gap-2 font-mono text-sm text-accent hover:text-accent/80 border border-accent/30 hover:border-accent/60 px-6 py-3 transition-all duration-300"
            >
              <BookOpen className="w-4 h-4" />
              {t("caderno.teaser")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dossies;
