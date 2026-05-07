import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";

const Reflections = () => {
  const { t } = useLanguage();
  const reflections = [
    { title: t("reflections.0.title"), text: t("reflections.0.text") },
    { title: t("reflections.1.title"), text: t("reflections.1.text") },
    { title: t("reflections.2.title"), text: t("reflections.2.text") },
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-20 md:py-32 px-4 sm:px-6 overflow-hidden bg-background before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-card before:to-transparent before:z-10 before:pointer-events-none after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-card after:to-transparent after:z-10 after:pointer-events-none"
      aria-label={t("reflections.aria")}
    >
      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 md:mb-24 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="w-16 h-px bg-accent mx-auto mb-6 md:mb-8"></div>
            <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground">
              {t("reflections.title")}
            </h2>
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            {reflections.map((reflection, index) => (
              <div
                key={reflection.title}
                className={`relative p-6 sm:p-8 md:p-10 border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-1000 hover:border-accent/50 hover:bg-card/50 group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 200}ms` : "0ms",
                }}
              >
                <div className="space-y-4 md:space-y-6">
                  <h3 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold tracking-[0.15em] uppercase text-accent group-hover:text-accent/80 transition-colors duration-300">
                    {reflection.title}
                  </h3>
                  <div className="w-12 h-px bg-muted-foreground/30 group-hover:bg-accent/50 transition-colors duration-300"></div>
                  <p className="font-mono text-sm sm:text-base md:text-lg text-white/80 leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">
                    {reflection.text}
                  </p>
                </div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent/20 group-hover:border-accent/50 transition-colors duration-300"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-accent/20 group-hover:border-accent/50 transition-colors duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reflections;
