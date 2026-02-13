import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import qrcode from "@/assets/pix-qrcode.webp";

const DoeParaOVerme = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const contentVisible = useScrollAnimation(contentRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-32 px-4 sm:px-6 bg-background"
      aria-label="Doe para o Verme"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={contentRef}
          className={`max-w-xl mx-auto text-center space-y-8 transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div>
            <h2
              className={`font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground mb-6 transition-all duration-700 ${
                contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              Doe para o Verme
            </h2>
            <div
              className={`w-24 h-px bg-accent mx-auto transition-all duration-700 delay-200 ${
                contentVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
              }`}
            ></div>
          </div>

          <p
            className={`font-mono text-sm sm:text-base text-foreground/70 transition-all duration-700 delay-300 ${
              contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Leve a palavra do Verme. Sustente a caminhada.
          </p>

          <div
            className={`transition-all duration-700 delay-500 ${
              contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <img
              src={qrcode}
              alt="QR Code para doação via Pix"
              className="mx-auto w-48 h-48 sm:w-56 sm:h-56"
              loading="lazy"
              decoding="async"
            />
          </div>

          <p
            className={`font-mono text-xs text-foreground/40 transition-all duration-700 delay-600 ${
              contentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            overmepasseia@gmail.com
          </p>

          <a
            href="https://nubank.com.br/cobrar/5y9wt/698f9ce6-301d-4e93-8add-5271edb85d4b"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block font-sans text-xs tracking-widest uppercase text-foreground/50 hover:text-accent border-b border-foreground/20 hover:border-accent pb-1 transition-all duration-300 delay-700 ${
              contentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            Fazer doação via Pix
          </a>
        </div>
      </div>
    </section>
  );
};

export default DoeParaOVerme;
