import { useRef } from "react";
import darkTower from "@/assets/dark-tower.webp";
import darkTowerSm from "@/assets/dark-tower-800w.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyImage from "@/components/shared/LazyImage";
import { useLanguage } from "@/contexts/LanguageContext";
import Publicacoes from "@/components/Publicacoes";

const About = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const textVisible = useScrollAnimation(textRef, { threshold: 0.3 });
  const imageVisible = useScrollAnimation(imageRef, { threshold: 0.3 });

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-20 md:py-32 px-4 sm:px-6 overflow-hidden bg-background before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-card before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-card after:to-transparent after:z-10"
      aria-label={t("about.aria")}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center max-w-7xl mx-auto">
          <div 
            ref={textRef}
            className={`space-y-12 transition-all duration-1000 delay-100 ${
              textVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className={`transition-all duration-700 ${textVisible ? 'opacity-100' : 'opacity-0'}`}>
              <div className={`w-16 h-px bg-accent mb-8 transition-all duration-700 delay-100 ${textVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
              <h2 className={`font-sans text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground transition-all duration-700 delay-200 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                {t("about.title")}
              </h2>
            </div>
            
            <div className="space-y-8 font-mono text-base md:text-lg text-white/80 leading-relaxed max-w-xl">
              <p className={`transition-all duration-700 delay-400 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                {t("about.p1")} <span className="text-accent italic">{t("about.highlight")}</span> {t("about.p1end")}
              </p>
              
              <p className={`transition-all duration-700 delay-500 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                {t("about.p2")}
              </p>
              
              <p className={`text-foreground italic pt-4 transition-all duration-700 delay-700 ${textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                {t("about.p3")}
              </p>
            </div>
          </div>
          
          <div 
            ref={imageRef}
            className={`relative order-first md:order-last transition-all duration-1000 delay-300 ${
              imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative overflow-hidden">
              <LazyImage 
                src={darkTower} 
                srcSet={`${darkTowerSm} 800w, ${darkTower} 1408w`}
                sizes="(max-width: 768px) 100vw, 50vw"
                alt={t("about.imgAlt")}
                width="600"
                height="327"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-accent/20"></div>
          </div>
        </div>

        <Publicacoes />
      </div>
    </section>
  );
};

export default About;
