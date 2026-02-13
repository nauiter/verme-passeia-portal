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
      className="relative py-16 md:py-20 px-4 sm:px-6 bg-background"
      aria-label="Doe para o Verme"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={contentRef}
          className={`max-w-3xl mx-auto transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-center md:text-left">
            {/* Left: text content */}
            <div className="space-y-5">
              <div>
                <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-[0.15em] uppercase text-foreground mb-4">
                  Doe para o Verme
                </h2>
                <div className={`w-24 h-px bg-accent mx-auto md:mx-0 transition-all duration-700 delay-200 ${
                  contentVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                }`}></div>
              </div>

              <p className="font-mono text-sm sm:text-base text-foreground/70">
                Leve a palavra do Verme. Sustente a caminhada.
              </p>

              <p className="font-mono text-xs text-foreground/40">
                overmepasseia@gmail.com
              </p>

              <a
                href="https://nubank.com.br/cobrar/5y9wt/698f9ce6-301d-4e93-8add-5271edb85d4b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-xs tracking-widest uppercase text-foreground/50 hover:text-accent border-b border-foreground/20 hover:border-accent pb-1 transition-colors duration-300"
              >
                Fazer doação via Pix
              </a>
            </div>

            {/* Right: QR Code */}
            <div className="flex-shrink-0 flex justify-center md:justify-end">
              <img
                src={qrcode}
                alt="QR Code para doação via Pix"
                className="w-40 h-40"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoeParaOVerme;
