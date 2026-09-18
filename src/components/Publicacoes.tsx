import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import LazyImage from "@/components/shared/LazyImage";
import publicacaoInpi from "@/assets/publicacao-inpi.webp";
import publicacaoInpiSm from "@/assets/publicacao-inpi-800w.webp";

const Publicacoes = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useScrollAnimation(ref, { threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`relative max-w-7xl mx-auto mt-24 md:mt-32 transition-all duration-1000 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      aria-label={t("publicacoes.aria")}
    >
      <div className="mb-12 md:mb-16">
        <div
          className={`w-16 h-px bg-accent mb-8 transition-all duration-700 ${
            visible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
        />
        <h3 className="font-sans text-3xl md:text-4xl font-bold tracking-[0.15em] uppercase text-foreground">
          {t("publicacoes.title")}
        </h3>
        <p className="font-mono text-sm md:text-base text-white/70 mt-4 max-w-xl">
          {t("publicacoes.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <article className="group relative bg-card border border-border/40 hover:border-accent/40 transition-all duration-500 flex flex-col">
          <div className="relative aspect-video overflow-hidden">
            <LazyImage
              src={publicacaoInpi}
              srcSet={`${publicacaoInpiSm} 800w, ${publicacaoInpi} 1672w`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt={t("publicacoes.0.imgAlt")}
              width="1600"
              height="900"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
            <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] uppercase bg-background/80 text-accent border border-accent/30 px-3 py-1">
              {t("publicacoes.badge")}
            </span>
          </div>

          <div className="p-6 md:p-8 space-y-4 flex flex-col flex-1">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/50">
              {t("publicacoes.0.kicker")}
            </span>
            <h4 className="font-sans text-2xl md:text-3xl font-bold tracking-[0.05em] text-foreground leading-tight">
              {t("publicacoes.0.title")}
            </h4>
            <p className="font-mono text-base text-white/70 leading-relaxed flex-1">
              {t("publicacoes.0.subtitle")}
            </p>
            <Link
              to="/publicacoes/exercito-inpi"
              aria-label={t("publicacoes.0.ctaAria")}
              className="group/btn inline-flex items-center justify-center gap-3 self-start mt-2 font-mono text-xs tracking-[0.2em] uppercase border border-accent/60 text-accent px-6 py-3 hover:bg-accent hover:text-background transition-colors duration-300"
            >
              {t("publicacoes.0.cta")}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
};

export default Publicacoes;
