import { useRef } from "react";
import hidraDeVerme from "@/assets/hidra-de-verme.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";

const Hidra = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-card py-20 md:py-32 px-4 sm:px-6 before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-background before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10"
      aria-label="A Hidra de Verme"
    >
      {/* Background Image with Overlay */}
      <LazyBackgroundImage
        src={hidraDeVerme}
        className="absolute inset-0 bg-cover bg-center opacity-35"
        alt="A Hidra de Verme - arte canônica representando a continuidade estrutural"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-card/30"></div>
      </LazyBackgroundImage>

      {/* Text Content */}
      <div className="relative z-10 px-4 sm:px-6 max-w-4xl mx-auto text-center w-full">
        <div className={`space-y-8 md:space-y-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <p className="font-mono text-xl sm:text-2xl md:text-3xl lg:text-4xl italic text-foreground leading-relaxed">
            Os vermes habitam este mundo muito antes dos humanos.
            <br />
            E continuarão aqui depois deles.
          </p>

          <p className="font-mono text-xl sm:text-2xl md:text-3xl lg:text-4xl italic text-foreground leading-relaxed">
            Porque cada verme que cai
            <br />
            não encerra nada.
          </p>

          <p className="font-mono text-xl sm:text-2xl md:text-3xl lg:text-4xl italic text-foreground leading-relaxed">
            Ele apenas se multiplica.
          </p>

          <p className="font-mono text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-accent italic tracking-widest pt-8 md:pt-12">
            Seja Verme...
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hidra;
