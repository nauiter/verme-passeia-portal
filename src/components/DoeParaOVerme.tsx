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
      className="relative py-24 md:py-32 px-4 sm:px-6 bg-background border-t border-border/40"
      aria-label={t("donation.aria")}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div
          ref={contentRef}
          className={`max-w-4xl mx-auto transition-all duration-1000 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Zona 1 — Label superior */}
          <div className="font-mono text-xs text-accent tracking-widest uppercase mb-12 text-center md:text-left">
            {t("donation.label")}
          </div>

          {/* Zona 2 — Corpo principal */}
          <div className="flex flex-col md:flex-row gap-10 md:gap-12 items-center md:items-start">
            {/* Texto */}
            <div className="md:w-2/3 space-y-5 text-center md:text-left">
              <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground">
                {t("donation.title")}
              </h2>
              <div
                className={`w-16 h-px bg-accent mx-auto md:mx-0 transition-all duration-700 delay-200 ${
                  contentVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                }`}
              />
              <p className="font-mono text-sm sm:text-base text-muted-foreground">
                {t("donation.subtitle")}
              </p>
              <a
                href="https://nubank.com.br/cobrar/5y9wt/698f9ce6-301d-4e93-8add-5271edb85d4b"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-xs sm:text-sm tracking-widest uppercase text-accent hover:text-foreground border border-accent/60 px-6 py-3 hover:border-accent transition-colors duration-300"
              >
                {t("donation.link")}
              </a>
            </div>

            {/* QR Code com moldura */}
            <div className="md:w-1/3 flex flex-col items-center gap-3">
              <div className="border border-border/40 bg-card p-4 rounded">
                <img
                  src={qrcode}
                  alt={t("donation.qrAlt")}
                  className="w-40 h-40"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="font-mono text-xs text-muted-foreground tracking-wider">
                {t("donation.qrLabel")}
              </span>
            </div>
          </div>

          {/* Zona 3 — Links alternativos */}
          <div className="mt-20 pt-10 border-t border-border/30 text-center md:text-left">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-6">
              {t("donation.altLabel")}
            </span>
            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              <a
                href="https://www.youtube.com/@overmepasseia"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent hover:text-foreground border border-border/30 px-4 py-2 transition-colors duration-300"
              >
                YouTube
              </a>
              <a
                href="https://www.instagram.com/overmepasseia"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent hover:text-foreground border border-border/30 px-4 py-2 transition-colors duration-300"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/overmepasseia"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent hover:text-foreground border border-border/30 px-4 py-2 transition-colors duration-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoeParaOVerme;
