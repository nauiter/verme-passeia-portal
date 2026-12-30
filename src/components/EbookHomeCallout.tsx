import ebookCover from "@/assets/ebook-medo-manufaturado.webp";
import ebookCoverSm from "@/assets/ebook-medo-manufaturado-800w.webp";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { EBOOK_CHECKOUT_URL } from "@/lib/seo/constants";

const EbookHomeCallout = () => {
  const { t } = useLanguage();

  return (
    <section
      className="relative py-20 md:py-28 px-4 sm:px-6 bg-background border-b border-border/30 overflow-hidden"
      aria-label={t("ebook.home.aria")}
    >
      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div className="relative border border-accent/30 bg-card/40 overflow-hidden">
            <img
              src={ebookCover}
              srcSet={`${ebookCoverSm} 800w, ${ebookCover} 1408w`}
              sizes="(min-width: 768px) 40vw, 90vw"
              width="1408"
              height="786"
              alt={t("ebook.home.imgAlt")}
              className="w-full h-auto"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="space-y-6">
            <div className="w-16 h-px bg-accent" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-accent">
              {t("ebook.home.kicker")}
            </span>
            <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.15em] uppercase text-foreground">
              {t("ebook.home.title")}
            </h2>
            <p className="font-mono text-base md:text-lg text-foreground/75 leading-relaxed max-w-2xl">
              {t("ebook.home.subtitle")}
            </p>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
              {t("ebook.home.pages")}
            </p>
            <a
              href={EBOOK_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("ebook.home.ctaAria")}
              className="inline-flex items-center gap-2 font-sans text-xs sm:text-sm tracking-widest uppercase text-accent hover:text-accent-foreground hover:bg-accent border border-accent/60 px-6 py-3 hover:border-accent transition-colors duration-300"
            >
              {t("ebook.home.cta")}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EbookHomeCallout;
