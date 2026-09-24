import spiralStaircase from "@/assets/spiral-staircase.webp";
import spiralStaircaseSm from "@/assets/spiral-staircase-800w.webp";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  const { displayedText, isComplete } = useTypingEffect({ 
    text: t("hero.title"),
    speed: 150,
    delay: 500
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6" aria-label={t("hero.aria")}>
      <div className="absolute inset-0">
        <img 
          src={spiralStaircase} 
          srcSet={`${spiralStaircaseSm} 800w, ${spiralStaircase} 1408w`}
          sizes="100vw"
          width="1408"
          height="736"
          alt={t("hero.imgAlt")}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <h1 className="hero-title font-sans text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.2em] uppercase mb-8 sm:mb-12 text-foreground min-h-[4rem] sm:min-h-[5rem] md:min-h-[7rem] lg:min-h-[8rem] flex items-center justify-center">
          <span className="inline-block">
            {displayedText}
            <span className={`inline-block w-1 h-[0.8em] bg-accent ml-2 align-middle ${isComplete ? 'animate-pulse' : 'animate-pulse'}`} aria-hidden="true"></span>
            <span className="sr-only">{t("hero.h1Descriptor")}</span>
          </span>
        </h1>
        
        <p className={`font-mono text-base sm:text-lg md:text-2xl lg:text-3xl italic tracking-wide text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4 transition-all duration-1000 ${isComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {t("hero.subtitle")}
        </p>
        <p className={`font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-muted-foreground mt-6 transition-all duration-1000 ${isComplete ? 'opacity-100' : 'opacity-0'}`}>
          {t("hero.byline")}
        </p>
        
        <div className={`w-24 sm:w-32 h-px bg-accent mx-auto my-12 sm:my-16 opacity-60 transition-all duration-700 delay-300 ${isComplete ? 'opacity-60 scale-x-100' : 'opacity-0 scale-x-0'}`} aria-hidden="true"></div>
        
        <p className={`font-mono text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto tracking-wide leading-relaxed px-4 transition-all duration-1000 delay-500 ${isComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {t("hero.description")}
        </p>
      </div>
      
      <div className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2 animate-float" aria-label={t("hero.scrollDown")}>
        <div className="w-5 sm:w-6 h-8 sm:h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center p-2 transition-all duration-300 hover:border-accent/70">
          <div className="w-1 h-2 sm:h-3 bg-accent/70 rounded-full animate-[float_3s_ease-in-out_infinite]" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
