import { useRef } from "react";
import hidraDeVerme from "@/assets/hidra-de-verme.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Hidra = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center py-20 md:py-32 px-4 sm:px-6 bg-background"
      aria-label="A Hidra de Verme"
    >
      {/* Imagem central - sem moldura, sem efeitos */}
      <div className={`w-full max-w-6xl mx-auto mb-16 md:mb-24 transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}>
        <img
          src={hidraDeVerme}
          alt="A Hidra de Verme - arte canônica representando a continuidade estrutural"
          className="w-full h-auto"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Texto fixo - silencioso e permanente */}
      <div className={`max-w-2xl mx-auto text-center space-y-6 transition-all duration-1000 delay-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}>
        <p className="font-mono text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed tracking-wide">
          Os vermes habitam este mundo muito antes dos humanos.
          <br />
          E continuarão aqui depois deles.
        </p>

        <p className="font-mono text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed tracking-wide">
          Porque cada verme que cai
          <br />
          não encerra nada.
        </p>

        <p className="font-mono text-lg md:text-xl lg:text-2xl text-foreground/90 leading-relaxed tracking-wide">
          Ele apenas se multiplica.
        </p>

        <p className="font-mono text-xl md:text-2xl lg:text-3xl text-accent italic tracking-widest pt-8">
          Seja Verme...
        </p>
      </div>
    </section>
  );
};

export default Hidra;
