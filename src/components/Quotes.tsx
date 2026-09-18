import { useState, useEffect, useRef } from "react";
import crackedBuilding from "@/assets/cracked-building.webp";
import crackedBuildingSm from "@/assets/cracked-building-800w.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";
import { useLanguage } from "@/contexts/LanguageContext";

const Quotes = () => {
  const { t, language } = useLanguage();
  const dataSource = language === "en" ? "The Walking Worm" : "O Verme Passeia";
  const quotes = [t("quotes.0"), t("quotes.1"), t("quotes.2")];
  const [currentQuote, setCurrentQuote] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-card py-20 md:py-32 px-4 sm:px-6 before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-background before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10"
      aria-label={t("quotes.aria")}
    >
      <LazyBackgroundImage
        src={crackedBuilding}
        mobileSrc={crackedBuildingSm}
        className="absolute inset-0 bg-cover bg-center opacity-30"
        alt="Edifício com rachaduras, representando beleza na decadência"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-card/30"></div>
      </LazyBackgroundImage>
      
      <div className="relative z-10 px-4 sm:px-6 max-w-4xl mx-auto text-center w-full">
        <div aria-live="polite" aria-atomic="true">
          {quotes.map((quote, index) => (
            <blockquote
              key={index}
              className={`quote-text font-mono text-xl sm:text-2xl md:text-4xl lg:text-5xl italic text-foreground leading-relaxed transition-all duration-1000 px-4 ${
                currentQuote === index
                  ? `opacity-100 translate-y-0 ${isVisible ? '' : 'opacity-0 translate-y-12'}`
                  : "opacity-0 absolute translate-y-8"
              }`}
              data-source={dataSource}
              data-author="Nauiter Master"
            >
              "{quote}"
            </blockquote>
          ))}
        </div>
        
        <div 
          className={`flex justify-center gap-2 sm:gap-3 mt-16 sm:mt-20 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuote(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentQuote === index
                  ? "bg-accent w-6 sm:w-8"
                  : "bg-muted-foreground/40"
              }`}
              aria-label={`${t("quotes.dotAria")} ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Quotes;
