import { useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import qrcode from "@/assets/pix-qrcode.webp";
import { useLanguage } from "@/contexts/LanguageContext";

const DoeParaOVerme = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.2 });
  const contentVisible = useScrollAnimation(contentRef, { threshold: 0.3 });

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-20 px-4 sm:px-6 bg-background"
      aria-label={t("donation.aria")}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={contentRef}
          className={`max-w-3xl mx-auto transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-center md:text-left">
            <div className="space-y-5">
              <div>
                <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground mb-4">
                  {t("donation.title")}
                </h2>
                <div className={`w-24 h-px bg-accent mx-auto md:mx-0 transition-all duration-700 delay-200 ${
                  contentVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                }`}></div>
              </div>
              <p className="font-mono text-sm sm:text-base text-white/80">
                {t("donation.subtitle")}
              </p>
              <a
                href="https://nubank.com.br/cobrar/5y9wt/698f9ce6-301d-4e93-8add-5271edb85d4b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-xs sm:text-sm tracking-widest uppercase text-accent hover:text-foreground border-b border-accent/40 hover:border-accent pb-1 transition-colors duration-300"
                style={{ animation: 'gentlePulse 6s ease-in-out infinite' }}
              >
                {t("donation.link")}
              </a>
            </div>
            <div className="flex-shrink-0 flex justify-center md:justify-end">
              <img
                src={qrcode}
                alt={t("donation.qrAlt")}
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
