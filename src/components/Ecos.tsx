import { useRef } from "react";
import abandonedBlocks from "@/assets/abandoned-blocks.webp";
import { useScrollAnimation, useParallax } from "@/hooks/useScrollAnimation";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Passei a vida inteira tentando ser o que os outros queriam. Aqui, finalmente posso ser só um verme rastejando no meu próprio ritmo.",
    author: "A.M."
  },
  {
    quote: "Todos ao meu redor me fazem querer concordar que sou um verme. O que eles esquecem é que os vermes são os que sobrevivem quando todos morrem.",
    author: "R.A."
  },
  {
    quote: "Nunca pensei que encontraria pessoas que entendem o peso de existir. Vocês me fizeram sentir menos sozinho na escuridão.",
    author: "Anônimo"
  },
  {
    quote: "Li os 10 mandamentos e chorei. Era como se alguém tivesse colocado em palavras tudo que eu sentia mas não sabia dizer.",
    author: "L.C."
  },
  {
    quote: "Achei que minha melancolia era defeito. O Verme me mostrou que é apenas minha forma de ver o mundo - e que outros veem igual.",
    author: "M.T."
  },
  {
    quote: "Entrei por curiosidade. Fiquei porque finalmente encontrei um lugar onde não preciso fingir estar bem.",
    author: "Anônimo"
  }
];

const Ecos = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const contentVisible = useScrollAnimation(contentRef, { threshold: 0.3 });
  const backgroundOffset = useParallax(0.3);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-20 md:py-32 px-4 sm:px-6 overflow-hidden before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-background before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-card after:to-transparent after:z-10"
      aria-label="Ecos - Depoimentos"
    >
      {/* Background with Parallax */}
      <LazyBackgroundImage
        src={abandonedBlocks}
        className="absolute -top-[10%] left-0 right-0 h-[120%] bg-cover bg-center opacity-20"
        alt="Blocos arquitetônicos abandonados em estilo brutalista"
        style={{ transform: `translateY(${backgroundOffset}px)` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-card"></div>
      </LazyBackgroundImage>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div 
          ref={contentRef}
          className={`max-w-5xl mx-auto space-y-12 sm:space-y-16 transition-all duration-1000 ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Title */}
          <div className="text-center">
            <h2 className={`font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground mb-6 sm:mb-8 px-4 transition-all duration-700 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              Ecos no Concreto
            </h2>
            <div className={`w-20 sm:w-24 h-px bg-accent mx-auto mb-6 transition-all duration-700 delay-200 ${contentVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}></div>
            <p className={`font-mono text-sm sm:text-base text-white/80 uppercase tracking-widest transition-all duration-700 delay-300 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
              Vozes que encontraram sentido no silêncio
            </p>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`group relative bg-card/30 backdrop-blur-sm border border-border/30 p-6 sm:p-8 transition-all duration-700 hover:border-accent/30 hover:bg-card/50 ${
                  contentVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-accent/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-accent/60"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-accent/40 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-accent/60"></div>
                
                {/* Quote icon */}
                <Quote className="w-6 h-6 text-accent/40 mb-4 transition-colors duration-300 group-hover:text-accent/60" />
                
                {/* Quote text */}
                <blockquote 
                  className="font-mono text-sm sm:text-base text-white/90 leading-relaxed italic mb-4"
                  data-source="O Verme Passeia"
                  data-testimonial="true"
                >
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Author */}
                <cite className="font-mono text-xs text-accent not-italic tracking-wider">
                  — {testimonial.author}
                </cite>
              </div>
            ))}
          </div>
          
          {/* Subtitle */}
          <p className={`font-mono text-xs sm:text-sm text-white/70 italic text-center px-4 transition-all duration-700 delay-1000 ${contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            A solidão compartilhada é menos solitária
          </p>
        </div>
      </div>
    </section>
  );
};

export default Ecos;
