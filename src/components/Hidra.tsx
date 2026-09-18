import { useRef, useState, useEffect } from "react";
import hidraDeVerme from "@/assets/hidra-de-verme.webp";
import hidraDeVermeSm from "@/assets/hidra-de-verme-800w.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";
import { useLanguage } from "@/contexts/LanguageContext";

const Hidra = () => {
  const { t, language } = useLanguage();
  const dataSource = language === "en" ? "The Walking Worm" : "O Verme Passeia";
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setPhase((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const getTransform = () => {
    if (prefersReducedMotion) return {};
    const transforms = [
      { transform: 'translate(0%, 0%) scale(1)' },
      { transform: 'translate(-0.5%, -0.2%) scale(1.015)' },
      { transform: 'translate(0%, 0.1%) scale(1.01)' },
      { transform: 'translate(0.5%, -0.1%) scale(1.02)' },
    ];
    return transforms[phase];
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-card py-20 md:py-32 px-4 sm:px-6 before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-background before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10"
      aria-label={t("hidra.aria")}
    >
      <LazyBackgroundImage
        src={hidraDeVerme}
        mobileSrc={hidraDeVermeSm}
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          ...getTransform(),
          transition: 'transform 3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        alt={t("hidra.imgAlt")}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-card/30"></div>
      </LazyBackgroundImage>

      <div className="relative z-10 px-4 sm:px-6 max-w-4xl mx-auto text-center w-full">
        <div className={`space-y-8 md:space-y-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <p className="font-mono text-lg sm:text-xl md:text-2xl lg:text-3xl italic text-foreground leading-relaxed" data-source={dataSource} data-author="Nauiter Master">
            {t("hidra.p1")}
            <br />
            {t("hidra.p1br")}
          </p>
          <p className="font-mono text-lg sm:text-xl md:text-2xl lg:text-3xl italic text-foreground leading-relaxed" data-source={dataSource} data-author="Nauiter Master">
            {t("hidra.p2")}
            <br />
            {t("hidra.p2br")}
          </p>
          <p className="font-mono text-lg sm:text-xl md:text-2xl lg:text-3xl italic text-foreground leading-relaxed" data-source={dataSource} data-author="Nauiter Master">
            {t("hidra.p3")}
          </p>
          <p className="font-mono text-xl sm:text-2xl md:text-3xl lg:text-4xl text-accent italic tracking-widest pt-8 md:pt-12" data-source={dataSource} data-author="Nauiter Master">
            {t("hidra.p4")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hidra;
